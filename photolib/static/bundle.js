var ns = Array.isArray, Yo = Array.prototype.indexOf, aa = Array.prototype.includes, _a = Array.from, Uo = Object.defineProperty, pr = Object.getOwnPropertyDescriptor, Wo = Object.getOwnPropertyDescriptors, Go = Object.prototype, Vo = Array.prototype, hl = Object.getPrototypeOf, js = Object.isExtensible;
function Xo(e) {
  return typeof e == "function";
}
const fn = () => {
};
function Jo(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function pl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function Qo(e, t, r = !1) {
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
const Tt = 2, br = 4, ba = 8, gl = 1 << 24, Xt = 16, Qt = 32, Rn = 64, Fa = 128, Jt = 512, yt = 1024, kt = 2048, on = 4096, Ft = 8192, Kt = 16384, nr = 32768, Da = 1 << 25, qn = 65536, sa = 1 << 17, Zo = 1 << 18, Sr = 1 << 19, $o = 1 << 20, vn = 1 << 25, er = 65536, la = 1 << 21, _r = 1 << 22, Dn = 1 << 23, Jn = Symbol("$state"), ei = Symbol("legacy props"), ti = Symbol(""), _l = Symbol("attributes"), qa = Symbol("class"), Ba = Symbol("style"), Ha = Symbol("text"), ea = Symbol("form reset"), Kr = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ni = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function ri(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function ai() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function si(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function li(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function oi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ii(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ci() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ui(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function di() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function fi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function vi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function hi() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const pi = 1, gi = 2, bl = 4, _i = 8, bi = 16, mi = 1, wi = 4, yi = 8, ki = 16, xi = 1, Si = 2, Ei = 4, ml = 1, Mi = 2, mt = Symbol("uninitialized"), Ti = "http://www.w3.org/1999/xhtml";
function Ai() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Pi() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ri() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function wl(e) {
  return e === this.v;
}
function Ci(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function yl(e) {
  return !Ci(e, this.v);
}
let jt = null;
function mr(e) {
  jt = e;
}
function Ze(e, t = !1, r) {
  jt = {
    p: jt,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      De
    ),
    l: null
  };
}
function $e(e) {
  var t = (
    /** @type {ComponentContext} */
    jt
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Dl(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, jt = t.p, e ?? /** @type {T} */
  {};
}
function kl() {
  return !0;
}
let Gn = [];
function xl() {
  var e = Gn;
  Gn = [], Jo(e);
}
function an(e) {
  if (Gn.length === 0 && !zr) {
    var t = Gn;
    queueMicrotask(() => {
      t === Gn && xl();
    });
  }
  Gn.push(e);
}
function ji() {
  for (; Gn.length > 0; )
    xl();
}
function Sl(e) {
  var t = De;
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
const Oi = -7169;
function dt(e, t) {
  e.f = e.f & Oi | t;
}
function rs(e) {
  (e.f & Jt) !== 0 || e.deps === null ? dt(e, yt) : dt(e, on);
}
function El(e) {
  if (e !== null)
    for (const t of e)
      (t.f & Tt) === 0 || (t.f & er) === 0 || (t.f ^= er, El(
        /** @type {Derived} */
        t.deps
      ));
}
function Ml(e, t, r) {
  (e.f & kt) !== 0 ? t.add(e) : (e.f & on) !== 0 && r.add(e), El(e.deps), dt(e, yt);
}
let Xr = !1;
function Ni(e) {
  var t = Xr;
  try {
    return Xr = !1, [e(), Xr];
  } finally {
    Xr = t;
  }
}
function Li(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, an(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Os = !1;
function Ii() {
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
            t[ea]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function zi(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ur(() => {
    for (var l of t)
      e.removeEventListener(l, r);
  });
}
function mn(e) {
  var t = He, r = De;
  Zt(null), _n(null);
  try {
    return e();
  } finally {
    Zt(t), _n(r);
  }
}
function Fi(e, t, r, a = r) {
  e.addEventListener(t, () => mn(r));
  const s = (
    /** @type {any} */
    e[ea]
  );
  s ? e[ea] = () => {
    s(), a(!0);
  } : e[ea] = () => a(!0), Ii();
}
function Di(e) {
  let t = 0, r = tr(0), a;
  return () => {
    is() && (n(r), ma(() => (t === 0 && (a = It(() => e(() => Fr(r)))), t += 1, () => {
      an(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Fr(r));
      });
    })));
  };
}
var qi = qn | Sr;
function Bi(e, t, r, a) {
  new Hi(e, t, r, a);
}
class Hi {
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
  #b = Di(() => (this.#d = tr(this.#p), () => {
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
      var i = (
        /** @type {Effect} */
        De
      );
      i.b = this, i.f |= Fa, a(l);
    }, this.parent = /** @type {Effect} */
    De.b, this.transform_error = s ?? this.parent?.transform_error ?? ((l) => l), this.#a = Wr(() => {
      this.#v();
    }, qi);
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
        Ri();
        return;
      }
      r = !0, a && hi(), this.#i !== null && Zn(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (i) {
        Fn(i, this.#a && this.#a.parent);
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
        Ie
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
          Ie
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
    Ml(t, this.#f, this.#g);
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
    var r = De, a = He, s = jt;
    _n(this.#a), Zt(this.#a), mr(this.#a.ctx);
    try {
      return Bn.ensure(), t();
    } catch (l) {
      return Sl(l), null;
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
    Ie?.is_fork ? (this.#l && Ie.skip_effect(this.#l), this.#n && Ie.skip_effect(this.#n), this.#i && Ie.skip_effect(this.#i), Ie.oncommit(() => {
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
      const { reset: l, invoke_onerror: i } = this.#m(s);
      i(), r && (this.#i = this.#h(() => {
        try {
          return Vt(() => {
            var c = (
              /** @type {Effect} */
              De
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
function Ki(e, t, r, a) {
  const s = qr;
  var l = e.filter((h) => !h.settled), i = t.map(s);
  if (r.length === 0 && l.length === 0) {
    a(i);
    return;
  }
  var c = (
    /** @type {Effect} */
    De
  ), o = Yi(), d = l.length === 1 ? l[0].promise : l.length > 1 ? Promise.all(l.map((h) => h.promise)) : null;
  function f(h) {
    if ((c.f & Kt) === 0) {
      o();
      try {
        a([...i, ...h]);
      } catch (w) {
        Fn(w, c);
      }
      oa();
    }
  }
  var _ = Tl();
  if (r.length === 0) {
    d.then(() => f([])).finally(_);
    return;
  }
  function p() {
    Promise.all(r.map((h) => /* @__PURE__ */ Ui(h))).then(f).catch((h) => Fn(h, c)).finally(_);
  }
  d ? d.then(() => {
    o(), p(), oa();
  }) : p();
}
function Yi() {
  var e = (
    /** @type {Effect} */
    De
  ), t = He, r = jt, a = (
    /** @type {Batch} */
    Ie
  );
  return function(l = !0) {
    _n(e), Zt(t), mr(r), l && (e.f & Kt) === 0 && (a?.activate(), a?.apply());
  };
}
function oa(e = !0) {
  _n(null), Zt(null), mr(null), e && Ie?.deactivate();
}
function Tl() {
  var e = (
    /** @type {Effect} */
    De
  ), t = e.b, r = (
    /** @type {Batch} */
    Ie
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function qr(e) {
  var t = Tt | kt;
  return De !== null && (De.f |= Sr), {
    ctx: jt,
    deps: null,
    effects: null,
    equals: wl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      mt
    ),
    wv: 0,
    parent: De,
    ac: null
  };
}
const jr = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ui(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    De
  );
  a === null && ai();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), l = tr(
    /** @type {V} */
    mt
  ), i = !He, c = /* @__PURE__ */ new Set();
  return oc(() => {
    var o = (
      /** @type {Effect} */
      De
    ), d = pl();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (h) => {
        h !== Kr && d.reject(h);
      }).finally(oa);
    } catch (h) {
      d.reject(h), oa();
    }
    var f = (
      /** @type {Batch} */
      Ie
    );
    if (i) {
      if ((o.f & nr) !== 0)
        var _ = Tl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(o)?.reject(jr);
      else
        for (const h of c.values())
          h.reject(jr);
      c.add(d), f.async_deriveds.set(o, d);
    }
    const p = (h, w = void 0) => {
      _?.(), c.delete(d), w !== jr && (f.activate(), w ? (l.f |= Dn, wr(l, w)) : ((l.f & Dn) !== 0 && (l.f ^= Dn), wr(l, h)), f.deactivate());
    };
    d.promise.then(p, (h) => p(null, h || "unknown"));
  }), Ur(() => {
    for (const o of c)
      o.reject(jr);
  }), new Promise((o) => {
    function d(f) {
      function _() {
        f === s ? o(l) : d(s);
      }
      f.then(_, _);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function H(e) {
  const t = /* @__PURE__ */ qr(e);
  return Yl(t), t;
}
// @__NO_SIDE_EFFECTS__
function as(e) {
  const t = /* @__PURE__ */ qr(e);
  return t.equals = yl, t;
}
function Wi(e) {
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
  var t, r = De, a = e.parent;
  if (!Cn && a !== null && e.v !== mt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Kt | Ft)) !== 0)
    return Ai(), e.v;
  _n(a);
  try {
    e.f &= ~er, Wi(e), t = Vl(e);
  } finally {
    _n(r);
  }
  return t;
}
function Al(e) {
  var t = ss(e);
  if (!e.equals(t) && (e.wv = Wl(), (!Ie?.is_fork || e.deps === null) && (Ie !== null ? (Ie.capture(e, t, !0), Ka?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    dt(e, yt);
    return;
  }
  Cn || (sn !== null ? (is() || Ie?.is_fork) && sn.set(e, t) : rs(e));
}
function Gi(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && mn(() => {
        t.ac.abort(Kr), t.ac = null;
      }), t.fn !== null && (t.teardown = fn), Br(t, 0), cs(t));
}
function Pl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && yr(t);
}
let Ea = null, cr = null, Ie = null, Ka = null, sn = null, Ya = null, zr = !1, Ma = !1, hr = null, ta = null;
var Ns = 0;
let Vi = 1;
class Bn {
  id = Vi++;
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
        dt(s, kt), r(s);
      for (s of a.m)
        dt(s, on), r(s);
    }
    this.#g.add(t);
  }
  #_() {
    this.#e = !0, Ns++ > 1e3 && (this.#h(), Ji());
    for (const o of this.#c)
      this.#u.delete(o), dt(o, kt), this.schedule(o);
    for (const o of this.#u)
      dt(o, on), this.schedule(o);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = hr = [], a = [], s = ta = [];
    for (const o of t)
      try {
        this.#y(o, r, a);
      } catch (d) {
        throw jl(o), this.#b() || this.discard(), d;
      }
    if (Ie = null, s.length > 0) {
      var l = Bn.ensure();
      for (const o of s)
        l.schedule(o);
    }
    if (hr = null, ta = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [o, d] of this.#f)
        Cl(o, d);
      s.length > 0 && /** @type {unknown} */
      Ie.#_();
      return;
    }
    const i = this.#m();
    if (i) {
      this.#v(a), this.#v(r), i.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const o of this.#o) o(this);
    this.#o.clear(), Ka = this, Ls(a), Ls(r), Ka = null, this.#i?.resolve();
    var c = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ie
    );
    if (this.#l === 0 && (this.#s.length === 0 || c !== null) && this.#h(), this.#s.length > 0)
      if (c !== null) {
        const o = c;
        o.#s.push(...this.#s.filter((d) => !o.#s.includes(d)));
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
    t.f ^= yt;
    for (var s = t.first; s !== null; ) {
      var l = s.f, i = (l & (Qt | Rn)) !== 0, c = i && (l & yt) !== 0, o = c || (l & Ft) !== 0 || this.#f.has(s);
      if (!o && s.fn !== null) {
        i ? s.f ^= yt : (l & br) !== 0 ? r.push(s) : Gr(s) && ((l & Xt) !== 0 && this.#u.add(s), yr(s));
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
      if (s !== null && !((a.f & Tt) !== 0 && (a.f & (kt | on)) === 0))
        for (const c of s) {
          var l = c.f;
          if ((l & Tt) !== 0)
            r(
              /** @type {Derived} */
              c
            );
          else {
            var i = (
              /** @type {Effect} */
              c
            );
            l & (_r | Xt) && !this.async_deriveds.has(i) && (this.#u.delete(i), dt(i, kt), this.schedule(i));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), Ie = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Ml(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== mt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Dn) === 0 && (this.current.set(t, [r, a]), sn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    Ie = this;
  }
  deactivate() {
    Ie = null, sn = null;
  }
  flush() {
    try {
      Ma = !0, Ie = this, this.#_();
    } finally {
      Ns = 0, Ya = null, hr = null, ta = null, Ma = !1, Ie = null, sn = null, Qn.clear();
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
      for (const [p, [h, w]] of this.current) {
        if (_.current.has(p)) {
          var a = (
            /** @type {[any, boolean]} */
            _.current.get(p)[0]
          );
          if (t && h !== a)
            _.current.set(p, [h, w]);
          else
            continue;
        }
        r.push(p);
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
        else if (r.length > 0) {
          if (t)
            for (const p of this.#g)
              _.unskip_effect(p, (h) => {
                (h.f & (Xt | _r)) !== 0 ? _.schedule(h) : _.#v([h]);
              });
          _.activate();
          var i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
          for (var o of r)
            Rl(o, l, i, c);
          c = /* @__PURE__ */ new Map();
          var d = [..._.current].filter(([p, h]) => {
            const w = this.current.get(p);
            return w ? w[0] !== h[0] || w[1] !== h[1] : !0;
          }).map(([p]) => p);
          if (d.length > 0)
            for (const p of this.#p)
              (p.f & (Kt | Ft | sa)) === 0 && ls(p, d, c) && ((p.f & (_r | Xt)) !== 0 ? (dt(p, kt), _.schedule(p)) : _.#c.add(p));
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
    return (this.#i ??= pl()).promise;
  }
  static ensure() {
    if (Ie === null) {
      const t = Ie = new Bn();
      !Ma && !zr && an(() => {
        t.#e || t.flush();
      });
    }
    return Ie;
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
    if (Ya = t, t.b?.is_pending && (t.f & (br | ba | gl)) !== 0 && (t.f & nr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (hr !== null && r === De && (He === null || (He.f & Tt) === 0))
        return;
      if ((a & (Rn | Qt)) !== 0) {
        if ((a & yt) === 0)
          return;
        r.f ^= yt;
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
function Xi(e) {
  var t = zr;
  zr = !0;
  try {
    for (var r; ; ) {
      if (ji(), Ie === null)
        return (
          /** @type {T} */
          r
        );
      Ie.flush();
    }
  } finally {
    zr = t;
  }
}
function Ji() {
  try {
    ci();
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
      if ((a.f & (Kt | Ft)) === 0 && Gr(a) && (yn = /* @__PURE__ */ new Set(), yr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Bl(a), yn?.size > 0)) {
        Qn.clear();
        for (const s of yn) {
          if ((s.f & (Kt | Ft)) !== 0) continue;
          const l = [s];
          let i = s.parent;
          for (; i !== null; )
            yn.has(i) && (yn.delete(i), l.push(i)), i = i.parent;
          for (let c = l.length - 1; c >= 0; c--) {
            const o = l[c];
            (o.f & (Kt | Ft)) === 0 && yr(o);
          }
        }
        yn.clear();
      }
    }
    yn = null;
  }
}
function Rl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const l = s.f;
      (l & Tt) !== 0 ? Rl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (l & (_r | Xt)) !== 0 && (l & kt) === 0 && ls(s, t, a) && (dt(s, kt), os(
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
      if (aa.call(t, s))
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
  Ie.schedule(e);
}
function Cl(e, t) {
  if (!((e.f & Qt) !== 0 && (e.f & yt) !== 0)) {
    (e.f & kt) !== 0 ? t.d.push(e) : (e.f & on) !== 0 && t.m.push(e), dt(e, yt);
    for (var r = e.first; r !== null; )
      Cl(r, t), r = r.next;
  }
}
function jl(e) {
  dt(e, yt);
  for (var t = e.first; t !== null; )
    jl(t), t = t.next;
}
let ia = /* @__PURE__ */ new Set();
const Qn = /* @__PURE__ */ new Map();
let Ol = !1;
function tr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: wl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function J(e, t) {
  const r = tr(e);
  return Yl(r), r;
}
// @__NO_SIDE_EFFECTS__
function Qi(e, t = !1, r = !0) {
  const a = tr(e);
  return t || (a.equals = yl), a;
}
function b(e, t, r = !1) {
  He !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ln || (He.f & sa) !== 0) && kl() && (He.f & (Tt | Xt | _r | sa)) !== 0 && (hn === null || !hn.has(e)) && vi();
  let a = r ? Je(t) : t;
  return wr(e, a, ta);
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
      (e.f & kt) !== 0 && ss(s), sn === null && rs(s);
    }
    e.wv = Wl(), Nl(e, kt, r), De !== null && (De.f & yt) !== 0 && (De.f & (Qt | Rn)) === 0 && (Wt === null ? uc([e]) : Wt.push(e)), !a.is_fork && ia.size > 0 && !Ol && Zi();
  }
  return t;
}
function Zi() {
  Ol = !1;
  for (const e of ia) {
    (e.f & yt) !== 0 && dt(e, on);
    let t;
    try {
      t = Gr(e);
    } catch {
      t = !0;
    }
    t && yr(e);
  }
  ia.clear();
}
function $i(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function Fr(e) {
  b(e, e.v + 1);
}
function Nl(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, l = 0; l < s; l++) {
      var i = a[l], c = i.f, o = (c & kt) === 0;
      if (o && dt(i, t), (c & sa) !== 0)
        ia.add(
          /** @type {Effect} */
          i
        );
      else if ((c & Tt) !== 0) {
        var d = (
          /** @type {Derived} */
          i
        );
        sn?.delete(d), (c & er) === 0 && (c & Jt && (De === null || (De.f & la) === 0) && (i.f |= er), Nl(d, on, r));
      } else if (o) {
        var f = (
          /** @type {Effect} */
          i
        );
        (c & Xt) !== 0 && yn !== null && yn.add(f), r !== null ? r.push(f) : os(f);
      }
    }
}
function Je(e) {
  if (typeof e != "object" || e === null || Jn in e)
    return e;
  const t = hl(e);
  if (t !== Go && t !== Vo)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ns(e), s = /* @__PURE__ */ J(0), l = $n, i = (c) => {
    if ($n === l)
      return c();
    var o = He, d = $n;
    Zt(null), Fs(l);
    var f = c();
    return Zt(o), Fs(d), f;
  };
  return a && r.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(c, o, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && di();
        var f = r.get(o);
        return f === void 0 ? i(() => {
          var _ = /* @__PURE__ */ J(d.value);
          return r.set(o, _), _;
        }) : b(f, d.value, !0), !0;
      },
      deleteProperty(c, o) {
        var d = r.get(o);
        if (d === void 0) {
          if (o in c) {
            const f = i(() => /* @__PURE__ */ J(mt));
            r.set(o, f), Fr(s);
          }
        } else
          b(d, mt), Fr(s);
        return !0;
      },
      get(c, o, d) {
        if (o === Jn)
          return e;
        var f = r.get(o), _ = o in c;
        if (f === void 0 && (!_ || pr(c, o)?.writable) && (f = i(() => {
          var h = Je(_ ? c[o] : mt), w = /* @__PURE__ */ J(h);
          return w;
        }), r.set(o, f)), f !== void 0) {
          var p = n(f);
          return p === mt ? void 0 : p;
        }
        return Reflect.get(c, o, d);
      },
      getOwnPropertyDescriptor(c, o) {
        var d = Reflect.getOwnPropertyDescriptor(c, o);
        if (d && "value" in d) {
          var f = r.get(o);
          f && (d.value = n(f));
        } else if (d === void 0) {
          var _ = r.get(o), p = _?.v;
          if (_ !== void 0 && p !== mt)
            return {
              enumerable: !0,
              configurable: !0,
              value: p,
              writable: !0
            };
        }
        return d;
      },
      has(c, o) {
        if (o === Jn)
          return !0;
        var d = r.get(o), f = d !== void 0 && d.v !== mt || Reflect.has(c, o);
        if (d !== void 0 || De !== null && (!f || pr(c, o)?.writable)) {
          d === void 0 && (d = i(() => {
            var p = f ? Je(c[o]) : mt, h = /* @__PURE__ */ J(p);
            return h;
          }), r.set(o, d));
          var _ = n(d);
          if (_ === mt)
            return !1;
        }
        return f;
      },
      set(c, o, d, f) {
        var _ = r.get(o), p = o in c;
        if (a && o === "length")
          for (var h = d; h < /** @type {Source<number>} */
          _.v; h += 1) {
            var w = r.get(h + "");
            w !== void 0 ? b(w, mt) : h in c && (w = i(() => /* @__PURE__ */ J(mt)), r.set(h + "", w));
          }
        if (_ === void 0)
          (!p || pr(c, o)?.writable) && (_ = i(() => /* @__PURE__ */ J(void 0)), b(_, Je(d)), r.set(o, _));
        else {
          p = _.v !== mt;
          var y = i(() => Je(d));
          b(_, y);
        }
        var g = Reflect.getOwnPropertyDescriptor(c, o);
        if (g?.set && g.set.call(f, d), !p) {
          if (a && typeof o == "string") {
            var m = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(o);
            Number.isInteger(S) && S >= m.v && b(m, S + 1);
          }
          Fr(s);
        }
        return !0;
      },
      ownKeys(c) {
        n(s);
        var o = Reflect.ownKeys(c).filter((_) => {
          var p = r.get(_);
          return p === void 0 || p.v !== mt;
        });
        for (var [d, f] of r)
          f.v !== mt && !(d in c) && o.push(d);
        return o;
      },
      setPrototypeOf() {
        fi();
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
function ec(e, t) {
  return Object.is(Is(e), Is(t));
}
var zt, Ll, Il, zl;
function tc() {
  if (zt === void 0) {
    zt = window, Ll = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Il = pr(t, "firstChild").get, zl = pr(t, "nextSibling").get, js(e) && (e[qa] = void 0, e[_l] = null, e[Ba] = void 0, e.__e = void 0), js(r) && (r[Ha] = void 0);
  }
}
function Pn(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function xn(e) {
  return (
    /** @type {TemplateNode | null} */
    Il.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Yr(e) {
  return (
    /** @type {TemplateNode | null} */
    zl.call(e)
  );
}
function u(e, t) {
  return /* @__PURE__ */ xn(e);
}
function Le(e, t = !1) {
  {
    var r = /* @__PURE__ */ xn(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Yr(r) : r;
  }
}
function v(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Yr(a);
  return a;
}
function nc(e) {
  e.textContent = "";
}
function Fl() {
  return !1;
}
function rc(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function ac(e) {
  De === null && (He === null && ii(), oi()), Cn && li();
}
function sc(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function jn(e, t) {
  var r = De;
  r !== null && (r.f & Ft) !== 0 && (e |= Ft);
  var a = {
    ctx: jt,
    deps: null,
    nodes: null,
    f: e | kt | Jt,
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
  Ie?.register_created_effect(a);
  var s = a;
  if ((e & br) !== 0)
    hr !== null ? hr.push(a) : Bn.ensure().schedule(a);
  else if (t !== null) {
    try {
      yr(a);
    } catch (i) {
      throw Bt(a), i;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Sr) === 0 && (s = s.first, (e & Xt) !== 0 && (e & qn) !== 0 && s !== null && (s.f |= qn));
  }
  if (s !== null && (s.parent = r, r !== null && sc(s, r), He !== null && (He.f & Tt) !== 0 && (e & Rn) === 0)) {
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
function Ur(e) {
  const t = jn(ba, null);
  return dt(t, yt), t.teardown = e, t;
}
function wt(e) {
  ac();
  var t = (
    /** @type {Effect} */
    De.f
  ), r = !He && (t & Qt) !== 0 && jt !== null && !jt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      jt
    );
    (a.e ??= []).push(e);
  } else
    return Dl(e);
}
function Dl(e) {
  return jn(br | $o, e);
}
function lc(e) {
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
function oc(e) {
  return jn(_r | Sr, e);
}
function ma(e, t = 0) {
  return jn(ba | t, e);
}
function N(e, t = [], r = [], a = []) {
  Ki(a, t, r, (s) => {
    jn(ba, () => {
      e(...s.map(n));
    });
  });
}
function Wr(e, t = 0) {
  var r = jn(Xt | t, e);
  return r;
}
function Vt(e) {
  return jn(Qt | Sr, e);
}
function ql(e) {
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
      s.abort(Kr);
    });
    var a = r.next;
    (r.f & Rn) !== 0 ? r.parent = null : Bt(r, t), r = a;
  }
}
function ic(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Qt) === 0 && Bt(t), t = r;
  }
}
function Bt(e, t = !0) {
  var r = !1;
  (t || (e.f & Zo) !== 0) && e.nodes !== null && e.nodes.end !== null && (cc(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Da, cs(e, t && !r), Br(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const l of a)
      l.stop();
  ql(e), e.f ^= Da, e.f |= Kt;
  var s = e.parent;
  s !== null && s.first !== null && Bl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function cc(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Yr(e);
    e.remove(), e = r;
  }
}
function Bl(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Zn(e, t, r = !0) {
  var a = [];
  Hl(e, a, !0);
  var s = () => {
    r && Bt(e), t && t();
  }, l = a.length;
  if (l > 0) {
    var i = () => --l || s();
    for (var c of a)
      c.out(i);
  } else
    s();
}
function Hl(e, t, r) {
  if ((e.f & Ft) === 0) {
    e.f ^= Ft;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const c of a)
        (c.is_global || r) && t.push(c);
    for (var s = e.first; s !== null; ) {
      var l = s.next;
      if ((s.f & Rn) === 0) {
        var i = (s.f & qn) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Qt) !== 0 && (e.f & Xt) !== 0;
        Hl(s, t, i ? r : !1);
      }
      s = l;
    }
  }
}
function ca(e) {
  Kl(e, !0);
}
function Kl(e, t) {
  if ((e.f & Ft) !== 0) {
    e.f ^= Ft, (e.f & yt) === 0 && (dt(e, kt), Bn.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & qn) !== 0 || (r.f & Qt) !== 0;
      Kl(r, s ? t : !1), r = a;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const i of l)
        (i.is_global || t) && i.in();
  }
}
function us(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Yr(r);
      t.append(r), r = s;
    }
}
let na = !1, Cn = !1;
function zs(e) {
  Cn = e;
}
let He = null, ln = !1;
function Zt(e) {
  He = e;
}
let De = null;
function _n(e) {
  De = e;
}
let hn = null;
function Yl(e) {
  He !== null && (hn ??= /* @__PURE__ */ new Set()).add(e);
}
let qt = null, Ht = 0, Wt = null;
function uc(e) {
  Wt = e;
}
let Ul = 1, Vn = 0, $n = Vn;
function Fs(e) {
  $n = e;
}
function Wl() {
  return ++Ul;
}
function Gr(e) {
  var t = e.f;
  if ((t & kt) !== 0)
    return !0;
  if (t & Tt && (e.f &= ~er), (t & on) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var l = r[s];
      if (Gr(
        /** @type {Derived} */
        l
      ) && Al(
        /** @type {Derived} */
        l
      ), l.wv > e.wv)
        return !0;
    }
    (t & Jt) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sn === null && dt(e, yt);
  }
  return !1;
}
function Gl(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(hn !== null && hn.has(e)))
    for (var s = 0; s < a.length; s++) {
      var l = a[s];
      (l.f & Tt) !== 0 ? Gl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && (r ? dt(l, kt) : (l.f & yt) !== 0 && dt(l, on), os(
        /** @type {Effect} */
        l
      ));
    }
}
function Vl(e) {
  var t = qt, r = Ht, a = Wt, s = He, l = hn, i = jt, c = ln, o = $n, d = e.f;
  qt = /** @type {null | Value[]} */
  null, Ht = 0, Wt = null, He = (d & (Qt | Rn)) === 0 ? e : null, hn = null, mr(e.ctx), ln = !1, $n = ++Vn, e.ac !== null && (mn(() => {
    e.ac.abort(Kr);
  }), e.ac = null);
  try {
    e.f |= la;
    var f = (
      /** @type {Function} */
      e.fn
    ), _ = f();
    e.f |= nr;
    var p = e.deps, h = Ie?.is_fork;
    if (qt !== null) {
      var w;
      if (h || Br(e, Ht), p !== null && Ht > 0)
        for (p.length = Ht + qt.length, w = 0; w < qt.length; w++)
          p[Ht + w] = qt[w];
      else
        e.deps = p = qt;
      if (is() && (e.f & Jt) !== 0)
        for (w = Ht; w < p.length; w++)
          (p[w].reactions ??= []).push(e);
    } else !h && p !== null && Ht < p.length && (Br(e, Ht), p.length = Ht);
    if (kl() && Wt !== null && !ln && p !== null && (e.f & (Tt | on | kt)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Wt.length; w++)
        Gl(
          Wt[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Vn++, s.deps !== null)
        for (let y = 0; y < r; y += 1)
          s.deps[y].rv = Vn;
      if (t !== null)
        for (const y of t)
          y.rv = Vn;
      Wt !== null && (a === null ? a = Wt : a.push(.../** @type {Source[]} */
      Wt));
    }
    return (e.f & Dn) !== 0 && (e.f ^= Dn), _;
  } catch (y) {
    return Sl(y);
  } finally {
    e.f ^= la, qt = t, Ht = r, Wt = a, He = s, hn = l, mr(i), ln = c, $n = o;
  }
}
function dc(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Yo.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & Tt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (qt === null || !aa.call(qt, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    (l.f & Jt) !== 0 && (l.f ^= Jt, l.f &= ~er), l.v !== mt && rs(l), l.ac !== null && mn(() => {
      l.ac.abort(Kr), l.ac = null, dt(l, kt);
    }), Gi(l), Br(l, 0);
  }
}
function Br(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      dc(e, r[a]);
}
function yr(e) {
  var t = e.f;
  if ((t & Kt) === 0) {
    dt(e, yt);
    var r = De, a = na;
    De = e, na = (t & (Qt | Rn)) === 0;
    try {
      (t & (Xt | gl)) !== 0 ? ic(e) : cs(e), ql(e);
      var s = Vl(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Ul;
      var l;
    } finally {
      na = a, De = r;
    }
  }
}
async function ua() {
  await Promise.resolve(), Xi();
}
function n(e) {
  var t = e.f, r = (t & Tt) !== 0;
  if (He !== null && !ln) {
    var a = De !== null && (De.f & Kt) !== 0;
    if (!a && (hn === null || !hn.has(e))) {
      var s = He.deps;
      if ((He.f & la) !== 0)
        e.rv < Vn && (e.rv = Vn, qt === null && s !== null && s[Ht] === e ? Ht++ : qt === null ? qt = [e] : qt.push(e));
      else {
        He.deps ??= [], aa.call(He.deps, e) || He.deps.push(e);
        var l = e.reactions;
        l === null ? e.reactions = [He] : aa.call(l, He) || l.push(He);
      }
    }
  }
  if (Cn && Qn.has(e))
    return Qn.get(e);
  if (r) {
    var i = (
      /** @type {Derived} */
      e
    );
    if (Cn) {
      var c = i.v;
      return ((i.f & yt) === 0 && i.reactions !== null || Jl(i)) && (c = ss(i)), Qn.set(i, c), c;
    }
    var o = (i.f & Jt) === 0 && !ln && He !== null && (na || (He.f & Jt) !== 0), d = (i.f & nr) === 0;
    Gr(i) && (o && (i.f |= Jt), Al(i)), o && !d && (Pl(i), Xl(i));
  }
  if (sn?.has(e))
    return sn.get(e);
  if ((e.f & Dn) !== 0)
    throw e.v;
  return e.v;
}
function Xl(e) {
  if (e.f |= Jt, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & Tt) !== 0 && (t.f & Jt) === 0 && (Pl(
        /** @type {Derived} */
        t
      ), Xl(
        /** @type {Derived} */
        t
      ));
}
function Jl(e) {
  if (e.v === mt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (Qn.has(t) || (t.f & Tt) !== 0 && Jl(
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
const fc = ["touchstart", "touchmove"];
function vc(e) {
  return fc.includes(e);
}
const Or = Symbol("events"), Ql = /* @__PURE__ */ new Set(), Ua = /* @__PURE__ */ new Set();
function hc(e, t, r, a = {}) {
  function s(l) {
    if (a.capture || Wa.call(t, l), !l.cancelBubble)
      return mn(() => r?.call(this, l));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? an(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Ct(e, t, r, a, s) {
  var l = { capture: a, passive: s }, i = hc(e, t, r, l);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ur(() => {
    t.removeEventListener(e, i, l);
  });
}
function Q(e, t, r) {
  (t[Or] ??= {})[e] = r;
}
function at(e) {
  for (var t = 0; t < e.length; t++)
    Ql.add(e[t]);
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
  var i = 0, c = Ds === e && e[Or];
  if (c) {
    var o = s.indexOf(c);
    if (o !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[Or] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    o <= d && (i = o);
  }
  if (l = /** @type {Element} */
  s[i] || e.target, l !== t) {
    Uo(e, "currentTarget", {
      configurable: !0,
      get() {
        return l || r;
      }
    });
    var f = He, _ = De;
    Zt(null), _n(null);
    try {
      for (var p, h = []; l !== null && l !== t; ) {
        try {
          var w = l[Or]?.[a];
          w != null && (!/** @type {any} */
          l.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === l) && w.call(l, e);
        } catch (y) {
          p ? h.push(y) : p = y;
        }
        if (e.cancelBubble) break;
        i++, l = i < s.length ? (
          /** @type {Element} */
          s[i]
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
      e[Or] = t, delete e.currentTarget, Zt(f), _n(_);
    }
  }
}
const pc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function gc(e) {
  return (
    /** @type {string} */
    pc?.createHTML(e) ?? e
  );
}
function Zl(e) {
  var t = rc("template");
  return t.innerHTML = gc(e.replaceAll("<!>", "<!---->")), t.content;
}
function kr(e, t) {
  var r = (
    /** @type {Effect} */
    De
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
  var r = (t & ml) !== 0, a = (t & Mi) !== 0, s, l = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Zl(l ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ xn(s)));
    var i = (
      /** @type {TemplateNode} */
      a || Ll ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var c = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ xn(i)
      ), o = (
        /** @type {TemplateNode} */
        i.lastChild
      );
      kr(c, o);
    } else
      kr(i, i);
    return i;
  };
}
// @__NO_SIDE_EFFECTS__
function _c(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & ml) !== 0, l = `<${r}>${a ? e : "<!>" + e}</${r}>`, i;
  return () => {
    if (!i) {
      var c = (
        /** @type {DocumentFragment} */
        Zl(l)
      ), o = (
        /** @type {Element} */
        /* @__PURE__ */ xn(c)
      );
      if (s)
        for (i = document.createDocumentFragment(); /* @__PURE__ */ xn(o); )
          i.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ xn(o)
          );
      else
        i = /** @type {Element} */
        /* @__PURE__ */ xn(o);
    }
    var d = (
      /** @type {TemplateNode} */
      i.cloneNode(!0)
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
function $l(e, t) {
  return /* @__PURE__ */ _c(e, t, "svg");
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
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ga = !0;
function M(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Ha] ??= e.nodeValue) && (e[Ha] = r, e.nodeValue = `${r}`);
}
function bc(e, t) {
  return mc(e, t);
}
const Jr = /* @__PURE__ */ new Map();
function mc(e, { target: t, anchor: r, props: a = {}, events: s, context: l, intro: i = !0, transformError: c }) {
  tc();
  var o = void 0, d = lc(() => {
    var f = r ?? t.appendChild(Pn());
    Bi(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (h) => {
        Ze({});
        var w = (
          /** @type {ComponentContext} */
          jt
        );
        l && (w.c = l), s && (a.$$events = s), Ga = i, o = e(h, a) || {}, Ga = !0, $e();
      },
      c
    );
    var _ = /* @__PURE__ */ new Set(), p = (h) => {
      for (var w = 0; w < h.length; w++) {
        var y = h[w];
        if (!_.has(y)) {
          _.add(y);
          var g = vc(y);
          for (const z of [t, document]) {
            var m = Jr.get(z);
            m === void 0 && (m = /* @__PURE__ */ new Map(), Jr.set(z, m));
            var S = m.get(y);
            S === void 0 ? (z.addEventListener(y, Wa, { passive: g }), m.set(y, 1)) : m.set(y, S + 1);
          }
        }
      }
    };
    return p(_a(Ql)), Ua.add(p), () => {
      for (var h of _)
        for (const g of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Jr.get(g)
          ), y = (
            /** @type {number} */
            w.get(h)
          );
          --y == 0 ? (g.removeEventListener(h, Wa), w.delete(h), w.size === 0 && Jr.delete(g)) : w.set(h, y);
        }
      Ua.delete(p), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return wc.set(o, d), o;
}
let wc = /* @__PURE__ */ new WeakMap();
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
        ca(a), this.#o.delete(r);
      else {
        var s = this.#t.get(r);
        s && (ca(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [l, i] of this.#e) {
        if (this.#e.delete(l), l === t)
          break;
        const c = this.#t.get(i);
        c && (Bt(c.effect), this.#t.delete(i));
      }
      for (const [l, i] of this.#r) {
        if (l === r || this.#o.has(l)) continue;
        const c = () => {
          if (Array.from(this.#e.values()).includes(l)) {
            var d = document.createDocumentFragment();
            us(i, d), d.append(Pn()), this.#t.set(l, { effect: i, fragment: d });
          } else
            Bt(i);
          this.#o.delete(l), this.#r.delete(l);
        };
        this.#a || !a ? (this.#o.add(l), Zn(i, c, !1)) : c();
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
      Ie
    ), s = Fl();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var l = document.createDocumentFragment(), i = Pn();
        l.append(i), this.#t.set(t, {
          effect: Vt(() => r(i)),
          fragment: l
        });
      } else
        this.#r.set(
          t,
          Vt(() => r(this.anchor))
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
function U(e, t, r = !1) {
  var a = new ds(e), s = r ? qn : 0;
  function l(i, c) {
    a.ensure(i, c);
  }
  Wr(() => {
    var i = !1;
    t((c, o = 0) => {
      i = !0, l(o, c);
    }), i || l(-1, null);
  }, s);
}
const yc = Symbol("NaN");
function kc(e, t, r) {
  var a = new ds(e);
  Wr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    yc), a.ensure(s, r);
  });
}
function Sn(e, t) {
  return t;
}
function xc(e, t, r) {
  for (var a = [], s = t.length, l, i = t.length, c = 0; c < s; c++) {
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
          i -= 1;
      },
      !1
    );
  }
  if (i === 0) {
    var o = a.length === 0 && r !== null;
    if (o) {
      var d = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        d.parentNode
      );
      nc(f), f.append(d), e.items.clear();
    }
    Va(e, t, !o);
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
      l.f |= vn;
      const i = document.createDocumentFragment();
      us(l, i);
    } else
      Bt(t[s], r);
  }
}
var qs;
function Ge(e, t, r, a, s, l = null) {
  var i = e, c = /* @__PURE__ */ new Map(), o = (t & bl) !== 0;
  if (o) {
    var d = (
      /** @type {Element} */
      e
    );
    i = d.appendChild(Pn());
  }
  var f = null, _ = /* @__PURE__ */ as(() => {
    var z = r();
    return (
      /** @type {V[]} */
      ns(z) ? z : z == null ? [] : _a(z)
    );
  }), p, h = /* @__PURE__ */ new Map(), w = !0;
  function y(z) {
    (S.effect.f & Kt) === 0 && (S.pending.delete(z), S.fallback = f, Sc(S, p, i, t, a), f !== null && (p.length === 0 ? (f.f & vn) === 0 ? ca(f) : (f.f ^= vn, Nr(f, null, i)) : Zn(f, () => {
      f = null;
    })));
  }
  function g(z) {
    S.pending.delete(z);
  }
  var m = Wr(() => {
    p = /** @type {V[]} */
    n(_);
    for (var z = p.length, R = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Ie
    ), W = Fl(), ne = 0; ne < z; ne += 1) {
      var ae = p[ne], C = a(ae, ne), L = w ? null : c.get(C);
      L ? (L.v && wr(L.v, ae), L.i && wr(L.i, ne), W && D.unskip_effect(L.e)) : (L = Ec(
        c,
        w ? i : qs ??= Pn(),
        ae,
        C,
        ne,
        s,
        t,
        r
      ), w || (L.e.f |= vn), c.set(C, L)), R.add(C);
    }
    if (z === 0 && l && !f && (w ? f = Vt(() => l(i)) : (f = Vt(() => l(qs ??= Pn())), f.f |= vn)), z > R.size && si(), !w)
      if (h.set(D, R), W) {
        for (const [F, q] of c)
          R.has(F) || D.skip_effect(q.e);
        D.oncommit(y), D.ondiscard(g);
      } else
        y(D);
    n(_);
  }), S = { effect: m, items: c, pending: h, outrogroups: null, fallback: f };
  w = !1;
}
function Pr(e) {
  for (; e !== null && (e.f & Qt) === 0; )
    e = e.next;
  return e;
}
function Sc(e, t, r, a, s) {
  var l = (a & _i) !== 0, i = t.length, c = e.items, o = Pr(e.effect.first), d, f = null, _, p = [], h = [], w, y, g, m;
  if (l)
    for (m = 0; m < i; m += 1)
      w = t[m], y = s(w, m), g = /** @type {EachItem} */
      c.get(y).e, (g.f & vn) === 0 && (g.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(g));
  for (m = 0; m < i; m += 1) {
    if (w = t[m], y = s(w, m), g = /** @type {EachItem} */
    c.get(y).e, e.outrogroups !== null)
      for (const L of e.outrogroups)
        L.pending.delete(g), L.done.delete(g);
    if ((g.f & Ft) !== 0 && (ca(g), l && (g.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & vn) !== 0)
      if (g.f ^= vn, g === o)
        Nr(g, null, r);
      else {
        var S = f ? f.next : o;
        g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), zn(e, f, g), zn(e, g, S), Nr(g, S, r), f = g, p = [], h = [], o = Pr(f.next);
        continue;
      }
    if (g !== o) {
      if (d !== void 0 && d.has(g)) {
        if (p.length < h.length) {
          var z = h[0], R;
          f = z.prev;
          var D = p[0], W = p[p.length - 1];
          for (R = 0; R < p.length; R += 1)
            Nr(p[R], z, r);
          for (R = 0; R < h.length; R += 1)
            d.delete(h[R]);
          zn(e, D.prev, W.next), zn(e, f, D), zn(e, W, z), o = z, f = W, m -= 1, p = [], h = [];
        } else
          d.delete(g), Nr(g, o, r), zn(e, g.prev, g.next), zn(e, g, f === null ? e.effect.first : f.next), zn(e, f, g), f = g;
        continue;
      }
      for (p = [], h = []; o !== null && o !== g; )
        (d ??= /* @__PURE__ */ new Set()).add(o), h.push(o), o = Pr(o.next);
      if (o === null)
        continue;
    }
    (g.f & vn) === 0 && p.push(g), f = g, o = Pr(g.next);
  }
  if (e.outrogroups !== null) {
    for (const L of e.outrogroups)
      L.pending.size === 0 && (Va(e, _a(L.done)), e.outrogroups?.delete(L));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (o !== null || d !== void 0) {
    var ne = [];
    if (d !== void 0)
      for (g of d)
        (g.f & Ft) === 0 && ne.push(g);
    for (; o !== null; )
      (o.f & Ft) === 0 && o !== e.fallback && ne.push(o), o = Pr(o.next);
    var ae = ne.length;
    if (ae > 0) {
      var C = (a & bl) !== 0 && i === 0 ? r : null;
      if (l) {
        for (m = 0; m < ae; m += 1)
          ne[m].nodes?.a?.measure();
        for (m = 0; m < ae; m += 1)
          ne[m].nodes?.a?.fix();
      }
      xc(e, ne, C);
    }
  }
  l && an(() => {
    if (_ !== void 0)
      for (g of _)
        g.nodes?.a?.apply();
  });
}
function Ec(e, t, r, a, s, l, i, c) {
  var o = (i & pi) !== 0 ? (i & bi) === 0 ? /* @__PURE__ */ Qi(r, !1, !1) : tr(r) : null, d = (i & gi) !== 0 ? tr(s) : null;
  return {
    v: o,
    i: d,
    e: Vt(() => (l(t, o ?? r, d ?? s, c), () => {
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
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Yr(a)
      );
      if (l.before(a), a === s)
        return;
      a = i;
    }
}
function zn(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function fs(e, t, ...r) {
  var a = new ds(e);
  Wr(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((l) => s(l, ...r)));
  }, qn);
}
const Mc = () => performance.now(), En = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Mc(),
  tasks: /* @__PURE__ */ new Set()
};
function eo() {
  const e = En.now();
  En.tasks.forEach((t) => {
    t.c(e) || (En.tasks.delete(t), t.f());
  }), En.tasks.size !== 0 && En.tick(eo);
}
function Tc(e) {
  let t;
  return En.tasks.size === 0 && En.tick(eo), {
    promise: new Promise((r) => {
      En.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      En.tasks.delete(t);
    }
  };
}
function Qr(e, t) {
  mn(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Ac(e) {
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
    const i = Ac(s.trim());
    t[i] = l.trim();
  }
  return t;
}
const Pc = (e) => e;
function da(e, t, r, a) {
  var s = (e & xi) !== 0, l = (e & Si) !== 0, i = s && l, c = (e & Ei) !== 0, o = i ? "both" : s ? "in" : "out", d, f = t.inert, _ = t.style.overflow, p, h;
  function w() {
    return mn(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: o
    }));
  }
  var y = {
    is_global: c,
    in() {
      if (t.inert = f, !s) {
        h?.abort(), h?.reset?.();
        return;
      }
      l || p?.abort(), p = Xa(
        t,
        w(),
        h,
        1,
        () => {
          Qr(t, "introstart");
        },
        () => {
          Qr(t, "introend"), p?.abort(), p = d = void 0, t.style.overflow = _;
        }
      );
    },
    out(z) {
      if (!l) {
        z?.(), d = void 0;
        return;
      }
      t.inert = !0, h = Xa(
        t,
        w(),
        p,
        0,
        () => {
          Qr(t, "outrostart");
        },
        () => {
          Qr(t, "outroend"), z?.();
        }
      );
    },
    stop: () => {
      p?.abort(), h?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    De
  );
  if ((g.nodes.t ??= []).push(y), s && Ga) {
    var m = c;
    if (!m) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & qn) !== 0; )
        for (; (S = S.parent) && (S.f & Xt) === 0; )
          ;
      m = !S || (S.f & nr) !== 0;
    }
    m && Er(() => {
      It(() => y.in());
    });
  }
}
function Xa(e, t, r, a, s, l) {
  var i = a === 1;
  if (Xo(t)) {
    var c, o = !1;
    return an(() => {
      if (!o) {
        var m = t({ direction: i ? "in" : "out" });
        c = Xa(e, m, r, a, s, l);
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
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), l(), {
      abort: fn,
      deactivate: fn,
      reset: fn,
      t: () => a
    };
  const { delay: d = 0, css: f, tick: _, easing: p = Pc } = t;
  var h = [];
  if (i && r === void 0 && (_ && _(0, 1), f)) {
    var w = Bs(f(0, 1));
    h.push(w, w);
  }
  var y = () => 1 - a, g = e.animate(h, { duration: d, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var m = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - m, z = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), R = [];
    if (z > 0) {
      var D = !1;
      if (f)
        for (var W = Math.ceil(z / 16.666666666666668), ne = 0; ne <= W; ne += 1) {
          var ae = m + S * p(ne / W), C = Bs(f(ae, 1 - ae));
          R.push(C), D ||= C.overflow === "hidden";
        }
      D && (e.style.overflow = "hidden"), y = () => {
        var L = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return m + S * p(L / z);
      }, _ && Tc(() => {
        if (g.playState !== "running") return !1;
        var L = y();
        return _(L, 1 - L), !0;
      });
    }
    g = e.animate(R, { duration: z, fill: "forwards" }), g.onfinish = () => {
      y = () => a, _?.(a, 1 - a), l();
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
    t: () => y()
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
function to(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = to(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Rc() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = to(e)) && (a && (a += " "), a += t);
  return a;
}
function Cc(e) {
  return typeof e == "object" ? Rc(e) : e ?? "";
}
const Hs = [...` 	
\r\f \v\uFEFF`];
function jc(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var l = s.length, i = 0; (i = a.indexOf(s, i)) >= 0; ) {
          var c = i + l;
          (i === 0 || Hs.includes(a[i - 1])) && (c === a.length || Hs.includes(a[c])) ? a = (i === 0 ? "" : a.substring(0, i)) + a.substring(c + 1) : i = c;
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
function Oc(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Ks(a)), s && (r += Ks(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Re(e, t, r, a, s, l) {
  var i = (
    /** @type {any} */
    e[qa]
  );
  if (i !== r || i === void 0) {
    var c = jc(r, a, l);
    c == null ? e.removeAttribute("class") : e.className = c, e[qa] = r;
  } else if (l && s !== l)
    for (var o in l) {
      var d = !!l[o];
      (s == null || d !== !!s[o]) && e.classList.toggle(o, d);
    }
  return l;
}
function Ta(e, t = {}, r, a) {
  for (var s in r) {
    var l = r[s];
    t[s] !== l && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, l, a));
  }
}
function pt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ba]
  );
  if (s !== t) {
    var l = Oc(t, a);
    l == null ? e.removeAttribute("style") : e.style.cssText = l, e[Ba] = t;
  } else a && (Array.isArray(a) ? (Ta(e, r?.[0], a[0]), Ta(e, r?.[1], a[1], "important")) : Ta(e, r, a));
  return a;
}
function Lr(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ns(t))
      return Pi();
    for (var a of e.options)
      a.selected = t.includes(Ys(a));
    return;
  }
  for (a of e.options) {
    var s = Ys(a);
    if (ec(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Zr(e) {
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
  }), Ur(() => {
    t.disconnect();
  });
}
function Ys(e) {
  return "__value" in e ? e.__value : e.value;
}
const Nc = Symbol("is custom element"), Lc = Symbol("is html"), Ic = ni ? "progress" : "PROGRESS";
function dr(e, t) {
  var r = vs(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Ic) || (e.value = t ?? "");
}
function zc(e, t) {
  var r = vs(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function Ee(e, t, r, a) {
  var s = vs(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[ti] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && Fc(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function vs(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[_l] ??= {
      [Nc]: e.nodeName.includes("-"),
      [Lc]: e.namespaceURI === Ti
    }
  );
}
var Us = /* @__PURE__ */ new Map();
function Fc(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Us.get(t);
  if (r) return r;
  Us.set(t, r = []);
  for (var a, s = e, l = Element.prototype; l !== s; ) {
    a = Wo(s);
    for (var i in a)
      a[i].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      i !== "innerHTML" && i !== "textContent" && i !== "innerText" && r.push(i);
    s = hl(s);
  }
  return r;
}
function no(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  Fi(e, "input", async (s) => {
    var l = s ? e.defaultValue : e.value;
    if (l = Aa(e) ? Pa(l) : l, r(l), Ie !== null && a.add(Ie), await ua(), l !== (l = t())) {
      var i = e.selectionStart, c = e.selectionEnd, o = e.value.length;
      if (e.value = l ?? "", c !== null) {
        var d = e.value.length;
        i === c && c === o && d > o ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = i, e.selectionEnd = Math.min(c, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  It(t) == null && e.value && (r(Aa(e) ? Pa(e.value) : e.value), Ie !== null && a.add(Ie)), ma(() => {
    var s = t();
    if (e === document.activeElement) {
      var l = (
        /** @type {Batch} */
        Ie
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
var Dc = /* @__PURE__ */ new hs({
  box: "border-box"
});
function Hr(e, t, r) {
  var a = Dc.observe(e, () => r(e[t]));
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
    De
  );
  return Er(() => {
    var i, c;
    return ma(() => {
      i = c, c = [], It(() => {
        Ra(r(...c), e) || (t(e, ...c), i && Ra(r(...i), e) && t(null, ...i));
      });
    }), () => {
      let o = l;
      for (; o !== s && o.parent !== null && o.parent.f & Da; )
        o = o.parent;
      const d = () => {
        c && Ra(r(...c), e) && t(null, ...c);
      }, f = o.teardown;
      o.teardown = () => {
        d(), f?.();
      };
    };
  }), e;
}
function qc(e, t, r = t) {
  var a = e === "x", s = () => mn(() => {
    l = !0, clearTimeout(i), i = setTimeout(c, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var l = !1, i, c = () => {
    l = !1;
  }, o = !0;
  ma(() => {
    var d = t();
    o ? o = !1 : !l && d != null && (l = !0, clearTimeout(i), scrollTo(window.scrollX, d), i = setTimeout(c, 100));
  }), Er(s), Ur(() => {
    removeEventListener("scroll", s);
  });
}
function ro(e, t) {
  zi(window, ["resize"], () => mn(() => t(window[e])));
}
function se(e, t, r, a) {
  var s = !0, l = (r & yi) !== 0, i = (r & ki) !== 0, c = (
    /** @type {V} */
    a
  ), o = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => i && s ? (d ??= /* @__PURE__ */ qr(
    /** @type {() => V} */
    a
  ), n(d)) : (o && (o = !1, c = i ? It(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), c);
  let _;
  if (l) {
    var p = Jn in e || ei in e;
    _ = pr(e, t)?.set ?? (p && t in e ? (R) => e[t] = R : void 0);
  }
  var h, w = !1;
  l ? [h, w] = Ni(() => (
    /** @type {V} */
    e[t]
  )) : h = /** @type {V} */
  e[t], h === void 0 && a !== void 0 && (h = f(), _ && (ui(), _(h)));
  var y;
  if (y = () => {
    var R = (
      /** @type {V} */
      e[t]
    );
    return R === void 0 ? f() : (o = !0, R);
  }, (r & wi) === 0)
    return y;
  if (_) {
    var g = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, D) {
        return arguments.length > 0 ? ((!D || g || w) && _(D ? y() : R), R) : y();
      })
    );
  }
  var m = !1, S = ((r & mi) !== 0 ? qr : as)(() => (m = !1, y()));
  l && n(S);
  var z = (
    /** @type {Effect} */
    De
  );
  return (
    /** @type {() => V} */
    (function(R, D) {
      if (arguments.length > 0) {
        const W = D ? n(S) : l ? Je(R) : R;
        return b(S, W), m = !0, c !== void 0 && (c = W), R;
      }
      return Cn && m || (z.f & Kt) !== 0 ? S.v : n(S);
    })
  );
}
function $t(e) {
  jt === null && ri(), wt(() => {
    const t = It(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const Bc = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Bc);
function Hc(e) {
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
  const r = await fetch(e + Hc(t));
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
const it = {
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
function Kc() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, l = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: l });
  };
}
function Yc(e, t) {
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
function qe(e) {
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
}, ao = (e) => `/api/import/t/${e.s}.webp`, Xs = (e) => `/api/import/p/${e.s}.webp`, Uc = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, fa = (e) => Uc[e.hint], so = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Ja = (e) => e ? Dr(e) : "No reliable date";
function Wc(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
const Un = (e, t, r = t + "s") => `${qe(e)} ${e === 1 ? t : r}`, Qa = (e, t) => [e && Un(e, "photo"), t && Un(t, "video")].filter(Boolean).join(" and ");
var ur = /* @__PURE__ */ T('<li class="svelte-7wjaef"> </li>'), Gc = /* @__PURE__ */ T(`<div class="verdict good svelte-7wjaef"><strong class="svelte-7wjaef">Everything is accounted for.</strong> Every photo and video in <span class="mono"> </span> is now either in the library
      or was turned down by you.</div>`), Vc = /* @__PURE__ */ T(`<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not checked.</strong> <span class="mono"> </span> was gone before the last check, so this cannot say
      whether everything on it arrived. Put it back and look again to find out.</div>`), Xc = /* @__PURE__ */ T('<p class="svelte-7wjaef"><span class="mono"> </span> <span class="why svelte-7wjaef"> </span></p>'), Jc = /* @__PURE__ */ T('<p class="why svelte-7wjaef"> </p>'), Qc = /* @__PURE__ */ T('<div class="verdict bad svelte-7wjaef"><strong class="svelte-7wjaef">Not everything is accounted for.</strong> <span class="mono"> </span> </div> <div class="problems svelte-7wjaef"><!> <!></div>', 1), Zc = /* @__PURE__ */ T('<section class="svelte-7wjaef"><h2 class="svelte-7wjaef"> </h2> <ul class="svelte-7wjaef"><!> <!> <!> <!> <!> <!></ul> <!> <footer class="svelte-7wjaef"><a class="primary svelte-7wjaef" href="/">See them in the library</a> <button class="svelte-7wjaef">Add more</button></footer></section>');
function $c(e, t) {
  Ze(t, !0);
  const r = /* @__PURE__ */ H(() => t.batch.summary), a = /* @__PURE__ */ H(() => Qa(n(r).photos, n(r).videos)), s = /* @__PURE__ */ H(() => Object.values(n(r).other).reduce((I, V) => I + V, 0)), l = /* @__PURE__ */ H(() => Object.keys(n(r).other).slice(0, 6).join(" "));
  var i = Zc(), c = u(i), o = u(c), d = v(c, 2), f = u(d);
  {
    var _ = (I) => {
      var V = ur(), X = u(V);
      N((te) => M(X, `${te ?? ""} copied into the library and checked`), [() => At(n(r).bytes)]), k(I, V);
    };
    U(f, (I) => {
      n(r).bytes && I(_);
    });
  }
  var p = v(f, 2);
  {
    var h = (I) => {
      var V = ur(), X = u(V);
      N((te) => M(X, `${te ?? ""} turned down, and remembered for next time`), [() => qe(n(r).discarded)]), k(I, V);
    };
    U(p, (I) => {
      n(r).discarded && I(h);
    });
  }
  var w = v(p, 2);
  {
    var y = (I) => {
      var V = ur(), X = u(V);
      N((te) => M(X, `${te ?? ""} already in the library`), [() => Un(n(r).library, "file was", "files were")]), k(I, V);
    };
    U(w, (I) => {
      n(r).library && I(y);
    });
  }
  var g = v(w, 2);
  {
    var m = (I) => {
      var V = ur(), X = u(V);
      N((te) => M(X, `${te ?? ""} you turned down before`), [() => Un(n(r).turned_down, "file", "files")]), k(I, V);
    };
    U(g, (I) => {
      n(r).turned_down && I(m);
    });
  }
  var S = v(g, 2);
  {
    var z = (I) => {
      var V = ur(), X = u(V);
      N((te) => M(X, `${te ?? ""} of another here`), [
        () => Un(n(r).repeats, "file was a repeat", "files were repeats")
      ]), k(I, V);
    };
    U(S, (I) => {
      n(r).repeats && I(z);
    });
  }
  var R = v(S, 2);
  {
    var D = (I) => {
      var V = ur(), X = u(V);
      N((te) => M(X, `${te ?? ""} (${n(l) ?? ""})`), [
        () => Un(n(s), "other file, not a photo or video", "other files, not photos or videos")
      ]), k(I, V);
    };
    U(R, (I) => {
      n(s) && I(D);
    });
  }
  var W = v(d, 2);
  {
    var ne = (I) => {
      var V = Gc(), X = v(u(V), 2), te = u(X);
      N(() => M(te, t.batch.source)), k(I, V);
    }, ae = (I) => {
      var V = Vc(), X = v(u(V), 2), te = u(X);
      N(() => M(te, t.batch.source)), k(I, V);
    }, C = (I) => {
      var V = Qc(), X = Le(V), te = v(u(X)), ue = v(te), pe = u(ue), he = v(ue), ie = v(X, 2), O = u(ie);
      Ge(O, 17, () => n(r).problems, (oe) => oe.name + oe.why, (oe, _e) => {
        var K = Xc(), de = u(K), Se = u(de), we = v(de, 2), ce = u(we);
        N(() => {
          M(Se, n(_e).name), M(ce, n(_e).why);
        }), k(oe, K);
      });
      var le = v(O, 2);
      {
        var $ = (oe) => {
          var _e = Jc(), K = u(_e);
          N((de) => M(K, `and ${de ?? ""} more`), [
            () => qe(n(r).problem_count - n(r).problems.length)
          ]), k(oe, _e);
        };
        U(le, (oe) => {
          n(r).problem_count > n(r).problems.length && oe($);
        });
      }
      N(
        (oe) => {
          M(te, ` ${oe ?? ""} in `), M(pe, t.batch.source), M(he, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down:`);
        },
        [() => Un(n(r).problem_count, "file")]
      ), k(I, V);
    };
    U(W, (I) => {
      n(r).complete ? I(ne) : n(r).checked ? I(C, -1) : I(ae, 1);
    });
  }
  var L = v(W, 2), F = u(L), q = v(F, 2);
  N(() => M(o, n(a) ? `${n(a)} added` : "Nothing new was added")), Q("click", F, function(...I) {
    t.onread?.apply(this, I);
  }), Q("click", q, function(...I) {
    t.onread?.apply(this, I);
  }), k(e, i), $e();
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
}, eu = [
  { dark: "tint", light: "tintLight", base: Wn },
  { dark: "sheet", light: "sheetLight", base: Mn },
  { dark: "control", light: "controlLight", base: Mn },
  { dark: "ink", light: "inkLight", base: Mn },
  { dark: "tally", light: "tallyLight", base: Mn },
  { dark: "tallyInk", light: "tallyInkLight", base: Mn }
], $a = /* @__PURE__ */ new Set();
let rn = { ...Mn };
function tu() {
  return rn;
}
function Ca(e) {
  rn = au(e), ps();
  for (const t of $a) t(rn);
  return rn;
}
function nu(e) {
  return $a.add(e), () => $a.delete(e);
}
function Ir(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function ru(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: Mt(Ir(e.r, t.r), 0, 255),
    g: Mt(Ir(e.g, t.g), 0, 255),
    b: Mt(Ir(e.b, t.b), 0, 255),
    a: Mt(Ir(e.a, t.a), 0, 1)
  };
}
function au(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Mn))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = ru(t[a], s) : r[a] = Ir(t[a], s);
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
const su = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function lu(e, t, r) {
  const a = Mt(r.shapeRoundness, 2, 7), s = e / 2, l = t / 2, i = Math.min(r.shapeRadius, s, l), c = s - i, o = l - i, d = 8, f = [];
  for (let h = 0; h <= d; h++) {
    const w = h / d * (Math.PI / 2);
    f.push([i * Math.cos(w) ** (2 / a), i * Math.sin(w) ** (2 / a)]);
  }
  const _ = [], p = (h, w, y, g) => {
    let m = Math.atan2(h, -w);
    m < 0 && (m += Math.PI * 2);
    let S = Math.atan2(g, y);
    S < 0 && (S += Math.PI * 2);
    const z = ut(Qs(S, r), 3);
    _.push(`rgba(255, 255, 255, ${z}) ${ut(m / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -l, 0, 1);
  for (const [h, w, y] of su)
    for (let g = 0; g <= d; g++) {
      const [m, S] = f[y ? d - g : g];
      p(h * (c + m), w * (o + S), h * m ** (a - 1), -w * S ** (a - 1));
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
function ou(e, t, r, a, s, l) {
  const i = Math.abs(e) - r + s, c = Math.abs(t) - a + s, o = Math.max(i, 0), d = Math.max(c, 0), f = l === 2 ? Math.hypot(o, d) : (o ** l + d ** l) ** (1 / l);
  return Math.min(Math.max(i, c), 0) + f - s;
}
function iu(e, t, r) {
  const a = e / 2, s = t / 2, l = Mt(r.shapeRoundness, 2, 7), i = Math.min(r.shapeRadius, Math.min(e, t) / 2), c = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), o = Math.max(1.0001, r.refFactor), d = (p, h) => ou(p - a, h - s, a, s, i, l), f = 256, _ = new Float32Array(f + 1);
  for (let p = 0; p <= f; p++) {
    const h = 1 - p / f, w = Math.asin(Mt(h * h, 0, 1)), y = Math.asin(Mt(Math.sin(w) / o, 0, 1));
    _[p] = Math.tan(w - y) * c;
  }
  return (p, h) => {
    const w = -d(p, h);
    if (w < 0 || w >= c) return null;
    const y = _[Math.round(w / c * f)];
    if (y === 0) return null;
    const g = 0.75, m = d(p + g, h) - d(p - g, h), S = d(p, h + g) - d(p, h - g), z = Math.hypot(m, S);
    if (z === 0) return null;
    const R = -y / z;
    return { dx: m * R, dy: S * R };
  };
}
function cu(e, t, r) {
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const s = a.getContext("2d"), l = s.createImageData(e, t), i = l.data, c = e * t, o = new Float32Array(c), d = new Float32Array(c);
  let f = 0;
  for (let p = 0; p < t; p++)
    for (let h = 0; h < e; h++) {
      const w = r(h + 0.5, p + 0.5);
      if (!w) continue;
      const y = p * e + h;
      o[y] = w.dx, d[y] = w.dy;
      const g = Math.hypot(w.dx, w.dy);
      g > f && (f = g);
    }
  const _ = f > 0 ? 127 / f : 0;
  for (let p = 0; p < c; p++) {
    const h = p * 4;
    i[h] = 128 + Mt(Math.round(o[p] * _), -127, 127), i[h + 1] = 128 + Mt(Math.round(d[p] * _), -127, 127), i[h + 2] = 128, i[h + 3] = 255;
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
let Rr = null, uu = 0;
function du() {
  if (Rr) return Rr;
  const e = document.createElementNS(Za, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Rr = document.createElementNS(Za, "defs"), e.appendChild(Rr), document.body.appendChild(e), Rr;
}
function gn(e) {
  const t = `glass-refract-${++uu}`, r = document.createElementNS(Za, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), du().appendChild(r);
  let a = 0, s = 0, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let o = null, d = "";
  function f() {
    e.style.setProperty("--glass-pre", rn.blurEdge ? "" : d), e.style.setProperty("--glass-post", rn.blurEdge ? d : "");
  }
  function _() {
    const m = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return m.endsWith("px") ? { ...rn, shapeRadius: Number.parseFloat(m) } : rn;
  }
  function p() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", lu(a, s, _()));
  }
  function h() {
    if (a < 2 || s < 2) return;
    const m = _(), S = cu(a, s, iu(a, s, m)), z = m.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${S.url}" result="map"/>` + Oa(S.scale * (1 + z), ja[0], "r") + Oa(S.scale, ja[1], "g") + Oa(S.scale * (1 - z), ja[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, f(), getComputedStyle(e).backdropFilter.includes("url(") || (d = "", f()), o = c.map((R) => rn[R]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, h();
    }));
  }
  const y = new ResizeObserver(([m]) => {
    const S = m.borderBoxSize?.[0], z = S ? { w: Math.round(S.inlineSize), h: Math.round(S.blockSize) } : { w: Math.round(m.contentRect.width), h: Math.round(m.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, p(), w());
  });
  y.observe(e);
  const g = nu(() => {
    p(), c.map((m) => rn[m]).join(" ") !== o ? w() : f();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), g(), y.disconnect(), r.remove(), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
const fu = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function lo(e) {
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
  const l = Cr(s), i = l.indexOf(t);
  let c;
  if (e.key === "Home") c = l[0];
  else if (e.key === "End") c = l[l.length - 1];
  else {
    const [o, d] = fu[e.key] ?? [];
    if (!o) return;
    const f = t.closest("[data-row]");
    if (f && o === "x") c = Cr(f)[Cr(f).indexOf(t) + d];
    else if (f) {
      const _ = Cr(f);
      c = l[l.indexOf(d > 0 ? _[_.length - 1] : _[0]) + d];
    } else if (o === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      c = l[i + d];
    else {
      const _ = [...r.querySelectorAll("[data-col]")], p = _[_.indexOf(s) + d], h = p ? Cr(p) : [];
      c = h.find((w) => w.dataset.current === "true") ?? h[0];
    }
  }
  e.preventDefault(), c?.focus();
}
function Cr(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function va(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
var vu = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), hu = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function oo(e, t) {
  Ze(t, !0);
  let r = se(t, "items", 19, () => []), a = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(0);
  wt(() => {
    b(l, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(i, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var o = hu();
  Ct("pointerdown", zt, (f) => n(s) && !n(s).contains(f.target) && a()()), Ct("scroll", zt, () => a()()), Ct("blur", zt, () => a()()), Ct("keydown", zt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let d;
  Ge(o, 21, r, (f) => f.label, (f, _) => {
    var p = vu(), h = u(p), w = u(h);
    N(() => M(w, n(_).label)), Q("click", p, () => c(n(_))), k(f, p);
  }), bn(o, (f) => b(s, f), () => n(s)), pn(o, (f) => gn?.(f)), N(() => d = pt(o, "", d, { left: `${n(l) ?? ""}px`, top: `${n(i) ?? ""}px` })), Q("keydown", o, function(...f) {
    lo?.apply(this, f);
  }), Q("contextmenu", o, (f) => f.preventDefault()), da(1, o, () => va, () => ({ duration: 140 })), da(2, o, () => va, () => ({ duration: 90 })), k(e, o), $e();
}
at(["keydown", "contextmenu", "click"]);
var pu = /* @__PURE__ */ T('<button class="menu">Back</button>'), gu = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button class="menu go"> </button></footer></dialog>');
function Na(e, t) {
  Ze(t, !0);
  let r = se(t, "back", 3, !0), a = /* @__PURE__ */ J(void 0);
  wt(() => n(a).showModal());
  var s = gu(), l = u(s), i = u(l), c = v(l, 2);
  fs(c, () => t.children);
  var o = v(c, 2), d = u(o);
  {
    var f = (h) => {
      var w = pu();
      Q("click", w, function(...y) {
        t.onno?.apply(this, y);
      }), k(h, w);
    };
    U(d, (h) => {
      r() && h(f);
    });
  }
  var _ = v(d, 2), p = u(_);
  pn(s, (h) => gn?.(h)), bn(s, (h) => b(a, h), () => n(a)), N(() => {
    M(i, t.title), M(p, t.yes);
  }), Ct("cancel", s, (h) => {
    h.preventDefault(), t.onno();
  }), Q("keydown", s, (h) => h.stopPropagation()), Q("click", _, function(...h) {
    t.onyes?.apply(this, h);
  }), k(e, s), $e();
}
at(["keydown", "click"]);
const Yn = 236, _u = 300, ha = 6, fr = 8, io = 12, bu = 38, Zs = 58, co = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function mu(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: so(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((l) => l.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function wu(e, t) {
  const r = [];
  let a = 0, s = [];
  const l = () => {
    s.length && (a = $s(r, s, a, t)), s = [];
  }, i = mu(e);
  for (const c of new Set(i.map((o) => o.day))) {
    const o = i.filter((f) => f.day === c), d = o.flatMap((f) => f.items.flatMap((_) => _.index ?? []));
    r.push({ day: c, top: a, height: Zs, indices: d }), a += Zs;
    for (const f of o) {
      const _ = { unit: f, items: f.items, first: !0 };
      if (vr([_], t) < Yn * 0.8) {
        l();
        let w = [], y = !0;
        for (const g of f.items)
          w.push(g), vr([{ unit: f, items: w }], t) <= Yn && (a = $s(r, [{ unit: f, items: w, first: y }], a, t), w = [], y = !1);
        w.length && (s = [{ unit: f, items: w, first: y }]), l();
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
function uo(e, t) {
  return Xn(e) || Xn(t) ? io : ha;
}
function vr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, l) => {
    r -= ha * (s.items.length - 1) + (Xn(s) ? fr * 2 : 0), l && (r -= uo(e[l - 1], s));
    for (const i of s.items) a += co(i);
  }), a ? r / a : 1 / 0;
}
function $s(e, t, r, a) {
  const s = vr(t, a), l = s <= _u ? s : Yn, i = Math.round(l), c = t.some(Xn), o = c ? t.some((h) => Xn(h) && h.first) ? bu : fr : 0, d = [], f = [];
  let _ = 0;
  t.forEach((h, w) => {
    w && (_ += uo(t[w - 1], h));
    const y = Math.round(_);
    if (Xn(h) && (_ += fr), h.items.forEach((g, m) => {
      m && (_ += ha);
      const S = Math.round(_);
      _ += co(g) * l, d.push({ index: g.index, twin: g.twin, x: S, y: o, w: Math.round(_) - S, h: i });
    }), Xn(h)) {
      _ += fr;
      const { g, size: m } = h.unit;
      f.push({ g, size: m, x: y, w: Math.round(_) - y, h: o + i + fr, label: h.first });
    }
  });
  const p = o + i + (c ? fr : 0);
  return e.push({ top: r, height: p, tiles: d, panels: f }), r + p + (c ? io : ha);
}
function yu(e, t, r) {
  const a = e.filter((o) => o.tiles).map((o) => o.tiles.filter((d) => d.index !== void 0)).filter((o) => o.length), s = a.findIndex((o) => o.some((d) => d.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const o = a.flat(), d = o.findIndex((f) => f.index === t) + (r === "ArrowRight" ? 1 : -1);
    return o[d]?.index ?? t;
  }
  const l = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!l) return t;
  const i = a[s].find((o) => o.index === t), c = (o) => o.x + o.w / 2;
  return l.reduce(
    (o, d) => Math.abs(c(d) - c(i)) < Math.abs(c(o) - c(i)) ? d : o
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
function fo(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) t.set(r.g, [...t.get(r.g) ?? [], r]);
  return t;
}
const tl = (e, t, r) => {
  const a = fo(t);
  return t.filter((s) => es[e].has(s, a, r));
};
function vo(e) {
  try {
    const t = Uint8Array.from(atob(e), (q) => q.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, l = (r >> 6 & 63) / 31.5 - 1, i = (r >> 12 & 63) / 31.5 - 1, c = (r >> 18 & 31) / 31, o = r >> 23, d = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, _ = a >> 15, p = Math.max(3, _ ? o ? 5 : 7 : a & 7), h = Math.max(3, _ ? a & 7 : o ? 5 : 7);
    let w = o ? 6 : 5, y = 0;
    const g = (q, I, V) => {
      const X = [];
      for (let te = 0; te < I; te++)
        for (let ue = te ? 0 : 1; ue * I < q * (I - te); ue++) {
          const pe = t[w + (y >> 1)] >> ((y++ & 1) << 2) & 15;
          X.push((pe / 7.5 - 1) * V);
        }
      return X;
    }, m = g(p, h, c), S = g(3, 3, d * 1.25), z = g(3, 3, f * 1.25), R = p / h, D = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), W = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), ne = document.createElement("canvas");
    ne.width = D, ne.height = W;
    const ae = ne.getContext("2d"), C = ae.createImageData(D, W), L = [], F = [];
    for (let q = 0, I = 0; q < W; q++)
      for (let V = 0; V < D; V++, I += 4) {
        let X = s, te = l, ue = i;
        for (let O = 0; O < p; O++) L[O] = Math.cos(Math.PI / D * (V + 0.5) * O);
        for (let O = 0; O < h; O++) F[O] = Math.cos(Math.PI / W * (q + 0.5) * O);
        for (let O = 0, le = 0; O < h; O++)
          for (let $ = O ? 0 : 1; $ * h < p * (h - O); $++, le++)
            X += m[le] * L[$] * F[O] * 2;
        for (let O = 0, le = 0; O < 3; O++)
          for (let $ = O ? 0 : 1; $ < 3 - O; $++, le++) {
            const oe = L[$] * F[O] * 2;
            te += S[le] * oe, ue += z[le] * oe;
          }
        const pe = X - 2 / 3 * te, he = (3 * X - pe + ue) / 2, ie = he - ue;
        C.data[I] = Math.max(0, Math.min(255, Math.round(255 * he))), C.data[I + 1] = Math.max(0, Math.min(255, Math.round(255 * ie))), C.data[I + 2] = Math.max(0, Math.min(255, Math.round(255 * pe))), C.data[I + 3] = 255;
      }
    return ae.putImageData(C, 0, 0), ne.toDataURL();
  } catch {
    return null;
  }
}
var ku = /* @__PURE__ */ T("<span> </span>"), xu = /* @__PURE__ */ T('<span class="gone svelte-1q5l86f"> </span>'), Su = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <!> <button class="flip svelte-1q5l86f" tabindex="-1"> </button></div>');
function Eu(e, t) {
  Ze(t, !0);
  const r = /* @__PURE__ */ H(() => [
    t.best && "Best",
    fa(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Su();
  let s, l;
  var i = u(a), c = u(i), o = v(i, 2);
  Ge(o, 20, () => n(r), (h) => h, (h, w) => {
    var y = ku();
    let g;
    var m = u(y);
    N(
      (S) => {
        g = Re(y, 1, "svelte-1q5l86f", null, g, S), M(m, w);
      },
      [
        () => ({ best: w === "Best", hint: w === fa(t.shot) })
      ]
    ), k(h, y);
  });
  var d = v(o, 2);
  {
    var f = (h) => {
      var w = xu(), y = u(w);
      N(() => M(y, t.shot.old ? "Turned down before" : "Discarded")), k(h, w);
    };
    U(d, (h) => {
      t.kept || h(f);
    });
  }
  var _ = v(d, 2), p = u(_);
  N(
    (h, w) => {
      s = Re(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), Ee(a, "data-shot", t.shot.s), l = pt(a, "", l, h), Ee(i, "aria-label", t.shot.files[0]), Ee(c, "src", w), Ee(_, "title", t.kept ? "Discard (X)" : "Keep (K)"), M(p, t.kept ? "Discard" : "Keep");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${vo(t.shot.th)})` : null
      }),
      () => ao(t.shot)
    ]
  ), Q("contextmenu", a, function(...h) {
    t.onmenu?.apply(this, h);
  }), Q("click", i, function(...h) {
    t.onopen?.apply(this, h);
  }), Q("click", _, function(...h) {
    t.onflip?.apply(this, h);
  }), k(e, a), $e();
}
at(["contextmenu", "click"]);
const ho = "photos.theme", po = "dark";
function go() {
  return document.documentElement.dataset.theme === "light" ? "light" : po;
}
function Mu() {
  const e = localStorage.getItem(ho), t = e === "dark" || e === "light" ? e : po;
  return document.documentElement.dataset.theme = t, t;
}
function _o(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(ho, e), e;
}
var Tu = /* @__PURE__ */ $l('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Au = /* @__PURE__ */ $l('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Pu = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ts(e, t) {
  Ze(t, !0);
  let r = /* @__PURE__ */ J(Je(go()));
  const a = /* @__PURE__ */ H(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Pu(), l = u(s), i = u(l);
  {
    var c = (d) => {
      var f = Tu();
      k(d, f);
    }, o = (d) => {
      var f = Au();
      k(d, f);
    };
    U(i, (d) => {
      n(r) === "dark" ? d(c) : d(o, -1);
    });
  }
  N(() => {
    Ee(s, "title", n(a)), Ee(s, "aria-label", n(a));
  }), Q("click", s, () => b(r, _o(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), $e();
}
at(["click"]);
var Ru = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), Cu = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function bo(e, t) {
  Ze(t, !0);
  let r = se(t, "children", 3, void 0), a = se(t, "wide", 3, !1), s = se(t, "height", 15, 0);
  var l = Cu();
  let i;
  var c = u(l), o = u(c), d = u(o), f = v(o, 2), _ = u(f);
  {
    var p = (g) => {
      var m = An(), S = Le(m);
      fs(S, r), k(g, m);
    }, h = (g) => {
      var m = Ru();
      k(g, m);
    };
    U(_, (g) => {
      r() ? g(p) : g(h, -1);
    });
  }
  var w = v(f, 2), y = u(w);
  ts(y, {}), pn(c, (g) => gn?.(g)), Er(() => Hr(c, "clientHeight", s)), N(() => i = Re(l, 1, "topbar svelte-1i8pk67", null, i, { wide: a() })), Q("click", d, () => location.assign("/")), k(e, l), $e();
}
at(["click"]);
var ju = /* @__PURE__ */ T("<span> </span>"), Ou = /* @__PURE__ */ T('<span class="tag hint svelte-nogjv9"> </span>'), Nu = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-nogjv9"/>'), Lu = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Iu = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><img alt="" draggable="false" class="svelte-nogjv9"/> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), zu = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Fu = /* @__PURE__ */ T('<button class="svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Du = /* @__PURE__ */ T('<link rel="preload" as="image"/>'), qu = /* @__PURE__ */ T('<div class="viewer svelte-nogjv9" role="dialog"><header class="svelte-nogjv9"><div><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span></div> <!> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="svelte-nogjv9">Close</button></header> <div><button class="arrow svelte-nogjv9" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><!> <!></figure> <!> <button class="arrow svelte-nogjv9" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="acts svelte-nogjv9"><span> </span> <button class="svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer> <!></div>');
function Bu(e, t) {
  Ze(t, !0);
  const r = /* @__PURE__ */ H(() => t.members[t.index]), a = /* @__PURE__ */ H(() => t.members.map((ce, fe) => ({ item: ce, at: fe })).slice(Math.max(0, Math.min(t.index - 7, t.members.length - 15)), Math.max(15, t.index + 8))), s = /* @__PURE__ */ H(() => t.members[t.index + 1]);
  let l = /* @__PURE__ */ J(null);
  wt(() => {
    t.index, n(l)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var i = qu(), c = u(i), o = u(c), d = u(o), f = u(d), _ = v(d, 2), p = u(_), h = v(o, 2);
  {
    var w = (ce) => {
      var fe = ju();
      let xe;
      var Pe = u(fe);
      N(() => {
        xe = Re(fe, 1, "tag svelte-nogjv9", null, xe, { best: t.best }), M(Pe, t.best ? `Best of ${t.groupSize} alike` : `One of ${t.groupSize} alike`);
      }), k(ce, fe);
    };
    U(h, (ce) => {
      t.groupSize > 1 && ce(w);
    });
  }
  var y = v(h, 2);
  {
    var g = (ce) => {
      var fe = Ou(), xe = u(fe);
      N((Pe) => M(xe, Pe), [() => fa(n(r))]), k(ce, fe);
    }, m = /* @__PURE__ */ H(() => fa(n(r)));
    U(y, (ce) => {
      n(m) && ce(g);
    });
  }
  var S = v(y, 4), z = u(S), R = v(S, 2), D = v(c, 2);
  let W;
  var ne = u(D), ae = v(ne, 2);
  let C;
  var L = u(ae);
  kc(L, () => n(r).s, (ce) => {
    var fe = Nu();
    N((xe) => Ee(fe, "src", xe), [() => Xs(n(r))]), k(ce, fe);
  });
  var F = v(L, 2);
  {
    var q = (ce) => {
      var fe = Lu();
      k(ce, fe);
    };
    U(F, (ce) => {
      n(r).twin && ce(q);
    });
  }
  var I = v(ae, 2);
  {
    var V = (ce) => {
      var fe = Iu(), xe = u(fe), Pe = v(xe, 2), je = u(Pe);
      N(
        (tt) => {
          Ee(xe, "src", `/d/${n(r).twin.s ?? ""}.webp`), M(je, `Already in your library${tt ?? ""}`);
        },
        [
          () => n(r).twin.t ? `, ${Ja(n(r).twin.t.slice(0, 10))}` : ""
        ]
      ), k(ce, fe);
    };
    U(I, (ce) => {
      n(r).twin && ce(V);
    });
  }
  var X = v(I, 2), te = v(D, 2), ue = u(te);
  Ge(ue, 21, () => n(a), ({ item: ce, at: fe }) => ce.s, (ce, fe) => {
    let xe = () => n(fe).item, Pe = () => n(fe).at;
    var je = zu();
    let tt;
    var Ce = u(je);
    N(
      (ye) => {
        tt = Re(je, 1, "small svelte-nogjv9", null, tt, {
          now: Pe() === t.index,
          out: !t.kept[xe().s],
          linked: Pe() > 0 && t.members[Pe() - 1].g === xe().g
        }), Ee(je, "aria-label", xe().files[0]), Ee(Ce, "src", ye);
      },
      [() => ao(xe())]
    ), Q("click", je, () => t.ongo(Pe() - t.index)), k(ce, je);
  }), bn(ue, (ce) => b(l, ce), () => n(l));
  var pe = v(ue, 2), he = u(pe);
  let ie;
  var O = u(he), le = v(he, 2), $ = u(le), oe = v($), _e = u(oe), K = v(le, 2);
  {
    var de = (ce) => {
      var fe = Fu();
      Q("click", fe, function(...xe) {
        t.onbest?.apply(this, xe);
      }), k(ce, fe);
    };
    U(K, (ce) => {
      t.groupSize > 1 && ce(de);
    });
  }
  var Se = v(te, 2);
  {
    var we = (ce) => {
      var fe = Du();
      N((xe) => Ee(fe, "href", xe), [() => Xs(n(s))]), k(ce, fe);
    };
    U(Se, (ce) => {
      n(s) && ce(we);
    });
  }
  N(
    (ce, fe, xe, Pe) => {
      Ee(i, "aria-label", n(r).files[0]), M(f, ce), M(p, `${fe ?? ""}${xe ?? ""} · ${Pe ?? ""}`), M(z, `${t.index + 1} of ${t.members.length ?? ""}`), W = Re(D, 1, "stage svelte-nogjv9", null, W, { pair: n(r).twin }), ne.disabled = t.index === 0, C = Re(ae, 1, "svelte-nogjv9", null, C, { out: !t.kept[n(r).s] }), X.disabled = !n(s), ie = Re(he, 1, "state svelte-nogjv9", null, ie, { gone: !t.kept[n(r).s] }), M(O, t.kept[n(r).s] ? "Keeping" : "Discarded"), M($, `${t.kept[n(r).s] ? "Discard" : "Keep"} `), M(_e, t.kept[n(r).s] ? "X" : "K");
    },
    [
      () => Ja(so(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => At(n(r).bytes)
    ]
  ), Q("click", R, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Q("click", ne, () => t.ongo(-1)), Q("click", X, () => t.ongo(1)), Q("click", le, function(...ce) {
    t.onflip?.apply(this, ce);
  }), k(e, i), $e();
}
at(["click"]);
var Hu = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ku = /* @__PURE__ */ T('<button class="svelte-1bn1j5r">Keep best</button> <button class="svelte-1bn1j5r">Keep all</button> <button class="svelte-1bn1j5r">Discard all</button>', 1), Yu = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"> </span> <!>', 1), Uu = /* @__PURE__ */ T('<div class="panel svelte-1bn1j5r"><!></div>'), Wu = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Gu = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), Vu = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Xu = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), Ju = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Qu = /* @__PURE__ */ T('<p><!> <!> Nothing in <span class="mono"> </span> is changed.</p>'), Zu = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), $u = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), ed = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), td = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl>'), nd = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r"></div> <!></main> <div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu">Undo</button> <button class="menu">Keys</button> <button class="menu">Cancel import</button> <button class="menu go svelte-1bn1j5r"> </button></div></div> <!> <!> <!>', 1);
function rd(e, t) {
  Ze(t, !0);
  let r = se(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(Je({})), i = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J("all"), d = /* @__PURE__ */ J([]), f = /* @__PURE__ */ J(0), _ = /* @__PURE__ */ J(
    !1
    // no ring until a key has been used
  ), p = /* @__PURE__ */ J(!1), h = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ J([]), y = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), g = /* @__PURE__ */ J(0), m = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(800), z = /* @__PURE__ */ J(56);
  const R = /* @__PURE__ */ H(() => fo(n(s))), D = /* @__PURE__ */ H(() => new Set([...n(R).values()].filter((x) => x.length > 1).map((x) => el(x).s))), W = /* @__PURE__ */ H(() => wu(n(d), n(g))), ne = /* @__PURE__ */ H(() => n(W).rows.filter((x) => x.top + x.height > n(m) - a && x.top < n(m) + n(S) + a)), ae = /* @__PURE__ */ H(() => {
    const x = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const P of n(s))
      n(l)[P.s] ? (x.keeping += 1, x.bytes += P.bytes, P.k === "video" && (x.videos += 1)) : P.old || (x.discarding += 1);
    return x;
  }), C = /* @__PURE__ */ H(() => Qa(n(ae).keeping - n(ae).videos, n(ae).videos)), L = /* @__PURE__ */ H(() => Object.keys(es).map((x) => [x, tl(x, n(s), n(l)).length]));
  async function F() {
    try {
      b(s, (await Gt.shots()).shots), b(l, Object.fromEntries(n(s).map((x) => [x.s, x.keep])), !0), q(n(o)), b(i, !0);
    } catch (x) {
      b(c, x.message, !0);
    }
  }
  $t(F);
  function q(x) {
    b(o, x, !0), b(d, tl(x, n(s), n(l))), b(f, 0), b(_, !1), scrollTo(0, 0);
  }
  let I = Promise.resolve();
  function V(x) {
    for (const [P, Y] of x) n(l)[P] = Y;
    I = I.then(async () => {
      try {
        for (const P of [!0, !1]) {
          const Y = x.filter((ee) => ee[1] === P).map((ee) => ee[0]);
          Y.length && await Gt.choose(P ? "keep" : "discard", Y);
        }
        b(c, "");
      } catch (P) {
        await F(), b(c, `That was not saved. ${P.message}`);
      }
    });
  }
  function X(x) {
    const P = x.filter(([Y, ee]) => n(l)[Y.s] !== ee).map(([Y, ee]) => [Y.s, ee]);
    return P.length ? (b(w, [
      ...n(w),
      P.map(([Y, ee]) => [Y, !ee])
    ]), V(P), !0) : !1;
  }
  function te() {
    const x = n(w).at(-1);
    if (!x) return;
    b(w, n(w).slice(0, -1)), V(x);
    const P = n(d).findIndex((Y) => Y.s === x[0][0]);
    P >= 0 && ie(P);
  }
  const ue = (x, P) => X(n(R).get(x).map((Y) => [Y, P]));
  function pe(x) {
    const P = el(n(R).get(x));
    X(n(R).get(x).map((Y) => [Y, Y === P]));
  }
  function he(x) {
    const P = [
      { label: "Open", run: () => b(p, !0) },
      {
        label: n(l)[x.s] ? "Discard" : "Keep",
        run: () => X([[x, !n(l)[x.s]]])
      }
    ];
    return n(R).get(x.g).length < 2 ? P : [
      ...P,
      {
        label: "Keep only the best alike",
        run: () => pe(x.g)
      },
      { label: "Keep all alike", run: () => ue(x.g, !0) },
      { label: "Discard all alike", run: () => ue(x.g, !1) }
    ];
  }
  async function ie(x) {
    b(f, Math.min(Math.max(x, 0), n(d).length - 1), !0), b(_, !0), await ua();
    const P = n(W).rows.find((ee) => ee.tiles?.some((B) => B.index === n(f)));
    if (!P) return;
    const Y = n(z) + 30;
    P.top < scrollY ? scrollTo({ top: P.top - 12 }) : P.top + P.height + Y > scrollY + innerHeight - 90 && scrollTo({ top: P.top + P.height + Y - innerHeight + 90 });
  }
  function O(x) {
    if (n(h) || n(y) || !n(d).length || x.altKey || x.metaKey) return;
    const P = x.key.length === 1 ? x.key.toLowerCase() : x.key, Y = n(d)[n(f)];
    if (x.ctrlKey) {
      if (P !== "z") return;
      te();
    } else if (P.startsWith("Arrow")) {
      if (n(p) && (P === "ArrowUp" || P === "ArrowDown")) return;
      !n(_) && !n(p) ? ie($()) : ie(yu(n(W).rows, n(f), P));
    } else if (P === "Enter" || P === " ") {
      if (x.target.closest?.("button, a") && !n(p)) return;
      b(p, !n(p)), b(_, !0);
    } else if (P === "Escape") b(p, !1);
    else if (P === "?") b(h, "keys");
    else if (P === "u") te();
    else if (P === "a") ue(Y.g, !0);
    else if (P === "b") pe(Y.g);
    else if (P === "k") X([[Y, !0]]);
    else if ((P === "x" || P === "Delete") && x.shiftKey) ue(Y.g, !1);
    else if (P === "x" || P === "Delete") {
      const ee = n(l)[Y.s];
      X([[Y, !ee]]), ee && n(p) && ie(n(f) + 1);
    } else return;
    x.preventDefault();
  }
  function le(x) {
    const P = x.filter((Y) => n(d)[Y].k === "video").length;
    return Qa(x.length - P, P);
  }
  function $() {
    return n(W).rows.find((P) => P.tiles?.some((Y) => Y.index !== void 0) && P.top >= scrollY)?.tiles.find((P) => P.index !== void 0).index ?? 0;
  }
  const oe = (x) => {
    const P = n(R).get(x.g).some((Y) => Y.twin);
    return x.size === 1 ? "Like one you have" : `${x.size} alike${P ? ", and like one you have" : ""}`;
  };
  var _e = nd();
  Ct("keydown", zt, O);
  var K = Le(_e);
  bo(K, {
    wide: !0,
    get height() {
      return n(z);
    },
    set height(x) {
      b(z, x, !0);
    },
    children: (x, P) => {
      var Y = An(), ee = Le(Y);
      Ge(ee, 17, () => n(L), ([B, re]) => B, (B, re) => {
        var ve = /* @__PURE__ */ H(() => gr(n(re), 2));
        let be = () => n(ve)[0], Me = () => n(ve)[1];
        var Oe = An(), Fe = Le(Oe);
        {
          var Ue = (Te) => {
            var Ne = Hu();
            let We;
            var ft = u(Ne), Pt = v(ft), xt = u(Pt);
            N(
              (Ve) => {
                We = Re(Ne, 1, "menu", null, We, { on: n(o) === be() }), M(ft, `${es[be()].label ?? ""} `), M(xt, Ve);
              },
              [() => qe(Me())]
            ), Q("click", Ne, () => q(be())), k(Te, Ne);
          };
          U(Fe, (Te) => {
            (Me() || be() === "all" || be() === n(o)) && Te(Ue);
          });
        }
        k(B, Oe);
      }), k(x, Y);
    },
    $$slots: { default: !0 }
  });
  var de = v(K, 2);
  let Se;
  var we = u(de);
  let ce;
  Ge(we, 21, () => n(ne), (x) => x.top, (x, P) => {
    var Y = An(), ee = Le(Y);
    {
      var B = (ve) => {
        var be = Gu();
        let Me;
        var Oe = u(be);
        Ge(Oe, 17, () => n(P).panels, (Ue) => Ue.x, (Ue, Te) => {
          var Ne = Uu();
          let We;
          var ft = u(Ne);
          {
            var Pt = (xt) => {
              var Ve = Yu(), Xe = Le(Ve), Ot = u(Xe), cn = v(Xe, 2);
              {
                var Mr = (un) => {
                  var Hn = Ku(), en = Le(Hn), Yt = v(en, 2), Tr = v(Yt, 2);
                  Q("click", en, () => pe(n(Te).g)), Q("click", Yt, () => ue(n(Te).g, !0)), Q("click", Tr, () => ue(n(Te).g, !1)), k(un, Hn);
                };
                U(cn, (un) => {
                  n(Te).size > 1 && un(Mr);
                });
              }
              N((un) => M(Ot, un), [() => oe(n(Te))]), k(xt, Ve);
            };
            U(ft, (xt) => {
              n(Te).label && xt(Pt);
            });
          }
          N(() => We = pt(Ne, "", We, {
            left: `${n(Te).x ?? ""}px`,
            width: `${n(Te).w ?? ""}px`,
            height: `${n(Te).h ?? ""}px`
          })), k(Ue, Ne);
        });
        var Fe = v(Oe, 2);
        Ge(Fe, 17, () => n(P).tiles, (Ue) => Ue.twin ? `twin ${Ue.x}` : n(d)[Ue.index].s, (Ue, Te) => {
          var Ne = An(), We = Le(Ne);
          {
            var ft = (xt) => {
              var Ve = Wu();
              let Xe;
              var Ot = u(Ve);
              N(() => {
                Xe = pt(Ve, "", Xe, {
                  left: `${n(Te).x ?? ""}px`,
                  top: `${n(Te).y ?? ""}px`,
                  width: `${n(Te).w ?? ""}px`,
                  height: `${n(Te).h ?? ""}px`
                }), Ee(Ot, "src", `/t/${n(Te).twin.s ?? ""}.webp`);
              }), k(xt, Ve);
            }, Pt = (xt) => {
              const Ve = /* @__PURE__ */ H(() => n(d)[n(Te).index]);
              {
                let Xe = /* @__PURE__ */ H(() => n(D).has(n(Ve).s)), Ot = /* @__PURE__ */ H(() => n(_) && n(f) === n(Te).index);
                Eu(xt, {
                  get shot() {
                    return n(Ve);
                  },
                  get box() {
                    return n(Te);
                  },
                  get kept() {
                    return n(l)[n(Ve).s];
                  },
                  get best() {
                    return n(Xe);
                  },
                  get focused() {
                    return n(Ot);
                  },
                  onopen: () => {
                    b(f, n(Te).index, !0), b(p, !0);
                  },
                  onflip: () => X([[n(Ve), !n(l)[n(Ve).s]]]),
                  onmenu: (cn) => {
                    cn.preventDefault(), b(f, n(Te).index, !0), b(y, { x: cn.clientX, y: cn.clientY, shot: n(Ve) });
                  }
                });
              }
            };
            U(We, (xt) => {
              n(Te).twin ? xt(ft) : xt(Pt, -1);
            });
          }
          k(Ue, Ne);
        }), N(() => Me = pt(be, "", Me, {
          top: `${n(P).top ?? ""}px`,
          height: `${n(P).height ?? ""}px`
        })), k(ve, be);
      }, re = (ve) => {
        var be = Vu();
        let Me;
        var Oe = u(be), Fe = v(Oe), Ue = u(Fe);
        N(
          (Te, Ne) => {
            Me = pt(be, "", Me, { top: `${n(P).top ?? ""}px` }), M(Oe, `${Te ?? ""} `), M(Ue, Ne);
          },
          [
            () => Ja(n(P).day),
            () => le(n(P).indices)
          ]
        ), k(ve, be);
      };
      U(ee, (ve) => {
        n(P).tiles ? ve(B) : ve(re, -1);
      });
    }
    k(x, Y);
  });
  var fe = v(we, 2);
  {
    var xe = (x) => {
      var P = Xu(), Y = u(P);
      N(() => M(Y, n(o) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(x, P);
    };
    U(fe, (x) => {
      n(i) && !n(d).length && x(xe);
    });
  }
  var Pe = v(de, 2), je = u(Pe);
  {
    var tt = (x) => {
      var P = Ju(), Y = u(P);
      N(() => M(Y, n(c) || r())), k(x, P);
    };
    U(je, (x) => {
      (n(c) || r()) && x(tt);
    });
  }
  var Ce = v(je, 2), ye = u(Ce), me = v(u(ye)), Be = u(me), ze = v(me, 4);
  let Qe;
  var ct = u(ze), vt = v(ye, 2), gt = v(vt, 2), _t = v(gt, 2), st = v(_t, 2), et = u(st);
  pn(Ce, (x) => gn?.(x));
  var nt = v(Pe, 2);
  {
    var ge = (x) => {
      {
        let P = /* @__PURE__ */ H(() => he(n(y).shot));
        oo(x, {
          get x() {
            return n(y).x;
          },
          get y() {
            return n(y).y;
          },
          get items() {
            return n(P);
          },
          onclose: () => b(y, null)
        });
      }
    };
    U(nt, (x) => {
      n(y) && x(ge);
    });
  }
  var Ae = v(nt, 2);
  {
    var Ye = (x) => {
      {
        let P = /* @__PURE__ */ H(() => n(D).has(n(d)[n(f)].s)), Y = /* @__PURE__ */ H(() => n(R).get(n(d)[n(f)].g).length);
        Bu(x, {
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
            return n(P);
          },
          get groupSize() {
            return n(Y);
          },
          ongo: (ee) => ie(n(f) + ee),
          onflip: () => X([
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
    U(Ae, (x) => {
      n(p) && n(d)[n(f)] && x(Ye);
    });
  }
  var Ke = v(Ae, 2);
  {
    var A = (x) => {
      {
        let P = /* @__PURE__ */ H(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), Y = /* @__PURE__ */ H(() => n(C) ? "Add to library" : "Finish");
        Na(x, {
          get title() {
            return n(P);
          },
          get yes() {
            return n(Y);
          },
          onno: () => b(h, ""),
          onyes: async () => {
            b(h, ""), await I, t.onadd();
          },
          children: (ee, B) => {
            var re = Qu(), ve = u(re);
            {
              var be = (Te) => {
                var Ne = Tn();
                N((We) => M(Ne, `${We ?? ""} will be copied into the library.`), [() => At(n(ae).bytes)]), k(Te, Ne);
              };
              U(ve, (Te) => {
                n(C) && Te(be);
              });
            }
            var Me = v(ve, 2);
            {
              var Oe = (Te) => {
                var Ne = Tn();
                N((We) => M(Ne, `The ${We ?? ""} discarded will be remembered as turned down.`), [() => qe(n(ae).discarding)]), k(Te, Ne);
              };
              U(Me, (Te) => {
                n(ae).discarding && Te(Oe);
              });
            }
            var Fe = v(Me, 2), Ue = u(Fe);
            N(() => M(Ue, t.batch.source)), k(ee, re);
          },
          $$slots: { default: !0 }
        });
      }
    }, j = (x) => {
      Na(x, {
        title: "Cancel this import?",
        yes: "Cancel import",
        onno: () => b(h, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (P, Y) => {
          var ee = Zu();
          k(P, ee);
        },
        $$slots: { default: !0 }
      });
    }, G = (x) => {
      Na(x, {
        title: "Keys",
        yes: "Got it",
        back: !1,
        onno: () => b(h, ""),
        onyes: () => b(h, ""),
        children: (P, Y) => {
          var ee = td();
          Ge(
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
            ([B, re]) => B,
            (B, re) => {
              var ve = /* @__PURE__ */ H(() => gr(re, 2));
              let be = () => n(ve)[0], Me = () => n(ve)[1];
              var Oe = ed(), Fe = Le(Oe);
              Ge(Fe, 20, () => be().split(" "), (Ne) => Ne, (Ne, We) => {
                var ft = $u(), Pt = u(ft);
                N(() => M(Pt, We)), k(Ne, ft);
              });
              var Ue = v(Fe, 2), Te = u(Ue);
              N(() => M(Te, Me())), k(B, Oe);
            }
          ), k(P, ee);
        },
        $$slots: { default: !0 }
      });
    };
    U(Ke, (x) => {
      n(h) === "add" ? x(A) : n(h) === "cancel" ? x(j, 1) : n(h) === "keys" && x(G, 2);
    });
  }
  N(
    (x, P) => {
      Se = pt(de, "", Se, { "padding-top": `${n(z) + 30}px` }), ce = pt(we, "", ce, { height: `${n(W).height ?? ""}px` }), M(Be, x), Qe = Re(ze, 1, "svelte-1bn1j5r", null, Qe, { some: n(ae).discarding }), M(ct, P), vt.disabled = !n(w).length, st.disabled = !n(i), M(et, n(C) ? `Add ${n(C)}` : "Finish");
    },
    [
      () => qe(n(ae).keeping),
      () => qe(n(ae).discarding)
    ]
  ), qc("y", () => n(m), (x) => b(m, x, !0)), ro("innerHeight", (x) => b(S, x, !0)), Hr(we, "clientWidth", (x) => b(g, x)), Q("click", vt, te), Q("click", gt, () => b(h, "keys")), Q("click", _t, () => b(h, "cancel")), Q("click", st, () => b(h, "add")), k(e, _e), $e();
}
at(["click"]);
var ad = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M7 3h8l4 4v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v4M12 3v4M15 4v3"></path></svg> <span class="name svelte-n43wxv"> <span class="dim svelte-n43wxv"> </span></span> <span class="dim svelte-n43wxv"> </span> <span class="go svelte-n43wxv">Look for new photos</span></button>'), sd = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv">Put a card in and it will show up here.</div>'), ld = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), od = /* @__PURE__ */ T(`<section class="svelte-n43wxv"><h2 class="svelte-n43wxv">Where are the new photos?</h2> <p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form class="svelte-n43wxv"><input class="mono svelte-n43wxv" placeholder="or paste the path of a folder" aria-label="Folder" spellcheck="false"/> <button type="button" class="svelte-n43wxv"> </button> <button class="primary svelte-n43wxv"> </button></form> <!></section>`);
function id(e, t) {
  Ze(t, !0);
  let r = se(t, "error", 3, ""), a = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(Je([])), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J("");
  async function o() {
    b(s, (await Gt.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  $t(() => {
    o();
    const D = setInterval(o, 4e3);
    return () => clearInterval(D);
  });
  async function d() {
    b(l, !0), b(c, "");
    try {
      b(a, (await Gt.pick()).path ?? n(a), !0);
    } catch (D) {
      b(c, D.message, !0);
    } finally {
      b(l, !1);
    }
  }
  async function f(D) {
    b(i, !0), await t.onscan(D), b(i, !1);
  }
  var _ = od(), p = v(u(_), 4);
  Ge(
    p,
    17,
    () => n(s),
    (D) => D.path,
    (D, W) => {
      var ne = ad(), ae = v(u(ne), 2), C = u(ae), L = v(C), F = u(L), q = v(ae, 2), I = u(q);
      N(
        (V) => {
          ne.disabled = n(i), M(C, `${(n(W).label || "Card") ?? ""} `), M(F, n(W).path), M(I, `${V ?? ""} on it`);
        },
        [() => At(n(W).used)]
      ), Q("click", ne, () => f(n(W).path)), k(D, ne);
    },
    (D) => {
      var W = sd();
      k(D, W);
    }
  );
  var h = v(p, 2), w = u(h);
  Li(w);
  var y = v(w, 2), g = u(y), m = v(y, 2), S = u(m), z = v(h, 2);
  {
    var R = (D) => {
      var W = ld(), ne = u(W);
      N(() => M(ne, n(c) || r())), k(D, W);
    };
    U(z, (D) => {
      (n(c) || r()) && D(R);
    });
  }
  N(
    (D) => {
      y.disabled = n(l), M(g, n(l) ? "Choosing…" : "Browse…"), m.disabled = D, M(S, n(i) ? "Starting…" : "Look");
    },
    [() => !n(a).trim() || n(i)]
  ), Ct("submit", h, (D) => {
    D.preventDefault(), f(n(a));
  }), no(w, () => n(a), (D) => b(a, D)), Q("click", y, d), k(e, _), $e();
}
at(["click"]);
var cd = /* @__PURE__ */ T('<p class="source mono svelte-1p70u5a"> </p>'), ud = /* @__PURE__ */ T("<p>Cancelling…</p>"), dd = /* @__PURE__ */ T('<span class="figures svelte-1p70u5a"> </span>'), fd = /* @__PURE__ */ T('<div><div class="fill svelte-1p70u5a"></div></div> <p class="left svelte-1p70u5a"> </p>', 1), vd = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"> </span> <span class="what svelte-1p70u5a"> </span> <!></li> <!>', 1), hd = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), pd = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), gd = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="svelte-1p70u5a">Stop</button></footer>'), _d = /* @__PURE__ */ T('<button class="svelte-1p70u5a">Cancel this import</button>'), bd = /* @__PURE__ */ T('<p class="stopped svelte-1p70u5a" role="alert"> </p> <footer class="svelte-1p70u5a"><button class="primary svelte-1p70u5a">Continue</button> <!></footer>', 1), md = /* @__PURE__ */ T('<ol class="svelte-1p70u5a"></ol> <!> <!>', 1), wd = /* @__PURE__ */ T('<section class="svelte-1p70u5a"><header><h2 class="svelte-1p70u5a"> </h2> <!></header> <!></section>');
function yd(e, t) {
  Ze(t, !0);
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
  ], s = /* @__PURE__ */ H(() => t.running === "add" || t.batch?.phase === "adding"), l = /* @__PURE__ */ H(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), i = /* @__PURE__ */ H(() => t.batch?.progress ?? null), c = /* @__PURE__ */ H(() => n(l).indexOf(n(i)?.step)), o = /* @__PURE__ */ H(() => n(i)?.step === "reading" || n(i)?.step === "copying"), d = (R) => n(o) ? At(R) : qe(R), f = /* @__PURE__ */ H(() => n(i)?.total ? Math.min(n(i).done / n(i).total, 1) : null);
  var _ = wd(), p = u(_), h = u(p), w = u(h), y = v(h, 2);
  {
    var g = (R) => {
      var D = cd(), W = u(D);
      N(() => M(W, t.batch.source)), k(R, D);
    };
    U(y, (R) => {
      t.batch && R(g);
    });
  }
  var m = v(p, 2);
  {
    var S = (R) => {
      var D = ud();
      k(R, D);
    }, z = (R) => {
      var D = md(), W = Le(D);
      Ge(W, 22, () => n(l), (q) => q, (q, I, V) => {
        var X = vd(), te = Le(X);
        let ue;
        var pe = u(te), he = u(pe), ie = v(pe, 2), O = u(ie), le = v(ie, 2);
        {
          var $ = (K) => {
            var de = dd(), Se = u(de);
            N((we, ce) => M(Se, `${we ?? ""} of ${ce ?? ""}`), [
              () => d(n(i).done),
              () => d(n(i).total)
            ]), k(K, de);
          };
          U(le, (K) => {
            n(V) === n(c) && n(i).total && K($);
          });
        }
        var oe = v(te, 2);
        {
          var _e = (K) => {
            var de = fd(), Se = Le(de);
            let we;
            var ce = u(Se);
            let fe;
            var xe = v(Se, 2), Pe = u(xe);
            N(
              (je) => {
                we = Re(Se, 1, "track svelte-1p70u5a", null, we, { unknown: n(f) === null }), fe = pt(ce, "", fe, { width: `${(n(f) ?? 0.3) * 100}%` }), M(Pe, `${je ?? ""} `);
              },
              [() => Wc(n(i).left)]
            ), k(K, de);
          };
          U(oe, (K) => {
            n(V) === n(c) && t.running && K(_e);
          });
        }
        N(() => {
          ue = Re(te, 1, "svelte-1p70u5a", null, ue, { done: n(V) < n(c), now: n(V) === n(c) }), M(he, n(V) < n(c) ? "✓" : ""), M(O, r[I]);
        }), k(q, X);
      });
      var ne = v(W, 2);
      {
        var ae = (q) => {
          var I = pd(), V = u(I), X = u(V), te = u(X), ue = v(X), pe = u(ue), he = v(V, 2);
          Ge(he, 17, () => a, ([ie, O]) => ie, (ie, O) => {
            var le = /* @__PURE__ */ H(() => gr(n(O), 2));
            let $ = () => n(le)[0], oe = () => n(le)[1];
            var _e = An(), K = Le(_e);
            {
              var de = (Se) => {
                var we = hd(), ce = u(we), fe = u(ce), xe = v(ce), Pe = u(xe);
                N(
                  (je) => {
                    Re(we, 1, Cc($()), "svelte-1p70u5a"), M(fe, je), M(Pe, oe());
                  },
                  [() => qe(t.batch.counts[$()] ?? 0)]
                ), k(Se, we);
              };
              U(K, (Se) => {
                (t.batch.counts[$()] || $() === "new") && Se(de);
              });
            }
            k(ie, _e);
          }), N(
            (ie, O) => {
              M(te, ie), M(pe, `found, ${O ?? ""}`);
            },
            [
              () => qe(t.batch.files),
              () => At(t.batch.bytes)
            ]
          ), k(q, I);
        };
        U(ne, (q) => {
          t.batch && !n(s) && t.batch.files && q(ae);
        });
      }
      var C = v(ne, 2);
      {
        var L = (q) => {
          var I = gd(), V = v(u(I), 2);
          Q("click", V, function(...X) {
            t.onstop?.apply(this, X);
          }), k(q, I);
        }, F = (q) => {
          var I = bd(), V = Le(I), X = u(V), te = v(V, 2), ue = u(te), pe = v(ue, 2);
          {
            var he = (ie) => {
              var O = _d();
              Q("click", O, function(...le) {
                t.oncancel?.apply(this, le);
              }), k(ie, O);
            };
            U(pe, (ie) => {
              n(s) || ie(he);
            });
          }
          N(() => M(X, t.error || "This was interrupted. Everything done so far is kept.")), Q("click", ue, function(...ie) {
            t.oncontinue?.apply(this, ie);
          }), k(q, I);
        };
        U(C, (q) => {
          t.running ? q(L) : q(F, -1);
        });
      }
      k(R, D);
    };
    U(m, (R) => {
      t.running === "drop" ? R(S) : R(z, -1);
    });
  }
  N(() => M(w, n(s) ? "Adding your photos" : "Looking for new photos")), k(e, _), $e();
}
at(["click"]);
var kd = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), xd = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Sd = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Ed(e, t) {
  Ze(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let l = /* @__PURE__ */ J(Je(localStorage.getItem(s)));
  const i = /* @__PURE__ */ H(() => n(r)?.batch ?? null), c = /* @__PURE__ */ H(() => !n(i) || n(i).phase === "done" && n(l) === n(i).created_at ? "start" : n(i).phase);
  async function o() {
    try {
      b(r, await Gt.status(), !0), b(a, "");
    } catch (y) {
      b(a, y.message, !0);
    }
  }
  async function d(y) {
    try {
      await y(), await o();
    } catch (g) {
      await o(), b(a, g.message, !0);
    }
  }
  $t(() => {
    document.title = "Add photos";
    let y = 0;
    const g = async () => {
      (n(r) === null || n(r).running || !n(a)) && await o(), y = setTimeout(g, n(r)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(y);
  });
  function f() {
    b(l, n(i).created_at, !0), localStorage.setItem(s, n(l));
  }
  var _ = An(), p = Le(_);
  {
    var h = (y) => {
      {
        let g = /* @__PURE__ */ H(() => n(r).error || n(a));
        rd(y, {
          get batch() {
            return n(i);
          },
          onadd: () => d(Gt.add),
          oncancel: () => d(Gt.drop),
          get error() {
            return n(g);
          }
        });
      }
    }, w = (y) => {
      var g = Sd(), m = Le(g);
      bo(m, {});
      var S = v(m, 2), z = u(S);
      {
        var R = (C) => {
          var L = kd(), F = u(L);
          N(() => M(F, n(a) || "Loading…")), k(C, L);
        }, D = (C) => {
          var L = xd();
          k(C, L);
        }, W = (C) => {
          {
            let L = /* @__PURE__ */ H(() => n(a) || n(r).error);
            id(C, {
              onscan: (F) => d(() => Gt.scan(F)),
              get error() {
                return n(L);
              }
            });
          }
        }, ne = (C) => {
          $c(C, {
            get batch() {
              return n(i);
            },
            onread: f
          });
        }, ae = (C) => {
          {
            let L = /* @__PURE__ */ H(() => n(c) === "start" ? null : n(i)), F = /* @__PURE__ */ H(() => n(a) || n(r).error);
            yd(C, {
              get batch() {
                return n(L);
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
        U(z, (C) => {
          n(r) === null ? C(R) : n(r).ready ? n(c) === "start" && n(r).running !== "scan" ? C(W, 2) : n(c) === "done" && !n(r).running ? C(ne, 3) : C(ae, -1) : C(D, 1);
        });
      }
      k(y, g);
    };
    U(p, (y) => {
      n(c) === "review" && !n(r).running ? y(h) : y(w, -1);
    });
  }
  k(e, _), $e();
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
function mo(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = xr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function gs(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Md(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
function Td(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function wo(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Td(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
var Ad = /* @__PURE__ */ T('<div class="line cand svelte-1vgp6n7"><span class="muted svelte-1vgp6n7">with this rule &rarr;</span> <span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="delta svelte-1vgp6n7"> </span></div>'), Pd = /* @__PURE__ */ T('<div class="line svelte-1vgp6n7"><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <!>', 1), Rd = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7">…</div>'), Cd = /* @__PURE__ */ T('<span class="stale svelte-1vgp6n7">stale — rules changed</span>'), jd = /* @__PURE__ */ T('<div><span class="keep svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span> <span class="sep svelte-1vgp6n7">/</span> <span class="drop svelte-1vgp6n7"> </span> <span class="muted svelte-1vgp6n7"> </span></div> <div class="line muted small svelte-1vgp6n7"> </div>', 1), Od = /* @__PURE__ */ T('<div class="line muted svelte-1vgp6n7"> </div>'), Nd = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><div><div class="tag svelte-1vgp6n7">PATHS <span class="muted svelte-1vgp6n7">live · ~300 ms</span></div> <!></div> <div><div class="tag svelte-1vgp6n7">FILES <span class="muted svelte-1vgp6n7">distinct content · ~25 s</span> <button> </button> <!></div> <!></div></div>');
function Ld(e, t) {
  Ze(t, !0);
  let r = se(t, "counts", 3, null), a = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), l = se(t, "stale", 3, !1), i = se(t, "candidate", 3, null), c = se(t, "busy", 3, !1);
  const o = /* @__PURE__ */ H(() => r() && i() ? r().candidate_excluded_paths - r().excluded_paths : 0);
  var d = Nd(), f = u(d);
  let _;
  var p = v(u(f), 2);
  {
    var h = (C) => {
      var L = Pd(), F = Le(L), q = u(F), I = u(q), V = v(q, 2), X = u(V), te = v(V, 4), ue = u(te), pe = v(te, 2), he = u(pe), ie = v(F, 2);
      {
        var O = (le) => {
          var $ = Ad(), oe = v(u($), 2), _e = u(oe), K = v(oe, 2), de = u(K), Se = v(K, 4), we = u(Se), ce = v(Se, 2), fe = u(ce), xe = v(ce, 2), Pe = u(xe);
          N(
            (je, tt, Ce, ye, me) => {
              M(_e, `kept ${je ?? ""}`), M(de, tt), M(we, `excluded ${Ce ?? ""}`), M(fe, ye), M(Pe, `${n(o) >= 0 ? "+" : ""}${me ?? ""} excluded`);
            },
            [
              () => qe(r().candidate_kept_paths),
              () => At(r().candidate_kept_bytes),
              () => qe(r().candidate_excluded_paths),
              () => At(r().candidate_excluded_bytes),
              () => qe(n(o))
            ]
          ), k(le, $);
        };
        U(ie, (le) => {
          i() && le(O);
        });
      }
      N(
        (le, $, oe, _e) => {
          M(I, `kept ${le ?? ""}`), M(X, $), M(ue, `excluded ${oe ?? ""}`), M(he, _e);
        },
        [
          () => qe(r().kept_paths),
          () => At(r().kept_bytes),
          () => qe(r().excluded_paths),
          () => At(r().excluded_bytes)
        ]
      ), k(C, L);
    }, w = (C) => {
      var L = Rd();
      k(C, L);
    };
    U(p, (C) => {
      r() ? C(h) : C(w, -1);
    });
  }
  var y = v(f, 2);
  let g;
  var m = u(y), S = v(u(m), 3), z = u(S), R = v(S, 2);
  {
    var D = (C) => {
      var L = Cd();
      k(C, L);
    };
    U(R, (C) => {
      l() && a() && a() !== "loading" && C(D);
    });
  }
  var W = v(m, 2);
  {
    var ne = (C) => {
      var L = jd(), F = Le(L);
      let q;
      var I = u(F), V = u(I), X = v(I, 2), te = u(X), ue = v(X, 4), pe = u(ue), he = v(ue, 2), ie = u(he), O = v(F, 2), le = u(O);
      N(
        ($, oe, _e, K) => {
          q = Re(F, 1, "line svelte-1vgp6n7", null, q, { outdated: l() }), M(V, `kept ${$ ?? ""}`), M(te, oe), M(pe, `excluded ${_e ?? ""}`), M(ie, K), M(le, `as of ${s() ?? ""} · the saved rule set, not the candidate`);
        },
        [
          () => qe(a().kept_files),
          () => At(a().kept_bytes),
          () => qe(a().excluded_files),
          () => At(a().excluded_bytes)
        ]
      ), k(C, L);
    }, ae = (C) => {
      var L = Od(), F = u(L);
      N(() => M(F, a() === "loading" ? "counting…" : "not counted yet")), k(C, L);
    };
    U(W, (C) => {
      a() && a() !== "loading" ? C(ne) : C(ae, -1);
    });
  }
  N(() => {
    _ = Re(f, 1, "block svelte-1vgp6n7", null, _, { busy: c() }), g = Re(y, 1, "block svelte-1vgp6n7", null, g, { busy: a() === "loading" }), S.disabled = a() === "loading", M(z, a() === "loading" ? "counting…" : "recount");
  }), Q("click", S, function(...C) {
    t.onfiles?.apply(this, C);
  }), k(e, d), $e();
}
at(["click"]);
let rl = "";
var Id = /* @__PURE__ */ T('<span class="badge"> </span>'), zd = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Fd = /* @__PURE__ */ T('<button class="link">Clear</button>'), Dd = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), qd = /* @__PURE__ */ T('<span class="n"> </span>'), Bd = /* @__PURE__ */ T('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Hd = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), Kd = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Yd = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div> <footer class="svelte-19tg5h7"><span class="quiet"> </span> <button class="link">Clear all</button></footer>', 1);
function Ud(e, t) {
  Ze(t, !0);
  let r = se(t, "dimensions", 19, () => []), a = se(t, "filters", 19, () => ({})), s = se(t, "photos", 3, null), l = se(t, "onfilter", 3, () => {
  }), i = se(t, "onclear", 3, () => {
  });
  const c = 12;
  let o = /* @__PURE__ */ J(Je(rl)), d = /* @__PURE__ */ J("");
  const f = (L) => a()[L] ?? [], _ = /* @__PURE__ */ H(() => r().some((L) => f(L.name).length > 0)), p = /* @__PURE__ */ H(() => r().find((L) => L.name === n(o)) ?? r().find((L) => f(L.name).length > 0) ?? r()[0]), h = /* @__PURE__ */ H(() => n(d).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ H(() => (n(p)?.options ?? []).filter((L) => n(h).every((F) => L.label.toLowerCase().includes(F))));
  function y(L) {
    b(o, rl = L, !0), b(d, "");
  }
  function g(L) {
    const F = f(n(p).name);
    l()(n(p).name, F.includes(L) ? F.filter((q) => q !== L) : [...F, L]);
  }
  var m = Yd(), S = Le(m), z = u(S);
  Ge(z, 21, r, (L) => L.name, (L, F) => {
    const q = /* @__PURE__ */ H(() => f(n(F).name).length);
    var I = zd();
    let V;
    var X = u(I), te = u(X), ue = v(X, 2);
    {
      var pe = (he) => {
        var ie = Id(), O = u(ie);
        N(() => M(O, n(q))), k(he, ie);
      };
      U(ue, (he) => {
        n(q) && he(pe);
      });
    }
    N(() => {
      V = Re(I, 1, "item kind svelte-19tg5h7", null, V, { here: n(F) === n(p) }), Ee(I, "aria-selected", n(F) === n(p)), Ee(I, "data-current", n(F) === n(p)), M(te, n(F).title);
    }), Q("click", I, () => y(n(F).name)), k(L, I);
  });
  var R = v(z, 2);
  {
    var D = (L) => {
      var F = Kd(), q = u(F), I = u(q), V = u(I), X = v(I, 2);
      {
        var te = (O) => {
          var le = Fd();
          Q("click", le, () => l()(n(p).name, [])), k(O, le);
        }, ue = /* @__PURE__ */ H(() => f(n(p).name).length);
        U(X, (O) => {
          n(ue) && O(te);
        });
      }
      var pe = v(q, 2);
      {
        var he = (O) => {
          var le = Dd();
          N(() => Ee(le, "aria-label", `Search ${n(p).title ?? ""}`)), no(le, () => n(d), ($) => b(d, $)), k(O, le);
        };
        U(pe, (O) => {
          n(p).options.length > c && O(he);
        });
      }
      var ie = v(pe, 2);
      Ge(
        ie,
        21,
        () => n(w),
        (O) => O.value,
        (O, le) => {
          const $ = /* @__PURE__ */ H(() => f(n(p).name).includes(n(le).value));
          var oe = Bd();
          let _e;
          var K = v(u(oe), 2), de = u(K), Se = v(K, 2);
          {
            var we = (ce) => {
              var fe = qd(), xe = u(fe);
              N((Pe) => M(xe, Pe), [() => qe(n(le).count)]), k(ce, fe);
            };
            U(Se, (ce) => {
              n(le).count !== null && ce(we);
            });
          }
          N(() => {
            _e = Re(oe, 1, "item", null, _e, { on: n($) }), Ee(oe, "aria-checked", n($)), Ee(oe, "title", n(le).label), M(de, n(le).label);
          }), Q("click", oe, () => g(n(le).value)), k(O, oe);
        },
        (O) => {
          var le = Hd(), $ = u(le);
          N(() => M($, n(d) ? "No match" : "Nothing here")), k(O, le);
        }
      ), N(() => {
        Ee(F, "aria-label", n(p).title), M(V, n(p).title);
      }), k(L, F);
    };
    U(R, (L) => {
      n(p) && L(D);
    });
  }
  var W = v(S, 2), ne = u(W), ae = u(ne), C = v(ne, 2);
  N(
    (L) => {
      M(ae, L), C.disabled = !n(_);
    },
    [
      () => s() === null ? "" : `${qe(s())} ${s() === 1 ? "photo" : "photos"}`
    ]
  ), Q("click", C, () => i()()), k(e, m), $e();
}
at(["click"]);
var Wd = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function La(e, t) {
  Ze(t, !0);
  let r = se(t, "left", 3, 0), a = /* @__PURE__ */ J(null);
  $t(() => {
    const c = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    c?.focus({ preventScroll: !0 }), c?.scrollIntoView({ block: "nearest" });
  });
  var s = Wd();
  let l;
  var i = u(s);
  fs(i, () => t.children), bn(s, (c) => b(a, c), () => n(a)), pn(s, (c) => gn?.(c)), N(() => {
    Ee(s, "aria-label", t.label), l = pt(s, "", l, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...c) {
    lo?.apply(this, c);
  }), da(1, s, () => va, () => ({ duration: 180 })), da(2, s, () => va, () => ({ duration: 110 })), k(e, s), $e();
}
at(["keydown"]);
const yo = "photos.stack", _s = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Ia = { on: !0, look: _s[0].value, level: null };
function Gd(e) {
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
function Vd() {
  return Gd(localStorage.getItem(yo));
}
function al({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(yo, JSON.stringify(a)), a;
}
function Xd(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function sl(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Jd = /* @__PURE__ */ T('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Qd = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Zd = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), $d = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), ef = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), tf = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), nf = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function rf(e, t) {
  Ze(t, !0);
  let r = se(t, "offered", 3, null), a = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), l = se(t, "onstack", 3, () => {
  });
  const i = /* @__PURE__ */ H(() => r()?.levels ?? []), c = /* @__PURE__ */ H(() => t.stacking.level ?? r()?.default);
  let o = /* @__PURE__ */ J(null);
  function d(z) {
    const R = { ...t.stacking, ...z };
    a().stacks > 0 ? b(o, R, !0) : l()(R);
  }
  function f(z) {
    z !== n(c) && d({ level: z === r().default ? null : z });
  }
  var _ = nf(), p = u(_), h = v(u(p), 2);
  let w;
  var y = v(p, 2);
  {
    var g = (z) => {
      var R = ef(), D = Le(R), W = v(u(D), 2);
      Ge(W, 21, () => _s, (F) => F.value, (F, q) => {
        var I = Jd();
        let V;
        var X = u(I), te = v(X);
        N(() => {
          V = Re(I, 1, "look svelte-qfl0n1", null, V, { on: t.stacking.look === n(q).value }), Ee(I, "aria-checked", t.stacking.look === n(q).value), Re(X, 1, `mini ${n(q).value ?? ""}`, "svelte-qfl0n1"), M(te, ` ${n(q).label ?? ""}`);
        }), Q("click", I, () => l()({ ...t.stacking, look: n(q).value })), k(F, I);
      });
      var ne = v(D, 2);
      {
        var ae = (F) => {
          var q = Zd(), I = v(u(q), 2);
          Ge(I, 21, () => n(i), (V) => V.value, (V, X) => {
            var te = Qd();
            let ue;
            var pe = u(te);
            N(() => {
              ue = Re(te, 1, "segment svelte-qfl0n1", null, ue, { on: n(X).value === n(c) }), Ee(te, "aria-checked", n(X).value === n(c)), M(pe, n(X).label);
            }), Q("click", te, () => f(n(X).value)), k(V, te);
          }), k(F, q);
        };
        U(ne, (F) => {
          n(i).length && F(ae);
        });
      }
      var C = v(ne, 2);
      {
        var L = (F) => {
          var q = $d();
          k(F, q);
        };
        U(C, (F) => {
          s() && F(L);
        });
      }
      k(z, R);
    };
    U(y, (z) => {
      t.stacking.on && z(g);
    });
  }
  var m = v(y, 2);
  {
    var S = (z) => {
      var R = tf(), D = u(R), W = u(D), ne = v(D, 2), ae = u(ne), C = v(ae, 2);
      N(
        (L) => M(W, `This clears your selection of ${L ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => qe(a().photos)]
      ), Q("click", ae, () => b(o, null)), Q("click", C, () => {
        const L = n(o);
        b(o, null), l()(L);
      }), k(z, R);
    };
    U(m, (z) => {
      n(o) && z(S);
    });
  }
  N(() => {
    Ee(p, "aria-checked", t.stacking.on), w = Re(h, 1, "switch svelte-qfl0n1", null, w, { on: t.stacking.on });
  }), Q("click", p, () => d({ on: !t.stacking.on })), k(e, _), $e();
}
at(["click"]);
var ll = /* @__PURE__ */ T('<span class="badge"> </span>'), af = /* @__PURE__ */ T("Filters<!>", 1), sf = /* @__PURE__ */ T("Stacks<!>", 1), lf = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), of = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), cf = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), uf = /* @__PURE__ */ T('<div class="chips svelte-zne36e"><!> <button class="link svelte-zne36e">Clear all</button></div>'), df = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button class="menu svelte-zne36e">Add photos</button> <button class="menu svelte-zne36e">Triage</button></div>', 1), ff = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), vf = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), hf = /* @__PURE__ */ T('<strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <span class="muted dot svelte-zne36e">·</span>', 1), pf = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), gf = /* @__PURE__ */ T('<div class="glass lifts selected svelte-zne36e"><span class="nums svelte-zne36e"><!> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></span> <!> <button class="menu" title="Copy the selected ids">Share</button> <button class="menu">Clear</button></div>'), _f = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function bf(e, t) {
  Ze(t, !0);
  const r = (ge, Ae = fn, Ye) => {
    let Ke = /* @__PURE__ */ as(() => Qo(Ye?.(), !1));
    var A = lf();
    let j;
    var G = u(A);
    {
      var x = (ee) => {
        var B = Tn();
        N(() => M(B, n(te))), k(ee, B);
      }, P = (ee) => {
        var B = af(), re = v(Le(B));
        {
          var ve = (be) => {
            var Me = ll(), Oe = u(Me);
            N(() => M(Oe, n(ue))), k(be, Me);
          };
          U(re, (be) => {
            n(ue) && be(ve);
          });
        }
        k(ee, B);
      }, Y = (ee) => {
        var B = sf(), re = v(Le(B));
        {
          var ve = (be) => {
            var Me = ll(), Oe = u(Me);
            N((Fe) => M(Oe, Fe), [() => qe(c())]), k(be, Me);
          };
          U(re, (be) => {
            i().on && c() !== null && be(ve);
          });
        }
        k(ee, B);
      };
      U(G, (ee) => {
        Ae() === "sort" ? ee(x) : Ae() === "filters" ? ee(P, 1) : ee(Y, -1);
      });
    }
    N(() => {
      j = Re(A, 1, "menu svelte-zne36e", null, j, { open: n(C) === Ae(), on: n(Ke) }), Ee(A, "aria-expanded", n(C) === Ae());
    }), Q("click", A, (ee) => $(Ae(), ee)), k(ge, A);
  };
  let a = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = se(t, "total", 3, null), o = se(t, "tiles", 3, null), d = se(t, "loading", 3, !1), f = se(t, "day", 3, null), _ = se(t, "selecting", 3, !1), p = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), h = se(t, "onfilter", 3, () => {
  }), w = se(t, "onsort", 3, () => {
  }), y = se(t, "onstack", 3, () => {
  }), g = se(t, "onclear", 3, () => {
  }), m = se(t, "onday", 3, () => {
  }), S = se(t, "onleaveday", 3, () => {
  }), z = se(t, "onselecting", 3, () => {
  }), R = se(t, "onshare", 3, () => {
  }), D = se(t, "ondeselect", 3, () => {
  }), W = se(t, "onstackthese", 3, null), ne = se(t, "fixing", 3, !1), ae = se(t, "ontriage", 3, () => {
  }), C = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "filters" | "stacks"
  ), L = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(0), q = /* @__PURE__ */ J(null);
  const I = /* @__PURE__ */ H(() => o() ?? c()), V = /* @__PURE__ */ H(() => (a()?.dimensions ?? []).filter((ge) => ge.options.length > 0 || s()[ge.name]?.length)), X = /* @__PURE__ */ H(() => a()?.sorts ?? []), te = /* @__PURE__ */ H(() => n(X).find((ge) => ge.value === l())?.label ?? l()), ue = /* @__PURE__ */ H(() => Object.values(s()).reduce((ge, Ae) => ge + Ae.length, 0)), pe = /* @__PURE__ */ H(() => n(V).flatMap((ge) => (s()[ge.name] ?? []).map((Ae) => ({
    dimension: ge.name,
    value: Ae,
    title: ge.title,
    label: ge.options.find((Ye) => Ye.value === Ae)?.label ?? String(Ae)
  }))));
  function he(ge) {
    h()(ge.dimension, s()[ge.dimension].filter((Ae) => Ae !== ge.value));
  }
  const ie = { sort: 216, filters: 540, stacks: 304 }, O = /* @__PURE__ */ H(() => Math.min(ie[n(C)] ?? 0, n(F))), le = /* @__PURE__ */ H(() => Math.max(0, Math.min((n(q)?.offsetLeft ?? 0) - 12, n(F) - n(O))));
  function $(ge, Ae) {
    b(q, Ae.currentTarget, !0), b(C, n(C) === ge ? "" : ge, !0);
  }
  function oe() {
    b(C, ""), n(q)?.focus({ preventScroll: !0 });
  }
  function _e(ge) {
    ge.key === "Escape" && n(C) && oe();
  }
  function K(ge) {
    n(C) && !ge.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  function de(ge) {
    n(C) && !ge.target.closest(".popover, [aria-haspopup]") && b(C, "");
  }
  wt(() => {
    f()?.day, b(C, "");
  }), $t(() => {
    const ge = new ResizeObserver(([Ae]) => {
      const Ye = Math.round(Ae.borderBoxSize?.[0]?.blockSize ?? Ae.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ye + "px");
    });
    return ge.observe(n(L)), () => {
      ge.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Se = _f();
  Ct("keydown", zt, _e), Ct("pointerdown", zt, K), Ct("focusin", zt, de);
  var we = Le(Se), ce = u(we), fe = u(ce);
  let xe;
  var Pe = u(fe), je = u(Pe), tt = v(Pe, 2), Ce = u(tt);
  pn(fe, (ge) => gn?.(ge));
  var ye = v(ce, 2), me = u(ye);
  let Be;
  var ze = u(me);
  {
    var Qe = (ge) => {
      var Ae = of(), Ye = Le(Ae), Ke = u(Ye), A = v(Ye, 2), j = u(A), G = v(j, 2), x = u(G), P = v(G, 2), Y = v(A, 2), ee = u(Y);
      r(ee, () => "stacks", () => i().on);
      var B = v(ee, 2);
      ts(B, {}), N(
        (re, ve, be) => {
          Ee(j, "title", re), j.disabled = !f().previous, M(x, ve), Ee(P, "title", be), P.disabled = !f().next;
        },
        [
          () => f().previous ? Dr(f().previous) : "No earlier photos",
          () => Dr(f().day),
          () => f().next ? Dr(f().next) : "No later photos"
        ]
      ), Q("click", Ke, () => S()()), Q("click", j, () => m()(f().previous)), Q("click", P, () => m()(f().next)), k(ge, Ae);
    }, ct = (ge) => {
      var Ae = df(), Ye = Le(Ae), Ke = u(Ye);
      r(Ke, () => "sort");
      var A = v(Ke, 2);
      r(A, () => "filters", () => n(ue) > 0);
      var j = v(A, 2);
      r(j, () => "stacks", () => i().on);
      var G = v(j, 2);
      let x;
      var P = v(G, 2);
      {
        var Y = (be) => {
          var Me = uf(), Oe = u(Me);
          Ge(Oe, 17, () => n(pe), (Ue) => Ue.dimension + " " + Ue.value, (Ue, Te) => {
            var Ne = cf(), We = u(Ne), ft = u(We);
            N(() => {
              Ee(Ne, "title", `${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), Ee(Ne, "aria-label", `Remove ${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), M(ft, n(Te).label);
            }), Q("click", Ne, () => he(n(Te))), k(Ue, Ne);
          });
          var Fe = v(Oe, 2);
          Q("click", Fe, () => g()()), k(be, Me);
        };
        U(P, (be) => {
          n(pe).length && be(Y);
        });
      }
      var ee = v(Ye, 2), B = u(ee);
      ts(B, {});
      var re = v(B, 2), ve = v(re, 2);
      N(() => {
        x = Re(G, 1, "menu svelte-zne36e", null, x, { on: _() }), Ee(G, "aria-checked", _());
      }), Q("click", G, () => z()(!_())), Q("click", re, () => location.assign("/add")), Q("click", ve, () => ae()()), k(ge, Ae);
    };
    U(ze, (ge) => {
      f() ? ge(Qe) : ge(ct, -1);
    });
  }
  pn(me, (ge) => gn?.(ge));
  var vt = v(me, 2);
  {
    var gt = (ge) => {
      La(ge, {
        label: "Sort",
        get left() {
          return n(le);
        },
        get width() {
          return n(O);
        },
        children: (Ae, Ye) => {
          var Ke = vf();
          Ge(Ke, 21, () => n(X), (A) => A.value, (A, j) => {
            var G = ff();
            let x;
            var P = u(G), Y = u(P);
            N(() => {
              x = Re(G, 1, "item", null, x, { on: n(j).value === l() }), Ee(G, "aria-checked", n(j).value === l()), Ee(G, "data-current", n(j).value === l()), M(Y, n(j).label);
            }), Q("click", G, () => {
              w()(n(j).value), oe();
            }), k(A, G);
          }), k(Ae, Ke);
        },
        $$slots: { default: !0 }
      });
    }, _t = (ge) => {
      La(ge, {
        label: "Filters",
        get left() {
          return n(le);
        },
        get width() {
          return n(O);
        },
        children: (Ae, Ye) => {
          Ud(Ae, {
            get dimensions() {
              return n(V);
            },
            get filters() {
              return s();
            },
            get photos() {
              return n(I);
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
    }, st = (ge) => {
      La(ge, {
        label: "Stacks",
        get left() {
          return n(le);
        },
        get width() {
          return n(O);
        },
        children: (Ae, Ye) => {
          {
            let Ke = /* @__PURE__ */ H(() => a()?.stacking), A = /* @__PURE__ */ H(() => !d() && c() !== null && c() === o());
            rf(Ae, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ke);
              },
              get selected() {
                return p();
              },
              get none() {
                return n(A);
              },
              get onstack() {
                return y();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    };
    U(vt, (ge) => {
      n(C) === "sort" ? ge(gt) : n(C) === "filters" ? ge(_t, 1) : n(C) === "stacks" && ge(st, 2);
    });
  }
  bn(we, (ge) => b(L, ge), () => n(L));
  var et = v(we, 2);
  {
    var nt = (ge) => {
      var Ae = gf(), Ye = u(Ae), Ke = u(Ye);
      {
        var A = (ve) => {
          var be = hf(), Me = Le(be), Oe = u(Me), Fe = v(Me, 2), Ue = u(Fe);
          N(
            (Te) => {
              M(Oe, Te), M(Ue, p().stacks === 1 ? "stack" : "stacks");
            },
            [() => qe(p().stacks)]
          ), k(ve, be);
        };
        U(Ke, (ve) => {
          p().stacks !== p().photos && ve(A);
        });
      }
      var j = v(Ke, 2), G = u(j), x = v(j, 2), P = u(x), Y = v(Ye, 2);
      {
        var ee = (ve) => {
          var be = pf();
          N(() => be.disabled = ne()), Q("click", be, () => W()()), k(ve, be);
        };
        U(Y, (ve) => {
          W() && ve(ee);
        });
      }
      var B = v(Y, 2), re = v(B, 2);
      pn(Ae, (ve) => gn?.(ve)), N(
        (ve) => {
          M(G, ve), M(P, p().photos === 1 ? "photo" : "photos");
        },
        [() => qe(p().photos)]
      ), Q("click", B, () => R()()), Q("click", re, () => D()()), k(ge, Ae);
    };
    U(et, (ge) => {
      p().stacks && !f() && ge(nt);
    });
  }
  N(
    (ge) => {
      xe = Re(fe, 1, "glass lifts tally svelte-zne36e", null, xe, { loading: d() }), Ee(fe, "aria-busy", d()), M(je, ge), M(Ce, n(I) === 1 ? "photo" : "photos"), Be = Re(me, 1, "glass lifts bar svelte-zne36e", null, Be, { chipped: n(pe).length > 0 });
    },
    [() => n(I) === null ? "…" : qe(n(I))]
  ), Hr(ye, "clientWidth", (ge) => b(F, ge)), k(e, Se), $e();
}
at(["click"]);
function mf(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function wf(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function yf(e) {
  return { action: "remove", photos: [e.s] };
}
function kf(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function xf(e) {
  return e?.endsWith("-alone") ?? !1;
}
const nn = 4, pa = 220, Sf = 340, wa = {
  solitaire: { steps: [22, 12, 7, 4], lean: 0 },
  framed: { steps: [22, 13, 8], lean: 0 },
  deck: { steps: [17, 10, 6, 4, 2], lean: 0.5 }
}, ko = 8;
function ol(e) {
  const t = wa[e];
  if (!t) return { row: nn, lead: 0 };
  const r = t.steps.reduce((a, s) => a + s, 0);
  return { row: r + ko + nn, lead: r };
}
function ga(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function Ef(e, t, r, a, s) {
  let l = t;
  for (; l < e.length; ) {
    let i = l, c = 0, o = 1 / 0;
    for (; i < e.length && (c += ga(e[i]), i++, o = (r - nn * (i - l - 1)) / c, !(o <= pa)); )
      ;
    if (o > pa && !a) break;
    s(l, i, Math.round(Math.min(o, Sf))), l = i;
  }
  return l;
}
function xo(e, t, r) {
  const a = [];
  let s = 0;
  for (let l = e.from; l < e.to; l++) {
    const c = l === e.to - 1 ? r - s : Math.round(ga(t[l]) * e.height);
    a.push({ index: l, x: s, w: c }), s += c + nn;
  }
  return a;
}
function Mf(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function Tf(e, t, r, a) {
  const { steps: s, lean: l } = wa[e], i = Math.min(l, r * 0.1 / s.reduce((o, d) => o + d, 0));
  let c = 0;
  return s.slice(0, t).map((o, d) => {
    c += o;
    const f = 1 - 2 * c * i / r, _ = (p) => ({ y: -p - a * (1 - f) / 2, s: f });
    return { rest: _(c), open: _(c + ko * (d + 1) / t) };
  });
}
function il(e, t, r, a) {
  const s = ra(e, a.top, a.bottom);
  if (!s) return [];
  const l = [];
  for (let i = s[0]; i <= s[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const o of xo(c, t, r))
        o.x <= a.right && o.x + o.w >= a.left && l.push(o.index);
  }
  return l;
}
function ra(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const i = a + s >> 1;
    e[i].top + e[i].height < t ? a = i + 1 : s = i;
  }
  const l = a;
  for (s = e.length - 1; a < s; ) {
    const i = a + s + 1 >> 1;
    e[i].top <= r ? a = i : s = i - 1;
  }
  return [l, Math.max(l, a)];
}
var Af = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt=""/>'), Pf = /* @__PURE__ */ T('<span class="is svelte-5g1i2z">Cover</span>'), Rf = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg> <span class="svelte-5g1i2z">Make cover</span></button>'), Cf = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out of stack</span></button></div>'), jf = /* @__PURE__ */ T('<div><button class="picture svelte-5g1i2z" type="button" title="Show in folder" aria-label="Show in folder"><!> <img alt="" decoding="async"/></button> <!></div>'), Of = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Nf = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), Lf = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><div class="frames svelte-5g1i2z"></div> <div><span class="when svelte-5g1i2z"> </span> <!> <button type="button" class="svelte-5g1i2z">Show in folder</button> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Previous tile" aria-label="Previous tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button" title="Next tile" aria-label="Next tile"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div></div>');
function If(e, t) {
  Ze(t, !0);
  let r = se(t, "frames", 19, () => []), a = se(t, "cover", 3, null), s = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), o = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), f = se(t, "fixing", 3, !1), _ = se(t, "still", 3, !1), p = se(t, "back", 3, !1), h = se(t, "forward", 3, !1), w = se(t, "onstep", 3, () => {
  }), y = se(t, "onreveal", 3, () => {
  }), g = se(t, "onclose", 3, () => {
  }), m = /* @__PURE__ */ J(Je(document.documentElement.clientWidth)), S = /* @__PURE__ */ J(Je(document.documentElement.clientHeight));
  const z = 28, R = 84, D = 44, W = /* @__PURE__ */ H(() => n(m) < 640), ne = /* @__PURE__ */ H(() => n(W) ? 12 : 72), ae = /* @__PURE__ */ H(() => r().length === 1 ? "one photograph" : `${r().length} frames in this stack`), C = /* @__PURE__ */ H(() => r().findIndex((B) => B.id === a()));
  let L = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set()));
  const q = 4, I = 25, V = { x: 0, y: 0, w: 0, h: 0 }, X = /* @__PURE__ */ H(() => Math.max(0, n(m) - n(ne) * 2)), te = /* @__PURE__ */ H(() => Math.max(0, n(S) - z - R)), ue = /* @__PURE__ */ H(() => n(X) > 0 && n(te) > 0 ? O(r(), n(X), n(te)) : r().map(() => V));
  function pe(B, re, ve) {
    const be = [];
    let Me = 0, Oe = 0;
    for (let Fe = 0; Fe < B.length; Fe++)
      Oe += ga(B[Fe]), Oe * ve + nn * (Fe - Me) >= re && (be.push({ from: Me, to: Fe + 1, sum: Oe }), Me = Fe + 1, Oe = 0);
    return Me < B.length && be.push({ from: Me, to: B.length, sum: Oe }), be;
  }
  function he(B, re, ve) {
    return B.map((be, Me) => {
      const Oe = (re - nn * (be.to - be.from - 1)) / be.sum;
      return Me === B.length - 1 && Oe > ve ? ve : Oe;
    });
  }
  function ie(B, re, ve) {
    return he(B, re, ve).reduce((be, Me) => be + Me, 0) + nn * (B.length - 1);
  }
  function O(B, re, ve) {
    let be = q, Me = Math.max(q, ve);
    for (let Ne = 0; Ne < I; Ne++) {
      const We = (be + Me) / 2;
      ie(pe(B, re, We), re, We) <= ve ? be = We : Me = We;
    }
    const Oe = pe(B, re, be), Fe = he(Oe, re, be), Ue = [];
    let Te = (ve - (Fe.reduce((Ne, We) => Ne + We, 0) + nn * (Oe.length - 1))) / 2;
    return Oe.forEach((Ne, We) => {
      const ft = Fe[We], Pt = [];
      for (let Xe = Ne.from; Xe < Ne.to; Xe++) Pt.push(ga(B[Xe]) * ft);
      const xt = Pt.reduce((Xe, Ot) => Xe + Ot, 0) + nn * (Pt.length - 1);
      let Ve = (re - xt) / 2;
      for (const Xe of Pt)
        Ue.push({
          x: Math.round(Ve),
          y: Math.round(Te),
          w: Math.round(Xe),
          h: Math.round(ft)
        }), Ve += Xe + nn;
      Te += ft + nn;
    }), Ue;
  }
  function le(B, re) {
    const ve = B.id === a() ? s() : l().get(B.id);
    if (!ve || !re.w || !re.h) return null;
    const be = ve.left + ve.width / 2 - (n(ne) + re.x + re.w / 2), Me = ve.top - n(oe) + ve.height / 2 - (z + re.y + re.h / 2);
    return `translate(${be}px, ${Me}px) scale(${ve.width / re.w}, ${ve.height / re.h})`;
  }
  let $ = window.scrollY, oe = /* @__PURE__ */ J(0);
  wt(() => {
    s(), $ = window.scrollY;
  });
  let _e = /* @__PURE__ */ J(null);
  wt(() => {
    const B = a();
    b(_e, null);
    const re = setTimeout(
      async () => {
        const ve = await i()(B);
        B === a() && b(_e, ve, !0);
      },
      90
    );
    return () => clearTimeout(re);
  });
  const K = 1600;
  let de = /* @__PURE__ */ J(!1), Se = 0;
  function we() {
    b(de, !1), clearTimeout(Se), Se = setTimeout(() => b(de, !0), K);
  }
  const ce = 220;
  let fe = /* @__PURE__ */ J(!1), xe = 0;
  function Pe() {
    n(fe) || (b(oe, window.scrollY - $), b(fe, !0), xe = setTimeout(g(), ce));
  }
  function je(B, re = !1) {
    n(fe) || w()(B, re);
  }
  function tt(B) {
    if (B.key === "Escape") {
      Pe();
      return;
    }
    B.key !== "ArrowLeft" && B.key !== "ArrowRight" || (B.preventDefault(), je(B.key === "ArrowLeft" ? -1 : 1, B.repeat));
  }
  function Ce(B) {
    B.target.closest(".frame, .lane, .actions") || Pe();
  }
  function ye(B) {
    n(fe) || (y()(B), Pe());
  }
  $t(() => (n(L)?.focus(), we(), () => {
    clearTimeout(Se), clearTimeout(xe);
  }));
  var me = Lf();
  Ct("keydown", zt, tt), Ct("pointerdown", zt, Ce), Ct("pointermove", zt, we);
  let Be;
  pt(me, "", {}, { "--leave": "220ms" });
  var ze = u(me);
  let Qe;
  Ge(ze, 23, r, (B) => B.id, (B, re, ve) => {
    var be = jf();
    let Me, Oe;
    var Fe = u(be), Ue = u(Fe);
    {
      var Te = (Ve) => {
        var Xe = Af();
        N(() => Ee(Xe, "src", `/t/${n(re).s ?? ""}.webp`)), k(Ve, Xe);
      }, Ne = /* @__PURE__ */ H(() => n(ve) === n(C) || l().has(n(re).id));
      U(Ue, (Ve) => {
        n(Ne) && Ve(Te);
      });
    }
    var We = v(Ue, 2);
    let ft;
    var Pt = v(Fe, 2);
    {
      var xt = (Ve) => {
        var Xe = Cf();
        let Ot;
        var cn = u(Xe);
        {
          var Mr = (en) => {
            var Yt = Pf();
            k(en, Yt);
          }, un = (en) => {
            var Yt = Rf();
            N(() => Yt.disabled = f()), Q("click", Yt, () => d()("cover", n(re))), k(en, Yt);
          };
          U(cn, (en) => {
            n(ve) === n(C) ? en(Mr) : en(un, -1);
          });
        }
        var Hn = v(cn, 2);
        N(() => {
          Ot = Re(Xe, 1, "tools svelte-5g1i2z", null, Ot, { small: n(ue)[n(ve)].w < 236 }), Hn.disabled = f();
        }), Q("click", Hn, () => d()("remove", n(re))), k(Ve, Xe);
      };
      U(Pt, (Ve) => {
        r().length > 1 && o() && Ve(xt);
      });
    }
    N(
      (Ve, Xe, Ot) => {
        Me = Re(be, 1, "frame svelte-5g1i2z", null, Me, Ve), Oe = pt(be, "", Oe, Xe), Ee(We, "src", `/d/${n(re).s ?? ""}.webp`), ft = Re(We, 1, "svelte-5g1i2z", null, ft, Ot);
      },
      [
        () => ({
          cover: n(ve) === n(C),
          flies: n(ve) === n(C) || l().has(n(re).id)
        }),
        () => ({
          left: `${n(ue)[n(ve)].x ?? ""}px`,
          top: `${n(ue)[n(ve)].y ?? ""}px`,
          width: `${n(ue)[n(ve)].w ?? ""}px`,
          height: `${n(ue)[n(ve)].h ?? ""}px`,
          "--flight": le(n(re), n(ue)[n(ve)])
        }),
        () => ({ loaded: n(F).has(n(re).id) })
      ]
    ), Q("click", Fe, () => ye(n(re))), Ct("load", We, () => b(F, new Set(n(F)).add(n(re).id), !0)), k(B, be);
  });
  var ct = v(ze, 2);
  let vt;
  var gt = u(ct), _t = u(gt), st = v(gt, 2);
  {
    var et = (B) => {
      var re = Of(), ve = v(u(re)), be = u(ve);
      N(
        (Me) => {
          re.disabled = !n(_e)?.day, M(be, Me);
        },
        [() => n(_e)?.day ? qe(n(_e).count) : ""]
      ), Q("click", re, () => c()(a())), k(B, re);
    };
    U(st, (B) => {
      c() && B(et);
    });
  }
  var nt = v(st, 2), ge = v(nt, 2);
  {
    var Ae = (B) => {
      var re = Nf(), ve = u(re);
      N(() => {
        re.disabled = f(), M(ve, r().length > 1 ? "Reset stack" : "Put back in stack");
      }), Q("click", re, () => d()("reset")), k(B, re);
    }, Ye = /* @__PURE__ */ H(() => o() && (r().length > 1 || xf(o())));
    U(ge, (B) => {
      n(Ye) && B(Ae);
    });
  }
  var Ke = v(ct, 2);
  let A, j;
  var G = u(Ke);
  pn(G, (B) => gn?.(B));
  var x = v(Ke, 2);
  let P, Y;
  var ee = u(x);
  pn(ee, (B) => gn?.(B)), bn(me, (B) => b(L, B), () => n(L)), N(
    (B) => {
      Be = Re(me, 1, "glass pane svelte-5g1i2z", null, Be, {
        resting: n(de),
        leaving: n(fe),
        still: _()
      }), Ee(me, "aria-label", n(ae)), Qe = pt(ze, "", Qe, { inset: `28px ${n(ne) ?? ""}px 84px` }), vt = Re(ct, 1, "glass actions svelte-5g1i2z", null, vt, { narrow: n(W) }), M(_t, B), A = Re(Ke, 1, "lane svelte-5g1i2z", null, A, { narrow: n(W) }), j = pt(Ke, "", j, {
        width: "44px",
        left: `${(n(W) ? n(ne) : (n(ne) - D) / 2) ?? ""}px`
      }), G.disabled = !p(), P = Re(x, 1, "lane svelte-5g1i2z", null, P, { narrow: n(W) }), Y = pt(x, "", Y, {
        width: "44px",
        right: `${(n(W) ? n(ne) : (n(ne) - D) / 2) ?? ""}px`
      }), ee.disabled = !h();
    },
    [
      () => n(_e)?.day ? Dr(n(_e).day, n(W) ? "short" : "long") : ""
    ]
  ), Q("click", nt, () => ye(r()[Math.max(0, n(C))])), Q("click", G, () => je(-1)), Q("click", ee, () => je(1)), Hr(me, "clientWidth", (B) => b(m, B)), Hr(me, "clientHeight", (B) => b(S, B)), k(e, me), $e();
}
at(["click"]);
var zf = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Ff = /* @__PURE__ */ T(`<span class="muted svelte-uzy12d">Nothing to probe: every kept file with a readable header already has its
        dimensions. Rows under <code class="svelte-uzy12d">unknown</code> </span>`), Df = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no dimensions and a
        readable header. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>, then reload.</span>`), qf = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), Bf = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button> </button> <!></div>');
function Hf(e, t) {
  Ze(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function l() {
    b(a, !0), b(s, null);
    try {
      b(r, await it.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var i = Bf(), c = u(i), o = u(c), d = v(c, 2);
  {
    var f = (h) => {
      var w = zf(), y = u(w);
      N(() => M(y, n(s))), k(h, w);
    }, _ = (h) => {
      var w = An(), y = Le(w);
      {
        var g = (S) => {
          var z = Ff(), R = v(u(z), 2);
          N(
            (D) => M(R, ` above are formats the header
        reader cannot measure (${D ?? ""}) or files with no
        extension.`),
            [() => n(r).formats.join(" ")]
          ), k(S, z);
        }, m = (S) => {
          var z = Df(), R = u(z), D = u(R), W = v(R, 2), ne = u(W);
          N(
            (ae) => {
              M(D, ae), M(ne, n(r).command);
            },
            [() => qe(n(r).worklist)]
          ), k(S, z);
        };
        U(y, (S) => {
          n(r).worklist === 0 ? S(g) : S(m, -1);
        });
      }
      k(h, w);
    }, p = (h) => {
      var w = qf(), y = u(w);
      N(() => M(y, `Screen ${t.screen.id ?? ""} bands on the long edge; this reports how many kept files
      still have none.`)), k(h, w);
    };
    U(d, (h) => {
      n(s) ? h(f) : n(r) ? h(_, 1) : h(p, -1);
    });
  }
  N(() => {
    c.disabled = n(a), M(o, n(a) ? "counting…" : "Check the dimension probe's worklist");
  }), Q("click", c, l), k(e, i), $e();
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
  Ze(t, !0);
  let r = /* @__PURE__ */ J(null), a = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null);
  const i = /* @__PURE__ */ H(() => n(r)?.state === "running"), c = /* @__PURE__ */ H(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null);
  async function o() {
    try {
      const S = await it.rebuildStatus();
      b(r, S, !0), b(s, null), S.state === "done" && S.started_at !== n(l) && (b(l, S.started_at, !0), t.oncomplete?.());
    } catch (S) {
      b(s, String(S), !0);
    }
  }
  $t(() => {
    o();
  }), wt(() => {
    if (!n(i)) return;
    const S = setInterval(o, 700);
    return () => clearInterval(S);
  });
  async function d() {
    b(a, !0), b(s, null);
    try {
      b(r, await it.rebuild(), !0);
    } catch (S) {
      b(s, String(S), !0);
    }
  }
  function f(S) {
    S.key === "Escape" && b(a, !1);
  }
  var _ = Qf();
  Ct("keydown", zt, f);
  var p = Le(_), h = u(p), w = u(h), y = v(h, 2), g = v(p, 2);
  {
    var m = (S) => {
      var z = Jf(), R = Le(z), D = v(R, 2), W = u(D), ne = v(u(W), 4), ae = u(ne), C = v(ne, 2), L = v(W, 2);
      {
        var F = (he) => {
          var ie = Kf(), O = u(ie);
          N(() => M(O, n(s))), k(he, ie);
        };
        U(L, (he) => {
          n(s) && he(F);
        });
      }
      var q = v(L, 2);
      Ge(q, 17, () => n(r)?.steps ?? [], Sn, (he, ie) => {
        var O = Uf();
        let le;
        var $ = u(O), oe = u($), _e = u(oe);
        {
          var K = (Ce) => {
            var ye = Tn("✓");
            k(Ce, ye);
          }, de = (Ce) => {
            var ye = Tn("✕");
            k(Ce, ye);
          }, Se = (Ce) => {
            var ye = Tn("·");
            k(Ce, ye);
          }, we = (Ce) => {
            var ye = Tn(" ");
            k(Ce, ye);
          };
          U(_e, (Ce) => {
            n(ie).state === "done" ? Ce(K) : n(ie).state === "failed" ? Ce(de, 1) : n(ie).state === "running" ? Ce(Se, 2) : Ce(we, -1);
          });
        }
        var ce = v(oe, 2), fe = u(ce), xe = v(ce, 4), Pe = u(xe), je = v($, 2);
        {
          var tt = (Ce) => {
            var ye = Yf(), me = u(ye);
            N((Be) => M(me, Be), [() => n(ie).log.join(`
`)]), k(Ce, ye);
          };
          U(je, (Ce) => {
            n(ie).log.length && Ce(tt);
          });
        }
        N(() => {
          le = Re(O, 1, "step svelte-1xjbga", null, le, {
            on: n(ie).state === "running",
            bad: n(ie).state === "failed"
          }), M(fe, n(ie).name === "snapshot" ? "snapshot the triage state" : "rebuild the tiles"), M(Pe, n(ie).seconds === null ? "" : n(ie).seconds + "s");
        }), k(he, O);
      });
      var I = v(q, 2);
      {
        var V = (he) => {
          var ie = Wf(), O = Le(ie), le = u(O);
          N(() => M(le, n(r).error)), k(he, ie);
        }, X = (he) => {
          var ie = Gf();
          k(he, ie);
        }, te = (he) => {
          var ie = Vf();
          k(he, ie);
        };
        U(I, (he) => {
          n(r)?.state === "failed" ? he(V) : n(r)?.state === "done" ? he(X, 1) : n(i) && he(te, 2);
        });
      }
      var ue = v(I, 2);
      {
        var pe = (he) => {
          var ie = Xf(), O = v(u(ie), 6), le = u(O);
          N(() => M(le, `python -m photolib.restore_state ${n(c) ?? ""}`)), k(he, ie);
        };
        U(ue, (he) => {
          n(c) && he(pe);
        });
      }
      N(() => M(ae, `${n(r)?.seconds ?? 0 ?? ""}s`)), Q("click", R, () => b(a, !1)), Q("click", C, () => b(a, !1)), k(S, z);
    };
    U(g, (S) => {
      n(a) && S(m);
    });
  }
  N(() => {
    h.disabled = n(i), M(w, n(i) ? "applying…" : "Apply to grid"), y.disabled = !n(r) || n(r).state === "idle";
  }), Q("click", h, d), Q("click", y, () => b(a, !0)), k(e, _), $e();
}
at(["click"]);
var $f = /* @__PURE__ */ T('<div class="none svelte-bqi9ky"><strong> </strong> <span class="muted svelte-bqi9ky"> </span></div>'), cl = /* @__PURE__ */ T("<option> </option>"), ev = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="predicate value" spellcheck="false"/>'), tv = /* @__PURE__ */ T('<div class="fields svelte-bqi9ky"><select aria-label="predicate column"></select> <select aria-label="predicate operator"></select> <!> <select aria-label="decision"><option>exclude</option><option>include</option></select> <select aria-label="position in the rule order" title="Rules evaluate top-down, first match wins. Put an include at the top to carve a subtree out of an exclude below it."><option>at end</option><option>at top</option></select> <button> </button> <button>Clear</button></div> <div class="echo muted svelte-bqi9ky"> </div>', 1), nv = /* @__PURE__ */ T('<div class="none muted svelte-bqi9ky"> </div>'), rv = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><!></div>');
function av(e, t) {
  Ze(t, !0);
  let r = se(t, "candidate", 3, null), a = se(t, "saving", 3, !1);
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
  }, i = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), c = /* @__PURE__ */ H(() => r() ? l[r().column] ?? ["="] : ["="]), o = /* @__PURE__ */ H(() => !!r() && r().op !== "is null");
  function d(y, g) {
    const m = { ...r(), [y]: g };
    if (y === "column") {
      const S = l[g] ?? ["="];
      S.includes(m.op) || (m.op = S[0]), m.value = i.has(g) ? 0 : "";
    }
    y === "op" && g === "is null" && (m.value = null), y === "value" && i.has(m.column) && (m.value = Number(g) || 0), t.onedit(m);
  }
  var f = rv(), _ = u(f);
  {
    var p = (y) => {
      var g = $f(), m = u(g), S = u(m), z = v(m, 2), R = u(z);
      N(() => {
        M(S, `${t.screen.title ?? ""} does not save a rule.`), M(R, t.screen.blurb);
      }), k(y, g);
    }, h = (y) => {
      var g = tv(), m = Le(g), S = u(m);
      Ge(S, 21, () => s, Sn, (O, le) => {
        var $ = cl(), oe = u($), _e = {};
        N(() => {
          M(oe, n(le)), _e !== (_e = n(le)) && ($.value = ($.__value = n(le)) ?? "");
        }), k(O, $);
      });
      var z;
      Zr(S);
      var R = v(S, 2);
      Ge(R, 21, () => n(c), Sn, (O, le) => {
        var $ = cl(), oe = u($), _e = {};
        N(() => {
          M(oe, n(le)), _e !== (_e = n(le)) && ($.value = ($.__value = n(le)) ?? "");
        }), k(O, $);
      });
      var D;
      Zr(R);
      var W = v(R, 2);
      {
        var ne = (O) => {
          var le = ev();
          N(() => dr(le, r().value ?? "")), Q("input", le, ($) => d("value", $.currentTarget.value)), k(O, le);
        };
        U(W, (O) => {
          n(o) && O(ne);
        });
      }
      var ae = v(W, 2), C = u(ae);
      C.value = C.__value = "exclude";
      var L = v(C);
      L.value = L.__value = "include";
      var F;
      Zr(ae);
      var q = v(ae, 2), I = u(q);
      I.value = I.__value = "end";
      var V = v(I);
      V.value = V.__value = "0";
      var X;
      Zr(q);
      var te = v(q, 2), ue = u(te), pe = v(te, 2), he = v(m, 2), ie = u(he);
      N(
        (O, le) => {
          z !== (z = r().column) && (S.value = (S.__value = r().column) ?? "", Lr(S, r().column)), D !== (D = r().op) && (R.value = (R.__value = r().op) ?? "", Lr(R, r().op)), F !== (F = r().decision ?? "exclude") && (ae.value = (ae.__value = r().decision ?? "exclude") ?? "", Lr(ae, r().decision ?? "exclude")), X !== (X = O) && (q.value = (q.__value = O) ?? "", Lr(q, O)), te.disabled = a(), M(ue, a() ? "saving…" : "Confirm"), M(ie, `${le ?? ""} → ${r().decision ?? "exclude" ?? ""}`);
        },
        [
          () => String(r().at ?? "end"),
          () => Md(r())
        ]
      ), Q("change", S, (O) => d("column", O.currentTarget.value)), Q("change", R, (O) => d("op", O.currentTarget.value)), Q("change", ae, (O) => d("decision", O.currentTarget.value)), Q("change", q, (O) => d("at", O.currentTarget.value)), Q("click", te, function(...O) {
        t.onconfirm?.apply(this, O);
      }), Q("click", pe, function(...O) {
        t.onclear?.apply(this, O);
      }), k(y, g);
    }, w = (y) => {
      var g = nv(), m = u(g);
      N(() => M(m, `Pick a ${t.screen.tree ? "folder" : "row"} to build a rule${t.screen.table === !1 && !t.screen.tree ? ", or scroll — this is the remainder" : ""}.`)), k(y, g);
    };
    U(_, (y) => {
      t.screen.rule === !1 ? y(p) : r() ? y(h, 1) : y(w, -1);
    });
  }
  k(e, f), $e();
}
at(["change", "input", "click"]);
var sv = /* @__PURE__ */ T('<div class="muted empty svelte-aof9c2">No rules saved.</div>'), lv = /* @__PURE__ */ T('<div><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="pred svelte-aof9c2"> </span> <span class="dec svelte-aof9c2"> </span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span> <span class="spacer svelte-aof9c2"></span> <button title="move up" class="svelte-aof9c2">↑</button> <button title="move down" class="svelte-aof9c2">↓</button> <button title="delete this rule" class="svelte-aof9c2">×</button></div></div>'), ov = /* @__PURE__ */ T('<div class="rule fallthrough svelte-aof9c2"><div class="row svelte-aof9c2"><span class="pos svelte-aof9c2">–</span> <span class="pred svelte-aof9c2">no rule matched</span> <span class="dec svelte-aof9c2">kept</span></div> <div class="row sub muted svelte-aof9c2"><span> </span> <span> </span></div></div>'), iv = /* @__PURE__ */ T('<div class="rules svelte-aof9c2"><div class="head svelte-aof9c2">rule set <span class="muted svelte-aof9c2"> </span></div> <!> <!> <!></div>');
function cv(e, t) {
  Ze(t, !0);
  let r = se(t, "rules", 19, () => []), a = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var l = iv(), i = u(l), c = v(u(i)), o = u(c), d = v(i, 2);
  {
    var f = (w) => {
      var y = sv();
      k(w, y);
    };
    U(d, (w) => {
      r().length === 0 && w(f);
    });
  }
  var _ = v(d, 2);
  Ge(_, 19, r, (w) => w.id, (w, y, g) => {
    var m = lv();
    let S;
    var z = u(m), R = u(z), D = u(R), W = v(R, 2), ne = u(W), ae = v(W, 2), C = u(ae), L = v(z, 2), F = u(L), q = u(F), I = v(F, 2), V = u(I), X = v(I, 4), te = v(X, 2), ue = v(te, 2);
    N(
      (pe, he) => {
        S = Re(m, 1, "rule svelte-aof9c2", null, S, { exclude: n(y).decision === "exclude" }), M(D, n(g)), M(ne, n(y).predicate), M(C, n(y).decision), M(q, `${pe ?? ""} paths`), M(V, he), X.disabled = s() || n(g) === 0, te.disabled = s() || n(g) === r().length - 1, ue.disabled = s();
      },
      [
        () => qe(n(y).paths),
        () => At(n(y).bytes)
      ]
    ), Q("click", X, () => t.onmove(n(y), n(g) - 1)), Q("click", te, () => t.onmove(n(y), n(g) + 1)), Q("click", ue, () => t.ondelete(n(y))), k(w, m);
  });
  var p = v(_, 2);
  {
    var h = (w) => {
      var y = ov(), g = v(u(y), 2), m = u(g), S = u(m), z = v(m, 2), R = u(z);
      N(
        (D, W) => {
          M(S, `${D ?? ""} paths`), M(R, W);
        },
        [
          () => qe(a().paths),
          () => At(a().bytes)
        ]
      ), k(w, y);
    };
    U(p, (w) => {
      a() && w(h);
    });
  }
  N(() => M(o, `${r().length ?? ""} rules · top-down, first match wins`)), k(e, l), $e();
}
at(["click"]);
function bs(e) {
  return e.k ?? e.s;
}
function $r(e) {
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
    const i = r.get(l.key);
    return i === void 0 || dv(l.ids, i.ids) ? l : (a = !0, i);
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
function ul(e, t, r) {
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
  return `stack=${So(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function So(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function pv(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return hv(e) + `
` + r;
}
const dl = 2500, gv = 1, _v = 2, fl = 4, bv = 3e7, mv = 1.2, wv = 110, yv = 2200, kv = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', xv = Math.max(...Object.values(wa).map((e) => e.steps.length)), kn = /* @__PURE__ */ new WeakMap();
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
  const a = [], s = [], l = /* @__PURE__ */ new Map(), i = [], c = [];
  let o = 0, d = r.look ?? "plain", f = ol(d), _ = f.lead, p = null, h = null, w = null, y = !1, g = !1, m = 0, S = 0, z = 0, R = r.onState || (() => {
  }), D = !0, W = 0, ne = !1;
  function ae(A) {
    m <= 0 || (o = Ef(a, o, m, A, (j, G, x) => {
      s.push({ top: _, height: x, from: j, to: G }), _ += x + f.row;
    }), L());
  }
  function C() {
    if (h === null || y || m <= 0 || o >= h) return 0;
    const A = s.length ? o / s.length : Math.max(1, m / pa), j = s.length ? (_ - f.lead) / s.length : pa + f.row, G = Math.round((h - o) / A * j);
    return Math.max(0, Math.min(G, bv - _));
  }
  function L() {
    e.style.height = _ + C() + "px", t.style.top = Math.max(0, _ - 1) + "px";
  }
  function F() {
    return window.scrollY - e.offsetTop;
  }
  function q() {
    const A = i.pop();
    if (A) return A;
    const j = document.createElement("div");
    j.className = "tile", j.tabIndex = -1;
    const G = document.createElement("div");
    G.className = "tile-photo";
    const x = document.createElement("img");
    return x.decoding = "async", x.draggable = !1, x.addEventListener("load", () => j.classList.add("loaded")), x.addEventListener("error", () => j.classList.add("missing")), G.appendChild(x), j.appendChild(G), kn.set(j, { img: x, photo: G, cards: [], tally: null, asked: !1 }), r.extend && r.extend(j), j;
  }
  function I(A, j) {
    const G = kn.get(j);
    G.img.removeAttribute("src");
    for (const x of G.cards) x.firstChild.removeAttribute("src");
    G.asked = !1, j.classList.remove("loaded", "missing", "error", "found"), G.photo.style.backgroundImage = "", j.remove(), l.delete(A), i.push(j);
  }
  function V(A) {
    const j = kn.get(A);
    for (let G = 0; G < xv; G++) {
      const x = document.createElement("div");
      x.className = "print";
      const P = document.createElement("img");
      P.decoding = "async", P.draggable = !1, P.fetchPriority = "low", P.addEventListener("load", () => x.classList.add("in")), x.appendChild(P), A.insertBefore(x, A.firstChild), x.style.setProperty("--deep", String(j.cards.length + 1)), j.cards.push(x);
    }
    j.tally = document.createElement("span"), j.tally.className = "tally-chip", j.tally.innerHTML = kv + "<span></span>", j.photo.appendChild(j.tally);
  }
  function X(A, j, G, x) {
    const P = kn.get(A), Y = d === "plain" ? [] : Mf(j, wa[d].steps.length);
    A.classList.toggle("stacked", Y.length > 0), Y.length && !P.cards.length && V(A);
    const ee = Y.length ? Tf(d, Y.length, G, x) : [];
    P.cards.forEach((B, re) => {
      B.classList.remove("in"), B.hidden = re >= Y.length, !B.hidden && (B.dataset.id = String(Y[re].id), B.dataset.src = "/t/" + Y[re].s + ".webp", B.style.setProperty("--rest", te(ee[re].rest)), B.style.setProperty("--open", te(ee[re].open)));
    }), P.tally && (P.tally.hidden = !Y.length, P.tally.lastChild.textContent = String(j.n));
  }
  const te = ({ y: A, s: j }) => `translateY(${A.toFixed(2)}px) scale(${j.toFixed(4)})`;
  let ue = 0;
  function pe() {
    if (clearTimeout(ue), ue = 0, d === "plain" || !D) return;
    const A = window.innerHeight, j = F() - A / 2, G = ra(s, j, j + A * 2);
    if (G)
      for (let x = s[G[0]].from; x < s[G[1]].to; x++) {
        const P = kn.get(l.get(x));
        if (!(!P || P.asked)) {
          P.asked = !0;
          for (const Y of P.cards) Y.hidden || (Y.firstChild.src = Y.dataset.src);
        }
      }
  }
  let he = 0, ie = 0;
  function O() {
    const A = performance.now(), j = Math.abs(window.scrollY - he) / Math.max(1, A - ie);
    he = W = window.scrollY, ie = A, j < mv ? pe() : (clearTimeout(ue), ue = setTimeout(pe, wv));
  }
  function le(A, j, G, x, P, Y) {
    let ee = l.get(A);
    const B = a[A];
    if (!ee) {
      ee = q(), ee.dataset.index = String(A);
      const re = kn.get(ee).img;
      X(ee, B, x, P), re.fetchPriority = Y ? "high" : "low", re.src = "/t/" + B.s + ".webp", c.push(A), r.fill && r.fill(ee, B), e.appendChild(ee), l.set(A, ee);
    }
    ee.style.width = x + "px", ee.style.height = P + "px", ee.style.transform = "translate(" + j + "px," + G + "px)";
  }
  function $(A, j) {
    j.th && (j.url === void 0 && (j.url = r.thumbHash(j.th)), j.url && (kn.get(A).photo.style.backgroundImage = "url(" + j.url + ")"));
  }
  function oe() {
    z = 0;
    for (const A of c) {
      const j = l.get(A);
      j && !j.classList.contains("loaded") && $(j, a[A]);
    }
    c.length = 0;
  }
  function _e(A, j) {
    for (const G of xo(A, a, m))
      le(G.index, G.x, A.top, G.w, A.height, j);
  }
  function K() {
    if (!D) return;
    const A = window.innerHeight, j = F(), G = ra(s, j - A * gv, j + A * (1 + _v));
    if (!G) return;
    const x = s[G[0]].from, P = s[G[1]].to;
    for (const [Y, ee] of Array.from(l))
      (Y < x || Y >= P) && I(Y, ee);
    for (let Y = G[0]; Y <= G[1]; Y++) {
      const ee = s[Y];
      _e(ee, ee.top < j + A && ee.top + ee.height > j);
    }
    c.length && !z && (z = requestAnimationFrame(oe)), O();
  }
  function de() {
    return m <= 0 || !D ? !1 : _ - (F() + window.innerHeight) < dl;
  }
  let Se = Promise.resolve();
  function we() {
    return g || y || (g = !0, Se = fe()), Se;
  }
  function ce(A) {
    typeof A.stacks == "number" ? (h = A.stacks, w = typeof A.total == "number" ? A.total : null) : typeof A.total == "number" && (h = A.total);
  }
  async function fe() {
    const A = S;
    R({ loading: !0, count: a.length, exhausted: y, total: h, tiles: w });
    try {
      do {
        const j = await r.fetchPage(p);
        if (A !== S) return;
        for (const G of j.photos) a.push(G);
        p = j.next, y = p === null, ce(j), ae(y), K(), R({ loading: !0, count: a.length, exhausted: y, total: h, tiles: w });
      } while (!y && de());
    } catch (j) {
      A === S && R({ error: String(j) });
    } finally {
      A === S && (g = !1, R({ loading: !1, count: a.length, exhausted: y, total: h, tiles: w }));
    }
  }
  let xe = 0;
  function Pe() {
    D && (W = window.scrollY, !xe && (xe = requestAnimationFrame(() => {
      xe = 0, K(), me && gt(), de() && we();
    })));
  }
  function je(A) {
    const j = ra(s, F(), F() + window.innerHeight), G = [];
    if (j)
      for (const Y of s.slice(j[0], j[1] + 1))
        for (let ee = Y.from; ee < Y.to; ee++)
          G.push({ id: a[ee].id, at: ee, offset: Y.top - F() });
    for (const [Y, ee] of Array.from(l)) I(Y, ee);
    s.length = 0, c.length = 0, o = 0, _ = f.lead;
    let x = G[0];
    if (A) {
      A();
      const Y = new Map(a.flatMap((B, re) => (B.m ?? [B]).map((ve) => [ve.id, re]))), ee = G.filter((B) => Y.has(B.id)).map((B) => ({ ...B, at: Y.get(B.id), by: Math.abs(Y.get(B.id) - B.at) }));
      x = ee.reduce((B, re) => re.by < B.by ? re : B, ee[0]);
    }
    ae(y);
    const P = x && s.find((Y) => Y.to > x.at);
    P && window.scrollY > 0 && window.scrollTo(0, P.top + e.offsetTop - x.offset), K(), de() && we();
  }
  async function tt() {
    const A = ++S;
    g = !0, R({ loading: !0 });
    const j = a.length, G = [];
    let x = null;
    try {
      do {
        const P = await r.fetchPage(x);
        if (A !== S) return;
        G.push(...P.photos), x = P.next, ce(P);
      } while (x !== null && G.length < j);
      g = !1, p = x, y = x === null, je(() => {
        a.length = 0;
        for (const P of G) a.push(P);
      });
    } catch (P) {
      A === S && R({ error: String(P) });
    } finally {
      A === S && (g = !1, R({ loading: !1, count: a.length, exhausted: y, total: h, tiles: w }));
    }
  }
  function Ce() {
    if (!D) return;
    const A = e.clientWidth;
    A === m || A <= 0 || (m = A, je());
  }
  let ye = !1, me = null, Be = 0, ze = null, Qe = !1;
  function ct(A, j) {
    const G = e.getBoundingClientRect();
    return { x: A - G.left, y: j - G.top };
  }
  function vt(A) {
    ze || (ze = document.createElement("div"), ze.className = "marquee", e.appendChild(ze)), ze.hidden = !1, ze.style.width = A.right - A.left + "px", ze.style.height = A.bottom - A.top + "px", ze.style.transform = "translate(" + A.left + "px," + A.top + "px)";
  }
  function gt() {
    if (!me) return;
    const { x: A, y: j } = ct(me.cx, me.cy);
    if (!me.live) {
      if (Math.abs(A - me.ax) < fl && Math.abs(j - me.ay) < fl) return;
      me.live = !0, r.sweepStart(me.index === null ? null : a[me.index], me.index);
    }
    const G = {
      left: Math.min(me.ax, A),
      right: Math.max(me.ax, A),
      top: Math.min(me.ay, j),
      bottom: Math.max(me.ay, j)
    };
    vt(G), r.sweepMove(il(s, a, m, G).map((x) => a[x]));
  }
  function _t(A) {
    if (Qe = !1, !ye || A.button !== 0 || A.shiftKey) return;
    const { x: j, y: G } = ct(A.clientX, A.clientY), P = il(s, a, m, { left: j, top: G, right: j, bottom: G });
    me = {
      ax: j,
      ay: G,
      cx: A.clientX,
      cy: A.clientY,
      index: P.length ? P[0] : null,
      live: !1
    }, window.addEventListener("pointermove", st), window.addEventListener("pointerup", et), window.addEventListener("pointercancel", et);
  }
  function st(A) {
    me && (me.cx = A.clientX, me.cy = A.clientY, !Be && (Be = requestAnimationFrame(() => {
      Be = 0, gt();
    })));
  }
  function et(A) {
    if (!me) return;
    window.removeEventListener("pointermove", st), window.removeEventListener("pointerup", et), window.removeEventListener("pointercancel", et), cancelAnimationFrame(Be), Be = 0, me.cx = A.clientX, me.cy = A.clientY, gt();
    const j = me.live;
    me = null, ze && (ze.hidden = !0), j && (Qe = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", _t);
  function nt(A) {
    if (Qe) {
      Qe = !1;
      return;
    }
    const j = A.target.closest(".tile");
    if (!j || !e.contains(j)) return;
    const G = Number(j.dataset.index), x = a[G];
    x && r.activate && r.activate(x, A, j, G);
  }
  e.addEventListener("click", nt);
  function ge(A) {
    const j = A.target.closest(".tile");
    if (!j || !r.menu) return;
    const G = Number(j.dataset.index);
    a[G] && r.menu(a[G], A, j, G);
  }
  e.addEventListener("contextmenu", ge), window.addEventListener("scroll", Pe, { passive: !0 });
  let Ae = 0;
  const Ye = new ResizeObserver(() => {
    clearTimeout(Ae), Ae = setTimeout(Ce, 100);
  });
  Ye.observe(e);
  const Ke = new IntersectionObserver(
    (A) => {
      D && A.some((j) => j.isIntersecting) && we();
    },
    { rootMargin: "0px 0px " + dl + "px 0px" }
  );
  return Ke.observe(t), m = e.clientWidth, we(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      S++, g = !1;
      for (const [A, j] of Array.from(l)) I(A, j);
      a.length = 0, s.length = 0, c.length = 0, o = 0, _ = f.lead, p = null, h = null, w = null, y = !1, e.style.height = "0px", window.scrollTo(0, 0), we();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(A) {
      const j = typeof A == "number" ? A : null;
      j !== h && (h = j, L(), R({ total: h }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [A, j] of l) r.fill(j, a[A]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(A) {
      A !== d && (d = A, f = ol(A), m = e.clientWidth, je());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(A) {
      A !== D && (D = A, clearTimeout(ue), A && (window.scrollTo(0, W), Ce(), K(), ne ? this.refresh() : de() && we()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ne = !D, ne ? Promise.resolve() : (Se = tt(), Se);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(A) {
      return { item: a[A], tile: l.get(A) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(A) {
      const j = (x) => x.id === A || x.m?.some((P) => P.id === A);
      let G = 0;
      for (; ; ) {
        for (; G < a.length; G++) if (j(a[G])) return G;
        if (y) return -1;
        const x = a.length;
        if (await we(), a.length === x) return -1;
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
      for (; A >= o && !y; ) {
        const P = o;
        if (await we(), o === P) break;
      }
      const j = s.find((P) => P.to > A);
      if (!j) return null;
      const G = Math.max(0, (window.innerHeight - j.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + j.top - G)), K();
      const x = l.get(A);
      return x ? { item: a[A], tile: x } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(A) {
      l.get(A)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(A) {
      ye = A;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(A, j) {
      return a.slice(Math.min(A, j), Math.max(A, j) + 1);
    },
    destroy() {
      S++, e.removeEventListener("click", nt), e.removeEventListener("contextmenu", ge), clearTimeout(ue), e.removeEventListener("pointerdown", _t), window.removeEventListener("pointermove", st), window.removeEventListener("pointerup", et), window.removeEventListener("pointercancel", et), window.removeEventListener("scroll", Pe), Ye.disconnect(), Ke.disconnect(), clearTimeout(Ae), cancelAnimationFrame(z), cancelAnimationFrame(Be), ze?.remove();
    }
  };
}
var Tv = /* @__PURE__ */ T('<main><div class="sentinel"></div></main>');
function vl(e, t) {
  Ze(t, !0);
  let r = se(t, "key", 3, ""), a = se(t, "total", 3, null), s = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "active", 3, !0), c = se(t, "excludedDirs", 19, () => []), o = se(t, "selecting", 3, !1), d = se(t, "selectedKeys", 19, () => []), f = se(t, "onActivate", 3, () => {
  }), _ = se(t, "onMenu", 3, null), p = se(t, "onOverride", 3, async () => null), h = se(t, "onExcludeFolder", 3, () => {
  }), w = se(t, "onState", 3, () => {
  }), y = se(t, "onSweepStart", 3, () => {
  }), g = se(t, "onSweepMove", 3, () => {
  }), m = se(t, "onSweepEnd", 3, () => {
  }), S = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), R = null, D = "";
  const W = /* @__PURE__ */ H(() => new Set(d())), ne = { null: "exclude", exclude: "include", include: "clear" };
  function ae(K) {
    const de = K.toLowerCase().startsWith(xr.toLowerCase()) ? K.slice(xr.length + 1) : K;
    return de.length > 64 ? "…" + de.slice(-64) : de;
  }
  function C(K) {
    const de = document.createElement("div");
    de.className = "tile-path", K.appendChild(de);
    const Se = document.createElement("button");
    Se.className = "chip", Se.type = "button", K.appendChild(Se);
    const we = document.createElement("button");
    we.className = "dirchip", we.type = "button", we.textContent = "dir", K.appendChild(we);
  }
  function L(K, de) {
    const Se = K.querySelector(".tile-path");
    Se && (Se.textContent = de.p ? ae(de.p) : "");
    const we = K.querySelector(".dirchip");
    if (we) {
      const fe = mo(de.p ?? ""), xe = fe !== "" && gs(c(), fe);
      we.hidden = fe === "", we.disabled = xe, we.dataset.state = xe ? "exclude" : "none", we.title = xe ? `already excluded: ${fe}` : `exclude everything under ${fe}, subfolders included — one exclude rule at the end of the order`;
    }
    const ce = K.querySelector(".chip");
    ce && (ce.dataset.state = de.o || "none", ce.textContent = de.o === "exclude" ? "drop" : de.o === "include" ? "keep" : "·", ce.title = de.o === "exclude" ? "overridden: excluded — click to keep" : de.o === "include" ? "overridden: kept — click to clear" : "no override; the rules decide this one — click to drop");
  }
  function F(K) {
    const de = document.createElement("span");
    de.className = "tick", K.appendChild(de);
  }
  function q(K, de) {
    K.dataset.selected = n(W).has(bs(de)) ? "on" : "off";
  }
  $t(() => (R = Mv(n(S), n(z), {
    fetchPage: (K) => t.fetchPage(K),
    thumbHash: vo,
    extend: s() ? C : F,
    fill: s() ? L : q,
    look: It(() => l()),
    menu: _() ? (K, de, Se, we) => {
      de.preventDefault(), _()(K, Se, we, de.clientX, de.clientY);
    } : null,
    onState: (K) => w()(K),
    sweepStart: (K, de) => y()(K, de),
    sweepMove: (K) => g()(K),
    sweepEnd: () => m()(),
    activate: async (K, de, Se, we) => {
      if (de.target.closest(".dirchip")) {
        h()(K);
        return;
      }
      if (!de.target.closest(".chip")) {
        f()(K, Se, we, de.shiftKey);
        return;
      }
      const ce = ne[K.o ?? "null"];
      K.o = await p()(K, ce), L(Se, K);
    }
  }), D = r(), R.setSweeping(o()), R.setActive(i()), () => R?.destroy())), wt(() => {
    R?.setSweeping(o());
  }), wt(() => {
    const K = r(), de = a(), Se = i(), we = l();
    R && (R.setActive(Se), Se && (R.setLook(we), K !== D && (D = K, R.reset()), de !== null && R.setTotal(de)));
  });
  function I(K) {
    return R?.walkTo(K);
  }
  function V() {
    return R?.refresh();
  }
  function X(K) {
    return R?.at(K);
  }
  function te(K) {
    R?.focus(K);
  }
  async function ue(K) {
    return await R?.indexOf(K) ?? -1;
  }
  function pe(K) {
    R?.flash(K);
  }
  function he(K, de) {
    return R?.itemsBetween(K, de) ?? [];
  }
  let ie = "";
  wt(() => {
    const K = c().join(`
`);
    !R || K === ie || (ie = K, R.refill());
  });
  let O = null;
  wt(() => {
    const K = d();
    !R || K === O || (O = K, R.refill());
  });
  var le = {
    walkTo: I,
    refresh: V,
    tileAt: X,
    focusTile: te,
    indexOf: ue,
    flash: pe,
    itemsBetween: he
  }, $ = Tv();
  let oe;
  var _e = u($);
  return bn(_e, (K) => b(z, K), () => n(z)), bn($, (K) => b(S, K), () => n(S)), N(() => {
    oe = Re($, 1, "canvas", null, oe, { selecting: o(), framed: l() === "framed" }), Ee($, "hidden", !i());
  }), k(e, $), $e(le);
}
var Av = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Pv = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), Rv = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Select for a bulk exclude. Shift-click to extend from the last box you clicked."> </button></td>'), Cv = /* @__PURE__ */ T('<span class="scope svelte-1v3p82v" title="From the survey-time rollup over the whole inventory. It does not move as you edit — re-costing it live is 1.9-3.2 s.">whole inventory</span>'), jv = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), Ov = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span> </span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Nv = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">paths</th><th class="num svelte-1v3p82v">bytes</th><!></tr></thead><tbody></tbody></table>');
function Lv(e, t) {
  Ze(t, !0);
  let r = se(t, "rows", 19, () => []), a = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), l = se(t, "picked", 3, null), i = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const c = /* @__PURE__ */ H(() => t.screen.rule !== !1);
  function o(y) {
    return t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ H(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : wo(a(), t.screen.toRule(y, s()))
  ]))), f = { exclude: "✕", include: "✓" }, _ = {
    exclude: "a saved rule excludes this item",
    include: "a saved rule keeps this item"
  };
  var p = An(), h = Le(p);
  {
    var w = (y) => {
      var g = Nv(), m = u(g), S = u(m), z = u(S);
      {
        var R = (L) => {
          var F = Av();
          k(L, F);
        };
        U(z, (L) => {
          n(c) && L(R);
        });
      }
      var D = v(z), W = u(D), ne = v(D, 3);
      {
        var ae = (L) => {
          var F = Pv(), q = u(F);
          N(() => M(q, t.screen.heading[1])), k(L, F);
        };
        U(ne, (L) => {
          t.screen.heading[1] && L(ae);
        });
      }
      var C = v(m);
      Ge(C, 23, r, (L) => L.key, (L, F, q) => {
        const I = /* @__PURE__ */ H(() => n(d).get(n(F).key));
        var V = Ov();
        let X;
        var te = u(V);
        {
          var ue = (fe) => {
            const xe = /* @__PURE__ */ H(() => i().has(n(F).key));
            var Pe = Rv(), je = u(Pe);
            let tt;
            var Ce = u(je);
            N(
              (ye) => {
                tt = Re(je, 1, "tick svelte-1v3p82v", null, tt, { on: n(xe) }), Ee(je, "aria-checked", n(xe)), Ee(je, "aria-label", `select ${ye ?? ""}`), M(Ce, n(xe) ? "✓" : "");
              },
              [() => o(n(F))]
            ), Q("click", je, (ye) => {
              ye.stopPropagation(), t.oncheck(n(F), n(q), ye.shiftKey);
            }), k(fe, Pe);
          };
          U(te, (fe) => {
            n(c) && fe(ue);
          });
        }
        var pe = v(te), he = u(pe);
        let ie;
        var O = u(he), le = v(he), $ = v(le);
        {
          var oe = (fe) => {
            var xe = Cv();
            k(fe, xe);
          };
          U($, (fe) => {
            n(F).scope === "whole inventory" && fe(oe);
          });
        }
        var _e = v(pe), K = u(_e), de = v(_e), Se = u(de), we = v(de);
        {
          var ce = (fe) => {
            var xe = jv(), Pe = u(xe);
            N(() => M(Pe, n(F).detail ?? "")), k(fe, xe);
          };
          U(we, (fe) => {
            t.screen.heading[1] && fe(ce);
          });
        }
        N(
          (fe, xe, Pe) => {
            X = Re(V, 1, "svelte-1v3p82v", null, X, {
              picked: l() === n(F).key,
              clickable: t.screen.sheet !== !1
            }), ie = Re(he, 1, "mark svelte-1v3p82v", null, ie, {
              exclude: n(I) === "exclude",
              include: n(I) === "include"
            }), Ee(he, "title", _[n(I)] ?? ""), M(O, f[n(I)] ?? ""), M(le, `${fe ?? ""} `), M(K, xe), M(Se, Pe);
          },
          [
            () => o(n(F)),
            () => qe(n(F).paths),
            () => At(n(F).bytes)
          ]
        ), Q("click", V, () => t.onpick(n(F))), k(L, V);
      }), N(() => M(W, t.screen.heading[0] ?? "")), k(y, g);
    };
    U(h, (y) => {
      r().length && y(w);
    });
  }
  k(e, p), $e();
}
at(["click"]);
var Iv = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"> </button>'), zv = /* @__PURE__ */ T('<span class="twisty leaf svelte-pucy57">·</span>'), Fv = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), Dv = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), qv = /* @__PURE__ */ T('<div class="note err svelte-pucy57">could not load — click the arrow to retry</div>'), Bv = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), Hv = /* @__PURE__ */ T('<div class="note err svelte-pucy57">showing the largest 200 subfolders — there are more</div>'), Kv = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <button class="drop svelte-pucy57">✕</button></div> <!> <!>', 1), Yv = /* @__PURE__ */ T('<div class="tree svelte-pucy57"></div>');
function Uv(e, t) {
  Ze(t, !0);
  let r = se(t, "version", 3, 0), a = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), l = se(t, "busy", 3, !1), i = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Map())), c = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set()));
  async function f(g) {
    b(o, new Set(n(o)).add(g), !0);
    const m = await t.onload(g), S = new Map(n(i)), z = new Set(n(d));
    m ? (S.set(g, m), z.delete(g)) : z.add(g), b(i, S, !0), b(d, z, !0), b(o, new Set([...n(o)].filter((R) => R !== g)), !0);
  }
  function _(g) {
    if (n(c).has(g)) {
      b(c, new Set([...n(c)].filter((m) => m !== g)), !0);
      return;
    }
    b(c, new Set(n(c)).add(g), !0), n(i).has(g) || f(g);
  }
  let p = -1;
  wt(() => {
    const g = r();
    if (g !== p) {
      p = g, n(c).has(t.root) || b(c, new Set(n(c)).add(t.root), !0);
      for (const m of n(c)) f(m);
    }
  });
  const h = /* @__PURE__ */ H(() => {
    const g = [], m = (D, W, ne, ae, C, L) => {
      const F = n(i).get(D), q = n(c).has(D);
      if (g.push({
        key: D,
        name: W,
        depth: ne,
        paths: ae,
        bytes: C,
        deeper: L,
        expanded: q,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(o).has(D),
        failed: n(d).has(D),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: gs(a(), D)
      }), !(!q || !F))
        for (const I of F.children)
          m(I.path, I.name, ne + 1, I.paths, I.bytes, I.deeper);
    }, S = n(i).get(t.root), z = S ? S.children.reduce((D, W) => D + W.paths, 0) + S.here.paths : 0, R = S ? S.children.reduce((D, W) => D + W.bytes, 0) + S.here.bytes : 0;
    return m(t.root, t.root, 0, z, R, !0), g;
  }), w = 8;
  var y = Yv();
  Ge(y, 21, () => n(h), (g) => g.key, (g, m) => {
    var S = Kv(), z = Le(S);
    let R;
    var D = u(z);
    let W;
    var ne = v(D, 2);
    {
      var ae = ($) => {
        var oe = Iv(), _e = u(oe);
        N(() => {
          Ee(oe, "aria-expanded", n(m).expanded), Ee(oe, "aria-label", `${n(m).expanded ? "collapse" : "expand"} ${n(m).name ?? ""}`), Ee(oe, "title", n(m).expanded ? "collapse" : "expand"), M(_e, n(m).loading ? "·" : n(m).expanded ? "▾" : "▸");
        }), Q("click", oe, () => _(n(m).key)), k($, oe);
      }, C = ($) => {
        var oe = zv();
        k($, oe);
      };
      U(ne, ($) => {
        n(m).deeper ? $(ae) : $(C, -1);
      });
    }
    var L = v(ne, 2);
    {
      var F = ($) => {
        var oe = Fv(), _e = u(oe);
        N(() => M(_e, n(m).key)), k($, oe);
      }, q = ($) => {
        var oe = Dv(), _e = u(oe);
        N(() => {
          Ee(oe, "title", `Show every kept file under ${n(m).key ?? ""}`), M(_e, n(m).name);
        }), Q("click", oe, () => t.onpick(n(m))), k($, oe);
      };
      U(L, ($) => {
        n(m).depth === 0 ? $(F) : $(q, -1);
      });
    }
    var I = v(L, 2), V = u(I), X = v(I, 2), te = u(X), ue = v(X, 2), pe = v(z, 2);
    {
      var he = ($) => {
        var oe = qv();
        let _e;
        N((K) => _e = pt(oe, "", _e, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), k($, oe);
      }, ie = ($) => {
        var oe = Bv();
        let _e;
        var K = u(oe);
        N(
          (de, Se, we) => {
            _e = pt(oe, "", _e, de), M(K, `${Se ?? ""} directly here · ${we ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
            }),
            () => qe(n(m).here.paths),
            () => At(n(m).here.bytes)
          ]
        ), k($, oe);
      };
      U(pe, ($) => {
        n(m).expanded && n(m).failed ? $(he) : n(m).expanded && n(m).here && n(m).here.paths > 0 && $(ie, 1);
      });
    }
    var O = v(pe, 2);
    {
      var le = ($) => {
        var oe = Hv();
        let _e;
        N((K) => _e = pt(oe, "", _e, K), [
          () => ({
            "padding-left": `${Math.min(n(m).depth, w) * 11 + 18}px`
          })
        ]), k($, oe);
      };
      U(O, ($) => {
        n(m).truncated && $(le);
      });
    }
    N(
      ($, oe, _e) => {
        R = Re(z, 1, "row svelte-pucy57", null, R, {
          picked: s() === n(m).key,
          gone: n(m).excluded
        }), W = pt(D, "", W, $), M(V, oe), M(te, _e), ue.disabled = l() || n(m).excluded || n(m).depth === 0, Ee(ue, "title", n(m).depth === 0 ? "The library root is not excludable from here." : n(m).excluded ? "already excluded" : `Exclude everything under ${n(m).key}, subfolders included — one exclude rule at the end of the order`);
      },
      [
        () => ({ width: `${Math.min(n(m).depth, w) * 11}px` }),
        () => qe(n(m).paths),
        () => At(n(m).bytes)
      ]
    ), Q("click", ue, () => t.onexclude(n(m))), k(g, S);
  }), k(e, y), $e();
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
  Ze(t, !0);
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
  let c = /* @__PURE__ */ J(Je(tu())), o = /* @__PURE__ */ J(!0), d = /* @__PURE__ */ J(!1), f = /* @__PURE__ */ J(Je(go())), _ = /* @__PURE__ */ J(Je(window.innerWidth));
  const p = (q) => n(f) === "light" ? q.light : q.dark, h = (q) => q in Wn ? Wn : Mn, w = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, y = /* @__PURE__ */ H(() => JSON.stringify(n(c), null, 2));
  $t(() => {
    const q = localStorage.getItem(r);
    if (q)
      try {
        b(c, Ca(JSON.parse(q)), !0);
        return;
      } catch {
      }
    ps();
  });
  function g(q) {
    b(c, Ca({ ...n(c), ...q }), !0), localStorage.setItem(r, JSON.stringify(n(c))), b(d, !1);
  }
  function m(q) {
    b(c, Ca(q), !0), localStorage.setItem(r, JSON.stringify(n(c))), b(d, !1);
  }
  function S(q) {
    g({ [q]: h(q)[q] });
  }
  function z() {
    b(f, _o(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(n(y)), b(d, !0);
  }
  var D = $v();
  let W;
  var ne = u(D), ae = v(u(ne), 4), C = u(ae), L = v(ne, 2);
  {
    var F = (q) => {
      var I = Zv();
      {
        const je = (Ce, ye = fn, me = fn, Be = fn) => {
          var ze = Wv();
          let Qe;
          N(() => {
            Qe = Re(ze, 1, "undo svelte-1hh0fwb", null, Qe, { idle: !me() }), Ee(ze, "aria-label", `Reset ${ye() ?? ""}`);
          }), Q("click", ze, function(...ct) {
            Be()?.apply(this, ct);
          }), k(Ce, ze);
        };
        var V = v(u(I), 2);
        Ge(V, 17, () => a, Sn, (Ce, ye) => {
          var me = Vv(), Be = u(me), ze = u(Be), Qe = v(Be, 2), ct = u(Qe), vt = v(Qe, 2);
          Ge(vt, 17, () => n(ye).rows, Sn, (gt, _t) => {
            var st = /* @__PURE__ */ H(() => gr(n(_t), 5));
            let et = () => n(st)[0], nt = () => n(st)[1], ge = () => n(st)[2], Ae = () => n(st)[3], Ye = () => n(st)[4];
            const Ke = /* @__PURE__ */ H(() => n(c)[et()] !== h(et())[et()]), A = /* @__PURE__ */ H(() => typeof Ae() == "function" ? Ae()(n(_)) : Ae());
            var j = Gv();
            let G;
            var x = u(j), P = u(x), Y = v(x, 2), ee = v(Y, 2), B = v(ee, 2);
            je(B, nt, () => n(Ke), () => () => S(et())), N(() => {
              G = Re(j, 1, "row svelte-1hh0fwb", null, G, { moved: n(Ke) }), M(P, nt()), Ee(Y, "min", ge()), Ee(Y, "max", n(A)), Ee(Y, "step", Ye()), Ee(Y, "aria-label", nt()), dr(Y, n(c)[et()]), Ee(ee, "min", ge()), Ee(ee, "max", n(A)), Ee(ee, "step", Ye()), Ee(ee, "aria-label", `${nt() ?? ""} value`), dr(ee, n(c)[et()]);
            }), Q("input", Y, (re) => g({ [et()]: Number(re.currentTarget.value) })), Q("input", ee, (re) => g({ [et()]: Number(re.currentTarget.value) })), k(gt, j);
          }), N(() => {
            M(ze, n(ye).title), M(ct, n(ye).note);
          }), k(Ce, me);
        });
        var X = v(V, 2), te = u(X), ue = v(X, 2), pe = u(ue), he = v(ue, 2);
        Ge(he, 17, () => eu, Sn, (Ce, ye) => {
          const me = /* @__PURE__ */ H(() => p(n(ye))), Be = /* @__PURE__ */ H(() => n(c)[n(me)]), ze = /* @__PURE__ */ H(() => n(ye).base[n(me)]);
          var Qe = Jv(), ct = u(Qe), vt = u(ct), gt = v(vt), _t = u(gt), st = v(ct, 2), et = u(st), nt = v(st, 2);
          Ge(nt, 17, () => l, Sn, (Ke, A) => {
            var j = /* @__PURE__ */ H(() => gr(n(A), 3));
            let G = () => n(j)[0], x = () => n(j)[1], P = () => n(j)[2];
            const Y = /* @__PURE__ */ H(() => n(Be)[G()] !== n(ze)[G()]);
            var ee = Xv();
            let B;
            var re = u(ee), ve = u(re), be = v(re, 2), Me = v(be, 2), Oe = v(Me, 2);
            je(Oe, x, () => n(Y), () => () => g({
              [n(me)]: { ...n(Be), [G()]: n(ze)[G()] }
            })), N(() => {
              B = Re(ee, 1, "row svelte-1hh0fwb", null, B, { moved: n(Y) }), M(ve, x()), Ee(be, "max", P()), Ee(be, "step", P() === 1 ? 0.01 : 1), Ee(be, "aria-label", `${n(f) ?? ""} ${s[n(ye).dark].title ?? ""} ${x() ?? ""}`), dr(be, n(Be)[G()]), Ee(Me, "max", P()), Ee(Me, "step", P() === 1 ? 0.01 : 1), Ee(Me, "aria-label", `${n(f) ?? ""} ${s[n(ye).dark].title ?? ""} ${x() ?? ""} value`), dr(Me, n(Be)[G()]);
            }), Q("input", be, (Fe) => g({
              [n(me)]: {
                ...n(Be),
                [G()]: Number(Fe.currentTarget.value)
              }
            })), Q("input", Me, (Fe) => g({
              [n(me)]: {
                ...n(Be),
                [G()]: Number(Fe.currentTarget.value)
              }
            })), k(Ke, ee);
          });
          var ge = v(nt, 2);
          let Ae;
          var Ye = u(ge);
          N(
            (Ke, A) => {
              M(vt, `${s[n(ye).dark].title ?? ""} `), M(_t, n(f)), M(et, s[n(ye).dark].note), Ae = pt(ge, "", Ae, Ke), M(Ye, A);
            },
            [
              () => ({ background: w(n(Be)) }),
              () => w(n(Be))
            ]
          ), k(Ce, Qe);
        });
        var ie = v(he, 2), O = v(u(ie), 4);
        let tt;
        var le = u(O), $ = u(le), oe = v(le, 2);
        je(oe, () => "Blur at the edge", () => n(c).blurEdge !== Wn.blurEdge, () => () => S("blurEdge"));
        var _e = v(ie, 2), K = v(u(_e), 4);
        Ge(K, 21, () => i, Sn, (Ce, ye) => {
          var me = /* @__PURE__ */ H(() => gr(n(ye), 2));
          let Be = () => n(me)[0], ze = () => n(me)[1];
          var Qe = Qv(), ct = u(Qe), vt = u(ct), gt = v(ct);
          N(() => {
            M(vt, Be()), M(gt, ` — ${ze() ?? ""}`);
          }), k(Ce, Qe);
        });
        var de = v(_e, 2), Se = v(u(de), 4), we = u(Se), ce = v(we, 2), fe = v(ce, 2), xe = u(fe), Pe = v(Se, 2);
        N(() => {
          M(te, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), M(pe, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), tt = Re(O, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: n(c).blurEdge !== Wn.blurEdge }), zc($, n(c).blurEdge), M(xe, n(d) ? "Copied" : "Copy"), dr(Pe, n(y));
        }), Q("click", ue, z), Q("change", $, (Ce) => g({ blurEdge: Ce.currentTarget.checked })), Q("click", we, () => m(Mn)), Q("click", ce, () => m(Wn)), Q("click", fe, R);
      }
      k(q, I);
    };
    U(L, (q) => {
      n(o) && q(F);
    });
  }
  N(() => {
    W = Re(D, 1, "tuner svelte-1hh0fwb", null, W, { folded: !n(o) }), Ee(ae, "title", n(o) ? "Fold away" : "Open"), M(C, n(o) ? "–" : "+");
  }), ro("innerWidth", (q) => b(_, q, !0)), Q("click", ae, () => b(o, !n(o))), k(e, D), $e();
}
at(["click", "input", "change"]);
function za(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var th = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), nh = /* @__PURE__ */ T('<button>← all roots</button> <span class="muted svelte-1n46o8q"> </span>', 1), rh = /* @__PURE__ */ T('<button title="Costs 1.9-3.2 s: the top 50 segments span 1,953,553 of the 2,894,845 rows in the segment index."> </button>'), ah = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">loading…</div>'), sh = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div> <!> <!>', 1), lh = /* @__PURE__ */ T('<aside class="side"><div class="modes svelte-1n46o8q"><button>← grid</button></div> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!></aside>'), oh = /* @__PURE__ */ T('<p class="blurb"> </p>'), ih = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <button> </button> <button>Clear</button> <span class="muted svelte-1n46o8q"><!></span></div>'), ch = /* @__PURE__ */ T('<div class="sheetbar muted svelte-1n46o8q"> <span class="hint svelte-1n46o8q">click a tile to reveal it · click the corner chip to override</span></div>'), uh = /* @__PURE__ */ T('<p class="muted svelte-1n46o8q">No contact sheet here — you cannot look at a .d.ts. This screen is the table.</p>'), dh = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!> <!>', 1), fh = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), vh = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), hh = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), ph = /* @__PURE__ */ T("<div> </div>"), gh = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <!>', 1);
function _h(e, t) {
  Ze(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ J("grid"), s = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), i = /* @__PURE__ */ J(Je([])), c = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(Je(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ J(null), _ = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), h = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(!1), m = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(Je({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  })), z = /* @__PURE__ */ J(null), R = /* @__PURE__ */ J(0), D = /* @__PURE__ */ J(null), W = /* @__PURE__ */ J(Je({})), ne = /* @__PURE__ */ J("newest"), ae = /* @__PURE__ */ J(Je(Vd())), C = /* @__PURE__ */ J(null), L = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(Je({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null
  }));
  const V = /* @__PURE__ */ H(() => n(F) ? n(q) : n(L)), X = /* @__PURE__ */ H(() => n(F) ? n(I) : n(S));
  let te = /* @__PURE__ */ J(null), ue = /* @__PURE__ */ J(!1), pe = /* @__PURE__ */ J(Je([])), he = /* @__PURE__ */ J(null), ie = null;
  const O = /* @__PURE__ */ H(() => nl[n(s)]), le = /* @__PURE__ */ H(() => n(O).table !== !1), $ = /* @__PURE__ */ H(() => n(le) || n(O).tree === !0), oe = /* @__PURE__ */ H(() => n(O).sheet !== !1 && (n(o) !== null || !n($))), _e = /* @__PURE__ */ H(() => ({
    sort: n(ne),
    ...sl(n(ae)),
    ...Object.fromEntries(Object.entries(n(W)).filter(([, E]) => E.length > 0))
  })), K = /* @__PURE__ */ H(() => n(W).kind?.length ? { kind: n(W).kind } : {}), de = /* @__PURE__ */ H(() => ({
    sort: "oldest",
    day: n(F)?.day,
    ...sl(n(ae)),
    ...n(K)
  })), Se = /* @__PURE__ */ H(() => n(ae).on ? n(ae).look : "plain"), we = /* @__PURE__ */ H(() => n(pe).map((E) => E.key)), ce = /* @__PURE__ */ H(() => vv(n(pe))), fe = /* @__PURE__ */ H(() => So(n(ae)));
  wt(() => {
    n(fe), It(() => {
      b(pe, [], !0);
    });
  }), wt(() => {
    n(_e), It(() => {
      b(he, null);
    });
  });
  const xe = /* @__PURE__ */ H(() => n(a) === "grid" ? `grid:${JSON.stringify(n(_e))}` : `triage:${n(s)}:${JSON.stringify(n(o))}`), Pe = /* @__PURE__ */ H(() => n(O).rule === !1 || n(d).size === 0 ? [] : n(i).filter((E) => n(d).has(E.key)).map((E) => n(O).toRule(E, n(l))).filter((E) => E && wo(n(_)?.rules ?? [], E) !== "exclude")), je = /* @__PURE__ */ H(() => (n(_)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), tt = Kc();
  function Ce(E) {
    b(z, String(E), !0);
  }
  async function ye(E) {
    try {
      return b(z, null), await E();
    } catch (Z) {
      return Ce(Z), null;
    }
  }
  const me = Yc(
    () => {
      b(y, !0), ye(async () => {
        const E = n(o)?.at === "end" || n(o)?.at === void 0 ? void 0 : 0, { stale: Z, value: ke } = await tt(() => it.counts(n(o), E));
        Z || b(_, ke, !0);
      }).finally(() => {
        b(y, !1);
      });
    },
    220
  );
  async function Be() {
    b(p, "loading");
    const E = await ye(() => it.files());
    b(p, E, !0), b(w, !1), b(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ze(E = !1) {
    if (n(a) !== "triage" || !n(le)) {
      b(i, [], !0);
      return;
    }
    b(m, !0);
    const Z = n(O).name === "source_folder" && n(l) ? { root: n(l) } : {};
    E && (Z.live = "1");
    const ke = await ye(() => it.screen(n(O).name, Z));
    b(i, ke?.rows ?? [], !0), b(m, !1);
  }
  let Qe = !1;
  wt(() => {
    n(s), n(a), It(() => {
      b(c, null), b(o, null), b(l, null), _t(), n(a) === "triage" && (ze(), me.now(), Qe || (Qe = !0, Be()));
    });
  }), wt(() => {
    n(l), It(() => {
      n(a) === "triage" && (_t(), ze());
    });
  }), $t(() => {
    ye(async () => {
      b(D, await it.facets(), !0);
    });
  }), wt(() => {
    if (!n(D)) return;
    const E = n(D).stacking?.levels ?? [];
    It(() => {
      const Z = Xd(n(ae), E);
      Z !== n(ae) && b(ae, al(Z), !0);
    });
  });
  function ct(E, Z) {
    b(W, { ...n(W), [E]: Z }, !0);
  }
  function vt(E) {
    if (n(O).sheet !== !1) {
      if (n(O).drill && !n(l)) {
        b(c, E.key, !0), b(
          o,
          {
            ...n(O).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(l, E.key, !0);
        return;
      }
      b(c, E.key, !0), b(
        o,
        {
          ...n(O).toRule(E, n(l)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), me();
    }
  }
  function gt(E, Z, ke) {
    const rt = new Set(n(d)), lt = !rt.has(E.key), Nt = ke && n(f) !== null ? n(i).findIndex((bt) => bt.key === n(f)) : -1, [ht, St] = Nt < 0 ? [Z, Z] : Nt < Z ? [Nt, Z] : [Z, Nt];
    for (let bt = ht; bt <= St; bt++)
      lt ? rt.add(n(i)[bt].key) : rt.delete(n(i)[bt].key);
    b(d, rt, !0), b(f, E.key, !0);
  }
  function _t() {
    b(d, /* @__PURE__ */ new Set(), !0), b(f, null);
  }
  function st(E) {
    b(o, E, !0), b(
      c,
      null
      // it no longer corresponds to a row
    ), me();
  }
  function et(E = !1) {
    b(o, null), b(c, null), E && b(l, null), me.now();
  }
  async function nt() {
    b(
      w,
      !0
      // the distinct-content number now says so on its face
    ), $i(R), await ze(), me.now();
  }
  async function ge() {
    if (!n(o)) return;
    b(g, !0);
    const E = n(o).at === "end" ? void 0 : 0, Z = await ye(() => it.addRule(
      {
        column: n(o).column,
        op: n(o).op,
        value: n(o).value,
        decision: n(o).decision ?? "exclude",
        note: `screen ${n(O).id} ${n(O).title}`
      },
      E
    ));
    b(g, !1), Z && (b(o, null), b(c, null), await nt());
  }
  async function Ae() {
    const E = n(Pe);
    if (!E.length) {
      _t();
      return;
    }
    b(g, !0);
    for (const Z of E)
      if (!await ye(() => it.addRule({
        column: Z.column,
        op: Z.op,
        value: Z.value,
        decision: "exclude",
        note: `screen ${n(O).id} ${n(O).title}`
      }))) break;
    b(g, !1), _t(), b(o, null), b(c, null), await nt();
  }
  async function Ye(E) {
    if (!E || gs(n(je), E)) return;
    b(g, !0);
    const Z = await ye(() => it.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(O).id} ${n(O).title}`
    }));
    b(g, !1), Z && await nt();
  }
  const Ke = (E) => Ye(mo(E.p ?? "")), A = (E) => Ye(E.key);
  async function j(E) {
    b(g, !0), await ye(() => it.deleteRule(E.id)), b(g, !1), await nt();
  }
  async function G(E, Z) {
    b(g, !0), await ye(() => it.moveRule(E.id, Z)), b(g, !1), await nt();
  }
  async function x() {
    await ye(async () => {
      b(D, await it.facets(), !0);
    });
  }
  async function P(E, Z) {
    const ke = await ye(() => it.override(E.s, Z));
    return ke ? (b(w, !0), me(), ke.decision) : E.o ?? null;
  }
  async function Y(E) {
    if (n(a) !== "grid") return it.page(n(o), E);
    const Z = n(xe), ke = await it.photos({ limit: 500, ...n(_e), ...E || {} });
    return n(pe).length && Z === n(xe) && b(pe, uv(n(pe), ke.photos.map($r)), !0), ke;
  }
  const ee = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function B(E, Z, ke, rt = !1) {
    if (n(a) === "grid") {
      if (n(ue) && !n(F)) {
        if (rt && n(he) !== null) {
          const lt = n(L)?.itemsBetween(n(he), ke) ?? [];
          b(pe, ul(n(pe), lt.map($r), !ve(E)), !0);
        } else
          b(pe, fv(n(pe), $r(E)), !0);
        b(he, ke, !0);
        return;
      }
      re(E, Z, ke);
      return;
    }
    ye(() => it.revealOrigin(E.id));
  }
  function re(E, Z, ke) {
    b(
      C,
      {
        name: E.k ?? null,
        frames: ee(E),
        cover: E.id,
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
  const ve = (E) => n(pe).some((Z) => Z.key === bs(E));
  function be(E, Z) {
    ie = {
      from: n(pe),
      adding: E === null || !ve(E)
    }, Z !== null && b(he, Z, !0);
  }
  function Me(E) {
    b(pe, ul(ie.from, E.map($r), ie.adding), !0);
  }
  function Oe() {
    ie = null;
  }
  function Fe() {
    b(pe, [], !0), b(he, null);
  }
  const Ue = /* @__PURE__ */ H(() => n(C) !== null && za(n(C).at, -1, n(X).count, n(X).exhausted) !== null), Te = /* @__PURE__ */ H(() => n(C) !== null && za(n(C).at, 1, n(X).count, n(X).exhausted) !== null), Ne = 120;
  let We = !1, ft = 0;
  async function Pt(E, Z = !1) {
    const ke = performance.now();
    if (!n(C) || We || Z && ke - ft < Ne) return;
    const rt = za(n(C).at, E, n(X).count, n(X).exhausted);
    if (rt !== null) {
      ft = ke, We = !0;
      try {
        const lt = await n(V)?.walkTo(rt);
        if (!lt || !n(C)) return;
        re(lt.item, lt.tile, rt);
      } finally {
        We = !1;
      }
    }
  }
  async function xt() {
    const E = n(C)?.at ?? null;
    b(C, null), await ua(), E !== null && n(V)?.focusTile(E);
  }
  function Ve(E) {
    ye(() => it.revealPhoto(E.id));
  }
  let Xe = /* @__PURE__ */ J(!1);
  async function Ot(E) {
    if (n(Xe)) return !1;
    b(Xe, !0);
    try {
      return await ye(async () => (await it.fixStack(E), !0)) ? (n(
        F
        // hidden, so it waits until it is shown
      ) && n(L)?.refresh(), await n(V)?.refresh(), !0) : !1;
    } finally {
      b(Xe, !1);
    }
  }
  async function cn(E, Z) {
    const { frames: ke, cover: rt, taken: lt } = n(C), Nt = E === "cover" ? wf(ke, Z) : E === "remove" ? yf(Z) : kf(ke, lt);
    if (!await Ot(Nt) || !n(C)) return;
    const ht = E === "remove" ? ke.filter((Et) => Et.id !== Z.id) : ke, St = E === "cover" ? Z : ht.find((Et) => Et.id === rt) ?? ht[0], bt = await n(V)?.indexOf(St.id) ?? -1;
    if (!n(C)) return;
    if (bt < 0) {
      b(C, null);
      return;
    }
    const { item: rr, tile: ar } = n(V).tileAt(bt);
    re(rr, ar, bt), n(C).still = !0, n(C).taken = E === "remove" ? [...lt, Z.s] : E === "reset" ? [] : lt;
  }
  async function Mr() {
    const [E] = n(pe)[0].ids;
    if (!await Ot(mf(n(pe)))) return;
    Fe();
    const Z = await n(L)?.indexOf(E) ?? -1;
    Z >= 0 && n(L).flash(Z);
  }
  function un(E, Z, ke, rt, lt) {
    b(te, { item: E, tile: Z, at: ke, x: rt, y: lt }, !0);
  }
  function Hn({ item: E, tile: Z, at: ke }) {
    return [
      { label: "Open", run: () => re(E, Z, ke) },
      ...n(F) ? [] : [{ label: "Same day", run: () => ms(E.id, ke) }],
      { label: "Show in folder", run: () => Ve(E) }
    ];
  }
  const en = (E) => it.day({ photo: E, ...n(K) }).catch(() => null), Yt = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Tr(E) {
    const Z = await ye(() => it.day({ ...E, ...n(K) }));
    return Z && !Z.day && Ce("That photo has no date, so it is not in any day."), Z?.day ? Z : null;
  }
  let Vr = null;
  async function ms(E, Z) {
    const ke = await Tr({ photo: E });
    !ke || n(F) || (b(C, null), Vr = Z, history.pushState({ photo: E, entered: !0 }, "", Yt(ke.day)), b(F, { ...ke, photo: E }, !0));
  }
  async function Eo(E) {
    const Z = await Tr({ day: E });
    !Z || !n(F) || (history.replaceState({ ...history.state, photo: null }, "", Yt(Z.day)), b(F, { ...Z, photo: null }, !0));
  }
  function Mo() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yt(null)), ws();
  }
  async function ws() {
    b(C, null), b(te, null), n(F) && (b(F, null), await ua(), Vr !== null && n(L)?.flash(Vr), Vr = null);
  }
  async function ys() {
    const E = new URLSearchParams(location.search).get("day"), Z = E ? await Tr({ day: E }) : null;
    if (!Z) {
      ws();
      return;
    }
    b(C, null), b(te, null), b(F, { ...Z, photo: history.state?.photo ?? null }, !0);
  }
  $t(ys), wt(() => {
    const E = n(F)?.photo, Z = n(q);
    !E || !Z || It(async () => {
      const ke = await Z.indexOf(E);
      ke < 0 || n(F)?.photo !== E || (await Z.walkTo(ke), Z.flash(ke));
    });
  });
  const To = (E) => it.photos({ limit: 500, ...n(de), ...E || {} });
  function Ao() {
    ye(() => navigator.clipboard.writeText(pv(
      {
        stacking: n(ae),
        sort: n(ne),
        filters: n(W)
      },
      n(pe)
    )));
  }
  var ks = gh();
  Ct("popstate", zt, ys);
  var xs = Le(ks);
  {
    var Po = (E) => {
      {
        let Z = /* @__PURE__ */ H(() => n(ae).on && n(pe).length > 1 ? Mr : null);
        bf(E, {
          get facets() {
            return n(D);
          },
          get filters() {
            return n(W);
          },
          get sort() {
            return n(ne);
          },
          get stacking() {
            return n(ae);
          },
          get total() {
            return n(X).total;
          },
          get tiles() {
            return n(X).tiles;
          },
          get loading() {
            return n(X).loading;
          },
          get day() {
            return n(F);
          },
          onday: Eo,
          onleaveday: Mo,
          get selecting() {
            return n(ue);
          },
          get selectedTally() {
            return n(ce);
          },
          onfilter: ct,
          onsort: (ke) => b(ne, ke, !0),
          onstack: (ke) => b(ae, al(ke), !0),
          onclear: () => b(W, {}, !0),
          onselecting: (ke) => b(ue, ke, !0),
          onshare: Ao,
          get onstackthese() {
            return n(Z);
          },
          get fixing() {
            return n(Xe);
          },
          ondeselect: Fe,
          ontriage: () => b(a, "triage")
        });
      }
    };
    U(xs, (E) => {
      n(a) === "grid" && E(Po);
    });
  }
  var Ss = v(xs, 2);
  {
    var Ro = (E) => {
      eh(E, {});
    };
    U(Ss, (E) => {
      r && E(Ro);
    });
  }
  var ya = v(Ss, 2);
  let Es;
  var Ms = u(ya);
  {
    var Co = (E) => {
      var Z = lh(), ke = u(Z), rt = u(ke), lt = v(ke, 2);
      Ge(lt, 21, () => nl, Sn, (Et, tn, On) => {
        var Nn = th();
        let sr;
        var lr = u(Nn), ot = u(lr), Dt = v(lr, 1, !0);
        N(() => {
          sr = Re(Nn, 1, "nav svelte-1n46o8q", null, sr, { on: On === n(s) }), M(ot, n(tn).id), M(Dt, n(tn).title);
        }), Q("click", Nn, () => b(s, On, !0)), k(Et, Nn);
      });
      var Nt = v(lt, 2);
      {
        var ht = (Et) => {
          var tn = sh(), On = Le(tn), Nn = u(On);
          {
            var sr = (Rt) => {
              var Lt = nh(), or = Le(Lt), Ar = /* @__PURE__ */ H(() => et.bind(null, !0)), ka = v(or, 2), xa = u(ka);
              N(() => M(xa, `inside ${n(l) ?? ""}`)), Q("click", or, function(...Sa) {
                n(Ar)?.apply(this, Sa);
              }), k(Rt, Lt);
            }, lr = (Rt) => {
              var Lt = rh(), or = u(Lt);
              N(() => M(or, n(O).relive)), Q("click", Lt, () => ze(!0)), k(Rt, Lt);
            };
            U(Nn, (Rt) => {
              n(O).drill && n(l) ? Rt(sr) : n(O).relive && Rt(lr, 1);
            });
          }
          var ot = v(On, 2);
          {
            var Dt = (Rt) => {
              var Lt = ah();
              k(Rt, Lt);
            };
            U(ot, (Rt) => {
              n(m) && Rt(Dt);
            });
          }
          var Ln = v(ot, 2);
          {
            let Rt = /* @__PURE__ */ H(() => n(_)?.rules ?? []);
            Lv(Ln, {
              get rows() {
                return n(i);
              },
              get screen() {
                return n(O);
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
              onpick: vt,
              oncheck: gt
            });
          }
          k(Et, tn);
        };
        U(Nt, (Et) => {
          n(le) && Et(ht);
        });
      }
      var St = v(Nt, 2);
      {
        var bt = (Et) => {
          Uv(Et, {
            get root() {
              return xr;
            },
            get version() {
              return n(R);
            },
            get excludedDirs() {
              return n(je);
            },
            get picked() {
              return n(c);
            },
            get busy() {
              return n(g);
            },
            onload: (tn) => ye(() => it.tree(tn)),
            onpick: vt,
            onexclude: A
          });
        };
        U(St, (Et) => {
          n(O).tree && Et(bt);
        });
      }
      var rr = v(St, 2);
      {
        let Et = /* @__PURE__ */ H(() => n(_)?.rules ?? []), tn = /* @__PURE__ */ H(() => n(_)?.unmatched ?? null);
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
          ondelete: j,
          onmove: G
        });
      }
      var ar = v(rr, 2);
      Zf(ar, { oncomplete: x }), Q("click", rt, () => b(a, "grid")), k(E, Z);
    };
    U(Ms, (E) => {
      n(a) === "triage" && E(Co);
    });
  }
  var jo = v(Ms, 2), Ts = u(jo);
  {
    var Oo = (E) => {
      var Z = dh(), ke = Le(Z), rt = u(ke), lt = v(ke, 2), Nt = u(lt), ht = v(lt, 2);
      {
        var St = (ot) => {
          var Dt = oh(), Ln = u(Dt);
          N(() => M(Ln, n(O).note)), k(ot, Dt);
        };
        U(ht, (ot) => {
          n(O).note && ot(St);
        });
      }
      var bt = v(ht, 2);
      {
        var rr = (ot) => {
          Hf(ot, {
            get screen() {
              return n(O);
            }
          });
        };
        U(bt, (ot) => {
          n(O).name === "dimensions" && ot(rr);
        });
      }
      var ar = v(bt, 2);
      Ld(ar, {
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
          return n(o);
        },
        get busy() {
          return n(y);
        },
        onfiles: Be
      });
      var Et = v(ar, 2);
      {
        var tn = (ot) => {
          var Dt = ih(), Ln = u(Dt), Rt = u(Ln), Lt = v(Ln, 2), or = u(Lt), Ar = v(Lt, 2), ka = v(Ar, 2), xa = u(ka);
          {
            var Sa = (In) => {
              var ir = Tn("already excluded — nothing left to write");
              k(In, ir);
            }, Ho = (In) => {
              var ir = Tn();
              N((Ko) => M(ir, `one exclude rule each, at the end of the order${Ko ?? ""}`), [
                () => n(Pe).length < n(d).size ? ` · ${qe(n(d).size - n(Pe).length)} already excluded, skipped` : ""
              ]), k(In, ir);
            };
            U(xa, (In) => {
              n(Pe).length ? In(Ho, -1) : In(Sa);
            });
          }
          N(
            (In, ir) => {
              M(Rt, `${In ?? ""} ticked`), Lt.disabled = n(g) || !n(Pe).length, M(or, ir), Ar.disabled = n(g);
            },
            [
              () => qe(n(d).size),
              () => n(g) ? "saving…" : `Exclude ${qe(n(Pe).length)}`
            ]
          ), Q("click", Lt, Ae), Q("click", Ar, _t), k(ot, Dt);
        };
        U(Et, (ot) => {
          n(d).size && ot(tn);
        });
      }
      var On = v(Et, 2);
      av(On, {
        get candidate() {
          return n(o);
        },
        get screen() {
          return n(O);
        },
        get saving() {
          return n(g);
        },
        onedit: st,
        onconfirm: ge,
        onclear: et
      });
      var Nn = v(On, 2);
      {
        var sr = (ot) => {
          var Dt = ch(), Ln = u(Dt);
          N((Rt, Lt) => M(Ln, `${Rt ?? ""}${Lt ?? ""} loaded${n(S).exhausted ? " · all of them" : ""}${n(S).loading ? " · loading…" : ""} `), [
            () => qe(n(S).count),
            () => n(S).total ? " of " + qe(n(S).total) : ""
          ]), k(ot, Dt);
        }, lr = (ot) => {
          var Dt = uh();
          k(ot, Dt);
        };
        U(Nn, (ot) => {
          n(oe) ? ot(sr) : n(O).sheet === !1 && ot(lr, 1);
        });
      }
      N(() => {
        M(rt, `${n(O).id ?? ""} · ${n(O).title ?? ""}`), M(Nt, n(O).blurb);
      }), k(E, Z);
    };
    U(Ts, (E) => {
      n(a) === "triage" && E(Oo);
    });
  }
  var As = v(Ts, 2);
  {
    var No = (E) => {
      {
        let Z = /* @__PURE__ */ H(() => n(a) === "grid" ? null : n(_)?.page_paths ?? null), ke = /* @__PURE__ */ H(() => n(a) === "triage"), rt = /* @__PURE__ */ H(() => n(a) === "grid" && n(ue)), lt = /* @__PURE__ */ H(() => n(a) === "grid" ? n(Se) : "plain"), Nt = /* @__PURE__ */ H(() => !n(F)), ht = /* @__PURE__ */ H(() => n(a) === "grid" ? un : null);
        bn(
          vl(E, {
            get key() {
              return n(xe);
            },
            fetchPage: Y,
            get total() {
              return n(Z);
            },
            get triage() {
              return n(ke);
            },
            get excludedDirs() {
              return n(je);
            },
            get selecting() {
              return n(rt);
            },
            get selectedKeys() {
              return n(we);
            },
            get look() {
              return n(lt);
            },
            get active() {
              return n(Nt);
            },
            get onMenu() {
              return n(ht);
            },
            onActivate: B,
            onOverride: P,
            onExcludeFolder: Ke,
            onSweepStart: be,
            onSweepMove: Me,
            onSweepEnd: Oe,
            onState: (St) => b(S, { ...n(S), ...St }, !0)
          }),
          (St) => b(L, St, !0),
          () => n(L)
        );
      }
    };
    U(As, (E) => {
      (n(oe) || n(a) === "grid") && E(No);
    });
  }
  var Ps = v(As, 2);
  {
    var Lo = (E) => {
      var Z = hh(), ke = u(Z);
      {
        var rt = (ht) => {
          var St = fh(), bt = v(Le(St), 2);
          Q("click", bt, () => b(W, {}, !0)), k(ht, St);
        }, lt = /* @__PURE__ */ H(() => Object.values(n(W)).some((ht) => ht.length) && !n(F)), Nt = (ht) => {
          var St = vh(), bt = v(Le(St), 2);
          Q("click", bt, () => location.assign("/add")), k(ht, St);
        };
        U(ke, (ht) => {
          n(lt) ? ht(rt) : ht(Nt, -1);
        });
      }
      k(E, Z);
    };
    U(Ps, (E) => {
      n(a) === "grid" && n(X).total === 0 && !n(X).loading && E(Lo);
    });
  }
  var Io = v(Ps, 2);
  {
    var zo = (E) => {
      {
        let Z = /* @__PURE__ */ H(() => JSON.stringify(n(de)));
        bn(
          vl(E, {
            get key() {
              return n(Z);
            },
            fetchPage: To,
            get look() {
              return n(Se);
            },
            onMenu: un,
            onActivate: B,
            onState: (ke) => b(I, { ...n(I), ...ke }, !0)
          }),
          (ke) => b(q, ke, !0),
          () => n(q)
        );
      }
    };
    U(Io, (E) => {
      n(F) && E(zo);
    });
  }
  var Rs = v(ya, 2);
  {
    var Fo = (E) => {
      {
        let Z = /* @__PURE__ */ H(() => n(F) ? null : (ke) => ms(ke, n(C).at));
        If(E, {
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
            return n(Xe);
          },
          onfix: cn,
          caption: en,
          get onsameday() {
            return n(Z);
          },
          get back() {
            return n(Ue);
          },
          get forward() {
            return n(Te);
          },
          onstep: Pt,
          onreveal: Ve,
          onclose: xt
        });
      }
    };
    U(Rs, (E) => {
      n(C) && E(Fo);
    });
  }
  var Cs = v(Rs, 2);
  {
    var Do = (E) => {
      {
        let Z = /* @__PURE__ */ H(() => Hn(n(te)));
        oo(E, {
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
    U(Cs, (E) => {
      n(te) && E(Do);
    });
  }
  var qo = v(Cs, 2);
  {
    var Bo = (E) => {
      var Z = ph();
      let ke;
      var rt = u(Z);
      N(() => {
        ke = Re(Z, 1, "status", null, ke, { bare: n(a) === "grid" }), M(rt, n(z));
      }), k(E, Z);
    };
    U(qo, (E) => {
      n(z) && E(Bo);
    });
  }
  N(() => Es = Re(ya, 1, "shell", null, Es, { bare: n(a) === "grid" })), k(e, ks), $e();
}
at(["click"]);
Mu();
ps();
bc(location.pathname === "/add" ? Ed : _h, { target: document.getElementById("app") });
