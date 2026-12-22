var zs = Array.isArray, Ni = Array.prototype.indexOf, za = Array.prototype.includes, Wa = Array.from, ji = Object.defineProperty, Dr = Object.getOwnPropertyDescriptor, zi = Object.getOwnPropertyDescriptors, Ii = Object.prototype, Fi = Array.prototype, ul = Object.getPrototypeOf, go = Object.isExtensible;
function Di(t) {
  return typeof t == "function";
}
const rn = () => {
};
function qi(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function dl() {
  var t, e, r = new Promise((a, s) => {
    t = a, e = s;
  });
  return { promise: r, resolve: t, reject: e };
}
function Bi(t, e, r = !1) {
  return t === void 0 ? r ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function Sr(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const r = [];
  for (const a of t)
    if (r.push(a), r.length === e) break;
  return r;
}
const Gt = 2, Kr = 4, Ga = 8, fl = 1 << 24, Sn = 16, Tn = 32, ar = 64, gs = 128, En = 512, It = 1024, Ft = 2048, zn = 4096, an = 8192, vn = 16384, Or = 32768, _s = 1 << 25, fr = 65536, Ia = 1 << 17, Hi = 1 << 18, Jr = 1 << 19, Ki = 1 << 20, Gn = 1 << 25, Rr = 65536, Fa = 1 << 21, qr = 1 << 22, dr = 1 << 23, Er = Symbol("$state"), Ui = Symbol("legacy props"), Yi = Symbol(""), vl = Symbol("attributes"), bs = Symbol("class"), ms = Symbol("style"), ws = Symbol("text"), Ca = Symbol("form reset"), ma = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Wi = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Gi(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Xi() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Vi(t, e, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Ji(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Zi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Qi(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function $i() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ec(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function tc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function nc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function rc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ac() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const sc = 1, oc = 2, hl = 4, lc = 8, ic = 16, cc = 1, uc = 4, dc = 8, fc = 16, vc = 1, hc = 2, pc = 4, pl = 1, gc = 2, zt = Symbol("uninitialized"), _c = "http://www.w3.org/1999/xhtml";
function bc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function mc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function wc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function gl(t) {
  return t === this.v;
}
function yc(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function _l(t) {
  return !yc(t, this.v);
}
let Qt = null;
function Ur(t) {
  Qt = t;
}
function dt(t, e = !1, r) {
  Qt = {
    p: Qt,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      tt
    ),
    l: null
  };
}
function ft(t) {
  var e = (
    /** @type {ComponentContext} */
    Qt
  ), r = e.e;
  if (r !== null) {
    e.e = null;
    for (var a of r)
      zl(a);
  }
  return t !== void 0 && (e.x = t), e.i = !0, Qt = e.p, t ?? /** @type {T} */
  {};
}
function bl() {
  return !0;
}
let xr = [];
function ml() {
  var t = xr;
  xr = [], qi(t);
}
function On(t) {
  if (xr.length === 0 && !va) {
    var e = xr;
    queueMicrotask(() => {
      e === xr && ml();
    });
  }
  xr.push(t);
}
function xc() {
  for (; xr.length > 0; )
    ml();
}
function wl(t) {
  var e = tt;
  if (e === null)
    return at.f |= dr, t;
  if ((e.f & Or) === 0 && (e.f & Kr) === 0)
    throw t;
  ur(t, e);
}
function ur(t, e) {
  if (!(e !== null && (e.f & vn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & gs) !== 0) {
        if ((e.f & Or) === 0)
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
const kc = -7169;
function Pt(t, e) {
  t.f = t.f & kc | e;
}
function Is(t) {
  (t.f & En) !== 0 || t.deps === null ? Pt(t, It) : Pt(t, zn);
}
function yl(t) {
  if (t !== null)
    for (const e of t)
      (e.f & Gt) === 0 || (e.f & Rr) === 0 || (e.f ^= Rr, yl(
        /** @type {Derived} */
        e.deps
      ));
}
function xl(t, e, r) {
  (t.f & Ft) !== 0 ? e.add(t) : (t.f & zn) !== 0 && r.add(t), yl(t.deps), Pt(t, It);
}
let Ea = !1;
function Sc(t) {
  var e = Ea;
  try {
    return Ea = !1, [t(), Ea];
  } finally {
    Ea = e;
  }
}
function kl(t, e) {
  {
    const r = document.body;
    t.autofocus = !0, On(() => {
      document.activeElement === r && t.focus();
    });
  }
}
let _o = !1;
function Ec() {
  _o || (_o = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[Ca]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Tc(t, e, r, a = !0) {
  a && r();
  for (var s of e)
    t.addEventListener(s, r);
  ya(() => {
    for (var o of e)
      t.removeEventListener(o, r);
  });
}
function Jn(t) {
  var e = at, r = tt;
  Mn(null), Vn(null);
  try {
    return t();
  } finally {
    Mn(e), Vn(r);
  }
}
function Mc(t, e, r, a = r) {
  t.addEventListener(e, () => Jn(r));
  const s = (
    /** @type {any} */
    t[Ca]
  );
  s ? t[Ca] = () => {
    s(), a(!0);
  } : t[Ca] = () => a(!0), Ec();
}
function Ac(t) {
  let e = 0, r = Pr(0), a;
  return () => {
    Hs() && (n(r), Xa(() => (e === 0 && (a = nn(() => t(() => ha(r)))), e += 1, () => {
      On(() => {
        e -= 1, e === 0 && (a?.(), a = void 0, ha(r));
      });
    })));
  };
}
var Rc = fr | Jr;
function Pc(t, e, r, a) {
  new Cc(t, e, r, a);
}
class Cc {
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
  #l;
  /** @type {Effect} */
  #a;
  /** @type {Effect | null} */
  #o = null;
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
  #b = Ac(() => (this.#d = Pr(this.#p), () => {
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
        tt
      );
      l.b = this, l.f |= gs, a(o);
    }, this.parent = /** @type {Effect} */
    tt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = xa(() => {
      this.#v();
    }, Rc);
  }
  #_() {
    try {
      this.#o = xn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#m(e);
    On(s), r && (this.#i = xn(() => {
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
  #m(e) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        wc();
        return;
      }
      r = !0, a && ac(), this.#i !== null && Mr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(e, s), a = !1;
      } catch (l) {
        ur(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#n = xn(() => e(this.#e)), On(() => {
      var r = this.#s = document.createDocumentFragment(), a = rr();
      r.append(a), this.#o = this.#h(() => xn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Mr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        $e
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = xn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        Us(this.#o, e);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = xn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          $e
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
    xl(e, this.#f, this.#g);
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
  #h(e) {
    var r = tt, a = at, s = Qt;
    Vn(this.#a), Mn(this.#a), Ur(this.#a.ctx);
    try {
      return vr.ensure(), e();
    } catch (o) {
      return wl(o), null;
    } finally {
      Vn(r), Mn(a), Ur(s);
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
    this.#c += e, this.#c === 0 && (this.#w(r), this.#n && Mr(this.#n, () => {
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
  update_pending_count(e, r) {
    this.#k(e, r), this.#p += e, !(!this.#d || this.#u) && (this.#u = !0, On(() => {
      this.#u = !1, this.#d && Yr(this.#d, this.#p);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    $e?.is_fork ? (this.#o && $e.skip_effect(this.#o), this.#n && $e.skip_effect(this.#n), this.#i && $e.skip_effect(this.#i), $e.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (dn(this.#o), this.#o = null), this.#n && (dn(this.#n), this.#n = null), this.#i && (dn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#m(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return xn(() => {
            var i = (
              /** @type {Effect} */
              tt
            );
            i.b = this, i.f |= gs, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return ur(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    On(() => {
      var s;
      try {
        s = this.transform_error(e);
      } catch (o) {
        ur(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => ur(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Oc(t, e, r, a) {
  const s = ga;
  var o = t.filter((g) => !g.settled), l = e.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    tt
  ), c = Lc(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function f(g) {
    if ((i.f & vn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (b) {
        ur(b, i);
      }
      Da();
    }
  }
  var h = Sl();
  if (r.length === 0) {
    u.then(() => f([])).finally(h);
    return;
  }
  function p() {
    Promise.all(r.map((g) => /* @__PURE__ */ Nc(g))).then(f).catch((g) => ur(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), p(), Da();
  }) : p();
}
function Lc() {
  var t = (
    /** @type {Effect} */
    tt
  ), e = at, r = Qt, a = (
    /** @type {Batch} */
    $e
  );
  return function(o = !0) {
    Vn(t), Mn(e), Ur(r), o && (t.f & vn) === 0 && (a?.activate(), a?.apply());
  };
}
function Da(t = !0) {
  Vn(null), Mn(null), Ur(null), t && $e?.deactivate();
}
function Sl() {
  var t = (
    /** @type {Effect} */
    tt
  ), e = t.b, r = (
    /** @type {Batch} */
    $e
  ), a = !!e?.is_rendered();
  return e?.update_pending_count(1, r), r.increment(a, t), () => {
    e?.update_pending_count(-1, r), r.decrement(a, t);
  };
}
// @__NO_SIDE_EFFECTS__
function ga(t) {
  var e = Gt | Ft;
  return tt !== null && (tt.f |= Jr), {
    ctx: Qt,
    deps: null,
    effects: null,
    equals: gl,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      zt
    ),
    wv: 0,
    parent: tt,
    ac: null
  };
}
const ia = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Nc(t, e, r) {
  let a = (
    /** @type {Effect | null} */
    tt
  );
  a === null && Xi();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Pr(
    /** @type {V} */
    zt
  ), l = !at, i = /* @__PURE__ */ new Set();
  return Jc(() => {
    var c = (
      /** @type {Effect} */
      tt
    ), u = dl();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== ma && u.reject(g);
      }).finally(Da);
    } catch (g) {
      u.reject(g), Da();
    }
    var f = (
      /** @type {Batch} */
      $e
    );
    if (l) {
      if ((c.f & Or) !== 0)
        var h = Sl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        f.async_deriveds.get(c)?.reject(ia);
      else
        for (const g of i.values())
          g.reject(ia);
      i.add(u), f.async_deriveds.set(c, u);
    }
    const p = (g, b = void 0) => {
      h?.(), i.delete(u), b !== ia && (f.activate(), b ? (o.f |= dr, Yr(o, b)) : ((o.f & dr) !== 0 && (o.f ^= dr), Yr(o, g)), f.deactivate());
    };
    u.promise.then(p, (g) => p(null, g || "unknown"));
  }), ya(() => {
    for (const c of i)
      c.reject(ia);
  }), new Promise((c) => {
    function u(f) {
      function h() {
        f === s ? c(o) : u(s);
      }
      f.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function D(t) {
  const e = /* @__PURE__ */ ga(t);
  return Bl(e), e;
}
// @__NO_SIDE_EFFECTS__
function Fs(t) {
  const e = /* @__PURE__ */ ga(t);
  return e.equals = _l, e;
}
function jc(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var r = 0; r < e.length; r += 1)
      dn(
        /** @type {Effect} */
        e[r]
      );
  }
}
function Ds(t) {
  var e, r = tt, a = t.parent;
  if (!sr && a !== null && t.v !== zt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (vn | an)) !== 0)
    return bc(), t.v;
  Vn(a);
  try {
    t.f &= ~Rr, jc(t), e = Yl(t);
  } finally {
    Vn(r);
  }
  return e;
}
function El(t) {
  var e = Ds(t);
  if (!t.equals(e) && (t.wv = Kl(), (!$e?.is_fork || t.deps === null) && ($e !== null ? ($e.capture(t, e, !0), ys?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    Pt(t, It);
    return;
  }
  sr || (Ln !== null ? (Hs() || $e?.is_fork) && Ln.set(t, e) : Is(t));
}
function zc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && Jn(() => {
        e.ac.abort(ma), e.ac = null;
      }), e.fn !== null && (e.teardown = rn), _a(e, 0), Ks(e));
}
function Tl(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Wr(e);
}
let Qa = null, Lr = null, $e = null, ys = null, Ln = null, xs = null, va = !1, $a = !1, zr = null, Oa = null;
var bo = 0;
let Ic = 1;
class vr {
  id = Ic++;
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
    Lr === null ? Qa = Lr = this : (Lr.#t = this, this.#r = Lr), Lr = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#n.keys()) {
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
        Pt(s, Ft), r(s);
      for (s of a.m)
        Pt(s, zn), r(s);
    }
    this.#g.add(e);
  }
  #_() {
    this.#e = !0, bo++ > 1e3 && (this.#h(), Dc());
    for (const c of this.#c)
      this.#u.delete(c), Pt(c, Ft), this.schedule(c);
    for (const c of this.#u)
      Pt(c, zn), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var r = zr = [], a = [], s = Oa = [];
    for (const c of e)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Rl(c), this.#b() || this.discard(), u;
      }
    if ($e = null, s.length > 0) {
      var o = vr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (zr = null, Oa = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Al(c, u);
      s.length > 0 && /** @type {unknown} */
      $e.#_();
      return;
    }
    const l = this.#m();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), ys = this, mo(a), mo(r), ys = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      $e
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#_();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(e, r, a) {
    e.f ^= It;
    for (var s = e.first; s !== null; ) {
      var o = s.f, l = (o & (Tn | ar)) !== 0, i = l && (o & It) !== 0, c = i || (o & an) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= It : (o & Kr) !== 0 ? r.push(s) : ka(s) && ((o & Sn) !== 0 && this.#u.add(s), Wr(s));
        var u = s.first;
        if (u !== null) {
          s = u;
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
    for (var e = this.#r; e !== null; ) {
      if (!e.is_fork) {
        for (const [r, [, a]] of this.current)
          if (e.current.has(r) && !a)
            return e;
      }
      e = e.#r;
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
      if (s !== null && !((a.f & Gt) !== 0 && (a.f & (Ft | zn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Gt) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (qr | Sn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Pt(l, Ft), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => e.discard()), e.#h(), $e = this, this.#_();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(e) {
    for (var r = 0; r < e.length; r += 1)
      xl(e[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, r, a = !1) {
    e.v !== zt && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & dr) === 0 && (this.current.set(e, [r, a]), Ln?.set(e, r)), this.is_fork || (e.v = r);
  }
  activate() {
    $e = this;
  }
  deactivate() {
    $e = null, Ln = null;
  }
  flush() {
    try {
      $a = !0, $e = this, this.#_();
    } finally {
      bo = 0, xs = null, zr = null, Oa = null, $a = !1, $e = null, Ln = null, Tr.clear();
    }
  }
  discard() {
    for (const e of this.#a) e(this);
    this.#a.clear();
    for (const e of this.async_deriveds.values())
      e.reject(ia);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#p.push(e);
  }
  #w() {
    for (let h = Qa; h !== null; h = h.#t) {
      var e = h.id < this.id, r = [];
      for (const [p, [g, b]] of this.current) {
        if (h.current.has(p)) {
          var a = (
            /** @type {[any, boolean]} */
            h.current.get(p)[0]
          );
          if (e && g !== a)
            h.current.set(p, [g, b]);
          else
            continue;
        }
        r.push(p);
      }
      if (e)
        for (const [p, g] of this.async_deriveds) {
          const b = h.async_deriveds.get(p);
          b && g.promise.then(b.resolve).catch(b.reject);
        }
      var s = [...h.current.keys()].filter(
        (p) => !/** @type {[any, boolean]} */
        h.current.get(p)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((p) => !this.current.has(p));
        if (o.length === 0)
          e && h.discard();
        else if (r.length > 0) {
          if (e)
            for (const p of this.#g)
              h.unskip_effect(p, (g) => {
                (g.f & (Sn | qr)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Ml(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([p, g]) => {
            const b = this.current.get(p);
            return b ? b[0] !== g[0] || b[1] !== g[1] : !0;
          }).map(([p]) => p);
          if (u.length > 0)
            for (const p of this.#p)
              (p.f & (vn | an | Ia)) === 0 && qs(p, u, i) && ((p.f & (qr | Sn)) !== 0 ? (Pt(p, Ft), h.schedule(p)) : h.#c.add(p));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var f of h.#s)
              h.#y(f, [], []);
            h.#s = [];
          }
          h.deactivate();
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
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, r) {
    if (this.#o -= 1, e) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, On(() => {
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
    return (this.#i ??= dl()).promise;
  }
  static ensure() {
    if ($e === null) {
      const e = $e = new vr();
      !$a && !va && On(() => {
        e.#e || e.flush();
      });
    }
    return $e;
  }
  apply() {
    {
      Ln = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(e) {
    if (xs = e, e.b?.is_pending && (e.f & (Kr | Ga | fl)) !== 0 && (e.f & Or) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var r = e; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (zr !== null && r === tt && (at === null || (at.f & Gt) === 0))
        return;
      if ((a & (ar | Tn)) !== 0) {
        if ((a & It) === 0)
          return;
        r.f ^= It;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var e = this.#r, r = this.#t;
      e === null ? Qa = r : e.#t = r, r === null ? Lr = e : r.#r = e, this.linked = !1;
    }
  }
}
function Fc(t) {
  var e = va;
  va = !0;
  try {
    for (var r; ; ) {
      if (xc(), $e === null)
        return (
          /** @type {T} */
          r
        );
      $e.flush();
    }
  } finally {
    va = e;
  }
}
function Dc() {
  try {
    $i();
  } catch (t) {
    ur(t, xs);
  }
}
let $n = null;
function mo(t) {
  var e = t.length;
  if (e !== 0) {
    for (var r = 0; r < e; ) {
      var a = t[r++];
      if ((a.f & (vn | an)) === 0 && ka(a) && ($n = /* @__PURE__ */ new Set(), Wr(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Fl(a), $n?.size > 0)) {
        Tr.clear();
        for (const s of $n) {
          if ((s.f & (vn | an)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            $n.has(l) && ($n.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (vn | an)) === 0 && Wr(c);
          }
        }
        $n.clear();
      }
    }
    $n = null;
  }
}
function Ml(t, e, r, a) {
  if (!r.has(t) && (r.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Gt) !== 0 ? Ml(
        /** @type {Derived} */
        s,
        e,
        r,
        a
      ) : (o & (qr | Sn)) !== 0 && (o & Ft) === 0 && qs(s, e, a) && (Pt(s, Ft), Bs(
        /** @type {Effect} */
        s
      ));
    }
}
function qs(t, e, r) {
  const a = r.get(t);
  if (a !== void 0) return a;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (za.call(e, s))
        return !0;
      if ((s.f & Gt) !== 0 && qs(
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
function Bs(t) {
  $e.schedule(t);
}
function Al(t, e) {
  if (!((t.f & Tn) !== 0 && (t.f & It) !== 0)) {
    (t.f & Ft) !== 0 ? e.d.push(t) : (t.f & zn) !== 0 && e.m.push(t), Pt(t, It);
    for (var r = t.first; r !== null; )
      Al(r, e), r = r.next;
  }
}
function Rl(t) {
  Pt(t, It);
  for (var e = t.first; e !== null; )
    Rl(e), e = e.next;
}
let qa = /* @__PURE__ */ new Set();
const Tr = /* @__PURE__ */ new Map();
let Pl = !1;
function Pr(t, e) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: gl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ee(t, e) {
  const r = Pr(t);
  return Bl(r), r;
}
// @__NO_SIDE_EFFECTS__
function qc(t, e = !1, r = !0) {
  const a = Pr(t);
  return e || (a.equals = _l), a;
}
function _(t, e, r = !1) {
  at !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Nn || (at.f & Ia) !== 0) && bl() && (at.f & (Gt | Sn | qr | Ia)) !== 0 && (Xn === null || !Xn.has(t)) && rc();
  let a = r ? ht(e) : e;
  return Yr(t, a, Oa);
}
function Yr(t, e, r = null) {
  if (!t.equals(e)) {
    Tr.set(t, sr ? e : t.v);
    var a = vr.ensure();
    if (a.capture(t, e), (t.f & Gt) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Ft) !== 0 && Ds(s), Ln === null && Is(s);
    }
    t.wv = Kl(), Cl(t, Ft, r), tt !== null && (tt.f & It) !== 0 && (tt.f & (Tn | ar)) === 0 && (wn === null ? $c([t]) : wn.push(t)), !a.is_fork && qa.size > 0 && !Pl && Bc();
  }
  return e;
}
function Bc() {
  Pl = !1;
  for (const t of qa) {
    (t.f & It) !== 0 && Pt(t, zn);
    let e;
    try {
      e = ka(t);
    } catch {
      e = !0;
    }
    e && Wr(t);
  }
  qa.clear();
}
function Hc(t, e = 1) {
  var r = n(t), a = e === 1 ? r++ : r--;
  return _(t, r), a;
}
function ha(t) {
  _(t, t.v + 1);
}
function Cl(t, e, r) {
  var a = t.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Ft) === 0;
      if (c && Pt(l, e), (i & Ia) !== 0)
        qa.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Gt) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ln?.delete(u), (i & Rr) === 0 && (i & En && (tt === null || (tt.f & Fa) === 0) && (l.f |= Rr), Cl(u, zn, r));
      } else if (c) {
        var f = (
          /** @type {Effect} */
          l
        );
        (i & Sn) !== 0 && $n !== null && $n.add(f), r !== null ? r.push(f) : Bs(f);
      }
    }
}
function ht(t) {
  if (typeof t != "object" || t === null || Er in t)
    return t;
  const e = ul(t);
  if (e !== Ii && e !== Fi)
    return t;
  var r = /* @__PURE__ */ new Map(), a = zs(t), s = /* @__PURE__ */ ee(0), o = Ar, l = (i) => {
    if (Ar === o)
      return i();
    var c = at, u = Ar;
    Mn(null), xo(o);
    var f = i();
    return Mn(c), xo(u), f;
  };
  return a && r.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && tc();
        var f = r.get(c);
        return f === void 0 ? l(() => {
          var h = /* @__PURE__ */ ee(u.value);
          return r.set(c, h), h;
        }) : _(f, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const f = l(() => /* @__PURE__ */ ee(zt));
            r.set(c, f), ha(s);
          }
        } else
          _(u, zt), ha(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Er)
          return t;
        var f = r.get(c), h = c in i;
        if (f === void 0 && (!h || Dr(i, c)?.writable) && (f = l(() => {
          var g = ht(h ? i[c] : zt), b = /* @__PURE__ */ ee(g);
          return b;
        }), r.set(c, f)), f !== void 0) {
          var p = n(f);
          return p === zt ? void 0 : p;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var f = r.get(c);
          f && (u.value = n(f));
        } else if (u === void 0) {
          var h = r.get(c), p = h?.v;
          if (h !== void 0 && p !== zt)
            return {
              enumerable: !0,
              configurable: !0,
              value: p,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Er)
          return !0;
        var u = r.get(c), f = u !== void 0 && u.v !== zt || Reflect.has(i, c);
        if (u !== void 0 || tt !== null && (!f || Dr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var p = f ? ht(i[c]) : zt, g = /* @__PURE__ */ ee(p);
            return g;
          }), r.set(c, u));
          var h = n(u);
          if (h === zt)
            return !1;
        }
        return f;
      },
      set(i, c, u, f) {
        var h = r.get(c), p = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var b = r.get(g + "");
            b !== void 0 ? _(b, zt) : g in i && (b = l(() => /* @__PURE__ */ ee(zt)), r.set(g + "", b));
          }
        if (h === void 0)
          (!p || Dr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ ee(void 0)), _(h, ht(u)), r.set(c, h));
        else {
          p = h.v !== zt;
          var S = l(() => ht(u));
          _(h, S);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(f, u), !p) {
          if (a && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              r.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= y.v && _(y, E + 1);
          }
          ha(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var p = r.get(h);
          return p === void 0 || p.v !== zt;
        });
        for (var [u, f] of r)
          f.v !== zt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        nc();
      }
    }
  );
}
function wo(t) {
  try {
    if (t !== null && typeof t == "object" && Er in t)
      return t[Er];
  } catch {
  }
  return t;
}
function Kc(t, e) {
  return Object.is(wo(t), wo(e));
}
var Zt, Ol, Ll, Nl;
function Uc() {
  if (Zt === void 0) {
    Zt = window, Ol = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, r = Text.prototype;
    Ll = Dr(e, "firstChild").get, Nl = Dr(e, "nextSibling").get, go(t) && (t[bs] = void 0, t[vl] = null, t[ms] = void 0, t.__e = void 0), go(r) && (r[ws] = void 0);
  }
}
function rr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function er(t) {
  return (
    /** @type {TemplateNode | null} */
    Ll.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function wa(t) {
  return (
    /** @type {TemplateNode | null} */
    Nl.call(t)
  );
}
function d(t, e) {
  return /* @__PURE__ */ er(t);
}
function Be(t, e = !1) {
  {
    var r = /* @__PURE__ */ er(t);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ wa(r) : r;
  }
}
function v(t, e = 1, r = !1) {
  let a = t;
  for (; e--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ wa(a);
  return a;
}
function Yc(t) {
  t.textContent = "";
}
function jl() {
  return !1;
}
function Wc(t, e, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(t, { is: r }) : document.createElement(t)
  );
}
function Gc(t) {
  tt === null && (at === null && Qi(), Zi()), sr && Ji();
}
function Xc(t, e) {
  var r = e.last;
  r === null ? e.last = e.first = t : (r.next = t, t.prev = r, e.last = t);
}
function or(t, e) {
  var r = tt;
  r !== null && (r.f & an) !== 0 && (t |= an);
  var a = {
    ctx: Qt,
    deps: null,
    nodes: null,
    f: t | Ft | En,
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
  $e?.register_created_effect(a);
  var s = a;
  if ((t & Kr) !== 0)
    zr !== null ? zr.push(a) : vr.ensure().schedule(a);
  else if (e !== null) {
    try {
      Wr(a);
    } catch (l) {
      throw dn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Jr) === 0 && (s = s.first, (t & Sn) !== 0 && (t & fr) !== 0 && s !== null && (s.f |= fr));
  }
  if (s !== null && (s.parent = r, r !== null && Xc(s, r), at !== null && (at.f & Gt) !== 0 && (t & ar) === 0)) {
    var o = (
      /** @type {Derived} */
      at
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function Hs() {
  return at !== null && !Nn;
}
function ya(t) {
  const e = or(Ga, null);
  return Pt(e, It), e.teardown = t, e;
}
function mt(t) {
  Gc();
  var e = (
    /** @type {Effect} */
    tt.f
  ), r = !at && (e & Tn) !== 0 && Qt !== null && !Qt.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      Qt
    );
    (a.e ??= []).push(t);
  } else
    return zl(t);
}
function zl(t) {
  return or(Kr | Ki, t);
}
function Vc(t) {
  vr.ensure();
  const e = or(ar | Jr, t);
  return (r = {}) => new Promise((a) => {
    r.outro ? Mr(e, () => {
      dn(e), a(void 0);
    }) : (dn(e), a(void 0));
  });
}
function Zr(t) {
  return or(Kr, t);
}
function Jc(t) {
  return or(qr | Jr, t);
}
function Xa(t, e = 0) {
  return or(Ga | e, t);
}
function j(t, e = [], r = [], a = []) {
  Oc(a, e, r, (s) => {
    or(Ga, () => {
      t(...s.map(n));
    });
  });
}
function xa(t, e = 0) {
  var r = or(Sn | e, t);
  return r;
}
function xn(t) {
  return or(Tn | Jr, t);
}
function Il(t) {
  var e = t.teardown;
  if (e !== null) {
    const r = sr, a = at;
    yo(!0), Mn(null);
    try {
      e.call(null);
    } finally {
      yo(r), Mn(a);
    }
  }
}
function Ks(t, e = !1) {
  var r = t.first;
  for (t.first = t.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && Jn(() => {
      s.abort(ma);
    });
    var a = r.next;
    (r.f & ar) !== 0 ? r.parent = null : dn(r, e), r = a;
  }
}
function Zc(t) {
  for (var e = t.first; e !== null; ) {
    var r = e.next;
    (e.f & Tn) === 0 && dn(e), e = r;
  }
}
function dn(t, e = !0) {
  var r = !1;
  (e || (t.f & Hi) !== 0) && t.nodes !== null && t.nodes.end !== null && (Qc(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), r = !0), t.f |= _s, Ks(t, e && !r), _a(t, 0);
  var a = t.nodes && t.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Il(t), t.f ^= _s, t.f |= vn;
  var s = t.parent;
  s !== null && s.first !== null && Fl(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Qc(t, e) {
  for (; t !== null; ) {
    var r = t === e ? null : /* @__PURE__ */ wa(t);
    t.remove(), t = r;
  }
}
function Fl(t) {
  var e = t.parent, r = t.prev, a = t.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), e !== null && (e.first === t && (e.first = a), e.last === t && (e.last = r));
}
function Mr(t, e, r = !0) {
  var a = [];
  Dl(t, a, !0);
  var s = () => {
    r && dn(t), e && e();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Dl(t, e, r) {
  if ((t.f & an) === 0) {
    t.f ^= an;
    var a = t.nodes && t.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & ar) === 0) {
        var l = (s.f & fr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Tn) !== 0 && (t.f & Sn) !== 0;
        Dl(s, e, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ba(t) {
  ql(t, !0);
}
function ql(t, e) {
  if ((t.f & an) !== 0) {
    t.f ^= an, (t.f & It) === 0 && (Pt(t, Ft), vr.ensure().schedule(t));
    for (var r = t.first; r !== null; ) {
      var a = r.next, s = (r.f & fr) !== 0 || (r.f & Tn) !== 0;
      ql(r, s ? e : !1), r = a;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function Us(t, e) {
  if (t.nodes)
    for (var r = t.nodes.start, a = t.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ wa(r);
      e.append(r), r = s;
    }
}
let La = !1, sr = !1;
function yo(t) {
  sr = t;
}
let at = null, Nn = !1;
function Mn(t) {
  at = t;
}
let tt = null;
function Vn(t) {
  tt = t;
}
let Xn = null;
function Bl(t) {
  at !== null && (Xn ??= /* @__PURE__ */ new Set()).add(t);
}
let un = null, fn = 0, wn = null;
function $c(t) {
  wn = t;
}
let Hl = 1, kr = 0, Ar = kr;
function xo(t) {
  Ar = t;
}
function Kl() {
  return ++Hl;
}
function ka(t) {
  var e = t.f;
  if ((e & Ft) !== 0)
    return !0;
  if (e & Gt && (t.f &= ~Rr), (e & zn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      t.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ka(
        /** @type {Derived} */
        o
      ) && El(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & En) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ln === null && Pt(t, It);
  }
  return !1;
}
function Ul(t, e, r = !0) {
  var a = t.reactions;
  if (a !== null && !(Xn !== null && Xn.has(t)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & Gt) !== 0 ? Ul(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (r ? Pt(o, Ft) : (o.f & It) !== 0 && Pt(o, zn), Bs(
        /** @type {Effect} */
        o
      ));
    }
}
function Yl(t) {
  var e = un, r = fn, a = wn, s = at, o = Xn, l = Qt, i = Nn, c = Ar, u = t.f;
  un = /** @type {null | Value[]} */
  null, fn = 0, wn = null, at = (u & (Tn | ar)) === 0 ? t : null, Xn = null, Ur(t.ctx), Nn = !1, Ar = ++kr, t.ac !== null && (Jn(() => {
    t.ac.abort(ma);
  }), t.ac = null);
  try {
    t.f |= Fa;
    var f = (
      /** @type {Function} */
      t.fn
    ), h = f();
    t.f |= Or;
    var p = t.deps, g = $e?.is_fork;
    if (un !== null) {
      var b;
      if (g || _a(t, fn), p !== null && fn > 0)
        for (p.length = fn + un.length, b = 0; b < un.length; b++)
          p[fn + b] = un[b];
      else
        t.deps = p = un;
      if (Hs() && (t.f & En) !== 0)
        for (b = fn; b < p.length; b++)
          (p[b].reactions ??= []).push(t);
    } else !g && p !== null && fn < p.length && (_a(t, fn), p.length = fn);
    if (bl() && wn !== null && !Nn && p !== null && (t.f & (Gt | zn | Ft)) === 0)
      for (b = 0; b < /** @type {Source[]} */
      wn.length; b++)
        Ul(
          wn[b],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (kr++, s.deps !== null)
        for (let S = 0; S < r; S += 1)
          s.deps[S].rv = kr;
      if (e !== null)
        for (const S of e)
          S.rv = kr;
      wn !== null && (a === null ? a = wn : a.push(.../** @type {Source[]} */
      wn));
    }
    return (t.f & dr) !== 0 && (t.f ^= dr), h;
  } catch (S) {
    return wl(S);
  } finally {
    t.f ^= Fa, un = e, fn = r, wn = a, at = s, Xn = o, Ur(l), Nn = i, Ar = c;
  }
}
function eu(t, e) {
  let r = e.reactions;
  if (r !== null) {
    var a = Ni.call(r, t);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = e.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (e.f & Gt) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (un === null || !za.call(un, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & En) !== 0 && (o.f ^= En, o.f &= ~Rr), o.v !== zt && Is(o), o.ac !== null && Jn(() => {
      o.ac.abort(ma), o.ac = null, Pt(o, Ft);
    }), zc(o), _a(o, 0);
  }
}
function _a(t, e) {
  var r = t.deps;
  if (r !== null)
    for (var a = e; a < r.length; a++)
      eu(t, r[a]);
}
function Wr(t) {
  var e = t.f;
  if ((e & vn) === 0) {
    Pt(t, It);
    var r = tt, a = La;
    tt = t, La = (e & (Tn | ar)) === 0;
    try {
      (e & (Sn | fl)) !== 0 ? Zc(t) : Ks(t), Il(t);
      var s = Yl(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Hl;
      var o;
    } finally {
      La = a, tt = r;
    }
  }
}
async function hr() {
  await Promise.resolve(), Fc();
}
function n(t) {
  var e = t.f, r = (e & Gt) !== 0;
  if (at !== null && !Nn) {
    var a = tt !== null && (tt.f & vn) !== 0;
    if (!a && (Xn === null || !Xn.has(t))) {
      var s = at.deps;
      if ((at.f & Fa) !== 0)
        t.rv < kr && (t.rv = kr, un === null && s !== null && s[fn] === t ? fn++ : un === null ? un = [t] : un.push(t));
      else {
        at.deps ??= [], za.call(at.deps, t) || at.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [at] : za.call(o, at) || o.push(at);
      }
    }
  }
  if (sr && Tr.has(t))
    return Tr.get(t);
  if (r) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (sr) {
      var i = l.v;
      return ((l.f & It) === 0 && l.reactions !== null || Gl(l)) && (i = Ds(l)), Tr.set(l, i), i;
    }
    var c = (l.f & En) === 0 && !Nn && at !== null && (La || (at.f & En) !== 0), u = (l.f & Or) === 0;
    ka(l) && (c && (l.f |= En), El(l)), c && !u && (Tl(l), Wl(l));
  }
  if (Ln?.has(t))
    return Ln.get(t);
  if ((t.f & dr) !== 0)
    throw t.v;
  return t.v;
}
function Wl(t) {
  if (t.f |= En, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & Gt) !== 0 && (e.f & En) === 0 && (Tl(
        /** @type {Derived} */
        e
      ), Wl(
        /** @type {Derived} */
        e
      ));
}
function Gl(t) {
  if (t.v === zt) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (Tr.has(e) || (e.f & Gt) !== 0 && Gl(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function nn(t) {
  var e = Nn;
  try {
    return Nn = !0, t();
  } finally {
    Nn = e;
  }
}
const tu = ["touchstart", "touchmove"];
function nu(t) {
  return tu.includes(t);
}
const ca = Symbol("events"), Xl = /* @__PURE__ */ new Set(), ks = /* @__PURE__ */ new Set();
function ru(t, e, r, a = {}) {
  function s(o) {
    if (a.capture || Ss.call(e, o), !o.cancelBubble)
      return Jn(() => r?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? On(() => {
    e.addEventListener(t, s, a);
  }) : e.addEventListener(t, s, a), s;
}
function Ct(t, e, r, a, s) {
  var o = { capture: a, passive: s }, l = ru(t, e, r, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && ya(() => {
    e.removeEventListener(t, l, o);
  });
}
function J(t, e, r) {
  (e[ca] ??= {})[t] = r;
}
function wt(t) {
  for (var e = 0; e < t.length; e++)
    Xl.add(t[e]);
  for (var r of ks)
    r(t);
}
let ko = null;
function Ss(t) {
  var e = this, r = (
    /** @type {Node} */
    e.ownerDocument
  ), a = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ko = t;
  var l = 0, i = ko === t && t[ca];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[ca] = e;
      return;
    }
    var u = s.indexOf(e);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    ji(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var f = at, h = tt;
    Mn(null), Vn(null);
    try {
      for (var p, g = []; o !== null && o !== e; ) {
        try {
          var b = o[ca]?.[a];
          b != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && b.call(o, t);
        } catch (S) {
          p ? g.push(S) : p = S;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (p) {
        for (let S of g)
          queueMicrotask(() => {
            throw S;
          });
        throw p;
      }
    } finally {
      t[ca] = e, delete t.currentTarget, Mn(f), Vn(h);
    }
  }
}
const au = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function su(t) {
  return (
    /** @type {string} */
    au?.createHTML(t) ?? t
  );
}
function Vl(t) {
  var e = Wc("template");
  return e.innerHTML = su(t.replaceAll("<!>", "<!---->")), e.content;
}
function Gr(t, e) {
  var r = (
    /** @type {Effect} */
    tt
  );
  r.nodes === null && (r.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, e) {
  var r = (e & pl) !== 0, a = (e & gc) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Vl(o ? t : "<!>" + t), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ er(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Ol ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ er(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Gr(i, c);
    } else
      Gr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function ou(t, e, r = "svg") {
  var a = !t.startsWith("<!>"), s = (e & pl) !== 0, o = `<${r}>${a ? t : "<!>" + t}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Vl(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ er(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ er(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ er(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ er(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var f = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ er(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Gr(f, h);
    } else
      Gr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function _n(t, e) {
  return /* @__PURE__ */ ou(t, e, "svg");
}
function Kt(t = "") {
  {
    var e = rr(t + "");
    return Gr(e, e), e;
  }
}
function jn() {
  var t = document.createDocumentFragment(), e = document.createComment(""), r = rr();
  return t.append(e, r), Gr(e, r), t;
}
function w(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let Es = !0;
function C(t, e) {
  var r = e == null ? "" : typeof e == "object" ? `${e}` : e;
  r !== /** @type {any} */
  (t[ws] ??= t.nodeValue) && (t[ws] = r, t.nodeValue = `${r}`);
}
function lu(t, e) {
  return iu(t, e);
}
const Ta = /* @__PURE__ */ new Map();
function iu(t, { target: e, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Uc();
  var c = void 0, u = Vc(() => {
    var f = r ?? e.appendChild(rr());
    Pc(
      /** @type {TemplateNode} */
      f,
      {
        pending: () => {
        }
      },
      (g) => {
        dt({});
        var b = (
          /** @type {ComponentContext} */
          Qt
        );
        o && (b.c = o), s && (a.$$events = s), Es = l, c = t(g, a) || {}, Es = !0, ft();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), p = (g) => {
      for (var b = 0; b < g.length; b++) {
        var S = g[b];
        if (!h.has(S)) {
          h.add(S);
          var m = nu(S);
          for (const R of [e, document]) {
            var y = Ta.get(R);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ta.set(R, y));
            var E = y.get(S);
            E === void 0 ? (R.addEventListener(S, Ss, { passive: m }), y.set(S, 1)) : y.set(S, E + 1);
          }
        }
      }
    };
    return p(Wa(Xl)), ks.add(p), () => {
      for (var g of h)
        for (const m of [e, document]) {
          var b = (
            /** @type {Map<string, number>} */
            Ta.get(m)
          ), S = (
            /** @type {number} */
            b.get(g)
          );
          --S == 0 ? (m.removeEventListener(g, Ss), b.delete(g), b.size === 0 && Ta.delete(m)) : b.set(g, S);
        }
      ks.delete(p), f !== r && f.parentNode?.removeChild(f);
    };
  });
  return cu.set(c, u), c;
}
let cu = /* @__PURE__ */ new WeakMap();
class Ys {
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
      ), a = this.#r.get(r);
      if (a)
        Ba(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ba(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const i = this.#t.get(l);
        i && (dn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Us(l, u), u.append(rr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            dn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Mr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #n = (e) => {
    this.#e.delete(e);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (dn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, r) {
    var a = (
      /** @type {Batch} */
      $e
    ), s = jl();
    if (r && !this.#r.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = rr();
        o.append(l), this.#t.set(e, {
          effect: xn(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          e,
          xn(() => r(this.anchor))
        );
    if (this.#e.set(a, e), s) {
      for (const [i, c] of this.#r)
        i === e ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function X(t, e, r = !1) {
  var a = new Ys(t), s = r ? fr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  xa(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const uu = Symbol("NaN");
function Ts(t, e, r) {
  var a = new Ys(t);
  xa(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    uu), a.ensure(s, r);
  });
}
function Wn(t, e) {
  return e;
}
function du(t, e, r) {
  for (var a = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let h = e[i];
    Mr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var p = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Ms(t, Wa(o.done)), p.delete(o), p.size === 0 && (t.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        r
      ), f = (
        /** @type {Element} */
        u.parentNode
      );
      Yc(f), f.append(u), t.items.clear();
    }
    Ms(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ms(t, e, r = !0) {
  var a;
  if (t.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if (a?.has(o)) {
      o.f |= Gn;
      const l = document.createDocumentFragment();
      Us(o, l);
    } else
      dn(e[s], r);
  }
}
var So;
function st(t, e, r, a, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & hl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(rr());
  }
  var f = null, h = /* @__PURE__ */ Fs(() => {
    var R = r();
    return (
      /** @type {V[]} */
      zs(R) ? R : R == null ? [] : Wa(R)
    );
  }), p, g = /* @__PURE__ */ new Map(), b = !0;
  function S(R) {
    (E.effect.f & vn) === 0 && (E.pending.delete(R), E.fallback = f, fu(E, p, l, e, a), f !== null && (p.length === 0 ? (f.f & Gn) === 0 ? Ba(f) : (f.f ^= Gn, ua(f, null, l)) : Mr(f, () => {
      f = null;
    })));
  }
  function m(R) {
    E.pending.delete(R);
  }
  var y = xa(() => {
    p = /** @type {V[]} */
    n(h);
    for (var R = p.length, M = /* @__PURE__ */ new Set(), O = (
      /** @type {Batch} */
      $e
    ), F = jl(), Y = 0; Y < R; Y += 1) {
      var Z = p[Y], H = a(Z, Y), P = b ? null : i.get(H);
      P ? (P.v && Yr(P.v, Z), P.i && Yr(P.i, Y), F && O.unskip_effect(P.e)) : (P = vu(
        i,
        b ? l : So ??= rr(),
        Z,
        H,
        Y,
        s,
        e,
        r
      ), b || (P.e.f |= Gn), i.set(H, P)), M.add(H);
    }
    if (R === 0 && o && !f && (b ? f = xn(() => o(l)) : (f = xn(() => o(So ??= rr())), f.f |= Gn)), R > M.size && Vi(), !b)
      if (g.set(O, M), F) {
        for (const [B, U] of i)
          M.has(B) || O.skip_effect(U.e);
        O.oncommit(S), O.ondiscard(m);
      } else
        S(O);
    n(h);
  }), E = { effect: y, items: i, pending: g, outrogroups: null, fallback: f };
  b = !1;
}
function aa(t) {
  for (; t !== null && (t.f & Tn) === 0; )
    t = t.next;
  return t;
}
function fu(t, e, r, a, s) {
  var o = (a & lc) !== 0, l = e.length, i = t.items, c = aa(t.effect.first), u, f = null, h, p = [], g = [], b, S, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      b = e[y], S = s(b, y), m = /** @type {EachItem} */
      i.get(S).e, (m.f & Gn) === 0 && (m.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (b = e[y], S = s(b, y), m = /** @type {EachItem} */
    i.get(S).e, t.outrogroups !== null)
      for (const P of t.outrogroups)
        P.pending.delete(m), P.done.delete(m);
    if ((m.f & an) !== 0 && (Ba(m), o && (m.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Gn) !== 0)
      if (m.f ^= Gn, m === c)
        ua(m, null, r);
      else {
        var E = f ? f.next : c;
        m === t.effect.last && (t.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), cr(t, f, m), cr(t, m, E), ua(m, E, r), f = m, p = [], g = [], c = aa(f.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (p.length < g.length) {
          var R = g[0], M;
          f = R.prev;
          var O = p[0], F = p[p.length - 1];
          for (M = 0; M < p.length; M += 1)
            ua(p[M], R, r);
          for (M = 0; M < g.length; M += 1)
            u.delete(g[M]);
          cr(t, O.prev, F.next), cr(t, f, O), cr(t, F, R), c = R, f = F, y -= 1, p = [], g = [];
        } else
          u.delete(m), ua(m, c, r), cr(t, m.prev, m.next), cr(t, m, f === null ? t.effect.first : f.next), cr(t, f, m), f = m;
        continue;
      }
      for (p = [], g = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = aa(c.next);
      if (c === null)
        continue;
    }
    (m.f & Gn) === 0 && p.push(m), f = m, c = aa(m.next);
  }
  if (t.outrogroups !== null) {
    for (const P of t.outrogroups)
      P.pending.size === 0 && (Ms(t, Wa(P.done)), t.outrogroups?.delete(P));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var Y = [];
    if (u !== void 0)
      for (m of u)
        (m.f & an) === 0 && Y.push(m);
    for (; c !== null; )
      (c.f & an) === 0 && c !== t.fallback && Y.push(c), c = aa(c.next);
    var Z = Y.length;
    if (Z > 0) {
      var H = (a & hl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (y = 0; y < Z; y += 1)
          Y[y].nodes?.a?.measure();
        for (y = 0; y < Z; y += 1)
          Y[y].nodes?.a?.fix();
      }
      du(t, Y, H);
    }
  }
  o && On(() => {
    if (h !== void 0)
      for (m of h)
        m.nodes?.a?.apply();
  });
}
function vu(t, e, r, a, s, o, l, i) {
  var c = (l & sc) !== 0 ? (l & ic) === 0 ? /* @__PURE__ */ qc(r, !1, !1) : Pr(r) : null, u = (l & oc) !== 0 ? Pr(s) : null;
  return {
    v: c,
    i: u,
    e: xn(() => (o(e, c ?? r, u ?? s, i), () => {
      t.delete(a);
    }))
  };
}
function ua(t, e, r) {
  if (t.nodes)
    for (var a = t.nodes.start, s = t.nodes.end, o = e && (e.f & Gn) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function cr(t, e, r) {
  e === null ? t.effect.first = r : e.next = r, r === null ? t.effect.last = e : r.prev = e;
}
function Va(t, e, ...r) {
  var a = new Ys(t);
  xa(() => {
    const s = e() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, fr);
}
const hu = () => performance.now(), tr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => hu(),
  tasks: /* @__PURE__ */ new Set()
};
function Jl() {
  const t = tr.now();
  tr.tasks.forEach((e) => {
    e.c(t) || (tr.tasks.delete(e), e.f());
  }), tr.tasks.size !== 0 && tr.tick(Jl);
}
function pu(t) {
  let e;
  return tr.tasks.size === 0 && tr.tick(Jl), {
    promise: new Promise((r) => {
      tr.tasks.add(e = { c: t, f: r });
    }),
    abort() {
      tr.tasks.delete(e);
    }
  };
}
function Ma(t, e) {
  Jn(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function gu(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Eo(t) {
  const e = {}, r = t.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = gu(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const _u = (t) => t;
function bu(t, e, r) {
  var a = (
    /** @type {Effect} */
    tt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = e()(this.element, { from: o, to: l }, r?.());
        i = Ha(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!t.getAnimations().length) {
        var { position: u, width: f, height: h } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var p = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: p.position,
            width: p.width,
            height: p.height,
            transform: p.transform
          }, p.position = "absolute", p.width = f, p.height = h;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var b = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            p.transform = p.transform ? `${p.transform} ${b}` : b;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function Xr(t, e, r, a) {
  var s = (t & vc) !== 0, o = (t & hc) !== 0, l = s && o, i = (t & pc) !== 0, c = l ? "both" : s ? "in" : "out", u, f = e.inert, h = e.style.overflow, p, g;
  function b() {
    return Jn(() => u ??= r()(e, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var S = {
    is_global: i,
    in() {
      if (e.inert = f, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || p?.abort(), p = Ha(
        e,
        b(),
        g,
        1,
        () => {
          Ma(e, "introstart");
        },
        () => {
          Ma(e, "introend"), p?.abort(), p = u = void 0, e.style.overflow = h;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      e.inert = !0, g = Ha(
        e,
        b(),
        p,
        0,
        () => {
          Ma(e, "outrostart");
        },
        () => {
          Ma(e, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      p?.abort(), g?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    tt
  );
  if ((m.nodes.t ??= []).push(S), s && Es) {
    var y = i;
    if (!y) {
      for (var E = (
        /** @type {Effect | null} */
        m.parent
      ); E && (E.f & fr) !== 0; )
        for (; (E = E.parent) && (E.f & Sn) === 0; )
          ;
      y = !E || (E.f & Or) !== 0;
    }
    y && Zr(() => {
      nn(() => S.in());
    });
  }
}
function Ha(t, e, r, a, s, o) {
  var l = a === 1;
  if (Di(e)) {
    var i, c = !1;
    return On(() => {
      if (!c) {
        var y = e({ direction: l ? "in" : "out" });
        i = Ha(t, y, r, a, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (r?.deactivate(), !e?.duration && !e?.delay)
    return s(), o(), {
      abort: rn,
      deactivate: rn,
      reset: rn,
      t: () => a
    };
  const { delay: u = 0, css: f, tick: h, easing: p = _u } = e;
  var g = [];
  if (l && r === void 0 && (h && h(0, 1), f)) {
    var b = Eo(f(0, 1));
    g.push(b, b);
  }
  var S = () => 1 - a, m = t.animate(g, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = r?.t() ?? 1 - a;
    r?.abort();
    var E = a - y, R = (
      /** @type {number} */
      e.duration * Math.abs(E)
    ), M = [];
    if (R > 0) {
      var O = !1;
      if (f)
        for (var F = Math.ceil(R / 16.666666666666668), Y = 0; Y <= F; Y += 1) {
          var Z = y + E * p(Y / F), H = Eo(f(Z, 1 - Z));
          M.push(H), O ||= H.overflow === "hidden";
        }
      O && (t.style.overflow = "hidden"), S = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + E * p(P / R);
      }, h && pu(() => {
        if (m.playState !== "running") return !1;
        var P = S();
        return h(P, 1 - P), !0;
      });
    }
    m = t.animate(M, { duration: R, fill: "forwards" }), m.onfinish = () => {
      S = () => a, h?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = rn);
    },
    deactivate: () => {
      o = rn;
    },
    reset: () => {
      a === 0 && h?.(1, 0);
    },
    t: () => S()
  };
}
function Ut(t, e, r) {
  Zr(() => {
    var a = nn(() => e(t, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Zl(t) {
  var e, r, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (r = Zl(t[e])) && (a && (a += " "), a += r);
  } else for (r in t) t[r] && (a && (a += " "), a += r);
  return a;
}
function mu() {
  for (var t, e, r = 0, a = "", s = arguments.length; r < s; r++) (t = arguments[r]) && (e = Zl(t)) && (a && (a += " "), a += e);
  return a;
}
function Ws(t) {
  return typeof t == "object" ? mu(t) : t ?? "";
}
const To = [...` 	
\r\f \v\uFEFF`];
function wu(t, e, r) {
  var a = t == null ? "" : "" + t;
  if (e && (a = a ? a + " " + e : e), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || To.includes(a[l - 1])) && (i === a.length || To.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Mo(t, e = !1) {
  var r = e ? " !important;" : ";", a = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function yu(t, e) {
  if (e) {
    var r = "", a, s;
    return Array.isArray(e) ? (a = e[0], s = e[1]) : a = e, a && (r += Mo(a)), s && (r += Mo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(t);
}
function Oe(t, e, r, a, s, o) {
  var l = (
    /** @type {any} */
    t[bs]
  );
  if (l !== r || l === void 0) {
    var i = wu(r, a, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[bs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function es(t, e = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    e[s] !== o && (r[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, a));
  }
}
function kt(t, e, r, a) {
  var s = (
    /** @type {any} */
    t[ms]
  );
  if (s !== e) {
    var o = yu(e, a);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[ms] = e;
  } else a && (Array.isArray(a) ? (es(t, r?.[0], a[0]), es(t, r?.[1], a[1], "important")) : es(t, r, a));
  return a;
}
function da(t, e, r = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!zs(e))
      return mc();
    for (var a of t.options)
      a.selected = e.includes(Ao(a));
    return;
  }
  for (a of t.options) {
    var s = Ao(a);
    if (Kc(s, e)) {
      a.selected = !0;
      return;
    }
  }
  (!r || e !== void 0) && (t.selectedIndex = -1);
}
function Aa(t) {
  var e = new MutationObserver(() => {
    "__value" in t && da(t, t.__value);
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
  }), ya(() => {
    e.disconnect();
  });
}
function Ao(t) {
  return "__value" in t ? t.__value : t.value;
}
const xu = Symbol("is custom element"), ku = Symbol("is html"), Su = Wi ? "progress" : "PROGRESS";
function jr(t, e) {
  var r = Gs(t);
  r.value === (r.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== Su) || (t.value = e ?? "");
}
function Eu(t, e) {
  var r = Gs(t);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function ue(t, e, r, a) {
  var s = Gs(t);
  s[e] !== (s[e] = r) && (e === "loading" && (t[Yi] = r), r == null ? t.removeAttribute(e) : typeof r != "string" && Tu(t).includes(e) ? t[e] = r : t.setAttribute(e, r));
}
function Gs(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[vl] ??= {
      [xu]: t.nodeName.includes("-"),
      [ku]: t.namespaceURI === _c
    }
  );
}
var Ro = /* @__PURE__ */ new Map();
function Tu(t) {
  var e = t.getAttribute("is") || t.nodeName, r = Ro.get(e);
  if (r) return r;
  Ro.set(e, r = []);
  for (var a, s = t, o = Element.prototype; o !== s; ) {
    a = zi(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ul(s);
  }
  return r;
}
function Ql(t, e, r = e) {
  var a = /* @__PURE__ */ new WeakSet();
  Mc(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = ts(t) ? ns(o) : o, r(o), $e !== null && a.add($e), await hr(), o !== (o = e())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var u = t.value.length;
        l === i && i === c && u > c ? (t.selectionStart = u, t.selectionEnd = u) : (t.selectionStart = l, t.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  nn(e) == null && t.value && (r(ts(t) ? ns(t.value) : t.value), $e !== null && a.add($e)), Xa(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        $e
      );
      if (a.has(o))
        return;
    }
    ts(t) && s === ns(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function ts(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function ns(t) {
  return t === "" ? null : +t;
}
class Xs {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #r;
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
      s.delete(r), s.size === 0 && (this.#e.delete(e), this.#r.unobserve(e));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var r of e) {
          Xs.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var Mu = /* @__PURE__ */ new Xs({
  box: "border-box"
});
function Cr(t, e, r) {
  var a = Mu.observe(t, () => r(t[e]));
  Zr(() => (nn(() => r(t[e])), a));
}
function rs(t, e) {
  return t === e || t?.[Er] === e;
}
function hn(t = {}, e, r, a) {
  var s = (
    /** @type {ComponentContext} */
    Qt.r
  ), o = (
    /** @type {Effect} */
    tt
  );
  return Zr(() => {
    var l, i;
    return Xa(() => {
      l = i, i = [], nn(() => {
        rs(r(...i), t) || (e(t, ...i), l && rs(r(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & _s; )
        c = c.parent;
      const u = () => {
        i && rs(r(...i), t) && e(null, ...i);
      }, f = c.teardown;
      c.teardown = () => {
        u(), f?.();
      };
    };
  }), t;
}
function Au(t, e, r = e) {
  var a = t === "x", s = () => Jn(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Xa(() => {
    var u = e();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Zr(s), ya(() => {
    removeEventListener("scroll", s);
  });
}
function $l(t, e) {
  Tc(window, ["resize"], () => Jn(() => e(window[t])));
}
function oe(t, e, r, a) {
  var s = !0, o = (r & dc) !== 0, l = (r & fc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), f = () => l && s ? (u ??= /* @__PURE__ */ ga(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? nn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let h;
  if (o) {
    var p = Er in t || Ui in t;
    h = Dr(t, e)?.set ?? (p && e in t ? (M) => t[e] = M : void 0);
  }
  var g, b = !1;
  o ? [g, b] = Sc(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && a !== void 0 && (g = f(), h && (ec(), h(g)));
  var S;
  if (S = () => {
    var M = (
      /** @type {V} */
      t[e]
    );
    return M === void 0 ? f() : (c = !0, M);
  }, (r & uc) === 0)
    return S;
  if (h) {
    var m = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(M, O) {
        return arguments.length > 0 ? ((!O || m || b) && h(O ? S() : M), M) : S();
      })
    );
  }
  var y = !1, E = ((r & cc) !== 0 ? ga : Fs)(() => (y = !1, S()));
  o && n(E);
  var R = (
    /** @type {Effect} */
    tt
  );
  return (
    /** @type {() => V} */
    (function(M, O) {
      if (arguments.length > 0) {
        const F = O ? n(E) : o ? ht(M) : M;
        return _(E, F), y = !0, i !== void 0 && (i = F), M;
      }
      return sr && y || (R.f & vn) !== 0 ? E.v : n(E);
    })
  );
}
function pn(t) {
  Qt === null && Gi(), mt(() => {
    const e = nn(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
const Ru = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ru);
function Pu(t) {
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
async function Un(t, e = {}) {
  const r = await fetch(t + Pu(e));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${t} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function _r(t, e) {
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
function Po(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Et = {
  // --- reads
  photos: (t) => Un("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Un("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => Un("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => Un("/api/triage/counts", { ...Po(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Un("/api/triage/files"),
  screen: (t, e = {}) => Un("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Un("/api/triage/tree", { path: t }),
  page: (t, e, r = 500) => Un("/api/triage/page", { ...Po(t), limit: r, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Un("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => _r("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => _r("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => _r("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => _r("/api/triage/override", { sha256: t, decision: e }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => _r("/api/stack", t),
  // --- the two surfaces that leave the process
  revealPhoto: (t) => _r("/api/reveal", { id: t }),
  revealOrigin: (t) => _r("/api/reveal", { origin: t }),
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
  rebuildStatus: () => Un("/api/triage/rebuild")
};
function Cu() {
  let t = 0, e = 0;
  return async function(a) {
    const s = ++t, o = await a();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Ou(t, e) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => t(...s), e);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), t(...s);
  }, a;
}
const Co = ["B", "KB", "MB", "GB", "TB"];
function gn(t) {
  let e = Number(t) || 0, r = 0;
  for (; e >= 1e3 && r < Co.length - 1; )
    e /= 1e3, r++;
  return `${e < 10 && r > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${Co[r]}`;
}
function et(t) {
  return (Number(t) || 0).toLocaleString();
}
function Br(t, e = "long") {
  const [r, a, s] = t.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: e === "long" ? "long" : "short",
    day: "numeric",
    month: e === "long" ? "long" : "short",
    year: "numeric"
  });
}
async function Qn(t, e) {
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
const Oo = 2e3, yn = {
  status: () => Qn(""),
  drives: () => Qn("/drives"),
  shots: () => Qn("/shots"),
  pick: () => Qn("/pick", {}),
  scan: (t) => Qn("/scan", t === void 0 ? {} : { source: t }),
  add: () => Qn("/add", {}),
  stop: () => Qn("/stop", {}),
  drop: () => Qn("/drop", {}),
  choose: async (t, e) => {
    for (let r = 0; r < e.length; r += Oo)
      await Qn("/choose", { [t]: e.slice(r, r + Oo) });
  }
}, As = (t) => `/api/import/t/${t.s}.webp`, Lu = (t) => `/api/import/p/${t.s}.webp`, Nu = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ka = (t) => Nu[t.hint], ei = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Rs = (t) => t ? Br(t) : "No reliable date";
function ju(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function Ja(t, e = 46) {
  if (t.length <= e) return t;
  const r = t.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= e; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Ps = (t, e, r = e + "s") => `${et(t)} ${t === 1 ? e : r}`, Cs = (t, e) => [t && Ps(t, "photo"), e && Ps(e, "video")].filter(Boolean).join(" and "), Os = "http://www.w3.org/2000/svg", yr = {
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
}, nr = {
  ...yr,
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
}, zu = [
  { dark: "tint", light: "tintLight", base: yr },
  { dark: "sheet", light: "sheetLight", base: nr },
  { dark: "control", light: "controlLight", base: nr },
  { dark: "ink", light: "inkLight", base: nr },
  { dark: "tally", light: "tallyLight", base: nr },
  { dark: "tallyInk", light: "tallyInkLight", base: nr }
], Ls = /* @__PURE__ */ new Set();
let Cn = { ...nr };
function Iu() {
  return Cn;
}
function as(t) {
  Cn = qu(t), Vs();
  for (const e of Ls) e(Cn);
  return Cn;
}
function Fu(t) {
  return Ls.add(t), () => Ls.delete(t);
}
function fa(t, e) {
  const r = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(r) ? r : e;
}
function Du(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: Yt(fa(t.r, e.r), 0, 255),
    g: Yt(fa(t.g, e.g), 0, 255),
    b: Yt(fa(t.b, e.b), 0, 255),
    a: Yt(fa(t.a, e.a), 0, 1)
  };
}
function qu(t) {
  const e = t && typeof t == "object" ? t : {}, r = {};
  for (const [a, s] of Object.entries(nr))
    typeof s == "boolean" ? r[a] = e[a] === void 0 ? s : !!e[a] : typeof s == "object" ? r[a] = Du(e[a], s) : r[a] = fa(e[a], s);
  return r;
}
function mn({ r: t, g: e, b: r, a }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(r)}, ${Rt(a, 3)})`;
}
function Rt(t, e = 2) {
  const r = 10 ** e;
  return Math.round(t * r) / r;
}
function Lo(t, e) {
  const r = 0.4 + Yt(t, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - Yt(e, 0, 100) / 100) };
}
function No(t, e) {
  const r = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? Yt(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return Yt(o ** (0.1 + Yt(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Bu = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Hu(t, e, r) {
  const a = Yt(r.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, f = [];
  for (let g = 0; g <= u; g++) {
    const b = g / u * (Math.PI / 2);
    f.push([l * Math.cos(b) ** (2 / a), l * Math.sin(b) ** (2 / a)]);
  }
  const h = [], p = (g, b, S, m) => {
    let y = Math.atan2(g, -b);
    y < 0 && (y += Math.PI * 2);
    let E = Math.atan2(m, S);
    E < 0 && (E += Math.PI * 2);
    const R = Rt(No(E, r), 3);
    h.push(`rgba(255, 255, 255, ${R}) ${Rt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  p(0, -o, 0, 1);
  for (const [g, b, S] of Bu)
    for (let m = 0; m <= u; m++) {
      const [y, E] = f[S ? u - m : m];
      p(g * (i + y), b * (c + E), g * y ** (a - 1), -b * E ** (a - 1));
    }
  return h.push(`rgba(255, 255, 255, ${Rt(No(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function Vs() {
  const t = Cn, e = document.documentElement.style, r = Lo(t.refFresnelRange, t.refFresnelHardness), a = Lo(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${Rt(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${Rt(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", mn(t.tint)), e.setProperty("--glass-tint-light", mn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", mn(t.sheet)), e.setProperty("--glass-tint-sheet-light", mn(t.sheetLight)), e.setProperty("--glass-ctl-dark", mn(t.control)), e.setProperty("--glass-ctl-light", mn(t.controlLight)), e.setProperty("--glass-text-dark", mn(t.ink)), e.setProperty("--glass-text-light", mn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", mn(t.tally)), e.setProperty("--glass-tint-tally-light", mn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", mn(t.tallyInk)), e.setProperty("--glass-text-tally-light", mn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${Rt(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${Rt(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${Rt(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${Rt(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${Rt(t.shadowX)}px ${Rt(-t.shadowY)}px ${Rt(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String(Rt(Yt(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${Rt(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String(Rt(Math.log2(Yt(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${Rt(r.width)}px`), e.setProperty("--glass-fresnel-blur", `${Rt(r.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Rt(Yt(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${Rt(a.width)}px`), e.setProperty("--glass-glare-blur", `${Rt(a.blur)}px`);
}
function Yt(t, e, r) {
  return t < e ? e : t > r ? r : t;
}
function Ku(t, e, r, a, s, o) {
  const l = Math.abs(t) - r + s, i = Math.abs(e) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), f = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + f - s;
}
function Uu(t, e, r) {
  const a = t / 2, s = e / 2, o = Yt(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (p, g) => Ku(p - a, g - s, a, s, l, o), f = 256, h = new Float32Array(f + 1);
  for (let p = 0; p <= f; p++) {
    const g = 1 - p / f, b = Math.asin(Yt(g * g, 0, 1)), S = Math.asin(Yt(Math.sin(b) / c, 0, 1));
    h[p] = Math.tan(b - S) * i;
  }
  return (p, g) => {
    const b = -u(p, g);
    if (b < 0 || b >= i) return null;
    const S = h[Math.round(b / i * f)];
    if (S === 0) return null;
    const m = 0.75, y = u(p + m, g) - u(p - m, g), E = u(p, g + m) - u(p, g - m), R = Math.hypot(y, E);
    if (R === 0) return null;
    const M = -S / R;
    return { dx: y * M, dy: E * M };
  };
}
function Yu(t, e, r) {
  const a = document.createElement("canvas");
  a.width = t, a.height = e;
  const s = a.getContext("2d", { willReadFrequently: !0 }), o = s.createImageData(t, e), l = o.data, i = t * e, c = new Float32Array(i), u = new Float32Array(i);
  let f = 0;
  for (let p = 0; p < e; p++)
    for (let g = 0; g < t; g++) {
      const b = r(g + 0.5, p + 0.5);
      if (!b) continue;
      const S = p * t + g;
      c[S] = b.dx, u[S] = b.dy;
      const m = Math.hypot(b.dx, b.dy);
      m > f && (f = m);
    }
  const h = f > 0 ? 127 / f : 0;
  for (let p = 0; p < i; p++) {
    const g = p * 4;
    l[g] = 128 + Yt(Math.round(c[p] * h), -127, 127), l[g + 1] = 128 + Yt(Math.round(u[p] * h), -127, 127), l[g + 2] = 128, l[g + 3] = 255;
  }
  return s.putImageData(o, 0, 0), { url: a.toDataURL(), scale: f * 2 };
}
const ss = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function os(t, e, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Rt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${r}"/>`;
}
let sa = null, Wu = 0;
function Gu() {
  if (sa) return sa;
  const t = document.createElementNS(Os, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), sa = document.createElementNS(Os, "defs"), t.appendChild(sa), document.body.appendChild(t), sa;
}
function Wt(t) {
  const e = `glass-refract-${++Wu}`, r = document.createElementNS(Os, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Gu().appendChild(r);
  let a = 0, s = 0, o = 0, l = 0;
  const i = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, u = "";
  function f() {
    t.style.setProperty("--glass-pre", Cn.blurEdge ? "" : u), t.style.setProperty("--glass-post", Cn.blurEdge ? u : "");
  }
  function h() {
    const y = getComputedStyle(t).getPropertyValue("--glass-radius").trim();
    return y.endsWith("px") ? { ...Cn, shapeRadius: Number.parseFloat(y) } : Cn;
  }
  function p() {
    a < 2 || s < 2 || t.style.setProperty("--glass-glare", Hu(a, s, h()));
  }
  function g() {
    if (a < 2 || s < 2) return;
    const y = h(), E = Yu(a, s, Uu(a, s, y)), R = y.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + os(E.scale * (1 + R), ss[0], "r") + os(E.scale, ss[1], "g") + os(E.scale * (1 - R), ss[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${e}-${++o}`, u = `url(#${r.id})`, f(), getComputedStyle(t).backdropFilter.includes("url(") || (u = "", f()), c = i.map((M) => Cn[M]).join(" ");
  }
  function b() {
    l || (l = requestAnimationFrame(() => {
      l = 0, g();
    }));
  }
  const S = new ResizeObserver(([y]) => {
    const E = y.borderBoxSize?.[0], R = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(y.contentRect.width), h: Math.round(y.contentRect.height) };
    R.w === a && R.h === s || (a = R.w, s = R.h, p(), b());
  });
  S.observe(t);
  const m = Fu(() => {
    p(), i.map((y) => Cn[y]).join(" ") !== c ? b() : f();
  });
  return {
    destroy() {
      l && cancelAnimationFrame(l), m(), S.disconnect(), r.remove(), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var Xu = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Vu = /* @__PURE__ */ A("<section><!> <!></section>");
function Js(t, e) {
  let r = oe(e, "title", 3, ""), a = oe(e, "middle", 3, !1);
  var s = Vu();
  let o;
  var l = d(s);
  {
    var i = (u) => {
      var f = Xu(), h = d(f);
      j(() => C(h, r())), w(u, f);
    };
    X(l, (u) => {
      r() && u(i);
    });
  }
  var c = v(l, 2);
  Va(c, () => e.children), Ut(s, (u) => Wt?.(u)), j(() => o = Oe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), w(t, s);
}
var Ju = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), Zu = /* @__PURE__ */ _n('<path d="m15 25 6.5 6.5L34 18"></path>'), Qu = /* @__PURE__ */ _n('<path d="M24 14v13M24 33.5v.1"></path>'), $u = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), ed = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), td = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), nd = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), rd = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), ad = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), sd = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function od(t, e) {
  dt(e, !0);
  const r = (i) => {
    var c = Ju(), u = d(c);
    j(
      (f) => {
        ue(c, "title", e.batch.source), C(u, f);
      },
      [() => Ja(e.batch.source)]
    ), w(i, c);
  }, a = /* @__PURE__ */ D(() => e.batch.summary), s = /* @__PURE__ */ D(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ D(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ D(() => [
    [
      "Added",
      Cs(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && gn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && et(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && et(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && et(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && et(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && et(n(s))
    ]
  ].filter((i) => i[1]));
  Js(t, {
    middle: !0,
    children: (i, c) => {
      var u = sd(), f = Be(u);
      let h;
      var p = v(d(f));
      {
        var g = (Z) => {
          var H = Zu();
          w(Z, H);
        }, b = (Z) => {
          var H = Qu();
          w(Z, H);
        };
        X(p, (Z) => {
          n(a).complete ? Z(g) : Z(b, -1);
        });
      }
      var S = v(f, 2);
      {
        var m = (Z) => {
          var H = $u(), P = v(Be(H), 2), B = v(d(P));
          r(B), w(Z, H);
        }, y = (Z) => {
          var H = ed(), P = v(Be(H), 2), B = d(P);
          r(B), w(Z, H);
        }, E = (Z) => {
          var H = rd(), P = v(Be(H), 2), B = d(P), U = v(B);
          r(U);
          var G = v(U), ne = v(P, 2), ye = d(ne);
          st(ye, 17, () => n(a).problems, (te) => te.name + te.why, (te, we) => {
            var de = td(), se = d(de), ce = d(se), N = v(se, 2), ae = d(N);
            j(() => {
              C(ce, n(we).name), C(ae, n(we).why);
            }), w(te, de);
          });
          var ve = v(ye, 2);
          {
            var le = (te) => {
              var we = nd(), de = d(we);
              j((se) => C(de, `and ${se ?? ""} more`), [
                () => et(n(a).problem_count - n(a).problems.length)
              ]), w(te, we);
            };
            X(ve, (te) => {
              n(a).problem_count > n(a).problems.length && te(le);
            });
          }
          j(
            (te) => {
              C(B, `${te ?? ""} in `), C(G, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ps(n(a).problem_count, "file")]
          ), w(Z, H);
        };
        X(S, (Z) => {
          n(a).complete ? Z(m) : n(a).checked ? Z(E, -1) : Z(y, 1);
        });
      }
      var R = v(S, 2);
      st(R, 21, () => n(l), ([Z, H]) => Z, (Z, H) => {
        var P = /* @__PURE__ */ D(() => Sr(n(H), 2));
        let B = () => n(P)[0], U = () => n(P)[1];
        var G = ad(), ne = d(G), ye = d(ne), ve = v(ne), le = d(ve);
        j(() => {
          C(ye, B()), C(le, U());
        }), w(Z, G);
      });
      var M = v(R, 2), O = d(M), F = v(O, 2), Y = d(F);
      j(() => {
        h = Oe(f, 0, "mark svelte-7wjaef", null, h, { bad: !n(a).complete }), C(Y, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), J("click", O, function(...Z) {
        e.onread?.apply(this, Z);
      }), J("click", F, () => {
        e.onread(), location.assign("/");
      }), w(i, u);
    },
    $$slots: { default: !0 }
  }), ft();
}
wt(["click"]);
const ld = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ti(t) {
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
  const o = oa(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = ld[t.key] ?? [];
    if (!c) return;
    const f = e.closest("[data-row]");
    if (f && c === "x") i = oa(f)[oa(f).indexOf(e) + u];
    else if (f) {
      const h = oa(f);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...r.querySelectorAll("[data-col]")], p = h[h.indexOf(s) + u], g = p ? oa(p) : [];
      i = g.find((b) => b.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function oa(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ua(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function jo(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var id = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), cd = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ni(t, e) {
  dt(e, !0);
  let r = oe(e, "items", 19, () => []), a = oe(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
  mt(() => {
    _(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), pn(() => {
    const f = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && f?.focus({ preventScroll: !0 });
    };
  });
  function i(f) {
    a()(), f.run();
  }
  var c = cd();
  Ct("pointerdown", Zt, (f) => n(s) && !n(s).contains(f.target) && a()()), Ct("scroll", Zt, () => a()()), Ct("blur", Zt, () => a()()), Ct("keydown", Zt, (f) => (f.key === "Escape" || f.key === "Tab") && a()());
  let u;
  st(c, 21, r, (f) => f.label, (f, h) => {
    var p = id(), g = d(p), b = d(g);
    j(() => C(b, n(h).label)), J("click", p, () => i(n(h))), w(f, p);
  }), hn(c, (f) => _(s, f), () => n(s)), Ut(c, (f) => Wt?.(f)), j(() => u = kt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), J("keydown", c, function(...f) {
    ti?.apply(this, f);
  }), J("contextmenu", c, (f) => f.preventDefault()), Xr(1, c, () => Ua, () => ({ duration: 140 })), Xr(2, c, () => Ua, () => ({ duration: 90 })), w(t, c), ft();
}
wt(["keydown", "contextmenu", "click"]);
var ud = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), dd = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ls(t, e) {
  dt(e, !0);
  let r = oe(e, "no", 3, "Keep reviewing"), a = oe(e, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  mt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = dd(), l = d(o), i = d(l), c = d(i), u = v(i, 2);
  Va(u, () => e.children);
  var f = v(u, 2), h = d(f);
  {
    var p = (m) => {
      var y = ud(), E = d(y);
      j(() => C(E, r())), J("click", y, function(...R) {
        e.onno?.apply(this, R);
      }), w(m, y);
    };
    X(h, (m) => {
      r() && m(p);
    });
  }
  var g = v(h, 2);
  let b;
  var S = d(g);
  Ut(o, (m) => Wt?.(m)), hn(o, (m) => _(s, m), () => n(s)), j(() => {
    ue(o, "aria-label", e.title), C(c, e.title), b = Oe(g, 1, "menu svelte-boz1c", null, b, { go: !a(), lasting: a() }), C(S, e.yes);
  }), Ct("cancel", o, (m) => {
    m.preventDefault(), e.onno();
  }), J("click", o, (m) => m.target === n(s) && e.onno()), J("keydown", o, (m) => m.stopPropagation()), J("click", g, function(...m) {
    e.onyes?.apply(this, m);
  }), w(t, o), ft();
}
wt(["click", "keydown"]);
const br = 236, fd = 300, Ir = 6, Na = 8, Ns = 12, vd = 42, zo = 58, ri = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function ai(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((r, a) => {
    e.has(r.g) || e.set(r.g, { g: r.g, day: ei(r), items: [], twins: [] });
    const s = e.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...e.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function hd(t, e) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Io(r, s, a, e)), s = [];
  }, l = ai(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((f) => f.day === i), u = c.flatMap((f) => f.items.flatMap((h) => h.index ?? []));
    r.push({ day: i, top: a, height: zo, indices: u }), a += zo;
    for (const f of c) {
      const h = { unit: f, items: f.items, first: !0, last: !0 };
      if (mr([h], e) < br * 0.8) {
        o();
        const b = [[]];
        for (const m of f.items)
          mr([{ unit: f, items: b.at(-1) }], e) <= br && b.push([]), b.at(-1).push(m);
        const S = mr([{ unit: f, items: b[0] }], e);
        b.forEach((m, y) => {
          const E = y === b.length - 1;
          a = Io(r, [{ unit: f, items: m, first: !y, last: E }], a, e, S);
        });
        continue;
      }
      const p = mr(s, e), g = mr([...s, h], e);
      s.length && g < br && br / g > p / br && o(), s.push(h), mr(s, e) <= br && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Hr = (t) => t.unit.items.length > 1;
function si(t, e) {
  return Hr(t) || Hr(e) ? Ns : Ir;
}
function mr(t, e) {
  let r = e, a = 0;
  return t.forEach((s, o) => {
    r -= Ir * (s.items.length - 1) + (Hr(s) ? Na * 2 : 0), o && (r -= si(t[o - 1], s));
    for (const l of s.items) a += ri(l);
  }), a ? r / a : 1 / 0;
}
function Io(t, e, r, a, s = 0) {
  const o = mr(e, a), l = s ? Math.min(o, s) : o <= fd ? o : br, i = Math.round(l), c = e.some(Hr), { first: u, last: f } = e[0], h = c && u ? vd : 0, p = f ? Na : Ir;
  c && t.at(-1)?.panels?.length === 0 && (r += Ns - Ir);
  const g = [], b = [];
  let S = 0;
  e.forEach((y, E) => {
    E && (S += si(e[E - 1], y));
    const R = Math.round(S);
    if (Hr(y) && (S += Na), y.items.forEach((M, O) => {
      O && (S += Ir);
      const F = Math.round(S);
      S += ri(M) * l, g.push({ index: M.index, twin: M.twin, x: F, y: h, w: Math.round(S) - F, h: i });
    }), Hr(y)) {
      S += Na;
      const { g: M, size: O } = y.unit, F = s ? a : Math.round(S) - R;
      b.push({ g: M, size: O, x: R, w: F, h: h + i + p, label: u, last: f });
    }
  });
  const m = h + i + (c ? p : 0);
  return t.push({ top: r, height: m, tiles: g, panels: b }), r + m + (c ? f ? Ns : 0 : Ir);
}
function pd(t, e, r) {
  const a = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === e));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((f) => f.index === e) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? e;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = a[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function gd(t, e, r) {
  let a = e;
  for (; t[a]?.g === t[e].g; ) a += r;
  if (!t[a]) return e;
  for (; r < 0 && t[a - 1]?.g === t[a].g; ) a -= 1;
  return a;
}
function is(t) {
  return t.reduce((e, r) => (r.score ?? -1e9) > (e.score ?? -1e9) ? r : e);
}
const ja = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, r) => !t.old && !r[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function oi(t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t)
    e.has(r.g) ? e.get(r.g).push(r) : e.set(r.g, [r]);
  return e;
}
const _d = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function Fo(t, e, r, a = oi(e)) {
  const s = e.filter((l) => ja[t].has(l, a, r)), o = ai(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function bd(t) {
  try {
    const e = atob(t), r = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function li(t) {
  try {
    const e = Uint8Array.from(atob(t), (U) => U.charCodeAt(0)), r = e[0] | e[1] << 8 | e[2] << 16, a = e[3] | e[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, f = (a >> 9 & 63) / 63, h = a >> 15, p = Math.max(3, h ? c ? 5 : 7 : a & 7), g = Math.max(3, h ? a & 7 : c ? 5 : 7);
    let b = c ? 6 : 5, S = 0;
    const m = (U, G, ne) => {
      const ye = [];
      for (let ve = 0; ve < G; ve++)
        for (let le = ve ? 0 : 1; le * G < U * (G - ve); le++) {
          const te = e[b + (S >> 1)] >> ((S++ & 1) << 2) & 15;
          ye.push((te / 7.5 - 1) * ne);
        }
      return ye;
    }, y = m(p, g, i), E = m(3, 3, u * 1.25), R = m(3, 3, f * 1.25), M = p / g, O = Math.max(1, Math.round(M > 1 ? 32 : 32 * M)), F = Math.max(1, Math.round(M > 1 ? 32 / M : 32)), Y = document.createElement("canvas");
    Y.width = O, Y.height = F;
    const Z = Y.getContext("2d", { willReadFrequently: !0 }), H = Z.createImageData(O, F), P = [], B = [];
    for (let U = 0, G = 0; U < F; U++)
      for (let ne = 0; ne < O; ne++, G += 4) {
        let ye = s, ve = o, le = l;
        for (let se = 0; se < p; se++) P[se] = Math.cos(Math.PI / O * (ne + 0.5) * se);
        for (let se = 0; se < g; se++) B[se] = Math.cos(Math.PI / F * (U + 0.5) * se);
        for (let se = 0, ce = 0; se < g; se++)
          for (let N = se ? 0 : 1; N * g < p * (g - se); N++, ce++)
            ye += y[ce] * P[N] * B[se] * 2;
        for (let se = 0, ce = 0; se < 3; se++)
          for (let N = se ? 0 : 1; N < 3 - se; N++, ce++) {
            const ae = P[N] * B[se] * 2;
            ve += E[ce] * ae, le += R[ce] * ae;
          }
        const te = ye - 2 / 3 * ve, we = (3 * ye - te + le) / 2, de = we - le;
        H.data[G] = Math.max(0, Math.min(255, Math.round(255 * we))), H.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * de))), H.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * te))), H.data[G + 3] = 255;
      }
    return Z.putImageData(H, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var md = /* @__PURE__ */ A("<span> </span>"), wd = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), yd = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function xd(t, e) {
  dt(e, !0);
  const r = /* @__PURE__ */ D(() => [
    e.best && "Best",
    Ka(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = yd();
  let s, o;
  var l = d(a), i = d(l), c = v(l, 2);
  st(c, 20, () => n(r), (g) => g, (g, b) => {
    var S = md();
    let m;
    var y = d(S);
    j(
      (E) => {
        m = Oe(S, 1, "svelte-1q5l86f", null, m, E), C(y, b);
      },
      [
        () => ({ best: b === "Best", hint: b === Ka(e.shot) })
      ]
    ), w(g, S);
  });
  var u = v(c, 2), f = d(u);
  {
    var h = (g) => {
      var b = Kt("Discard");
      w(g, b);
    }, p = (g) => {
      var b = wd(), S = Be(b), m = d(S);
      j(() => C(m, e.shot.old ? "Turned down before" : "Discarded")), w(g, b);
    };
    X(f, (g) => {
      e.kept ? g(h) : g(p, -1);
    });
  }
  j(
    (g, b) => {
      s = Oe(a, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), ue(a, "data-shot", e.shot.s), ue(a, "data-at", e.box.index), o = kt(a, "", o, g), ue(l, "aria-label", e.shot.files[0]), ue(i, "src", b), ue(u, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${li(e.shot.th)})` : null
      }),
      () => As(e.shot)
    ]
  ), J("contextmenu", a, function(...g) {
    e.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    e.onflip?.apply(this, g);
  }), w(t, a), ft();
}
wt(["contextmenu", "click"]);
const ii = "photos.theme", ci = "dark";
function ui() {
  return document.documentElement.dataset.theme === "light" ? "light" : ci;
}
function kd() {
  const t = localStorage.getItem(ii), e = t === "dark" || t === "light" ? t : ci;
  return document.documentElement.dataset.theme = e, e;
}
function di(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(ii, t), t;
}
var Sd = /* @__PURE__ */ _n('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ed = /* @__PURE__ */ _n('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Td = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function js(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ ee(ht(ui()));
  const a = /* @__PURE__ */ D(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Td(), o = d(s), l = d(o);
  {
    var i = (u) => {
      var f = Sd();
      w(u, f);
    }, c = (u) => {
      var f = Ed();
      w(u, f);
    };
    X(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), J("click", s, () => _(r, di(n(r) === "dark" ? "light" : "dark"), !0)), w(t, s), ft();
}
wt(["click"]);
var Md = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), Ad = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function fi(t, e) {
  dt(e, !0);
  let r = oe(e, "children", 3, void 0), a = oe(e, "wide", 3, !1), s = oe(e, "height", 15, 0);
  var o = Ad();
  let l;
  var i = d(o), c = d(i), u = d(c), f = v(c, 2), h = d(f);
  {
    var p = (m) => {
      var y = jn(), E = Be(y);
      Va(E, r), w(m, y);
    }, g = (m) => {
      var y = Md();
      w(m, y);
    };
    X(h, (m) => {
      r() ? m(p) : m(g, -1);
    });
  }
  var b = v(f, 2), S = d(b);
  js(S, {}), Ut(i, (m) => Wt?.(m)), Zr(() => Cr(i, "clientHeight", s)), j(() => l = Oe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), J("click", u, () => location.assign("/")), w(t, o), ft();
}
wt(["click"]);
var Rd = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Pd = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Cd = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Od = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Ld = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Nd = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), jd = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), zd = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Id = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Fd(t, e) {
  dt(e, !0);
  const r = 15, a = /* @__PURE__ */ D(() => e.members[e.index]), s = /* @__PURE__ */ D(() => n(a).twin ?? e.group.find((W) => W.twin)?.twin), o = /* @__PURE__ */ D(() => {
    const W = e.members.findIndex((ze) => ze.g === n(a).g), be = e.members.filter((ze) => ze.g === n(a).g).length, Ae = be > r ? e.index : W + Math.floor((be - 1) / 2), Ie = Math.max(0, Math.min(Ae - Math.floor(r / 2), e.members.length - r));
    return e.members.slice(Ie, Ie + r).map((ze, Ee) => ({ item: ze, at: Ie + Ee }));
  }), l = /* @__PURE__ */ D(() => e.members.map((W, be) => ({ item: W, at: be })).filter(({ item: W, at: be }) => Math.abs(be - e.index) < 2 || W.g === n(a).g && Math.abs(be - e.index) < 12));
  let i = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(0);
  function u(W) {
    if (!W.w || !W.h) return { w: n(i), h: n(c) };
    const be = Math.min(n(i) / W.w, n(c) / W.h);
    return { w: Math.round(W.w * be), h: Math.round(W.h * be) };
  }
  let f = /* @__PURE__ */ ee(null);
  mt(() => {
    n(f).showModal(), n(f).focus();
  });
  let h = /* @__PURE__ */ ee(null);
  mt(() => {
    e.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var p = Id(), g = d(p), b = d(g), S = d(b), m = v(b, 2), y = d(m), E = v(m, 2);
  {
    var R = (W) => {
      var be = Rd(), Ae = d(be);
      j((Ie) => C(Ae, Ie), [() => Ka(n(a))]), w(W, be);
    }, M = /* @__PURE__ */ D(() => Ka(n(a)));
    X(E, (W) => {
      n(M) && W(R);
    });
  }
  var O = v(E, 4), F = d(O), Y = v(O, 2);
  Ut(Y, (W) => Wt?.(W));
  var Z = v(g, 2), H = d(Z);
  Ut(H, (W) => Wt?.(W));
  var P = v(H, 2);
  let B;
  var U = d(P);
  st(U, 21, () => n(l), ({ item: W, at: be }) => W.s, (W, be) => {
    let Ae = () => n(be).item, Ie = () => n(be).at;
    const ze = /* @__PURE__ */ D(() => u(Ae()));
    var Ee = Pd();
    let Pe, We;
    j(
      (Re, qe) => {
        ue(Ee, "src", Re), Pe = Oe(Ee, 1, "svelte-nogjv9", null, Pe, { now: Ie() === e.index }), We = kt(Ee, "", We, qe);
      },
      [
        () => Lu(Ae()),
        () => ({
          width: `${n(ze).w ?? ""}px`,
          height: `${n(ze).h ?? ""}px`,
          "background-image": `url(${As(Ae()) ?? ""})`
        })
      ]
    ), w(W, Ee);
  });
  var G = v(U, 2);
  {
    var ne = (W) => {
      var be = Cd();
      w(W, be);
    };
    X(G, (W) => {
      n(s) && W(ne);
    });
  }
  var ye = v(P, 2);
  {
    var ve = (W) => {
      const be = /* @__PURE__ */ D(() => u(n(s)));
      var Ae = Od(), Ie = d(Ae), ze = d(Ie);
      let Ee;
      var Pe = v(Ie, 2), We = d(Pe);
      j(
        (Re) => {
          ue(ze, "src", `/d/${n(s).s ?? ""}.webp`), Ee = kt(ze, "", Ee, {
            width: `${n(be).w ?? ""}px`,
            height: `${n(be).h ?? ""}px`
          }), C(We, `Already in your library${Re ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Rs(n(s).t.slice(0, 10))}` : ""
        ]
      ), w(W, Ae);
    };
    X(ye, (W) => {
      n(s) && W(ve);
    });
  }
  var le = v(ye, 2);
  Ut(le, (W) => Wt?.(W));
  var te = v(Z, 2), we = d(te);
  st(we, 21, () => n(o), ({ item: W, at: be }) => W.s, (W, be) => {
    let Ae = () => n(be).item, Ie = () => n(be).at;
    var ze = Ld();
    let Ee;
    var Pe = d(ze);
    j(
      (We) => {
        Ee = Oe(ze, 1, "small svelte-nogjv9", null, Ee, {
          now: Ie() === e.index,
          out: !e.kept[Ae().s],
          linked: Ie() > 0 && e.members[Ie() - 1].g === Ae().g
        }), ue(ze, "aria-label", Ae().files[0]), ue(Pe, "src", We);
      },
      [() => As(Ae())]
    ), J("click", ze, () => e.ongo(Ie() - e.index)), w(W, ze);
  }), hn(we, (W) => _(h, W), () => n(h));
  var de = v(we, 2), se = d(de);
  {
    var ce = (W) => {
      var be = jd(), Ae = d(be);
      {
        var Ie = (Ee) => {
          var Pe = Nd(), We = v(Be(Pe));
          j(() => C(We, ` of ${e.group.length ?? ""}`)), w(Ee, Pe);
        }, ze = (Ee) => {
          var Pe = Kt();
          j((We) => C(Pe, `${We ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(a)) + 1]), w(Ee, Pe);
        };
        X(Ae, (Ee) => {
          e.best ? Ee(Ie) : Ee(ze, -1);
        });
      }
      w(W, be);
    };
    X(se, (W) => {
      e.group.length > 1 && W(ce);
    });
  }
  var N = v(se, 2);
  let ae;
  var xe = d(N), I = v(N, 2), V = d(I), _e = v(V), Te = d(_e), fe = v(I, 2);
  {
    var he = (W) => {
      var be = zd();
      J("click", be, function(...Ae) {
        e.onbest?.apply(this, Ae);
      }), w(W, be);
    };
    X(fe, (W) => {
      e.group.length > 1 && W(he);
    });
  }
  Ut(de, (W) => Wt?.(W)), hn(p, (W) => _(f, W), () => n(f)), j(
    (W, be, Ae, Ie) => {
      ue(p, "aria-label", n(a).files[0]), C(S, W), C(y, `${be ?? ""}${Ae ?? ""} · ${Ie ?? ""}`), C(F, `${e.index + 1} of ${e.members.length ?? ""}`), H.disabled = e.index === 0, B = Oe(P, 1, "svelte-nogjv9", null, B, { out: !e.kept[n(a).s] }), le.disabled = e.index === e.members.length - 1, ae = Oe(N, 1, "state svelte-nogjv9", null, ae, { gone: !e.kept[n(a).s] }), C(xe, e.kept[n(a).s] ? "Keeping" : "Discarded"), C(V, `${e.kept[n(a).s] ? "Discard" : "Keep"} `), C(Te, e.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Rs(ei(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => gn(n(a).bytes)
    ]
  ), Ct("cancel", p, (W) => {
    W.preventDefault(), e.onclose();
  }), Ct("wheel", p, (W) => W.preventDefault()), J("click", Y, function(...W) {
    e.onclose?.apply(this, W);
  }), J("click", H, () => e.ongo(-1)), Cr(U, "clientWidth", (W) => _(i, W)), Cr(U, "clientHeight", (W) => _(c, W)), J("click", le, () => e.ongo(1)), J("click", I, function(...W) {
    e.onflip?.apply(this, W);
  }), w(t, p), ft();
}
wt(["click"]);
var Dd = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), qd = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Bd = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Hd = /* @__PURE__ */ A("<div><!></div>"), Kd = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Ud = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Yd = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Wd = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Gd = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Xd = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Do = /* @__PURE__ */ A("<li> </li>"), Vd = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Jd = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Zd = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Qd = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), $d = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ef = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function tf(t, e) {
  dt(e, !0);
  let r = oe(e, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(ht({})), l = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), f = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), p = !1, g = /* @__PURE__ */ ee(!1), b = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), S = /* @__PURE__ */ ee([]), m = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ ee(0), E = /* @__PURE__ */ ee(0), R = /* @__PURE__ */ ee(800), M = /* @__PURE__ */ ee(56);
  const O = /* @__PURE__ */ D(() => oi(n(s))), F = /* @__PURE__ */ D(() => new Set([...n(O).values()].filter((z) => z.length > 1).map((z) => is(z).s))), Y = /* @__PURE__ */ D(() => hd(n(u), n(y))), Z = /* @__PURE__ */ D(() => n(Y).rows.filter((z) => z.top + z.height > n(E) - a && z.top < n(E) + n(R) + a)), H = /* @__PURE__ */ D(() => {
    const z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const K of n(s))
      n(o)[K.s] ? (z.keeping += 1, z.bytes += K.bytes, K.k === "video" && (z.videos += 1)) : K.old || (z.discarding += 1);
    return z;
  }), P = /* @__PURE__ */ D(() => Cs(n(H).keeping - n(H).videos, n(H).videos)), B = /* @__PURE__ */ D(() => Object.keys(ja).map((z) => [
    z,
    n(s).reduce((K, ge) => K + (ja[z].has(ge, n(O), n(o)) ? 1 : 0), 0)
  ]));
  async function U() {
    try {
      _(s, _d((await yn.shots()).shots)), _(o, Object.fromEntries(n(s).map((z) => [z.s, z.keep])), !0), n(l) ? _(u, Fo(n(c), n(s), n(o))) : await ve(ne.view ?? n(c)), _(l, !0);
    } catch (z) {
      _(i, z.message, !0);
    }
  }
  const G = "photos.import.places";
  let ne = {};
  const ye = () => {
    n(l) && (ne = {
      ...ne,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(ne)));
  };
  pn(() => {
    const z = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    z.of === e.batch.created_at && (ne = z), U();
  });
  async function ve(z) {
    ye();
    const K = z === n(c) && n(l) ? 0 : ne[z] ?? 0;
    _(c, z, !0), _(u, Fo(z, n(s), n(o), n(O))), _(f, 0), _(h, p = !1, !0), await hr(), scrollTo(0, K);
  }
  let le = Promise.resolve();
  function te(z) {
    for (const [K, ge] of z) n(o)[K] = ge;
    le = le.then(async () => {
      try {
        for (const K of [!0, !1]) {
          const ge = z.filter((Fe) => Fe[1] === K).map((Fe) => Fe[0]);
          ge.length && await yn.choose(K ? "keep" : "discard", ge);
        }
        _(i, "");
      } catch (K) {
        await U(), _(i, `That was not saved. ${K.message}`);
      }
    });
  }
  function we(z) {
    const K = z.filter(([ge, Fe]) => n(o)[ge.s] !== Fe).map(([ge, Fe]) => [ge.s, Fe]);
    return K.length ? (_(S, [
      ...n(S),
      K.map(([ge, Fe]) => [ge, !Fe])
    ]), te(K), !0) : !1;
  }
  function de() {
    const z = n(S).at(-1);
    if (!z) return;
    _(S, n(S).slice(0, -1)), te(z);
    const K = n(u).findIndex((ge) => ge.s === z[0][0]);
    K >= 0 && xe(K);
  }
  const se = (z, K) => we(n(O).get(z).map((ge) => [ge, K]));
  function ce(z) {
    const K = is(n(O).get(z));
    we(n(O).get(z).map((ge) => [ge, ge === K])), n(g) && n(u).includes(K) && xe(n(u).indexOf(K));
  }
  function N(z) {
    _(f, z, !0), p = _(g, !0);
  }
  function ae(z) {
    const K = [
      { label: "Open", run: () => N(n(u).indexOf(z)) },
      {
        label: n(o)[z.s] ? "Discard" : "Keep",
        run: () => we([[z, !n(o)[z.s]]])
      }
    ];
    return n(O).get(z.g).length < 2 ? K : [
      ...K,
      {
        label: "Keep only the best alike",
        run: () => ce(z.g)
      },
      { label: "Keep all alike", run: () => se(z.g, !0) },
      { label: "Discard all alike", run: () => se(z.g, !1) }
    ];
  }
  async function xe(z) {
    _(f, Math.min(Math.max(z, 0), n(u).length - 1), !0), _(h, p = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await hr();
    const K = I(n(f));
    if (!K) return;
    const ge = n(M) + 30;
    K.top < scrollY ? scrollTo({ top: K.top - 12 }) : K.top + K.height + ge > scrollY + innerHeight - 90 && scrollTo({ top: K.top + K.height + ge - innerHeight + 90 });
  }
  const I = (z) => n(Y).rows.find((K) => K.tiles?.some((ge) => ge.index === z));
  function V() {
    const z = I(n(f)), K = z && z.top + n(M) + 30 - scrollY;
    return p && z && K + z.height > n(M) && K < innerHeight;
  }
  function _e(z) {
    if (!z.movementX && !z.movementY) return;
    const K = z.target.closest("[data-shot]");
    K && (_(f, Number(K.dataset.at), !0), p = !0, _(h, !1));
  }
  function Te(z) {
    if (n(b) || n(m) || !n(u).length || z.altKey || z.metaKey) return;
    const K = z.key.length === 1 ? z.key.toLowerCase() : z.key, ge = n(u)[n(f)];
    if (z.ctrlKey) {
      if (K !== "z") return;
      de();
    } else if (K === "Escape") _(g, !1);
    else if (K === "?") _(b, "keys");
    else if (K === "u") de();
    else {
      if ((K === "Enter" || K === " ") && z.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (fe.has(K)) {
        if (!n(g) && !V()) xe(W());
        else if (n(g) && (K === "ArrowUp" || K === "ArrowDown"))
          xe(gd(n(u), n(f), K === "ArrowDown" ? 1 : -1));
        else if (K.startsWith("Arrow")) xe(pd(n(Y).rows, n(f), K));
        else if (K === "Enter" || K === " ")
          _(g, !n(g)), _(h, !0);
        else if (K === "a") se(ge.g, !0);
        else if (K === "b") ce(ge.g);
        else if (K === "k") we([[ge, !0]]);
        else if ((K === "x" || K === "Delete") && z.shiftKey) se(ge.g, !1);
        else if (K === "x" || K === "Delete") {
          const Fe = n(o)[ge.s];
          we([[ge, !Fe]]), Fe && n(g) && xe(n(f) + 1);
        }
      } else return;
    }
    !n(g) && !z.ctrlKey && K.length === 1 && _(h, p, !0), z.preventDefault();
  }
  const fe = /* @__PURE__ */ new Set([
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
  function he(z) {
    const K = z.filter((ge) => n(u)[ge].k === "video").length;
    return Cs(z.length - K, K);
  }
  function W() {
    return n(Y).rows.find((K) => K.tiles?.some((ge) => ge.index !== void 0) && K.top >= scrollY)?.tiles.find((K) => K.index !== void 0).index ?? 0;
  }
  function be(z) {
    const K = n(O).get(z.g), ge = K.filter((Je) => n(o)[Je.s]), Fe = z.size < K.length ? `${z.size} of ${K.length} alike` : `${K.length} alike`;
    return {
      several: K.length > 1,
      says: K.length > 1 ? Fe : "Like one you have",
      twin: K.length > 1 && K.some((Je) => Je.twin) ? "and like one you have" : "",
      keeping: ge.length < K.length ? `keeping ${ge.length ? et(ge.length) : "none"}` : "",
      best: ge.length === 1 && ge[0] === is(K),
      all: ge.length === K.length,
      none: !ge.length
    };
  }
  var Ae = ef();
  Ct("keydown", Zt, Te), Ct("pagehide", Zt, ye);
  var Ie = Be(Ae);
  fi(Ie, {
    wide: !0,
    get height() {
      return n(M);
    },
    set height(z) {
      _(M, z, !0);
    },
    children: (z, K) => {
      var ge = jn(), Fe = Be(ge);
      st(Fe, 17, () => n(B), ([Je, re]) => Je, (Je, re) => {
        var me = /* @__PURE__ */ D(() => Sr(n(re), 2));
        let Me = () => n(me)[0], Se = () => n(me)[1];
        var Ne = jn(), Ce = Be(Ne);
        {
          var je = (ke) => {
            var De = Dd();
            let Ue;
            var Ke = d(De), Ze = v(Ke), Ye = d(Ze);
            j(
              (Qe) => {
                Ue = Oe(De, 1, "menu", null, Ue, { on: n(c) === Me() }), ue(De, "aria-pressed", n(c) === Me()), C(Ke, `${ja[Me()].label ?? ""} `), C(Ye, Qe);
              },
              [() => et(Se())]
            ), J("click", De, () => ve(Me())), w(ke, De);
          };
          X(Ce, (ke) => {
            (Se() || Me() === "all" || Me() === n(c)) && ke(je);
          });
        }
        w(Je, Ne);
      }), w(z, ge);
    },
    $$slots: { default: !0 }
  });
  var ze = v(Ie, 2);
  let Ee;
  var Pe = d(ze);
  let We;
  st(Pe, 21, () => n(Z), (z) => z.top, (z, K) => {
    var ge = jn(), Fe = Be(ge);
    {
      var Je = (me) => {
        var Me = Ud();
        let Se;
        var Ne = d(Me);
        st(Ne, 17, () => n(K).panels, (je) => je.x, (je, ke) => {
          var De = Hd();
          let Ue, Ke;
          var Ze = d(De);
          {
            var Ye = (Qe) => {
              const Ge = /* @__PURE__ */ D(() => be(n(ke)));
              var St = Bd(), Mt = Be(St), Lt = d(Mt), _t = d(Lt), qt = v(Lt, 2);
              {
                var Nt = (T) => {
                  var q = Kt();
                  j((k) => C(q, k), [
                    () => [n(Ge).twin, n(Ge).keeping].filter(Boolean).join(", ")
                  ]), w(T, q);
                };
                X(qt, (T) => {
                  n(ke).w > 480 && T(Nt);
                });
              }
              var yt = v(Mt, 2);
              {
                var Xt = (T) => {
                  var q = qd(), k = Be(q), L = v(k, 2), Q = v(L, 2);
                  j(() => {
                    k.disabled = n(Ge).best, L.disabled = n(Ge).all, Q.disabled = n(Ge).none;
                  }), J("click", k, () => ce(n(ke).g)), J("click", L, () => se(n(ke).g, !0)), J("click", Q, () => se(n(ke).g, !1)), w(T, q);
                };
                X(yt, (T) => {
                  n(Ge).several && T(Xt);
                });
              }
              j(() => C(_t, n(Ge).says)), w(Qe, St);
            };
            X(Ze, (Qe) => {
              n(ke).label && Qe(Ye);
            });
          }
          j(() => {
            Ue = Oe(De, 1, "panel svelte-1bn1j5r", null, Ue, { first: n(ke).label, last: n(ke).last }), Ke = kt(De, "", Ke, {
              left: `${n(ke).x ?? ""}px`,
              width: `${n(ke).w ?? ""}px`,
              height: `${n(ke).h ?? ""}px`
            });
          }), w(je, De);
        });
        var Ce = v(Ne, 2);
        st(Ce, 17, () => n(K).tiles, (je) => je.twin ? `twin ${je.x}` : n(u)[je.index].s, (je, ke) => {
          var De = jn(), Ue = Be(De);
          {
            var Ke = (Ye) => {
              var Qe = Kd();
              let Ge;
              var St = d(Qe);
              j(() => {
                Ge = kt(Qe, "", Ge, {
                  left: `${n(ke).x ?? ""}px`,
                  top: `${n(ke).y ?? ""}px`,
                  width: `${n(ke).w ?? ""}px`,
                  height: `${n(ke).h ?? ""}px`
                }), ue(St, "src", `/t/${n(ke).twin.s ?? ""}.webp`);
              }), w(Ye, Qe);
            }, Ze = (Ye) => {
              const Qe = /* @__PURE__ */ D(() => n(u)[n(ke).index]);
              {
                let Ge = /* @__PURE__ */ D(() => n(F).has(n(Qe).s)), St = /* @__PURE__ */ D(() => n(h) && n(f) === n(ke).index);
                xd(Ye, {
                  get shot() {
                    return n(Qe);
                  },
                  get box() {
                    return n(ke);
                  },
                  get kept() {
                    return n(o)[n(Qe).s];
                  },
                  get best() {
                    return n(Ge);
                  },
                  get focused() {
                    return n(St);
                  },
                  onopen: () => N(n(ke).index),
                  onflip: () => we([[n(Qe), !n(o)[n(Qe).s]]]),
                  onmenu: (Mt) => {
                    Mt.preventDefault(), _(f, n(ke).index, !0), _(m, { x: Mt.clientX, y: Mt.clientY, shot: n(Qe) });
                  }
                });
              }
            };
            X(Ue, (Ye) => {
              n(ke).twin ? Ye(Ke) : Ye(Ze, -1);
            });
          }
          w(je, De);
        }), j(() => Se = kt(Me, "", Se, {
          top: `${n(K).top ?? ""}px`,
          height: `${n(K).height ?? ""}px`
        })), w(me, Me);
      }, re = (me) => {
        var Me = Yd();
        let Se;
        var Ne = d(Me), Ce = v(Ne), je = d(Ce);
        j(
          (ke, De) => {
            Se = kt(Me, "", Se, { top: `${n(K).top ?? ""}px` }), C(Ne, `${ke ?? ""} `), C(je, De);
          },
          [
            () => Rs(n(K).day),
            () => he(n(K).indices)
          ]
        ), w(me, Me);
      };
      X(Fe, (me) => {
        n(K).tiles ? me(Je) : me(re, -1);
      });
    }
    w(z, ge);
  });
  var Re = v(Pe, 2);
  {
    var qe = (z) => {
      var K = Wd(), ge = d(K);
      j(() => C(ge, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(z, K);
    };
    X(Re, (z) => {
      n(l) && !n(u).length && z(qe);
    });
  }
  var nt = v(ze, 2);
  {
    var ot = (z) => {
      var K = Xd(), ge = d(K);
      {
        var Fe = (Ye) => {
          var Qe = Gd(), Ge = d(Qe);
          j(() => C(Ge, n(i) || r())), w(Ye, Qe);
        };
        X(ge, (Ye) => {
          (n(i) || r()) && Ye(Fe);
        });
      }
      var Je = v(ge, 2), re = d(Je);
      let me;
      var Me = v(d(re)), Se = d(Me), Ne = v(Me, 4);
      let Ce;
      var je = d(Ne), ke = v(re, 2), De = v(ke, 2), Ue = v(De, 2), Ke = v(Ue, 2), Ze = d(Ke);
      Ut(Je, (Ye) => Wt?.(Ye)), j(
        (Ye, Qe, Ge) => {
          me = kt(re, "", me, Ye), C(Se, Qe), Ce = Oe(Ne, 1, "svelte-1bn1j5r", null, Ce, { some: n(H).discarding }), C(je, Ge), Ue.disabled = !n(S).length, Ke.disabled = !n(l), C(Ze, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${et(n(s).length).length ?? ""}ch` }),
          () => et(n(H).keeping),
          () => et(n(H).discarding)
        ]
      ), J("click", ke, () => _(b, "cancel")), J("click", De, () => _(b, "keys")), J("click", Ue, de), J("click", Ke, () => _(b, "add")), w(z, K);
    };
    X(nt, (z) => {
      (n(l) || n(i)) && z(ot);
    });
  }
  var lt = v(nt, 2);
  {
    var Xe = (z) => {
      {
        let K = /* @__PURE__ */ D(() => ae(n(m).shot));
        ni(z, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(K);
          },
          onclose: () => _(m, null)
        });
      }
    };
    X(lt, (z) => {
      n(m) && z(Xe);
    });
  }
  var pt = v(lt, 2);
  {
    var it = (z) => {
      const K = /* @__PURE__ */ D(() => n(O).get(n(u)[n(f)].g));
      {
        let ge = /* @__PURE__ */ D(() => n(F).has(n(u)[n(f)].s));
        Fd(z, {
          get members() {
            return n(u);
          },
          get index() {
            return n(f);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(ge);
          },
          get group() {
            return n(K);
          },
          ongo: (Fe) => xe(n(f) + Fe),
          onflip: () => we([
            [
              n(u)[n(f)],
              !n(o)[n(u)[n(f)].s]
            ]
          ]),
          onbest: () => ce(n(u)[n(f)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    X(pt, (z) => {
      n(g) && n(u)[n(f)] && z(it);
    });
  }
  var ct = v(pt, 2);
  {
    var Tt = (z) => {
      {
        let K = /* @__PURE__ */ D(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), ge = /* @__PURE__ */ D(() => n(P) ? `Add ${n(P)}` : "Finish");
        ls(z, {
          get title() {
            return n(K);
          },
          get yes() {
            return n(ge);
          },
          onno: () => _(b, ""),
          onyes: async () => {
            _(b, ""), await le, e.onadd();
          },
          children: (Fe, Je) => {
            var re = Vd(), me = d(re);
            {
              var Me = (De) => {
                var Ue = Do(), Ke = d(Ue);
                j((Ze) => C(Ke, `${Ze ?? ""} will be copied into the library.`), [() => gn(n(H).bytes)]), w(De, Ue);
              };
              X(me, (De) => {
                n(P) && De(Me);
              });
            }
            var Se = v(me, 2);
            {
              var Ne = (De) => {
                var Ue = Do(), Ke = d(Ue);
                j((Ze) => C(Ke, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => et(n(H).discarding)]), w(De, Ue);
              };
              X(Se, (De) => {
                n(H).discarding && De(Ne);
              });
            }
            var Ce = v(Se, 2), je = v(d(Ce)), ke = d(je);
            j(
              (De) => {
                ue(je, "title", e.batch.source), C(ke, De);
              },
              [() => Ja(e.batch.source)]
            ), w(Fe, re);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ot = (z) => {
      ls(z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(b, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (K, ge) => {
          var Fe = Jd();
          w(K, Fe);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (z) => {
      ls(z, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(b, ""),
        onyes: () => _(b, ""),
        children: (K, ge) => {
          var Fe = $d(), Je = Be(Fe);
          st(
            Je,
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
            ([re, me]) => re,
            (re, me) => {
              var Me = /* @__PURE__ */ D(() => Sr(me, 2));
              let Se = () => n(Me)[0], Ne = () => n(Me)[1];
              var Ce = Qd(), je = Be(Ce);
              st(je, 20, () => Se().split(" "), (Ue) => Ue, (Ue, Ke) => {
                var Ze = Zd(), Ye = d(Ze);
                j(() => C(Ye, Ke)), w(Ue, Ze);
              });
              var ke = v(je, 2), De = d(ke);
              j(() => C(De, Ne())), w(re, Ce);
            }
          ), w(K, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    X(ct, (z) => {
      n(b) === "add" ? z(Tt) : n(b) === "cancel" ? z(Ot, 1) : n(b) === "keys" && z(Dt, 2);
    });
  }
  j(() => {
    Ee = kt(ze, "", Ee, { "padding-top": `${n(M) + 30}px` }), We = kt(Pe, "", We, { height: `${n(Y).height ?? ""}px` });
  }), Au("y", () => n(E), (z) => _(E, z, !0)), $l("innerHeight", (z) => _(R, z, !0)), J("pointermove", Pe, _e), Cr(Pe, "clientWidth", (z) => _(y, z)), w(t, Ae), ft();
}
wt(["click", "pointermove"]);
var nf = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), rf = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), af = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), sf = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function of(t, e) {
  dt(e, !0);
  let r = oe(e, "error", 3, ""), a = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(void 0);
  async function u() {
    _(s, (await yn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  pn(() => {
    u();
    const p = setInterval(u, 4e3);
    return () => clearInterval(p);
  });
  async function f() {
    _(o, !0), _(i, "");
    try {
      const p = (await yn.pick()).path;
      p && (_(a, p, !0), await hr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (p) {
      _(i, p.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function h(p) {
    _(l, p, !0), _(i, ""), await e.onscan(p), _(l, "");
  }
  Js(t, {
    title: "Where are the new photos?",
    children: (p, g) => {
      var b = sf(), S = v(Be(b), 2);
      st(
        S,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, B) => {
          var U = nf(), G = v(d(U), 2), ne = d(G), ye = d(ne), ve = v(ne, 2), le = d(ve), te = v(G, 2), we = d(te);
          j(
            (de, se) => {
              U.disabled = !!n(l), ue(U, "title", n(B).path), C(ye, n(B).label || "Card"), C(le, `${de ?? ""} · ${se ?? ""} on it`), C(we, n(l) === n(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ja(n(B).path, 40),
              () => gn(n(B).used)
            ]
          ), J("click", U, () => h(n(B).path)), w(P, U);
        },
        (P) => {
          var B = rf(), U = d(B);
          j(() => C(U, n(s) ? "Put a card in and it will show up here." : "")), w(P, B);
        }
      );
      var m = v(S, 2), y = v(d(m), 2), E = d(y);
      kl(E);
      var R = v(E, 2), M = d(R), O = v(R, 2);
      let F;
      var Y = d(O);
      hn(O, (P) => _(c, P), () => n(c));
      var Z = v(m, 2);
      {
        var H = (P) => {
          var B = af(), U = d(B);
          j(() => C(U, n(i) || r())), w(P, B);
        };
        X(Z, (P) => {
          (n(i) || r()) && P(H);
        });
      }
      j(
        (P, B) => {
          ue(E, "title", n(a)), R.disabled = n(o), C(M, n(o) ? "Choosing…" : "Choose…"), F = Oe(O, 1, "menu", null, F, P), O.disabled = B, C(Y, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Ct("submit", m, (P) => {
        P.preventDefault(), h(n(a));
      }), Ql(E, () => n(a), (P) => _(a, P)), J("click", R, f), w(p, b);
    },
    $$slots: { default: !0 }
  }), ft();
}
wt(["click"]);
var lf = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), cf = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), uf = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), df = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), ff = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), vf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), hf = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), pf = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), gf = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), _f = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function bf(t, e) {
  dt(e, !0);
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
  ], s = /* @__PURE__ */ D(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ D(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ D(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ D(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ D(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (b) => n(c) ? gn(b) : et(b), f = /* @__PURE__ */ D(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ D(() => n(f) > 0.05 ? ju(n(l).left) : ""), p = /* @__PURE__ */ D(() => a.filter(([b]) => b === "new" || e.batch?.counts[b])), g = /* @__PURE__ */ D(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let b = /* @__PURE__ */ D(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Js(t, {
      get title() {
        return n(b);
      },
      children: (S, m) => {
        var y = _f(), E = Be(y), R = d(E), M = v(E, 2);
        {
          var O = (F) => {
            var Y = gf(), Z = Be(Y);
            Ts(Z, () => n(i), (de) => {
              var se = lf();
              let ce;
              var N = d(se);
              let ae;
              j(
                (xe) => {
                  ce = Oe(se, 1, "track svelte-1p70u5a", null, ce, { unknown: e.running && !n(f) }), ue(se, "aria-label", r[n(o)[n(i)]]), ue(se, "aria-valuenow", xe), ae = kt(N, "", ae, {
                    width: `${(n(f) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(f) === null ? void 0 : Math.round(n(f) * 100)
                ]
              ), w(de, se);
            });
            var H = v(Z, 2), P = d(H), B = d(P), U = v(P, 2), G = d(U), ne = v(H, 2);
            st(ne, 22, () => n(o), (de) => de, (de, se, ce) => {
              var N = uf();
              let ae;
              var xe = d(N), I = d(xe);
              {
                var V = (Te) => {
                  var fe = cf();
                  w(Te, fe);
                };
                X(I, (Te) => {
                  n(ce) < n(i) && Te(V);
                });
              }
              var _e = v(xe);
              j(() => {
                ue(N, "aria-current", n(ce) === n(i) ? "step" : void 0), ae = Oe(N, 1, "svelte-1p70u5a", null, ae, {
                  done: n(ce) < n(i),
                  now: n(ce) === n(i),
                  still: !e.running
                }), C(_e, ` ${r[se] ?? ""}`);
              }), w(de, N);
            });
            var ye = v(ne, 2);
            {
              var ve = (de) => {
                var se = ff(), ce = d(se), N = d(ce), ae = d(N), xe = v(N), I = d(xe), V = v(ce, 2);
                st(V, 17, () => n(p), ([_e, Te]) => _e, (_e, Te) => {
                  var fe = /* @__PURE__ */ D(() => Sr(n(Te), 2));
                  let he = () => n(fe)[0], W = () => n(fe)[1];
                  var be = df(), Ae = d(be), Ie = d(Ae), ze = v(Ae), Ee = d(ze);
                  j(
                    (Pe) => {
                      Oe(be, 1, Ws(he()), "svelte-1p70u5a"), C(Ie, Pe), C(Ee, W());
                    },
                    [
                      () => e.batch?.files ? et(e.batch.counts[he()] ?? 0) : "–"
                    ]
                  ), w(_e, be);
                }), j(
                  (_e, Te) => {
                    C(ae, _e), C(I, `found${Te ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? et(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${gn(e.batch.bytes)}` : ""
                  ]
                ), w(de, se);
              };
              X(ye, (de) => {
                n(s) || de(ve);
              });
            }
            var le = v(ye, 2);
            {
              var te = (de) => {
                var se = vf(), ce = v(d(se), 2);
                J("click", ce, function(...N) {
                  e.onstop?.apply(this, N);
                }), w(de, se);
              }, we = (de) => {
                var se = pf(), ce = d(se);
                let N;
                var ae = d(ce), xe = v(ce, 2);
                {
                  var I = (_e) => {
                    var Te = hf();
                    J("click", Te, function(...fe) {
                      e.oncancel?.apply(this, fe);
                    }), w(_e, Te);
                  };
                  X(xe, (_e) => {
                    n(s) || _e(I);
                  });
                }
                var V = v(xe, 2);
                j(
                  (_e) => {
                    N = Oe(ce, 1, "svelte-1p70u5a", null, N, _e), C(ae, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), J("click", V, function(..._e) {
                  e.oncontinue?.apply(this, _e);
                }), w(de, se);
              };
              X(le, (de) => {
                e.running ? de(te) : de(we, -1);
              });
            }
            j(
              (de) => {
                C(B, `${de ?? ""} `), C(G, e.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), w(F, Y);
          };
          X(M, (F) => {
            e.running !== "drop" && F(O);
          });
        }
        j(
          (F) => {
            ue(E, "title", e.batch?.source), C(R, `${F ?? ""} `);
          },
          [
            () => e.batch ? Ja(e.batch.source, 72) : ""
          ]
        ), w(S, y);
      },
      $$slots: { default: !0 }
    });
  }
  ft();
}
wt(["click"]);
var mf = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), wf = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), yf = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function xf(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(ht(localStorage.getItem(s)));
  const l = /* @__PURE__ */ D(() => n(r)?.batch ?? null), i = /* @__PURE__ */ D(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      _(r, await yn.status(), !0), _(a, "");
    } catch (S) {
      _(a, S.message, !0);
    }
  }
  async function u(S) {
    try {
      await S(), await c();
    } catch (m) {
      await c(), _(a, m.message, !0);
    }
  }
  mt(() => {
    const S = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = S ? `${S}…` : m ?? "Add photos";
  }), pn(() => {
    let S = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), S = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(S);
  });
  function f() {
    _(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = jn(), p = Be(h);
  {
    var g = (S) => {
      {
        let m = /* @__PURE__ */ D(() => n(r).error || n(a));
        tf(S, {
          get batch() {
            return n(l);
          },
          onadd: () => u(yn.add),
          oncancel: () => u(yn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, b = (S) => {
      var m = yf(), y = Be(m);
      fi(y, {});
      var E = v(y, 2), R = d(E);
      {
        var M = (H) => {
          var P = mf(), B = d(P);
          j(() => C(B, n(a) || "Loading…")), w(H, P);
        }, O = (H) => {
          var P = wf();
          w(H, P);
        }, F = (H) => {
          {
            let P = /* @__PURE__ */ D(() => n(a) || n(r).error);
            of(H, {
              onscan: (B) => u(() => yn.scan(B)),
              get error() {
                return n(P);
              }
            });
          }
        }, Y = (H) => {
          od(H, {
            get batch() {
              return n(l);
            },
            onread: f
          });
        }, Z = (H) => {
          {
            let P = /* @__PURE__ */ D(() => n(i) === "start" ? null : n(l)), B = /* @__PURE__ */ D(() => n(a) || n(r).error);
            bf(H, {
              get batch() {
                return n(P);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(B);
              },
              onstop: () => u(yn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? yn.add() : yn.scan()),
              oncancel: () => u(yn.drop)
            });
          }
        };
        X(R, (H) => {
          n(r) === null ? H(M) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? H(F, 2) : n(i) === "done" && !n(r).running ? H(Y, 3) : H(Z, -1) : H(O, 1);
        });
      }
      w(S, m);
    };
    X(p, (S) => {
      n(i) === "review" && !n(r).running ? S(g) : S(b, -1);
    });
  }
  w(t, h), ft();
}
const Vr = "G:\\photos", qo = [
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
      value: e ? `${Vr}\\${e}\\${t.key}` : `${Vr}\\${t.key}`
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
function vi(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const r = t.slice(0, e), a = Vr.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Zs(t, e) {
  const r = e.toLowerCase();
  return t.some((a) => r === a || r.startsWith(a + "\\"));
}
function kf(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Bo = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ya(t) {
  const { column: e, op: r, value: a } = t;
  if (e in Bo)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${Bo[e]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return e === "dir_segment" ? `Every folder named “${a}”` : e === "dir_under" ? `Everything in ${a}` : e === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Sf(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function hi(t, e) {
  if (!e) return null;
  const r = t.find(
    (a) => a.term && a.term.column === e.column && a.term.op === e.op && Sf(a.term.value, e.value)
  );
  return r ? r.decision : null;
}
const Ra = (t, e = rn, r = rn, a = rn, s = rn) => {
  var o = Ef(), l = d(o), i = d(l), c = v(l, 2), u = d(c), f = d(u), h = v(u, 2), p = d(h);
  j(
    (g, b) => {
      Oe(l, 1, Ws(e()), "svelte-1vgp6n7"), C(i, r()), C(f, g), C(p, b);
    },
    [
      () => a() === void 0 ? "…" : et(a()),
      () => a() === void 0 ? "" : gn(s())
    ]
  ), w(t, o);
};
var Ef = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Tf = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Mf(t, e) {
  dt(e, !0);
  let r = oe(e, "counts", 3, null), a = oe(e, "files", 3, null), s = oe(e, "filesAt", 3, null), o = oe(e, "stale", 3, !1), l = oe(e, "busy", 3, !1);
  const i = /* @__PURE__ */ D(() => a() === "loading");
  var c = Tf(), u = d(c);
  let f;
  var h = v(d(u), 2), p = d(h);
  Ra(p, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = v(p, 2);
  Ra(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var b = v(u, 2), S = v(d(b), 2), m = d(S);
  let y;
  var E = d(m);
  Ra(E, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = v(E, 2);
  Ra(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var M = v(m, 2), O = d(M), F = v(S, 2);
  let Y;
  var Z = d(F);
  {
    var H = (G) => {
      var ne = Kt("This can take half a minute.");
      w(G, ne);
    }, P = (G) => {
      var ne = Kt("Rules changed since this count. Recounting can take half a minute.");
      w(G, ne);
    }, B = (G) => {
      var ne = Kt();
      j(() => C(ne, `Saved rules only, counted at ${s() ?? ""}.`)), w(G, ne);
    }, U = (G) => {
      var ne = Kt("Not counted yet.");
      w(G, ne);
    };
    X(Z, (G) => {
      n(i) ? G(H) : o() ? G(P, 1) : a() ? G(B, 2) : G(U, -1);
    });
  }
  j(() => {
    f = Oe(u, 1, "svelte-1vgp6n7", null, f, { busy: l() }), y = Oe(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || n(i) }), M.disabled = n(i), C(O, n(i) ? "Counting…" : "Recount"), Y = Oe(F, 1, "svelte-1vgp6n7", null, Y, { stale: o() });
  }), J("click", M, function(...G) {
    e.onfiles?.apply(this, G);
  }), w(t, c), ft();
}
wt(["click"]);
let Ho = "";
var Af = /* @__PURE__ */ A('<span class="badge"> </span>'), Rf = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Pf = /* @__PURE__ */ A('<button class="link">Clear</button>'), Cf = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Of = /* @__PURE__ */ A('<span class="n"> </span>'), Lf = /* @__PURE__ */ A('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Nf = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), jf = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), zf = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function If(t, e) {
  dt(e, !0);
  let r = oe(e, "dimensions", 19, () => []), a = oe(e, "filters", 19, () => ({})), s = oe(e, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    camera: 2,
    lens: 2,
    ext: 2,
    root: 2,
    orient: 3,
    res: 3,
    size: 3,
    grade: 3,
    gps: 4,
    pair: 4,
    dup: 4,
    dated: 4
  }, i = (O) => {
    const [F, Y] = [
      l[r()[O - 1]?.name],
      l[r()[O].name]
    ];
    return F !== void 0 && Y !== void 0 && F !== Y;
  };
  let c = /* @__PURE__ */ ee(ht(Ho)), u = /* @__PURE__ */ ee("");
  const f = (O) => a()[O] ?? [], h = /* @__PURE__ */ D(() => r().find((O) => O.name === n(c)) ?? r().find((O) => f(O.name).length > 0) ?? r().find((O) => O.options.length > 3) ?? // a list worth a look
  r()[0]), p = /* @__PURE__ */ D(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ D(() => (n(h)?.options ?? []).filter((O) => n(p).every((F) => O.label.toLowerCase().includes(F))));
  function b(O) {
    _(c, Ho = O, !0), _(u, "");
  }
  function S(O) {
    O.key !== "Escape" || !n(u) || (O.preventDefault(), O.stopPropagation(), _(u, ""));
  }
  function m(O) {
    const F = f(n(h).name);
    s()(n(h).name, F.includes(O) ? F.filter((Y) => Y !== O) : [...F, O]);
  }
  var y = zf(), E = d(y);
  st(E, 23, r, (O) => O.name, (O, F, Y, Z) => {
    const H = /* @__PURE__ */ D(() => f(n(F).name).length);
    var P = Rf();
    let B;
    var U = d(P), G = d(U), ne = v(U, 2);
    {
      var ye = (ve) => {
        var le = Af(), te = d(le);
        j(() => C(te, n(H))), w(ve, le);
      };
      X(ne, (ve) => {
        n(H) && ve(ye);
      });
    }
    j(
      (ve) => {
        B = Oe(P, 1, "item kind svelte-19tg5h7", null, B, ve), ue(P, "aria-selected", n(F) === n(h)), ue(P, "data-current", n(F) === n(h)), C(G, n(F).title);
      },
      [
        () => ({
          here: n(F) === n(h),
          starts: i(n(Y))
        })
      ]
    ), J("click", P, () => b(n(F).name)), w(O, P);
  });
  var R = v(E, 2);
  {
    var M = (O) => {
      var F = jf(), Y = d(F), Z = d(Y), H = d(Z), P = v(Z, 2);
      {
        var B = (ve) => {
          var le = Pf();
          J("click", le, () => s()(n(h).name, [])), w(ve, le);
        }, U = /* @__PURE__ */ D(() => f(n(h).name).length);
        X(P, (ve) => {
          n(U) && ve(B);
        });
      }
      var G = v(Y, 2);
      {
        var ne = (ve) => {
          var le = Cf();
          j(() => ue(le, "aria-label", `Search ${n(h).title ?? ""}`)), J("keydown", le, S), Ql(le, () => n(u), (te) => _(u, te)), w(ve, le);
        };
        X(G, (ve) => {
          n(h).options.length > o && ve(ne);
        });
      }
      var ye = v(G, 2);
      st(
        ye,
        21,
        () => n(g),
        (ve) => ve.value,
        (ve, le) => {
          const te = /* @__PURE__ */ D(() => f(n(h).name).includes(n(le).value));
          var we = Lf();
          let de;
          var se = v(d(we), 2), ce = d(se), N = v(se, 2);
          {
            var ae = (xe) => {
              var I = Of(), V = d(I);
              j((_e) => C(V, _e), [() => et(n(le).count)]), w(xe, I);
            };
            X(N, (xe) => {
              n(le).count !== null && xe(ae);
            });
          }
          j(() => {
            de = Oe(we, 1, "item", null, de, { on: n(te) }), ue(we, "aria-checked", n(te)), ue(we, "title", n(le).label), C(ce, n(le).label);
          }), J("click", we, () => m(n(le).value)), w(ve, we);
        },
        (ve) => {
          var le = Nf(), te = d(le);
          j((we) => C(te, we), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), w(ve, le);
        }
      ), j(() => {
        ue(F, "aria-label", n(h).title), C(H, n(h).title);
      }), w(O, F);
    };
    X(R, (O) => {
      n(h) && O(M);
    });
  }
  w(t, y), ft();
}
wt(["click", "keydown"]);
var Ff = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Pa(t, e) {
  dt(e, !0);
  let r = oe(e, "left", 3, 0), a = /* @__PURE__ */ ee(null);
  pn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Ff();
  let o;
  var l = d(s);
  Va(l, () => e.children), hn(s, (i) => _(a, i), () => n(a)), Ut(s, (i) => Wt?.(i)), j(() => {
    ue(s, "aria-label", e.label), o = kt(s, "", o, { left: `${r() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    ti?.apply(this, i);
  }), Xr(1, s, () => Ua, () => ({ duration: 180 })), Xr(2, s, () => Ua, () => ({ duration: 110 })), w(t, s), ft();
}
wt(["keydown"]);
const pi = "photos.stack", Qs = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], cs = { on: !0, look: Qs[0].value, level: null };
function Df(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...cs };
  }
  return e === null || typeof e != "object" ? { ...cs } : {
    on: e.on !== !1,
    look: Qs.some((r) => r.value === e.look) ? e.look : cs.look,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function qf() {
  return Df(localStorage.getItem(pi));
}
function Ko({ on: t, look: e, level: r }) {
  const a = { on: t, look: e, level: r };
  return localStorage.setItem(pi, JSON.stringify(a)), a;
}
function Bf(t, e) {
  return t.level === null || e.some((r) => r.value === t.level) ? t : { ...t, level: null };
}
function Uo(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Hf = /* @__PURE__ */ A('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Kf = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Uf = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Stack together</h2> <div class="segments svelte-qfl0n1" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Yf = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Wf = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="svelte-qfl0n1">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Gf = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Xf = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Vf(t, e) {
  dt(e, !0);
  let r = oe(e, "offered", 3, null), a = oe(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(e, "none", 3, !1), o = oe(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ D(() => r()?.levels ?? []), i = /* @__PURE__ */ D(() => e.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ee(null);
  function u(R) {
    const M = { ...e.stacking, ...R };
    a().photos > 0 ? _(c, M, !0) : o()(M);
  }
  function f(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var h = Xf(), p = d(h), g = v(d(p), 2);
  let b;
  var S = v(p, 2);
  {
    var m = (R) => {
      var M = Wf(), O = Be(M), F = v(d(O), 2);
      st(F, 21, () => Qs, (B) => B.value, (B, U) => {
        var G = Hf();
        let ne;
        var ye = d(G), ve = v(ye);
        j(() => {
          ne = Oe(G, 1, "look svelte-qfl0n1", null, ne, { on: e.stacking.look === n(U).value }), ue(G, "aria-checked", e.stacking.look === n(U).value), Oe(ye, 1, `mini ${n(U).value ?? ""}`, "svelte-qfl0n1"), C(ve, ` ${n(U).label ?? ""}`);
        }), J("click", G, () => o()({ ...e.stacking, look: n(U).value })), w(B, G);
      });
      var Y = v(O, 2);
      {
        var Z = (B) => {
          var U = Uf(), G = v(d(U), 2);
          st(G, 21, () => n(l), (ne) => ne.value, (ne, ye) => {
            var ve = Kf();
            let le;
            var te = d(ve);
            j(() => {
              le = Oe(ve, 1, "segment svelte-qfl0n1", null, le, { on: n(ye).value === n(i) }), ue(ve, "aria-checked", n(ye).value === n(i)), C(te, n(ye).label);
            }), J("click", ve, () => f(n(ye).value)), w(ne, ve);
          }), w(B, U);
        };
        X(Y, (B) => {
          n(l).length && B(Z);
        });
      }
      var H = v(Y, 2);
      {
        var P = (B) => {
          var U = Yf();
          w(B, U);
        };
        X(H, (B) => {
          s() && B(P);
        });
      }
      w(R, M);
    };
    X(S, (R) => {
      e.stacking.on && R(m);
    });
  }
  var y = v(S, 2);
  {
    var E = (R) => {
      var M = Gf(), O = d(M), F = d(O), Y = v(O, 2), Z = d(Y), H = v(Z, 2);
      j(
        (P) => C(F, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => et(a().photos)]
      ), J("click", Z, () => _(c, null)), J("click", H, () => {
        const P = n(c);
        _(c, null), o()(P);
      }), w(R, M);
    };
    X(y, (R) => {
      n(c) && R(E);
    });
  }
  j(() => {
    ue(p, "aria-checked", e.stacking.on), b = Oe(g, 1, "switch svelte-qfl0n1", null, b, { on: e.stacking.on });
  }), J("click", p, () => u({ on: !e.stacking.on })), w(t, h), ft();
}
wt(["click"]);
var Jf = /* @__PURE__ */ A('<span class="badge"> </span>'), Zf = /* @__PURE__ */ A("Filters<!>", 1), Qf = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), $f = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), ev = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="day svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!></div>', 1), tv = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), nv = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), rv = /* @__PURE__ */ A("<div><!> <!></div>"), av = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), sv = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ov = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div>'), lv = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), iv = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), cv = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), uv = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), dv = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), fv = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), vv = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function hv(t, e) {
  dt(e, !0);
  const r = (re, me = rn, Me) => {
    let Se = /* @__PURE__ */ Fs(() => Bi(Me?.(), !1));
    var Ne = Qf();
    let Ce;
    var je = d(Ne);
    {
      var ke = (Ke) => {
        var Ze = Kt();
        j(() => C(Ze, n(we))), w(Ke, Ze);
      }, De = (Ke) => {
        var Ze = Zf(), Ye = v(Be(Ze));
        {
          var Qe = (Ge) => {
            var St = Jf(), Mt = d(St);
            j(() => C(Mt, n(de))), w(Ge, St);
          };
          X(Ye, (Ge) => {
            n(de) && Ge(Qe);
          });
        }
        w(Ke, Ze);
      }, Ue = (Ke) => {
        var Ze = Kt();
        j(() => C(Ze, l().on ? "Stacks" : "Stacks off")), w(Ke, Ze);
      };
      X(je, (Ke) => {
        me() === "sort" ? Ke(ke) : me() === "filters" ? Ke(De, 1) : Ke(Ue, -1);
      });
    }
    j(() => {
      Ce = Oe(Ne, 1, "menu svelte-zne36e", null, Ce, { open: n(P) === me(), on: n(Se) }), ue(Ne, "aria-expanded", n(P) === me());
    }), J("click", Ne, (Ke) => _e(me(), Ke)), w(re, Ne);
  };
  let a = oe(e, "facets", 3, null), s = oe(e, "filters", 19, () => ({})), o = oe(e, "sort", 3, "newest"), l = oe(e, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), i = oe(e, "total", 3, null), c = oe(e, "tiles", 3, null), u = oe(e, "stacked", 3, null), f = oe(e, "loading", 3, !1), h = oe(e, "day", 3, null), p = oe(e, "selecting", 3, !1), g = oe(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(e, "onfilter", 3, () => {
  }), S = oe(e, "onsort", 3, () => {
  }), m = oe(e, "onstack", 3, () => {
  }), y = oe(e, "onclear", 3, () => {
  }), E = oe(e, "onday", 3, () => {
  }), R = oe(e, "onleaveday", 3, () => {
  }), M = oe(e, "onselecting", 3, () => {
  }), O = oe(e, "oncopy", 3, () => {
  }), F = oe(e, "ondeselect", 3, () => {
  }), Y = oe(e, "onstackthese", 3, null), Z = oe(e, "fixing", 3, !1), H = oe(e, "ontriage", 3, () => {
  }), P = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), B = /* @__PURE__ */ ee(null), U = /* @__PURE__ */ ee(0), G = /* @__PURE__ */ ee(null);
  const ne = /* @__PURE__ */ D(() => c() ?? i()), ye = /* @__PURE__ */ D(() => l().on ? u() ?? 0 : 0), ve = ({ options: re }) => re.length > 1 || re.length === 1 && re[0].count < a().total, le = /* @__PURE__ */ D(() => (a()?.dimensions ?? []).filter((re) => ve(re) || s()[re.name]?.length)), te = /* @__PURE__ */ D(() => a()?.sorts ?? []), we = /* @__PURE__ */ D(() => n(te).find((re) => re.value === o())?.label ?? o()), de = /* @__PURE__ */ D(() => Object.values(s()).reduce((re, me) => re + me.length, 0)), se = /* @__PURE__ */ D(() => n(le).flatMap((re) => (s()[re.name] ?? []).map((me) => ({
    dimension: re.name,
    value: me,
    title: re.title,
    label: re.options.find((Me) => Me.value === me)?.label ?? String(me)
  }))));
  function ce(re) {
    b()(re.dimension, s()[re.dimension].filter((me) => me !== re.value));
  }
  let N = /* @__PURE__ */ ee(!1);
  const ae = /* @__PURE__ */ D(() => n(P) === "filters" ? n(N) : n(se).length > 0), xe = { sort: 216, filters: 540, stacks: 304, more: 176 }, I = /* @__PURE__ */ D(() => Math.min(xe[n(P)] ?? 0, n(U))), V = /* @__PURE__ */ D(() => Math.max(0, Math.min((n(G)?.offsetLeft ?? 0) - 12, n(U) - n(I))));
  function _e(re, me) {
    _(G, me.currentTarget, !0), _(N, n(se).length > 0), _(P, n(P) === re ? "" : re, !0);
  }
  function Te() {
    _(P, ""), n(G)?.focus({ preventScroll: !0 });
  }
  function fe(re) {
    re.key === "Escape" && n(P) && Te();
  }
  function he(re) {
    n(P) && !re.target.closest(".popover, [aria-haspopup]") && _(P, "");
  }
  function W(re) {
    n(P) && !re.target.closest(".popover, [aria-haspopup]") && _(P, "");
  }
  mt(() => {
    h()?.day, _(P, "");
  }), pn(() => {
    const re = new ResizeObserver(([me]) => {
      const Me = Math.round(me.borderBoxSize?.[0]?.blockSize ?? me.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Me + "px");
    });
    return re.observe(n(B)), () => {
      re.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = vv();
  Ct("keydown", Zt, fe), Ct("pointerdown", Zt, he), Ct("focusin", Zt, W);
  var Ae = Be(be), Ie = d(Ae), ze = d(Ie);
  let Ee;
  var Pe = d(ze), We = d(Pe), Re = v(Pe, 2), qe = d(Re), nt = v(Re, 2);
  {
    var ot = (re) => {
      var me = $f(), Me = v(Be(me), 2), Se = d(Me), Ne = v(Me, 2), Ce = d(Ne);
      j(
        (je) => {
          C(Se, je), C(Ce, n(ye) === 1 ? "stack" : "stacks");
        },
        [() => et(n(ye))]
      ), w(re, me);
    };
    X(nt, (re) => {
      n(ye) && re(ot);
    });
  }
  Ut(ze, (re) => Wt?.(re));
  var lt = v(Ie, 2), Xe = d(lt);
  let pt;
  var it = d(Xe);
  {
    var ct = (re) => {
      var me = ev(), Me = Be(me), Se = d(Me), Ne = v(Me, 2), Ce = d(Ne), je = v(Ce, 2), ke = d(je), De = v(je, 2), Ue = v(Ne, 2), Ke = d(Ue);
      r(Ke, () => "stacks", () => !l().on);
      var Ze = v(Ke, 2);
      js(Ze, {}), j(
        (Ye, Qe, Ge) => {
          ue(Ce, "title", Ye), Ce.disabled = !h().previous, C(ke, Qe), ue(De, "title", Ge), De.disabled = !h().next;
        },
        [
          () => h().previous ? Br(h().previous) : "No earlier photos",
          () => Br(h().day),
          () => h().next ? Br(h().next) : "No later photos"
        ]
      ), J("click", Se, () => R()()), J("click", Ce, () => E()(h().previous)), J("click", De, () => E()(h().next)), w(re, me);
    }, Tt = (re) => {
      var me = av(), Me = Be(me), Se = d(Me);
      r(Se, () => "sort");
      var Ne = v(Se, 2);
      r(Ne, () => "filters", () => n(de) > 0);
      var Ce = v(Ne, 2);
      r(Ce, () => "stacks", () => !l().on);
      var je = v(Ce, 2);
      let ke;
      var De = v(je, 2);
      {
        var Ue = (Ge) => {
          var St = rv();
          let Mt;
          var Lt = d(St);
          st(Lt, 17, () => n(se), (Nt) => Nt.dimension + " " + Nt.value, (Nt, yt) => {
            var Xt = tv(), T = d(Xt), q = d(T);
            j(() => {
              ue(Xt, "title", `${n(yt).title ?? ""}: ${n(yt).label ?? ""}`), ue(Xt, "aria-label", `Remove ${n(yt).title ?? ""}: ${n(yt).label ?? ""}`), C(q, n(yt).label);
            }), J("click", Xt, () => ce(n(yt))), w(Nt, Xt);
          });
          var _t = v(Lt, 2);
          {
            var qt = (Nt) => {
              var yt = nv();
              J("click", yt, () => y()()), w(Nt, yt);
            };
            X(_t, (Nt) => {
              n(se).length > 1 && Nt(qt);
            });
          }
          j(() => Mt = Oe(St, 1, "chips svelte-zne36e", null, Mt, { waiting: !n(ae) })), w(Ge, St);
        };
        X(De, (Ge) => {
          (n(se).length || n(ae)) && Ge(Ue);
        });
      }
      var Ke = v(Me, 2), Ze = d(Ke);
      js(Ze, {});
      var Ye = v(Ze, 2);
      let Qe;
      j(() => {
        ke = Oe(je, 1, "menu svelte-zne36e", null, ke, { on: p() }), ue(je, "aria-checked", p()), Qe = Oe(Ye, 1, "menu round svelte-zne36e", null, Qe, { open: n(P) === "more" }), ue(Ye, "aria-expanded", n(P) === "more");
      }), J("click", je, () => M()(!p())), J("click", Ye, (Ge) => _e("more", Ge)), w(re, me);
    };
    X(it, (re) => {
      h() ? re(ct) : re(Tt, -1);
    });
  }
  Ut(Xe, (re) => Wt?.(re));
  var Ot = v(Xe, 2);
  {
    var Dt = (re) => {
      Pa(re, {
        label: "Sort",
        get left() {
          return n(V);
        },
        get width() {
          return n(I);
        },
        children: (me, Me) => {
          var Se = ov();
          st(Se, 23, () => n(te), (Ne) => Ne.value, (Ne, Ce, je) => {
            var ke = sv();
            let De;
            var Ue = d(ke), Ke = d(Ue);
            j(() => {
              De = Oe(ke, 1, "item svelte-zne36e", null, De, {
                pair: n(je) > 0 && n(je) % 2 === 0,
                on: n(Ce).value === o()
              }), ue(ke, "aria-checked", n(Ce).value === o()), ue(ke, "data-current", n(Ce).value === o()), C(Ke, n(Ce).label);
            }), J("click", ke, () => {
              S()(n(Ce).value), Te();
            }), w(Ne, ke);
          }), w(me, Se);
        },
        $$slots: { default: !0 }
      });
    }, z = (re) => {
      Pa(re, {
        label: "Filters",
        get left() {
          return n(V);
        },
        get width() {
          return n(I);
        },
        children: (me, Me) => {
          If(me, {
            get dimensions() {
              return n(le);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return b();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, K = (re) => {
      Pa(re, {
        label: "Stacks",
        get left() {
          return n(V);
        },
        get width() {
          return n(I);
        },
        children: (me, Me) => {
          {
            let Se = /* @__PURE__ */ D(() => a()?.stacking), Ne = /* @__PURE__ */ D(() => !f() && i() !== null && i() === c());
            Vf(me, {
              get stacking() {
                return l();
              },
              get offered() {
                return n(Se);
              },
              get selected() {
                return g();
              },
              get none() {
                return n(Ne);
              },
              get onstack() {
                return m();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ge = (re) => {
      Pa(re, {
        label: "More",
        get left() {
          return n(V);
        },
        get width() {
          return n(I);
        },
        children: (me, Me) => {
          var Se = lv(), Ne = d(Se), Ce = v(Ne, 2);
          J("click", Ne, () => location.assign("/add")), J("click", Ce, () => H()()), w(me, Se);
        },
        $$slots: { default: !0 }
      });
    };
    X(Ot, (re) => {
      n(P) === "sort" ? re(Dt) : n(P) === "filters" ? re(z, 1) : n(P) === "stacks" ? re(K, 2) : n(P) === "more" && re(ge, 3);
    });
  }
  hn(Ae, (re) => _(B, re), () => n(B));
  var Fe = v(Ae, 2);
  {
    var Je = (re) => {
      var me = fv(), Me = d(me);
      {
        var Se = (Ce) => {
          var je = uv(), ke = Be(je), De = d(ke), Ue = d(De), Ke = v(De, 2), Ze = d(Ke), Ye = v(Ke, 2);
          {
            var Qe = (_t) => {
              var qt = iv(), Nt = v(Be(qt), 2), yt = d(Nt), Xt = v(Nt, 2), T = d(Xt);
              j(
                (q) => {
                  C(yt, q), C(T, g().stacks === 1 ? "stack" : "stacks");
                },
                [() => et(g().stacks)]
              ), w(_t, qt);
            };
            X(Ye, (_t) => {
              g().stacks && _t(Qe);
            });
          }
          var Ge = v(ke, 2);
          {
            var St = (_t) => {
              var qt = cv();
              j(() => qt.disabled = Z()), J("click", qt, () => Y()()), w(_t, qt);
            };
            X(Ge, (_t) => {
              Y() && _t(St);
            });
          }
          var Mt = v(Ge, 2), Lt = v(Mt, 2);
          j(
            (_t) => {
              C(Ue, _t), C(Ze, g().photos === 1 ? "photo" : "photos");
            },
            [() => et(g().photos)]
          ), J("click", Mt, () => O()()), J("click", Lt, () => F()()), w(Ce, je);
        }, Ne = (Ce) => {
          var je = dv(), ke = v(Be(je), 2);
          J("click", ke, () => M()(!1)), w(Ce, je);
        };
        X(Me, (Ce) => {
          g().photos ? Ce(Se) : Ce(Ne, -1);
        });
      }
      Ut(me, (Ce) => Wt?.(Ce)), w(re, me);
    };
    X(Fe, (re) => {
      p() && !h() && re(Je);
    });
  }
  j(
    (re) => {
      Ee = Oe(ze, 1, "glass lifts tally svelte-zne36e", null, Ee, { paired: l().on, loading: f() }), ue(ze, "aria-busy", f()), C(We, re), C(qe, n(ne) === 1 ? "photo" : "photos"), pt = Oe(Xe, 1, "glass lifts bar svelte-zne36e", null, pt, { chipped: n(ae) });
    },
    [() => n(ne) === null ? "…" : et(n(ne))]
  ), Cr(lt, "clientWidth", (re) => _(U, re)), w(t, be), ft();
}
wt(["click"]);
const pv = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Yo = "That photo is no longer in the library.", Wo = "The file for that photo is not where it should be.", gv = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Yo,
  "/api/reveal 404": Yo,
  "/api/reveal 403": Wo,
  "/api/reveal 409": Wo
};
function _v(t) {
  const e = String(t), [, r, a] = e.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = pv.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: gv[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(e) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function bv(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function mv(t, { from: e, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (F) => Math.sqrt(F) * 120, easing: l = bv } = a, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, f] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, f /= t.clientHeight;
  var h = wv(t), p = t.clientWidth / r.width / h, g = t.clientHeight / r.height / h, b = e.left + e.width * u, S = e.top + e.height * f, m = r.left + r.width * u, y = r.top + r.height * f, E = (b - m) * p, R = (S - y) * g, M = e.width / r.width, O = e.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + R * R)) : o,
    easing: l,
    css: (F, Y) => {
      var Z = Y * E, H = Y * R, P = F + Y * M, B = F + Y * O;
      return `transform: ${c} translate(${Z}px, ${H}px) scale(${P}, ${B});`;
    }
  };
}
function wv(t) {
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
function yv(t) {
  const e = t.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: t.flatMap((r) => r.shas), stack: e.key };
}
function xv(t, e) {
  const r = t.filter((a) => a.id !== e.id).map((a) => a.s);
  return { action: "cover", photos: [e.s], over: r };
}
function kv(t) {
  return { action: "remove", photos: [t.s] };
}
function Sv(t, e = []) {
  return { action: "reset", photos: [...t.map((r) => r.s), ...e] };
}
function Ev(t) {
  return t?.endsWith("-alone") ?? !1;
}
const kn = 4, pa = 220, Tv = 340, $s = {
  deck: { steps: [13, 8, 5, 3, 2], lean: 0.5 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Mv = 3;
function gi(t, e) {
  const r = (e.m?.length ?? 1) - 1;
  return ($s[t]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ba(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
function Av(t, e, r, a, s, o) {
  let l = e;
  for (; l < t.length; ) {
    let i = l, c = 0, u = 0, f = 1 / 0;
    for (; i < t.length && (c += ba(t[i]), u += ba(t[i]) * gi(o, t[i]), i++, f = (r - kn * (i - l - 1) + u) / c, !(f <= pa)); )
      ;
    if (f > pa && !a) break;
    s(l, i, Math.round(f > Tv ? pa : f)), l = i;
  }
  return l;
}
function eo(t, e, r, a) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    const i = gi(a, e[l]), c = Math.round(ba(e[l]) * (t.height - i)), u = l === t.to - 1 && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + kn;
  }
  return s;
}
function Rv(t, e) {
  const r = (t.m ?? []).filter((a) => a.id !== t.id);
  return r.length <= e ? r : Array.from({ length: e }, (a, s) => r[Math.floor((s + 0.5) * r.length / e)]);
}
function Pv(t, e, r, a) {
  const { steps: s, lean: o } = $s[t], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, e).map((c, u) => {
    i += c;
    const f = 1 - 2 * i * l / r, h = (p) => ({ y: -p - a * (1 - f) / 2, s: f });
    return { rest: h(i), open: h(i + Mv * (u + 1) / e) };
  });
}
function us(t, e, r, a, s) {
  const o = wr(t, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of eo(c, e, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function wr(t, e, r) {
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
const Cv = 25;
function Go(t, e, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = ba(o) * r;
    s + kn + l > e && (a.push([]), s = -kn), a.at(-1).push(l), s += kn + l;
  }
  return a;
}
function Xo(t, e, r) {
  if (!t.length || e <= 0 || r <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, e / Math.max(...t.map(ba)));
  const o = (f) => {
    const h = Go(t, e, f).length;
    return h * f + kn * (h - 1) <= r;
  };
  o(s) && (a = s);
  for (let f = 0; f < Cv && a < s; f++) {
    const h = (a + s) / 2;
    o(h) ? a = h : s = h;
  }
  const l = Go(t, e, a), i = (f) => f.reduce((h, p) => h + p, 0) + kn * (f.length - 1), c = (e - Math.max(...l.map(i))) / 2, u = (r - l.length * a - kn * (l.length - 1)) / 2;
  return l.flatMap((f, h) => {
    let p = c;
    return f.map((g) => {
      const b = {
        x: Math.round(p),
        y: Math.round(u + h * (a + kn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return p += g + kn, b;
    });
  });
}
function Vo(t, e) {
  if (!t || !e.w || !e.h) return null;
  const r = t.x + t.w / 2 - (e.x + e.w / 2), a = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${r}px, ${a}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Ov(t, e) {
  if (!e || t.length < 2) return -1;
  const r = t.findIndex((a) => a.id === e.id);
  return r >= 0 ? r : Math.min(e.at, t.length - 1);
}
const ds = (t) => {
  var e = Lv();
  w(t, e);
};
var Lv = /* @__PURE__ */ _n('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Nv = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), jv = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), zv = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Iv = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Fv = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Dv = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), qv = /* @__PURE__ */ A("<div><!> <!></div>"), Bv = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Hv = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Kv = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Uv = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Yv = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Wv = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Gv(t, e) {
  dt(e, !0);
  const r = (k, L = rn) => {
    var Q = Nv(), ie = Be(Q), Le = v(ie, 2);
    let Ve;
    j(
      (bt) => {
        ue(ie, "src", `/t/${L().s ?? ""}.webp`), ue(Le, "src", `/d/${L().s ?? ""}.webp`), ue(Le, "decoding", n(te) >= 0 ? "sync" : "async"), Ve = Oe(Le, 1, "svelte-5g1i2z", null, Ve, bt);
      },
      [() => ({ loaded: n(G).has(L().id) })]
    ), Ct("load", Le, () => _(G, new Set(n(G)).add(L().id), !0)), w(k, Q);
  };
  let a = oe(e, "frames", 19, () => []), s = oe(e, "cover", 3, null), o = oe(e, "origin", 3, null), l = oe(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(e, "caption", 3, async () => null), c = oe(e, "onsameday", 3, null), u = oe(e, "name", 3, null), f = oe(e, "onfix", 3, () => {
  }), h = oe(e, "fixing", 3, !1), p = oe(e, "still", 3, !1), g = oe(e, "back", 3, !1), b = oe(e, "forward", 3, !1), S = oe(e, "onstep", 3, () => {
  }), m = oe(e, "onreveal", 3, () => {
  }), y = oe(e, "onclose", 3, () => {
  }), E = /* @__PURE__ */ ee(ht(document.documentElement.clientWidth)), R = /* @__PURE__ */ ee(ht(document.documentElement.clientHeight));
  const M = 84, O = 44, F = /* @__PURE__ */ D(() => n(E) < 640), Y = /* @__PURE__ */ D(() => n(F) ? 64 : 28), Z = /* @__PURE__ */ D(() => n(F) ? 12 : 72), H = /* @__PURE__ */ D(() => a().length > 1), P = /* @__PURE__ */ D(() => n(H) ? `${a().length} photos in this stack` : "One photo"), B = /* @__PURE__ */ D(() => a().findIndex((k) => k.id === s()));
  let U = /* @__PURE__ */ ee(null), G = /* @__PURE__ */ ee(ht(/* @__PURE__ */ new Set()));
  const ne = /* @__PURE__ */ D(() => Math.max(0, n(E) - n(Z) * 2)), ye = /* @__PURE__ */ D(() => Math.max(0, n(R) - n(Y) - M)), ve = /* @__PURE__ */ D(() => Xo(a(), n(ne), n(ye)));
  let le = /* @__PURE__ */ ee(null);
  const te = /* @__PURE__ */ D(() => Ov(a(), n(le))), we = /* @__PURE__ */ D(() => n(ve).map((k, L) => L === n(te) ? Xo([a()[L]], n(ne), n(ye))[0] : k)), de = /* @__PURE__ */ D(() => n(te) >= 0 ? `${n(te) + 1} of ${a().length}` : `${a().length} photos`), se = /* @__PURE__ */ D(() => a()[n(te) >= 0 ? n(te) : Math.max(0, n(B))]);
  function ce(k, L, Q) {
    const ie = k.id === s() || Q === n(te) ? o() : l().get(k.id);
    return ie ? Vo(
      {
        x: ie.left - n(Z),
        y: ie.top - n(ae) - n(Y),
        w: ie.width,
        h: ie.height
      },
      L
    ) : null;
  }
  let N = window.scrollY, ae = /* @__PURE__ */ ee(0);
  mt(() => {
    o(), N = window.scrollY;
  });
  let xe = /* @__PURE__ */ ee(null);
  const I = /* @__PURE__ */ D(() => n(se)?.id);
  mt(() => {
    const k = n(I);
    let L = !0;
    const Q = setTimeout(
      async () => {
        const ie = await i()(k);
        L && _(xe, ie, !0);
      },
      90
    );
    return () => {
      L = !1, clearTimeout(Q);
    };
  });
  const V = 220, _e = 110, Te = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let fe = /* @__PURE__ */ ee(null), he = null, W = 0;
  const be = (k) => n(U)?.querySelectorAll(".frame")[k];
  function Ae() {
    he?.cancel(), he = null, _(fe, null);
  }
  async function Ie(k, L) {
    const Q = n(U).querySelector(".frames").getBoundingClientRect(), ie = be(k).getBoundingClientRect();
    if (Ae(), _(le, L, !0), Te() || (_(fe, a()[k].id, !0), await hr(), !n(
      U
      // closed meanwhile
    ))) return;
    const Le = {
      x: ie.left - Q.left,
      y: ie.top - Q.top,
      w: ie.width,
      h: ie.height
    }, Ve = be(k)?.animate({ transform: [Vo(Le, n(we)[k]) ?? "none", "none"] }, {
      duration: V,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ve) return Ae();
    he = Ve, Ve.onfinish = () => he === Ve && Ae();
  }
  let ze = !1;
  function Ee(k, L) {
    n(Xe) || (ze = L, Ie(k, { id: a()[k].id, at: k }), n(U).focus({ preventScroll: !0 }));
  }
  async function Pe() {
    const k = n(te);
    await Ie(k, null), ze && n(U) && be(k)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function We(k) {
    const L = n(te) + k;
    L < 0 || L >= a().length || (Ae(), _(le, { id: a()[L].id, at: L }, !0));
  }
  mt(() => {
    n(te), a().length < 2 && _(le, null), hr().then(() => {
      document.activeElement === document.body && n(U)?.focus({ preventScroll: !0 });
    });
  });
  const Re = 1600;
  let qe = /* @__PURE__ */ ee(!1), nt = 0;
  function ot() {
    _(qe, !1), clearTimeout(nt), nt = setTimeout(() => _(qe, !0), Re);
  }
  const lt = 220;
  let Xe = /* @__PURE__ */ ee(!1), pt = 0;
  function it() {
    n(Xe) || (Ae(), _(ae, window.scrollY - N), _(Xe, !0), pt = setTimeout(y(), lt));
  }
  function ct(k, L = !1) {
    if (n(Xe)) return;
    if (n(te) < 0) {
      S()(k, L);
      return;
    }
    const Q = performance.now();
    L && Q - W < _e || (W = Q, We(k));
  }
  function Tt(k) {
    const L = [...n(U).querySelectorAll("button:not(:disabled)")].filter((Le) => Le.checkVisibility({ visibilityProperty: !0 })), Q = L.indexOf(document.activeElement), ie = Q >= 0 || document.activeElement === n(U);
    (k.shiftKey ? Q > 0 : ie && Q < L.length - 1) || (k.preventDefault(), L.at(k.shiftKey ? -1 : 0)?.focus());
  }
  function Ot(k) {
    if (!(k.altKey || k.ctrlKey || k.metaKey)) {
      if (k.key === "Tab") {
        Tt(k);
        return;
      }
      if (k.key === "Escape") {
        n(te) >= 0 && !n(Xe) ? Pe() : it();
        return;
      }
      if ((k.key === "Enter" || k.key === " ") && k.target === n(U)) {
        if (k.preventDefault(), k.repeat || !n(H)) return;
        n(te) >= 0 ? Pe() : Ee(Math.max(0, n(B)), !1);
        return;
      }
      k.key !== "ArrowLeft" && k.key !== "ArrowRight" || (k.preventDefault(), ct(k.key === "ArrowLeft" ? -1 : 1, k.repeat));
    }
  }
  function Dt(k) {
    k.button !== 0 || !n(U).contains(k.target) || k.target.closest(".frame, .lane, .actions") || it();
  }
  pn(() => (n(U)?.focus(), ot(), () => {
    he?.cancel(), clearTimeout(nt), clearTimeout(pt);
  }));
  var z = Wv();
  Ct("keydown", Zt, Ot), Ct("pointerdown", Zt, Dt), Ct("pointermove", Zt, ot);
  let K;
  kt(z, "", {}, { "--leave": "220ms" });
  var ge = d(z);
  let Fe, Je;
  st(ge, 31, a, (k) => k.id, (k, L, Q) => {
    var ie = qv();
    let Le, Ve;
    var bt = d(ie);
    {
      var jt = (Bt) => {
        var He = jv(), vt = d(He);
        r(vt, () => n(L)), j(() => ue(He, "aria-label", n(Q) === n(te) ? "Back to the whole stack" : `Enlarge photo ${n(Q) + 1} of ${a().length}${n(Q) === n(B) ? ", the cover" : ""}`)), J("click", He, (An) => n(Q) === n(te) ? Pe() : Ee(n(Q), An.detail === 0)), w(Bt, He);
      }, bn = (Bt) => {
        var He = zv(), vt = d(He);
        r(vt, () => n(L)), w(Bt, He);
      };
      X(bt, (Bt) => {
        n(H) ? Bt(jt) : Bt(bn, -1);
      });
    }
    var pr = v(bt, 2);
    {
      var Qr = (Bt) => {
        var He = Dv();
        let vt;
        var An = d(He);
        {
          var gr = (In) => {
            var lr = Iv(), ea = d(lr);
            ds(ea), w(In, lr);
          }, $r = (In) => {
            var lr = Fv(), ea = d(lr);
            ds(ea), J("click", lr, () => f()("cover", n(L))), w(In, lr);
          };
          X(An, (In) => {
            n(Q) === n(B) ? In(gr) : In($r, -1);
          });
        }
        var Sa = v(An, 2);
        j(() => vt = Oe(He, 1, "tools svelte-5g1i2z", null, vt, {
          small: n(we)[n(Q)].w < 264,
          tiny: n(we)[n(Q)].w < 130
        })), J("click", Sa, () => f()("remove", n(L))), w(Bt, He);
      };
      X(pr, (Bt) => {
        n(H) && u() && Bt(Qr);
      });
    }
    j(
      (Bt, He) => {
        Le = Oe(ie, 1, "frame svelte-5g1i2z", null, Le, Bt), Ve = kt(ie, "", Ve, He);
      },
      [
        () => ({
          cover: n(Q) === n(B),
          large: n(Q) === n(te),
          top: n(L).id === n(fe),
          flies: n(Q) === n(B) || l().has(n(L).id) || n(Xe) && n(Q) === n(te)
        }),
        () => ({
          left: `${n(we)[n(Q)].x ?? ""}px`,
          top: `${n(we)[n(Q)].y ?? ""}px`,
          width: `${n(we)[n(Q)].w ?? ""}px`,
          height: `${n(we)[n(Q)].h ?? ""}px`,
          "--flight": ce(n(L), n(we)[n(Q)], n(Q))
        })
      ]
    ), bu(ie, () => mv, () => ({ duration: n(te) >= 0 || Te() ? 0 : 220 })), w(k, ie);
  });
  var re = v(ge, 2);
  let me;
  var Me = d(re);
  {
    var Se = (k) => {
      var L = Bv(), Q = d(L);
      j(() => C(Q, n(de))), w(k, L);
    };
    X(Me, (k) => {
      n(H) && k(Se);
    });
  }
  var Ne = v(Me, 2), Ce = d(Ne), je = v(Ne, 2);
  {
    var ke = (k) => {
      var L = Hv(), Q = Be(L);
      let ie;
      var Le = d(Q);
      ds(Le);
      var Ve = v(Le, 1, !0), bt = v(Q, 2), jt = d(bt);
      j(() => {
        ie = Oe(Q, 1, "crown svelte-5g1i2z", null, ie, { on: n(te) === n(B) }), ue(Q, "aria-disabled", n(te) === n(B)), C(Ve, n(te) === n(B) ? "Cover" : "Make cover"), C(jt, n(F) ? "Take out" : "Take out of stack");
      }), J("click", Q, () => n(te) !== n(B) && f()("cover", n(se))), J("click", bt, () => f()("remove", n(se))), w(k, L);
    }, De = (k) => {
      var L = Kv(), Q = v(d(L)), ie = d(Q);
      j(
        (Le) => {
          L.disabled = !n(xe)?.day, C(ie, Le);
        },
        [() => n(xe)?.day ? et(n(xe).count) : ""]
      ), J("click", L, () => c()(s())), w(k, L);
    };
    X(je, (k) => {
      n(te) >= 0 && u() ? k(ke) : c() && k(De, 1);
    });
  }
  var Ue = v(je, 2);
  {
    var Ke = (k) => {
      var L = Uv();
      j(() => ue(L, "title", n(H) && n(te) < 0 ? "Show the cover in its folder" : null)), J("click", L, () => m()(n(se))), w(k, L);
    };
    X(Ue, (k) => {
      n(F) && n(te) >= 0 || k(Ke);
    });
  }
  var Ze = v(Ue, 2);
  {
    var Ye = (k) => {
      var L = Yv(), Q = d(L);
      j(() => C(Q, n(H) ? "Reset stack" : "Put back in stack")), J("click", L, () => f()("reset")), w(k, L);
    }, Qe = /* @__PURE__ */ D(() => n(te) < 0 && u() && (n(H) || Ev(u())));
    X(Ze, (k) => {
      n(Qe) && k(Ye);
    });
  }
  Ut(re, (k) => Wt?.(k));
  var Ge = v(re, 2);
  let St, Mt;
  var Lt = d(Ge);
  Ut(Lt, (k) => Wt?.(k));
  var _t = v(Ge, 2);
  let qt, Nt;
  var yt = d(_t);
  Ut(yt, (k) => Wt?.(k));
  var Xt = v(_t, 2);
  let T;
  var q = d(Xt);
  Ut(q, (k) => Wt?.(k)), hn(z, (k) => _(U, k), () => n(U)), j(
    (k) => {
      K = Oe(z, 1, "glass pane svelte-5g1i2z", null, K, {
        resting: n(qe),
        leaving: n(Xe),
        still: p(),
        fixing: h()
      }), ue(z, "aria-label", n(P)), Fe = Oe(ge, 1, "frames svelte-5g1i2z", null, Fe, { one: n(te) >= 0, moving: n(fe) !== null }), Je = kt(ge, "", Je, { inset: `${n(Y) ?? ""}px ${n(Z) ?? ""}px 84px` }), me = Oe(re, 1, "glass actions svelte-5g1i2z", null, me, { narrow: n(F) }), C(Ce, k), St = Oe(Ge, 1, "lane svelte-5g1i2z", null, St, { narrow: n(F) }), Mt = kt(Ge, "", Mt, {
        width: "44px",
        left: `${(n(F) ? n(Z) : (n(Z) - O) / 2) ?? ""}px`
      }), ue(Lt, "title", `${n(te) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(Lt, "aria-label", n(te) >= 0 ? "Previous in this stack" : "Previous"), Lt.disabled = n(te) >= 0 ? n(te) === 0 : !g(), qt = Oe(_t, 1, "lane svelte-5g1i2z", null, qt, { narrow: n(F) }), Nt = kt(_t, "", Nt, {
        width: "44px",
        right: `${(n(F) ? n(Z) : (n(Z) - O) / 2) ?? ""}px`
      }), ue(yt, "title", `${n(te) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(yt, "aria-label", n(te) >= 0 ? "Next in this stack" : "Next"), yt.disabled = n(te) >= 0 ? n(te) === a().length - 1 : !b(), T = kt(Xt, "", T, {
        width: "44px",
        right: `${(n(F) ? n(Z) : (n(Z) - O) / 2) ?? ""}px`
      }), ue(q, "title", n(te) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(xe)?.day ? Br(n(xe).day, n(F) ? "short" : "long") : ""
    ]
  ), J("click", Lt, () => ct(-1)), J("click", yt, () => ct(1)), J("click", q, it), Cr(z, "clientWidth", (k) => _(E, k)), Cr(z, "clientHeight", (k) => _(R, k)), w(t, z), ft();
}
wt(["click"]);
var Xv = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Vv = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Jv = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Zv = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Qv(t, e) {
  dt(e, !0);
  let r = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    _(a, !0), _(s, null);
    try {
      _(r, await Et.probe(), !0);
    } catch (p) {
      _(s, String(p), !0);
    } finally {
      _(a, !1);
    }
  }
  var l = Zv(), i = d(l), c = d(i), u = v(i, 2);
  {
    var f = (p) => {
      var g = Xv(), b = d(g);
      j(() => C(b, n(s))), w(p, g);
    }, h = (p) => {
      var g = jn(), b = Be(g);
      {
        var S = (y) => {
          var E = Vv(), R = d(E);
          j(
            (M) => C(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${M ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), w(y, E);
        }, m = (y) => {
          var E = Jv(), R = d(E), M = d(R), O = v(R, 2), F = d(O);
          j(
            (Y) => {
              C(M, Y), C(F, n(r).command);
            },
            [() => et(n(r).worklist)]
          ), w(y, E);
        };
        X(b, (y) => {
          n(r).worklist === 0 ? y(S) : y(m, -1);
        });
      }
      w(p, g);
    };
    X(u, (p) => {
      n(s) ? p(f) : n(r) && p(h, 1);
    });
  }
  j(() => {
    i.disabled = n(a), C(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), w(t, l), ft();
}
wt(["click"]);
var $v = /* @__PURE__ */ A("<button> </button>"), eh = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), th = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), nh = /* @__PURE__ */ _n('<path d="m3 8.5 3.2 3L13 4.5"></path>'), rh = /* @__PURE__ */ _n('<path d="m4 4 8 8M12 4l-8 8"></path>'), ah = /* @__PURE__ */ _n('<circle cx="8" cy="8"></circle>'), sh = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), oh = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), lh = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), ih = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function ch(t, e) {
  dt(e, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null);
  const c = /* @__PURE__ */ D(() => n(a)?.state === "running"), u = /* @__PURE__ */ D(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), f = /* @__PURE__ */ D(() => n(a)?.steps.find((N) => N.state === "failed"));
  mt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const N = await Et.rebuildStatus();
      _(a, N, !0), _(o, null), N.state === "done" && N.started_at !== n(i) && (_(i, N.started_at, !0), e.oncomplete?.());
    } catch (N) {
      _(o, String(N), !0);
    }
  }
  pn(() => {
    h();
  }), mt(() => {
    if (!n(c)) return;
    const N = setInterval(h, 700);
    return () => clearInterval(N);
  });
  async function p() {
    _(s, !0), _(o, null);
    try {
      _(a, await Et.rebuild(), !0);
    } catch (N) {
      _(o, String(N), !0);
    }
  }
  var g = ih(), b = Be(g), S = d(b), m = d(S), y = v(S, 2);
  {
    var E = (N) => {
      var ae = $v();
      let xe;
      var I = d(ae);
      j(() => {
        xe = Oe(ae, 1, "link svelte-1xjbga", null, xe, { bad: n(a).state === "failed" }), C(I, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", ae, () => _(s, !0)), w(N, ae);
    };
    X(y, (N) => {
      n(a) && n(a).state !== "idle" && N(E);
    });
  }
  var R = v(b, 2), M = d(R), O = d(M), F = d(O), Y = v(O, 2);
  {
    var Z = (N) => {
      var ae = eh(), xe = d(ae);
      j(() => C(xe, n(o))), w(N, ae);
    };
    X(Y, (N) => {
      n(o) && N(Z);
    });
  }
  var H = v(Y, 2), P = d(H);
  {
    var B = (N) => {
      var ae = Kt();
      j(() => C(ae, `${n(f) ? `Stopped at “${r[n(f).name] ?? n(f).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(N, ae);
    }, U = (N) => {
      var ae = Kt("The grid now matches your rules.");
      w(N, ae);
    }, G = (N) => {
      var ae = Kt("This can take a few minutes. You can close this and it carries on.");
      w(N, ae);
    };
    X(P, (N) => {
      n(a)?.state === "failed" ? N(B) : n(a)?.state === "done" ? N(U, 1) : n(c) && N(G, 2);
    });
  }
  var ne = v(H, 2);
  {
    var ye = (N) => {
      var ae = th(), xe = d(ae);
      j(() => C(xe, n(a).error)), w(N, ae);
    };
    X(ne, (N) => {
      n(a)?.state === "failed" && N(ye);
    });
  }
  var ve = v(ne, 2);
  st(ve, 21, () => n(a)?.steps ?? [], Wn, (N, ae) => {
    var xe = oh(), I = d(xe), V = d(I), _e = d(V);
    {
      var Te = (Re) => {
        var qe = nh();
        w(Re, qe);
      }, fe = (Re) => {
        var qe = rh();
        w(Re, qe);
      }, he = (Re) => {
        var qe = ah();
        j(() => ue(qe, "r", n(ae).state === "running" ? 4 : 2)), w(Re, qe);
      };
      X(_e, (Re) => {
        n(ae).state === "done" ? Re(Te) : n(ae).state === "failed" ? Re(fe, 1) : Re(he, -1);
      });
    }
    var W = v(I, 2), be = d(W), Ae = v(be), Ie = d(Ae), ze = v(W, 2), Ee = d(ze), Pe = v(ze, 2);
    {
      var We = (Re) => {
        var qe = sh(), nt = v(d(qe), 2), ot = d(nt);
        j(
          (lt) => {
            qe.open = n(ae).state === "failed", C(ot, lt);
          },
          [() => n(ae).log.join(`
`)]
        ), w(Re, qe);
      };
      X(Pe, (Re) => {
        n(ae).log.length && Re(We);
      });
    }
    j(() => {
      Oe(xe, 1, Ws(n(ae).state), "svelte-1xjbga"), C(be, r[n(ae).name] ?? n(ae).name), C(Ie, `, ${n(ae).state ?? ""}`), C(Ee, n(ae).seconds === null ? "" : n(ae).seconds + " s");
    }), w(N, xe);
  });
  var le = v(ve, 2);
  {
    var te = (N) => {
      var ae = lh(), xe = v(d(ae), 6), I = d(xe);
      j(() => C(I, `python -m photolib.restore_state ${n(u) ?? ""}`)), w(N, ae);
    };
    X(le, (N) => {
      n(u) && N(te);
    });
  }
  var we = v(le, 2), de = d(we), se = d(de), ce = v(de, 2);
  kl(ce), hn(R, (N) => _(l, N), () => n(l)), j(() => {
    S.disabled = n(c), C(m, n(c) ? "Applying…" : "Apply to grid"), C(F, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(se, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), J("click", S, p), Ct("close", R, () => _(s, !1)), J("click", R, (N) => N.target === n(l) && _(s, !1)), J("click", ce, () => _(s, !1)), w(t, g), ft();
}
wt(["click"]);
var uh = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Jo = /* @__PURE__ */ A("<option> </option>"), dh = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), fh = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function vh(t, e) {
  dt(e, !0);
  let r = oe(e, "candidate", 3, null), a = oe(e, "saving", 3, !1), s = oe(e, "counts", 3, null), o = oe(e, "busy", 3, !1);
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
  ], i = {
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
  }, c = {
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
  }, f = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ D(() => r() ? i[r().column] ?? ["="] : ["="]), p = /* @__PURE__ */ D(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ D(() => (r()?.decision ?? "exclude") === "exclude"), b = /* @__PURE__ */ D(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const M = s().candidate_excluded_paths - s().excluded_paths, O = gn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!M) return "Changes nothing with your current rules.";
    const F = `${et(Math.abs(M))} ${Math.abs(M) === 1 ? "file" : "files"} (${O})`;
    return M > 0 ? `Excludes ${F} more.` : `Brings back ${F}.`;
  });
  function S(M, O) {
    const F = { ...r(), [M]: O };
    if (M === "column") {
      const Y = i[O] ?? ["="];
      Y.includes(F.op) || (F.op = Y[0]), F.value = f.has(O) ? 0 : "";
    }
    M === "op" && O === "is null" && (F.value = null), M === "value" && f.has(F.column) && (F.value = Number(O) || 0), e.onedit(F);
  }
  var m = jn(), y = Be(m);
  {
    var E = (M) => {
      var O = uh(), F = d(O), Y = d(F), Z = v(F, 2);
      j((H) => C(Y, `Showing ${H ?? ""}.`), [() => Ya(r()).toLowerCase()]), J("click", Z, function(...H) {
        e.onclear?.apply(this, H);
      }), w(M, O);
    }, R = (M) => {
      var O = fh(), F = d(O), Y = d(F), Z = d(Y);
      Z.value = Z.__value = "exclude";
      var H = v(Z);
      H.value = H.__value = "include";
      var P;
      Aa(Y);
      var B = v(Y, 2);
      st(B, 21, () => l, Wn, (fe, he) => {
        var W = Jo(), be = d(W), Ae = {};
        j(() => {
          C(be, c[n(he)]), Ae !== (Ae = n(he)) && (W.value = (W.__value = n(he)) ?? "");
        }), w(fe, W);
      });
      var U;
      Aa(B);
      var G = v(B, 2);
      st(G, 21, () => n(h), Wn, (fe, he) => {
        var W = Jo(), be = d(W), Ae = {};
        j(() => {
          C(be, u[n(he)]), Ae !== (Ae = n(he)) && (W.value = (W.__value = n(he)) ?? "");
        }), w(fe, W);
      });
      var ne;
      Aa(G);
      var ye = v(G, 2);
      {
        var ve = (fe) => {
          var he = dh();
          j(() => jr(he, r().value ?? "")), J("input", he, (W) => S("value", W.currentTarget.value)), w(fe, he);
        };
        X(ye, (fe) => {
          n(p) && fe(ve);
        });
      }
      var le = v(ye, 2), te = d(le);
      te.value = te.__value = "end";
      var we = v(te);
      we.value = we.__value = "0";
      var de;
      Aa(le);
      var se = v(F, 2), ce = d(se), N = d(ce), ae = d(N), xe = v(N, 2), I = d(xe), V = v(ce, 2), _e = d(V), Te = v(V, 2);
      j(
        (fe, he, W) => {
          P !== (P = r().decision ?? "exclude") && (Y.value = (Y.__value = r().decision ?? "exclude") ?? "", da(Y, r().decision ?? "exclude")), U !== (U = r().column) && (B.value = (B.__value = r().column) ?? "", da(B, r().column)), ne !== (ne = r().op) && (G.value = (G.__value = r().op) ?? "", da(G, r().op)), de !== (de = fe) && (le.value = (le.__value = fe) ?? "", da(le, fe)), C(ae, n(b)), ue(xe, "title", he), C(I, W), V.disabled = a(), C(_e, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => kf(r()),
          () => Ya(r())
        ]
      ), J("change", Y, (fe) => S("decision", fe.currentTarget.value)), J("change", B, (fe) => S("column", fe.currentTarget.value)), J("change", G, (fe) => S("op", fe.currentTarget.value)), J("change", le, (fe) => S("at", fe.currentTarget.value)), J("click", V, function(...fe) {
        e.onconfirm?.apply(this, fe);
      }), J("click", Te, function(...fe) {
        e.onclear?.apply(this, fe);
      }), w(M, O);
    };
    X(y, (M) => {
      r() && e.screen.rule === !1 ? M(E) : r() && M(R, 1);
    });
  }
  w(t, m), ft();
}
wt(["click", "change", "input"]);
var hh = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), ph = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), gh = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), _h = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function bh(t, e) {
  dt(e, !0);
  let r = oe(e, "rules", 19, () => []), a = oe(e, "unmatched", 3, null), s = oe(e, "busy", 3, !1);
  var o = _h(), l = d(o), i = v(d(l));
  {
    var c = (S) => {
      var m = hh(), y = d(m);
      j(() => C(y, r().length)), w(S, m);
    };
    X(i, (S) => {
      r().length && S(c);
    });
  }
  var u = v(l, 2), f = d(u), h = v(u, 2), p = d(h);
  st(p, 19, r, (S) => S.id, (S, m, y) => {
    var E = ph(), R = d(E), M = d(R), O = v(R, 2), F = d(O), Y = v(O, 2);
    let Z;
    var H = d(Y), P = v(Y, 2), B = d(P), U = v(P, 2), G = d(U), ne = v(G, 2), ye = v(ne, 2);
    j(
      (ve, le, te) => {
        C(M, n(y) + 1), ue(O, "title", n(m).predicate), C(F, ve), Z = Oe(Y, 1, "dec svelte-aof9c2", null, Z, { exclude: n(m).decision === "exclude" }), C(H, n(m).decision === "exclude" ? "Exclude" : "Keep"), C(B, `${le ?? ""} files · ${te ?? ""}`), G.disabled = s() || n(y) === 0, ue(G, "aria-label", `Move rule ${n(y) + 1} up`), ne.disabled = s() || n(y) === r().length - 1, ue(ne, "aria-label", `Move rule ${n(y) + 1} down`), ye.disabled = s(), ue(ye, "aria-label", `Delete rule ${n(y) + 1}`);
      },
      [
        () => Ya(n(m).term),
        () => et(n(m).paths),
        () => gn(n(m).bytes)
      ]
    ), J("click", G, () => e.onmove(n(m), n(y) - 1)), J("click", ne, () => e.onmove(n(m), n(y) + 1)), J("click", ye, () => e.ondelete(n(m))), w(S, E);
  });
  var g = v(p, 2);
  {
    var b = (S) => {
      var m = gh(), y = v(d(m), 6), E = d(y);
      j((R, M) => C(E, `${R ?? ""} files · ${M ?? ""}`), [
        () => et(a().paths),
        () => gn(a().bytes)
      ]), w(S, m);
    };
    X(g, (S) => {
      a() && S(b);
    });
  }
  j(() => C(f, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(t, o), ft();
}
wt(["click"]);
function to(t) {
  return t.k ?? t.s;
}
function la(t) {
  const e = t.m ?? [t];
  return {
    key: to(t),
    ids: e.map((r) => r.id),
    shas: e.map((r) => r.s)
  };
}
function mh(t, e) {
  const r = new Map(e.map((o) => [o.key, o]));
  let a = !1;
  const s = t.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || wh(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : t;
}
function wh(t, e) {
  return t.length === e.length && t.every((r, a) => r === e[a]);
}
function Zo(t, e) {
  const r = t.filter((a) => a.key !== e.key);
  return r.length === t.length ? [...t, e] : r;
}
function Qo(t, e, r) {
  if (!r) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const a = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !a.has(s.key))];
}
function yh(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, r) => e + r.ids.length, 0)
  };
}
function xh(t) {
  const e = Object.entries(t.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${_i(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function _i(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function kh(t, e) {
  const r = e.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return xh(t) + `
` + r;
}
const Fr = 256, $o = Fr * Fr / 2, Nr = 256, Sh = 128, Eh = 64, el = 2, Th = 2, Mh = 5e3, Ah = 8, Rh = 16, Ph = 4, Ch = 5, tl = 1, fs = 11, Oh = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
uniform vec2 size;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 p = (box.xy + corner * box.zw) / size;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  at = vec3((corner - 0.5) * look.xy + 0.5, look.z);
  spot = (corner - 0.5) * box.zw;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, Lh = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
out vec4 ink;
void main() {
  highp vec2 q = abs(spot) - extent + radius;
  float edge = length(max(q, 0.0)) - radius;
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  ink = vec4(c * cover, cover);
}`;
function Nh(t, e, r) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const a = t.w / t.h, s = e / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function jh(t, e, r, a, s) {
  const o = s ? r - e * (1 + tl) : e * tl;
  return Math.round(Math.max(0, Math.min(t - o, a - r)));
}
function zh(t) {
  const e = t.createProgram();
  for (const [r, a] of [[t.VERTEX_SHADER, Oh], [t.FRAGMENT_SHADER, Lh]]) {
    const s = t.createShader(r);
    t.shaderSource(s, a), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function Ih(t, e) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? zh(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), p = [];
  let g = 0, b = !1, S = !1;
  a.useProgram(o);
  const m = a.getUniformLocation(o, "size");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const ce of [0, 1, 2])
    a.enableVertexAttribArray(ce), a.vertexAttribDivisor(ce, 1);
  a.enable(a.BLEND), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA);
  const y = [];
  let E = 0, R = !1, M = 0, O = 0;
  function F() {
    for (; !S && !b && !R && E < el && E + y.length < el + Th; ) {
      const ce = [];
      for (let N; ce.length < Eh && (N = e.next()) !== null; )
        f.add(N), ce.push(N);
      if (!ce.length) break;
      Z(ce);
    }
    S || E || y.length || (h.size && !b && !O && M < Ah && (O = setTimeout(Y, Mh * 2 ** Math.min(M++, 4))), e.idle());
  }
  function Y() {
    clearTimeout(O), O = 0, R = !1, h.size && (we = !0);
    for (const ce of h) f.delete(ce);
    h.clear(), F();
  }
  async function Z(ce) {
    E++;
    try {
      const N = await fetch("/g?s=" + ce.join("."));
      if (!N.ok) throw new Error(String(N.status));
      const ae = new Uint8Array(await N.arrayBuffer()), xe = ce.filter((I, V) => ae[V] === 1);
      xe.length && (y.push({ hashes: xe, data: ae.subarray(ce.length) }), M = 0), ce.forEach((I, V) => ae[V] === 1 || h.add(I));
    } catch {
      for (const N of ce) h.add(N);
      R = !0;
    }
    E--, !S && (y.length && B(), F());
  }
  const H = [];
  let P = 0;
  function B() {
    !P && !S && (P = requestAnimationFrame(U));
  }
  function U() {
    if (P = 0, S) return;
    for (; H.length && a.getSyncParameter(H[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(H.shift());
    const ce = performance.now() + 2;
    let N = !1;
    for (; y.length && !b && H.length < Ph && performance.now() < ce; ) {
      const ae = y[0], xe = g % Nr;
      if (xe === 0 && !G()) break;
      const I = Math.min(Rh, ae.hashes.length, Nr - xe);
      a.bindTexture(i, p[Math.floor(g / Nr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Fr,
        Fr,
        I,
        l,
        ae.data.subarray(0, I * $o)
      );
      for (const V of ae.hashes.splice(0, I)) u.set(V, g++);
      ae.data = ae.data.subarray(I * $o), ae.hashes.length || y.shift(), H.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), N = !0;
    }
    b && (y.length = 0), N && e.arrived(), y.length && B(), F();
  }
  function G() {
    if (p.length >= Sh)
      return b = !0, !1;
    const ce = a.createTexture();
    return a.bindTexture(i, ce), a.texStorage3D(i, 1, l, Fr, Fr, Nr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ce), b = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), p.push(ce), !0);
  }
  let ne = 0, ye = 0, ve = 0, le = 0, te = !0, we = !0;
  function de({ rows: ce, items: N, width: ae, look: xe, top: I, upward: V, vh: _e, whole: Te, between: fe }) {
    if (S || ae <= 0) return;
    const he = window.devicePixelRatio || 1, W = Math.min(_e * Ch, Math.ceil(Te), Math.floor(c / he));
    if (r.hidden = W <= 0, r.hidden) return;
    (W !== ye || ae !== ve || he !== le) && (ye = W, ve = ae, le = he, r.width = Math.round(ae * he), r.height = Math.round(W * he), r.style.width = ae + "px", r.style.height = W + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(m, r.width, r.height), te = !0);
    const be = jh(I, _e, ye, Te, V), Ae = I - ne < _e * (V ? 2 : 0.25) && ne > 0 || ne + ye - I - _e < _e * (V ? 0.25 : 2) && ne + ye < Te;
    if (!te && (!Ae || be === ne)) return;
    te = !1, ne = be, r.style.transform = "translateY(" + ne + "px)";
    const Ie = /* @__PURE__ */ new Map();
    let ze = 0;
    we = !1;
    const Ee = fe(ne, ne + ye);
    for (let qe = Ee ? Ee[0] : 0; Ee && qe <= Ee[1]; qe++) {
      const nt = ce[qe];
      for (const ot of eo(nt, N, ae, xe)) {
        const lt = N[ot.index], Xe = u.get(lt.s), pt = nt.height - ot.dy;
        let it = -1, ct = [0, 0, 0], Tt = 0;
        if (Xe === void 0) {
          if (h.has(lt.s) || (we = !0), ct = e.colour(lt), !ct) continue;
        } else
          it = Xe % Nr, Tt = Math.floor(Xe / Nr);
        const [Ot, Dt] = Nh(lt, ot.w, pt), z = (xe !== "plain" && lt.m?.length > 1 ? 5 : 3) * he;
        let K = Ie.get(Tt);
        K || Ie.set(Tt, K = []), K.push(
          ot.x * he,
          (nt.top + ot.dy - ne) * he,
          ot.w * he,
          pt * he,
          Ot,
          Dt,
          it,
          z,
          ct[0],
          ct[1],
          ct[2]
        ), ze++;
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !ze) return;
    const Pe = new Float32Array(ze * fs);
    let We = 0;
    for (const qe of Ie.values())
      Pe.set(qe, We), We += qe.length;
    a.bufferData(a.ARRAY_BUFFER, Pe, a.STREAM_DRAW);
    let Re = 0;
    for (const [qe, nt] of Ie) {
      const ot = fs * 4;
      a.vertexAttribPointer(0, 4, a.FLOAT, !1, ot, Re), a.vertexAttribPointer(1, 4, a.FLOAT, !1, ot, Re + 16), a.vertexAttribPointer(2, 3, a.FLOAT, !1, ot, Re + 32), a.bindTexture(i, p[qe] ?? null), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, nt.length / fs), Re += nt.length * 4;
    }
  }
  function se() {
    S = !0, clearTimeout(O), cancelAnimationFrame(P), y.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    S || (se(), e.lost());
  }), t.prepend(r), {
    paint: de,
    /** Whether a photograph's picture is here to draw. */
    has: (ce) => u.has(ce),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ce) => f.has(ce),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      M = 0, R ? Y() : F();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      te = !0;
    },
    /** The same, but only if something drawn was waiting for its picture. */
    freshen() {
      return we && (te = !0), we;
    },
    destroy() {
      se(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const nl = 2500, Fh = 6e4, rl = 2, Dh = 200, al = 0.5, qh = 2, Bh = 2, Hh = 3e3, Kh = 4, sl = 1, vs = 2, ol = 4, Uh = 3e7, ll = 1.2, hs = 110, Yh = 40, Wh = 2200, Gh = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="3.5" width="7.5" height="7.5" rx="1.5"/><path d="M4 1h5.5A1.5 1.5 0 0 1 11 2.5V8"/></svg>', Yn = /* @__PURE__ */ new WeakMap();
function Xh(t) {
  return Yn.get(t).photo.getBoundingClientRect();
}
function Vh(t) {
  const { cards: e } = Yn.get(t), r = /* @__PURE__ */ new Map();
  for (const a of e)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Jh(t, e, r) {
  const a = [], s = [], o = /* @__PURE__ */ new Map(), l = [], i = [], c = [];
  let u = null, f = 0, h = r.look ?? "plain", p = 0, g = null, b = null, S = null, m = null, y = !1, E = !1, R = 0, M = 0, O = 0, F = r.onState || (() => {
  }), Y = !0, Z = 0, H = !1, P = !1;
  function B(T) {
    R <= 0 || (f = Av(a, f, R, T, (q, k, L) => {
      s.push({ top: p, height: L, from: q, to: k }), p += L + kn;
    }, h), G());
  }
  function U() {
    if (b === null || y || R <= 0 || f >= b) return 0;
    const T = s.length ? f / s.length : Math.max(1, R / pa), q = s.length ? p / s.length : pa + kn, k = Math.round((b - f) / T * q);
    return Math.max(0, Math.min(k, Uh - p));
  }
  function G() {
    t.style.height = p + U() + "px", e.style.top = Math.max(0, p - 1) + "px";
  }
  function ne() {
    return window.scrollY - t.offsetTop;
  }
  function ye(T) {
    for (const Q of [i, l])
      for (let ie = Q.length - 1; ie >= 0; ie--)
        if (Q[ie].classList.contains("stacked") === T) return Q.splice(ie, 1)[0];
    const q = document.createElement("div");
    q.className = T ? "tile stacked" : "tile", q.tabIndex = -1;
    const k = document.createElement("div");
    k.className = "tile-photo";
    const L = document.createElement("img");
    return L.decoding = "async", L.draggable = !1, L.addEventListener("load", () => q.classList.add("loaded")), L.addEventListener("error", () => q.classList.add("missing")), k.appendChild(L), q.appendChild(k), Yn.set(q, { img: L, photo: k, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(q), q;
  }
  function ve(T, q, k = !1) {
    const L = Yn.get(q);
    for (const Q of [L.img, ...L.cards.map((ie) => ie.firstChild)])
      Q.complete || Q.removeAttribute("src");
    if (L.asked = !1, q.classList.remove("loaded", "missing", "error", "found"), L.photo.style.backgroundImage = "", o.delete(T), L.kept = k && !q.contains(document.activeElement), L.kept) {
      i.push(q);
      return;
    }
    q.remove(), l.push(q);
  }
  function le(T, q) {
    const k = Yn.get(T);
    for (; k.cards.length < q; ) {
      const L = document.createElement("div");
      L.className = "print", L.hidden = !0;
      const Q = document.createElement("img");
      Q.decoding = "async", Q.draggable = !1, Q.fetchPriority = "low", Q.addEventListener("load", () => L.classList.add("in")), L.appendChild(Q), T.insertBefore(L, T.firstChild), L.style.setProperty("--deep", String(k.cards.length + 1)), k.cards.push(L);
    }
    k.tally || (k.tally = document.createElement("span"), k.tally.className = "tally-chip", k.tally.innerHTML = Gh + "<span>0</span>", k.photo.appendChild(k.tally));
  }
  const te = (T) => h === "plain" ? [] : Rv(T, $s[h].steps.length);
  function we(T, q, k, L, Q) {
    const ie = Yn.get(T);
    k.length && le(T, k.length), ie.frames = k, ie.w = L, ie.h = Q;
    for (const Le of ie.cards)
      Le.hidden || (Le.hidden = !0, Le.className = "print");
    ie.tally && (ie.tally.lastChild.firstChild.data = String(q.n));
  }
  function de(T, q) {
    const k = Pv(h, T.frames.length, T.w, T.h);
    T.frames.forEach((L, Q) => {
      const ie = T.cards[Q];
      ie.dataset.id = String(L.id), ie.className = q ? "print" : "print prompt", ie.style.setProperty("--rest", se(k[Q].rest)), ie.style.setProperty("--open", se(k[Q].open)), ie.hidden = !1, ie.firstChild.src = "/t/" + L.s + ".webp";
    });
  }
  const se = ({ y: T, s: q }) => `translateY(${T.toFixed(2)}px) scale(${q.toFixed(4)})`;
  let ce = 0;
  function N(T = ne()) {
    if (clearTimeout(ce), ce = 0, h === "plain" || !Y) return;
    const q = window.innerHeight, k = T - q / 2, L = wr(s, k, k + q * 2);
    if (L)
      for (let Q = s[L[0]].from; Q < s[L[1]].to; Q++) {
        const ie = Yn.get(o.get(Q));
        !ie || ie.asked || (ie.asked = !0, ie.frames.length && de(ie, I === 0 && !ie.kept && be.has(Q)));
      }
  }
  let ae = 0, xe = 0, I = 0;
  function V(T) {
    I < ll ? N(T) : (clearTimeout(ce), ce = setTimeout(() => {
      I = 0, N();
    }, hs));
  }
  function _e(T, q, k, L, Q, ie) {
    let Le = o.get(T);
    const Ve = a[T];
    if (!Le) {
      const bt = te(Ve);
      Le = ye(bt.length > 0), Le.dataset.index = String(T);
      const jt = Yn.get(Le).img;
      we(Le, Ve, bt, L, Q), jt.fetchPriority = ie ? "high" : "low", Le.classList.remove("loaded", "missing"), jt.src = "/t/" + Ve.s + ".webp";
      const bn = u?.has(Ve.s) ?? !1;
      Le.classList.toggle("backed", bn), bn || c.push(T), r.fill && r.fill(Le, Ve), Le.isConnected || t.appendChild(Le), o.set(T, Le);
    }
    Le.style.width = L + "px", Le.style.height = Q + "px", Le.style.transform = "translate(" + q + "px," + k + "px)";
  }
  function Te(T) {
    return T.tint === void 0 && (T.tint = T.th ? r.average(T.th) : null), T.tint;
  }
  function fe(T, q) {
    q.th && (q.url === void 0 && (q.url = r.thumbHash(q.th)), q.url && (Yn.get(T).photo.style.backgroundImage = "url(" + q.url + ")"));
  }
  function he() {
    O = 0;
    const T = performance.now() + Kh, q = [];
    for (const L of c) {
      const Q = o.get(L);
      Q && !Q.classList.contains("loaded") && q.push(L);
    }
    q.sort((L, Q) => Number(be.has(Q)) - Number(be.has(L)));
    let k = 0;
    for (; k < q.length && performance.now() < T; ) {
      const L = q[k++];
      fe(o.get(L), a[L]);
    }
    c.length = 0;
    for (const L of q.slice(k)) c.push(L);
    c.length && (O = requestAnimationFrame(he));
  }
  let W = 0;
  const be = /* @__PURE__ */ new Set();
  let Ae = 0, Ie = 0;
  function ze(T, q, k) {
    cancelAnimationFrame(Ae), Ae = 0;
    const L = k || !u ? 1 / 0 : performance.now() + Bh, Q = s[T[0]].from, ie = s[T[1]].to, Le = [];
    for (const He of o.keys()) (He < Q || He >= ie) && Le.push(He);
    const Ve = [];
    for (let He = T[0]; He <= T[1]; He++) Ve.push(He);
    const bt = window.innerHeight, jt = (He) => He.top < q + bt && He.top + He.height > q, bn = (He) => jt(He) ? 0 : He.top < q === H ? 1 : 2;
    Ve.sort((He, vt) => bn(s[He]) - bn(s[vt]) || (H ? vt - He : He - vt)), be.clear();
    for (const He of Ve) {
      if (!jt(s[He])) break;
      for (let vt = s[He].from; vt < s[He].to; vt++) be.add(vt);
    }
    let pr = !1, Qr = 0;
    const Bt = !We(q, bt);
    for (const He of Ve) {
      const vt = s[He];
      if (!(o.has(vt.from) && o.has(vt.to - 1))) {
        if (!(Bt && jt(vt)) && L < 1 / 0 && (pr = Qr++ >= qh || performance.now() > L))
          break;
        for (let An = vt.from; An < vt.to && Le.length; An++) {
          const gr = Le.pop();
          ve(gr, o.get(gr), !0);
        }
        Ee(vt, jt(vt));
      }
    }
    for (const He of i) He.remove();
    for (l.push(...i.splice(0)); Le.length && !(pr ||= performance.now() > L); ) {
      const He = Le.pop();
      ve(He, o.get(He));
    }
    pr && (Ae = requestAnimationFrame(() => Pe())), c.length && !O && (O = requestAnimationFrame(he));
  }
  function Ee(T, q) {
    for (const k of eo(T, a, R, h))
      _e(k.index, k.x, T.top + k.dy, k.w, T.height - k.dy, q);
  }
  function Pe(T = !1) {
    if (!Y) return;
    const q = window.innerHeight, k = window.scrollY, L = k - t.offsetTop, Q = performance.now();
    if (k !== ae) {
      H = k > 0 && k < ae;
      const jt = Math.max(1, Q - xe);
      I += (Math.abs(k - ae) / jt - I) * (1 - Math.exp(-jt / Yh)), ae = Z = k, xe = Q;
    } else Q - xe >= hs && (I = 0);
    u?.paint({
      rows: s,
      items: a,
      width: R,
      look: h,
      top: L,
      upward: H,
      vh: q,
      whole: p,
      between: (jt, bn) => wr(s, jt, bn)
    });
    const ie = We(L, q), Le = ie ? al : H ? vs : sl, Ve = ie ? al : H ? sl : vs, bt = wr(s, L - q * Le, L + q * (1 + Ve));
    if (bt) {
      if (k !== W && (W = k, Ot = H ? Math.max(0, s[bt[0]].from - Dh) : s[bt[0]].from), clearTimeout(Ie), !T && I >= ll && ie) {
        clearTimeout(ce), Ie = setTimeout(Pe, hs);
        return;
      }
      ze(bt, L, T), V(L);
    }
  }
  function We(T, q) {
    const k = u && wr(s, T, T + q);
    if (!k) return !1;
    const L = s[k[0]].from, Q = s[k[1]].to;
    let ie = 0;
    for (let Le = L; Le < Q; Le++) u.has(a[Le].s) || ie++;
    return ie <= (Q - L) * 0.1;
  }
  function Re(T = ne()) {
    return R <= 0 || !Y ? !1 : p - (T + window.innerHeight) < nl;
  }
  function qe() {
    return r.readAhead && Y && R > 0 && !y && a.length < Fh;
  }
  function nt() {
    qe() ? Xe(!0) : u ? u.load() : ot();
  }
  function ot() {
    for (let T = 0; T < rl; T++) K();
  }
  let lt = Promise.resolve();
  function Xe(T = !1) {
    return E || y || (E = !0, lt = it(T)), lt;
  }
  function pt(T) {
    typeof T.stacks == "number" ? (b = T.stacks, S = typeof T.total == "number" ? T.total : null, m = T.stacked ?? null) : typeof T.total == "number" && (b = T.total);
  }
  async function it(T) {
    const q = M;
    let k = !1;
    F({ loading: !T, count: a.length, exhausted: y, total: b, tiles: S, stacked: m });
    try {
      do {
        const L = await r.fetchPage(g);
        if (q !== M) return;
        for (const Q of L.photos) a.push(Q);
        g = L.next, y = g === null, pt(L), B(y), u?.spoil(), Pe(), u?.load(), F({ loading: !T, count: a.length, exhausted: y, total: b, tiles: S, stacked: m });
      } while (!y && Re());
    } catch (L) {
      k = !0, q === M && F({ error: String(L) });
    } finally {
      q === M && (E = !1, F({ loading: !1, count: a.length, exhausted: y, total: b, tiles: S, stacked: m }), k || nt());
    }
  }
  const ct = /* @__PURE__ */ new Set();
  let Tt = 0, Ot = 0;
  function Dt(T) {
    for (let q = 0; q < a.length; q++) {
      Ot >= a.length && (Ot = 0);
      const { s: k } = a[Ot++];
      if (!T(k)) return k;
    }
    return null;
  }
  const z = () => Dt((T) => ct.has(T) || u?.has(T));
  async function K() {
    if (!r.readAhead || Tt >= rl) return;
    Tt++;
    let T = 0;
    for (let q; Y && !E && T < 3 && (q = z()) !== null; ) {
      ct.add(q);
      try {
        await (await fetch("/t/" + q + ".webp", { priority: "low" })).arrayBuffer(), T = 0;
      } catch {
        T++, ct.delete(q), await new Promise((k) => setTimeout(k, 1e3));
      }
    }
    Tt--;
  }
  let ge = 0;
  function Fe() {
    Y && (Z = window.scrollY, !ge && (ge = requestAnimationFrame(() => {
      ge = 0;
      const T = ne();
      Pe(), Se && Ue(), Re(T) && Xe();
    })));
  }
  function Je(T) {
    const q = wr(s, ne(), ne() + window.innerHeight), k = [];
    if (q)
      for (const ie of s.slice(q[0], q[1] + 1))
        for (let Le = ie.from; Le < ie.to; Le++)
          k.push({ id: a[Le].id, at: Le, offset: ie.top - ne() });
    for (const [ie, Le] of Array.from(o)) ve(ie, Le);
    s.length = 0, c.length = 0, f = 0, p = 0, u?.spoil();
    let L = k[0];
    if (T) {
      T();
      const ie = new Map(a.flatMap((Ve, bt) => (Ve.m ?? [Ve]).map((jt) => [jt.id, bt]))), Le = k.filter((Ve) => ie.has(Ve.id)).map((Ve) => ({ ...Ve, at: ie.get(Ve.id), by: Math.abs(ie.get(Ve.id) - Ve.at) }));
      L = Le.reduce((Ve, bt) => bt.by < Ve.by ? bt : Ve, Le[0]);
    }
    B(y);
    const Q = L && s.find((ie) => ie.to > L.at);
    Q && window.scrollY > 0 && window.scrollTo(0, Q.top + t.offsetTop - L.offset), Pe(!0), Re() && Xe();
  }
  async function re() {
    const T = ++M;
    E = !0, F({ loading: !0 });
    const q = () => {
      if (!r.readAhead) return a.length;
      const ie = wr(s, ne(), ne() + window.innerHeight * (1 + vs));
      return ie ? s[ie[1]].to : 0;
    }, k = [];
    let L = null, Q = !1;
    try {
      do {
        const ie = await r.fetchPage(L);
        if (T !== M) return;
        k.push(...ie.photos), L = ie.next, pt(ie);
      } while (L !== null && k.length < q());
      E = !1, g = L, y = L === null, Je(() => {
        a.length = 0;
        for (const ie of k) a.push(ie);
      });
    } catch (ie) {
      Q = !0, T === M && F({ error: String(ie) });
    } finally {
      T === M && (Q && (E = !1), F({ loading: !1, count: a.length, exhausted: y, total: b, tiles: S, stacked: m }), Q || nt());
    }
  }
  function me() {
    if (!Y) return;
    const T = t.clientWidth;
    T === R || T <= 0 || (R = T, Je());
  }
  let Me = !1, Se = null, Ne = 0, Ce = null, je = !1;
  function ke(T, q) {
    const k = t.getBoundingClientRect();
    return { x: T - k.left, y: q - k.top };
  }
  function De(T) {
    Ce || (Ce = document.createElement("div"), Ce.className = "marquee", t.appendChild(Ce)), Ce.hidden = !1, Ce.style.width = T.right - T.left + "px", Ce.style.height = T.bottom - T.top + "px", Ce.style.transform = "translate(" + T.left + "px," + T.top + "px)";
  }
  function Ue() {
    if (!Se) return;
    const { x: T, y: q } = ke(Se.cx, Se.cy);
    if (!Se.live) {
      if (Math.abs(T - Se.ax) < ol && Math.abs(q - Se.ay) < ol) return;
      Se.live = !0, r.sweepStart(Se.index === null ? null : a[Se.index], Se.index);
    }
    const k = {
      left: Math.min(Se.ax, T),
      right: Math.max(Se.ax, T),
      top: Math.min(Se.ay, q),
      bottom: Math.max(Se.ay, q)
    };
    De(k), r.sweepMove(us(s, a, R, k, h).map((L) => a[L]));
  }
  function Ke(T) {
    if (je = !1, !Me || T.button !== 0 || T.shiftKey) return;
    const { x: q, y: k } = ke(T.clientX, T.clientY), Q = us(s, a, R, { left: q, top: k, right: q, bottom: k }, h);
    Se = {
      ax: q,
      ay: k,
      cx: T.clientX,
      cy: T.clientY,
      index: Q.length ? Q[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ze), window.addEventListener("pointerup", Ye), window.addEventListener("pointercancel", Ye);
  }
  function Ze(T) {
    Se && (Se.cx = T.clientX, Se.cy = T.clientY, !Ne && (Ne = requestAnimationFrame(() => {
      Ne = 0, Ue();
    })));
  }
  function Ye(T) {
    if (!Se) return;
    window.removeEventListener("pointermove", Ze), window.removeEventListener("pointerup", Ye), window.removeEventListener("pointercancel", Ye), cancelAnimationFrame(Ne), Ne = 0, Se.cx = T.clientX, Se.cy = T.clientY, Ue();
    const q = Se.live;
    Se = null, Ce && (Ce.hidden = !0), q && (je = !0, r.sweepEnd());
  }
  t.addEventListener("pointerdown", Ke);
  function Qe(T) {
    const q = T.target.closest(".tile");
    if (q || !u) return q;
    const { x: k, y: L } = ke(T.clientX, T.clientY), [Q] = us(s, a, R, { left: k, top: L, right: k, bottom: L }, h);
    return Q === void 0 ? null : (Pe(!0), o.get(Q) ?? null);
  }
  function Ge(T) {
    if (je) {
      je = !1;
      return;
    }
    const q = Qe(T);
    if (!q || !t.contains(q)) return;
    const k = Number(q.dataset.index), L = a[k];
    L && r.activate && r.activate(L, T, q, k);
  }
  t.addEventListener("click", Ge);
  function St(T) {
    const q = Yn.get(T.target.closest(".tile"));
    for (const k of q?.cards ?? []) k.classList.remove("prompt");
  }
  t.addEventListener("pointerover", St);
  function Mt(T) {
    const q = r.menu && Qe(T);
    if (!q) return;
    const k = Number(q.dataset.index);
    a[k] && r.menu(a[k], T, q, k);
  }
  t.addEventListener("contextmenu", Mt), window.addEventListener("scroll", Fe, { passive: !0 });
  let Lt = 0;
  const _t = new ResizeObserver(() => {
    clearTimeout(Lt), Lt = setTimeout(me, 100);
  });
  _t.observe(t);
  const qt = new IntersectionObserver(
    (T) => {
      Y && T.some((q) => q.isIntersecting) && Xe();
    },
    { rootMargin: "0px 0px " + nl + "px 0px" }
  );
  qt.observe(e);
  let Nt = 3, yt = 0;
  function Xt() {
    !r.readAhead || Nt-- <= 0 || (u = Ih(t, {
      next: () => Y ? Dt(u.asked) : null,
      colour: Te,
      arrived: () => {
        u.freshen() && Pe();
      },
      idle: ot,
      lost: () => {
        u = null, Je(), nt(), yt = setTimeout(() => {
          Xt(), nt();
        }, Hh);
      }
    }));
  }
  return R = t.clientWidth, Xe(), Xt(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset() {
      M++, E = !1;
      for (const [T, q] of Array.from(o)) ve(T, q);
      a.length = 0, s.length = 0, c.length = 0, f = 0, p = 0, g = null, b = null, S = null, m = null, y = !1, t.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Pe(), Xe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(T) {
      const q = typeof T == "number" ? T : null;
      q !== b && (b = q, G(), F({ total: b }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      if (r.fill)
        for (const [T, q] of o) r.fill(q, a[T]);
    },
    /** Draw the stacks another way, or not at all. */
    setLook(T) {
      T !== h && (h = T, R = t.clientWidth, Je());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(T) {
      T !== Y && (Y = T, clearTimeout(ce), T && (window.scrollTo(0, Z), me(), Pe(!0), P ? this.refresh() : Re() ? Xe() : nt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return P = !Y, P ? Promise.resolve() : (lt = re(), lt);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(T) {
      return { item: a[T], tile: o.get(T) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(T) {
      const q = (L) => L.id === T || L.m?.some((Q) => Q.id === T);
      let k = 0;
      for (; ; ) {
        for (; k < a.length; k++) if (q(a[k])) return k;
        if (y) return -1;
        const L = a.length;
        if (await Xe(), a.length === L) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(T) {
      const q = o.get(T);
      q && (q.classList.add("found"), setTimeout(() => q.classList.remove("found"), Wh));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(T) {
      for (; T >= f && !y; ) {
        const Q = f;
        if (await Xe(), f === Q) break;
      }
      const q = s.find((Q) => Q.to > T);
      if (!q) return null;
      const k = Math.max(0, (window.innerHeight - q.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + q.top - k)), Pe(!0);
      const L = o.get(T);
      return L ? { item: a[T], tile: L } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(T) {
      o.get(T)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(T) {
      Me = T;
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(T, q) {
      return a.slice(Math.min(T, q), Math.max(T, q) + 1);
    },
    destroy() {
      M++, Y = !1, t.removeEventListener("click", Ge), t.removeEventListener("pointerover", St), t.removeEventListener("contextmenu", Mt), clearTimeout(ce), t.removeEventListener("pointerdown", Ke), window.removeEventListener("pointermove", Ze), window.removeEventListener("pointerup", Ye), window.removeEventListener("pointercancel", Ye), window.removeEventListener("scroll", Fe), _t.disconnect(), qt.disconnect(), clearTimeout(Lt), clearTimeout(Ie), clearTimeout(yt), cancelAnimationFrame(Ae), cancelAnimationFrame(O), u?.destroy(), cancelAnimationFrame(Ne), Ce?.remove();
    }
  };
}
var Zh = /* @__PURE__ */ A('<main><div class="sentinel"></div></main>');
function il(t, e) {
  dt(e, !0);
  let r = oe(e, "key", 3, ""), a = oe(e, "total", 3, null), s = oe(e, "triage", 3, !1), o = oe(e, "look", 3, "plain"), l = oe(e, "active", 3, !0), i = oe(e, "excludedDirs", 19, () => []), c = oe(e, "selecting", 3, !1), u = oe(e, "selectedKeys", 19, () => []), f = oe(e, "onActivate", 3, () => {
  }), h = oe(e, "onMenu", 3, null), p = oe(e, "onOverride", 3, async () => null), g = oe(e, "onExcludeFolder", 3, () => {
  }), b = oe(e, "onState", 3, () => {
  }), S = oe(e, "onSweepStart", 3, () => {
  }), m = oe(e, "onSweepMove", 3, () => {
  }), y = oe(e, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ ee(null), R = /* @__PURE__ */ ee(null), M = null, O = "";
  const F = /* @__PURE__ */ D(() => new Set(u())), Y = { null: "exclude", exclude: "include", include: "clear" };
  function Z(I) {
    const V = I.toLowerCase().startsWith(Vr.toLowerCase()) ? I.slice(Vr.length + 1) : I;
    return V.length > 64 ? "…" + V.slice(-64) : V;
  }
  function H(I) {
    const V = document.createElement("div");
    V.className = "tile-path", I.appendChild(V);
    const _e = document.createElement("button");
    _e.className = "chip", _e.type = "button", I.appendChild(_e);
    const Te = document.createElement("button");
    Te.className = "dirchip", Te.type = "button", Te.textContent = "Exclude folder", I.appendChild(Te);
  }
  function P(I, V) {
    const _e = I.querySelector(".tile-path");
    _e && (_e.textContent = V.p ? Z(V.p) : "");
    const Te = I.querySelector(".dirchip");
    if (Te) {
      const he = vi(V.p ?? ""), W = he !== "" && Zs(i(), he);
      Te.hidden = he === "", Te.disabled = W, Te.dataset.state = W ? "exclude" : "none", Te.title = W ? `Already excluded: ${he}` : `Exclude everything in ${he}, subfolders too`;
    }
    const fe = I.querySelector(".chip");
    fe && (fe.dataset.state = V.o || "none", fe.textContent = V.o === "exclude" ? "Excluded" : V.o === "include" ? "Kept" : "Exclude this file", fe.title = V.o === "exclude" ? "You excluded this file. Click to keep it" : V.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  function B(I) {
    const V = document.createElement("span");
    V.className = "tick", I.appendChild(V);
  }
  function U(I, V) {
    I.dataset.selected = n(F).has(to(V)) ? "on" : "off";
  }
  pn(() => (M = Jh(n(E), n(R), {
    fetchPage: (I) => e.fetchPage(I),
    thumbHash: li,
    average: bd,
    readAhead: !s(),
    extend: s() ? H : B,
    fill: s() ? P : U,
    look: nn(() => o()),
    menu: h() ? (I, V, _e, Te) => {
      V.preventDefault(), h()(I, _e, Te, V.clientX, V.clientY);
    } : null,
    onState: (I) => b()(I),
    sweepStart: (I, V) => S()(I, V),
    sweepMove: (I) => m()(I),
    sweepEnd: () => y()(),
    activate: async (I, V, _e, Te) => {
      if (V.target.closest(".dirchip")) {
        g()(I);
        return;
      }
      if (!V.target.closest(".chip")) {
        f()(I, _e, Te, V.shiftKey);
        return;
      }
      const fe = Y[I.o ?? "null"];
      I.o = await p()(I, fe), P(_e, I);
    }
  }), O = r(), M.setSweeping(c()), M.setActive(l()), () => M?.destroy())), mt(() => {
    M?.setSweeping(c());
  }), mt(() => {
    const I = r(), V = a(), _e = l(), Te = o();
    M && (M.setActive(_e), _e && (M.setLook(Te), I !== O && (O = I, M.reset()), V !== null && M.setTotal(V)));
  });
  function G(I) {
    return M?.walkTo(I);
  }
  function ne() {
    return M?.refresh();
  }
  function ye(I) {
    return M?.at(I);
  }
  function ve(I) {
    M?.focus(I);
  }
  async function le(I) {
    return await M?.indexOf(I) ?? -1;
  }
  function te(I) {
    M?.flash(I);
  }
  function we(I, V) {
    return M?.itemsBetween(I, V) ?? [];
  }
  let de = "";
  mt(() => {
    const I = i().join(`
`);
    !M || I === de || (de = I, M.refill());
  });
  let se = null;
  mt(() => {
    const I = u();
    !M || I === se || (se = I, M.refill());
  });
  var ce = {
    walkTo: G,
    refresh: ne,
    tileAt: ye,
    focusTile: ve,
    indexOf: le,
    flash: te,
    itemsBetween: we
  }, N = Zh();
  let ae;
  var xe = d(N);
  return hn(xe, (I) => _(R, I), () => n(R)), hn(N, (I) => _(E, I), () => n(E)), j(() => {
    ae = Oe(N, 1, "canvas", null, ae, { selecting: c(), framed: o() === "framed" }), ue(N, "hidden", !l());
  }), w(t, N), ft(ce);
}
var Qh = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), $h = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), ep = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), tp = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), np = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), rp = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), ap = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), sp = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), op = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function lp(t, e) {
  dt(e, !0);
  let r = oe(e, "rows", 19, () => []), a = oe(e, "rules", 19, () => []), s = oe(e, "root", 3, null), o = oe(e, "picked", 3, null), l = oe(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ D(() => e.screen.rule !== !1);
  function c(b) {
    const S = e.screen.id === 0 && a().find((m) => m.predicate === b.key)?.term;
    return S ? Ya(S) : e.screen.label ? e.screen.label(b) : b.key;
  }
  const u = /* @__PURE__ */ D(() => new Map(r().map((b) => [
    b.key,
    e.screen.rule === !1 ? null : hi(a(), e.screen.toRule(b, s()))
  ]))), f = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = jn(), p = Be(h);
  {
    var g = (b) => {
      var S = op(), m = d(S), y = d(m), E = d(y);
      {
        var R = (H) => {
          var P = Qh();
          w(H, P);
        };
        X(E, (H) => {
          n(i) && H(R);
        });
      }
      var M = v(E), O = d(M), F = v(M, 3);
      {
        var Y = (H) => {
          var P = $h(), B = d(P);
          j(() => C(B, e.screen.heading[1])), w(H, P);
        };
        X(F, (H) => {
          e.screen.heading[1] && H(Y);
        });
      }
      var Z = v(m);
      st(Z, 21, r, Wn, (H, P, B) => {
        const U = /* @__PURE__ */ D(() => n(u).get(n(P).key));
        var G = sp();
        let ne;
        var ye = d(G);
        {
          var ve = (fe) => {
            const he = /* @__PURE__ */ D(() => l().has(n(P).key));
            var W = tp(), be = d(W);
            let Ae;
            var Ie = d(be);
            {
              var ze = (Ee) => {
                var Pe = ep();
                w(Ee, Pe);
              };
              X(Ie, (Ee) => {
                n(he) && Ee(ze);
              });
            }
            j(
              (Ee) => {
                Ae = Oe(be, 1, "check svelte-1v3p82v", null, Ae, { on: n(he) }), ue(be, "aria-checked", n(he)), ue(be, "aria-label", `Tick ${Ee ?? ""}`);
              },
              [() => c(n(P))]
            ), J("click", be, (Ee) => {
              Ee.stopPropagation(), e.oncheck(n(P), B, Ee.shiftKey);
            }), w(fe, W);
          };
          X(ye, (fe) => {
            n(i) && fe(ve);
          });
        }
        var le = v(ye), te = d(le), we = d(te);
        {
          var de = (fe) => {
            var he = np(), W = d(he);
            j(() => {
              ue(he, "aria-label", f[n(U)]), ue(W, "d", n(U) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(fe, he);
          };
          X(we, (fe) => {
            n(U) && fe(de);
          });
        }
        var se = v(te, 2);
        {
          var ce = (fe) => {
            var he = rp(), W = d(he);
            j(
              (be) => {
                ue(he, "aria-pressed", o() === n(P).key), C(W, be);
              },
              [() => c(n(P))]
            ), w(fe, he);
          }, N = (fe) => {
            var he = Kt();
            j((W) => C(he, W), [() => c(n(P))]), w(fe, he);
          };
          X(se, (fe) => {
            e.screen.sheet !== !1 ? fe(ce) : fe(N, -1);
          });
        }
        var ae = v(le), xe = d(ae), I = v(ae), V = d(I), _e = v(I);
        {
          var Te = (fe) => {
            var he = ap(), W = d(he);
            j(() => C(W, n(P).detail ?? "")), w(fe, he);
          };
          X(_e, (fe) => {
            e.screen.heading[1] && fe(Te);
          });
        }
        j(
          (fe, he) => {
            ne = Oe(G, 1, "svelte-1v3p82v", null, ne, {
              picked: o() === n(P).key,
              clickable: e.screen.sheet !== !1
            }), Oe(te, 1, `mark ${n(U) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(te, "title", f[n(U)] ?? ""), C(xe, fe), C(V, he);
          },
          [() => et(n(P).paths), () => gn(n(P).bytes)]
        ), J("click", G, () => e.onpick(n(P))), w(H, G);
      }), j(() => C(O, e.screen.heading[0] ?? "")), w(b, S);
    };
    X(p, (b) => {
      r().length && b(g);
    });
  }
  w(t, h), ft();
}
wt(["click"]);
var ip = /* @__PURE__ */ _n('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), cp = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), up = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), dp = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function cl(t, e) {
  dt(e, !0);
  let r = oe(e, "error", 3, !1), a = oe(e, "action", 3, null), s = oe(e, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  pn(() => (c(), i));
  var u = dp();
  let f;
  var h = d(u);
  {
    var p = (R) => {
      var M = ip();
      w(R, M);
    };
    X(h, (R) => {
      r() && R(p);
    });
  }
  var g = v(h, 2), b = d(g), S = v(g, 2);
  {
    var m = (R) => {
      var M = cp(), O = d(M);
      j(() => C(O, a().label)), J("click", M, () => {
        a().run(), s()();
      }), w(R, M);
    };
    X(S, (R) => {
      a() && R(m);
    });
  }
  var y = v(S, 2);
  {
    var E = (R) => {
      var M = up();
      J("click", M, () => s()()), w(R, M);
    };
    X(y, (R) => {
      r() && R(E);
    });
  }
  Ut(u, (R) => Wt?.(R)), j(() => {
    f = Oe(u, 1, "glass foot toast svelte-1q6vvua", null, f, { error: r() }), C(b, e.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Xr(1, u, () => jo, () => ({ duration: 180 })), Xr(2, u, () => jo, () => ({ duration: 120 })), w(t, u), ft();
}
wt(["focusin", "focusout", "click"]);
var fp = /* @__PURE__ */ _n('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), vp = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), hp = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), pp = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), gp = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), _p = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), bp = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), mp = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), wp = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), yp = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), xp = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function kp(t, e) {
  dt(e, !0);
  let r = oe(e, "version", 3, 0), a = oe(e, "excludedDirs", 19, () => []), s = oe(e, "picked", 3, null), o = oe(e, "busy", 3, !1), l = /* @__PURE__ */ ee(ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ee(ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ee(ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(ht(/* @__PURE__ */ new Set()));
  async function f(y) {
    _(c, new Set(n(c)).add(y), !0);
    const E = await e.onload(y), R = new Map(n(l)), M = new Set(n(u));
    E ? (R.set(y, E), M.delete(y)) : M.add(y), _(l, R, !0), _(u, M, !0), _(c, new Set([...n(c)].filter((O) => O !== y)), !0);
  }
  function h(y) {
    if (n(i).has(y)) {
      _(i, new Set([...n(i)].filter((E) => E !== y)), !0);
      return;
    }
    _(i, new Set(n(i)).add(y), !0), n(l).has(y) || f(y);
  }
  let p = -1;
  mt(() => {
    const y = r();
    if (y !== p) {
      p = y, n(i).has(e.root) || _(i, new Set(n(i)).add(e.root), !0);
      for (const E of n(i)) f(E);
    }
  });
  const g = /* @__PURE__ */ D(() => {
    const y = [], E = (F, Y, Z, H, P, B) => {
      const U = n(l).get(F), G = n(i).has(F);
      if (y.push({
        key: F,
        name: Y,
        depth: Z,
        paths: H,
        bytes: P,
        deeper: B,
        expanded: G,
        here: U?.here ?? null,
        truncated: !!U?.truncated,
        loading: n(c).has(F),
        failed: n(u).has(F),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Zs(a(), F)
      }), !(!G || !U))
        for (const ne of U.children)
          E(ne.path, ne.name, Z + 1, ne.paths, ne.bytes, ne.deeper);
    }, R = n(l).get(e.root), M = R ? R.children.reduce((F, Y) => F + Y.paths, 0) + R.here.paths : 0, O = R ? R.children.reduce((F, Y) => F + Y.bytes, 0) + R.here.bytes : 0;
    return E(e.root, e.root, 0, M, O, !0), y;
  }), b = 8;
  var S = xp(), m = v(d(S), 2);
  st(m, 17, () => n(g), (y) => y.key, (y, E) => {
    var R = yp(), M = Be(R);
    let O;
    var F = d(M);
    let Y;
    var Z = v(F, 2);
    {
      var H = (I) => {
        var V = vp(), _e = d(V);
        {
          var Te = (he) => {
            var W = Kt("…");
            w(he, W);
          }, fe = (he) => {
            var W = fp(), be = d(W);
            j(() => ue(be, "d", n(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(he, W);
          };
          X(_e, (he) => {
            n(E).loading ? he(Te) : he(fe, -1);
          });
        }
        j(() => {
          ue(V, "aria-expanded", n(E).expanded), ue(V, "aria-label", `${n(E).expanded ? "Close" : "Open"} ${n(E).name ?? ""}`), ue(V, "title", n(E).expanded ? "Close" : "Open");
        }), J("click", V, () => h(n(E).key)), w(I, V);
      }, P = (I) => {
        var V = hp();
        w(I, V);
      };
      X(Z, (I) => {
        n(E).deeper ? I(H) : I(P, -1);
      });
    }
    var B = v(Z, 2);
    {
      var U = (I) => {
        var V = pp(), _e = d(V);
        j(() => C(_e, n(E).key)), w(I, V);
      }, G = (I) => {
        var V = gp(), _e = d(V);
        j(() => {
          ue(V, "title", `Show the kept files in ${n(E).key ?? ""}`), C(_e, n(E).name);
        }), J("click", V, () => e.onpick(n(E))), w(I, V);
      };
      X(B, (I) => {
        n(E).depth === 0 ? I(U) : I(G, -1);
      });
    }
    var ne = v(B, 2), ye = d(ne), ve = v(ne, 2), le = d(ve), te = v(ve, 2), we = d(te);
    {
      var de = (I) => {
        var V = _p();
        j(() => {
          V.disabled = o() || n(E).excluded, ue(V, "aria-label", `Exclude ${n(E).name ?? ""}`), ue(V, "title", n(E).excluded ? "Already excluded" : `Exclude everything in ${n(E).key}, subfolders included. Saved at once.`);
        }), J("click", V, () => e.onexclude(n(E))), w(I, V);
      };
      X(we, (I) => {
        n(E).depth > 0 && I(de);
      });
    }
    var se = v(M, 2);
    {
      var ce = (I) => {
        var V = bp();
        let _e;
        j((Te) => _e = kt(V, "", _e, Te), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
          })
        ]), w(I, V);
      }, N = (I) => {
        var V = mp();
        let _e;
        var Te = d(V);
        j(
          (fe, he, W) => {
            _e = kt(V, "", _e, fe), C(Te, `${he ?? ""} files directly inside · ${W ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
            }),
            () => et(n(E).here.paths),
            () => gn(n(E).here.bytes)
          ]
        ), w(I, V);
      };
      X(se, (I) => {
        n(E).expanded && n(E).failed ? I(ce) : n(E).expanded && n(E).here && n(E).here.paths > 0 && I(N, 1);
      });
    }
    var ae = v(se, 2);
    {
      var xe = (I) => {
        var V = wp();
        let _e;
        j((Te) => _e = kt(V, "", _e, Te), [
          () => ({
            "padding-left": `${Math.min(n(E).depth, b) * 11 + 24}px`
          })
        ]), w(I, V);
      };
      X(ae, (I) => {
        n(E).truncated && I(xe);
      });
    }
    j(
      (I, V, _e) => {
        O = Oe(M, 1, "row svelte-pucy57", null, O, {
          picked: s() === n(E).key,
          gone: n(E).excluded
        }), Y = kt(F, "", Y, I), C(ye, V), C(le, _e);
      },
      [
        () => ({ width: `${Math.min(n(E).depth, b) * 11}px` }),
        () => et(n(E).paths),
        () => gn(n(E).bytes)
      ]
    ), w(y, R);
  }), w(t, S), ft();
}
wt(["click"]);
var Sp = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), Ep = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Tp = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Mp = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Ap = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Rp = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), Pp = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Cp = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Op(t, e) {
  dt(e, !0);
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
        ["headerSide", "Sides", 0, (U) => Math.floor(U / 2), 1],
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
  let i = /* @__PURE__ */ ee(ht(Iu())), c = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), f = /* @__PURE__ */ ee(ht(ui())), h = /* @__PURE__ */ ee(ht(window.innerWidth));
  const p = (U) => n(f) === "light" ? U.light : U.dark, g = (U) => U in yr ? yr : nr, b = (U) => `rgba(${U.r}, ${U.g}, ${U.b}, ${U.a})`, S = /* @__PURE__ */ D(() => JSON.stringify(n(i), null, 2));
  pn(() => {
    const U = localStorage.getItem(r);
    if (U)
      try {
        _(i, as(JSON.parse(U)), !0);
        return;
      } catch {
      }
    Vs();
  });
  function m(U) {
    _(i, as({ ...n(i), ...U }), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function y(U) {
    _(i, as(U), !0), localStorage.setItem(r, JSON.stringify(n(i))), _(u, !1);
  }
  function E(U) {
    m({ [U]: g(U)[U] });
  }
  function R() {
    _(f, di(n(f) === "dark" ? "light" : "dark"), !0);
  }
  async function M() {
    await navigator.clipboard.writeText(n(S)), _(u, !0);
  }
  var O = Cp();
  let F;
  var Y = d(O), Z = v(d(Y), 4), H = d(Z), P = v(Y, 2);
  {
    var B = (U) => {
      var G = Pp();
      {
        const Ae = (ze, Ee = rn, Pe = rn, We = rn) => {
          var Re = Sp();
          let qe;
          j(() => {
            qe = Oe(Re, 1, "undo svelte-1hh0fwb", null, qe, { idle: !Pe() }), ue(Re, "aria-label", `Reset ${Ee() ?? ""}`);
          }), J("click", Re, function(...nt) {
            We()?.apply(this, nt);
          }), w(ze, Re);
        };
        var ne = v(d(G), 2);
        st(ne, 17, () => a, Wn, (ze, Ee) => {
          var Pe = Tp(), We = d(Pe), Re = d(We), qe = v(We, 2), nt = d(qe), ot = v(qe, 2);
          st(ot, 17, () => n(Ee).rows, Wn, (lt, Xe) => {
            var pt = /* @__PURE__ */ D(() => Sr(n(Xe), 5));
            let it = () => n(pt)[0], ct = () => n(pt)[1], Tt = () => n(pt)[2], Ot = () => n(pt)[3], Dt = () => n(pt)[4];
            const z = /* @__PURE__ */ D(() => n(i)[it()] !== g(it())[it()]), K = /* @__PURE__ */ D(() => typeof Ot() == "function" ? Ot()(n(h)) : Ot());
            var ge = Ep();
            let Fe;
            var Je = d(ge), re = d(Je), me = v(Je, 2), Me = v(me, 2), Se = v(Me, 2);
            Ae(Se, ct, () => n(z), () => () => E(it())), j(() => {
              Fe = Oe(ge, 1, "row svelte-1hh0fwb", null, Fe, { moved: n(z) }), C(re, ct()), ue(me, "min", Tt()), ue(me, "max", n(K)), ue(me, "step", Dt()), ue(me, "aria-label", ct()), jr(me, n(i)[it()]), ue(Me, "min", Tt()), ue(Me, "max", n(K)), ue(Me, "step", Dt()), ue(Me, "aria-label", `${ct() ?? ""} value`), jr(Me, n(i)[it()]);
            }), J("input", me, (Ne) => m({ [it()]: Number(Ne.currentTarget.value) })), J("input", Me, (Ne) => m({ [it()]: Number(Ne.currentTarget.value) })), w(lt, ge);
          }), j(() => {
            C(Re, n(Ee).title), C(nt, n(Ee).note);
          }), w(ze, Pe);
        });
        var ye = v(ne, 2), ve = d(ye), le = v(ye, 2), te = d(le), we = v(le, 2);
        st(we, 17, () => zu, Wn, (ze, Ee) => {
          const Pe = /* @__PURE__ */ D(() => p(n(Ee))), We = /* @__PURE__ */ D(() => n(i)[n(Pe)]), Re = /* @__PURE__ */ D(() => n(Ee).base[n(Pe)]);
          var qe = Ap(), nt = d(qe), ot = d(nt), lt = v(ot), Xe = d(lt), pt = v(nt, 2), it = d(pt), ct = v(pt, 2);
          st(ct, 17, () => o, Wn, (z, K) => {
            var ge = /* @__PURE__ */ D(() => Sr(n(K), 3));
            let Fe = () => n(ge)[0], Je = () => n(ge)[1], re = () => n(ge)[2];
            const me = /* @__PURE__ */ D(() => n(We)[Fe()] !== n(Re)[Fe()]);
            var Me = Mp();
            let Se;
            var Ne = d(Me), Ce = d(Ne), je = v(Ne, 2), ke = v(je, 2), De = v(ke, 2);
            Ae(De, Je, () => n(me), () => () => m({
              [n(Pe)]: { ...n(We), [Fe()]: n(Re)[Fe()] }
            })), j(() => {
              Se = Oe(Me, 1, "row svelte-1hh0fwb", null, Se, { moved: n(me) }), C(Ce, Je()), ue(je, "max", re()), ue(je, "step", re() === 1 ? 0.01 : 1), ue(je, "aria-label", `${n(f) ?? ""} ${s[n(Ee).dark].title ?? ""} ${Je() ?? ""}`), jr(je, n(We)[Fe()]), ue(ke, "max", re()), ue(ke, "step", re() === 1 ? 0.01 : 1), ue(ke, "aria-label", `${n(f) ?? ""} ${s[n(Ee).dark].title ?? ""} ${Je() ?? ""} value`), jr(ke, n(We)[Fe()]);
            }), J("input", je, (Ue) => m({
              [n(Pe)]: {
                ...n(We),
                [Fe()]: Number(Ue.currentTarget.value)
              }
            })), J("input", ke, (Ue) => m({
              [n(Pe)]: {
                ...n(We),
                [Fe()]: Number(Ue.currentTarget.value)
              }
            })), w(z, Me);
          });
          var Tt = v(ct, 2);
          let Ot;
          var Dt = d(Tt);
          j(
            (z, K) => {
              C(ot, `${s[n(Ee).dark].title ?? ""} `), C(Xe, n(f)), C(it, s[n(Ee).dark].note), Ot = kt(Tt, "", Ot, z), C(Dt, K);
            },
            [
              () => ({ background: b(n(We)) }),
              () => b(n(We))
            ]
          ), w(ze, qe);
        });
        var de = v(we, 2), se = v(d(de), 4);
        let Ie;
        var ce = d(se), N = d(ce), ae = v(ce, 2);
        Ae(ae, () => "Blur at the edge", () => n(i).blurEdge !== yr.blurEdge, () => () => E("blurEdge"));
        var xe = v(de, 2), I = v(d(xe), 4);
        st(I, 21, () => l, Wn, (ze, Ee) => {
          var Pe = /* @__PURE__ */ D(() => Sr(n(Ee), 2));
          let We = () => n(Pe)[0], Re = () => n(Pe)[1];
          var qe = Rp(), nt = d(qe), ot = d(nt), lt = v(nt);
          j(() => {
            C(ot, We()), C(lt, ` — ${Re() ?? ""}`);
          }), w(ze, qe);
        });
        var V = v(xe, 2), _e = v(d(V), 4), Te = d(_e), fe = v(Te, 2), he = v(fe, 2), W = d(he), be = v(_e, 2);
        j(() => {
          C(ve, `The five colours below are per theme, and you are editing the ${n(f) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(te, `Edit the ${n(f) === "dark" ? "light" : "dark"} colours`), Ie = Oe(se, 1, "row toggle svelte-1hh0fwb", null, Ie, { moved: n(i).blurEdge !== yr.blurEdge }), Eu(N, n(i).blurEdge), C(W, n(u) ? "Copied" : "Copy"), jr(be, n(S));
        }), J("click", le, R), J("change", N, (ze) => m({ blurEdge: ze.currentTarget.checked })), J("click", Te, () => y(nr)), J("click", fe, () => y(yr)), J("click", he, M);
      }
      w(U, G);
    };
    X(P, (U) => {
      n(c) && U(B);
    });
  }
  j(() => {
    F = Oe(O, 1, "tuner svelte-1hh0fwb", null, F, { folded: !n(c) }), ue(Z, "title", n(c) ? "Fold away" : "Open"), C(H, n(c) ? "–" : "+");
  }), $l("innerWidth", (U) => _(h, U, !0)), J("click", Z, () => _(c, !n(c))), w(t, O), ft();
}
wt(["click", "input", "change"]);
function ps(t, e, r, a) {
  const s = t + e;
  return s < 0 || s >= r && a ? null : s;
}
var Lp = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), Np = /* @__PURE__ */ A("<h2> </h2>"), jp = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), zp = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Ip = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Fp = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), Dp = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), qp = /* @__PURE__ */ A("<!> <!> <!>", 1), Bp = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Hp = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Kp = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Up = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Yp = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Wp = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), Gp = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Xp = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Vp = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Jp = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), Zp = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), Qp = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function $p(t, e) {
  dt(e, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ ee("grid"), s = /* @__PURE__ */ ee(0), o = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ ee(ht([])), i = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(null), u = /* @__PURE__ */ ee(ht(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ ee(null), h = /* @__PURE__ */ ee(null), p = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), b = /* @__PURE__ */ ee(null), S = /* @__PURE__ */ ee(!1), m = /* @__PURE__ */ ee(!1), y = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee(!1), R = /* @__PURE__ */ ee(ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), M = /* @__PURE__ */ ee(null), O = /* @__PURE__ */ ee(null), F = /* @__PURE__ */ ee(0), Y = /* @__PURE__ */ ee(null), Z = /* @__PURE__ */ ee(ht({})), H = /* @__PURE__ */ ee("newest"), P = /* @__PURE__ */ ee(ht(qf())), B = /* @__PURE__ */ ee(null), U = /* @__PURE__ */ ee(null), G = /* @__PURE__ */ ee(null), ne = /* @__PURE__ */ ee(null), ye = /* @__PURE__ */ ee(ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ve = /* @__PURE__ */ D(() => n(G) ? n(ne) : n(U)), le = /* @__PURE__ */ D(() => n(G) ? n(ye) : n(R));
  let te = /* @__PURE__ */ ee(null), we = /* @__PURE__ */ ee(!1), de = /* @__PURE__ */ ee(ht([])), se = /* @__PURE__ */ ee(null), ce = null;
  const N = /* @__PURE__ */ D(() => qo[n(s)]), ae = /* @__PURE__ */ D(() => n(N).table !== !1), xe = /* @__PURE__ */ D(() => n(ae) || n(N).tree === !0), I = /* @__PURE__ */ D(() => n(N).sheet !== !1 && (n(c) !== null || !n(xe))), V = /* @__PURE__ */ D(() => ({
    sort: n(H),
    ...Uo(n(P)),
    ...Object.fromEntries(Object.entries(n(Z)).filter(([, x]) => x.length > 0))
  })), _e = /* @__PURE__ */ D(() => n(Z).kind?.length ? { kind: n(Z).kind } : {}), Te = /* @__PURE__ */ D(() => ({
    sort: "oldest",
    day: n(G)?.day,
    ...Uo(n(P)),
    ...n(_e)
  })), fe = /* @__PURE__ */ D(() => n(P).on ? n(P).look : "plain"), he = /* @__PURE__ */ D(() => n(de).map((x) => x.key)), W = /* @__PURE__ */ D(() => yh(n(de))), be = /* @__PURE__ */ D(() => _i(n(P)));
  mt(() => {
    n(be), nn(() => {
      _(de, [], !0), n(
        O
        // it would bring back stacks that are gone
      )?.undo && _(O, null);
    });
  }), mt(() => {
    n(V), nn(() => {
      _(se, null);
    });
  });
  const Ae = /* @__PURE__ */ D(() => n(a) === "grid" ? `grid:${JSON.stringify(n(V))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Ie = /* @__PURE__ */ D(() => n(N).rule === !1 || n(u).size === 0 ? [] : n(l).filter((x) => n(u).has(x.key)).map((x) => n(N).toRule(x, n(o))).filter((x) => x && hi(n(h)?.rules ?? [], x) !== "exclude")), ze = /* @__PURE__ */ D(() => (n(h)?.rules ?? []).filter((x) => x.decision === "exclude" && x.term?.column === "dir_under").map((x) => String(x.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ee = Cu();
  function Pe(x, $ = null) {
    const { text: pe, again: rt } = _v(x), ut = new Set(n(M)?.retries);
    $ && rt && ut.add($), _(M, { text: pe, retries: ut }, !0);
  }
  function We() {
    const { retries: x } = n(M);
    _(M, null);
    for (const $ of x) $();
  }
  async function Re(x, $ = null) {
    try {
      return n(M)?.retries.size || _(M, null), await x();
    } catch (pe) {
      return Pe(pe, $), null;
    }
  }
  function qe(x, { undo: $ = null } = {}) {
    _(O, { text: x, undo: $ }, !0);
  }
  const nt = () => n(ve)?.refresh();
  async function ot(x) {
    const $ = await x;
    return n(M)?.retries.has(nt) && _(M, null), $;
  }
  function lt({ error: x, ...$ }) {
    return x && Pe(x, nt), $;
  }
  const Xe = Ou(
    () => {
      _(m, !0), Re(async () => {
        const x = n(c), $ = x?.at === "end" || x?.at === void 0 ? void 0 : 0, { stale: pe, value: rt } = await Ee(() => Et.counts(x, $));
        pe || (_(h, rt, !0), _(p, x, !0));
      }).finally(() => {
        _(m, !1);
      });
    },
    220
  );
  async function pt() {
    _(g, "loading");
    const x = await Re(() => Et.files());
    _(g, x, !0), _(S, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function it(x = !1) {
    if (n(a) !== "triage" || !n(ae)) {
      _(l, [], !0);
      return;
    }
    _(E, !0);
    const $ = n(N).name === "source_folder" && n(o) ? { root: n(o) } : {};
    x && ($.live = "1");
    const pe = await Re(() => Et.screen(n(N).name, $));
    _(l, pe?.rows ?? [], !0), _(E, !1);
  }
  let ct = !1;
  mt(() => {
    n(s), n(a), nn(() => {
      _(i, null), _(c, null), _(o, null), K(), n(a) === "triage" && (it(), Xe.now(), ct || (ct = !0, pt()));
    });
  }), mt(() => {
    n(o), nn(() => {
      n(a) === "triage" && (K(), it());
    });
  });
  async function Tt() {
    await Re(
      async () => {
        _(Y, await Et.facets(), !0);
      },
      Tt
    );
  }
  pn(Tt), mt(() => {
    if (!n(Y)) return;
    const x = n(Y).stacking?.levels ?? [];
    nn(() => {
      const $ = Bf(n(P), x);
      $ !== n(P) && _(P, Ko($), !0);
    });
  });
  function Ot(x, $) {
    _(Z, { ...n(Z), [x]: $ }, !0);
  }
  function Dt(x) {
    if (n(N).sheet !== !1) {
      if (n(N).drill && !n(o)) {
        _(i, x.key, !0), _(
          c,
          {
            ...n(N).toRule(x, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(o, x.key, !0), Xe();
        return;
      }
      _(i, x.key, !0), _(
        c,
        {
          ...n(N).toRule(x, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Xe();
    }
  }
  function z(x, $, pe) {
    const rt = new Set(n(u)), ut = !rt.has(x.key), Jt = pe && n(f) !== null ? n(l).findIndex((gt) => gt.key === n(f)) : -1, [sn, At] = Jt < 0 ? [$, $] : Jt < $ ? [Jt, $] : [$, Jt];
    for (let gt = sn; gt <= At; gt++)
      ut ? rt.add(n(l)[gt].key) : rt.delete(n(l)[gt].key);
    _(u, rt, !0), _(f, x.key, !0);
  }
  function K() {
    _(u, /* @__PURE__ */ new Set(), !0), _(f, null);
  }
  function ge(x) {
    _(c, x, !0), _(
      i,
      null
      // it no longer corresponds to a row
    ), Xe();
  }
  function Fe(x = !1) {
    _(c, null), _(i, null), x && _(o, null), Xe.now();
  }
  async function Je() {
    _(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Hc(F), await it(), Xe.now();
  }
  async function re() {
    if (!n(c)) return;
    _(y, !0);
    const x = n(c).at === "end" ? void 0 : 0, $ = await Re(() => Et.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      },
      x
    ));
    _(y, !1), $ && (_(c, null), _(i, null), await Je());
  }
  async function me() {
    const x = n(Ie);
    if (!x.length) {
      K();
      return;
    }
    _(y, !0);
    for (const $ of x)
      if (!await Re(() => Et.addRule({
        column: $.column,
        op: $.op,
        value: $.value,
        decision: "exclude",
        note: `screen ${n(N).id} ${n(N).title}`
      }))) break;
    _(y, !1), K(), _(c, null), _(i, null), await Je();
  }
  async function Me(x) {
    if (!x || Zs(n(ze), x)) return;
    _(y, !0);
    const $ = await Re(() => Et.addRule({
      column: "dir_under",
      op: "=",
      value: x,
      decision: "exclude",
      note: `screen ${n(N).id} ${n(N).title}`
    }));
    _(y, !1), $ && await Je();
  }
  const Se = (x) => Me(vi(x.p ?? "")), Ne = (x) => Me(x.key);
  async function Ce(x) {
    _(y, !0), await Re(() => Et.deleteRule(x.id)), _(y, !1), await Je();
  }
  async function je(x, $) {
    _(y, !0), await Re(() => Et.moveRule(x.id, $)), _(y, !1), await Je();
  }
  async function ke() {
    await Re(async () => {
      _(Y, await Et.facets(), !0);
    });
  }
  async function De(x, $) {
    const pe = await Re(() => Et.override(x.s, $));
    return pe ? (_(S, !0), Xe(), pe.decision) : x.o ?? null;
  }
  async function Ue(x) {
    if (n(a) !== "grid") return Et.page(n(c), x);
    const $ = n(Ae), pe = x ? 1e3 : 200, rt = await ot(Et.photos({ limit: pe, ...n(V), ...x || {} }));
    return n(de).length && $ === n(Ae) && _(de, mh(n(de), rt.photos.map(la)), !0), rt;
  }
  const Ke = (x) => x.m ?? [{ id: x.id, s: x.s, w: x.w, h: x.h }];
  function Ze(x, $, pe, rt = !1) {
    if (n(a) === "grid") {
      if (n(we) && !n(G)) {
        if (rt && n(se) !== null) {
          const ut = n(U)?.itemsBetween(n(se), pe) ?? [];
          _(de, Qo(n(de), ut.map(la), !Qe(x)), !0);
        } else
          _(de, Zo(n(de), la(x)), !0);
        _(se, pe, !0);
        return;
      }
      Ye(x, $, pe);
      return;
    }
    Re(() => Et.revealOrigin(x.id));
  }
  function Ye(x, $, pe) {
    _(
      B,
      {
        name: x.k ?? null,
        frames: Ke(x),
        cover: x.id,
        origin: $ && Xh($),
        prints: $ ? Vh($) : /* @__PURE__ */ new Map(),
        at: pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Qe = (x) => n(de).some(($) => $.key === to(x));
  function Ge(x, $) {
    ce = {
      from: n(de),
      adding: x === null || !Qe(x)
    }, $ !== null && _(se, $, !0);
  }
  function St(x) {
    _(de, Qo(ce.from, x.map(la), ce.adding), !0);
  }
  function Mt() {
    ce = null;
  }
  function Lt() {
    _(de, [], !0), _(se, null);
  }
  function _t() {
    const x = n(de);
    Lt(), !(x.length < 2) && qe("Selection cleared", {
      undo: () => {
        _(we, !0), _(de, x, !0);
      }
    });
  }
  function qt(x, $) {
    _(we, !0), _(de, Zo(n(de), la(x)), !0), _(se, $, !0);
  }
  const Nt = /* @__PURE__ */ D(() => n(B) !== null && ps(n(B).at, -1, n(le).count, n(le).exhausted) !== null), yt = /* @__PURE__ */ D(() => n(B) !== null && ps(n(B).at, 1, n(le).count, n(le).exhausted) !== null), Xt = 120;
  let T = !1, q = 0;
  async function k(x, $ = !1) {
    const pe = performance.now();
    if (!n(B) || T || $ && pe - q < Xt) return;
    const rt = ps(n(B).at, x, n(le).count, n(le).exhausted);
    if (rt !== null) {
      q = pe, T = !0;
      try {
        const ut = await n(ve)?.walkTo(rt);
        if (!ut || !n(B)) return;
        Ye(ut.item, ut.tile, rt), n(B).still = !0;
      } finally {
        T = !1;
      }
    }
  }
  mt(() => {
    const x = n(B)?.at;
    if (x === void 0) return;
    const $ = setTimeout(
      () => {
        for (const pe of [x + 1, x - 1]) {
          const rt = pe >= 0 && pe < n(le).count ? n(ve)?.tileAt(pe)?.item : null;
          rt && (new Image().src = `/d/${rt.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout($);
  });
  async function L() {
    const x = n(B)?.at ?? null;
    _(B, null), await hr(), x !== null && n(ve)?.focusTile(x);
  }
  function Q(x) {
    Re(() => Et.revealPhoto(x.id));
  }
  let ie = /* @__PURE__ */ ee(!1);
  async function Le(x) {
    if (n(ie)) return !1;
    _(ie, !0);
    try {
      return await Re(async () => (await Et.fixStack(x), !0)) ? (n(
        G
        // hidden, so it waits until it is shown
      ) && n(U)?.refresh(), await n(ve)?.refresh(), !0) : !1;
    } finally {
      _(ie, !1);
    }
  }
  async function Ve(x, $) {
    const { frames: pe, cover: rt, taken: ut } = n(B), Jt = x === "cover" ? xv(pe, $) : x === "remove" ? kv($) : Sv(pe, ut);
    if (!await Le(Jt) || (qe(x === "reset" && pe.length === 1 ? "Put back in its stack" : bt[x]), !n(B))) return;
    const sn = x === "remove" ? pe.filter((ir) => ir.id !== $.id) : pe, At = x === "cover" ? $ : sn.find((ir) => ir.id === rt) ?? sn[0], gt = await n(ve)?.indexOf(At.id) ?? -1;
    if (!n(B)) return;
    if (gt < 0) {
      _(B, null);
      return;
    }
    const { item: on, tile: Fn } = n(ve).tileAt(gt);
    Ye(on, Fn, gt), n(B).still = !0, n(B).taken = x === "remove" ? [...ut, $.s] : x === "reset" ? [] : ut;
  }
  const bt = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function jt() {
    const [x] = n(de)[0].ids, { photos: $ } = n(W);
    if (!await Le(yv(n(de)))) return;
    Lt(), qe(`Stacked ${et($)} photos`);
    const pe = await n(U)?.indexOf(x) ?? -1;
    pe >= 0 && n(U).flash(pe);
  }
  function bn(x, $, pe, rt, ut) {
    _(te, { item: x, tile: $, at: pe, x: rt, y: ut }, !0);
  }
  function pr({ item: x, tile: $, at: pe }) {
    return [
      {
        label: x.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ye(x, $, pe)
      },
      ...n(G) ? [] : [{ label: "Same day", run: () => An(x.id, pe) }],
      { label: "Show in folder", run: () => Q(x) },
      ...n(G) ? [] : [
        {
          label: Qe(x) ? "Deselect" : "Select",
          run: () => qt(x, pe)
        }
      ]
    ];
  }
  const Qr = (x) => Et.day({ photo: x, ...n(_e) }).catch(() => null), Bt = (x) => location.pathname + (x ? `?day=${x}` : "");
  async function He(x, $) {
    const pe = await Re(() => Et.day({ ...x, ...n(_e) }), $);
    return pe && !pe.day && qe("That photo has no date, so it is not in any day"), pe?.day ? pe : null;
  }
  let vt = null;
  async function An(x, $) {
    const pe = await He({ photo: x }, () => An(x, $));
    !pe || n(G) || (_(B, null), vt = $, history.pushState({ photo: x, entered: !0 }, "", Bt(pe.day)), _(G, { ...pe, photo: x }, !0));
  }
  async function gr(x) {
    const $ = await He({ day: x }, () => gr(x));
    !$ || !n(G) || (history.replaceState({ ...history.state, photo: null }, "", Bt($.day)), _(G, { ...$, photo: null }, !0));
  }
  function $r() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Bt(null)), Sa();
  }
  async function Sa() {
    _(B, null), _(te, null), n(G) && (_(G, null), await hr(), vt !== null && n(U)?.flash(vt), vt = null);
  }
  async function In() {
    const x = new URLSearchParams(location.search).get("day"), $ = x ? await He({ day: x }, In) : null;
    if (!$) {
      Sa();
      return;
    }
    _(B, null), _(te, null), _(G, { ...$, photo: history.state?.photo ?? null }, !0);
  }
  pn(In), mt(() => {
    const x = n(G)?.photo, $ = n(ne);
    !x || !$ || nn(async () => {
      const pe = await $.indexOf(x);
      pe < 0 || n(G)?.photo !== x || (await $.walkTo(pe), $.flash(pe));
    });
  });
  const lr = (x) => ot(Et.photos({ limit: 500, ...n(Te), ...x || {} }));
  async function ea() {
    const { photos: x } = n(W);
    try {
      await navigator.clipboard.writeText(kh(
        {
          stacking: n(P),
          sort: n(H),
          filters: n(Z)
        },
        n(de)
      )), qe(`Copied the ${x === 1 ? "id" : "ids"} of ${et(x)} ${x === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        M,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function bi(x) {
    x.key !== "Escape" || n(a) !== "grid" || n(B) || n(te) || document.querySelector(".popover") || (n(G) ? $r() : n(de).length ? _t() : _(we, !1));
  }
  mt(() => {
    document.title = n(G) ? `${Br(n(G).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var no = Qp();
  Ct("popstate", Zt, In), Ct("keydown", Zt, bi, !0);
  var ro = Be(no);
  {
    var mi = (x) => {
      {
        let $ = /* @__PURE__ */ D(() => n(P).on && n(de).length > 1 ? jt : null);
        hv(x, {
          get facets() {
            return n(Y);
          },
          get filters() {
            return n(Z);
          },
          get sort() {
            return n(H);
          },
          get stacking() {
            return n(P);
          },
          get total() {
            return n(le).total;
          },
          get tiles() {
            return n(le).tiles;
          },
          get stacked() {
            return n(le).stacked;
          },
          get loading() {
            return n(le).loading;
          },
          get day() {
            return n(G);
          },
          onday: gr,
          onleaveday: $r,
          get selecting() {
            return n(we);
          },
          get selectedTally() {
            return n(W);
          },
          onfilter: Ot,
          onsort: (pe) => _(H, pe, !0),
          onstack: (pe) => _(P, Ko(pe), !0),
          onclear: () => _(Z, {}, !0),
          onselecting: (pe) => {
            _(we, pe, !0), pe || _t();
          },
          oncopy: ea,
          get onstackthese() {
            return n($);
          },
          get fixing() {
            return n(ie);
          },
          ondeselect: _t,
          ontriage: () => _(a, "triage")
        });
      }
    };
    X(ro, (x) => {
      n(a) === "grid" && x(mi);
    });
  }
  var ao = v(ro, 2);
  {
    var wi = (x) => {
      Op(x, {});
    };
    X(ao, (x) => {
      r && x(wi);
    });
  }
  var Za = v(ao, 2);
  let so;
  var oo = d(Za);
  {
    var yi = (x) => {
      var $ = Bp(), pe = d($), rt = v(pe, 4);
      st(rt, 21, () => qo, Wn, (Vt, ln, Dn) => {
        var xt = Lp();
        let cn;
        var Rn = d(xt), Zn = d(Rn), Ht = v(Rn, 1, !0);
        j(() => {
          cn = Oe(xt, 1, "nav svelte-1n46o8q", null, cn, { on: Dn === n(s) }), ue(xt, "aria-current", Dn === n(s) ? "page" : void 0), C(Zn, n(ln).id), C(Ht, n(ln).title);
        }), J("click", xt, () => _(s, Dn, !0)), w(Vt, xt);
      });
      var ut = v(rt, 2);
      {
        var Jt = (Vt) => {
          var ln = Np(), Dn = d(ln);
          j(() => C(Dn, n(N).picker)), w(Vt, ln);
        };
        X(ut, (Vt) => {
          n(N).picker && Vt(Jt);
        });
      }
      var sn = v(ut, 2);
      {
        var At = (Vt) => {
          var ln = qp(), Dn = Be(ln);
          {
            var xt = (Ht) => {
              var $t = Fp(), en = d($t);
              {
                var Pn = (Bn) => {
                  var Hn = jp(), tn = Be(Hn), Kn = /* @__PURE__ */ D(() => Fe.bind(null, !0)), ta = v(tn, 2), na = d(ta);
                  j(() => C(na, `in ${n(o) ?? ""}`)), J("click", tn, function(...ra) {
                    n(Kn)?.apply(this, ra);
                  }), w(Bn, Hn);
                }, qn = (Bn) => {
                  var Hn = Ip(), tn = Be(Hn), Kn = d(tn), ta = v(tn, 2);
                  {
                    var na = (ra) => {
                      var Li = zp();
                      w(ra, Li);
                    };
                    X(ta, (ra) => {
                      n(l)[0]?.scope === "whole inventory" && ra(na);
                    });
                  }
                  j(() => C(Kn, n(N).relive)), J("click", tn, () => it(!0)), w(Bn, Hn);
                };
                X(en, (Bn) => {
                  n(N).drill && n(o) ? Bn(Pn) : Bn(qn, -1);
                });
              }
              w(Ht, $t);
            };
            X(Dn, (Ht) => {
              (n(N).drill && n(o) || n(N).relive) && Ht(xt);
            });
          }
          var cn = v(Dn, 2);
          {
            var Rn = (Ht) => {
              var $t = Dp();
              w(Ht, $t);
            };
            X(cn, (Ht) => {
              n(E) && Ht(Rn);
            });
          }
          var Zn = v(cn, 2);
          {
            let Ht = /* @__PURE__ */ D(() => n(h)?.rules ?? []);
            lp(Zn, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(N);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Ht);
              },
              get picked() {
                return n(i);
              },
              onpick: Dt,
              oncheck: z
            });
          }
          w(Vt, ln);
        };
        X(sn, (Vt) => {
          n(ae) && Vt(At);
        });
      }
      var gt = v(sn, 2);
      {
        var on = (Vt) => {
          kp(Vt, {
            get root() {
              return Vr;
            },
            get version() {
              return n(F);
            },
            get excludedDirs() {
              return n(ze);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(y);
            },
            onload: (ln) => Re(() => Et.tree(ln)),
            onpick: Dt,
            onexclude: Ne
          });
        };
        X(gt, (Vt) => {
          n(N).tree && Vt(on);
        });
      }
      var Fn = v(gt, 2);
      {
        let Vt = /* @__PURE__ */ D(() => n(h)?.rules ?? []), ln = /* @__PURE__ */ D(() => n(h)?.unmatched ?? null);
        bh(Fn, {
          get rules() {
            return n(Vt);
          },
          get unmatched() {
            return n(ln);
          },
          get busy() {
            return n(y);
          },
          ondelete: Ce,
          onmove: je
        });
      }
      var ir = v(Fn, 2);
      ch(ir, { oncomplete: ke }), J("click", pe, () => _(a, "grid")), w(x, $);
    };
    X(oo, (x) => {
      n(a) === "triage" && x(yi);
    });
  }
  var xi = v(oo, 2), lo = d(xi);
  {
    var ki = (x) => {
      var $ = Gp(), pe = Be($), rt = d(pe), ut = v(pe, 2), Jt = d(ut), sn = v(ut, 2);
      Mf(sn, {
        get counts() {
          return n(h);
        },
        get files() {
          return n(g);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(S);
        },
        get busy() {
          return n(m);
        },
        onfiles: pt
      });
      var At = v(sn, 2);
      {
        var gt = (xt) => {
          Qv(xt, {});
        };
        X(At, (xt) => {
          n(N).name === "dimensions" && xt(gt);
        });
      }
      var on = v(At, 2);
      {
        var Fn = (xt) => {
          var cn = Hp(), Rn = d(cn), Zn = d(Rn), Ht = v(Rn, 2), $t = d(Ht);
          {
            var en = (tn) => {
              var Kn = Kt("Already excluded.");
              w(tn, Kn);
            }, Pn = (tn) => {
              var Kn = Kt();
              j(
                (ta, na) => C(Kn, `Saves ${ta ?? ""} exclude ${n(Ie).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${na ?? ""}`),
                [
                  () => et(n(Ie).length),
                  () => n(Ie).length < n(u).size ? ` ${et(n(u).size - n(Ie).length)} already excluded.` : ""
                ]
              ), w(tn, Kn);
            };
            X($t, (tn) => {
              n(Ie).length ? tn(Pn, -1) : tn(en);
            });
          }
          var qn = v(Ht, 2), Bn = d(qn), Hn = v(qn, 2);
          j(
            (tn, Kn) => {
              C(Zn, `${tn ?? ""} ticked`), qn.disabled = n(y) || !n(Ie).length, C(Bn, Kn), Hn.disabled = n(y);
            },
            [
              () => et(n(u).size),
              () => n(y) ? "Saving…" : `Exclude ${et(n(Ie).length)}`
            ]
          ), J("click", qn, me), J("click", Hn, K), w(xt, cn);
        };
        X(on, (xt) => {
          n(u).size && xt(Fn);
        });
      }
      var ir = v(on, 2);
      {
        let xt = /* @__PURE__ */ D(() => n(p) === n(c) ? n(h) : null);
        vh(ir, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(N);
          },
          get saving() {
            return n(y);
          },
          get counts() {
            return n(xt);
          },
          get busy() {
            return n(m);
          },
          onedit: ge,
          onconfirm: re,
          onclear: Fe
        });
      }
      var Vt = v(ir, 2);
      {
        var ln = (xt) => {
          var cn = Kp(), Rn = d(cn), Zn = d(Rn);
          {
            var Ht = (en) => {
              var Pn = Kt("No kept files match.");
              w(en, Pn);
            }, $t = (en) => {
              var Pn = Kt();
              j((qn) => C(Pn, `${qn ?? ""} files${n(R).loading ? " · loading…" : ""}`), [() => et(n(R).total ?? n(R).count)]), w(en, Pn);
            };
            X(Zn, (en) => {
              n(R).exhausted && !n(R).count ? en(Ht) : en($t, -1);
            });
          }
          w(xt, cn);
        }, Dn = (xt) => {
          var cn = Wp(), Rn = d(cn);
          {
            var Zn = ($t) => {
              var en = Up();
              w($t, en);
            }, Ht = ($t) => {
              var en = Yp(), Pn = Be(en), qn = d(Pn), Bn = v(Pn, 2), Hn = d(Bn);
              j(() => {
                C(qn, `${n(N).prompt ?? ""} on the left`), C(Hn, `Its files appear here${n(N).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w($t, en);
            };
            X(Rn, ($t) => {
              n(N).sheet === !1 ? $t(Zn) : $t(Ht, -1);
            });
          }
          w(xt, cn);
        };
        X(Vt, (xt) => {
          n(I) ? xt(ln) : xt(Dn, -1);
        });
      }
      j(() => {
        C(rt, n(N).title), C(Jt, n(N).blurb);
      }), w(x, $);
    };
    X(lo, (x) => {
      n(a) === "triage" && x(ki);
    });
  }
  var io = v(lo, 2);
  {
    var Si = (x) => {
      var $ = jn(), pe = Be($);
      Ts(pe, () => n(a), (rt) => {
        {
          let ut = /* @__PURE__ */ D(() => n(a) === "grid" ? null : n(h)?.page_paths ?? null), Jt = /* @__PURE__ */ D(() => n(a) === "triage"), sn = /* @__PURE__ */ D(() => n(a) === "grid" && n(we)), At = /* @__PURE__ */ D(() => n(a) === "grid" ? n(fe) : "plain"), gt = /* @__PURE__ */ D(() => !n(G)), on = /* @__PURE__ */ D(() => n(a) === "grid" ? bn : null);
          hn(
            il(rt, {
              get key() {
                return n(Ae);
              },
              fetchPage: Ue,
              get total() {
                return n(ut);
              },
              get triage() {
                return n(Jt);
              },
              get excludedDirs() {
                return n(ze);
              },
              get selecting() {
                return n(sn);
              },
              get selectedKeys() {
                return n(he);
              },
              get look() {
                return n(At);
              },
              get active() {
                return n(gt);
              },
              get onMenu() {
                return n(on);
              },
              onActivate: Ze,
              onOverride: De,
              onExcludeFolder: Se,
              onSweepStart: Ge,
              onSweepMove: St,
              onSweepEnd: Mt,
              onState: (Fn) => _(R, { ...n(R), ...lt(Fn) }, !0)
            }),
            (Fn) => _(U, Fn, !0),
            () => n(U)
          );
        }
      }), w(x, $);
    };
    X(io, (x) => {
      (n(I) || n(a) === "grid") && x(Si);
    });
  }
  var co = v(io, 2);
  {
    var Ei = (x) => {
      var $ = Zp(), pe = d($);
      {
        var rt = (At) => {
          var gt = Xp(), on = v(Be(gt), 2);
          J("click", on, $r), w(At, gt);
        }, ut = (At) => {
          var gt = Vp(), on = v(Be(gt), 2);
          J("click", on, () => _(Z, {}, !0)), w(At, gt);
        }, Jt = /* @__PURE__ */ D(() => Object.values(n(Z)).some((At) => At.length)), sn = (At) => {
          var gt = Jp(), on = v(Be(gt), 2);
          J("click", on, () => location.assign("/add")), w(At, gt);
        };
        X(pe, (At) => {
          n(G) ? At(rt) : n(Jt) ? At(ut, 1) : At(sn, -1);
        });
      }
      w(x, $);
    };
    X(co, (x) => {
      n(a) === "grid" && n(le).total === 0 && !n(le).loading && x(Ei);
    });
  }
  var Ti = v(co, 2);
  {
    var Mi = (x) => {
      {
        let $ = /* @__PURE__ */ D(() => JSON.stringify(n(Te)));
        hn(
          il(x, {
            get key() {
              return n($);
            },
            fetchPage: lr,
            get look() {
              return n(fe);
            },
            onMenu: bn,
            onActivate: Ze,
            onState: (pe) => _(ye, { ...n(ye), ...lt(pe) }, !0)
          }),
          (pe) => _(ne, pe, !0),
          () => n(ne)
        );
      }
    };
    X(Ti, (x) => {
      n(G) && x(Mi);
    });
  }
  var uo = v(Za, 2);
  {
    var Ai = (x) => {
      {
        let $ = /* @__PURE__ */ D(() => n(G) ? null : (pe) => An(pe, n(B).at));
        Gv(x, {
          get frames() {
            return n(B).frames;
          },
          get cover() {
            return n(B).cover;
          },
          get origin() {
            return n(B).origin;
          },
          get prints() {
            return n(B).prints;
          },
          get name() {
            return n(B).name;
          },
          get still() {
            return n(B).still;
          },
          get fixing() {
            return n(ie);
          },
          onfix: Ve,
          caption: Qr,
          get onsameday() {
            return n($);
          },
          get back() {
            return n(Nt);
          },
          get forward() {
            return n(yt);
          },
          onstep: k,
          onreveal: Q,
          onclose: L
        });
      }
    };
    X(uo, (x) => {
      n(B) && x(Ai);
    });
  }
  var fo = v(uo, 2);
  {
    var Ri = (x) => {
      {
        let $ = /* @__PURE__ */ D(() => pr(n(te)));
        ni(x, {
          get x() {
            return n(te).x;
          },
          get y() {
            return n(te).y;
          },
          get items() {
            return n($);
          },
          onclose: () => _(te, null)
        });
      }
    };
    X(fo, (x) => {
      n(te) && x(Ri);
    });
  }
  var vo = v(fo, 2);
  let ho;
  var po = d(vo);
  {
    var Pi = (x) => {
      {
        let $ = /* @__PURE__ */ D(() => n(M)?.text), pe = /* @__PURE__ */ D(() => n(M)?.retries.size ? { label: "Try again", run: We } : null);
        cl(x, {
          error: !0,
          get text() {
            return n($);
          },
          get action() {
            return n(pe);
          },
          onclose: () => _(M, null)
        });
      }
    };
    X(po, (x) => {
      n(M) && x(Pi);
    });
  }
  var Ci = v(po, 2);
  {
    var Oi = (x) => {
      var $ = jn(), pe = Be($);
      Ts(pe, () => n(O), (rt) => {
        {
          let ut = /* @__PURE__ */ D(() => n(O)?.text), Jt = /* @__PURE__ */ D(() => n(O)?.undo ? { label: "Undo", run: n(O).undo } : null);
          cl(rt, {
            get text() {
              return n(ut);
            },
            get action() {
              return n(Jt);
            },
            onclose: () => _(O, null)
          });
        }
      }), w(x, $);
    };
    X(Ci, (x) => {
      n(O) && x(Oi);
    });
  }
  j(() => {
    so = Oe(Za, 1, "shell", null, so, { bare: n(a) === "grid" }), ho = Oe(vo, 1, "status", null, ho, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(B) || n(we) && !n(G))
    });
  }), w(t, no), ft();
}
wt(["click"]);
kd();
Vs();
lu(location.pathname === "/add" ? xf : $p, { target: document.getElementById("app") });
