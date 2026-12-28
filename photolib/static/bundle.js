var ro = Array.isArray, uc = Array.prototype.indexOf, Wa = Array.prototype.includes, os = Array.from, dc = Object.defineProperty, $r = Object.getOwnPropertyDescriptor, fc = Object.getOwnPropertyDescriptors, vc = Object.prototype, hc = Array.prototype, Ll = Object.getPrototypeOf, Do = Object.isExtensible;
function pc(e) {
  return typeof e == "function";
}
const vn = () => {
};
function gc(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Nl() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function mc(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function zr(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const rn = 2, na = 4, ls = 8, Ol = 1 << 24, Nn = 16, In = 32, pr = 64, Os = 128, On = 512, Xt = 1024, Vt = 2048, Gn = 4096, hn = 8192, En = 16384, Yr = 32768, Is = 1 << 25, Sr = 65536, Ga = 1 << 17, bc = 1 << 18, ca = 1 << 19, _c = 1 << 20, rr = 1 << 25, qr = 65536, Xa = 1 << 21, ea = 1 << 22, xr = 1 << 23, Dr = Symbol("$state"), wc = Symbol("legacy props"), yc = Symbol(""), Il = Symbol("attributes"), zs = Symbol("class"), Ds = Symbol("style"), js = Symbol("text"), qa = Symbol("form reset"), Ta = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), xc = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function kc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Sc() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Ec(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Mc(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Tc() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ac(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Rc() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Pc(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cc() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Lc() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Nc() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Oc() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ic = 1, zc = 2, zl = 4, Dc = 8, jc = 16, Fc = 1, Bc = 4, qc = 8, Hc = 16, Yc = 1, Kc = 2, Uc = 4, Dl = 1, Wc = 2, Wt = Symbol("uninitialized"), Gc = "http://www.w3.org/1999/xhtml";
function Xc() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Vc() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Jc() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function jl(e) {
  return e === this.v;
}
function Zc(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Fl(e) {
  return !Zc(e, this.v);
}
let cn = null;
function ra(e) {
  cn = e;
}
function wt(e, t = !1, r) {
  cn = {
    p: cn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      ut
    ),
    l: null
  };
}
function yt(e) {
  var t = (
    /** @type {ComponentContext} */
    cn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      ai(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, cn = t.p, e ?? /** @type {T} */
  {};
}
function Bl() {
  return !0;
}
let Or = [];
function ql() {
  var e = Or;
  Or = [], gc(e);
}
function Yn(e) {
  if (Or.length === 0 && !ka) {
    var t = Or;
    queueMicrotask(() => {
      t === Or && ql();
    });
  }
  Or.push(e);
}
function Qc() {
  for (; Or.length > 0; )
    ql();
}
function Hl(e) {
  var t = ut;
  if (t === null)
    return vt.f |= xr, e;
  if ((t.f & Yr) === 0 && (t.f & na) === 0)
    throw e;
  yr(e, t);
}
function yr(e, t) {
  if (!(t !== null && (t.f & En) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Os) !== 0) {
        if ((t.f & Yr) === 0)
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
const $c = -7169;
function Ht(e, t) {
  e.f = e.f & $c | t;
}
function ao(e) {
  (e.f & On) !== 0 || e.deps === null ? Ht(e, Xt) : Ht(e, Gn);
}
function Yl(e) {
  if (e !== null)
    for (const t of e)
      (t.f & rn) === 0 || (t.f & qr) === 0 || (t.f ^= qr, Yl(
        /** @type {Derived} */
        t.deps
      ));
}
function Kl(e, t, r) {
  (e.f & Vt) !== 0 ? t.add(e) : (e.f & Gn) !== 0 && r.add(e), Yl(e.deps), Ht(e, Xt);
}
let Ia = !1;
function eu(e) {
  var t = Ia;
  try {
    return Ia = !1, [e(), Ia];
  } finally {
    Ia = t;
  }
}
function Ul(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Yn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let jo = !1;
function tu() {
  jo || (jo = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[qa]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function nu(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Ra(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function lr(e) {
  var t = vt, r = ut;
  zn(null), sr(null);
  try {
    return e();
  } finally {
    zn(t), sr(r);
  }
}
function ru(e, t, r, a = r) {
  e.addEventListener(t, () => lr(r));
  const s = (
    /** @type {any} */
    e[qa]
  );
  s ? e[qa] = () => {
    s(), a(!0);
  } : e[qa] = () => a(!0), tu();
}
function au(e) {
  let t = 0, r = Hr(0), a;
  return () => {
    co() && (n(r), is(() => (t === 0 && (a = Gt(() => e(() => Sa(r)))), t += 1, () => {
      Yn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, Sa(r));
      });
    })));
  };
}
var su = Sr | ca;
function ou(e, t, r, a) {
  new lu(e, t, r, a);
}
class lu {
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
  #b = au(() => (this.#d = Hr(this.#p), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        ut
      );
      l.b = this, l.f |= Os, a(o);
    }, this.parent = /** @type {Effect} */
    ut.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Pa(() => {
      this.#v();
    }, su);
  }
  #m() {
    try {
      this.#o = Ln(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Yn(s), r && (this.#i = Ln(() => {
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
  #_(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Jc();
        return;
      }
      r = !0, a && Oc(), this.#i !== null && Fr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        yr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#n = Ln(() => t(this.#e)), Yn(() => {
      var r = this.#s = document.createDocumentFragment(), a = hr();
      r.append(a), this.#o = this.#h(() => Ln(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, Fr(
        /** @type {Effect} */
        this.#n,
        () => {
          this.#n = null;
        }
      ), this.#w(
        /** @type {Batch} */
        lt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Ln(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        fo(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#n = Ln(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          lt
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
    Kl(t, this.#f, this.#g);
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
    var r = ut, a = vt, s = cn;
    sr(this.#a), zn(this.#a), ra(this.#a.ctx);
    try {
      return Er.ensure(), t();
    } catch (o) {
      return Hl(o), null;
    } finally {
      sr(r), zn(a), ra(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#n && Fr(this.#n, () => {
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
    this.#k(t, r), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Yn(() => {
      this.#u = !1, this.#d && aa(this.#d, this.#p);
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
    lt?.is_fork ? (this.#o && lt.skip_effect(this.#o), this.#n && lt.skip_effect(this.#n), this.#i && lt.skip_effect(this.#i), lt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (yn(this.#o), this.#o = null), this.#n && (yn(this.#n), this.#n = null), this.#i && (yn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#h(() => {
        try {
          return Ln(() => {
            var i = (
              /** @type {Effect} */
              ut
            );
            i.b = this, i.f |= Os, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return yr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Yn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        yr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => yr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function iu(e, t, r, a) {
  const s = Ea;
  var o = e.filter((p) => !p.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    ut
  ), c = cu(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & En) === 0) {
      c();
      try {
        a([...l, ...p]);
      } catch (_) {
        yr(_, i);
      }
      Va();
    }
  }
  var v = Wl();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((p) => /* @__PURE__ */ uu(p))).then(d).catch((p) => yr(p, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), Va();
  }) : h();
}
function cu() {
  var e = (
    /** @type {Effect} */
    ut
  ), t = vt, r = cn, a = (
    /** @type {Batch} */
    lt
  );
  return function(o = !0) {
    sr(e), zn(t), ra(r), o && (e.f & En) === 0 && (a?.activate(), a?.apply());
  };
}
function Va(e = !0) {
  sr(null), zn(null), ra(null), e && lt?.deactivate();
}
function Wl() {
  var e = (
    /** @type {Effect} */
    ut
  ), t = e.b, r = (
    /** @type {Batch} */
    lt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function Ea(e) {
  var t = rn | Vt;
  return ut !== null && (ut.f |= ca), {
    ctx: cn,
    deps: null,
    effects: null,
    equals: jl,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Wt
    ),
    wv: 0,
    parent: ut,
    ac: null
  };
}
const ba = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function uu(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    ut
  );
  a === null && Sc();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Hr(
    /** @type {V} */
    Wt
  ), l = !vt, i = /* @__PURE__ */ new Set();
  return Mu(() => {
    var c = (
      /** @type {Effect} */
      ut
    ), u = Nl();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (p) => {
        p !== Ta && u.reject(p);
      }).finally(Va);
    } catch (p) {
      u.reject(p), Va();
    }
    var d = (
      /** @type {Batch} */
      lt
    );
    if (l) {
      if ((c.f & Yr) !== 0)
        var v = Wl();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ba);
      else
        for (const p of i.values())
          p.reject(ba);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (p, _ = void 0) => {
      v?.(), i.delete(u), _ !== ba && (d.activate(), _ ? (o.f |= xr, aa(o, _)) : ((o.f & xr) !== 0 && (o.f ^= xr), aa(o, p)), d.deactivate());
    };
    u.promise.then(h, (p) => h(null, p || "unknown"));
  }), Ra(() => {
    for (const c of i)
      c.reject(ba);
  }), new Promise((c) => {
    function u(d) {
      function v() {
        d === s ? c(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function I(e) {
  const t = /* @__PURE__ */ Ea(e);
  return ci(t), t;
}
// @__NO_SIDE_EFFECTS__
function so(e) {
  const t = /* @__PURE__ */ Ea(e);
  return t.equals = Fl, t;
}
function du(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      yn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function oo(e) {
  var t, r = ut, a = e.parent;
  if (!gr && a !== null && e.v !== Wt && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (En | hn)) !== 0)
    return Xc(), e.v;
  sr(a);
  try {
    e.f &= ~qr, du(e), t = vi(e);
  } finally {
    sr(r);
  }
  return t;
}
function Gl(e) {
  var t = oo(e);
  if (!e.equals(t) && (e.wv = di(), (!lt?.is_fork || e.deps === null) && (lt !== null ? (lt.capture(e, t, !0), Fs?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Ht(e, Xt);
    return;
  }
  gr || (Kn !== null ? (co() || lt?.is_fork) && Kn.set(e, t) : ao(e));
}
function fu(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && lr(() => {
        t.ac.abort(Ta), t.ac = null;
      }), t.fn !== null && (t.teardown = vn), Ma(t, 0), uo(t));
}
function Xl(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && sa(t);
}
let hs = null, Ur = null, lt = null, Fs = null, Kn = null, Bs = null, ka = !1, ps = !1, Jr = null, Ha = null;
var Fo = 0;
let vu = 1;
class Er {
  id = vu++;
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
    Ur === null ? hs = Ur = this : (Ur.#t = this, this.#r = Ur), Ur = this;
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
        Ht(s, Vt), r(s);
      for (s of a.m)
        Ht(s, Gn), r(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, Fo++ > 1e3 && (this.#h(), pu());
    for (const c of this.#c)
      this.#u.delete(c), Ht(c, Vt), this.schedule(c);
    for (const c of this.#u)
      Ht(c, Gn), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Jr = [], a = [], s = Ha = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Zl(c), this.#b() || this.discard(), u;
      }
    if (lt = null, s.length > 0) {
      var o = Er.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Jr = null, Ha = null, this.#b()) {
      this.#v(a), this.#v(r);
      for (const [c, u] of this.#f)
        Jl(c, u);
      s.length > 0 && /** @type {unknown} */
      lt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(a), this.#v(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Fs = this, Bo(a), Bo(r), Fs = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      lt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, r, a) {
    t.f ^= Xt;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (In | pr)) !== 0, i = l && (o & Xt) !== 0, c = i || (o & hn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Xt : (o & na) !== 0 ? r.push(s) : Ca(s) && ((o & Nn) !== 0 && this.#u.add(s), sa(s));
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
  #_() {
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
  #x(t) {
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & rn) !== 0 && (a.f & (Vt | Gn)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & rn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ea | Nn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Ht(l, Vt), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#h(), lt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var r = 0; r < t.length; r += 1)
      Kl(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== Wt && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & xr) === 0 && (this.current.set(t, [r, a]), Kn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    lt = this;
  }
  deactivate() {
    lt = null, Kn = null;
  }
  flush() {
    try {
      ps = !0, lt = this, this.#m();
    } finally {
      Fo = 0, Bs = null, Jr = null, Ha = null, ps = !1, lt = null, Kn = null, jr.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ba);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #w() {
    for (let v = hs; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [h, [p, _]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (t && p !== a)
            v.current.set(h, [p, _]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const _ = v.async_deriveds.get(h);
          _ && p.promise.then(_.resolve).catch(_.reject);
        }
      var s = [...v.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        v.current.get(h)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#g)
              v.unskip_effect(h, (p) => {
                (p.f & (Nn | ea)) !== 0 ? v.schedule(p) : v.#v([p]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            Vl(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, p]) => {
            const _ = this.current.get(h);
            return _ ? _[0] !== p[0] || _[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#p)
              (h.f & (En | hn | Ga)) === 0 && lo(h, u, i) && ((h.f & (ea | Nn)) !== 0 ? (Ht(h, Vt), v.schedule(h)) : v.#c.add(h));
          if (v.#s.length > 0 && !v.#d) {
            v.apply();
            for (var d of v.#s)
              v.#y(d, [], []);
            v.#s = [];
          }
          v.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, r) {
    if (this.#o += 1, t) {
      let a = this.#n.get(r) ?? 0;
      this.#n.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#n.get(r) ?? 0;
      a === 1 ? this.#n.delete(r) : this.#n.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Yn(() => {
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
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= Nl()).promise;
  }
  static ensure() {
    if (lt === null) {
      const t = lt = new Er();
      !ps && !ka && Yn(() => {
        t.#e || t.flush();
      });
    }
    return lt;
  }
  apply() {
    {
      Kn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Bs = t, t.b?.is_pending && (t.f & (na | ls | Ol)) !== 0 && (t.f & Yr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Jr !== null && r === ut && (vt === null || (vt.f & rn) === 0))
        return;
      if ((a & (pr | In)) !== 0) {
        if ((a & Xt) === 0)
          return;
        r.f ^= Xt;
      }
    }
    this.#s.push(r);
  }
  #h() {
    if (this.linked) {
      var t = this.#r, r = this.#t;
      t === null ? hs = r : t.#t = r, r === null ? Ur = t : r.#r = t, this.linked = !1;
    }
  }
}
function hu(e) {
  var t = ka;
  ka = !0;
  try {
    for (var r; ; ) {
      if (Qc(), lt === null)
        return (
          /** @type {T} */
          r
        );
      lt.flush();
    }
  } finally {
    ka = t;
  }
}
function pu() {
  try {
    Rc();
  } catch (e) {
    yr(e, Bs);
  }
}
let ur = null;
function Bo(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (En | hn)) === 0 && Ca(a) && (ur = /* @__PURE__ */ new Set(), sa(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && oi(a), ur?.size > 0)) {
        jr.clear();
        for (const s of ur) {
          if ((s.f & (En | hn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (En | hn)) === 0 && sa(c);
          }
        }
        ur.clear();
      }
    }
    ur = null;
  }
}
function Vl(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & rn) !== 0 ? Vl(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (ea | Nn)) !== 0 && (o & Vt) === 0 && lo(s, t, a) && (Ht(s, Vt), io(
        /** @type {Effect} */
        s
      ));
    }
}
function lo(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Wa.call(t, s))
        return !0;
      if ((s.f & rn) !== 0 && lo(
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
function io(e) {
  lt.schedule(e);
}
function Jl(e, t) {
  if (!((e.f & In) !== 0 && (e.f & Xt) !== 0)) {
    (e.f & Vt) !== 0 ? t.d.push(e) : (e.f & Gn) !== 0 && t.m.push(e), Ht(e, Xt);
    for (var r = e.first; r !== null; )
      Jl(r, t), r = r.next;
  }
}
function Zl(e) {
  Ht(e, Xt);
  for (var t = e.first; t !== null; )
    Zl(t), t = t.next;
}
let Ja = /* @__PURE__ */ new Set();
const jr = /* @__PURE__ */ new Map();
let Ql = !1;
function Hr(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: jl,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function X(e, t) {
  const r = Hr(e);
  return ci(r), r;
}
// @__NO_SIDE_EFFECTS__
function gu(e, t = !1, r = !0) {
  const a = Hr(e);
  return t || (a.equals = Fl), a;
}
function b(e, t, r = !1) {
  vt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Un || (vt.f & Ga) !== 0) && Bl() && (vt.f & (rn | Nn | ea | Ga)) !== 0 && (ar === null || !ar.has(e)) && Nc();
  let a = r ? St(t) : t;
  return aa(e, a, Ha);
}
function aa(e, t, r = null) {
  if (!e.equals(t)) {
    jr.set(e, gr ? t : e.v);
    var a = Er.ensure();
    if (a.capture(e, t), (e.f & rn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & Vt) !== 0 && oo(s), Kn === null && ao(s);
    }
    e.wv = di(), $l(e, Vt, r), ut !== null && (ut.f & Xt) !== 0 && (ut.f & (In | pr)) === 0 && (Pn === null ? Ru([e]) : Pn.push(e)), !a.is_fork && Ja.size > 0 && !Ql && mu();
  }
  return t;
}
function mu() {
  Ql = !1;
  for (const e of Ja) {
    (e.f & Xt) !== 0 && Ht(e, Gn);
    let t;
    try {
      t = Ca(e);
    } catch {
      t = !0;
    }
    t && sa(e);
  }
  Ja.clear();
}
function bu(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return b(e, r), a;
}
function Sa(e) {
  b(e, e.v + 1);
}
function $l(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & Vt) === 0;
      if (c && Ht(l, t), (i & Ga) !== 0)
        Ja.add(
          /** @type {Effect} */
          l
        );
      else if ((i & rn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Kn?.delete(u), (i & qr) === 0 && (i & On && (ut === null || (ut.f & Xa) === 0) && (l.f |= qr), $l(u, Gn, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Nn) !== 0 && ur !== null && ur.add(d), r !== null ? r.push(d) : io(d);
      }
    }
}
function St(e) {
  if (typeof e != "object" || e === null || Dr in e)
    return e;
  const t = Ll(e);
  if (t !== vc && t !== hc)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ro(e), s = /* @__PURE__ */ X(0), o = Br, l = (i) => {
    if (Br === o)
      return i();
    var c = vt, u = Br;
    zn(null), Yo(o);
    var d = i();
    return zn(c), Yo(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Cc();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ X(u.value);
          return r.set(c, v), v;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ X(Wt));
            r.set(c, d), Sa(s);
          }
        } else
          b(u, Wt), Sa(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Dr)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || $r(i, c)?.writable) && (d = l(() => {
          var p = St(v ? i[c] : Wt), _ = /* @__PURE__ */ X(p);
          return _;
        }), r.set(c, d)), d !== void 0) {
          var h = n(d);
          return h === Wt ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), h = v?.v;
          if (v !== void 0 && h !== Wt)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Dr)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== Wt || Reflect.has(i, c);
        if (u !== void 0 || ut !== null && (!d || $r(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? St(i[c]) : Wt, p = /* @__PURE__ */ X(h);
            return p;
          }), r.set(c, u));
          var v = n(u);
          if (v === Wt)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), h = c in i;
        if (a && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          v.v; p += 1) {
            var _ = r.get(p + "");
            _ !== void 0 ? b(_, Wt) : p in i && (_ = l(() => /* @__PURE__ */ X(Wt)), r.set(p + "", _));
          }
        if (v === void 0)
          (!h || $r(i, c)?.writable) && (v = l(() => /* @__PURE__ */ X(void 0)), b(v, St(u)), r.set(c, v));
        else {
          h = v.v !== Wt;
          var w = l(() => St(u));
          b(v, w);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !h) {
          if (a && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= x.v && b(x, k + 1);
          }
          Sa(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = r.get(v);
          return h === void 0 || h.v !== Wt;
        });
        for (var [u, d] of r)
          d.v !== Wt && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Lc();
      }
    }
  );
}
function qo(e) {
  try {
    if (e !== null && typeof e == "object" && Dr in e)
      return e[Dr];
  } catch {
  }
  return e;
}
function _u(e, t) {
  return Object.is(qo(e), qo(t));
}
var on, ei, ti, ni;
function wu() {
  if (on === void 0) {
    on = window, ei = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    ti = $r(t, "firstChild").get, ni = $r(t, "nextSibling").get, Do(e) && (e[zs] = void 0, e[Il] = null, e[Ds] = void 0, e.__e = void 0), Do(r) && (r[js] = void 0);
  }
}
function hr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function dr(e) {
  return (
    /** @type {TemplateNode | null} */
    ti.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Aa(e) {
  return (
    /** @type {TemplateNode | null} */
    ni.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ dr(e);
}
function Ve(e, t = !1) {
  {
    var r = /* @__PURE__ */ dr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Aa(r) : r;
  }
}
function g(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Aa(a);
  return a;
}
function yu(e) {
  e.textContent = "";
}
function ri() {
  return !1;
}
function xu(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function ku(e) {
  ut === null && (vt === null && Ac(), Tc()), gr && Mc();
}
function Su(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function mr(e, t) {
  var r = ut;
  r !== null && (r.f & hn) !== 0 && (e |= hn);
  var a = {
    ctx: cn,
    deps: null,
    nodes: null,
    f: e | Vt | On,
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
  lt?.register_created_effect(a);
  var s = a;
  if ((e & na) !== 0)
    Jr !== null ? Jr.push(a) : Er.ensure().schedule(a);
  else if (t !== null) {
    try {
      sa(a);
    } catch (l) {
      throw yn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ca) === 0 && (s = s.first, (e & Nn) !== 0 && (e & Sr) !== 0 && s !== null && (s.f |= Sr));
  }
  if (s !== null && (s.parent = r, r !== null && Su(s, r), vt !== null && (vt.f & rn) !== 0 && (e & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      vt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function co() {
  return vt !== null && !Un;
}
function Ra(e) {
  const t = mr(ls, null);
  return Ht(t, Xt), t.teardown = e, t;
}
function Mt(e) {
  ku();
  var t = (
    /** @type {Effect} */
    ut.f
  ), r = !vt && (t & In) !== 0 && cn !== null && !cn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      cn
    );
    (a.e ??= []).push(e);
  } else
    return ai(e);
}
function ai(e) {
  return mr(na | _c, e);
}
function Eu(e) {
  Er.ensure();
  const t = mr(pr | ca, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? Fr(t, () => {
      yn(t), a(void 0);
    }) : (yn(t), a(void 0));
  });
}
function ua(e) {
  return mr(na, e);
}
function Mu(e) {
  return mr(ea | ca, e);
}
function is(e, t = 0) {
  return mr(ls | t, e);
}
function D(e, t = [], r = [], a = []) {
  iu(a, t, r, (s) => {
    mr(ls, () => {
      e(...s.map(n));
    });
  });
}
function Pa(e, t = 0) {
  var r = mr(Nn | t, e);
  return r;
}
function Ln(e) {
  return mr(In | ca, e);
}
function si(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = gr, a = vt;
    Ho(!0), zn(null);
    try {
      t.call(null);
    } finally {
      Ho(r), zn(a);
    }
  }
}
function uo(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && lr(() => {
      s.abort(Ta);
    });
    var a = r.next;
    (r.f & pr) !== 0 ? r.parent = null : yn(r, t), r = a;
  }
}
function Tu(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & In) === 0 && yn(t), t = r;
  }
}
function yn(e, t = !0) {
  var r = !1;
  (t || (e.f & bc) !== 0) && e.nodes !== null && e.nodes.end !== null && (Au(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Is, uo(e, t && !r), Ma(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  si(e), e.f ^= Is, e.f |= En;
  var s = e.parent;
  s !== null && s.first !== null && oi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Au(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Aa(e);
    e.remove(), e = r;
  }
}
function oi(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function Fr(e, t, r = !0) {
  var a = [];
  li(e, a, !0);
  var s = () => {
    r && yn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function li(e, t, r) {
  if ((e.f & hn) === 0) {
    e.f ^= hn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & pr) === 0) {
        var l = (s.f & Sr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & In) !== 0 && (e.f & Nn) !== 0;
        li(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Za(e) {
  ii(e, !0);
}
function ii(e, t) {
  if ((e.f & hn) !== 0) {
    e.f ^= hn, (e.f & Xt) === 0 && (Ht(e, Vt), Er.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Sr) !== 0 || (r.f & In) !== 0;
      ii(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function fo(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Aa(r);
      t.append(r), r = s;
    }
}
let Ya = !1, gr = !1;
function Ho(e) {
  gr = e;
}
let vt = null, Un = !1;
function zn(e) {
  vt = e;
}
let ut = null;
function sr(e) {
  ut = e;
}
let ar = null;
function ci(e) {
  vt !== null && (ar ??= /* @__PURE__ */ new Set()).add(e);
}
let _n = null, Sn = 0, Pn = null;
function Ru(e) {
  Pn = e;
}
let ui = 1, Ir = 0, Br = Ir;
function Yo(e) {
  Br = e;
}
function di() {
  return ++ui;
}
function Ca(e) {
  var t = e.f;
  if ((t & Vt) !== 0)
    return !0;
  if (t & rn && (e.f &= ~qr), (t & Gn) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ca(
        /** @type {Derived} */
        o
      ) && Gl(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & On) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Kn === null && Ht(e, Xt);
  }
  return !1;
}
function fi(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(ar !== null && ar.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & rn) !== 0 ? fi(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Ht(o, Vt) : (o.f & Xt) !== 0 && Ht(o, Gn), io(
        /** @type {Effect} */
        o
      ));
    }
}
function vi(e) {
  var t = _n, r = Sn, a = Pn, s = vt, o = ar, l = cn, i = Un, c = Br, u = e.f;
  _n = /** @type {null | Value[]} */
  null, Sn = 0, Pn = null, vt = (u & (In | pr)) === 0 ? e : null, ar = null, ra(e.ctx), Un = !1, Br = ++Ir, e.ac !== null && (lr(() => {
    e.ac.abort(Ta);
  }), e.ac = null);
  try {
    e.f |= Xa;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= Yr;
    var h = e.deps, p = lt?.is_fork;
    if (_n !== null) {
      var _;
      if (p || Ma(e, Sn), h !== null && Sn > 0)
        for (h.length = Sn + _n.length, _ = 0; _ < _n.length; _++)
          h[Sn + _] = _n[_];
      else
        e.deps = h = _n;
      if (co() && (e.f & On) !== 0)
        for (_ = Sn; _ < h.length; _++)
          (h[_].reactions ??= []).push(e);
    } else !p && h !== null && Sn < h.length && (Ma(e, Sn), h.length = Sn);
    if (Bl() && Pn !== null && !Un && h !== null && (e.f & (rn | Gn | Vt)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      Pn.length; _++)
        fi(
          Pn[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (Ir++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = Ir;
      if (t !== null)
        for (const w of t)
          w.rv = Ir;
      Pn !== null && (a === null ? a = Pn : a.push(.../** @type {Source[]} */
      Pn));
    }
    return (e.f & xr) !== 0 && (e.f ^= xr), v;
  } catch (w) {
    return Hl(w);
  } finally {
    e.f ^= Xa, _n = t, Sn = r, Pn = a, vt = s, ar = o, ra(l), Un = i, Br = c;
  }
}
function Pu(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = uc.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & rn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (_n === null || !Wa.call(_n, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & On) !== 0 && (o.f ^= On, o.f &= ~qr), o.v !== Wt && ao(o), o.ac !== null && lr(() => {
      o.ac.abort(Ta), o.ac = null, Ht(o, Vt);
    }), fu(o), Ma(o, 0);
  }
}
function Ma(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Pu(e, r[a]);
}
function sa(e) {
  var t = e.f;
  if ((t & En) === 0) {
    Ht(e, Xt);
    var r = ut, a = Ya;
    ut = e, Ya = (t & (In | pr)) === 0;
    try {
      (t & (Nn | Ol)) !== 0 ? Tu(e) : uo(e), si(e);
      var s = vi(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = ui;
      var o;
    } finally {
      Ya = a, ut = r;
    }
  }
}
async function Mr() {
  await Promise.resolve(), hu();
}
function n(e) {
  var t = e.f, r = (t & rn) !== 0;
  if (vt !== null && !Un) {
    var a = ut !== null && (ut.f & En) !== 0;
    if (!a && (ar === null || !ar.has(e))) {
      var s = vt.deps;
      if ((vt.f & Xa) !== 0)
        e.rv < Ir && (e.rv = Ir, _n === null && s !== null && s[Sn] === e ? Sn++ : _n === null ? _n = [e] : _n.push(e));
      else {
        vt.deps ??= [], Wa.call(vt.deps, e) || vt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [vt] : Wa.call(o, vt) || o.push(vt);
      }
    }
  }
  if (gr && jr.has(e))
    return jr.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (gr) {
      var i = l.v;
      return ((l.f & Xt) === 0 && l.reactions !== null || pi(l)) && (i = oo(l)), jr.set(l, i), i;
    }
    var c = (l.f & On) === 0 && !Un && vt !== null && (Ya || (vt.f & On) !== 0), u = (l.f & Yr) === 0;
    Ca(l) && (c && (l.f |= On), Gl(l)), c && !u && (Xl(l), hi(l));
  }
  if (Kn?.has(e))
    return Kn.get(e);
  if ((e.f & xr) !== 0)
    throw e.v;
  return e.v;
}
function hi(e) {
  if (e.f |= On, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & rn) !== 0 && (t.f & On) === 0 && (Xl(
        /** @type {Derived} */
        t
      ), hi(
        /** @type {Derived} */
        t
      ));
}
function pi(e) {
  if (e.v === Wt) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (jr.has(t) || (t.f & rn) !== 0 && pi(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Gt(e) {
  var t = Un;
  try {
    return Un = !0, e();
  } finally {
    Un = t;
  }
}
const Cu = ["touchstart", "touchmove"];
function Lu(e) {
  return Cu.includes(e);
}
const _a = Symbol("events"), gi = /* @__PURE__ */ new Set(), qs = /* @__PURE__ */ new Set();
function Nu(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Hs.call(t, o), !o.cancelBubble)
      return lr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Yn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Nt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Nu(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ra(() => {
    t.removeEventListener(e, l, o);
  });
}
function Z(e, t, r) {
  (t[_a] ??= {})[e] = r;
}
function Pt(e) {
  for (var t = 0; t < e.length; t++)
    gi.add(e[t]);
  for (var r of qs)
    r(e);
}
let Ko = null;
function Hs(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Ko = e;
  var l = 0, i = Ko === e && e[_a];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[_a] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    dc(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = vt, v = ut;
    zn(null), sr(null);
    try {
      for (var h, p = []; o !== null && o !== t; ) {
        try {
          var _ = o[_a]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (w) {
          h ? p.push(w) : h = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let w of p)
          queueMicrotask(() => {
            throw w;
          });
        throw h;
      }
    } finally {
      e[_a] = t, delete e.currentTarget, zn(d), sr(v);
    }
  }
}
const Ou = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Iu(e) {
  return (
    /** @type {string} */
    Ou?.createHTML(e) ?? e
  );
}
function mi(e) {
  var t = xu("template");
  return t.innerHTML = Iu(e.replaceAll("<!>", "<!---->")), t.content;
}
function oa(e, t) {
  var r = (
    /** @type {Effect} */
    ut
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(e, t) {
  var r = (t & Dl) !== 0, a = (t & Wc) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = mi(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ dr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || ei ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      oa(i, c);
    } else
      oa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function zu(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Dl) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        mi(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ dr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ dr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ dr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ dr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      oa(d, v);
    } else
      oa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Tn(e, t) {
  return /* @__PURE__ */ zu(e, t, "svg");
}
function $t(e = "") {
  {
    var t = hr(e + "");
    return oa(t, t), t;
  }
}
function Wn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = hr();
  return e.append(t, r), oa(t, r), e;
}
function y(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ys = !0;
function N(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[js] ??= e.nodeValue) && (e[js] = r, e.nodeValue = `${r}`);
}
function Du(e, t) {
  return ju(e, t);
}
const za = /* @__PURE__ */ new Map();
function ju(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  wu();
  var c = void 0, u = Eu(() => {
    var d = r ?? t.appendChild(hr());
    ou(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        wt({});
        var _ = (
          /** @type {ComponentContext} */
          cn
        );
        o && (_.c = o), s && (a.$$events = s), Ys = l, c = e(p, a) || {}, Ys = !0, yt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (p) => {
      for (var _ = 0; _ < p.length; _++) {
        var w = p[_];
        if (!v.has(w)) {
          v.add(w);
          var m = Lu(w);
          for (const M of [t, document]) {
            var x = za.get(M);
            x === void 0 && (x = /* @__PURE__ */ new Map(), za.set(M, x));
            var k = x.get(w);
            k === void 0 ? (M.addEventListener(w, Hs, { passive: m }), x.set(w, 1)) : x.set(w, k + 1);
          }
        }
      }
    };
    return h(os(gi)), qs.add(h), () => {
      for (var p of v)
        for (const m of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            za.get(m)
          ), w = (
            /** @type {number} */
            _.get(p)
          );
          --w == 0 ? (m.removeEventListener(p, Hs), _.delete(p), _.size === 0 && za.delete(m)) : _.set(p, w);
        }
      qs.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Fu.set(c, u), c;
}
let Fu = /* @__PURE__ */ new WeakMap();
class vo {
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
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#r.get(r);
      if (a)
        Za(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Za(s.effect), this.#r.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (yn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#r) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            fo(l, u), u.append(hr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            yn(l);
          this.#l.delete(o), this.#r.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), Fr(l, i, !1)) : i();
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
      r.includes(a) || (yn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      lt
    ), s = ri();
    if (r && !this.#r.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = hr();
        o.append(l), this.#t.set(t, {
          effect: Ln(() => r(l)),
          fragment: o
        });
      } else
        this.#r.set(
          t,
          Ln(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#r)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#n);
    } else
      this.#o(a);
  }
}
function J(e, t, r = !1) {
  var a = new vo(e), s = r ? Sr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Pa(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Bu = Symbol("NaN");
function Ks(e, t, r) {
  var a = new vo(e);
  Pa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Bu), a.ensure(s, r);
  });
}
function Hn(e, t) {
  return t;
}
function qu(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    Fr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Us(e, os(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      yu(d), d.append(u), e.items.clear();
    }
    Us(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Us(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= rr;
      const l = document.createDocumentFragment();
      fo(o, l);
    } else
      yn(t[s], r);
  }
}
var Uo;
function ct(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & zl) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(hr());
  }
  var d = null, v = /* @__PURE__ */ so(() => {
    var M = r();
    return (
      /** @type {V[]} */
      ro(M) ? M : M == null ? [] : os(M)
    );
  }), h, p = /* @__PURE__ */ new Map(), _ = !0;
  function w(M) {
    (k.effect.f & En) === 0 && (k.pending.delete(M), k.fallback = d, Hu(k, h, l, t, a), d !== null && (h.length === 0 ? (d.f & rr) === 0 ? Za(d) : (d.f ^= rr, wa(d, null, l)) : Fr(d, () => {
      d = null;
    })));
  }
  function m(M) {
    k.pending.delete(M);
  }
  var x = Pa(() => {
    h = /** @type {V[]} */
    n(v);
    for (var M = h.length, A = /* @__PURE__ */ new Set(), T = (
      /** @type {Batch} */
      lt
    ), P = ri(), K = 0; K < M; K += 1) {
      var H = h[K], C = a(H, K), j = _ ? null : i.get(C);
      j ? (j.v && aa(j.v, H), j.i && aa(j.i, K), P && T.unskip_effect(j.e)) : (j = Yu(
        i,
        _ ? l : Uo ??= hr(),
        H,
        C,
        K,
        s,
        t,
        r
      ), _ || (j.e.f |= rr), i.set(C, j)), A.add(C);
    }
    if (M === 0 && o && !d && (_ ? d = Ln(() => o(l)) : (d = Ln(() => o(Uo ??= hr())), d.f |= rr)), M > A.size && Ec(), !_)
      if (p.set(T, A), P) {
        for (const [z, F] of i)
          A.has(z) || T.skip_effect(F.e);
        T.oncommit(w), T.ondiscard(m);
      } else
        w(T);
    n(v);
  }), k = { effect: x, items: i, pending: p, outrogroups: null, fallback: d };
  _ = !1;
}
function pa(e) {
  for (; e !== null && (e.f & In) === 0; )
    e = e.next;
  return e;
}
function Hu(e, t, r, a, s) {
  var o = (a & Dc) !== 0, l = t.length, i = e.items, c = pa(e.effect.first), u, d = null, v, h = [], p = [], _, w, m, x;
  if (o)
    for (x = 0; x < l; x += 1)
      _ = t[x], w = s(_, x), m = /** @type {EachItem} */
      i.get(w).e, (m.f & rr) === 0 && (m.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(m));
  for (x = 0; x < l; x += 1) {
    if (_ = t[x], w = s(_, x), m = /** @type {EachItem} */
    i.get(w).e, e.outrogroups !== null)
      for (const j of e.outrogroups)
        j.pending.delete(m), j.done.delete(m);
    if ((m.f & hn) !== 0 && (Za(m), o && (m.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & rr) !== 0)
      if (m.f ^= rr, m === c)
        wa(m, null, r);
      else {
        var k = d ? d.next : c;
        m === e.effect.last && (e.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), wr(e, d, m), wr(e, m, k), wa(m, k, r), d = m, h = [], p = [], c = pa(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < p.length) {
          var M = p[0], A;
          d = M.prev;
          var T = h[0], P = h[h.length - 1];
          for (A = 0; A < h.length; A += 1)
            wa(h[A], M, r);
          for (A = 0; A < p.length; A += 1)
            u.delete(p[A]);
          wr(e, T.prev, P.next), wr(e, d, T), wr(e, P, M), c = M, d = P, x -= 1, h = [], p = [];
        } else
          u.delete(m), wa(m, c, r), wr(e, m.prev, m.next), wr(e, m, d === null ? e.effect.first : d.next), wr(e, d, m), d = m;
        continue;
      }
      for (h = [], p = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = pa(c.next);
      if (c === null)
        continue;
    }
    (m.f & rr) === 0 && h.push(m), d = m, c = pa(m.next);
  }
  if (e.outrogroups !== null) {
    for (const j of e.outrogroups)
      j.pending.size === 0 && (Us(e, os(j.done)), e.outrogroups?.delete(j));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var K = [];
    if (u !== void 0)
      for (m of u)
        (m.f & hn) === 0 && K.push(m);
    for (; c !== null; )
      (c.f & hn) === 0 && c !== e.fallback && K.push(c), c = pa(c.next);
    var H = K.length;
    if (H > 0) {
      var C = (a & zl) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < H; x += 1)
          K[x].nodes?.a?.measure();
        for (x = 0; x < H; x += 1)
          K[x].nodes?.a?.fix();
      }
      qu(e, K, C);
    }
  }
  o && Yn(() => {
    if (v !== void 0)
      for (m of v)
        m.nodes?.a?.apply();
  });
}
function Yu(e, t, r, a, s, o, l, i) {
  var c = (l & Ic) !== 0 ? (l & jc) === 0 ? /* @__PURE__ */ gu(r, !1, !1) : Hr(r) : null, u = (l & zc) !== 0 ? Hr(s) : null;
  return {
    v: c,
    i: u,
    e: Ln(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function wa(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & rr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function wr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function cs(e, t, ...r) {
  var a = new vo(e);
  Pa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Sr);
}
const Ku = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Ku(),
  tasks: /* @__PURE__ */ new Set()
};
function bi() {
  const e = fr.now();
  fr.tasks.forEach((t) => {
    t.c(e) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(bi);
}
function Uu(e) {
  let t;
  return fr.tasks.size === 0 && fr.tick(bi), {
    promise: new Promise((r) => {
      fr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      fr.tasks.delete(t);
    }
  };
}
function Da(e, t) {
  lr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Wu(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Wo(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Wu(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Gu = (e) => e;
function Xu(e, t, r) {
  var a = (
    /** @type {Effect} */
    ut
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        i = Qa(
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
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = v;
          var p = e.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var _ = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            h.transform = h.transform ? `${h.transform} ${_}` : _;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function Tr(e, t, r, a) {
  var s = (e & Yc) !== 0, o = (e & Kc) !== 0, l = s && o, i = (e & Uc) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, h, p;
  function _() {
    return lr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || h?.abort(), h = Qa(
        t,
        _(),
        p,
        1,
        () => {
          Da(t, "introstart");
        },
        () => {
          Da(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(M) {
      if (!o) {
        M?.(), u = void 0;
        return;
      }
      t.inert = !0, p = Qa(
        t,
        _(),
        h,
        0,
        () => {
          Da(t, "outrostart");
        },
        () => {
          Da(t, "outroend"), M?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    ut
  );
  if ((m.nodes.t ??= []).push(w), s && Ys) {
    var x = i;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        m.parent
      ); k && (k.f & Sr) !== 0; )
        for (; (k = k.parent) && (k.f & Nn) === 0; )
          ;
      x = !k || (k.f & Yr) !== 0;
    }
    x && ua(() => {
      Gt(() => w.in());
    });
  }
}
function Qa(e, t, r, a, s, o) {
  var l = a === 1;
  if (pc(t)) {
    var i, c = !1;
    return Yn(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Qa(e, x, r, a, s, o);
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
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: vn,
      deactivate: vn,
      reset: vn,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = Gu } = t;
  var p = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var _ = Wo(d(0, 1));
    p.push(_, _);
  }
  var w = () => 1 - a, m = e.animate(p, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, M = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), A = [];
    if (M > 0) {
      var T = !1;
      if (d)
        for (var P = Math.ceil(M / 16.666666666666668), K = 0; K <= P; K += 1) {
          var H = x + k * h(K / P), C = Wo(d(H, 1 - H));
          A.push(C), T ||= C.overflow === "hidden";
        }
      T && (e.style.overflow = "hidden"), w = () => {
        var j = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return x + k * h(j / M);
      }, v && Uu(() => {
        if (m.playState !== "running") return !1;
        var j = w();
        return v(j, 1 - j), !0;
      });
    }
    m = e.animate(A, { duration: M, fill: "forwards" }), m.onfinish = () => {
      w = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = vn);
    },
    deactivate: () => {
      o = vn;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => w()
  };
}
function en(e, t, r) {
  ua(() => {
    var a = Gt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function _i(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = _i(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Vu() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = _i(e)) && (a && (a += " "), a += t);
  return a;
}
function ho(e) {
  return typeof e == "object" ? Vu(e) : e ?? "";
}
const Go = [...` 	
\r\f \v\uFEFF`];
function Ju(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Go.includes(a[l - 1])) && (i === a.length || Go.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Xo(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Zu(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Xo(a)), s && (r += Xo(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function ze(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[zs]
  );
  if (l !== r || l === void 0) {
    var i = Ju(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[zs] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function gs(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Rt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Ds]
  );
  if (s !== t) {
    var o = Zu(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Ds] = t;
  } else a && (Array.isArray(a) ? (gs(e, r?.[0], a[0]), gs(e, r?.[1], a[1], "important")) : gs(e, r, a));
  return a;
}
function ya(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ro(t))
      return Vc();
    for (var a of e.options)
      a.selected = t.includes(Vo(a));
    return;
  }
  for (a of e.options) {
    var s = Vo(a);
    if (_u(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function ja(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ya(e, e.__value);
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
  }), Ra(() => {
    t.disconnect();
  });
}
function Vo(e) {
  return "__value" in e ? e.__value : e.value;
}
const Qu = Symbol("is custom element"), $u = Symbol("is html"), ed = xc ? "progress" : "PROGRESS";
function Vr(e, t) {
  var r = po(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== ed) || (e.value = t ?? "");
}
function td(e, t) {
  var r = po(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ue(e, t, r, a) {
  var s = po(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[yc] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && nd(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function po(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Il] ??= {
      [Qu]: e.nodeName.includes("-"),
      [$u]: e.namespaceURI === Gc
    }
  );
}
var Jo = /* @__PURE__ */ new Map();
function nd(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Jo.get(t);
  if (r) return r;
  Jo.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = fc(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = Ll(s);
  }
  return r;
}
function wi(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  ru(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = ms(e) ? bs(o) : o, r(o), lt !== null && a.add(lt), await Mr(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var u = e.value.length;
        l === i && i === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Gt(t) == null && e.value && (r(ms(e) ? bs(e.value) : e.value), lt !== null && a.add(lt)), is(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        lt
      );
      if (a.has(o))
        return;
    }
    ms(e) && s === bs(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function ms(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function bs(e) {
  return e === "" ? null : +e;
}
class go {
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
    return a.add(r), this.#e.set(t, a), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#r.unobserve(t));
    };
  }
  #l() {
    return this.#r ?? (this.#r = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          go.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var rd = /* @__PURE__ */ new go({
  box: "border-box"
});
function Ar(e, t, r) {
  var a = rd.observe(e, () => r(e[t]));
  ua(() => (Gt(() => r(e[t])), a));
}
function _s(e, t) {
  return e === t || e?.[Dr] === t;
}
function xn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    cn.r
  ), o = (
    /** @type {Effect} */
    ut
  );
  return ua(() => {
    var l, i;
    return is(() => {
      l = i, i = [], Gt(() => {
        _s(r(...i), e) || (t(e, ...i), l && _s(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Is; )
        c = c.parent;
      const u = () => {
        i && _s(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function ad(e, t, r = t) {
  var a = e === "x", s = () => lr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  is(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ua(s), Ra(() => {
    removeEventListener("scroll", s);
  });
}
function yi(e, t) {
  nu(window, ["resize"], () => lr(() => t(window[e])));
}
function ie(e, t, r, a) {
  var s = !0, o = (r & qc) !== 0, l = (r & Hc) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ea(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? Gt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var h = Dr in e || wc in e;
    v = $r(e, t)?.set ?? (h && t in e ? (A) => e[t] = A : void 0);
  }
  var p, _ = !1;
  o ? [p, _] = eu(() => (
    /** @type {V} */
    e[t]
  )) : p = /** @type {V} */
  e[t], p === void 0 && a !== void 0 && (p = d(), v && (Pc(), v(p)));
  var w;
  if (w = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (r & Bc) === 0)
    return w;
  if (v) {
    var m = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, T) {
        return arguments.length > 0 ? ((!T || m || _) && v(T ? w() : A), A) : w();
      })
    );
  }
  var x = !1, k = ((r & Fc) !== 0 ? Ea : so)(() => (x = !1, w()));
  o && n(k);
  var M = (
    /** @type {Effect} */
    ut
  );
  return (
    /** @type {() => V} */
    (function(A, T) {
      if (arguments.length > 0) {
        const P = T ? n(k) : o ? St(A) : A;
        return b(k, P), x = !0, i !== void 0 && (i = P), A;
      }
      return gr && x || (M.f & En) !== 0 ? k.v : n(k);
    })
  );
}
function kn(e) {
  cn === null && kc(), Mt(() => {
    const t = Gt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
const sd = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(sd);
function od(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(a, String(o));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function nr(e, t = {}) {
  const r = await fetch(e + od(t));
  if (!r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Pr(e, t) {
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
function Zo(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const jt = {
  // --- reads
  photos: (e) => nr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => nr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => nr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => nr("/api/triage/counts", { ...Zo(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => nr("/api/triage/files"),
  screen: (e, t = {}) => nr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => nr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => nr("/api/triage/page", { ...Zo(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => nr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Pr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Pr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Pr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Pr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Pr("/api/stack", e),
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Pr("/api/reveal", { id: e }),
  revealOrigin: (e) => Pr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => nr("/api/triage/rebuild")
};
function ld() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function id(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Qo = ["B", "KB", "MB", "GB", "TB"];
function Mn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Qo.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Qo[r]}`;
}
function it(e) {
  return (Number(e) || 0).toLocaleString();
}
function kr(e, t = "long") {
  const [r, a, s] = e.split("-").map(Number);
  return new Date(r, a - 1, s).toLocaleDateString(void 0, {
    weekday: t === "long" ? "long" : "short",
    day: "numeric",
    month: t === "long" ? "long" : "short",
    year: "numeric"
  });
}
const cd = new Intl.DateTimeFormat(void 0, { month: "long" }), mo = new Intl.DateTimeFormat(void 0, { month: "short" }), ud = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), xi = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function bo(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function dd(e) {
  return e ? { name: mo.format(bo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function fd(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = bo(e);
  return {
    month: mo.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: xi.format(r)
  };
}
function vd(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = bo(e), s = e.slice(0, 4), o = ud.format(a), l = xi.format(a);
  return t && r >= 164 ? [[(r >= 202 ? cd : mo).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ki = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Si = "photos.days";
function hd() {
  const e = localStorage.getItem(Si);
  return ki.some(({ value: t }) => t === e) ? e : "above";
}
function pd(e) {
  return localStorage.setItem(Si, e), e;
}
async function cr(e, t) {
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
const $o = 2e3, Cn = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (e) => cr("/scan", e === void 0 ? {} : { source: e }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += $o)
      await cr("/choose", { [e]: t.slice(r, r + $o) });
  }
}, Ws = (e) => `/api/import/t/${e.s}.webp`, gd = (e) => `/api/import/p/${e.s}.webp`, md = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $a = (e) => md[e.hint], Ei = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Gs = (e) => e ? kr(e) : "No reliable date";
function bd(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function us(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Xs = (e, t, r = t + "s") => `${it(e)} ${e === 1 ? t : r}`, Vs = (e, t) => [e && Xs(e, "photo"), t && Xs(t, "video")].filter(Boolean).join(" and "), Js = "http://www.w3.org/2000/svg", Nr = {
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
}, vr = {
  ...Nr,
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
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, _d = [
  { dark: "tint", light: "tintLight", base: Nr },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], Zs = /* @__PURE__ */ new Set();
let qn = { ...vr };
function wd() {
  return qn;
}
function ws(e) {
  qn = kd(e), _o();
  for (const t of Zs) t(qn);
  return qn;
}
function yd(e) {
  return Zs.add(e), () => Zs.delete(e);
}
function xa(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function xd(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: tn(xa(e.r, t.r), 0, 255),
    g: tn(xa(e.g, t.g), 0, 255),
    b: tn(xa(e.b, t.b), 0, 255),
    a: tn(xa(e.a, t.a), 0, 1)
  };
}
function kd(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(vr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = xd(t[a], s) : r[a] = xa(t[a], s);
  return r;
}
function Rn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${qt(a, 3)})`;
}
function qt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function el(e, t) {
  const r = 0.4 + tn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - tn(t, 0, 100) / 100) };
}
function tl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? tn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return tn(o ** (0.1 + tn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Sd = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Ed(e, t, r) {
  const a = tn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const _ = p / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const v = [], h = (p, _, w, m) => {
    let x = Math.atan2(p, -_);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(m, w);
    k < 0 && (k += Math.PI * 2);
    const M = qt(tl(k, r), 3);
    v.push(`rgba(255, 255, 255, ${M}) ${qt(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [p, _, w] of Sd)
    for (let m = 0; m <= u; m++) {
      const [x, k] = d[w ? u - m : m];
      h(p * (i + x), _ * (c + k), p * x ** (a - 1), -_ * k ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${qt(tl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function _o() {
  const e = qn, t = document.documentElement.style, r = el(e.refFresnelRange, e.refFresnelHardness), a = el(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${qt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${qt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Rn(e.tint)), t.setProperty("--glass-tint-light", Rn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Rn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Rn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Rn(e.control)), t.setProperty("--glass-ctl-light", Rn(e.controlLight)), t.setProperty("--glass-text-dark", Rn(e.ink)), t.setProperty("--glass-text-light", Rn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Rn(e.tally)), t.setProperty("--glass-tint-tally-light", Rn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Rn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Rn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${qt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${qt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${qt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${qt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${qt(e.shadowX)}px ${qt(-e.shadowY)}px ${qt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(qt(tn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${qt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(qt(Math.log2(tn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${qt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${qt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${qt(tn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${qt(a.width)}px`), t.setProperty("--glass-glare-blur", `${qt(a.blur)}px`);
}
function tn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Md(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Td = 0.75;
function Ad(e, t, r) {
  const a = e / 2, s = t / 2, o = tn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (h, p) => Md(h - a, p - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const p = 1 - h / d, _ = Math.asin(tn(p * p, 0, 1)), w = Math.asin(tn(Math.sin(_) / c, 0, 1));
    v[h] = Math.tan(_ - w) * i;
  }
  return (h, p) => {
    const _ = Math.max(-u(h, p), Td);
    if (_ >= i) return null;
    const w = v[Math.round(_ / i * d)];
    if (w === 0) return null;
    const m = 0.75, x = u(h + m, p) - u(h - m, p), k = u(h, p + m) - u(h, p - m), M = Math.hypot(x, k);
    if (M === 0) return null;
    const A = -w / M;
    return { dx: x * A, dy: k * A };
  };
}
function Rd(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let p = 0;
  for (let w = 0; w < o; w++)
    for (let m = 0; m < s; m++) {
      const x = a((m + 0.5) / r, (w + 0.5) / r);
      if (!x) continue;
      const k = w * s + m;
      v[k] = x.dx, h[k] = x.dy;
      const M = Math.hypot(x.dx, x.dy);
      M > p && (p = M);
    }
  const _ = p > 0 ? 127 / p : 0;
  for (let w = 0; w < d; w++) {
    const m = w * 4;
    u[m] = 128 + tn(Math.round(v[w] * _), -127, 127), u[m + 1] = 128 + tn(Math.round(h[w] * _), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const ys = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function xs(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${qt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Pd = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, Cd = 0;
function Ld() {
  if (Wr) return Wr;
  const e = document.createElementNS(Js, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), Wr = document.createElementNS(Js, "defs"), e.appendChild(Wr), document.body.appendChild(e), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Pd}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function nn(e) {
  const t = `glass-refract-${++Cd}`, r = document.createElementNS(Js, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ld().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), e.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function h() {
    const A = getComputedStyle(e).getPropertyValue("--glass-radius").trim();
    return A.endsWith("px") ? { ...qn, shapeRadius: Number.parseFloat(A) } : qn;
  }
  function p() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Ed(a, s, h()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const A = h(), T = Rd(a, s, o, Ad(a, s, A)), P = A.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + xs(T.scale * (1 + P), ys[0], "r") + xs(T.scale, ys[1], "g") + xs(T.scale * (1 - P), ys[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const K = getComputedStyle(e).backdropFilter.includes("url(");
    K || (d = "", v()), e.classList.toggle("bends", K), u = c.map((H) => qn[H]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const m = new ResizeObserver(([A]) => {
    const T = A.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(A.contentRect.width), h: Math.round(A.contentRect.height) };
    P.w === a && P.h === s || (a = P.w, s = P.h, p(), w());
  });
  m.observe(e);
  let x = null;
  function k() {
    x?.removeEventListener("change", k), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", k), w();
  }
  k();
  const M = yd(() => {
    p(), c.map((A) => qn[A]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), M(), m.disconnect(), x.removeEventListener("change", k), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Nd = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), Od = /* @__PURE__ */ R("<section><!> <!></section>");
function wo(e, t) {
  let r = ie(t, "title", 3, ""), a = ie(t, "middle", 3, !1);
  var s = Od();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Nd(), v = f(d);
      D(() => N(v, r())), y(u, d);
    };
    J(l, (u) => {
      r() && u(i);
    });
  }
  var c = g(l, 2);
  cs(c, () => t.children), en(s, (u) => nn?.(u)), D(() => o = ze(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), y(e, s);
}
var Id = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), zd = /* @__PURE__ */ Tn('<path d="m15 25 6.5 6.5L34 18"></path>'), Dd = /* @__PURE__ */ Tn('<path d="M24 14v13M24 33.5v.1"></path>'), jd = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Fd = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Bd = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), qd = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), Hd = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Yd = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Kd = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Ud(e, t) {
  wt(t, !0);
  const r = (i) => {
    var c = Id(), u = f(c);
    D(
      (d) => {
        ue(c, "title", t.batch.source), N(u, d);
      },
      [() => us(t.batch.source)]
    ), y(i, c);
  }, a = /* @__PURE__ */ I(() => t.batch.summary), s = /* @__PURE__ */ I(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Vs(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Mn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && it(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && it(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && it(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && it(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && it(n(s))
    ]
  ].filter((i) => i[1]));
  wo(e, {
    middle: !0,
    children: (i, c) => {
      var u = Kd(), d = Ve(u);
      let v;
      var h = g(f(d));
      {
        var p = (H) => {
          var C = zd();
          y(H, C);
        }, _ = (H) => {
          var C = Dd();
          y(H, C);
        };
        J(h, (H) => {
          n(a).complete ? H(p) : H(_, -1);
        });
      }
      var w = g(d, 2);
      {
        var m = (H) => {
          var C = jd(), j = g(Ve(C), 2), z = g(f(j));
          r(z), y(H, C);
        }, x = (H) => {
          var C = Fd(), j = g(Ve(C), 2), z = f(j);
          r(z), y(H, C);
        }, k = (H) => {
          var C = Hd(), j = g(Ve(C), 2), z = f(j), F = g(z);
          r(F);
          var G = g(F), V = g(j, 2), ke = f(V);
          ct(ke, 17, () => n(a).problems, (ne) => ne.name + ne.why, (ne, xe) => {
            var me = Bd(), le = f(me), Se = f(le), W = g(le, 2), de = f(W);
            D(() => {
              N(Se, n(xe).name), N(de, n(xe).why);
            }), y(ne, me);
          });
          var te = g(ke, 2);
          {
            var ce = (ne) => {
              var xe = qd(), me = f(xe);
              D((le) => N(me, `and ${le ?? ""} more`), [
                () => it(n(a).problem_count - n(a).problems.length)
              ]), y(ne, xe);
            };
            J(te, (ne) => {
              n(a).problem_count > n(a).problems.length && ne(ce);
            });
          }
          D(
            (ne) => {
              N(z, `${ne ?? ""} in `), N(G, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Xs(n(a).problem_count, "file")]
          ), y(H, C);
        };
        J(w, (H) => {
          n(a).complete ? H(m) : n(a).checked ? H(k, -1) : H(x, 1);
        });
      }
      var M = g(w, 2);
      ct(M, 21, () => n(l), ([H, C]) => H, (H, C) => {
        var j = /* @__PURE__ */ I(() => zr(n(C), 2));
        let z = () => n(j)[0], F = () => n(j)[1];
        var G = Yd(), V = f(G), ke = f(V), te = g(V), ce = f(te);
        D(() => {
          N(ke, z()), N(ce, F());
        }), y(H, G);
      });
      var A = g(M, 2), T = f(A), P = g(T, 2), K = f(P);
      D(() => {
        v = ze(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), N(K, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", T, function(...H) {
        t.onread?.apply(this, H);
      }), Z("click", P, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), yt();
}
Pt(["click"]);
const Wd = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Mi(e) {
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
  const o = ga(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Wd[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ga(d)[ga(d).indexOf(t) + u];
    else if (d) {
      const v = ga(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], p = h ? ga(h) : [];
      i = p.find((_) => _.dataset.current === "true") ?? p[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ga(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function es(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ts(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Gd = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Xd = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ti(e, t) {
  wt(t, !0);
  let r = ie(t, "items", 19, () => []), a = ie(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  Mt(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), kn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = Xd();
  Nt("pointerdown", on, (d) => n(s) && !n(s).contains(d.target) && a()()), Nt("scroll", on, () => a()()), Nt("blur", on, () => a()()), Nt("keydown", on, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  ct(c, 21, r, (d) => d.label, (d, v) => {
    var h = Gd(), p = f(h), _ = f(p);
    D(() => N(_, n(v).label)), Z("click", h, () => i(n(v))), y(d, h);
  }), xn(c, (d) => b(s, d), () => n(s)), en(c, (d) => nn?.(d)), D(() => u = Rt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    Mi?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), Tr(1, c, () => es, () => ({ duration: 140 })), Tr(2, c, () => es, () => ({ duration: 90 })), y(e, c), yt();
}
Pt(["keydown", "contextmenu", "click"]);
var Vd = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), Jd = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ks(e, t) {
  wt(t, !0);
  let r = ie(t, "no", 3, "Keep reviewing"), a = ie(t, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  Mt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Jd(), l = f(o), i = f(l), c = f(i), u = g(i, 2);
  cs(u, () => t.children);
  var d = g(u, 2), v = f(d);
  {
    var h = (m) => {
      var x = Vd(), k = f(x);
      D(() => N(k, r())), Z("click", x, function(...M) {
        t.onno?.apply(this, M);
      }), y(m, x);
    };
    J(v, (m) => {
      r() && m(h);
    });
  }
  var p = g(v, 2);
  let _;
  var w = f(p);
  en(o, (m) => nn?.(m)), xn(o, (m) => b(s, m), () => n(s)), D(() => {
    ue(o, "aria-label", t.title), N(c, t.title), _ = ze(p, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), N(w, t.yes);
  }), Nt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), Z("click", o, (m) => m.target === n(s) && t.onno()), Z("keydown", o, (m) => m.stopPropagation()), Z("click", p, function(...m) {
    t.onyes?.apply(this, m);
  }), y(e, o), yt();
}
Pt(["click", "keydown"]);
const Cr = 236, Zd = 300, Zr = 6, Ka = 8, Qs = 12, Qd = 42, nl = 58, Ai = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Ri(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Ei(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function $d(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = rl(r, s, a, t)), s = [];
  }, l = Ri(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: nl, indices: u }), a += nl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Lr([v], t) < Cr * 0.8) {
        o();
        const _ = [[]];
        for (const m of d.items)
          Lr([{ unit: d, items: _.at(-1) }], t) <= Cr && _.push([]), _.at(-1).push(m);
        const w = Lr([{ unit: d, items: _[0] }], t);
        _.forEach((m, x) => {
          const k = x === _.length - 1;
          a = rl(r, [{ unit: d, items: m, first: !x, last: k }], a, t, w);
        });
        continue;
      }
      const h = Lr(s, t), p = Lr([...s, v], t);
      s.length && p < Cr && Cr / p > h / Cr && o(), s.push(v), Lr(s, t) <= Cr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const ta = (e) => e.unit.items.length > 1;
function Pi(e, t) {
  return ta(e) || ta(t) ? Qs : Zr;
}
function Lr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Zr * (s.items.length - 1) + (ta(s) ? Ka * 2 : 0), o && (r -= Pi(e[o - 1], s));
    for (const l of s.items) a += Ai(l);
  }), a ? r / a : 1 / 0;
}
function rl(e, t, r, a, s = 0) {
  const o = Lr(t, a), l = s ? Math.min(o, s) : o <= Zd ? o : Cr, i = Math.round(l), c = t.some(ta), { first: u, last: d } = t[0], v = c && u ? Qd : 0, h = d ? Ka : Zr;
  c && e.at(-1)?.panels?.length === 0 && (r += Qs - Zr);
  const p = [], _ = [];
  let w = 0;
  t.forEach((x, k) => {
    k && (w += Pi(t[k - 1], x));
    const M = Math.round(w);
    if (ta(x) && (w += Ka), x.items.forEach((A, T) => {
      T && (w += Zr);
      const P = Math.round(w);
      w += Ai(A) * l, p.push({ index: A.index, twin: A.twin, x: P, y: v, w: Math.round(w) - P, h: i });
    }), ta(x)) {
      w += Ka;
      const { g: A, size: T } = x.unit, P = s ? a : Math.round(w) - M;
      _.push({ g: A, size: T, x: M, w: P, h: v + i + h, label: u, last: d });
    }
  });
  const m = v + i + (c ? h : 0);
  return e.push({ top: r, height: m, tiles: p, panels: _ }), r + m + (c ? d ? Qs : 0 : Zr);
}
function ef(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function tf(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Ss(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ua = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Ci(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const nf = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function al(e, t, r, a = Ci(t)) {
  const s = t.filter((l) => Ua[e].has(l, a, r)), o = Ri(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function rf(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Li(e) {
  try {
    const t = Uint8Array.from(atob(e), (F) => F.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? c ? 5 : 7 : a & 7), p = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let _ = c ? 6 : 5, w = 0;
    const m = (F, G, V) => {
      const ke = [];
      for (let te = 0; te < G; te++)
        for (let ce = te ? 0 : 1; ce * G < F * (G - te); ce++) {
          const ne = t[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          ke.push((ne / 7.5 - 1) * V);
        }
      return ke;
    }, x = m(h, p, i), k = m(3, 3, u * 1.25), M = m(3, 3, d * 1.25), A = h / p, T = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), P = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), K = document.createElement("canvas");
    K.width = T, K.height = P;
    const H = K.getContext("2d", { willReadFrequently: !0 }), C = H.createImageData(T, P), j = [], z = [];
    for (let F = 0, G = 0; F < P; F++)
      for (let V = 0; V < T; V++, G += 4) {
        let ke = s, te = o, ce = l;
        for (let le = 0; le < h; le++) j[le] = Math.cos(Math.PI / T * (V + 0.5) * le);
        for (let le = 0; le < p; le++) z[le] = Math.cos(Math.PI / P * (F + 0.5) * le);
        for (let le = 0, Se = 0; le < p; le++)
          for (let W = le ? 0 : 1; W * p < h * (p - le); W++, Se++)
            ke += x[Se] * j[W] * z[le] * 2;
        for (let le = 0, Se = 0; le < 3; le++)
          for (let W = le ? 0 : 1; W < 3 - le; W++, Se++) {
            const de = j[W] * z[le] * 2;
            te += k[Se] * de, ce += M[Se] * de;
          }
        const ne = ke - 2 / 3 * te, xe = (3 * ke - ne + ce) / 2, me = xe - ce;
        C.data[G] = Math.max(0, Math.min(255, Math.round(255 * xe))), C.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * me))), C.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ne))), C.data[G + 3] = 255;
      }
    return H.putImageData(C, 0, 0), K.toDataURL();
  } catch {
    return null;
  }
}
var af = /* @__PURE__ */ R("<span> </span>"), sf = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), of = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function lf(e, t) {
  wt(t, !0);
  const r = /* @__PURE__ */ I(() => [
    t.best && "Best",
    $a(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = of();
  let s, o;
  var l = f(a), i = f(l), c = g(l, 2);
  ct(c, 20, () => n(r), (p) => p, (p, _) => {
    var w = af();
    let m;
    var x = f(w);
    D(
      (k) => {
        m = ze(w, 1, "svelte-1q5l86f", null, m, k), N(x, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === $a(t.shot) })
      ]
    ), y(p, w);
  });
  var u = g(c, 2), d = f(u);
  {
    var v = (p) => {
      var _ = $t("Discard");
      y(p, _);
    }, h = (p) => {
      var _ = sf(), w = Ve(_), m = f(w);
      D(() => N(m, t.shot.old ? "Turned down before" : "Discarded")), y(p, _);
    };
    J(d, (p) => {
      t.kept ? p(v) : p(h, -1);
    });
  }
  D(
    (p, _) => {
      s = ze(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(a, "data-shot", t.shot.s), ue(a, "data-at", t.box.index), o = Rt(a, "", o, p), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", _), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Li(t.shot.th)})` : null
      }),
      () => Ws(t.shot)
    ]
  ), Z("contextmenu", a, function(...p) {
    t.onmenu?.apply(this, p);
  }), Z("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), Z("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), y(e, a), yt();
}
Pt(["contextmenu", "click"]);
const Ni = "photos.theme", Oi = "dark";
function Ii() {
  return document.documentElement.dataset.theme === "light" ? "light" : Oi;
}
function cf() {
  const e = localStorage.getItem(Ni), t = e === "dark" || e === "light" ? e : Oi;
  return document.documentElement.dataset.theme = t, t;
}
function zi(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Ni, e), e;
}
var uf = /* @__PURE__ */ Tn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), df = /* @__PURE__ */ Tn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), ff = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function $s(e, t) {
  wt(t, !0);
  let r = /* @__PURE__ */ X(St(Ii()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = ff(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = uf();
      y(u, d);
    }, c = (u) => {
      var d = df();
      y(u, d);
    };
    J(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), Z("click", s, () => b(r, zi(n(r) === "dark" ? "light" : "dark"), !0)), y(e, s), yt();
}
Pt(["click"]);
var vf = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), hf = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Di(e, t) {
  wt(t, !0);
  let r = ie(t, "children", 3, void 0), a = ie(t, "wide", 3, !1), s = ie(t, "height", 15, 0);
  var o = hf();
  let l;
  var i = f(o), c = f(i), u = f(c), d = g(c, 2), v = f(d);
  {
    var h = (m) => {
      var x = Wn(), k = Ve(x);
      cs(k, r), y(m, x);
    }, p = (m) => {
      var x = vf();
      y(m, x);
    };
    J(v, (m) => {
      r() ? m(h) : m(p, -1);
    });
  }
  var _ = g(d, 2), w = f(_);
  $s(w, {}), en(i, (m) => nn?.(m)), ua(() => Ar(i, "clientHeight", s)), D(() => l = ze(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), y(e, o), yt();
}
Pt(["click"]);
var pf = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), gf = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), mf = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), bf = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), _f = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), wf = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), yf = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), xf = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), kf = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Sf(e, t) {
  wt(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((U) => U.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const U = t.members.findIndex((Be) => Be.g === n(a).g), be = t.members.filter((Be) => Be.g === n(a).g).length, Le = be > r ? t.index : U + Math.floor((be - 1) / 2), Ue = Math.max(0, Math.min(Le - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Ue, Ue + r).map((Be, Ce) => ({ item: Be, at: Ue + Ce }));
  }), l = /* @__PURE__ */ I(() => t.members.map((U, be) => ({ item: U, at: be })).filter(({ item: U, at: be }) => Math.abs(be - t.index) < 2 || U.g === n(a).g && Math.abs(be - t.index) < 12));
  let i = /* @__PURE__ */ X(0), c = /* @__PURE__ */ X(0);
  function u(U) {
    if (!U.w || !U.h) return { w: n(i), h: n(c) };
    const be = Math.min(n(i) / U.w, n(c) / U.h);
    return { w: Math.round(U.w * be), h: Math.round(U.h * be) };
  }
  let d = /* @__PURE__ */ X(null);
  Mt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ X(null);
  Mt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = kf(), p = f(h), _ = f(p), w = f(_), m = g(_, 2), x = f(m), k = g(m, 2);
  {
    var M = (U) => {
      var be = pf(), Le = f(be);
      D((Ue) => N(Le, Ue), [() => $a(n(a))]), y(U, be);
    }, A = /* @__PURE__ */ I(() => $a(n(a)));
    J(k, (U) => {
      n(A) && U(M);
    });
  }
  var T = g(k, 4), P = f(T), K = g(T, 2);
  en(K, (U) => nn?.(U));
  var H = g(p, 2), C = f(H);
  en(C, (U) => nn?.(U));
  var j = g(C, 2);
  let z;
  var F = f(j);
  ct(F, 21, () => n(l), ({ item: U, at: be }) => U.s, (U, be) => {
    let Le = () => n(be).item, Ue = () => n(be).at;
    const Be = /* @__PURE__ */ I(() => u(Le()));
    var Ce = gf();
    let Ae, Ge;
    D(
      (Qe, et) => {
        ue(Ce, "src", Qe), Ae = ze(Ce, 1, "svelte-nogjv9", null, Ae, { now: Ue() === t.index }), Ge = Rt(Ce, "", Ge, et);
      },
      [
        () => gd(Le()),
        () => ({
          width: `${n(Be).w ?? ""}px`,
          height: `${n(Be).h ?? ""}px`,
          "background-image": `url(${Ws(Le()) ?? ""})`
        })
      ]
    ), y(U, Ce);
  });
  var G = g(F, 2);
  {
    var V = (U) => {
      var be = mf();
      y(U, be);
    };
    J(G, (U) => {
      n(s) && U(V);
    });
  }
  var ke = g(j, 2);
  {
    var te = (U) => {
      const be = /* @__PURE__ */ I(() => u(n(s)));
      var Le = bf(), Ue = f(Le), Be = f(Ue);
      let Ce;
      var Ae = g(Ue, 2), Ge = f(Ae);
      D(
        (Qe) => {
          ue(Be, "src", `/d/${n(s).s ?? ""}.webp`), Ce = Rt(Be, "", Ce, {
            width: `${n(be).w ?? ""}px`,
            height: `${n(be).h ?? ""}px`
          }), N(Ge, `Already in your library${Qe ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Gs(n(s).t.slice(0, 10))}` : ""
        ]
      ), y(U, Le);
    };
    J(ke, (U) => {
      n(s) && U(te);
    });
  }
  var ce = g(ke, 2);
  en(ce, (U) => nn?.(U));
  var ne = g(H, 2), xe = f(ne);
  ct(xe, 21, () => n(o), ({ item: U, at: be }) => U.s, (U, be) => {
    let Le = () => n(be).item, Ue = () => n(be).at;
    var Be = _f();
    let Ce;
    var Ae = f(Be);
    D(
      (Ge) => {
        Ce = ze(Be, 1, "small svelte-nogjv9", null, Ce, {
          now: Ue() === t.index,
          out: !t.kept[Le().s],
          linked: Ue() > 0 && t.members[Ue() - 1].g === Le().g
        }), ue(Be, "aria-label", Le().files[0]), ue(Ae, "src", Ge);
      },
      [() => Ws(Le())]
    ), Z("click", Be, () => t.ongo(Ue() - t.index)), y(U, Be);
  }), xn(xe, (U) => b(v, U), () => n(v));
  var me = g(xe, 2), le = f(me);
  {
    var Se = (U) => {
      var be = yf(), Le = f(be);
      {
        var Ue = (Ce) => {
          var Ae = wf(), Ge = g(Ve(Ae));
          D(() => N(Ge, ` of ${t.group.length ?? ""}`)), y(Ce, Ae);
        }, Be = (Ce) => {
          var Ae = $t();
          D((Ge) => N(Ae, `${Ge ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), y(Ce, Ae);
        };
        J(Le, (Ce) => {
          t.best ? Ce(Ue) : Ce(Be, -1);
        });
      }
      y(U, be);
    };
    J(le, (U) => {
      t.group.length > 1 && U(Se);
    });
  }
  var W = g(le, 2);
  let de;
  var Pe = f(W), ae = g(W, 2), Ee = f(ae), je = g(Ee), _e = f(je), oe = g(ae, 2);
  {
    var fe = (U) => {
      var be = xf();
      Z("click", be, function(...Le) {
        t.onbest?.apply(this, Le);
      }), y(U, be);
    };
    J(oe, (U) => {
      t.group.length > 1 && U(fe);
    });
  }
  en(me, (U) => nn?.(U)), xn(h, (U) => b(d, U), () => n(d)), D(
    (U, be, Le, Ue) => {
      ue(h, "aria-label", n(a).files[0]), N(w, U), N(x, `${be ?? ""}${Le ?? ""} · ${Ue ?? ""}`), N(P, `${t.index + 1} of ${t.members.length ?? ""}`), C.disabled = t.index === 0, z = ze(j, 1, "svelte-nogjv9", null, z, { out: !t.kept[n(a).s] }), ce.disabled = t.index === t.members.length - 1, de = ze(W, 1, "state svelte-nogjv9", null, de, { gone: !t.kept[n(a).s] }), N(Pe, t.kept[n(a).s] ? "Keeping" : "Discarded"), N(Ee, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), N(_e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Gs(Ei(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Mn(n(a).bytes)
    ]
  ), Nt("cancel", h, (U) => {
    U.preventDefault(), t.onclose();
  }), Nt("wheel", h, (U) => U.preventDefault()), Z("click", K, function(...U) {
    t.onclose?.apply(this, U);
  }), Z("click", C, () => t.ongo(-1)), Ar(F, "clientWidth", (U) => b(i, U)), Ar(F, "clientHeight", (U) => b(c, U)), Z("click", ce, () => t.ongo(1)), Z("click", ae, function(...U) {
    t.onflip?.apply(this, U);
  }), y(e, h), yt();
}
Pt(["click"]);
var Ef = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Mf = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Tf = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Af = /* @__PURE__ */ R("<div><!></div>"), Rf = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Pf = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Cf = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Lf = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), Nf = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Of = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), sl = /* @__PURE__ */ R("<li> </li>"), If = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), zf = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Df = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), jf = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ff = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Bf = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function qf(e, t) {
  wt(t, !0);
  let r = ie(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(St({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X("all"), u = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), h = !1, p = /* @__PURE__ */ X(!1), _ = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ X(0), k = /* @__PURE__ */ X(0), M = /* @__PURE__ */ X(800), A = /* @__PURE__ */ X(56);
  const T = /* @__PURE__ */ I(() => Ci(n(s))), P = /* @__PURE__ */ I(() => new Set([...n(T).values()].filter((L) => L.length > 1).map((L) => Ss(L).s))), K = /* @__PURE__ */ I(() => $d(n(u), n(x))), H = /* @__PURE__ */ I(() => n(K).rows.filter((L) => L.top + L.height > n(k) - a && L.top < n(k) + n(M) + a)), C = /* @__PURE__ */ I(() => {
    const L = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const Y of n(s))
      n(o)[Y.s] ? (L.keeping += 1, L.bytes += Y.bytes, Y.k === "video" && (L.videos += 1)) : Y.old || (L.discarding += 1);
    return L;
  }), j = /* @__PURE__ */ I(() => Vs(n(C).keeping - n(C).videos, n(C).videos)), z = /* @__PURE__ */ I(() => Object.keys(Ua).map((L) => [
    L,
    n(s).reduce((Y, ve) => Y + (Ua[L].has(ve, n(T), n(o)) ? 1 : 0), 0)
  ]));
  async function F() {
    try {
      b(s, nf((await Cn.shots()).shots)), b(o, Object.fromEntries(n(s).map((L) => [L.s, L.keep])), !0), n(l) ? b(u, al(n(c), n(s), n(o))) : await te(V.view ?? n(c)), b(l, !0);
    } catch (L) {
      b(i, L.message, !0);
    }
  }
  const G = "photos.import.places";
  let V = {};
  const ke = () => {
    n(l) && (V = {
      ...V,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(V)));
  };
  kn(() => {
    const L = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    L.of === t.batch.created_at && (V = L), F();
  });
  async function te(L) {
    ke();
    const Y = L === n(c) && n(l) ? 0 : V[L] ?? 0;
    b(c, L, !0), b(u, al(L, n(s), n(o), n(T))), b(d, 0), b(v, h = !1, !0), await Mr(), scrollTo(0, Y);
  }
  let ce = Promise.resolve();
  function ne(L) {
    for (const [Y, ve] of L) n(o)[Y] = ve;
    ce = ce.then(async () => {
      try {
        for (const Y of [!0, !1]) {
          const ve = L.filter((Ne) => Ne[1] === Y).map((Ne) => Ne[0]);
          ve.length && await Cn.choose(Y ? "keep" : "discard", ve);
        }
        b(i, "");
      } catch (Y) {
        await F(), b(i, `That was not saved. ${Y.message}`);
      }
    });
  }
  function xe(L) {
    const Y = L.filter(([ve, Ne]) => n(o)[ve.s] !== Ne).map(([ve, Ne]) => [ve.s, Ne]);
    return Y.length ? (b(w, [
      ...n(w),
      Y.map(([ve, Ne]) => [ve, !Ne])
    ]), ne(Y), !0) : !1;
  }
  function me() {
    const L = n(w).at(-1);
    if (!L) return;
    b(w, n(w).slice(0, -1)), ne(L);
    const Y = n(u).findIndex((ve) => ve.s === L[0][0]);
    Y >= 0 && Pe(Y);
  }
  const le = (L, Y) => xe(n(T).get(L).map((ve) => [ve, Y]));
  function Se(L) {
    const Y = Ss(n(T).get(L));
    xe(n(T).get(L).map((ve) => [ve, ve === Y])), n(p) && n(u).includes(Y) && Pe(n(u).indexOf(Y));
  }
  function W(L) {
    b(d, L, !0), h = b(p, !0);
  }
  function de(L) {
    const Y = [
      { label: "Open", run: () => W(n(u).indexOf(L)) },
      {
        label: n(o)[L.s] ? "Discard" : "Keep",
        run: () => xe([[L, !n(o)[L.s]]])
      }
    ];
    return n(T).get(L.g).length < 2 ? Y : [
      ...Y,
      {
        label: "Keep only the best alike",
        run: () => Se(L.g)
      },
      { label: "Keep all alike", run: () => le(L.g, !0) },
      { label: "Discard all alike", run: () => le(L.g, !1) }
    ];
  }
  async function Pe(L) {
    b(d, Math.min(Math.max(L, 0), n(u).length - 1), !0), b(v, h = !0, !0), n(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Mr();
    const Y = ae(n(d));
    if (!Y) return;
    const ve = n(A) + 30;
    Y.top < scrollY ? scrollTo({ top: Y.top - 12 }) : Y.top + Y.height + ve > scrollY + innerHeight - 90 && scrollTo({ top: Y.top + Y.height + ve - innerHeight + 90 });
  }
  const ae = (L) => n(K).rows.find((Y) => Y.tiles?.some((ve) => ve.index === L));
  function Ee() {
    const L = ae(n(d)), Y = L && L.top + n(A) + 30 - scrollY;
    return h && L && Y + L.height > n(A) && Y < innerHeight;
  }
  function je(L) {
    if (!L.movementX && !L.movementY) return;
    const Y = L.target.closest("[data-shot]");
    Y && (b(d, Number(Y.dataset.at), !0), h = !0, b(v, !1));
  }
  function _e(L) {
    if (n(_) || n(m) || !n(u).length || L.altKey || L.metaKey) return;
    const Y = L.key.length === 1 ? L.key.toLowerCase() : L.key, ve = n(u)[n(d)];
    if (L.ctrlKey) {
      if (Y !== "z") return;
      me();
    } else if (Y === "Escape") b(p, !1);
    else if (Y === "?") b(_, "keys");
    else if (Y === "u") me();
    else {
      if ((Y === "Enter" || Y === " ") && L.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (oe.has(Y)) {
        if (!n(p) && !Ee()) Pe(U());
        else if (n(p) && (Y === "ArrowUp" || Y === "ArrowDown"))
          Pe(tf(n(u), n(d), Y === "ArrowDown" ? 1 : -1));
        else if (Y.startsWith("Arrow")) Pe(ef(n(K).rows, n(d), Y));
        else if (Y === "Enter" || Y === " ")
          b(p, !n(p)), b(v, !0);
        else if (Y === "a") le(ve.g, !0);
        else if (Y === "b") Se(ve.g);
        else if (Y === "k") xe([[ve, !0]]);
        else if ((Y === "x" || Y === "Delete") && L.shiftKey) le(ve.g, !1);
        else if (Y === "x" || Y === "Delete") {
          const Ne = n(o)[ve.s];
          xe([[ve, !Ne]]), Ne && n(p) && Pe(n(d) + 1);
        }
      } else return;
    }
    !n(p) && !L.ctrlKey && Y.length === 1 && b(v, h, !0), L.preventDefault();
  }
  const oe = /* @__PURE__ */ new Set([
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
  function fe(L) {
    const Y = L.filter((ve) => n(u)[ve].k === "video").length;
    return Vs(L.length - Y, Y);
  }
  function U() {
    return n(K).rows.find((Y) => Y.tiles?.some((ve) => ve.index !== void 0) && Y.top >= scrollY)?.tiles.find((Y) => Y.index !== void 0).index ?? 0;
  }
  function be(L) {
    const Y = n(T).get(L.g), ve = Y.filter((B) => n(o)[B.s]), Ne = L.size < Y.length ? `${L.size} of ${Y.length} alike` : `${Y.length} alike`;
    return {
      several: Y.length > 1,
      says: Y.length > 1 ? Ne : "Like one you have",
      twin: Y.length > 1 && Y.some((B) => B.twin) ? "and like one you have" : "",
      keeping: ve.length < Y.length ? `keeping ${ve.length ? it(ve.length) : "none"}` : "",
      best: ve.length === 1 && ve[0] === Ss(Y),
      all: ve.length === Y.length,
      none: !ve.length
    };
  }
  var Le = Bf();
  Nt("keydown", on, _e), Nt("pagehide", on, ke);
  var Ue = Ve(Le);
  Di(Ue, {
    wide: !0,
    get height() {
      return n(A);
    },
    set height(L) {
      b(A, L, !0);
    },
    children: (L, Y) => {
      var ve = Wn(), Ne = Ve(ve);
      ct(Ne, 17, () => n(z), ([B, se]) => B, (B, se) => {
        var he = /* @__PURE__ */ I(() => zr(n(se), 2));
        let ge = () => n(he)[0], Ke = () => n(he)[1];
        var Q = Wn(), we = Ve(Q);
        {
          var Oe = (Re) => {
            var Ie = Ef();
            let qe;
            var We = f(Ie), Ze = g(We), Je = f(Ze);
            D(
              (tt) => {
                qe = ze(Ie, 1, "menu", null, qe, { on: n(c) === ge() }), ue(Ie, "aria-pressed", n(c) === ge()), N(We, `${Ua[ge()].label ?? ""} `), N(Je, tt);
              },
              [() => it(Ke())]
            ), Z("click", Ie, () => te(ge())), y(Re, Ie);
          };
          J(we, (Re) => {
            (Ke() || ge() === "all" || ge() === n(c)) && Re(Oe);
          });
        }
        y(B, Q);
      }), y(L, ve);
    },
    $$slots: { default: !0 }
  });
  var Be = g(Ue, 2);
  let Ce;
  var Ae = f(Be);
  let Ge;
  ct(Ae, 21, () => n(H), (L) => L.top, (L, Y) => {
    var ve = Wn(), Ne = Ve(ve);
    {
      var B = (he) => {
        var ge = Pf();
        let Ke;
        var Q = f(ge);
        ct(Q, 17, () => n(Y).panels, (Oe) => Oe.x, (Oe, Re) => {
          var Ie = Af();
          let qe, We;
          var Ze = f(Ie);
          {
            var Je = (tt) => {
              const He = /* @__PURE__ */ I(() => be(n(Re)));
              var De = Tf(), ot = Ve(De), dt = f(ot), At = f(dt), zt = g(dt, 2);
              {
                var Jt = (Ct) => {
                  var Dt = $t();
                  D((re) => N(Dt, re), [
                    () => [n(He).twin, n(He).keeping].filter(Boolean).join(", ")
                  ]), y(Ct, Dt);
                };
                J(zt, (Ct) => {
                  n(Re).w > 480 && Ct(Jt);
                });
              }
              var Ut = g(ot, 2);
              {
                var Ft = (Ct) => {
                  var Dt = Mf(), re = Ve(Dt), Te = g(re, 2), Fe = g(Te, 2);
                  D(() => {
                    re.disabled = n(He).best, Te.disabled = n(He).all, Fe.disabled = n(He).none;
                  }), Z("click", re, () => Se(n(Re).g)), Z("click", Te, () => le(n(Re).g, !0)), Z("click", Fe, () => le(n(Re).g, !1)), y(Ct, Dt);
                };
                J(Ut, (Ct) => {
                  n(He).several && Ct(Ft);
                });
              }
              D(() => N(At, n(He).says)), y(tt, De);
            };
            J(Ze, (tt) => {
              n(Re).label && tt(Je);
            });
          }
          D(() => {
            qe = ze(Ie, 1, "panel svelte-1bn1j5r", null, qe, { first: n(Re).label, last: n(Re).last }), We = Rt(Ie, "", We, {
              left: `${n(Re).x ?? ""}px`,
              width: `${n(Re).w ?? ""}px`,
              height: `${n(Re).h ?? ""}px`
            });
          }), y(Oe, Ie);
        });
        var we = g(Q, 2);
        ct(we, 17, () => n(Y).tiles, (Oe) => Oe.twin ? `twin ${Oe.x}` : n(u)[Oe.index].s, (Oe, Re) => {
          var Ie = Wn(), qe = Ve(Ie);
          {
            var We = (Je) => {
              var tt = Rf();
              let He;
              var De = f(tt);
              D(() => {
                He = Rt(tt, "", He, {
                  left: `${n(Re).x ?? ""}px`,
                  top: `${n(Re).y ?? ""}px`,
                  width: `${n(Re).w ?? ""}px`,
                  height: `${n(Re).h ?? ""}px`
                }), ue(De, "src", `/t/${n(Re).twin.s ?? ""}.webp`);
              }), y(Je, tt);
            }, Ze = (Je) => {
              const tt = /* @__PURE__ */ I(() => n(u)[n(Re).index]);
              {
                let He = /* @__PURE__ */ I(() => n(P).has(n(tt).s)), De = /* @__PURE__ */ I(() => n(v) && n(d) === n(Re).index);
                lf(Je, {
                  get shot() {
                    return n(tt);
                  },
                  get box() {
                    return n(Re);
                  },
                  get kept() {
                    return n(o)[n(tt).s];
                  },
                  get best() {
                    return n(He);
                  },
                  get focused() {
                    return n(De);
                  },
                  onopen: () => W(n(Re).index),
                  onflip: () => xe([[n(tt), !n(o)[n(tt).s]]]),
                  onmenu: (ot) => {
                    ot.preventDefault(), b(d, n(Re).index, !0), b(m, { x: ot.clientX, y: ot.clientY, shot: n(tt) });
                  }
                });
              }
            };
            J(qe, (Je) => {
              n(Re).twin ? Je(We) : Je(Ze, -1);
            });
          }
          y(Oe, Ie);
        }), D(() => Ke = Rt(ge, "", Ke, {
          top: `${n(Y).top ?? ""}px`,
          height: `${n(Y).height ?? ""}px`
        })), y(he, ge);
      }, se = (he) => {
        var ge = Cf();
        let Ke;
        var Q = f(ge), we = g(Q), Oe = f(we);
        D(
          (Re, Ie) => {
            Ke = Rt(ge, "", Ke, { top: `${n(Y).top ?? ""}px` }), N(Q, `${Re ?? ""} `), N(Oe, Ie);
          },
          [
            () => Gs(n(Y).day),
            () => fe(n(Y).indices)
          ]
        ), y(he, ge);
      };
      J(Ne, (he) => {
        n(Y).tiles ? he(B) : he(se, -1);
      });
    }
    y(L, ve);
  });
  var Qe = g(Ae, 2);
  {
    var et = (L) => {
      var Y = Lf(), ve = f(Y);
      D(() => N(ve, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(L, Y);
    };
    J(Qe, (L) => {
      n(l) && !n(u).length && L(et);
    });
  }
  var ht = g(Be, 2);
  {
    var $e = (L) => {
      var Y = Of(), ve = f(Y);
      {
        var Ne = (Je) => {
          var tt = Nf(), He = f(tt);
          D(() => N(He, n(i) || r())), y(Je, tt);
        };
        J(ve, (Je) => {
          (n(i) || r()) && Je(Ne);
        });
      }
      var B = g(ve, 2), se = f(B);
      let he;
      var ge = g(f(se)), Ke = f(ge), Q = g(ge, 4);
      let we;
      var Oe = f(Q), Re = g(se, 2), Ie = g(Re, 2), qe = g(Ie, 2), We = g(qe, 2), Ze = f(We);
      en(B, (Je) => nn?.(Je)), D(
        (Je, tt, He) => {
          he = Rt(se, "", he, Je), N(Ke, tt), we = ze(Q, 1, "svelte-1bn1j5r", null, we, { some: n(C).discarding }), N(Oe, He), qe.disabled = !n(w).length, We.disabled = !n(l), N(Ze, n(j) ? `Add ${n(j)}` : "Finish");
        },
        [
          () => ({ "--digits": `${it(n(s).length).length ?? ""}ch` }),
          () => it(n(C).keeping),
          () => it(n(C).discarding)
        ]
      ), Z("click", Re, () => b(_, "cancel")), Z("click", Ie, () => b(_, "keys")), Z("click", qe, me), Z("click", We, () => b(_, "add")), y(L, Y);
    };
    J(ht, (L) => {
      (n(l) || n(i)) && L($e);
    });
  }
  var bt = g(ht, 2);
  {
    var _t = (L) => {
      {
        let Y = /* @__PURE__ */ I(() => de(n(m).shot));
        Ti(L, {
          get x() {
            return n(m).x;
          },
          get y() {
            return n(m).y;
          },
          get items() {
            return n(Y);
          },
          onclose: () => b(m, null)
        });
      }
    };
    J(bt, (L) => {
      n(m) && L(_t);
    });
  }
  var Tt = g(bt, 2);
  {
    var xt = (L) => {
      const Y = /* @__PURE__ */ I(() => n(T).get(n(u)[n(d)].g));
      {
        let ve = /* @__PURE__ */ I(() => n(P).has(n(u)[n(d)].s));
        Sf(L, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(ve);
          },
          get group() {
            return n(Y);
          },
          ongo: (Ne) => Pe(n(d) + Ne),
          onflip: () => xe([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => Se(n(u)[n(d)].g),
          onclose: () => b(p, !1)
        });
      }
    };
    J(Tt, (L) => {
      n(p) && n(u)[n(d)] && L(xt);
    });
  }
  var nt = g(Tt, 2);
  {
    var st = (L) => {
      {
        let Y = /* @__PURE__ */ I(() => n(j) ? `Add ${n(j)}?` : "Finish without adding any?"), ve = /* @__PURE__ */ I(() => n(j) ? `Add ${n(j)}` : "Finish");
        ks(L, {
          get title() {
            return n(Y);
          },
          get yes() {
            return n(ve);
          },
          onno: () => b(_, ""),
          onyes: async () => {
            b(_, ""), await ce, t.onadd();
          },
          children: (Ne, B) => {
            var se = If(), he = f(se);
            {
              var ge = (Ie) => {
                var qe = sl(), We = f(qe);
                D((Ze) => N(We, `${Ze ?? ""} will be copied into the library.`), [() => Mn(n(C).bytes)]), y(Ie, qe);
              };
              J(he, (Ie) => {
                n(j) && Ie(ge);
              });
            }
            var Ke = g(he, 2);
            {
              var Q = (Ie) => {
                var qe = sl(), We = f(qe);
                D((Ze) => N(We, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => it(n(C).discarding)]), y(Ie, qe);
              };
              J(Ke, (Ie) => {
                n(C).discarding && Ie(Q);
              });
            }
            var we = g(Ke, 2), Oe = g(f(we)), Re = f(Oe);
            D(
              (Ie) => {
                ue(Oe, "title", t.batch.source), N(Re, Ie);
              },
              [() => us(t.batch.source)]
            ), y(Ne, se);
          },
          $$slots: { default: !0 }
        });
      }
    }, rt = (L) => {
      ks(L, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (Y, ve) => {
          var Ne = zf();
          y(Y, Ne);
        },
        $$slots: { default: !0 }
      });
    }, ft = (L) => {
      ks(L, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(_, ""),
        onyes: () => b(_, ""),
        children: (Y, ve) => {
          var Ne = Ff(), B = Ve(Ne);
          ct(
            B,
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
            ([se, he]) => se,
            (se, he) => {
              var ge = /* @__PURE__ */ I(() => zr(he, 2));
              let Ke = () => n(ge)[0], Q = () => n(ge)[1];
              var we = jf(), Oe = Ve(we);
              ct(Oe, 20, () => Ke().split(" "), (qe) => qe, (qe, We) => {
                var Ze = Df(), Je = f(Ze);
                D(() => N(Je, We)), y(qe, Ze);
              });
              var Re = g(Oe, 2), Ie = f(Re);
              D(() => N(Ie, Q())), y(se, we);
            }
          ), y(Y, Ne);
        },
        $$slots: { default: !0 }
      });
    };
    J(nt, (L) => {
      n(_) === "add" ? L(st) : n(_) === "cancel" ? L(rt, 1) : n(_) === "keys" && L(ft, 2);
    });
  }
  D(() => {
    Ce = Rt(Be, "", Ce, { "padding-top": `${n(A) + 30}px` }), Ge = Rt(Ae, "", Ge, { height: `${n(K).height ?? ""}px` });
  }), ad("y", () => n(k), (L) => b(k, L, !0)), yi("innerHeight", (L) => b(M, L, !0)), Z("pointermove", Ae, je), Ar(Ae, "clientWidth", (L) => b(x, L)), y(e, Le), yt();
}
Pt(["click", "pointermove"]);
var Hf = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Yf = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), Kf = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), Uf = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Wf(e, t) {
  wt(t, !0);
  let r = ie(t, "error", 3, ""), a = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(void 0);
  async function u() {
    b(s, (await Cn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  kn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const h = (await Cn.pick()).path;
      h && (b(a, h, !0), await Mr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      b(i, h.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function v(h) {
    b(l, h, !0), b(i, ""), await t.onscan(h), b(l, "");
  }
  wo(e, {
    title: "Where are the new photos?",
    children: (h, p) => {
      var _ = Uf(), w = g(Ve(_), 2);
      ct(
        w,
        17,
        () => n(s) ?? [],
        (j) => j.path,
        (j, z) => {
          var F = Hf(), G = g(f(F), 2), V = f(G), ke = f(V), te = g(V, 2), ce = f(te), ne = g(G, 2), xe = f(ne);
          D(
            (me, le) => {
              F.disabled = !!n(l), ue(F, "title", n(z).path), N(ke, n(z).label || "Card"), N(ce, `${me ?? ""} · ${le ?? ""} on it`), N(xe, n(l) === n(z).path ? "Starting…" : "Find new photos");
            },
            [
              () => us(n(z).path, 40),
              () => Mn(n(z).used)
            ]
          ), Z("click", F, () => v(n(z).path)), y(j, F);
        },
        (j) => {
          var z = Yf(), F = f(z);
          D(() => N(F, n(s) ? "Put a card in and it will show up here." : "")), y(j, z);
        }
      );
      var m = g(w, 2), x = g(f(m), 2), k = f(x);
      Ul(k);
      var M = g(k, 2), A = f(M), T = g(M, 2);
      let P;
      var K = f(T);
      xn(T, (j) => b(c, j), () => n(c));
      var H = g(m, 2);
      {
        var C = (j) => {
          var z = Kf(), F = f(z);
          D(() => N(F, n(i) || r())), y(j, z);
        };
        J(H, (j) => {
          (n(i) || r()) && j(C);
        });
      }
      D(
        (j, z) => {
          ue(k, "title", n(a)), M.disabled = n(o), N(A, n(o) ? "Choosing…" : "Choose…"), P = ze(T, 1, "menu", null, P, j), T.disabled = z, N(K, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Nt("submit", m, (j) => {
        j.preventDefault(), v(n(a));
      }), wi(k, () => n(a), (j) => b(a, j)), Z("click", M, d), y(h, _);
    },
    $$slots: { default: !0 }
  }), yt();
}
Pt(["click"]);
var Gf = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Xf = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Vf = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Jf = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Zf = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Qf = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), $f = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), ev = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), tv = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), nv = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function rv(e, t) {
  wt(t, !0);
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
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(c) ? Mn(_) : it(_), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? bd(n(l).left) : ""), h = /* @__PURE__ */ I(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), p = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    wo(e, {
      get title() {
        return n(_);
      },
      children: (w, m) => {
        var x = nv(), k = Ve(x), M = f(k), A = g(k, 2);
        {
          var T = (P) => {
            var K = tv(), H = Ve(K);
            Ks(H, () => n(i), (me) => {
              var le = Gf();
              let Se;
              var W = f(le);
              let de;
              D(
                (Pe) => {
                  Se = ze(le, 1, "track svelte-1p70u5a", null, Se, { unknown: t.running && !n(d) }), ue(le, "aria-label", r[n(o)[n(i)]]), ue(le, "aria-valuenow", Pe), de = Rt(W, "", de, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), y(me, le);
            });
            var C = g(H, 2), j = f(C), z = f(j), F = g(j, 2), G = f(F), V = g(C, 2);
            ct(V, 22, () => n(o), (me) => me, (me, le, Se) => {
              var W = Vf();
              let de;
              var Pe = f(W), ae = f(Pe);
              {
                var Ee = (_e) => {
                  var oe = Xf();
                  y(_e, oe);
                };
                J(ae, (_e) => {
                  n(Se) < n(i) && _e(Ee);
                });
              }
              var je = g(Pe);
              D(() => {
                ue(W, "aria-current", n(Se) === n(i) ? "step" : void 0), de = ze(W, 1, "svelte-1p70u5a", null, de, {
                  done: n(Se) < n(i),
                  now: n(Se) === n(i),
                  still: !t.running
                }), N(je, ` ${r[le] ?? ""}`);
              }), y(me, W);
            });
            var ke = g(V, 2);
            {
              var te = (me) => {
                var le = Zf(), Se = f(le), W = f(Se), de = f(W), Pe = g(W), ae = f(Pe), Ee = g(Se, 2);
                ct(Ee, 17, () => n(h), ([je, _e]) => je, (je, _e) => {
                  var oe = /* @__PURE__ */ I(() => zr(n(_e), 2));
                  let fe = () => n(oe)[0], U = () => n(oe)[1];
                  var be = Jf(), Le = f(be), Ue = f(Le), Be = g(Le), Ce = f(Be);
                  D(
                    (Ae) => {
                      ze(be, 1, ho(fe()), "svelte-1p70u5a"), N(Ue, Ae), N(Ce, U());
                    },
                    [
                      () => t.batch?.files ? it(t.batch.counts[fe()] ?? 0) : "–"
                    ]
                  ), y(je, be);
                }), D(
                  (je, _e) => {
                    N(de, je), N(ae, `found${_e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? it(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Mn(t.batch.bytes)}` : ""
                  ]
                ), y(me, le);
              };
              J(ke, (me) => {
                n(s) || me(te);
              });
            }
            var ce = g(ke, 2);
            {
              var ne = (me) => {
                var le = Qf(), Se = g(f(le), 2);
                Z("click", Se, function(...W) {
                  t.onstop?.apply(this, W);
                }), y(me, le);
              }, xe = (me) => {
                var le = ev(), Se = f(le);
                let W;
                var de = f(Se), Pe = g(Se, 2);
                {
                  var ae = (je) => {
                    var _e = $f();
                    Z("click", _e, function(...oe) {
                      t.oncancel?.apply(this, oe);
                    }), y(je, _e);
                  };
                  J(Pe, (je) => {
                    n(s) || je(ae);
                  });
                }
                var Ee = g(Pe, 2);
                D(
                  (je) => {
                    W = ze(Se, 1, "svelte-1p70u5a", null, W, je), N(de, n(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(p)) })
                  ]
                ), Z("click", Ee, function(...je) {
                  t.oncontinue?.apply(this, je);
                }), y(me, le);
              };
              J(ce, (me) => {
                t.running ? me(ne) : me(xe, -1);
              });
            }
            D(
              (me) => {
                N(z, `${me ?? ""} `), N(G, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), y(P, K);
          };
          J(A, (P) => {
            t.running !== "drop" && P(T);
          });
        }
        D(
          (P) => {
            ue(k, "title", t.batch?.source), N(M, `${P ?? ""} `);
          },
          [
            () => t.batch ? us(t.batch.source, 72) : ""
          ]
        ), y(w, x);
      },
      $$slots: { default: !0 }
    });
  }
  yt();
}
Pt(["click"]);
var av = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), sv = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), ov = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function lv(e, t) {
  wt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(St(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      b(r, await Cn.status(), !0), b(a, "");
    } catch (w) {
      b(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await c();
    } catch (m) {
      await c(), b(a, m.message, !0);
    }
  }
  Mt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], m = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = w ? `${w}…` : m ?? "Add photos";
  }), kn(() => {
    let w = 0;
    const m = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), w = setTimeout(m, n(r)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(w);
  });
  function d() {
    b(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Wn(), h = Ve(v);
  {
    var p = (w) => {
      {
        let m = /* @__PURE__ */ I(() => n(r).error || n(a));
        qf(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Cn.add),
          oncancel: () => u(Cn.drop),
          get error() {
            return n(m);
          }
        });
      }
    }, _ = (w) => {
      var m = ov(), x = Ve(m);
      Di(x, {});
      var k = g(x, 2), M = f(k);
      {
        var A = (C) => {
          var j = av(), z = f(j);
          D(() => N(z, n(a) || "Loading…")), y(C, j);
        }, T = (C) => {
          var j = sv();
          y(C, j);
        }, P = (C) => {
          {
            let j = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Wf(C, {
              onscan: (z) => u(() => Cn.scan(z)),
              get error() {
                return n(j);
              }
            });
          }
        }, K = (C) => {
          Ud(C, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (C) => {
          {
            let j = /* @__PURE__ */ I(() => n(i) === "start" ? null : n(l)), z = /* @__PURE__ */ I(() => n(a) || n(r).error);
            rv(C, {
              get batch() {
                return n(j);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(z);
              },
              onstop: () => u(Cn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Cn.add() : Cn.scan()),
              oncancel: () => u(Cn.drop)
            });
          }
        };
        J(M, (C) => {
          n(r) === null ? C(A) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? C(P, 2) : n(i) === "done" && !n(r).running ? C(K, 3) : C(H, -1) : C(T, 1);
        });
      }
      y(w, m);
    };
    J(h, (w) => {
      n(i) === "review" && !n(r).running ? w(p) : w(_, -1);
    });
  }
  y(e, v), yt();
}
const la = "G:\\photos", ol = [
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
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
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
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${la}\\${t}\\${e.key}` : `${la}\\${e.key}`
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
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function ji(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = la.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function yo(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function iv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const ll = { width: "wide", height: "tall", long_edge: "on the long side" };
function ns(e) {
  const { column: t, op: r, value: a } = e;
  if (t in ll)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${ll[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function cv(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Fi(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && cv(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Fa = (e, t = vn, r = vn, a = vn, s = vn) => {
  var o = uv(), l = f(o), i = f(l), c = g(l, 2), u = f(c), d = f(u), v = g(u, 2), h = f(v);
  D(
    (p, _) => {
      ze(l, 1, ho(t()), "svelte-1vgp6n7"), N(i, r()), N(d, p), N(h, _);
    },
    [
      () => a() === void 0 ? "…" : it(a()),
      () => a() === void 0 ? "" : Mn(s())
    ]
  ), y(e, o);
};
var uv = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), dv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function fv(e, t) {
  wt(t, !0);
  let r = ie(t, "counts", 3, null), a = ie(t, "files", 3, null), s = ie(t, "filesAt", 3, null), o = ie(t, "stale", 3, !1), l = ie(t, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = dv(), u = f(c);
  let d;
  var v = g(f(u), 2), h = f(v);
  Fa(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var p = g(h, 2);
  Fa(p, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = g(u, 2), w = g(f(_), 2), m = f(w);
  let x;
  var k = f(m);
  Fa(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var M = g(k, 2);
  Fa(M, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var A = g(m, 2), T = f(A), P = g(w, 2);
  let K;
  var H = f(P);
  {
    var C = (G) => {
      var V = $t("This can take half a minute.");
      y(G, V);
    }, j = (G) => {
      var V = $t("Rules changed since this count. Recounting can take half a minute.");
      y(G, V);
    }, z = (G) => {
      var V = $t();
      D(() => N(V, `Saved rules only, counted at ${s() ?? ""}.`)), y(G, V);
    }, F = (G) => {
      var V = $t("Not counted yet.");
      y(G, V);
    };
    J(H, (G) => {
      n(i) ? G(C) : o() ? G(j, 1) : a() ? G(z, 2) : G(F, -1);
    });
  }
  D(() => {
    d = ze(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = ze(m, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(i) }), A.disabled = n(i), N(T, n(i) ? "Counting…" : "Recount"), K = ze(P, 1, "svelte-1vgp6n7", null, K, { stale: o() });
  }), Z("click", A, function(...G) {
    t.onfiles?.apply(this, G);
  }), y(e, c), yt();
}
Pt(["click"]);
let il = "";
var vv = /* @__PURE__ */ R('<span class="badge"> </span>'), hv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), pv = /* @__PURE__ */ R('<button class="link">Clear</button>'), gv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), mv = /* @__PURE__ */ R('<span class="n"> </span>'), bv = /* @__PURE__ */ R('<button role="checkbox" data-item=""><span class="box" aria-hidden="true"></span> <span class="name"> </span> <!></button>'), _v = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), wv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), yv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function xv(e, t) {
  wt(t, !0);
  let r = ie(t, "dimensions", 19, () => []), a = ie(t, "filters", 19, () => ({})), s = ie(t, "onfilter", 3, () => {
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
  }, i = (T) => {
    const [P, K] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return P !== void 0 && K !== void 0 && P !== K;
  };
  let c = /* @__PURE__ */ X(St(il)), u = /* @__PURE__ */ X("");
  const d = (T) => a()[T] ?? [], v = /* @__PURE__ */ I(() => r().find((T) => T.name === n(c)) ?? r().find((T) => d(T.name).length > 0) ?? r().find((T) => T.options.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((T) => n(h).every((P) => T.label.toLowerCase().includes(P))));
  function _(T) {
    b(c, il = T, !0), b(u, "");
  }
  function w(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), b(u, ""));
  }
  function m(T) {
    const P = d(n(v).name);
    s()(n(v).name, P.includes(T) ? P.filter((K) => K !== T) : [...P, T]);
  }
  var x = yv(), k = f(x);
  ct(k, 23, r, (T) => T.name, (T, P, K, H) => {
    const C = /* @__PURE__ */ I(() => d(n(P).name).length);
    var j = hv();
    let z;
    var F = f(j), G = f(F), V = g(F, 2);
    {
      var ke = (te) => {
        var ce = vv(), ne = f(ce);
        D(() => N(ne, n(C))), y(te, ce);
      };
      J(V, (te) => {
        n(C) && te(ke);
      });
    }
    D(
      (te) => {
        z = ze(j, 1, "item kind svelte-19tg5h7", null, z, te), ue(j, "aria-selected", n(P) === n(v)), ue(j, "data-current", n(P) === n(v)), N(G, n(P).title);
      },
      [
        () => ({
          here: n(P) === n(v),
          starts: i(n(K))
        })
      ]
    ), Z("click", j, () => _(n(P).name)), y(T, j);
  });
  var M = g(k, 2);
  {
    var A = (T) => {
      var P = wv(), K = f(P), H = f(K), C = f(H), j = g(H, 2);
      {
        var z = (te) => {
          var ce = pv();
          Z("click", ce, () => s()(n(v).name, [])), y(te, ce);
        }, F = /* @__PURE__ */ I(() => d(n(v).name).length);
        J(j, (te) => {
          n(F) && te(z);
        });
      }
      var G = g(K, 2);
      {
        var V = (te) => {
          var ce = gv();
          D(() => ue(ce, "aria-label", `Search ${n(v).title ?? ""}`)), Z("keydown", ce, w), wi(ce, () => n(u), (ne) => b(u, ne)), y(te, ce);
        };
        J(G, (te) => {
          n(v).options.length > o && te(V);
        });
      }
      var ke = g(G, 2);
      ct(
        ke,
        21,
        () => n(p),
        (te) => te.value,
        (te, ce) => {
          const ne = /* @__PURE__ */ I(() => d(n(v).name).includes(n(ce).value));
          var xe = bv();
          let me;
          var le = g(f(xe), 2), Se = f(le), W = g(le, 2);
          {
            var de = (Pe) => {
              var ae = mv(), Ee = f(ae);
              D((je) => N(Ee, je), [() => it(n(ce).count)]), y(Pe, ae);
            };
            J(W, (Pe) => {
              n(ce).count !== null && Pe(de);
            });
          }
          D(() => {
            me = ze(xe, 1, "item", null, me, { on: n(ne) }), ue(xe, "aria-checked", n(ne)), ue(xe, "title", n(ce).label), N(Se, n(ce).label);
          }), Z("click", xe, () => m(n(ce).value)), y(te, xe);
        },
        (te) => {
          var ce = _v(), ne = f(ce);
          D((xe) => N(ne, xe), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), y(te, ce);
        }
      ), D(() => {
        ue(P, "aria-label", n(v).title), N(C, n(v).title);
      }), y(T, P);
    };
    J(M, (T) => {
      n(v) && T(A);
    });
  }
  y(e, x), yt();
}
Pt(["click", "keydown"]);
var kv = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ba(e, t) {
  wt(t, !0);
  let r = ie(t, "left", 3, 0), a = /* @__PURE__ */ X(null);
  kn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = kv();
  let o;
  var l = f(s);
  cs(l, () => t.children), xn(s, (i) => b(a, i), () => n(a)), en(s, (i) => nn?.(i)), D(() => {
    ue(s, "aria-label", t.label), o = Rt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    Mi?.apply(this, i);
  }), Tr(1, s, () => es, () => ({ duration: 180 })), Tr(2, s, () => es, () => ({ duration: 110 })), y(e, s), yt();
}
Pt(["keydown"]);
const Bi = "photos.stack", xo = [
  { value: "deck", label: "Deck" },
  { value: "solitaire", label: "Solitaire" },
  { value: "framed", label: "Framed" }
], Es = { on: !0, look: xo[0].value, level: null };
function Sv(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Es };
  }
  return t === null || typeof t != "object" ? { ...Es } : {
    on: t.on !== !1,
    look: xo.some((r) => r.value === t.look) ? t.look : Es.look,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Ev() {
  return Sv(localStorage.getItem(Bi));
}
function cl({ on: e, look: t, level: r }) {
  const a = { on: e, look: t, level: r };
  return localStorage.setItem(Bi, JSON.stringify(a)), a;
}
function Mv(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ul(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Tv = /* @__PURE__ */ R('<button role="radio" data-item=""><span aria-hidden="true"><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i><i class="svelte-qfl0n1"></i></span> </button>'), Av = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Rv = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div></section>'), Pv = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Cv = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Look</h2> <div class="looks svelte-qfl0n1" role="radiogroup" aria-label="Look" data-row=""></div></section> <!> <!>', 1), Lv = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Nv = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Ov(e, t) {
  wt(t, !0);
  let r = ie(t, "offered", 3, null), a = ie(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ie(t, "none", 3, !1), o = ie(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ X(null);
  function u(M) {
    const A = { ...t.stacking, ...M };
    a().photos > 0 ? b(c, A, !0) : o()(A);
  }
  function d(M) {
    M !== n(i) && u({ level: M === r().default ? null : M });
  }
  var v = Nv(), h = f(v), p = g(f(h), 2);
  let _;
  var w = g(h, 2);
  {
    var m = (M) => {
      var A = Cv(), T = Ve(A), P = g(f(T), 2);
      ct(P, 21, () => xo, (z) => z.value, (z, F) => {
        var G = Tv();
        let V;
        var ke = f(G), te = g(ke);
        D(() => {
          V = ze(G, 1, "look svelte-qfl0n1", null, V, { on: t.stacking.look === n(F).value }), ue(G, "aria-checked", t.stacking.look === n(F).value), ze(ke, 1, `mini ${n(F).value ?? ""}`, "svelte-qfl0n1"), N(te, ` ${n(F).label ?? ""}`);
        }), Z("click", G, () => o()({ ...t.stacking, look: n(F).value })), y(z, G);
      });
      var K = g(T, 2);
      {
        var H = (z) => {
          var F = Rv(), G = g(f(F), 2);
          ct(G, 21, () => n(l), (V) => V.value, (V, ke) => {
            var te = Av();
            let ce;
            var ne = f(te);
            D(() => {
              ce = ze(te, 1, "segment", null, ce, { on: n(ke).value === n(i) }), ue(te, "aria-checked", n(ke).value === n(i)), N(ne, n(ke).label);
            }), Z("click", te, () => d(n(ke).value)), y(V, te);
          }), y(z, F);
        };
        J(K, (z) => {
          n(l).length && z(H);
        });
      }
      var C = g(K, 2);
      {
        var j = (z) => {
          var F = Pv();
          y(z, F);
        };
        J(C, (z) => {
          s() && z(j);
        });
      }
      y(M, A);
    };
    J(w, (M) => {
      t.stacking.on && M(m);
    });
  }
  var x = g(w, 2);
  {
    var k = (M) => {
      var A = Lv(), T = f(A), P = f(T), K = g(T, 2), H = f(K), C = g(H, 2);
      D(
        (j) => N(P, `This clears your selection of ${j ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => it(a().photos)]
      ), Z("click", H, () => b(c, null)), Z("click", C, () => {
        const j = n(c);
        b(c, null), o()(j);
      }), y(M, A);
    };
    J(x, (M) => {
      n(c) && M(k);
    });
  }
  D(() => {
    ue(h, "aria-checked", t.stacking.on), _ = ze(p, 1, "switch", null, _, { on: t.stacking.on });
  }), Z("click", h, () => u({ on: !t.stacking.on })), y(e, v), yt();
}
Pt(["click"]);
const Yt = 4, Xn = 220, qi = 340 / Xn, rs = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 },
  solitaire: { steps: [14, 8, 5, 3], lean: 0 },
  framed: { steps: [14, 9, 6], lean: 0 }
}, Iv = 3;
function ds(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (rs[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function or(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
function zv(e, t, r, a, s, o, l = Xn) {
  let i = t;
  for (; i < e.length; ) {
    let c = i, u = 0, d = 0, v = 1 / 0;
    for (; c < e.length && (u += or(e[c]), d += or(e[c]) * ds(o, e[c]), c++, v = (r - Yt * (c - i - 1) + d) / u, !(v <= l)); )
      ;
    if (v > l && !a) break;
    s(i, c, Math.round(v > l * qi ? l : v)), i = c;
  }
  return i;
}
const ko = 28, eo = 34, Dv = 24, jv = 160 / Xn, Hi = 300 / Xn, Fv = (e, t) => Math.min(t * jv, e * 0.3), Bv = 4, dl = 64, fs = 8;
function wn(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + fs && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
function ma(e, t, r, a, s, o) {
  let l = 0, i = 0;
  for (let u = t; u < r; u++)
    l += or(e[u]), i += or(e[u]) * ds(o, e[u]);
  const c = Yt * (r - t - 1) + (ko - Yt) * (a - 1);
  return (s - c + i) / l;
}
function qv(e, t) {
  return e > t * Hi ? 2 + 2 * (1 - t / e) : 0.1 + 3 * (e / t - 1) ** 2;
}
function fl(e, t, r, a) {
  const s = [{ cost: 0, from: 0, height: 0 }];
  for (let l = 1; l <= e; l++) {
    s[l] = { cost: 1 / 0, from: l - 1, height: 0 };
    for (let i = l - 1; i >= 0; i--) {
      const c = a(i, l);
      if (c < t && i < l - 1) break;
      const u = s[i].cost + qv(c, r);
      u < s[l].cost && (s[l] = { cost: u, from: i, height: c });
    }
  }
  const o = [];
  for (let l = e; l > 0; l = s[l].from) o.unshift({ from: s[l].from, to: l, height: s[l].height });
  return o;
}
function Hv(e, t, r, a, s, o, l, i = Xn) {
  const c = a ? e.length : e.length - fs, u = (h, p, _) => {
    const w = _ > i * Hi;
    s(h, p, Math.round(w ? i : _), w);
  }, d = Fv(r, i);
  let v = t;
  for (; v < c; ) {
    const h = [];
    let p = v, _ = !0;
    for (; p < c && p - v < dl; ) {
      const M = wn(e, p, l), A = p > 0 && wn(e, p - 1, l) === M;
      let T = p + 1;
      for (; T < c && wn(e, T, l) === M; ) T++;
      if (A || ma(e, p, T, 1, r, o) < d) break;
      if (T === c && !a) {
        _ = !1;
        break;
      }
      h.push({ from: p, to: T }), p = T;
    }
    if (h.length) {
      if (!_ || p === c && !a) return v;
      const M = fl(h.length, d, i, (A, T) => ma(e, h[A].from, h[T - 1].to, T - A, r, o));
      p - v >= dl && p < c && M.length > 2 && (M.length -= 2);
      for (const A of M) u(h[A.from].from, h[A.to - 1].to, A.height);
      v = h[M[M.length - 1].to - 1].to;
      continue;
    }
    if (!_) return v;
    const w = wn(e, v, l);
    let m = v + 1;
    for (; m < c && wn(e, m, l) === w; ) m++;
    let x = 0;
    for (let M = v; M < m; M++) x += or(e[M]) * i;
    for (; x > r * Bv; ) {
      let M = v + 1;
      for (; M < m && ma(e, v, M, 1, r, o) > i; ) M++;
      for (u(v, M, ma(e, v, M, 1, r, o)); v < M; v++) x -= or(e[v]) * i;
    }
    if (m === c && !a) return v;
    const k = v;
    for (const M of fl(m - k, d, i, (A, T) => ma(e, k + A, k + T, 1, r, o)))
      u(k + M.from, k + M.to, M.height);
    v = m;
  }
  return v;
}
const as = 28, Yi = 14;
function Yv(e, t, r, a, s, o, l, i) {
  const c = a ? e.length : e.length - fs;
  let u = t;
  for (; u < c; ) {
    let d = u, v = 0, h = r + Yt, p = 1 / 0;
    for (; d < c; ) {
      const w = or(e[d]);
      if (v += w, h += w * ds(o, e[d]) - Yt, (d === 0 || wn(e, d, l) !== wn(e, d - 1, l)) && (h -= as + Yt + (d > u ? Yi : 0)), d++, p = h / v, p <= i) break;
    }
    if (p > i && !a) break;
    const _ = p > i * qi;
    s(u, d, Math.round(_ ? i : p), _), u = d;
  }
  return u;
}
function Ki(e, t, r, a, s, o, l = null, i = !1, c = Xn) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + Yt : 0;
  const v = (h, p, _, w = !1) => {
    const m = [];
    for (let k = h; l && k < p; k++) {
      const M = wn(t, k, l), A = k > 0 ? wn(t, k - 1, l) : void 0;
      M !== A && m.push({ at: k, day: M, month: A === void 0 || M?.slice(0, 7) !== A?.slice(0, 7) });
    }
    const x = m.length && !i ? eo + (h > 0 ? Dv : 0) : 0;
    e.push({ top: d + x, height: _, from: h, to: p, lead: x, loose: w, days: m, beside: i }), d += x + _ + Yt;
  };
  return l ? (i ? Yv : Hv)(t, r, a, s, v, o, l, c) : zv(t, r, a, s, v, o, c);
}
function ia(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += as + Yt + (l > e.from ? Yi : 0) : l > e.from && (o += ko - Yt));
    const i = ds(a, t[l]), c = Math.round(or(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Yt;
  }
  return s;
}
function Kv(e, t, r, a) {
  if (!e.days.length) return [];
  const s = ia(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - Yt - as;
    return { ...o, beside: !0, leads: l === 0, x: i, w: as, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - ko / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - eo, height: eo };
  });
}
function Uv(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function to(e, t) {
  return rs[e] ? Uv(t, rs[e].steps.length) : [];
}
function Ui(e, t, r, a) {
  const { steps: s, lean: o } = rs[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Iv * (u + 1) / t) };
  });
}
function Ms(e, t, r, a, s) {
  const o = Bn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of ia(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function Bn(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const no = [95, 125, 165, Xn, 290, 380], Wi = "photos.zoom";
function Wv(e, t) {
  return no[no.indexOf(e) + t] ?? null;
}
function Gv() {
  const e = Number(localStorage.getItem(Wi));
  return no.includes(e) ? e : Xn;
}
function Xv(e) {
  return localStorage.setItem(Wi, String(e)), e;
}
var Vv = /* @__PURE__ */ R('<button class="menu svelte-140jkjf"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-140jkjf"><path></path></svg></button>'), Jv = /* @__PURE__ */ R('<div class="zoom svelte-140jkjf" role="group" aria-label="Photo size"></div>');
function vl(e, t) {
  wt(t, !0);
  const r = [
    {
      by: -1,
      label: "Zoom out",
      title: "Smaller photos, more on screen",
      path: "M3.5 8h9"
    },
    {
      by: 1,
      label: "Zoom in",
      title: "Larger photos, fewer on screen",
      path: "M3.5 8h9M8 3.5v9"
    }
  ];
  var a = Jv();
  ct(a, 21, () => r, ({ by: s, label: o, title: l, path: i }) => s, (s, o) => {
    let l = () => n(o).by, i = () => n(o).label, c = () => n(o).title, u = () => n(o).path;
    const d = /* @__PURE__ */ I(() => Wv(t.size, l()));
    var v = Vv(), h = f(v), p = f(h);
    D(() => {
      ue(v, "title", c()), ue(v, "aria-label", i()), v.disabled = n(d) === null, ue(p, "d", u());
    }), Z("click", v, () => t.onzoom(n(d))), y(s, v);
  }), y(e, a), yt();
}
Pt(["click"]);
var Zv = /* @__PURE__ */ R('<span class="badge"> </span>'), Qv = /* @__PURE__ */ R("Filters<!>", 1), $v = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), eh = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), th = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), nh = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), rh = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), ah = /* @__PURE__ */ R("<div><!> <!></div>"), sh = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), oh = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), lh = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), ih = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), ch = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), uh = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button></div>'), dh = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), fh = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), vh = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), hh = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ph = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), gh = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function mh(e, t) {
  wt(t, !0);
  const r = (Q, we = vn, Oe) => {
    let Re = /* @__PURE__ */ so(() => mc(Oe?.(), !1));
    var Ie = $v();
    let qe;
    var We = f(Ie);
    {
      var Ze = (He) => {
        var De = $t();
        D(() => N(De, n(Se))), y(He, De);
      }, Je = (He) => {
        var De = Qv(), ot = g(Ve(De));
        {
          var dt = (At) => {
            var zt = Zv(), Jt = f(zt);
            D(() => N(Jt, n(W))), y(At, zt);
          };
          J(ot, (At) => {
            n(W) && At(dt);
          });
        }
        y(He, De);
      }, tt = (He) => {
        var De = $t();
        D(() => N(De, i().on ? "Stacks" : "Stacks off")), y(He, De);
      };
      J(We, (He) => {
        we() === "sort" ? He(Ze) : we() === "filters" ? He(Je, 1) : He(tt, -1);
      });
    }
    D(() => {
      qe = ze(Ie, 1, "menu svelte-zne36e", null, qe, { open: n(G) === we(), on: n(Re) }), ue(Ie, "aria-expanded", n(G) === we());
    }), Z("click", Ie, (He) => fe(we(), He)), y(Q, Ie);
  };
  let a = ie(t, "facets", 3, null), s = ie(t, "filters", 19, () => ({})), o = ie(t, "sort", 3, "newest"), l = ie(t, "dates", 3, null), i = ie(t, "stacking", 19, () => ({ on: !1, look: "deck", level: null })), c = ie(t, "total", 3, null), u = ie(t, "tiles", 3, null), d = ie(t, "stacked", 3, null), v = ie(t, "loading", 3, !1), h = ie(t, "day", 3, null), p = ie(t, "selecting", 3, !1), _ = ie(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = ie(t, "onfilter", 3, () => {
  }), m = ie(t, "onsort", 3, () => {
  }), x = ie(t, "ondates", 3, () => {
  }), k = ie(t, "onstack", 3, () => {
  }), M = ie(t, "onzoom", 3, () => {
  }), A = ie(t, "onclear", 3, () => {
  }), T = ie(t, "onday", 3, () => {
  }), P = ie(t, "onleaveday", 3, () => {
  }), K = ie(t, "onselecting", 3, () => {
  }), H = ie(t, "oncopy", 3, () => {
  }), C = ie(t, "ondeselect", 3, () => {
  }), j = ie(t, "onstackthese", 3, null), z = ie(t, "fixing", 3, !1), F = ie(t, "ontriage", 3, () => {
  }), G = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "filters" | "stacks" | "more"
  ), V = /* @__PURE__ */ X(null), ke = /* @__PURE__ */ X(0), te = /* @__PURE__ */ X(null);
  const ce = /* @__PURE__ */ I(() => u() ?? c()), ne = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), xe = ({ options: Q }) => Q.length > 1 || Q.length === 1 && Q[0].count < a().total, me = /* @__PURE__ */ I(() => (a()?.dimensions ?? []).filter((Q) => xe(Q) || s()[Q.name]?.length)), le = /* @__PURE__ */ I(() => a()?.sorts ?? []), Se = /* @__PURE__ */ I(() => n(le).find((Q) => Q.value === o())?.label ?? o()), W = /* @__PURE__ */ I(() => Object.values(s()).reduce((Q, we) => Q + we.length, 0)), de = /* @__PURE__ */ I(() => n(me).flatMap((Q) => (s()[Q.name] ?? []).map((we) => ({
    dimension: Q.name,
    value: we,
    title: Q.title,
    label: Q.options.find((Oe) => Oe.value === we)?.label ?? String(we)
  }))));
  function Pe(Q) {
    w()(Q.dimension, s()[Q.dimension].filter((we) => we !== Q.value));
  }
  let ae = /* @__PURE__ */ X(!1);
  const Ee = /* @__PURE__ */ I(() => n(G) === "filters" ? n(ae) : n(de).length > 0), je = { sort: 216, filters: 540, stacks: 304, more: 176 }, _e = /* @__PURE__ */ I(() => Math.min(je[n(G)] ?? 0, n(ke))), oe = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(te)?.offsetLeft ?? 0) - 13, n(ke) - n(_e))));
  function fe(Q, we) {
    b(te, we.currentTarget, !0), b(ae, n(de).length > 0), b(G, n(G) === Q ? "" : Q, !0);
  }
  function U() {
    b(G, ""), n(te)?.focus({ preventScroll: !0 });
  }
  function be(Q) {
    Q.key === "Escape" && n(G) && U();
  }
  function Le(Q) {
    n(G) && !Q.target.closest(".popover, [aria-haspopup]") && b(G, "");
  }
  function Ue(Q) {
    n(G) && !Q.target.closest(".popover, [aria-haspopup]") && b(G, "");
  }
  Mt(() => {
    h()?.day, b(G, "");
  }), kn(() => {
    const Q = new ResizeObserver(([we]) => {
      const Oe = Math.round(we.borderBoxSize?.[0]?.blockSize ?? we.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Oe + "px");
    });
    return Q.observe(n(V)), () => {
      Q.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Be = gh();
  Nt("keydown", on, be), Nt("pointerdown", on, Le), Nt("focusin", on, Ue);
  var Ce = Ve(Be), Ae = f(Ce), Ge = f(Ae);
  let Qe;
  var et = f(Ge), ht = f(et), $e = f(ht), bt = g(ht, 2), _t = f(bt), Tt = g(bt, 2);
  {
    var xt = (Q) => {
      var we = eh(), Oe = g(Ve(we), 2), Re = f(Oe), Ie = g(Oe, 2), qe = f(Ie);
      D(
        (We) => {
          N(Re, We), N(qe, n(ne) === 1 ? "stack" : "stacks");
        },
        [() => it(n(ne))]
      ), y(Q, we);
    };
    J(Tt, (Q) => {
      n(ne) && Q(xt);
    });
  }
  en(Ge, (Q) => nn?.(Q));
  var nt = g(Ae, 2), st = f(nt);
  let rt;
  var ft = f(st);
  {
    var L = (Q) => {
      var we = th(), Oe = Ve(we), Re = f(Oe), Ie = g(Oe, 2), qe = f(Ie), We = g(qe, 2), Ze = f(We), Je = g(We, 2), tt = g(Ie, 2), He = f(tt);
      r(He, () => "stacks", () => !i().on);
      var De = g(He, 2);
      vl(De, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return M();
        }
      });
      var ot = g(De, 2);
      $s(ot, {}), D(
        (dt, At, zt) => {
          ue(qe, "title", dt), qe.disabled = !h().previous, N(Ze, At), ue(Je, "title", zt), Je.disabled = !h().next;
        },
        [
          () => h().previous ? kr(h().previous) : "No earlier photos",
          () => kr(h().day),
          () => h().next ? kr(h().next) : "No later photos"
        ]
      ), Z("click", Re, () => P()()), Z("click", qe, () => T()(h().previous)), Z("click", Je, () => T()(h().next)), y(Q, we);
    }, Y = (Q) => {
      var we = sh(), Oe = Ve(we), Re = f(Oe);
      r(Re, () => "sort");
      var Ie = g(Re, 2);
      r(Ie, () => "filters", () => n(W) > 0);
      var qe = g(Ie, 2);
      r(qe, () => "stacks", () => !i().on);
      var We = g(qe, 2);
      let Ze;
      var Je = g(We, 2);
      {
        var tt = (zt) => {
          var Jt = ah();
          let Ut;
          var Ft = f(Jt);
          ct(Ft, 17, () => n(de), (re) => re.dimension + " " + re.value, (re, Te) => {
            var Fe = nh(), at = f(Fe), Ot = f(at);
            D(() => {
              ue(Fe, "title", `${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), ue(Fe, "aria-label", `Remove ${n(Te).title ?? ""}: ${n(Te).label ?? ""}`), N(Ot, n(Te).label);
            }), Z("click", Fe, () => Pe(n(Te))), y(re, Fe);
          });
          var Ct = g(Ft, 2);
          {
            var Dt = (re) => {
              var Te = rh();
              Z("click", Te, () => A()()), y(re, Te);
            };
            J(Ct, (re) => {
              n(de).length > 1 && re(Dt);
            });
          }
          D(() => Ut = ze(Jt, 1, "chips svelte-zne36e", null, Ut, { waiting: !n(Ee) })), y(zt, Jt);
        };
        J(Je, (zt) => {
          (n(de).length || n(Ee)) && zt(tt);
        });
      }
      var He = g(Oe, 2), De = f(He);
      vl(De, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return M();
        }
      });
      var ot = g(De, 2);
      $s(ot, {});
      var dt = g(ot, 2);
      let At;
      D(() => {
        Ze = ze(We, 1, "menu svelte-zne36e", null, Ze, { on: p() }), ue(We, "aria-checked", p()), At = ze(dt, 1, "menu round svelte-zne36e", null, At, { open: n(G) === "more" }), ue(dt, "aria-expanded", n(G) === "more");
      }), Z("click", We, () => K()(!p())), Z("click", dt, (zt) => fe("more", zt)), y(Q, we);
    };
    J(ft, (Q) => {
      h() ? Q(L) : Q(Y, -1);
    });
  }
  en(st, (Q) => nn?.(Q));
  var ve = g(st, 2);
  {
    var Ne = (Q) => {
      Ba(Q, {
        label: "Sort",
        get left() {
          return n(oe);
        },
        get width() {
          return n(_e);
        },
        children: (we, Oe) => {
          var Re = ch(), Ie = Ve(Re);
          ct(Ie, 23, () => n(le), (Ze) => Ze.value, (Ze, Je, tt) => {
            var He = oh();
            let De;
            var ot = f(He), dt = f(ot);
            D(() => {
              De = ze(He, 1, "item svelte-zne36e", null, De, {
                pair: n(tt) > 0 && n(tt) % 2 === 0,
                on: n(Je).value === o()
              }), ue(He, "aria-checked", n(Je).value === o()), ue(He, "data-current", n(Je).value === o()), N(dt, n(Je).label);
            }), Z("click", He, () => {
              m()(n(Je).value), U();
            }), y(Ze, He);
          });
          var qe = g(Ie, 2);
          {
            var We = (Ze) => {
              var Je = ih(), tt = g(f(Je), 2);
              ct(tt, 21, () => ki, (He) => He.value, (He, De) => {
                var ot = lh();
                let dt;
                var At = f(ot);
                D(() => {
                  dt = ze(ot, 1, "segment", null, dt, { on: n(De).value === l() }), ue(ot, "aria-checked", n(De).value === l()), N(At, n(De).label);
                }), Z("click", ot, () => x()(n(De).value)), y(He, ot);
              }), y(Ze, Je);
            };
            J(qe, (Ze) => {
              l() !== null && Ze(We);
            });
          }
          y(we, Re);
        },
        $$slots: { default: !0 }
      });
    }, B = (Q) => {
      Ba(Q, {
        label: "Filters",
        get left() {
          return n(oe);
        },
        get width() {
          return n(_e);
        },
        children: (we, Oe) => {
          xv(we, {
            get dimensions() {
              return n(me);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, se = (Q) => {
      Ba(Q, {
        label: "Stacks",
        get left() {
          return n(oe);
        },
        get width() {
          return n(_e);
        },
        children: (we, Oe) => {
          {
            let Re = /* @__PURE__ */ I(() => a()?.stacking), Ie = /* @__PURE__ */ I(() => !v() && c() !== null && c() === u());
            Ov(we, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Re);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Ie);
              },
              get onstack() {
                return k();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, he = (Q) => {
      Ba(Q, {
        label: "More",
        get left() {
          return n(oe);
        },
        get width() {
          return n(_e);
        },
        children: (we, Oe) => {
          var Re = uh(), Ie = f(Re), qe = g(Ie, 2);
          Z("click", Ie, () => location.assign("/add")), Z("click", qe, () => F()()), y(we, Re);
        },
        $$slots: { default: !0 }
      });
    };
    J(ve, (Q) => {
      n(G) === "sort" ? Q(Ne) : n(G) === "filters" ? Q(B, 1) : n(G) === "stacks" ? Q(se, 2) : n(G) === "more" && Q(he, 3);
    });
  }
  xn(Ce, (Q) => b(V, Q), () => n(V));
  var ge = g(Ce, 2);
  {
    var Ke = (Q) => {
      var we = ph(), Oe = f(we);
      {
        var Re = (qe) => {
          var We = vh(), Ze = Ve(We), Je = f(Ze), tt = f(Je), He = g(Je, 2), De = f(He), ot = g(He, 2);
          {
            var dt = (Ft) => {
              var Ct = dh(), Dt = g(Ve(Ct), 2), re = f(Dt), Te = g(Dt, 2), Fe = f(Te);
              D(
                (at) => {
                  N(re, at), N(Fe, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => it(_().stacks)]
              ), y(Ft, Ct);
            };
            J(ot, (Ft) => {
              _().stacks && Ft(dt);
            });
          }
          var At = g(Ze, 2);
          {
            var zt = (Ft) => {
              var Ct = fh();
              D(() => Ct.disabled = z()), Z("click", Ct, () => j()()), y(Ft, Ct);
            };
            J(At, (Ft) => {
              j() && Ft(zt);
            });
          }
          var Jt = g(At, 2), Ut = g(Jt, 2);
          D(
            (Ft) => {
              N(tt, Ft), N(De, _().photos === 1 ? "photo" : "photos");
            },
            [() => it(_().photos)]
          ), Z("click", Jt, () => H()()), Z("click", Ut, () => C()()), y(qe, We);
        }, Ie = (qe) => {
          var We = hh(), Ze = g(Ve(We), 2);
          Z("click", Ze, () => K()(!1)), y(qe, We);
        };
        J(Oe, (qe) => {
          _().photos ? qe(Re) : qe(Ie, -1);
        });
      }
      en(we, (qe) => nn?.(qe)), Tr(1, we, () => ts, () => ({ duration: 180 })), Tr(2, we, () => ts, () => ({ duration: 120 })), y(Q, we);
    };
    J(ge, (Q) => {
      p() && !h() && Q(Ke);
    });
  }
  D(
    (Q) => {
      Qe = ze(Ge, 1, "glass lifts tally svelte-zne36e", null, Qe, { paired: i().on, loading: v() }), ue(Ge, "aria-busy", v()), N($e, Q), N(_t, n(ce) === 1 ? "photo" : "photos"), rt = ze(st, 1, "glass lifts bar svelte-zne36e", null, rt, { chipped: n(Ee) });
    },
    [() => n(ce) === null ? "…" : it(n(ce))]
  ), Ar(nt, "clientWidth", (Q) => b(ke, Q)), y(e, Be), yt();
}
Pt(["click"]);
const bh = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], hl = "That photo is no longer in the library.", pl = "The file for that photo is not where it should be.", _h = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": hl,
  "/api/reveal 404": hl,
  "/api/reveal 403": pl,
  "/api/reveal 409": pl
};
function wh(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = bh.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: _h[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function yh(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function xh(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: l = yh } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = kh(e), h = e.clientWidth / r.width / v, p = e.clientHeight / r.height / v, _ = t.left + t.width * u, w = t.top + t.height * d, m = r.left + r.width * u, x = r.top + r.height * d, k = (_ - m) * h, M = (w - x) * p, A = t.width / r.width, T = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + M * M)) : o,
    easing: l,
    css: (P, K) => {
      var H = K * k, C = K * M, j = P + K * A, z = P + K * T;
      return `transform: ${c} translate(${H}px, ${C}px) scale(${j}, ${z});`;
    }
  };
}
function kh(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, r = 1; t !== null; )
    r *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return r;
}
function Sh(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Eh(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Mh(e) {
  return { action: "remove", photos: [e.s] };
}
function Th(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Ah(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Rh = 25;
function gl(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = or(o) * r;
    s + Yt + l > t && (a.push([]), s = -Yt), a.at(-1).push(l), s += Yt + l;
  }
  return a;
}
function ml(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(or)));
  const o = (d) => {
    const v = gl(e, t, d).length;
    return v * d + Yt * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Rh && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = gl(e, t, a), i = (d) => d.reduce((v, h) => v + h, 0) + Yt * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - Yt * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((p) => {
      const _ = {
        x: Math.round(h),
        y: Math.round(u + v * (a + Yt)),
        w: Math.round(p),
        h: Math.round(a)
      };
      return h += p + Yt, _;
    });
  });
}
function bl(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Ph(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Ts = (e) => {
  var t = Ch();
  y(e, t);
};
var Ch = /* @__PURE__ */ Tn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Lh = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Nh = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Oh = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), Ih = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), zh = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Dh = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), jh = /* @__PURE__ */ R("<div><!> <!></div>"), Fh = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Bh = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), qh = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Hh = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Yh = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), Kh = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Uh(e, t) {
  wt(t, !0);
  const r = (re, Te = vn) => {
    var Fe = Lh(), at = Ve(Fe), Ot = g(at, 2);
    let an;
    D(
      (An) => {
        ue(at, "src", `/t/${Te().s ?? ""}.webp`), ue(Ot, "src", `/d/${Te().s ?? ""}.webp`), ue(Ot, "decoding", n(ne) >= 0 ? "sync" : "async"), an = ze(Ot, 1, "svelte-5g1i2z", null, an, An);
      },
      [() => ({ loaded: n(G).has(Te().id) })]
    ), Nt("load", Ot, () => b(G, new Set(n(G)).add(Te().id), !0)), y(re, Fe);
  };
  let a = ie(t, "frames", 19, () => []), s = ie(t, "cover", 3, null), o = ie(t, "origin", 3, null), l = ie(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ie(t, "caption", 3, async () => null), c = ie(t, "onsameday", 3, null), u = ie(t, "name", 3, null), d = ie(t, "onfix", 3, () => {
  }), v = ie(t, "fixing", 3, !1), h = ie(t, "still", 3, !1), p = ie(t, "back", 3, !1), _ = ie(t, "forward", 3, !1), w = ie(t, "onstep", 3, () => {
  }), m = ie(t, "onreveal", 3, () => {
  }), x = ie(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ X(St(document.documentElement.clientWidth)), M = /* @__PURE__ */ X(St(document.documentElement.clientHeight));
  const A = 84, T = 44, P = /* @__PURE__ */ I(() => n(k) < 640), K = /* @__PURE__ */ I(() => n(P) ? 64 : 28), H = /* @__PURE__ */ I(() => n(P) ? 12 : 72), C = /* @__PURE__ */ I(() => a().length > 1), j = /* @__PURE__ */ I(() => n(C) ? `${a().length} photos in this stack` : "One photo"), z = /* @__PURE__ */ I(() => a().findIndex((re) => re.id === s()));
  let F = /* @__PURE__ */ X(null), G = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set()));
  const V = /* @__PURE__ */ I(() => Math.max(0, n(k) - n(H) * 2)), ke = /* @__PURE__ */ I(() => Math.max(0, n(M) - n(K) - A)), te = /* @__PURE__ */ I(() => ml(a(), n(V), n(ke)));
  let ce = /* @__PURE__ */ X(null);
  const ne = /* @__PURE__ */ I(() => Ph(a(), n(ce))), xe = /* @__PURE__ */ I(() => n(te).map((re, Te) => Te === n(ne) ? ml([a()[Te]], n(V), n(ke))[0] : re)), me = /* @__PURE__ */ I(() => n(ne) >= 0 ? `${n(ne) + 1} of ${a().length}` : `${a().length} photos`), le = /* @__PURE__ */ I(() => a()[n(ne) >= 0 ? n(ne) : Math.max(0, n(z))]);
  function Se(re, Te, Fe) {
    const at = re.id === s() || Fe === n(ne) ? o() : l().get(re.id);
    return at ? bl(
      {
        x: at.left - n(H),
        y: at.top - n(de) - n(K),
        w: at.width,
        h: at.height
      },
      Te
    ) : null;
  }
  let W = window.scrollY, de = /* @__PURE__ */ X(0);
  Mt(() => {
    o(), W = window.scrollY;
  });
  let Pe = /* @__PURE__ */ X(null);
  const ae = /* @__PURE__ */ I(() => n(le)?.id);
  Mt(() => {
    const re = n(ae);
    let Te = !0;
    const Fe = setTimeout(
      async () => {
        const at = await i()(re);
        Te && b(Pe, at, !0);
      },
      90
    );
    return () => {
      Te = !1, clearTimeout(Fe);
    };
  });
  const Ee = 220, je = 110, _e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let oe = /* @__PURE__ */ X(null), fe = null, U = 0;
  const be = (re) => n(F)?.querySelectorAll(".frame")[re];
  function Le() {
    fe?.cancel(), fe = null, b(oe, null);
  }
  async function Ue(re, Te) {
    const Fe = n(F).querySelector(".frames").getBoundingClientRect(), at = be(re).getBoundingClientRect();
    if (Le(), b(ce, Te, !0), _e() || (b(oe, a()[re].id, !0), await Mr(), !n(
      F
      // closed meanwhile
    ))) return;
    const Ot = {
      x: at.left - Fe.left,
      y: at.top - Fe.top,
      w: at.width,
      h: at.height
    }, an = be(re)?.animate({ transform: [bl(Ot, n(xe)[re]) ?? "none", "none"] }, {
      duration: Ee,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!an) return Le();
    fe = an, an.onfinish = () => fe === an && Le();
  }
  let Be = !1;
  function Ce(re, Te) {
    n(_t) || (Be = Te, Ue(re, { id: a()[re].id, at: re }), n(F).focus({ preventScroll: !0 }));
  }
  async function Ae() {
    const re = n(ne);
    await Ue(re, null), Be && n(F) && be(re)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Ge(re) {
    const Te = n(ne) + re;
    Te < 0 || Te >= a().length || (Le(), b(ce, { id: a()[Te].id, at: Te }, !0));
  }
  Mt(() => {
    n(ne), a().length < 2 && b(ce, null), Mr().then(() => {
      document.activeElement === document.body && n(F)?.focus({ preventScroll: !0 });
    });
  });
  const Qe = 1600;
  let et = /* @__PURE__ */ X(!1), ht = 0;
  function $e() {
    b(et, !1), clearTimeout(ht), ht = setTimeout(() => b(et, !0), Qe);
  }
  const bt = 220;
  let _t = /* @__PURE__ */ X(!1), Tt = 0;
  function xt() {
    n(_t) || (Le(), b(de, window.scrollY - W), b(_t, !0), Tt = setTimeout(x(), bt));
  }
  function nt(re, Te = !1) {
    if (n(_t)) return;
    if (n(ne) < 0) {
      w()(re, Te);
      return;
    }
    const Fe = performance.now();
    Te && Fe - U < je || (U = Fe, Ge(re));
  }
  function st(re) {
    const Te = [...n(F).querySelectorAll("button:not(:disabled)")].filter((Ot) => Ot.checkVisibility({ visibilityProperty: !0 })), Fe = Te.indexOf(document.activeElement), at = Fe >= 0 || document.activeElement === n(F);
    (re.shiftKey ? Fe > 0 : at && Fe < Te.length - 1) || (re.preventDefault(), Te.at(re.shiftKey ? -1 : 0)?.focus());
  }
  function rt(re) {
    if (!(re.altKey || re.ctrlKey || re.metaKey)) {
      if (re.key === "Tab") {
        st(re);
        return;
      }
      if (re.key === "Escape") {
        n(ne) >= 0 && !n(_t) ? Ae() : xt();
        return;
      }
      if ((re.key === "Enter" || re.key === " ") && re.target === n(F)) {
        if (re.preventDefault(), re.repeat || !n(C)) return;
        n(ne) >= 0 ? Ae() : Ce(Math.max(0, n(z)), !1);
        return;
      }
      re.key !== "ArrowLeft" && re.key !== "ArrowRight" || (re.preventDefault(), nt(re.key === "ArrowLeft" ? -1 : 1, re.repeat));
    }
  }
  function ft(re) {
    re.button !== 0 || !n(F).contains(re.target) || re.target.closest(".frame, .lane, .actions") || xt();
  }
  kn(() => (n(F)?.focus(), $e(), () => {
    fe?.cancel(), clearTimeout(ht), clearTimeout(Tt);
  }));
  var L = Kh();
  Nt("keydown", on, rt), Nt("pointerdown", on, ft), Nt("pointermove", on, $e);
  let Y;
  Rt(L, "", {}, { "--leave": "220ms" });
  var ve = f(L);
  let Ne, B;
  ct(ve, 31, a, (re) => re.id, (re, Te, Fe) => {
    var at = jh();
    let Ot, an;
    var An = f(at);
    {
      var br = (O) => {
        var q = Nh(), $ = f(q);
        r($, () => n(Te)), D(() => ue(q, "aria-label", n(Fe) === n(ne) ? "Back to the whole stack" : `Enlarge photo ${n(Fe) + 1} of ${a().length}${n(Fe) === n(z) ? ", the cover" : ""}`)), Z("click", q, (pe) => n(Fe) === n(ne) ? Ae() : Ce(n(Fe), pe.detail === 0)), y(O, q);
      }, Vn = (O) => {
        var q = Oh(), $ = f(q);
        r($, () => n(Te)), y(O, q);
      };
      J(An, (O) => {
        n(C) ? O(br) : O(Vn, -1);
      });
    }
    var Rr = g(An, 2);
    {
      var E = (O) => {
        var q = Dh();
        let $;
        var pe = f(q);
        {
          var Me = (pt) => {
            var kt = Ih(), Zt = f(kt);
            Ts(Zt), y(pt, kt);
          }, Ye = (pt) => {
            var kt = zh(), Zt = f(kt);
            Ts(Zt), Z("click", kt, () => d()("cover", n(Te))), y(pt, kt);
          };
          J(pe, (pt) => {
            n(Fe) === n(z) ? pt(Me) : pt(Ye, -1);
          });
        }
        var Et = g(pe, 2);
        D(() => $ = ze(q, 1, "tools svelte-5g1i2z", null, $, {
          small: n(xe)[n(Fe)].w < 264,
          tiny: n(xe)[n(Fe)].w < 130
        })), Z("click", Et, () => d()("remove", n(Te))), y(O, q);
      };
      J(Rr, (O) => {
        n(C) && u() && O(E);
      });
    }
    D(
      (O, q) => {
        Ot = ze(at, 1, "frame svelte-5g1i2z", null, Ot, O), an = Rt(at, "", an, q);
      },
      [
        () => ({
          cover: n(Fe) === n(z),
          large: n(Fe) === n(ne),
          top: n(Te).id === n(oe),
          flies: n(Fe) === n(z) || l().has(n(Te).id) || n(_t) && n(Fe) === n(ne)
        }),
        () => ({
          left: `${n(xe)[n(Fe)].x ?? ""}px`,
          top: `${n(xe)[n(Fe)].y ?? ""}px`,
          width: `${n(xe)[n(Fe)].w ?? ""}px`,
          height: `${n(xe)[n(Fe)].h ?? ""}px`,
          "--flight": Se(n(Te), n(xe)[n(Fe)], n(Fe))
        })
      ]
    ), Xu(at, () => xh, () => ({ duration: n(ne) >= 0 || _e() ? 0 : 220 })), y(re, at);
  });
  var se = g(ve, 2);
  let he;
  var ge = f(se);
  {
    var Ke = (re) => {
      var Te = Fh(), Fe = f(Te);
      D(() => N(Fe, n(me))), y(re, Te);
    };
    J(ge, (re) => {
      n(C) && re(Ke);
    });
  }
  var Q = g(ge, 2), we = f(Q), Oe = g(Q, 2);
  {
    var Re = (re) => {
      var Te = Bh(), Fe = Ve(Te);
      let at;
      var Ot = f(Fe);
      Ts(Ot);
      var an = g(Ot, 1, !0), An = g(Fe, 2), br = f(An);
      D(() => {
        at = ze(Fe, 1, "crown svelte-5g1i2z", null, at, { on: n(ne) === n(z) }), ue(Fe, "aria-disabled", n(ne) === n(z)), N(an, n(ne) === n(z) ? "Cover" : "Make cover"), N(br, n(P) ? "Take out" : "Take out of stack");
      }), Z("click", Fe, () => n(ne) !== n(z) && d()("cover", n(le))), Z("click", An, () => d()("remove", n(le))), y(re, Te);
    }, Ie = (re) => {
      var Te = qh(), Fe = g(f(Te)), at = f(Fe);
      D(
        (Ot) => {
          Te.disabled = !n(Pe)?.day, N(at, Ot);
        },
        [() => n(Pe)?.day ? it(n(Pe).count) : ""]
      ), Z("click", Te, () => c()(s())), y(re, Te);
    };
    J(Oe, (re) => {
      n(ne) >= 0 && u() ? re(Re) : c() && re(Ie, 1);
    });
  }
  var qe = g(Oe, 2);
  {
    var We = (re) => {
      var Te = Hh();
      D(() => ue(Te, "title", n(C) && n(ne) < 0 ? "Show the cover in its folder" : null)), Z("click", Te, () => m()(n(le))), y(re, Te);
    };
    J(qe, (re) => {
      n(P) && n(ne) >= 0 || re(We);
    });
  }
  var Ze = g(qe, 2);
  {
    var Je = (re) => {
      var Te = Yh(), Fe = f(Te);
      D(() => N(Fe, n(C) ? "Reset stack" : "Put back in stack")), Z("click", Te, () => d()("reset")), y(re, Te);
    }, tt = /* @__PURE__ */ I(() => n(ne) < 0 && u() && (n(C) || Ah(u())));
    J(Ze, (re) => {
      n(tt) && re(Je);
    });
  }
  en(se, (re) => nn?.(re));
  var He = g(se, 2);
  let De, ot;
  var dt = f(He);
  en(dt, (re) => nn?.(re));
  var At = g(He, 2);
  let zt, Jt;
  var Ut = f(At);
  en(Ut, (re) => nn?.(re));
  var Ft = g(At, 2);
  let Ct;
  var Dt = f(Ft);
  en(Dt, (re) => nn?.(re)), xn(L, (re) => b(F, re), () => n(F)), D(
    (re) => {
      Y = ze(L, 1, "glass pane svelte-5g1i2z", null, Y, {
        resting: n(et),
        leaving: n(_t),
        still: h(),
        fixing: v()
      }), ue(L, "aria-label", n(j)), Ne = ze(ve, 1, "frames svelte-5g1i2z", null, Ne, { one: n(ne) >= 0, moving: n(oe) !== null }), B = Rt(ve, "", B, { inset: `${n(K) ?? ""}px ${n(H) ?? ""}px 84px` }), he = ze(se, 1, "glass actions svelte-5g1i2z", null, he, { narrow: n(P) }), N(we, re), De = ze(He, 1, "lane svelte-5g1i2z", null, De, { narrow: n(P) }), ot = Rt(He, "", ot, {
        width: "44px",
        left: `${(n(P) ? n(H) : (n(H) - T) / 2) ?? ""}px`
      }), ue(dt, "title", `${n(ne) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(dt, "aria-label", n(ne) >= 0 ? "Previous in this stack" : "Previous"), dt.disabled = n(ne) >= 0 ? n(ne) === 0 : !p(), zt = ze(At, 1, "lane svelte-5g1i2z", null, zt, { narrow: n(P) }), Jt = Rt(At, "", Jt, {
        width: "44px",
        right: `${(n(P) ? n(H) : (n(H) - T) / 2) ?? ""}px`
      }), ue(Ut, "title", `${n(ne) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Ut, "aria-label", n(ne) >= 0 ? "Next in this stack" : "Next"), Ut.disabled = n(ne) >= 0 ? n(ne) === a().length - 1 : !_(), Ct = Rt(Ft, "", Ct, {
        width: "44px",
        right: `${(n(P) ? n(H) : (n(H) - T) / 2) ?? ""}px`
      }), ue(Dt, "title", n(ne) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Pe)?.day ? kr(n(Pe).day, n(P) ? "short" : "long") : ""
    ]
  ), Z("click", dt, () => nt(-1)), Z("click", Ut, () => nt(1)), Z("click", Dt, xt), Ar(L, "clientWidth", (re) => b(k, re)), Ar(L, "clientHeight", (re) => b(M, re)), y(e, L), yt();
}
Pt(["click"]);
var Wh = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), Gh = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), Xh = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Vh = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Jh(e, t) {
  wt(t, !0);
  let r = /* @__PURE__ */ X(null), a = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    b(a, !0), b(s, null);
    try {
      b(r, await jt.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(a, !1);
    }
  }
  var l = Vh(), i = f(l), c = f(i), u = g(i, 2);
  {
    var d = (h) => {
      var p = Wh(), _ = f(p);
      D(() => N(_, n(s))), y(h, p);
    }, v = (h) => {
      var p = Wn(), _ = Ve(p);
      {
        var w = (x) => {
          var k = Gh(), M = f(k);
          D(
            (A) => N(M, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), y(x, k);
        }, m = (x) => {
          var k = Xh(), M = f(k), A = f(M), T = g(M, 2), P = f(T);
          D(
            (K) => {
              N(A, K), N(P, n(r).command);
            },
            [() => it(n(r).worklist)]
          ), y(x, k);
        };
        J(_, (x) => {
          n(r).worklist === 0 ? x(w) : x(m, -1);
        });
      }
      y(h, p);
    };
    J(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  D(() => {
    i.disabled = n(a), N(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), y(e, l), yt();
}
Pt(["click"]);
var Zh = /* @__PURE__ */ R("<button> </button>"), Qh = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), $h = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), ep = /* @__PURE__ */ Tn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), tp = /* @__PURE__ */ Tn('<path d="m4 4 8 8M12 4l-8 8"></path>'), np = /* @__PURE__ */ Tn('<circle cx="8" cy="8"></circle>'), rp = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), ap = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), sp = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), op = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function lp(e, t) {
  wt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const c = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find((W) => W.state === "failed"));
  Mt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const W = await jt.rebuildStatus();
      b(a, W, !0), b(o, null), W.state === "done" && W.started_at !== n(i) && (b(i, W.started_at, !0), t.oncomplete?.());
    } catch (W) {
      b(o, String(W), !0);
    }
  }
  kn(() => {
    v();
  }), Mt(() => {
    if (!n(c)) return;
    const W = setInterval(v, 700);
    return () => clearInterval(W);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(a, await jt.rebuild(), !0);
    } catch (W) {
      b(o, String(W), !0);
    }
  }
  var p = op(), _ = Ve(p), w = f(_), m = f(w), x = g(w, 2);
  {
    var k = (W) => {
      var de = Zh();
      let Pe;
      var ae = f(de);
      D(() => {
        Pe = ze(de, 1, "link svelte-1xjbga", null, Pe, { bad: n(a).state === "failed" }), N(ae, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", de, () => b(s, !0)), y(W, de);
    };
    J(x, (W) => {
      n(a) && n(a).state !== "idle" && W(k);
    });
  }
  var M = g(_, 2), A = f(M), T = f(A), P = f(T), K = g(T, 2);
  {
    var H = (W) => {
      var de = Qh(), Pe = f(de);
      D(() => N(Pe, n(o))), y(W, de);
    };
    J(K, (W) => {
      n(o) && W(H);
    });
  }
  var C = g(K, 2), j = f(C);
  {
    var z = (W) => {
      var de = $t();
      D(() => N(de, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(W, de);
    }, F = (W) => {
      var de = $t("The grid now matches your rules.");
      y(W, de);
    }, G = (W) => {
      var de = $t("This can take a few minutes. You can close this and it carries on.");
      y(W, de);
    };
    J(j, (W) => {
      n(a)?.state === "failed" ? W(z) : n(a)?.state === "done" ? W(F, 1) : n(c) && W(G, 2);
    });
  }
  var V = g(C, 2);
  {
    var ke = (W) => {
      var de = $h(), Pe = f(de);
      D(() => N(Pe, n(a).error)), y(W, de);
    };
    J(V, (W) => {
      n(a)?.state === "failed" && W(ke);
    });
  }
  var te = g(V, 2);
  ct(te, 21, () => n(a)?.steps ?? [], Hn, (W, de) => {
    var Pe = ap(), ae = f(Pe), Ee = f(ae), je = f(Ee);
    {
      var _e = (Qe) => {
        var et = ep();
        y(Qe, et);
      }, oe = (Qe) => {
        var et = tp();
        y(Qe, et);
      }, fe = (Qe) => {
        var et = np();
        D(() => ue(et, "r", n(de).state === "running" ? 4 : 2)), y(Qe, et);
      };
      J(je, (Qe) => {
        n(de).state === "done" ? Qe(_e) : n(de).state === "failed" ? Qe(oe, 1) : Qe(fe, -1);
      });
    }
    var U = g(ae, 2), be = f(U), Le = g(be), Ue = f(Le), Be = g(U, 2), Ce = f(Be), Ae = g(Be, 2);
    {
      var Ge = (Qe) => {
        var et = rp(), ht = g(f(et), 2), $e = f(ht);
        D(
          (bt) => {
            et.open = n(de).state === "failed", N($e, bt);
          },
          [() => n(de).log.join(`
`)]
        ), y(Qe, et);
      };
      J(Ae, (Qe) => {
        n(de).log.length && Qe(Ge);
      });
    }
    D(() => {
      ze(Pe, 1, ho(n(de).state), "svelte-1xjbga"), N(be, r[n(de).name] ?? n(de).name), N(Ue, `, ${n(de).state ?? ""}`), N(Ce, n(de).seconds === null ? "" : n(de).seconds + " s");
    }), y(W, Pe);
  });
  var ce = g(te, 2);
  {
    var ne = (W) => {
      var de = sp(), Pe = g(f(de), 6), ae = f(Pe);
      D(() => N(ae, `python -m photolib.restore_state ${n(u) ?? ""}`)), y(W, de);
    };
    J(ce, (W) => {
      n(u) && W(ne);
    });
  }
  var xe = g(ce, 2), me = f(xe), le = f(me), Se = g(me, 2);
  Ul(Se), xn(M, (W) => b(l, W), () => n(l)), D(() => {
    w.disabled = n(c), N(m, n(c) ? "Applying…" : "Apply to grid"), N(P, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(le, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", w, h), Nt("close", M, () => b(s, !1)), Z("click", M, (W) => W.target === n(l) && b(s, !1)), Z("click", Se, () => b(s, !1)), y(e, p), yt();
}
Pt(["click"]);
var ip = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), _l = /* @__PURE__ */ R("<option> </option>"), cp = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), up = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function dp(e, t) {
  wt(t, !0);
  let r = ie(t, "candidate", 3, null), a = ie(t, "saving", 3, !1), s = ie(t, "counts", 3, null), o = ie(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ I(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), p = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : n(p) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, T = Mn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const P = `${it(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${T})`;
    return A > 0 ? `Excludes ${P} more.` : `Brings back ${P}.`;
  });
  function w(A, T) {
    const P = { ...r(), [A]: T };
    if (A === "column") {
      const K = i[T] ?? ["="];
      K.includes(P.op) || (P.op = K[0]), P.value = d.has(T) ? 0 : "";
    }
    A === "op" && T === "is null" && (P.value = null), A === "value" && d.has(P.column) && (P.value = Number(T) || 0), t.onedit(P);
  }
  var m = Wn(), x = Ve(m);
  {
    var k = (A) => {
      var T = ip(), P = f(T), K = f(P), H = g(P, 2);
      D((C) => N(K, `Showing ${C ?? ""}.`), [() => ns(r()).toLowerCase()]), Z("click", H, function(...C) {
        t.onclear?.apply(this, C);
      }), y(A, T);
    }, M = (A) => {
      var T = up(), P = f(T), K = f(P), H = f(K);
      H.value = H.__value = "exclude";
      var C = g(H);
      C.value = C.__value = "include";
      var j;
      ja(K);
      var z = g(K, 2);
      ct(z, 21, () => l, Hn, (oe, fe) => {
        var U = _l(), be = f(U), Le = {};
        D(() => {
          N(be, c[n(fe)]), Le !== (Le = n(fe)) && (U.value = (U.__value = n(fe)) ?? "");
        }), y(oe, U);
      });
      var F;
      ja(z);
      var G = g(z, 2);
      ct(G, 21, () => n(v), Hn, (oe, fe) => {
        var U = _l(), be = f(U), Le = {};
        D(() => {
          N(be, u[n(fe)]), Le !== (Le = n(fe)) && (U.value = (U.__value = n(fe)) ?? "");
        }), y(oe, U);
      });
      var V;
      ja(G);
      var ke = g(G, 2);
      {
        var te = (oe) => {
          var fe = cp();
          D(() => Vr(fe, r().value ?? "")), Z("input", fe, (U) => w("value", U.currentTarget.value)), y(oe, fe);
        };
        J(ke, (oe) => {
          n(h) && oe(te);
        });
      }
      var ce = g(ke, 2), ne = f(ce);
      ne.value = ne.__value = "end";
      var xe = g(ne);
      xe.value = xe.__value = "0";
      var me;
      ja(ce);
      var le = g(P, 2), Se = f(le), W = f(Se), de = f(W), Pe = g(W, 2), ae = f(Pe), Ee = g(Se, 2), je = f(Ee), _e = g(Ee, 2);
      D(
        (oe, fe, U) => {
          j !== (j = r().decision ?? "exclude") && (K.value = (K.__value = r().decision ?? "exclude") ?? "", ya(K, r().decision ?? "exclude")), F !== (F = r().column) && (z.value = (z.__value = r().column) ?? "", ya(z, r().column)), V !== (V = r().op) && (G.value = (G.__value = r().op) ?? "", ya(G, r().op)), me !== (me = oe) && (ce.value = (ce.__value = oe) ?? "", ya(ce, oe)), N(de, n(_)), ue(Pe, "title", fe), N(ae, U), Ee.disabled = a(), N(je, a() ? "Saving…" : n(p) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => iv(r()),
          () => ns(r())
        ]
      ), Z("change", K, (oe) => w("decision", oe.currentTarget.value)), Z("change", z, (oe) => w("column", oe.currentTarget.value)), Z("change", G, (oe) => w("op", oe.currentTarget.value)), Z("change", ce, (oe) => w("at", oe.currentTarget.value)), Z("click", Ee, function(...oe) {
        t.onconfirm?.apply(this, oe);
      }), Z("click", _e, function(...oe) {
        t.onclear?.apply(this, oe);
      }), y(A, T);
    };
    J(x, (A) => {
      r() && t.screen.rule === !1 ? A(k) : r() && A(M, 1);
    });
  }
  y(e, m), yt();
}
Pt(["click", "change", "input"]);
var fp = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), vp = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), hp = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), pp = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function gp(e, t) {
  wt(t, !0);
  let r = ie(t, "rules", 19, () => []), a = ie(t, "unmatched", 3, null), s = ie(t, "busy", 3, !1);
  var o = pp(), l = f(o), i = g(f(l));
  {
    var c = (w) => {
      var m = fp(), x = f(m);
      D(() => N(x, r().length)), y(w, m);
    };
    J(i, (w) => {
      r().length && w(c);
    });
  }
  var u = g(l, 2), d = f(u), v = g(u, 2), h = f(v);
  ct(h, 19, r, (w) => w.id, (w, m, x) => {
    var k = vp(), M = f(k), A = f(M), T = g(M, 2), P = f(T), K = g(T, 2);
    let H;
    var C = f(K), j = g(K, 2), z = f(j), F = g(j, 2), G = f(F), V = g(G, 2), ke = g(V, 2);
    D(
      (te, ce, ne) => {
        N(A, n(x) + 1), ue(T, "title", n(m).predicate), N(P, te), H = ze(K, 1, "dec svelte-aof9c2", null, H, { exclude: n(m).decision === "exclude" }), N(C, n(m).decision === "exclude" ? "Exclude" : "Keep"), N(z, `${ce ?? ""} files · ${ne ?? ""}`), G.disabled = s() || n(x) === 0, ue(G, "aria-label", `Move rule ${n(x) + 1} up`), V.disabled = s() || n(x) === r().length - 1, ue(V, "aria-label", `Move rule ${n(x) + 1} down`), ke.disabled = s(), ue(ke, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => ns(n(m).term),
        () => it(n(m).paths),
        () => Mn(n(m).bytes)
      ]
    ), Z("click", G, () => t.onmove(n(m), n(x) - 1)), Z("click", V, () => t.onmove(n(m), n(x) + 1)), Z("click", ke, () => t.ondelete(n(m))), y(w, k);
  });
  var p = g(h, 2);
  {
    var _ = (w) => {
      var m = hp(), x = g(f(m), 6), k = f(x);
      D((M, A) => N(k, `${M ?? ""} files · ${A ?? ""}`), [
        () => it(a().paths),
        () => Mn(a().bytes)
      ]), y(w, m);
    };
    J(p, (w) => {
      a() && w(_);
    });
  }
  D(() => N(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(e, o), yt();
}
Pt(["click"]);
function ss(e) {
  return e.k ?? e.s;
}
function Gr(e) {
  const t = e.m ?? [e];
  return {
    key: ss(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function mp(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || bp(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function bp(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function wl(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function As(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function _p(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function wp(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Gi(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Gi(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function yp(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return wp(e) + `
` + r;
}
function xp() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, p = !1, _ = Xn) {
      (!(u === a && d === s && h === o && p === l && _ === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = p, i = _), e = c, !(a <= 0) && (r = Ki(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = Bn(t, c, c);
      return u ? wn(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Xi(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = Bn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => kp({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function Xi(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function kp({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Xi(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, m(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, m(e[d].top + l));
  else return null;
  const h = ia(e[d], t, r, a)[s - e[d].from], p = i ?? h.x + h.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: p };
  const _ = (x) => Math.max(x.x - p, p - x.x - x.w, 0);
  return { at: ia(e[v], t, r, a).reduce(
    (x, k) => _(k) < _(x) ? k : x
  ).index, goal: p };
  function m(x) {
    return Bn(e, x, x)[0];
  }
}
function Sp(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: m }, x) => {
    if (!w) return;
    const k = w.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: w, top: m, end: Math.max(m, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((w) => w.year === a) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((w) => {
    const m = { year: w.year, y: p, tall: u + (w === v ? 12 * c : 0), slots: Array(12).fill(null) }, x = w === v ? c : Math.max(0, u - c) / 12;
    for (const k of w.held) {
      const M = Number(k.day.slice(5, 7)) - 1, A = l ? 11 - M : M;
      m.slots[A] = { ...k, y: p + c + A * x, tall: x };
    }
    return p += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function Rs({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Ep = /* @__PURE__ */ R("<b> </b>"), Mp = /* @__PURE__ */ R("<div><span> </span> <!></div>"), Tp = /* @__PURE__ */ R('<div role="presentation" aria-hidden="true"></div>');
function Ap(e, t) {
  wt(t, !0);
  let r = ie(t, "months", 19, () => []), a = ie(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ X(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ X(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ X(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ X(!1), u = /* @__PURE__ */ X(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ X(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ I(() => Sp(r(), n(v), n(l), n(d))), p = /* @__PURE__ */ I(() => n(h).rungs), _ = /* @__PURE__ */ I(() => n(i) === null || !n(p).length ? null : Rs(n(h), n(i))), w = /* @__PURE__ */ I(() => {
    const z = Array.from({ length: 12 }, (F, G) => dd(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? z.reverse() : z;
  });
  Mt(() => {
    const z = n(o)?.slice(0, 4);
    if (n(c) || !z) return;
    const F = setTimeout(() => b(d, z, !0), s);
    return () => clearTimeout(F);
  });
  let m = null;
  Mt(() => {
    a() || !r().length || (m = null, Gt(k));
  });
  function x({ day: z, top: F }) {
    window.scrollTo(0, F), m = { day: z, y: window.scrollY }, k();
  }
  function k() {
    m?.y !== window.scrollY && (m = null);
    const z = m ? m.day : t.dayAt(window.scrollY);
    z !== void 0 && z?.slice(0, 7) !== n(o)?.slice(0, 7) && b(o, z, !0), n(o) && b(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Mt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), kn(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const M = (z) => Math.max(0, Math.min(n(l), z.clientY - z.currentTarget.getBoundingClientRect().top));
  function A(z) {
    z.button !== 0 || !n(p).length || (z.preventDefault(), z.currentTarget.setPointerCapture(z.pointerId), b(c, !0), b(i, M(z), !0), x(Rs(n(h), n(i))));
  }
  function T(z) {
    const F = n(i);
    b(i, M(z), !0), n(c) && n(i) !== F && x(Rs(n(h), n(i)));
  }
  function P(z) {
    b(c, !1), b(i, null), z.pointerType !== "mouse" && b(u, !1);
  }
  function K() {
    n(c) || (b(u, !1), b(i, null));
  }
  var H = Tp();
  let C, j;
  ct(H, 21, () => r().length > 1 ? n(p) : [], (z) => z.year, (z, F) => {
    const G = /* @__PURE__ */ I(() => n(o)?.startsWith(n(F).year));
    var V = Mp();
    let ke, te;
    var ce = f(V);
    let ne;
    var xe = f(ce), me = g(ce, 2);
    ct(me, 17, () => n(F).slots, Hn, (le, Se, W) => {
      var de = Ep();
      let Pe;
      Rt(de, "", {}, { "--slot": W + 1 });
      var ae = f(de);
      D(
        (Ee) => {
          Pe = ze(de, 1, "svelte-13u5rpl", null, Pe, Ee), N(ae, n(Se) ? n(w)[W] : "");
        },
        [
          () => ({
            none: !n(Se),
            here: n(G) && n(Se)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(Se) && n(Se).day === n(_)?.day
          })
        ]
      ), y(le, de);
    }), D(
      (le, Se) => {
        ke = ze(V, 1, "rung svelte-13u5rpl", null, ke, { open: n(h).named && n(F).year === n(d) }), te = Rt(V, "", te, { "--y": `${n(F).y ?? ""}px` }), ne = ze(ce, 1, "svelte-13u5rpl", null, ne, le), N(xe, Se);
      },
      [
        () => ({
          here: n(G),
          aim: n(_)?.day.startsWith(n(F).year)
        }),
        () => n(F).year.slice(2)
      ]
    ), y(z, V);
  }), D(() => {
    C = ze(H, 1, "edge svelte-13u5rpl", null, C, { using: n(u) }), ue(H, "hidden", a()), j = Rt(H, "", j, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), Nt("pointerenter", H, () => b(u, !0)), Z("pointerdown", H, A), Z("pointermove", H, T), Z("pointerup", H, P), Nt("pointercancel", H, P), Nt("pointerleave", H, K), Ar(H, "clientHeight", (z) => b(l, z)), y(e, H), yt();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const Qr = 256, yl = Qr * Qr / 2, Xr = 256, Rp = 128, Pp = 64, xl = 2, Cp = 2, Lp = 5e3, Np = 8, Op = 16, Ip = 4, zp = 5, kl = 1, Ps = 13, Dp = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, jp = 3, Fp = 12, Bp = `#version 300 es
layout(location=0) in vec4 box;
layout(location=1) in vec4 look; // u scale, v scale, layer, radius
layout(location=2) in vec3 flat_;
layout(location=3) in vec2 card; // how deep in its stack, -1 if in none; how much is drawn
uniform vec2 size;
uniform float spread; // above 0, shadows are being drawn and not photographs
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(card.y, look.w * 2.0) : card.y;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && card.x < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * look.xy + 0.5, look.z);
  deep = card.x;
  extent = box.zw * 0.5;
  radius = look.w;
  colour = flat_;
}`, qp = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
uniform float frame;
out vec4 ink;
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : texture(sheet, at).rgb;
  if (deep >= 0.0) {
    if (frame > 0.0) c = mix(c, vec3(0.965, 0.957, 0.937), clamp(0.5 + edge + frame, 0.0, 1.0));
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover);
}`;
function Hp(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Yp(e, t, r, a, s) {
  const o = s ? r - t * (1 + kl) : t * kl;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function Kp(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, Bp], [e.FRAGMENT_SHADER, qp]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function Up(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? Kp(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let p = 0, _ = !1, w = !1;
  a.useProgram(o);
  const m = (_e) => a.getUniformLocation(o, _e), x = m("size"), k = m("spread");
  a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
  for (const _e of [0, 1, 2, 3])
    a.enableVertexAttribArray(_e), a.vertexAttribDivisor(_e, 1);
  a.enable(a.BLEND);
  const M = [];
  let A = 0, T = !1, P = 0, K = 0;
  function H() {
    for (; !w && !_ && !T && A < xl && A + M.length < xl + Cp; ) {
      const _e = t.next(Pp);
      if (!_e.length) break;
      for (const oe of _e) d.add(oe);
      j(_e);
    }
    w || A || M.length || (v.size && !_ && !K && P < Np && (K = setTimeout(C, Lp * 2 ** Math.min(P++, 4))), t.idle());
  }
  function C() {
    clearTimeout(K), K = 0, T = !1;
    for (const _e of v) d.delete(_e);
    v.clear(), H();
  }
  async function j(_e) {
    A++;
    try {
      const oe = await fetch("/g?s=" + _e.join("."));
      if (!oe.ok) throw new Error(String(oe.status));
      const fe = new Uint8Array(await oe.arrayBuffer()), U = _e.filter((be, Le) => fe[Le] === 1);
      U.length && (M.push({ hashes: U, data: fe.subarray(_e.length) }), P = 0), _e.forEach((be, Le) => fe[Le] === 1 || v.add(be));
    } catch {
      for (const oe of _e) v.add(oe);
      T = !0;
    }
    A--, !w && (M.length && G(), H());
  }
  const z = [];
  let F = 0;
  function G() {
    !F && !w && (F = requestAnimationFrame(V));
  }
  function V() {
    if (F = 0, w) return;
    for (; z.length && a.getSyncParameter(z[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(z.shift());
    const _e = performance.now() + 2;
    let oe = !1;
    for (; M.length && !_ && z.length < Ip && performance.now() < _e; ) {
      const fe = M[0], U = p % Xr;
      if (U === 0 && !ke()) break;
      const be = Math.min(Op, fe.hashes.length, Xr - U);
      a.bindTexture(i, h[Math.floor(p / Xr)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        U,
        Qr,
        Qr,
        be,
        l,
        fe.data.subarray(0, be * yl)
      );
      for (const Le of fe.hashes.splice(0, be))
        u.set(Le, p++), le.has(Le) && (Se = !0);
      fe.data = fe.data.subarray(be * yl), fe.hashes.length || M.shift(), z.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), oe = !0;
    }
    _ && (M.length = 0), oe && t.arrived(), M.length && G(), H();
  }
  function ke() {
    if (h.length >= Rp)
      return _ = !0, !1;
    const _e = a.createTexture();
    return a.bindTexture(i, _e), a.texStorage3D(i, 1, l, Qr, Qr, Xr), a.getError() !== a.NO_ERROR ? (a.deleteTexture(_e), _ = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(_e), !0);
  }
  let te = 0, ce = 0, ne = 0, xe = 0, me = !0;
  const le = /* @__PURE__ */ new Set();
  let Se = !1, W = "", de = null;
  function Pe(_e) {
    const oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (oe === W && de === (_e === "framed") && !me) return !1;
    W = oe, de = _e === "framed";
    const { rim: fe, ink: U, drops: be, shine: Le, dim: Ue } = Dp[W];
    return a.uniform1f(m("px"), xe), a.uniform4fv(m("rim"), fe), a.uniform3fv(m("shadow"), U), a.uniform3fv(m("drops"), be), a.uniform1f(m("shine"), Le), a.uniform1f(m("dim"), Ue), a.uniform1f(m("frame"), de ? jp * xe : 0), !0;
  }
  function ae({ rows: _e, items: oe, width: fe, look: U, top: be, upward: Le, vh: Ue, whole: Be, between: Ce }) {
    if (w || fe <= 0) return;
    const Ae = window.devicePixelRatio || 1, Ge = Math.min(Ue * zp, Math.ceil(Be), Math.floor(c / Ae));
    if (r.hidden = Ge <= 0, r.hidden) return;
    (Ge !== ce || fe !== ne || Ae !== xe) && (ce = Ge, ne = fe, xe = Ae, r.width = Math.round(fe * Ae), r.height = Math.round(Ge * Ae), r.style.width = fe + "px", r.style.height = Ge + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), me = !0), Pe(U) && (me = !0);
    const Qe = Yp(be, Ue, ce, Be, Le), et = be - te < Ue * (Le ? 2 : 0.25) && te > 0 || te + ce - be - Ue < Ue * (Le ? 0.25 : 2) && te + ce < Be;
    if (!me && (!et || Qe === te)) return;
    me = !1, te = Qe, r.style.transform = "translateY(" + te + "px)";
    const ht = [];
    let $e = 0;
    le.clear(), Se = !1;
    const bt = (st, rt, ft, L, Y, ve, Ne, B, se) => {
      let he = u.get(st.s);
      he === void 0 && (le.add(st.s), he = u.get(rt.s), st = rt);
      const ge = he === void 0 ? 0 : Math.floor(he / Xr), [Ke, Q] = Hp(st, ve, Ne), we = ht[Math.max(0, se)] ??= /* @__PURE__ */ new Map();
      let Oe = we.get(ge);
      Oe || we.set(ge, Oe = []), Oe.push(
        L * Ae,
        (Y - te) * Ae,
        ve * Ae,
        Ne * Ae,
        Ke,
        Q,
        he === void 0 ? -1 : he % Xr,
        (se < 0 ? 3 : 5) * Ae,
        ft[0],
        ft[1],
        ft[2],
        se,
        Math.min(B, Ne) * Ae
      ), $e++;
    }, _t = Ce(te, te + ce);
    for (let st = _t ? _t[0] : 0; _t && st <= _t[1]; st++) {
      const rt = _e[st];
      for (const ft of ia(rt, oe, fe, U)) {
        const L = oe[ft.index], Y = rt.height - ft.dy, ve = rt.top + ft.dy, Ne = u.has(L.s) ? [0, 0, 0] : t.colour(L);
        if (!Ne) {
          le.add(L.s);
          continue;
        }
        const B = to(U, L);
        bt(L, L, Ne, ft.x, ve, ft.w, Y, Y, B.length ? 0 : -1), B.length && Ui(U, B.length, ft.w, Y).forEach(({ rest: se }, he) => {
          const ge = ft.w * (1 - se.s) / 2, Ke = -se.y - Y * (1 - se.s) / 2;
          bt(B[he], L, Ne, ft.x + ge, ve - Ke, ft.w * se.s, Y * se.s, Ke + 6, he + 1);
        });
      }
    }
    if (a.clear(a.COLOR_BUFFER_BIT), !$e) return;
    const Tt = new Float32Array($e * Ps);
    let xt = 0;
    ht.reverse();
    for (const st of ht)
      for (const rt of st?.values() ?? [])
        Tt.set(rt, xt), xt += rt.length;
    a.bufferData(a.ARRAY_BUFFER, Tt, a.STREAM_DRAW);
    let nt = 0;
    for (const st of ht)
      if (st) {
        if (ht.length > 1) {
          a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, Fp * Ae);
          let rt = 0;
          for (const ft of st.values()) rt += ft.length;
          Ee(nt, rt);
        }
        a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(k, 0);
        for (const [rt, ft] of st)
          a.bindTexture(i, h[rt] ?? null), Ee(nt, ft.length), nt += ft.length;
      }
  }
  function Ee(_e, oe) {
    let fe = _e * 4;
    [4, 4, 3, 2].forEach((U, be) => {
      a.vertexAttribPointer(be, U, a.FLOAT, !1, Ps * 4, fe), fe += U * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, oe / Ps);
  }
  function je() {
    w = !0, clearTimeout(K), cancelAnimationFrame(F), M.length = 0, u.clear(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (je(), t.lost());
  }), e.prepend(r), {
    paint: ae,
    /** Whether a photograph's picture is here to draw. */
    has: (_e) => u.has(_e),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (_e) => d.has(_e),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, T ? C() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      me = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Se && (me = !0), Se;
    },
    destroy() {
      je(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Sl = 2500, Wp = 6e4, El = 2, Gp = 200, Ml = 0.5, Xp = 2, Vp = 2, Jp = 3e3, Zp = 4, Tl = 1, Cs = 2, Al = 4, Qp = 3e7, Rl = 1.2, Ls = 110, $p = 40, eg = 2200, Fn = /* @__PURE__ */ new WeakMap();
function tg(e) {
  return Fn.get(e).photo.getBoundingClientRect();
}
function ng(e) {
  const { cards: t } = Fn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function rg(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, h = r.look ?? "plain", p = r.order ?? null, _ = r.beside ?? !1, w = r.tall ?? Xn, m = 0, x = null, k = null, M = null, A = null, T = !1, P = !1, K = 0, H = 0, C = 0, j = r.onState || (() => {
  }), z = !0, F = 0, G = !1, V = !1;
  function ke(E) {
    if (K <= 0) return;
    const O = s.length;
    if (v = Ki(s, a, v, K, E, h, p, _, w), s.length > O) {
      const q = s[s.length - 1];
      m = q.top + q.height + Yt;
      for (const $ of s.slice(O)) o.push(...Kv($, a, K, h));
    }
    ce();
  }
  function te() {
    if (k === null || T || K <= 0 || v >= k) return 0;
    const E = s.length ? v / s.length : Math.max(1, K / w), O = s.length ? m / s.length : w + Yt, q = Math.round((k - v) / E * O);
    return Math.max(0, Math.min(q, Qp - m));
  }
  function ce() {
    e.style.height = m + te() + "px", t.style.top = Math.max(0, m - 1) + "px";
  }
  function ne() {
    return window.scrollY - e.offsetTop;
  }
  function xe(E) {
    for (const pe of [c, i])
      for (let Me = pe.length - 1; Me >= 0; Me--)
        if (pe[Me].classList.contains("stacked") === E) return pe.splice(Me, 1)[0];
    const O = document.createElement("div");
    O.className = E ? "tile stacked" : "tile", O.tabIndex = -1;
    const q = document.createElement("div");
    q.className = "tile-photo";
    const $ = document.createElement("img");
    return $.decoding = "async", $.draggable = !1, $.addEventListener("load", () => O.classList.add("loaded")), $.addEventListener("error", () => O.classList.add("missing")), q.appendChild($), O.appendChild(q), Fn.set(O, { img: $, photo: q, cards: [], frames: [], kept: !1, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(O), O;
  }
  function me(E, O, q = !1) {
    const $ = Fn.get(O);
    for (const pe of [$.img, ...$.cards.map((Me) => Me.firstChild)])
      pe.complete || pe.removeAttribute("src");
    if ($.asked = !1, O.classList.remove("loaded", "missing", "error", "found"), $.photo.style.backgroundImage = "", l.delete(E), $.kept = q && !O.contains(document.activeElement), $.kept) {
      c.push(O);
      return;
    }
    O.remove(), i.push(O);
  }
  function le(E) {
    const O = Fn.get(E);
    if (!O.asked) return;
    O.cards.slice(0, O.frames.length).every(($) => $.firstChild.complete) && E.classList.add("dealt");
  }
  function Se(E, O) {
    const q = Fn.get(E);
    for (; q.cards.length < O; ) {
      const $ = document.createElement("div");
      $.className = "print", $.hidden = !0;
      const pe = document.createElement("img");
      pe.decoding = "async", pe.draggable = !1, pe.fetchPriority = "low", pe.addEventListener("load", () => {
        $.classList.add("in"), le(E);
      }), pe.addEventListener("error", () => le(E)), $.appendChild(pe), E.insertBefore($, E.firstChild), $.style.setProperty("--deep", String(q.cards.length + 1)), q.cards.push($);
    }
    q.tally || (q.tally = document.createElement("span"), q.tally.className = "tally-chip", q.tally.textContent = "0", q.photo.appendChild(q.tally));
  }
  function W(E, O, q, $, pe) {
    const Me = Fn.get(E);
    q.length && Se(E, q.length), E.classList.remove("dealt"), Me.frames = q, Me.w = $, Me.h = pe;
    for (const Ye of Me.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(O.n));
  }
  function de(E, O) {
    const q = Ui(h, E.frames.length, E.w, E.h);
    E.frames.forEach(($, pe) => {
      const Me = E.cards[pe];
      Me.dataset.id = String($.id), Me.className = O ? "print" : "print prompt", Me.style.setProperty("--rest", Pe(q[pe].rest)), Me.style.setProperty("--open", Pe(q[pe].open)), Me.hidden = !1, Me.firstChild.src = "/t/" + $.s + ".webp";
    });
  }
  const Pe = ({ y: E, s: O }) => `translateY(${E.toFixed(2)}px) scale(${O.toFixed(4)})`;
  let ae = 0;
  function Ee(E = ne()) {
    if (clearTimeout(ae), ae = 0, h === "plain" || !z) return;
    const O = window.innerHeight, q = E - O / 2, $ = Bn(s, q, q + O * 2);
    if ($)
      for (let pe = s[$[0]].from; pe < s[$[1]].to; pe++) {
        const Me = Fn.get(l.get(pe));
        if (!Me || Me.asked || (Me.asked = !0, !Me.frames.length)) continue;
        const Ye = l.get(pe).classList.contains("backed");
        de(Me, oe === 0 && !Me.kept && !Ye && $e.has(pe));
      }
  }
  let je = 0, _e = 0, oe = 0;
  function fe(E) {
    oe < Rl ? Ee(E) : (clearTimeout(ae), ae = setTimeout(() => {
      oe = 0, Ee();
    }, Ls));
  }
  function U(E, O, q, $, pe, Me) {
    let Ye = l.get(E);
    const Et = a[E];
    if (!Ye) {
      const pt = to(h, Et);
      Ye = xe(pt.length > 0), Ye.dataset.index = String(E);
      const kt = Fn.get(Ye).img;
      W(Ye, Et, pt, $, pe), kt.fetchPriority = Me ? "high" : "low", Ye.classList.remove("loaded", "missing"), kt.src = "/t/" + Et.s + ".webp";
      const Zt = d?.has(Et.s) ?? !1;
      Ye.classList.toggle("backed", Zt), Zt || u.push(E), r.fill && r.fill(Ye, Et), Ye.isConnected || e.appendChild(Ye), l.set(E, Ye);
    }
    Ye.style.width = $ + "px", Ye.style.height = pe + "px", Ye.style.transform = "translate(" + O + "px," + q + "px)";
  }
  function be(E) {
    return E.tint === void 0 && (E.tint = E.th ? r.average(E.th) : null), E.tint;
  }
  function Le(E, O) {
    O.th && (O.url === void 0 && (O.url = r.thumbHash(O.th)), O.url && (Fn.get(E).photo.style.backgroundImage = "url(" + O.url + ")"));
  }
  function Ue() {
    C = 0;
    const E = performance.now() + Zp, O = [];
    for (const $ of u) {
      const pe = l.get($);
      pe && !pe.classList.contains("loaded") && O.push($);
    }
    O.sort(($, pe) => Number($e.has(pe)) - Number($e.has($)));
    let q = 0;
    for (; q < O.length && performance.now() < E; ) {
      const $ = O[q++];
      Le(l.get($), a[$]);
    }
    u.length = 0;
    for (const $ of O.slice(q)) u.push($);
    u.length && (C = requestAnimationFrame(Ue));
  }
  const Be = /* @__PURE__ */ new Map(), Ce = [];
  let Ae = "";
  function Ge(E, O) {
    const q = o.length ? Bn(o, E - O, E + O * 2) : null, $ = q ? q.join() : "";
    if ($ !== Ae) {
      Ae = $;
      for (const [pe, Me] of Be)
        q && pe >= q[0] && pe <= q[1] || (Be.delete(pe), Me.remove(), Ce.push(Me));
      for (let pe = q?.[0] ?? 0; q && pe <= q[1]; pe++) {
        if (Be.has(pe)) continue;
        const Me = o[pe], Ye = Ce.pop() ?? r.makeHead();
        Ye.dataset.head = String(pe), Ye.style.width = Me.w + "px", Ye.style.height = Me.height + "px", Ye.style.transform = "translate(" + Me.x + "px," + Me.top + "px)", r.fillHead(Ye, Me, et(Me.at)), e.appendChild(Ye), Be.set(pe, Ye);
      }
    }
  }
  function Qe() {
    for (const E of Be.values())
      E.remove(), Ce.push(E);
    Be.clear(), o.length = 0, Ae = "";
  }
  function et(E) {
    const O = wn(a, E, p);
    let q = E + 1;
    for (; q < a.length && wn(a, q, p) === O; ) q++;
    return a.slice(E, q);
  }
  let ht = 0;
  const $e = /* @__PURE__ */ new Set();
  let bt = 0, _t = 0;
  function Tt(E, O, q) {
    cancelAnimationFrame(bt), bt = 0;
    const $ = q || !d ? 1 / 0 : performance.now() + Vp, pe = s[E[0]].from, Me = s[E[1]].to, Ye = [];
    for (const gt of l.keys()) (gt < pe || gt >= Me) && Ye.push(gt);
    const Et = [];
    for (let gt = E[0]; gt <= E[1]; gt++) Et.push(gt);
    const pt = window.innerHeight, kt = (gt) => gt.top < O + pt && gt.top + gt.height > O, Zt = (gt) => kt(gt) ? 0 : gt.top < O === G ? 1 : 2;
    Et.sort((gt, sn) => Zt(s[gt]) - Zt(s[sn]) || (G ? sn - gt : gt - sn)), $e.clear();
    for (const gt of Et) {
      if (!kt(s[gt])) break;
      for (let sn = s[gt].from; sn < s[gt].to; sn++) $e.add(sn);
    }
    let Kr = !1, da = 0;
    const La = !st(O, pt);
    for (const gt of Et) {
      const sn = s[gt];
      if (!(l.has(sn.from) && l.has(sn.to - 1))) {
        if (!(La && kt(sn)) && $ < 1 / 0 && (Kr = da++ >= Xp || performance.now() > $))
          break;
        for (let Na = sn.from; Na < sn.to && Ye.length; Na++) {
          const Oa = Ye.pop();
          me(Oa, l.get(Oa), !0);
        }
        xt(sn, kt(sn));
      }
    }
    for (const gt of c) gt.remove();
    for (i.push(...c.splice(0)); Ye.length && !(Kr ||= performance.now() > $); ) {
      const gt = Ye.pop();
      me(gt, l.get(gt));
    }
    Kr && (bt = requestAnimationFrame(() => nt())), u.length && !C && (C = requestAnimationFrame(Ue));
  }
  function xt(E, O) {
    for (const q of ia(E, a, K, h))
      U(q.index, q.x, E.top + q.dy, q.w, E.height - q.dy, O);
  }
  function nt(E = !1) {
    if (!z) return;
    const O = window.innerHeight, q = window.scrollY, $ = q - e.offsetTop, pe = performance.now();
    if (q !== je) {
      G = q > 0 && q < je;
      const kt = Math.max(1, pe - _e);
      oe += (Math.abs(q - je) / kt - oe) * (1 - Math.exp(-kt / $p)), je = F = q, _e = pe;
    } else pe - _e >= Ls && (oe = 0);
    d?.paint({
      rows: s,
      items: a,
      width: K,
      look: h,
      top: $,
      upward: G,
      vh: O,
      whole: m,
      between: (kt, Zt) => Bn(s, kt, Zt)
    }), Ge($, O);
    const Me = st($, O), Ye = Me ? Ml : G ? Cs : Tl, Et = Me ? Ml : G ? Tl : Cs, pt = Bn(s, $ - O * Ye, $ + O * (1 + Et));
    if (pt) {
      if (q !== ht && (ht = q, Ke = G ? Math.max(0, s[pt[0]].from - Gp) : s[pt[0]].from), clearTimeout(_t), !E && oe >= Rl && Me) {
        clearTimeout(ae), _t = setTimeout(nt, Ls);
        return;
      }
      Tt(pt, $, E), fe($);
    }
  }
  function st(E, O) {
    const q = d && Bn(s, E, E + O);
    if (!q) return !1;
    const $ = s[q[0]].from, pe = s[q[1]].to;
    let Me = 0;
    for (let Ye = $; Ye < pe; Ye++) d.has(a[Ye].s) || Me++;
    return Me <= (pe - $) * 0.1;
  }
  function rt(E = ne()) {
    return K <= 0 || !z ? !1 : m - (E + window.innerHeight) < Sl;
  }
  function ft() {
    return r.readAhead && z && K > 0 && !T && a.length < Wp;
  }
  function L() {
    ft() ? Ne(!0) : d ? d.load() : Y();
  }
  function Y() {
    for (let E = 0; E < El; E++) Re();
  }
  let ve = Promise.resolve();
  function Ne(E = !1) {
    return P || T || (P = !0, ve = se(E)), ve;
  }
  function B(E) {
    typeof E.stacks == "number" ? (k = E.stacks, M = typeof E.total == "number" ? E.total : null, A = E.stacked ?? null) : typeof E.total == "number" && (k = E.total);
  }
  async function se(E) {
    const O = H;
    let q = !1;
    j({ loading: !E, count: a.length, exhausted: T, total: k, tiles: M, stacked: A });
    try {
      do {
        const $ = await r.fetchPage(x);
        if (O !== H) return;
        for (const pe of $.photos) a.push(pe);
        x = $.next, T = x === null, B($), ke(T), d?.spoil(), nt(), d?.load(), j({ loading: !E, count: a.length, exhausted: T, total: k, tiles: M, stacked: A });
      } while (!T && rt());
    } catch ($) {
      q = !0, O === H && j({ error: String($) });
    } finally {
      O === H && (P = !1, j({ loading: !1, count: a.length, exhausted: T, total: k, tiles: M, stacked: A }), q || L());
    }
  }
  const he = /* @__PURE__ */ new Set();
  let ge = 0, Ke = 0;
  function Q(E) {
    for (let O = 0; O < a.length; O++) {
      Ke >= a.length && (Ke = 0);
      const q = E(a[Ke]);
      if (q) return q;
      Ke++;
    }
    return null;
  }
  const we = () => Q(({ s: E }) => he.has(E) || d?.has(E) ? null : E);
  function Oe(E) {
    const O = /* @__PURE__ */ new Set(), q = ({ s: Me }) => !O.has(Me) && !d.asked(Me), $ = (Me) => q(Me) ? Me.s : null, pe = (Me) => to(h, Me).find(q)?.s;
    for (const Me of [$, pe])
      for (let Ye; O.size < E && (Ye = Q(Me)); ) O.add(Ye);
    return [...O];
  }
  async function Re() {
    if (!r.readAhead || ge >= El) return;
    ge++;
    let E = 0;
    for (let O; z && !P && E < 3 && (O = we()) !== null; ) {
      he.add(O);
      try {
        await (await fetch("/t/" + O + ".webp", { priority: "low" })).arrayBuffer(), E = 0;
      } catch {
        E++, he.delete(O), await new Promise((q) => setTimeout(q, 1e3));
      }
    }
    ge--;
  }
  let Ie = 0;
  function qe() {
    z && (F = window.scrollY, !Ie && (Ie = requestAnimationFrame(() => {
      Ie = 0;
      const E = ne();
      nt(), De && Ut(), rt(E) && Ne();
    })));
  }
  let We = null;
  function Ze(E) {
    const O = Bn(s, ne(), ne() + window.innerHeight), q = [];
    if (O)
      for (const Ye of s.slice(O[0], O[1] + 1))
        for (let Et = Ye.from; Et < Ye.to; Et++)
          q.push({ id: a[Et].id, at: Et, offset: Ye.top - ne() });
    for (const [Ye, Et] of Array.from(l)) me(Ye, Et);
    s.length = 0, Qe(), u.length = 0, v = 0, m = 0, d?.spoil();
    const $ = q.find((Ye) => Ye.offset >= e.offsetTop) ?? q[0];
    let pe = We && We.y === window.scrollY ? We.anchor : $;
    if (E) {
      E();
      const Ye = new Map(a.flatMap((pt, kt) => (pt.m ?? [pt]).map((Zt) => [Zt.id, kt]))), Et = q.filter((pt) => Ye.has(pt.id)).map((pt) => ({ ...pt, at: Ye.get(pt.id), by: Math.abs(Ye.get(pt.id) - pt.at) }));
      pe = Et.reduce((pt, kt) => kt.by < pt.by ? kt : pt, Et[0]);
    }
    ke(T);
    const Me = pe && s.find((Ye) => Ye.to > pe.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + e.offsetTop - pe.offset), We = { anchor: pe, y: window.scrollY }) : We = null, nt(!0), r.laid?.(), rt() && Ne();
  }
  async function Je() {
    const E = ++H;
    P = !0, j({ loading: !0 });
    const O = () => {
      if (!r.readAhead) return a.length;
      const Me = Bn(s, ne(), ne() + window.innerHeight * (1 + Cs));
      return Me ? s[Me[1]].to : 0;
    }, q = [];
    let $ = null, pe = !1;
    try {
      do {
        const Me = await r.fetchPage($);
        if (E !== H) return;
        q.push(...Me.photos), $ = Me.next, B(Me);
      } while ($ !== null && q.length < O());
      P = !1, x = $, T = $ === null, Ze(() => {
        a.length = 0;
        for (const Me of q) a.push(Me);
      });
    } catch (Me) {
      pe = !0, E === H && j({ error: String(Me) });
    } finally {
      E === H && (pe && (P = !1), j({ loading: !1, count: a.length, exhausted: T, total: k, tiles: M, stacked: A }), pe || L());
    }
  }
  function tt() {
    if (!z) return;
    const E = e.clientWidth;
    E === K || E <= 0 || (K = E, Ze());
  }
  let He = !1, De = null, ot = 0, dt = null, At = !1;
  function zt(E, O) {
    const q = e.getBoundingClientRect();
    return { x: E - q.left, y: O - q.top };
  }
  function Jt(E) {
    dt || (dt = document.createElement("div"), dt.className = "marquee", e.appendChild(dt)), dt.hidden = !1, dt.style.width = E.right - E.left + "px", dt.style.height = E.bottom - E.top + "px", dt.style.transform = "translate(" + E.left + "px," + E.top + "px)";
  }
  function Ut() {
    if (!De) return;
    const { x: E, y: O } = zt(De.cx, De.cy);
    if (!De.live) {
      if (Math.abs(E - De.ax) < Al && Math.abs(O - De.ay) < Al) return;
      De.live = !0, r.sweepStart(De.index === null ? null : a[De.index], De.index);
    }
    const q = {
      left: Math.min(De.ax, E),
      right: Math.max(De.ax, E),
      top: Math.min(De.ay, O),
      bottom: Math.max(De.ay, O)
    };
    Jt(q), r.sweepMove(Ms(s, a, K, q, h).map(($) => a[$]));
  }
  function Ft(E) {
    if (At = !1, !He || E.button !== 0 || E.shiftKey) return;
    const { x: O, y: q } = zt(E.clientX, E.clientY), pe = Ms(s, a, K, { left: O, top: q, right: O, bottom: q }, h);
    De = {
      ax: O,
      ay: q,
      cx: E.clientX,
      cy: E.clientY,
      index: pe.length ? pe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ct), window.addEventListener("pointerup", Dt), window.addEventListener("pointercancel", Dt);
  }
  function Ct(E) {
    De && (De.cx = E.clientX, De.cy = E.clientY, !ot && (ot = requestAnimationFrame(() => {
      ot = 0, Ut();
    })));
  }
  function Dt(E) {
    if (!De) return;
    window.removeEventListener("pointermove", Ct), window.removeEventListener("pointerup", Dt), window.removeEventListener("pointercancel", Dt), cancelAnimationFrame(ot), ot = 0, De.cx = E.clientX, De.cy = E.clientY, Ut();
    const O = De.live;
    De = null, dt && (dt.hidden = !0), O && (At = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ft);
  function re(E) {
    const O = E.target.closest(".tile");
    if (O || !d) return O;
    const { x: q, y: $ } = zt(E.clientX, E.clientY), [pe] = Ms(s, a, K, { left: q, top: $, right: q, bottom: $ }, h);
    return pe === void 0 ? null : (nt(!0), l.get(pe) ?? null);
  }
  function Te(E) {
    if (At) {
      At = !1;
      return;
    }
    const O = E.target.closest(".day");
    if (O) {
      r.head(o[Number(O.dataset.head)], E);
      return;
    }
    const q = re(E);
    if (!q || !e.contains(q)) return;
    const $ = Number(q.dataset.index), pe = a[$];
    pe && r.activate && r.activate(pe, E, q, $);
  }
  e.addEventListener("click", Te);
  function Fe(E) {
    const O = Fn.get(E.target.closest(".tile"));
    for (const q of O?.cards ?? []) q.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Fe);
  function at(E) {
    const O = r.menu && re(E);
    if (!O) return;
    const q = Number(O.dataset.index);
    a[q] && r.menu(a[q], E, O, q);
  }
  e.addEventListener("contextmenu", at), window.addEventListener("scroll", qe, { passive: !0 });
  let Ot = 0;
  const an = new ResizeObserver(() => {
    clearTimeout(Ot), Ot = setTimeout(tt, 100);
  });
  an.observe(e);
  const An = new IntersectionObserver(
    (E) => {
      z && E.some((O) => O.isIntersecting) && Ne();
    },
    { rootMargin: "0px 0px " + Sl + "px 0px" }
  );
  An.observe(t);
  let br = 3, Vn = 0;
  function Rr() {
    !r.readAhead || br-- <= 0 || (d = Up(e, {
      next: (E) => z ? Oe(E) : [],
      colour: be,
      arrived: () => {
        d.freshen() && nt();
      },
      idle: Y,
      lost: () => {
        d = null, Ze(), L(), Vn = setTimeout(() => {
          Rr(), L();
        }, Jp);
      }
    }));
  }
  return K = e.clientWidth, Ne(), Rr(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(E = null, O = !1) {
      H++, p = E, _ = O, P = !1;
      for (const [q, $] of Array.from(l)) me(q, $);
      a.length = 0, s.length = 0, Qe(), u.length = 0, v = 0, m = 0, We = null, x = null, k = null, M = null, A = null, T = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), nt(), Ne();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(E) {
      const O = typeof E == "number" ? E : null;
      O !== k && (k = O, ce(), j({ total: k }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [E, O] of Be) r.fillHead(O, o[E], et(o[E].at));
      if (r.fill)
        for (const [E, O] of l) r.fill(O, a[E]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(E, O = w, q = p, $ = _) {
      E === h && O === w && q === p && $ === _ || (h = E, w = O, p = q, _ = $, K = e.clientWidth, Ze(), L());
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(E) {
      E !== z && (z = E, clearTimeout(ae), E && (window.scrollTo(0, F), tt(), nt(!0), V ? this.refresh() : rt() ? Ne() : L()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return V = !z, V ? Promise.resolve() : (ve = Je(), ve);
    },
    /** One item and its element, which is null when it is not on screen. */
    at(E) {
      return { item: a[E], tile: l.get(E) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(E) {
      const O = ($) => $.id === E || $.m?.some((pe) => pe.id === E);
      let q = 0;
      for (; ; ) {
        for (; q < a.length; q++) if (O(a[q])) return q;
        if (T) return -1;
        const $ = a.length;
        if (await Ne(), a.length === $) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(E) {
      const O = l.get(E);
      O && (O.classList.add("found"), setTimeout(() => O.classList.remove("found"), eg));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(E) {
      for (; E >= v && !T; ) {
        const pe = v;
        if (await Ne(), v === pe) break;
      }
      const O = s.find((pe) => pe.to > E);
      if (!O) return null;
      const q = Math.max(0, (window.innerHeight - O.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + O.top - q)), nt(!0);
      const $ = l.get(E);
      return $ ? { item: a[E], tile: $ } : null;
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(E) {
      l.get(E)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(E) {
      He = E;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(E) {
      const O = H, q = wn(a, E, p);
      let $ = E;
      for (; $ > 0 && wn(a, $ - 1, p) === q; ) $--;
      for (; ; ) {
        const pe = et($), Me = a.length;
        if (T || $ + pe.length < Me - fs) return { from: $, day: q, items: pe };
        if (await Ne(), O !== H || a.length === Me) return { from: E, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(E, O) {
      return a.slice(Math.min(E, O), Math.max(E, O) + 1);
    },
    destroy() {
      H++, z = !1, e.removeEventListener("click", Te), e.removeEventListener("pointerover", Fe), e.removeEventListener("contextmenu", at), clearTimeout(ae), e.removeEventListener("pointerdown", Ft), window.removeEventListener("pointermove", Ct), window.removeEventListener("pointerup", Dt), window.removeEventListener("pointercancel", Dt), window.removeEventListener("scroll", qe), an.disconnect(), An.disconnect(), clearTimeout(Ot), clearTimeout(_t), clearTimeout(Vn), cancelAnimationFrame(bt), cancelAnimationFrame(C), d?.destroy(), cancelAnimationFrame(ot), dt?.remove();
    }
  };
}
var ag = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Pl(e, t) {
  wt(t, !0);
  let r = ie(t, "key", 3, ""), a = ie(t, "total", 3, null), s = ie(t, "triage", 3, !1), o = ie(t, "look", 3, "plain"), l = ie(t, "tall", 3, Xn), i = ie(t, "active", 3, !0), c = ie(t, "dated", 3, null), u = ie(t, "dates", 3, "above"), d = ie(t, "excludedDirs", 19, () => []), v = ie(t, "selecting", 3, !1), h = ie(t, "selectedKeys", 19, () => []), p = ie(t, "onActivate", 3, () => {
  }), _ = ie(t, "onMenu", 3, null), w = ie(t, "onDay", 3, () => {
  }), m = ie(t, "onOverride", 3, async () => null), x = ie(t, "onExcludeFolder", 3, () => {
  }), k = ie(t, "onState", 3, () => {
  }), M = ie(t, "onSweepStart", 3, () => {
  }), A = ie(t, "onSweepMove", 3, () => {
  }), T = ie(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ X(null), K = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(null), C = null, j = "";
  const z = /* @__PURE__ */ I(() => new Set(h())), F = { null: "exclude", exclude: "include", include: "clear" };
  function G(B) {
    const se = B.toLowerCase().startsWith(la.toLowerCase()) ? B.slice(la.length + 1) : B;
    return se.length > 64 ? "…" + se.slice(-64) : se;
  }
  function V(B) {
    const se = document.createElement("div");
    se.className = "tile-path", B.appendChild(se);
    const he = document.createElement("button");
    he.className = "chip", he.type = "button", B.appendChild(he);
    const ge = document.createElement("button");
    ge.className = "dirchip", ge.type = "button", ge.textContent = "Exclude folder", B.appendChild(ge);
  }
  function ke(B, se) {
    const he = B.querySelector(".tile-path");
    he && (he.textContent = se.p ? G(se.p) : "");
    const ge = B.querySelector(".dirchip");
    if (ge) {
      const Q = ji(se.p ?? ""), we = Q !== "" && yo(d(), Q);
      ge.hidden = Q === "", ge.disabled = we, ge.dataset.state = we ? "exclude" : "none", ge.title = we ? `Already excluded: ${Q}` : `Exclude everything in ${Q}, subfolders too`;
    }
    const Ke = B.querySelector(".chip");
    Ke && (Ke.dataset.state = se.o || "none", Ke.textContent = se.o === "exclude" ? "Excluded" : se.o === "include" ? "Kept" : "Exclude this file", Ke.title = se.o === "exclude" ? "You excluded this file. Click to keep it" : se.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const te = /* @__PURE__ */ I(() => u() === "off" ? null : c()), ce = /* @__PURE__ */ I(() => u() === "beside"), ne = xp();
  let xe = !0, me = !1;
  function le() {
    return xe && n(P).clientWidth > 0 && (ne.update(C.itemsBetween(0, 1 / 0), n(P).clientWidth, o(), me, n(te), n(ce), l()), xe = !1), ne;
  }
  const Se = (B) => i() ? le().dayAt(B) : void 0;
  let W = /* @__PURE__ */ X(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    xe = !0, n(te) && requestIdleCallback(() => {
      n(P) && n(te) && b(W, le() && me ? ne.months() : []);
    });
  }
  let Pe = null;
  function ae(B) {
    const se = B.target.closest(".tile");
    if (!se || B.ctrlKey || B.altKey || B.metaKey) return;
    const he = Number(se.dataset.index);
    if (B.key === "Tab" && B.shiftKey) {
      n(H).tabIndex = -1, setTimeout(() => n(H).tabIndex = 0);
      return;
    }
    if (B.key === "Enter" || B.key === " " && v()) {
      B.preventDefault(), B.repeat || p()(C.at(he).item, se, he, B.shiftKey);
      return;
    }
    const ge = le().step(he, B.key, window.innerHeight - n(P).offsetTop, Pe);
    ge && (B.preventDefault(), Pe = ge.goal, ge.at !== he && Ee(ge.at));
  }
  async function Ee(B) {
    je(B), C.at(B).tile || await C.walkTo(B), C.focus(B);
  }
  function je(B) {
    const { top: se, height: he, lead: ge } = ne.rowOf(B), Ke = se - ge, Q = he + ge, we = v() ? 78 : 14, Oe = Ke + Q + n(P).offsetTop + we - window.innerHeight;
    window.scrollY > Ke ? window.scrollTo(0, Ke) : window.scrollY < Oe && window.scrollTo(0, Oe);
  }
  function _e() {
    const B = le().firstBelow(window.scrollY);
    B >= 0 && Ee(B);
  }
  function oe(B) {
    const se = B.target.closest(".tile"), he = se && C.at(Number(se.dataset.index)).item;
    if (!he) return;
    const ge = he.d ? kr(he.d) : "No date";
    se.setAttribute("role", "button"), se.setAttribute("aria-label", he.n > 1 ? `${ge}, stack of ${he.n}` : ge);
  }
  function fe() {
    n(H).tabIndex = 0, n(H).addEventListener("focus", _e), n(P).addEventListener("keydown", ae), n(P).addEventListener("pointerdown", () => Pe = null), n(P).addEventListener("focusin", oe);
  }
  function U(B) {
    const se = document.createElement("span");
    se.className = "tick", B.appendChild(se);
  }
  function be(B, se) {
    B.dataset.selected = n(z).has(ss(se)) ? "on" : "off";
  }
  function Le() {
    const B = document.createElement("div");
    B.className = "day", B.setAttribute("role", "heading"), B.setAttribute("aria-level", "2");
    const se = document.createElement("button");
    se.type = "button", se.className = "day-name", se.tabIndex = -1;
    const he = document.createElement("button");
    return he.type = "button", he.className = "day-all", he.tabIndex = -1, B.append(se, he), B;
  }
  function Ue(B, se, he, ge) {
    const Ke = fd(se, he);
    B.replaceChildren(...["date", "weekday", "month", "year"].map((Q) => {
      const we = document.createElement("span");
      return we.className = Q, we.textContent = Ke[Q], we;
    })), B.classList.toggle("first", he), B.classList.toggle("leads", ge);
  }
  function Be(B, { day: se, month: he, w: ge, beside: Ke, leads: Q }, we) {
    B.classList.toggle("beside", Ke === !0);
    const [Oe, Re] = B.children;
    Ke ? Ue(Oe, se, he, Q) : Oe.replaceChildren(...vd(se, he, ge).flatMap(([Ze, Je], tt) => {
      const He = document.createElement("strong");
      return He.textContent = Ze, [tt ? " · " : "", He, Je && " " + Je];
    }));
    const Ie = se ? kr(se) : "No date";
    Oe.title = v() || !se ? "" : `See only ${Ie}`;
    const qe = v() ? we.filter((Ze) => n(z).has(ss(Ze))).length : 0, We = qe ? qe === we.length ? "all" : "some" : "none";
    Re.dataset.state = We, Re.title = We === "all" ? "Deselect the whole day" : "Select the whole day", Re.setAttribute("aria-label", `Select the whole day, ${Ie}`), Re.setAttribute("aria-pressed", We === "some" ? "mixed" : String(We === "all"));
  }
  kn(() => (C = rg(n(P), n(K), {
    fetchPage: (B) => t.fetchPage(B),
    thumbHash: Li,
    average: rf,
    readAhead: !s(),
    extend: s() ? V : U,
    fill: s() ? ke : be,
    look: Gt(() => o()),
    tall: Gt(() => l()),
    order: Gt(() => n(te)),
    beside: Gt(() => n(ce)),
    makeHead: Le,
    fillHead: Be,
    head: ({ day: B, at: se }, he) => {
      const ge = he.target.closest(".day-all") !== null;
      (ge || he.target.closest(".day-name")) && w()(B, se, ge);
    },
    laid: de,
    menu: _() ? (B, se, he, ge) => {
      se.preventDefault(), _()(B, he, ge, se.clientX, se.clientY);
    } : null,
    onState: (B) => {
      me = B.exhausted ?? me, de(), k()(B);
    },
    sweepStart: (B, se) => M()(B, se),
    sweepMove: (B) => A()(B),
    sweepEnd: () => T()(),
    activate: async (B, se, he, ge) => {
      if (se.target.closest(".dirchip")) {
        x()(B);
        return;
      }
      if (!se.target.closest(".chip")) {
        p()(B, he, ge, se.shiftKey);
        return;
      }
      const Ke = F[B.o ?? "null"];
      B.o = await m()(B, Ke), ke(he, B);
    }
  }), j = r(), C.setSweeping(v()), C.setActive(i()), s() || fe(), () => C?.destroy())), Mt(() => {
    C?.setSweeping(v());
  }), Mt(() => {
    const B = r(), se = a(), he = i(), ge = o(), Ke = l(), Q = n(te), we = n(ce);
    C && (C.setActive(he), he && (xe = !0, B !== j ? (j = B, b(W, []), C.setLook(ge, Ke), C.reset(Q, we)) : C.setLook(ge, Ke, Q, we), se !== null && C.setTotal(se)));
  });
  function Ce(B) {
    return C?.walkTo(B);
  }
  function Ae() {
    return C?.refresh();
  }
  function Ge(B) {
    return C?.at(B);
  }
  function Qe(B) {
    C?.focus(B);
  }
  async function et(B) {
    return await C?.indexOf(B) ?? -1;
  }
  function ht(B) {
    C?.flash(B);
  }
  function $e(B, se) {
    return C?.itemsBetween(B, se) ?? [];
  }
  async function bt(B) {
    return await C?.dayAround(B) ?? { from: B, day: null, items: [] };
  }
  let _t = "";
  Mt(() => {
    const B = d().join(`
`);
    !C || B === _t || (_t = B, C.refill());
  });
  let Tt = null, xt = !1;
  Mt(() => {
    const B = h(), se = v();
    !C || B === Tt && se === xt || (Tt = B, xt = se, C.refill());
  });
  var nt = {
    walkTo: Ce,
    refresh: Ae,
    tileAt: Ge,
    focusTile: Qe,
    indexOf: et,
    flash: ht,
    itemsBetween: $e,
    dayAround: bt
  }, st = ag();
  Nt("resize", on, () => xe = !0);
  var rt = Ve(st);
  {
    var ft = (B) => {
      {
        let se = /* @__PURE__ */ I(() => !i());
        Ap(B, {
          dayAt: Se,
          get months() {
            return n(W);
          },
          get hidden() {
            return n(se);
          }
        });
      }
    };
    J(rt, (B) => {
      n(te) && B(ft);
    });
  }
  var L = g(rt, 2);
  xn(L, (B) => b(H, B), () => n(H));
  var Y = g(L, 2);
  let ve;
  var Ne = f(Y);
  return xn(Ne, (B) => b(K, B), () => n(K)), xn(Y, (B) => b(P, B), () => n(P)), D(() => {
    ue(L, "hidden", !i()), ve = ze(Y, 1, "canvas", null, ve, { selecting: v(), framed: o() === "framed" }), ue(Y, "hidden", !i());
  }), y(e, st), yt(nt);
}
var sg = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), og = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), lg = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), ig = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), cg = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), ug = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), dg = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), fg = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), vg = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function hg(e, t) {
  wt(t, !0);
  let r = ie(t, "rows", 19, () => []), a = ie(t, "rules", 19, () => []), s = ie(t, "root", 3, null), o = ie(t, "picked", 3, null), l = ie(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function c(_) {
    const w = t.screen.id === 0 && a().find((m) => m.predicate === _.key)?.term;
    return w ? ns(w) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : Fi(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Wn(), h = Ve(v);
  {
    var p = (_) => {
      var w = vg(), m = f(w), x = f(m), k = f(x);
      {
        var M = (C) => {
          var j = sg();
          y(C, j);
        };
        J(k, (C) => {
          n(i) && C(M);
        });
      }
      var A = g(k), T = f(A), P = g(A, 3);
      {
        var K = (C) => {
          var j = og(), z = f(j);
          D(() => N(z, t.screen.heading[1])), y(C, j);
        };
        J(P, (C) => {
          t.screen.heading[1] && C(K);
        });
      }
      var H = g(m);
      ct(H, 21, r, Hn, (C, j, z) => {
        const F = /* @__PURE__ */ I(() => n(u).get(n(j).key));
        var G = fg();
        let V;
        var ke = f(G);
        {
          var te = (oe) => {
            const fe = /* @__PURE__ */ I(() => l().has(n(j).key));
            var U = ig(), be = f(U);
            let Le;
            var Ue = f(be);
            {
              var Be = (Ce) => {
                var Ae = lg();
                y(Ce, Ae);
              };
              J(Ue, (Ce) => {
                n(fe) && Ce(Be);
              });
            }
            D(
              (Ce) => {
                Le = ze(be, 1, "check svelte-1v3p82v", null, Le, { on: n(fe) }), ue(be, "aria-checked", n(fe)), ue(be, "aria-label", `Tick ${Ce ?? ""}`);
              },
              [() => c(n(j))]
            ), Z("click", be, (Ce) => {
              Ce.stopPropagation(), t.oncheck(n(j), z, Ce.shiftKey);
            }), y(oe, U);
          };
          J(ke, (oe) => {
            n(i) && oe(te);
          });
        }
        var ce = g(ke), ne = f(ce), xe = f(ne);
        {
          var me = (oe) => {
            var fe = cg(), U = f(fe);
            D(() => {
              ue(fe, "aria-label", d[n(F)]), ue(U, "d", n(F) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(oe, fe);
          };
          J(xe, (oe) => {
            n(F) && oe(me);
          });
        }
        var le = g(ne, 2);
        {
          var Se = (oe) => {
            var fe = ug(), U = f(fe);
            D(
              (be) => {
                ue(fe, "aria-pressed", o() === n(j).key), N(U, be);
              },
              [() => c(n(j))]
            ), y(oe, fe);
          }, W = (oe) => {
            var fe = $t();
            D((U) => N(fe, U), [() => c(n(j))]), y(oe, fe);
          };
          J(le, (oe) => {
            t.screen.sheet !== !1 ? oe(Se) : oe(W, -1);
          });
        }
        var de = g(ce), Pe = f(de), ae = g(de), Ee = f(ae), je = g(ae);
        {
          var _e = (oe) => {
            var fe = dg(), U = f(fe);
            D(() => N(U, n(j).detail ?? "")), y(oe, fe);
          };
          J(je, (oe) => {
            t.screen.heading[1] && oe(_e);
          });
        }
        D(
          (oe, fe) => {
            V = ze(G, 1, "svelte-1v3p82v", null, V, {
              picked: o() === n(j).key,
              clickable: t.screen.sheet !== !1
            }), ze(ne, 1, `mark ${n(F) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(ne, "title", d[n(F)] ?? ""), N(Pe, oe), N(Ee, fe);
          },
          [() => it(n(j).paths), () => Mn(n(j).bytes)]
        ), Z("click", G, () => t.onpick(n(j))), y(C, G);
      }), D(() => N(T, t.screen.heading[0] ?? "")), y(_, w);
    };
    J(h, (_) => {
      r().length && _(p);
    });
  }
  y(e, v), yt();
}
Pt(["click"]);
var pg = /* @__PURE__ */ Tn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), gg = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), mg = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), bg = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Cl(e, t) {
  wt(t, !0);
  let r = ie(t, "error", 3, !1), a = ie(t, "action", 3, null), s = ie(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  kn(() => (c(), i));
  var u = bg();
  let d;
  var v = f(u);
  {
    var h = (M) => {
      var A = pg();
      y(M, A);
    };
    J(v, (M) => {
      r() && M(h);
    });
  }
  var p = g(v, 2), _ = f(p), w = g(p, 2);
  {
    var m = (M) => {
      var A = gg(), T = f(A);
      D(() => N(T, a().label)), Z("click", A, () => {
        a().run(), s()();
      }), y(M, A);
    };
    J(w, (M) => {
      a() && M(m);
    });
  }
  var x = g(w, 2);
  {
    var k = (M) => {
      var A = mg();
      Z("click", A, () => s()()), y(M, A);
    };
    J(x, (M) => {
      r() && M(k);
    });
  }
  en(u, (M) => nn?.(M)), D(() => {
    d = ze(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), N(_, t.text);
  }), Nt("pointerenter", u, i), Nt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), Tr(1, u, () => ts, () => ({ duration: 180 })), Tr(2, u, () => ts, () => ({ duration: 120 })), y(e, u), yt();
}
Pt(["focusin", "focusout", "click"]);
var _g = /* @__PURE__ */ Tn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), wg = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), yg = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), xg = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), kg = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), Sg = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Eg = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Mg = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), Tg = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Ag = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Rg = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Pg(e, t) {
  wt(t, !0);
  let r = ie(t, "version", 3, 0), a = ie(t, "excludedDirs", 19, () => []), s = ie(t, "picked", 3, null), o = ie(t, "busy", 3, !1), l = /* @__PURE__ */ X(St(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set()));
  async function d(x) {
    b(c, new Set(n(c)).add(x), !0);
    const k = await t.onload(x), M = new Map(n(l)), A = new Set(n(u));
    k ? (M.set(x, k), A.delete(x)) : A.add(x), b(l, M, !0), b(u, A, !0), b(c, new Set([...n(c)].filter((T) => T !== x)), !0);
  }
  function v(x) {
    if (n(i).has(x)) {
      b(i, new Set([...n(i)].filter((k) => k !== x)), !0);
      return;
    }
    b(i, new Set(n(i)).add(x), !0), n(l).has(x) || d(x);
  }
  let h = -1;
  Mt(() => {
    const x = r();
    if (x !== h) {
      h = x, n(i).has(t.root) || b(i, new Set(n(i)).add(t.root), !0);
      for (const k of n(i)) d(k);
    }
  });
  const p = /* @__PURE__ */ I(() => {
    const x = [], k = (P, K, H, C, j, z) => {
      const F = n(l).get(P), G = n(i).has(P);
      if (x.push({
        key: P,
        name: K,
        depth: H,
        paths: C,
        bytes: j,
        deeper: z,
        expanded: G,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(c).has(P),
        failed: n(u).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: yo(a(), P)
      }), !(!G || !F))
        for (const V of F.children)
          k(V.path, V.name, H + 1, V.paths, V.bytes, V.deeper);
    }, M = n(l).get(t.root), A = M ? M.children.reduce((P, K) => P + K.paths, 0) + M.here.paths : 0, T = M ? M.children.reduce((P, K) => P + K.bytes, 0) + M.here.bytes : 0;
    return k(t.root, t.root, 0, A, T, !0), x;
  }), _ = 8;
  var w = Rg(), m = g(f(w), 2);
  ct(m, 17, () => n(p), (x) => x.key, (x, k) => {
    var M = Ag(), A = Ve(M);
    let T;
    var P = f(A);
    let K;
    var H = g(P, 2);
    {
      var C = (ae) => {
        var Ee = wg(), je = f(Ee);
        {
          var _e = (fe) => {
            var U = $t("…");
            y(fe, U);
          }, oe = (fe) => {
            var U = _g(), be = f(U);
            D(() => ue(be, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(fe, U);
          };
          J(je, (fe) => {
            n(k).loading ? fe(_e) : fe(oe, -1);
          });
        }
        D(() => {
          ue(Ee, "aria-expanded", n(k).expanded), ue(Ee, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), ue(Ee, "title", n(k).expanded ? "Close" : "Open");
        }), Z("click", Ee, () => v(n(k).key)), y(ae, Ee);
      }, j = (ae) => {
        var Ee = yg();
        y(ae, Ee);
      };
      J(H, (ae) => {
        n(k).deeper ? ae(C) : ae(j, -1);
      });
    }
    var z = g(H, 2);
    {
      var F = (ae) => {
        var Ee = xg(), je = f(Ee);
        D(() => N(je, n(k).key)), y(ae, Ee);
      }, G = (ae) => {
        var Ee = kg(), je = f(Ee);
        D(() => {
          ue(Ee, "title", `Show the kept files in ${n(k).key ?? ""}`), N(je, n(k).name);
        }), Z("click", Ee, () => t.onpick(n(k))), y(ae, Ee);
      };
      J(z, (ae) => {
        n(k).depth === 0 ? ae(F) : ae(G, -1);
      });
    }
    var V = g(z, 2), ke = f(V), te = g(V, 2), ce = f(te), ne = g(te, 2), xe = f(ne);
    {
      var me = (ae) => {
        var Ee = Sg();
        D(() => {
          Ee.disabled = o() || n(k).excluded, ue(Ee, "aria-label", `Exclude ${n(k).name ?? ""}`), ue(Ee, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), Z("click", Ee, () => t.onexclude(n(k))), y(ae, Ee);
      };
      J(xe, (ae) => {
        n(k).depth > 0 && ae(me);
      });
    }
    var le = g(A, 2);
    {
      var Se = (ae) => {
        var Ee = Eg();
        let je;
        D((_e) => je = Rt(Ee, "", je, _e), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, _) * 11 + 24}px`
          })
        ]), y(ae, Ee);
      }, W = (ae) => {
        var Ee = Mg();
        let je;
        var _e = f(Ee);
        D(
          (oe, fe, U) => {
            je = Rt(Ee, "", je, oe), N(_e, `${fe ?? ""} files directly inside · ${U ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, _) * 11 + 24}px`
            }),
            () => it(n(k).here.paths),
            () => Mn(n(k).here.bytes)
          ]
        ), y(ae, Ee);
      };
      J(le, (ae) => {
        n(k).expanded && n(k).failed ? ae(Se) : n(k).expanded && n(k).here && n(k).here.paths > 0 && ae(W, 1);
      });
    }
    var de = g(le, 2);
    {
      var Pe = (ae) => {
        var Ee = Tg();
        let je;
        D((_e) => je = Rt(Ee, "", je, _e), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, _) * 11 + 24}px`
          })
        ]), y(ae, Ee);
      };
      J(de, (ae) => {
        n(k).truncated && ae(Pe);
      });
    }
    D(
      (ae, Ee, je) => {
        T = ze(A, 1, "row svelte-pucy57", null, T, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), K = Rt(P, "", K, ae), N(ke, Ee), N(ce, je);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, _) * 11}px` }),
        () => it(n(k).paths),
        () => Mn(n(k).bytes)
      ]
    ), y(x, M);
  }), y(e, w), yt();
}
Pt(["click"]);
var Cg = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), Lg = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Ng = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Og = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Ig = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), zg = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), Dg = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), jg = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Fg(e, t) {
  wt(t, !0);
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
        ["headerSide", "Sides", 0, (F) => Math.floor(F / 2), 1],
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
  let i = /* @__PURE__ */ X(St(wd())), c = /* @__PURE__ */ X(!0), u = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(St(Ii())), v = /* @__PURE__ */ X(St(window.innerWidth));
  const h = (F) => n(d) === "light" ? F.light : F.dark, p = (F) => F in Nr ? Nr : vr, _ = (F) => `rgba(${F.r}, ${F.g}, ${F.b}, ${F.a})`, w = /* @__PURE__ */ I(() => JSON.stringify(n(i), null, 2));
  kn(() => {
    const F = localStorage.getItem(r);
    if (F)
      try {
        b(i, ws(JSON.parse(F)), !0);
        return;
      } catch {
      }
    _o();
  });
  function m(F) {
    b(i, ws({ ...n(i), ...F }), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function x(F) {
    b(i, ws(F), !0), localStorage.setItem(r, JSON.stringify(n(i))), b(u, !1);
  }
  function k(F) {
    m({ [F]: p(F)[F] });
  }
  function M() {
    b(d, zi(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(n(w)), b(u, !0);
  }
  var T = jg();
  let P;
  var K = f(T), H = g(f(K), 4), C = f(H), j = g(K, 2);
  {
    var z = (F) => {
      var G = Dg();
      {
        const Le = (Be, Ce = vn, Ae = vn, Ge = vn) => {
          var Qe = Cg();
          let et;
          D(() => {
            et = ze(Qe, 1, "undo svelte-1hh0fwb", null, et, { idle: !Ae() }), ue(Qe, "aria-label", `Reset ${Ce() ?? ""}`);
          }), Z("click", Qe, function(...ht) {
            Ge()?.apply(this, ht);
          }), y(Be, Qe);
        };
        var V = g(f(G), 2);
        ct(V, 17, () => a, Hn, (Be, Ce) => {
          var Ae = Ng(), Ge = f(Ae), Qe = f(Ge), et = g(Ge, 2), ht = f(et), $e = g(et, 2);
          ct($e, 17, () => n(Ce).rows, Hn, (bt, _t) => {
            var Tt = /* @__PURE__ */ I(() => zr(n(_t), 5));
            let xt = () => n(Tt)[0], nt = () => n(Tt)[1], st = () => n(Tt)[2], rt = () => n(Tt)[3], ft = () => n(Tt)[4];
            const L = /* @__PURE__ */ I(() => n(i)[xt()] !== p(xt())[xt()]), Y = /* @__PURE__ */ I(() => typeof rt() == "function" ? rt()(n(v)) : rt());
            var ve = Lg();
            let Ne;
            var B = f(ve), se = f(B), he = g(B, 2), ge = g(he, 2), Ke = g(ge, 2);
            Le(Ke, nt, () => n(L), () => () => k(xt())), D(() => {
              Ne = ze(ve, 1, "row svelte-1hh0fwb", null, Ne, { moved: n(L) }), N(se, nt()), ue(he, "min", st()), ue(he, "max", n(Y)), ue(he, "step", ft()), ue(he, "aria-label", nt()), Vr(he, n(i)[xt()]), ue(ge, "min", st()), ue(ge, "max", n(Y)), ue(ge, "step", ft()), ue(ge, "aria-label", `${nt() ?? ""} value`), Vr(ge, n(i)[xt()]);
            }), Z("input", he, (Q) => m({ [xt()]: Number(Q.currentTarget.value) })), Z("input", ge, (Q) => m({ [xt()]: Number(Q.currentTarget.value) })), y(bt, ve);
          }), D(() => {
            N(Qe, n(Ce).title), N(ht, n(Ce).note);
          }), y(Be, Ae);
        });
        var ke = g(V, 2), te = f(ke), ce = g(ke, 2), ne = f(ce), xe = g(ce, 2);
        ct(xe, 17, () => _d, Hn, (Be, Ce) => {
          const Ae = /* @__PURE__ */ I(() => h(n(Ce))), Ge = /* @__PURE__ */ I(() => n(i)[n(Ae)]), Qe = /* @__PURE__ */ I(() => n(Ce).base[n(Ae)]);
          var et = Ig(), ht = f(et), $e = f(ht), bt = g($e), _t = f(bt), Tt = g(ht, 2), xt = f(Tt), nt = g(Tt, 2);
          ct(nt, 17, () => o, Hn, (L, Y) => {
            var ve = /* @__PURE__ */ I(() => zr(n(Y), 3));
            let Ne = () => n(ve)[0], B = () => n(ve)[1], se = () => n(ve)[2];
            const he = /* @__PURE__ */ I(() => n(Ge)[Ne()] !== n(Qe)[Ne()]);
            var ge = Og();
            let Ke;
            var Q = f(ge), we = f(Q), Oe = g(Q, 2), Re = g(Oe, 2), Ie = g(Re, 2);
            Le(Ie, B, () => n(he), () => () => m({
              [n(Ae)]: { ...n(Ge), [Ne()]: n(Qe)[Ne()] }
            })), D(() => {
              Ke = ze(ge, 1, "row svelte-1hh0fwb", null, Ke, { moved: n(he) }), N(we, B()), ue(Oe, "max", se()), ue(Oe, "step", se() === 1 ? 0.01 : 1), ue(Oe, "aria-label", `${n(d) ?? ""} ${s[n(Ce).dark].title ?? ""} ${B() ?? ""}`), Vr(Oe, n(Ge)[Ne()]), ue(Re, "max", se()), ue(Re, "step", se() === 1 ? 0.01 : 1), ue(Re, "aria-label", `${n(d) ?? ""} ${s[n(Ce).dark].title ?? ""} ${B() ?? ""} value`), Vr(Re, n(Ge)[Ne()]);
            }), Z("input", Oe, (qe) => m({
              [n(Ae)]: {
                ...n(Ge),
                [Ne()]: Number(qe.currentTarget.value)
              }
            })), Z("input", Re, (qe) => m({
              [n(Ae)]: {
                ...n(Ge),
                [Ne()]: Number(qe.currentTarget.value)
              }
            })), y(L, ge);
          });
          var st = g(nt, 2);
          let rt;
          var ft = f(st);
          D(
            (L, Y) => {
              N($e, `${s[n(Ce).dark].title ?? ""} `), N(_t, n(d)), N(xt, s[n(Ce).dark].note), rt = Rt(st, "", rt, L), N(ft, Y);
            },
            [
              () => ({ background: _(n(Ge)) }),
              () => _(n(Ge))
            ]
          ), y(Be, et);
        });
        var me = g(xe, 2), le = g(f(me), 4);
        let Ue;
        var Se = f(le), W = f(Se), de = g(Se, 2);
        Le(de, () => "Blur at the edge", () => n(i).blurEdge !== Nr.blurEdge, () => () => k("blurEdge"));
        var Pe = g(me, 2), ae = g(f(Pe), 4);
        ct(ae, 21, () => l, Hn, (Be, Ce) => {
          var Ae = /* @__PURE__ */ I(() => zr(n(Ce), 2));
          let Ge = () => n(Ae)[0], Qe = () => n(Ae)[1];
          var et = zg(), ht = f(et), $e = f(ht), bt = g(ht);
          D(() => {
            N($e, Ge()), N(bt, ` — ${Qe() ?? ""}`);
          }), y(Be, et);
        });
        var Ee = g(Pe, 2), je = g(f(Ee), 4), _e = f(je), oe = g(_e, 2), fe = g(oe, 2), U = f(fe), be = g(je, 2);
        D(() => {
          N(te, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ne, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Ue = ze(le, 1, "row toggle svelte-1hh0fwb", null, Ue, { moved: n(i).blurEdge !== Nr.blurEdge }), td(W, n(i).blurEdge), N(U, n(u) ? "Copied" : "Copy"), Vr(be, n(w));
        }), Z("click", ce, M), Z("change", W, (Be) => m({ blurEdge: Be.currentTarget.checked })), Z("click", _e, () => x(vr)), Z("click", oe, () => x(Nr)), Z("click", fe, A);
      }
      y(F, G);
    };
    J(j, (F) => {
      n(c) && F(z);
    });
  }
  D(() => {
    P = ze(T, 1, "tuner svelte-1hh0fwb", null, P, { folded: !n(c) }), ue(H, "title", n(c) ? "Fold away" : "Open"), N(C, n(c) ? "–" : "+");
  }), yi("innerWidth", (F) => b(v, F, !0)), Z("click", H, () => b(c, !n(c))), y(e, T), yt();
}
Pt(["click", "input", "change"]);
function Ns(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var Bg = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), qg = /* @__PURE__ */ R("<h2> </h2>"), Hg = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Yg = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Kg = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Ug = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), Wg = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Gg = /* @__PURE__ */ R("<!> <!> <!>", 1), Xg = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Vg = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Jg = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Zg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Qg = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), $g = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), e1 = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), t1 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), n1 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), r1 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <button class="svelte-1n46o8q">Add photos</button>', 1), a1 = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), s1 = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function o1(e, t) {
  wt(t, !0);
  const r = location.pathname === "/tune";
  let a = /* @__PURE__ */ X("grid"), s = /* @__PURE__ */ X(0), o = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), l = /* @__PURE__ */ X(St([])), i = /* @__PURE__ */ X(null), c = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(St(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ X(null), v = /* @__PURE__ */ X(null), h = /* @__PURE__ */ X(null), p = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), w = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), x = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(!1), M = /* @__PURE__ */ X(St({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ X(null), T = /* @__PURE__ */ X(null), P = /* @__PURE__ */ X(0), K = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(St({})), C = /* @__PURE__ */ X("newest");
  const j = /* @__PURE__ */ I(() => n(C) === "newest" || n(C) === "oldest");
  let z = /* @__PURE__ */ X(St(
    hd()
    // "above" their days, "beside" them, or "off"
  )), F = /* @__PURE__ */ X(St(Ev())), G = /* @__PURE__ */ X(St(
    Gv()
    // how large the photographs are drawn, remembered too
  )), V = /* @__PURE__ */ X(null), ke = /* @__PURE__ */ X(null), te = /* @__PURE__ */ X(null), ce = /* @__PURE__ */ X(null), ne = /* @__PURE__ */ X(St({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const xe = /* @__PURE__ */ I(() => n(te) ? n(ce) : n(ke)), me = /* @__PURE__ */ I(() => n(te) ? n(ne) : n(M));
  let le = /* @__PURE__ */ X(null), Se = /* @__PURE__ */ X(!1), W = /* @__PURE__ */ X(St([])), de = /* @__PURE__ */ X(null), Pe = null;
  const ae = /* @__PURE__ */ I(() => ol[n(s)]), Ee = /* @__PURE__ */ I(() => n(ae).table !== !1), je = /* @__PURE__ */ I(() => n(Ee) || n(ae).tree === !0), _e = /* @__PURE__ */ I(() => n(ae).sheet !== !1 && (n(c) !== null || !n(je))), oe = /* @__PURE__ */ I(() => ({
    sort: n(C),
    ...ul(n(F)),
    ...Object.fromEntries(Object.entries(n(H)).filter(([, S]) => S.length > 0))
  })), fe = /* @__PURE__ */ I(() => n(H).kind?.length ? { kind: n(H).kind } : {}), U = /* @__PURE__ */ I(() => ({
    sort: "oldest",
    day: n(te)?.day,
    ...ul(n(F)),
    ...n(fe)
  })), be = /* @__PURE__ */ I(() => n(F).on ? n(F).look : "plain"), Le = /* @__PURE__ */ I(() => n(W).map((S) => S.key)), Ue = /* @__PURE__ */ I(() => _p(n(W))), Be = /* @__PURE__ */ I(() => Gi(n(F)));
  Mt(() => {
    n(Be), Gt(() => {
      b(W, [], !0), n(
        T
        // it would bring back stacks that are gone
      )?.undo && b(T, null);
    });
  }), Mt(() => {
    n(oe), Gt(() => {
      b(de, null);
    });
  });
  const Ce = /* @__PURE__ */ I(() => n(a) === "grid" ? `grid:${JSON.stringify(n(oe))}` : `triage:${n(s)}:${JSON.stringify(n(c))}`), Ae = /* @__PURE__ */ I(() => n(ae).rule === !1 || n(u).size === 0 ? [] : n(l).filter((S) => n(u).has(S.key)).map((S) => n(ae).toRule(S, n(o))).filter((S) => S && Fi(n(v)?.rules ?? [], S) !== "exclude")), Ge = /* @__PURE__ */ I(() => (n(v)?.rules ?? []).filter((S) => S.decision === "exclude" && S.term?.column === "dir_under").map((S) => String(S.term.value).replace(/[\\/]+$/, "").toLowerCase())), Qe = ld();
  function et(S, ee = null) {
    const { text: ye, again: Xe } = wh(S), mt = new Set(n(A)?.retries);
    ee && Xe && mt.add(ee), b(A, { text: ye, retries: mt }, !0);
  }
  function ht() {
    const { retries: S } = n(A);
    b(A, null);
    for (const ee of S) ee();
  }
  async function $e(S, ee = null) {
    try {
      return n(A)?.retries.size || b(A, null), await S();
    } catch (ye) {
      return et(ye, ee), null;
    }
  }
  function bt(S, { undo: ee = null } = {}) {
    b(T, { text: S, undo: ee }, !0);
  }
  const _t = () => n(xe)?.refresh();
  async function Tt(S) {
    const ee = await S;
    return n(A)?.retries.has(_t) && b(A, null), ee;
  }
  function xt({ error: S, ...ee }) {
    return S && et(S, _t), ee;
  }
  const nt = id(
    () => {
      b(m, !0), $e(async () => {
        const S = n(c), ee = S?.at === "end" || S?.at === void 0 ? void 0 : 0, { stale: ye, value: Xe } = await Qe(() => jt.counts(S, ee));
        ye || (b(v, Xe, !0), b(h, S, !0));
      }).finally(() => {
        b(m, !1);
      });
    },
    220
  );
  async function st() {
    b(p, "loading");
    const S = await $e(() => jt.files());
    b(p, S, !0), b(w, !1), b(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function rt(S = !1) {
    if (n(a) !== "triage" || !n(Ee)) {
      b(l, [], !0);
      return;
    }
    b(k, !0);
    const ee = n(ae).name === "source_folder" && n(o) ? { root: n(o) } : {};
    S && (ee.live = "1");
    const ye = await $e(() => jt.screen(n(ae).name, ee));
    b(l, ye?.rows ?? [], !0), b(k, !1);
  }
  let ft = !1;
  Mt(() => {
    n(s), n(a), Gt(() => {
      b(i, null), b(c, null), b(o, null), B(), n(a) === "triage" && (rt(), nt.now(), ft || (ft = !0, st()));
    });
  }), Mt(() => {
    n(o), Gt(() => {
      n(a) === "triage" && (B(), rt());
    });
  });
  async function L() {
    await $e(
      async () => {
        b(K, await jt.facets(), !0);
      },
      L
    );
  }
  kn(L), Mt(() => {
    if (!n(K)) return;
    const S = n(K).stacking?.levels ?? [];
    Gt(() => {
      const ee = Mv(n(F), S);
      ee !== n(F) && b(F, cl(ee), !0);
    });
  });
  function Y(S, ee) {
    b(H, { ...n(H), [S]: ee }, !0);
  }
  function ve(S) {
    if (n(ae).sheet !== !1) {
      if (n(ae).drill && !n(o)) {
        b(i, S.key, !0), b(
          c,
          {
            ...n(ae).toRule(S, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(o, S.key, !0), nt();
        return;
      }
      b(i, S.key, !0), b(
        c,
        {
          ...n(ae).toRule(S, n(o)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), nt();
    }
  }
  function Ne(S, ee, ye) {
    const Xe = new Set(n(u)), mt = !Xe.has(S.key), ln = ye && n(d) !== null ? n(l).findIndex((Lt) => Lt.key === n(d)) : -1, [pn, Bt] = ln < 0 ? [ee, ee] : ln < ee ? [ln, ee] : [ee, ln];
    for (let Lt = pn; Lt <= Bt; Lt++)
      mt ? Xe.add(n(l)[Lt].key) : Xe.delete(n(l)[Lt].key);
    b(u, Xe, !0), b(d, S.key, !0);
  }
  function B() {
    b(u, /* @__PURE__ */ new Set(), !0), b(d, null);
  }
  function se(S) {
    b(c, S, !0), b(
      i,
      null
      // it no longer corresponds to a row
    ), nt();
  }
  function he(S = !1) {
    b(c, null), b(i, null), S && b(o, null), nt.now();
  }
  async function ge() {
    b(
      w,
      !0
      // the distinct-content number now says so on its face
    ), bu(P), await rt(), nt.now();
  }
  async function Ke() {
    if (!n(c)) return;
    b(x, !0);
    const S = n(c).at === "end" ? void 0 : 0, ee = await $e(() => jt.addRule(
      {
        column: n(c).column,
        op: n(c).op,
        value: n(c).value,
        decision: n(c).decision ?? "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      },
      S
    ));
    b(x, !1), ee && (b(c, null), b(i, null), await ge());
  }
  async function Q() {
    const S = n(Ae);
    if (!S.length) {
      B();
      return;
    }
    b(x, !0);
    for (const ee of S)
      if (!await $e(() => jt.addRule({
        column: ee.column,
        op: ee.op,
        value: ee.value,
        decision: "exclude",
        note: `screen ${n(ae).id} ${n(ae).title}`
      }))) break;
    b(x, !1), B(), b(c, null), b(i, null), await ge();
  }
  async function we(S) {
    if (!S || yo(n(Ge), S)) return;
    b(x, !0);
    const ee = await $e(() => jt.addRule({
      column: "dir_under",
      op: "=",
      value: S,
      decision: "exclude",
      note: `screen ${n(ae).id} ${n(ae).title}`
    }));
    b(x, !1), ee && await ge();
  }
  const Oe = (S) => we(ji(S.p ?? "")), Re = (S) => we(S.key);
  async function Ie(S) {
    b(x, !0), await $e(() => jt.deleteRule(S.id)), b(x, !1), await ge();
  }
  async function qe(S, ee) {
    b(x, !0), await $e(() => jt.moveRule(S.id, ee)), b(x, !1), await ge();
  }
  async function We() {
    await $e(async () => {
      b(K, await jt.facets(), !0);
    });
  }
  async function Ze(S, ee) {
    const ye = await $e(() => jt.override(S.s, ee));
    return ye ? (b(w, !0), nt(), ye.decision) : S.o ?? null;
  }
  async function Je(S) {
    if (n(a) !== "grid") return jt.page(n(c), S);
    const ee = n(Ce), ye = S ? 1e3 : 200, Xe = await Tt(jt.photos({ limit: ye, ...n(oe), ...S || {} }));
    return n(W).length && ee === n(Ce) && b(W, mp(n(W), Xe.photos.map(Gr)), !0), Xe;
  }
  const tt = (S) => S.m ?? [{ id: S.id, s: S.s, w: S.w, h: S.h }];
  function He(S, ee, ye, Xe = !1) {
    if (n(a) === "grid") {
      if (n(Se) && !n(te)) {
        if (Xe && n(de) !== null) {
          const mt = n(ke)?.itemsBetween(n(de), ye) ?? [];
          b(W, As(n(W), mt.map(Gr), !ot(S)), !0);
        } else
          b(W, wl(n(W), Gr(S)), !0);
        b(de, ye, !0);
        return;
      }
      De(S, ee, ye);
      return;
    }
    $e(() => jt.revealOrigin(S.id));
  }
  function De(S, ee, ye) {
    b(
      V,
      {
        name: S.k ?? null,
        frames: tt(S),
        cover: S.id,
        origin: ee && tg(ee),
        prints: ee ? ng(ee) : /* @__PURE__ */ new Map(),
        at: ye,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ot = (S) => n(W).some((ee) => ee.key === ss(S));
  function dt(S, ee) {
    Pe = {
      from: n(W),
      adding: S === null || !ot(S)
    }, ee !== null && b(de, ee, !0);
  }
  function At(S) {
    b(W, As(Pe.from, S.map(Gr), Pe.adding), !0);
  }
  function zt() {
    Pe = null;
  }
  function Jt() {
    b(W, [], !0), b(de, null);
  }
  function Ut() {
    const S = n(W);
    Jt(), !(S.length < 2) && bt("Selection cleared", {
      undo: () => {
        b(Se, !0), b(W, S, !0);
      }
    });
  }
  function Ft(S, ee) {
    b(Se, !0), b(W, wl(n(W), Gr(S)), !0), b(de, ee, !0);
  }
  async function Ct(S, ee = !1) {
    const ye = n(Ce), { from: Xe, items: mt } = await n(ke)?.dayAround(S) ?? { from: S, items: [] };
    !mt.length || ye !== n(Ce) || (b(Se, !0), b(W, As(n(W), mt.map(Gr), ee || !mt.every(ot)), !0), b(de, Xe, !0));
  }
  function Dt(S, ee, ye) {
    ye || n(Se) ? Ct(ee) : S && Zt({ day: S }, ee);
  }
  const re = /* @__PURE__ */ I(() => n(V) !== null && Ns(n(V).at, -1, n(me).count, n(me).exhausted) !== null), Te = /* @__PURE__ */ I(() => n(V) !== null && Ns(n(V).at, 1, n(me).count, n(me).exhausted) !== null), Fe = 120;
  let at = !1, Ot = 0;
  async function an(S, ee = !1) {
    const ye = performance.now();
    if (!n(V) || at || ee && ye - Ot < Fe) return;
    const Xe = Ns(n(V).at, S, n(me).count, n(me).exhausted);
    if (Xe !== null) {
      Ot = ye, at = !0;
      try {
        const mt = await n(xe)?.walkTo(Xe);
        if (!mt || !n(V)) return;
        De(mt.item, mt.tile, Xe), n(V).still = !0;
      } finally {
        at = !1;
      }
    }
  }
  Mt(() => {
    const S = n(V)?.at;
    if (S === void 0) return;
    const ee = setTimeout(
      () => {
        for (const ye of [S + 1, S - 1]) {
          const Xe = ye >= 0 && ye < n(me).count ? n(xe)?.tileAt(ye)?.item : null;
          Xe && (new Image().src = `/d/${Xe.s}.webp`);
        }
      },
      200
    );
    return () => clearTimeout(ee);
  });
  async function An() {
    const S = n(V)?.at ?? null;
    b(V, null), await Mr(), S !== null && n(xe)?.focusTile(S);
  }
  function br(S) {
    $e(() => jt.revealPhoto(S.id));
  }
  let Vn = /* @__PURE__ */ X(!1);
  async function Rr(S) {
    if (n(Vn)) return !1;
    b(Vn, !0);
    try {
      return await $e(async () => (await jt.fixStack(S), !0)) ? (n(
        te
        // hidden, so it waits until it is shown
      ) && n(ke)?.refresh(), await n(xe)?.refresh(), !0) : !1;
    } finally {
      b(Vn, !1);
    }
  }
  async function E(S, ee) {
    const { frames: ye, cover: Xe, taken: mt } = n(V), ln = S === "cover" ? Eh(ye, ee) : S === "remove" ? Mh(ee) : Th(ye, mt);
    if (!await Rr(ln) || (bt(S === "reset" && ye.length === 1 ? "Put back in its stack" : O[S]), !n(V))) return;
    const pn = S === "remove" ? ye.filter((Jn) => Jn.id !== ee.id) : ye, Bt = S === "cover" ? ee : pn.find((Jn) => Jn.id === Xe) ?? pn[0], Lt = await n(xe)?.indexOf(Bt.id) ?? -1;
    if (!n(V)) return;
    if (Lt < 0) {
      b(V, null);
      return;
    }
    const { item: gn, tile: _r } = n(xe).tileAt(Lt);
    De(gn, _r, Lt), n(V).still = !0, n(V).taken = S === "remove" ? [...mt, ee.s] : S === "reset" ? [] : mt;
  }
  const O = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function q() {
    const [S] = n(W)[0].ids, { photos: ee } = n(Ue);
    if (!await Rr(Sh(n(W)))) return;
    Jt(), bt(`Stacked ${it(ee)} photos`);
    const ye = await n(ke)?.indexOf(S) ?? -1;
    ye >= 0 && n(ke).flash(ye);
  }
  function $(S, ee, ye, Xe, mt) {
    b(le, { item: S, tile: ee, at: ye, x: Xe, y: mt }, !0);
  }
  function pe() {
    const S = n(le)?.at ?? null;
    b(le, null), S !== null && n(xe)?.focusTile(S);
  }
  function Me({ item: S, tile: ee, at: ye }) {
    return [
      {
        label: S.m?.length > 1 ? "Open stack" : "Open",
        run: () => De(S, ee, ye)
      },
      ...n(te) ? [] : [
        {
          label: "Same day",
          run: () => Zt({ photo: S.id }, ye)
        }
      ],
      { label: "Show in folder", run: () => br(S) },
      ...n(te) ? [] : [
        {
          label: ot(S) ? "Deselect" : "Select",
          run: () => Ft(S, ye)
        }
      ],
      ...!n(te) && n(j) && n(z) !== "off" ? [{ label: "Select whole day", run: () => Ct(ye, !0) }] : []
    ];
  }
  const Ye = (S) => jt.day({ photo: S, ...n(fe) }).catch(() => null), Et = (S) => location.pathname + (S ? `?day=${S}` : "");
  async function pt(S, ee) {
    const ye = await $e(() => jt.day({ ...S, ...n(fe) }), ee);
    return ye && !ye.day && bt("That photo has no date, so it is not in any day"), ye?.day ? ye : null;
  }
  let kt = null;
  async function Zt(S, ee) {
    const ye = await pt(S, () => Zt(S, ee));
    if (!ye || n(te)) return;
    const Xe = S.photo ?? null;
    b(V, null), kt = ee, history.pushState({ photo: Xe, entered: !0 }, "", Et(ye.day)), b(te, { ...ye, photo: Xe }, !0);
  }
  async function Kr(S) {
    const ee = await pt({ day: S }, () => Kr(S));
    !ee || !n(te) || (history.replaceState({ ...history.state, photo: null }, "", Et(ee.day)), b(te, { ...ee, photo: null }, !0));
  }
  function da() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Et(null)), La();
  }
  async function La() {
    b(V, null), b(le, null), n(te) && (b(te, null), await Mr(), kt !== null && n(ke)?.flash(kt), kt = null);
  }
  async function gt() {
    const S = new URLSearchParams(location.search).get("day"), ee = S ? await pt({ day: S }, gt) : null;
    if (!ee) {
      La();
      return;
    }
    b(V, null), b(le, null), b(te, { ...ee, photo: history.state?.photo ?? null }, !0);
  }
  kn(gt), Mt(() => {
    const S = n(te)?.photo, ee = n(ce);
    !S || !ee || Gt(async () => {
      const ye = await ee.indexOf(S);
      ye < 0 || n(te)?.photo !== S || (await ee.walkTo(ye), ee.flash(ye));
    });
  });
  const sn = (S) => Tt(jt.photos({ limit: 500, ...n(U), ...S || {} }));
  async function Na() {
    const { photos: S } = n(Ue);
    try {
      await navigator.clipboard.writeText(yp(
        {
          stacking: n(F),
          sort: n(C),
          filters: n(H)
        },
        n(W)
      )), bt(`Copied the ${S === 1 ? "id" : "ids"} of ${it(S)} ${S === 1 ? "photo" : "photos"}`);
    } catch {
      b(
        A,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Oa(S) {
    S.key !== "Escape" || n(a) !== "grid" || n(V) || n(le) || document.querySelector(".popover") || (n(te) ? da() : n(W).length ? Ut() : b(Se, !1));
  }
  Mt(() => {
    document.title = n(te) ? `${kr(n(te).day)} · Photos` : n(a) === "triage" ? "Triage · Photos" : "Photos";
  });
  var So = s1();
  Nt("popstate", on, gt), Nt("keydown", on, Oa, !0);
  var Eo = Ve(So);
  {
    var Vi = (S) => {
      {
        let ee = /* @__PURE__ */ I(() => n(j) ? n(z) : null), ye = /* @__PURE__ */ I(() => n(F).on && n(W).length > 1 ? q : null);
        mh(S, {
          get facets() {
            return n(K);
          },
          get filters() {
            return n(H);
          },
          get sort() {
            return n(C);
          },
          get dates() {
            return n(ee);
          },
          get stacking() {
            return n(F);
          },
          get total() {
            return n(me).total;
          },
          get tiles() {
            return n(me).tiles;
          },
          get stacked() {
            return n(me).stacked;
          },
          get loading() {
            return n(me).loading;
          },
          get day() {
            return n(te);
          },
          onday: Kr,
          onleaveday: da,
          get selecting() {
            return n(Se);
          },
          get selectedTally() {
            return n(Ue);
          },
          onfilter: Y,
          onsort: (Xe) => b(C, Xe, !0),
          ondates: (Xe) => b(z, pd(Xe), !0),
          onstack: (Xe) => b(F, cl(Xe), !0),
          get size() {
            return n(G);
          },
          onzoom: (Xe) => b(G, Xv(Xe), !0),
          onclear: () => b(H, {}, !0),
          onselecting: (Xe) => {
            b(Se, Xe, !0), Xe || Ut();
          },
          oncopy: Na,
          get onstackthese() {
            return n(ye);
          },
          get fixing() {
            return n(Vn);
          },
          ondeselect: Ut,
          ontriage: () => b(a, "triage")
        });
      }
    };
    J(Eo, (S) => {
      n(a) === "grid" && S(Vi);
    });
  }
  var Mo = g(Eo, 2);
  {
    var Ji = (S) => {
      Fg(S, {});
    };
    J(Mo, (S) => {
      r && S(Ji);
    });
  }
  var vs = g(Mo, 2);
  let To;
  var Ao = f(vs);
  {
    var Zi = (S) => {
      var ee = Xg(), ye = f(ee), Xe = g(ye, 4);
      ct(Xe, 21, () => ol, Hn, (Kt, mn, Zn) => {
        var It = Bg();
        let bn;
        var Dn = f(It), ir = f(Dn), Qt = g(Dn, 1, !0);
        D(() => {
          bn = ze(It, 1, "nav svelte-1n46o8q", null, bn, { on: Zn === n(s) }), ue(It, "aria-current", Zn === n(s) ? "page" : void 0), N(ir, n(mn).id), N(Qt, n(mn).title);
        }), Z("click", It, () => b(s, Zn, !0)), y(Kt, It);
      });
      var mt = g(Xe, 2);
      {
        var ln = (Kt) => {
          var mn = qg(), Zn = f(mn);
          D(() => N(Zn, n(ae).picker)), y(Kt, mn);
        };
        J(mt, (Kt) => {
          n(ae).picker && Kt(ln);
        });
      }
      var pn = g(mt, 2);
      {
        var Bt = (Kt) => {
          var mn = Gg(), Zn = Ve(mn);
          {
            var It = (Qt) => {
              var un = Ug(), dn = f(un);
              {
                var jn = ($n) => {
                  var er = Hg(), fn = Ve(er), tr = /* @__PURE__ */ I(() => he.bind(null, !0)), fa = g(fn, 2), va = f(fa);
                  D(() => N(va, `in ${n(o) ?? ""}`)), Z("click", fn, function(...ha) {
                    n(tr)?.apply(this, ha);
                  }), y($n, er);
                }, Qn = ($n) => {
                  var er = Kg(), fn = Ve(er), tr = f(fn), fa = g(fn, 2);
                  {
                    var va = (ha) => {
                      var cc = Yg();
                      y(ha, cc);
                    };
                    J(fa, (ha) => {
                      n(l)[0]?.scope === "whole inventory" && ha(va);
                    });
                  }
                  D(() => N(tr, n(ae).relive)), Z("click", fn, () => rt(!0)), y($n, er);
                };
                J(dn, ($n) => {
                  n(ae).drill && n(o) ? $n(jn) : $n(Qn, -1);
                });
              }
              y(Qt, un);
            };
            J(Zn, (Qt) => {
              (n(ae).drill && n(o) || n(ae).relive) && Qt(It);
            });
          }
          var bn = g(Zn, 2);
          {
            var Dn = (Qt) => {
              var un = Wg();
              y(Qt, un);
            };
            J(bn, (Qt) => {
              n(k) && Qt(Dn);
            });
          }
          var ir = g(bn, 2);
          {
            let Qt = /* @__PURE__ */ I(() => n(v)?.rules ?? []);
            hg(ir, {
              get rows() {
                return n(l);
              },
              get screen() {
                return n(ae);
              },
              get root() {
                return n(o);
              },
              get checked() {
                return n(u);
              },
              get rules() {
                return n(Qt);
              },
              get picked() {
                return n(i);
              },
              onpick: ve,
              oncheck: Ne
            });
          }
          y(Kt, mn);
        };
        J(pn, (Kt) => {
          n(Ee) && Kt(Bt);
        });
      }
      var Lt = g(pn, 2);
      {
        var gn = (Kt) => {
          Pg(Kt, {
            get root() {
              return la;
            },
            get version() {
              return n(P);
            },
            get excludedDirs() {
              return n(Ge);
            },
            get picked() {
              return n(i);
            },
            get busy() {
              return n(x);
            },
            onload: (mn) => $e(() => jt.tree(mn)),
            onpick: ve,
            onexclude: Re
          });
        };
        J(Lt, (Kt) => {
          n(ae).tree && Kt(gn);
        });
      }
      var _r = g(Lt, 2);
      {
        let Kt = /* @__PURE__ */ I(() => n(v)?.rules ?? []), mn = /* @__PURE__ */ I(() => n(v)?.unmatched ?? null);
        gp(_r, {
          get rules() {
            return n(Kt);
          },
          get unmatched() {
            return n(mn);
          },
          get busy() {
            return n(x);
          },
          ondelete: Ie,
          onmove: qe
        });
      }
      var Jn = g(_r, 2);
      lp(Jn, { oncomplete: We }), Z("click", ye, () => b(a, "grid")), y(S, ee);
    };
    J(Ao, (S) => {
      n(a) === "triage" && S(Zi);
    });
  }
  var Qi = g(Ao, 2), Ro = f(Qi);
  {
    var $i = (S) => {
      var ee = e1(), ye = Ve(ee), Xe = f(ye), mt = g(ye, 2), ln = f(mt), pn = g(mt, 2);
      fv(pn, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(p);
        },
        get filesAt() {
          return n(_);
        },
        get stale() {
          return n(w);
        },
        get busy() {
          return n(m);
        },
        onfiles: st
      });
      var Bt = g(pn, 2);
      {
        var Lt = (It) => {
          Jh(It, {});
        };
        J(Bt, (It) => {
          n(ae).name === "dimensions" && It(Lt);
        });
      }
      var gn = g(Bt, 2);
      {
        var _r = (It) => {
          var bn = Vg(), Dn = f(bn), ir = f(Dn), Qt = g(Dn, 2), un = f(Qt);
          {
            var dn = (fn) => {
              var tr = $t("Already excluded.");
              y(fn, tr);
            }, jn = (fn) => {
              var tr = $t();
              D(
                (fa, va) => N(tr, `Saves ${fa ?? ""} exclude ${n(Ae).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${va ?? ""}`),
                [
                  () => it(n(Ae).length),
                  () => n(Ae).length < n(u).size ? ` ${it(n(u).size - n(Ae).length)} already excluded.` : ""
                ]
              ), y(fn, tr);
            };
            J(un, (fn) => {
              n(Ae).length ? fn(jn, -1) : fn(dn);
            });
          }
          var Qn = g(Qt, 2), $n = f(Qn), er = g(Qn, 2);
          D(
            (fn, tr) => {
              N(ir, `${fn ?? ""} ticked`), Qn.disabled = n(x) || !n(Ae).length, N($n, tr), er.disabled = n(x);
            },
            [
              () => it(n(u).size),
              () => n(x) ? "Saving…" : `Exclude ${it(n(Ae).length)}`
            ]
          ), Z("click", Qn, Q), Z("click", er, B), y(It, bn);
        };
        J(gn, (It) => {
          n(u).size && It(_r);
        });
      }
      var Jn = g(gn, 2);
      {
        let It = /* @__PURE__ */ I(() => n(h) === n(c) ? n(v) : null);
        dp(Jn, {
          get candidate() {
            return n(c);
          },
          get screen() {
            return n(ae);
          },
          get saving() {
            return n(x);
          },
          get counts() {
            return n(It);
          },
          get busy() {
            return n(m);
          },
          onedit: se,
          onconfirm: Ke,
          onclear: he
        });
      }
      var Kt = g(Jn, 2);
      {
        var mn = (It) => {
          var bn = Jg(), Dn = f(bn), ir = f(Dn);
          {
            var Qt = (dn) => {
              var jn = $t("No kept files match.");
              y(dn, jn);
            }, un = (dn) => {
              var jn = $t();
              D((Qn) => N(jn, `${Qn ?? ""} files${n(M).loading ? " · loading…" : ""}`), [() => it(n(M).total ?? n(M).count)]), y(dn, jn);
            };
            J(ir, (dn) => {
              n(M).exhausted && !n(M).count ? dn(Qt) : dn(un, -1);
            });
          }
          y(It, bn);
        }, Zn = (It) => {
          var bn = $g(), Dn = f(bn);
          {
            var ir = (un) => {
              var dn = Zg();
              y(un, dn);
            }, Qt = (un) => {
              var dn = Qg(), jn = Ve(dn), Qn = f(jn), $n = g(jn, 2), er = f($n);
              D(() => {
                N(Qn, `${n(ae).prompt ?? ""} on the left`), N(er, `Its files appear here${n(ae).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(un, dn);
            };
            J(Dn, (un) => {
              n(ae).sheet === !1 ? un(ir) : un(Qt, -1);
            });
          }
          y(It, bn);
        };
        J(Kt, (It) => {
          n(_e) ? It(mn) : It(Zn, -1);
        });
      }
      D(() => {
        N(Xe, n(ae).title), N(ln, n(ae).blurb);
      }), y(S, ee);
    };
    J(Ro, (S) => {
      n(a) === "triage" && S($i);
    });
  }
  var Po = g(Ro, 2);
  {
    var ec = (S) => {
      var ee = Wn(), ye = Ve(ee);
      Ks(ye, () => n(a), (Xe) => {
        {
          let mt = /* @__PURE__ */ I(() => n(a) === "grid" ? null : n(v)?.page_paths ?? null), ln = /* @__PURE__ */ I(() => n(a) === "triage"), pn = /* @__PURE__ */ I(() => n(a) === "grid" && n(Se)), Bt = /* @__PURE__ */ I(() => n(a) === "grid" ? n(be) : "plain"), Lt = /* @__PURE__ */ I(() => n(a) === "grid" ? n(G) : void 0), gn = /* @__PURE__ */ I(() => !n(te)), _r = /* @__PURE__ */ I(() => n(a) === "grid" && n(j) ? n(C) : null), Jn = /* @__PURE__ */ I(() => n(a) === "grid" ? $ : null);
          xn(
            Pl(Xe, {
              get key() {
                return n(Ce);
              },
              fetchPage: Je,
              get total() {
                return n(mt);
              },
              get triage() {
                return n(ln);
              },
              get excludedDirs() {
                return n(Ge);
              },
              get selecting() {
                return n(pn);
              },
              get selectedKeys() {
                return n(Le);
              },
              get look() {
                return n(Bt);
              },
              get tall() {
                return n(Lt);
              },
              get active() {
                return n(gn);
              },
              get dated() {
                return n(_r);
              },
              get dates() {
                return n(z);
              },
              onDay: Dt,
              get onMenu() {
                return n(Jn);
              },
              onActivate: He,
              onOverride: Ze,
              onExcludeFolder: Oe,
              onSweepStart: dt,
              onSweepMove: At,
              onSweepEnd: zt,
              onState: (Kt) => b(M, { ...n(M), ...xt(Kt) }, !0)
            }),
            (Kt) => b(ke, Kt, !0),
            () => n(ke)
          );
        }
      }), y(S, ee);
    };
    J(Po, (S) => {
      (n(_e) || n(a) === "grid") && S(ec);
    });
  }
  var Co = g(Po, 2);
  {
    var tc = (S) => {
      var ee = a1(), ye = f(ee);
      {
        var Xe = (Bt) => {
          var Lt = t1(), gn = g(Ve(Lt), 2);
          Z("click", gn, da), y(Bt, Lt);
        }, mt = (Bt) => {
          var Lt = n1(), gn = g(Ve(Lt), 2);
          Z("click", gn, () => b(H, {}, !0)), y(Bt, Lt);
        }, ln = /* @__PURE__ */ I(() => Object.values(n(H)).some((Bt) => Bt.length)), pn = (Bt) => {
          var Lt = r1(), gn = g(Ve(Lt), 2);
          Z("click", gn, () => location.assign("/add")), y(Bt, Lt);
        };
        J(ye, (Bt) => {
          n(te) ? Bt(Xe) : n(ln) ? Bt(mt, 1) : Bt(pn, -1);
        });
      }
      y(S, ee);
    };
    J(Co, (S) => {
      n(a) === "grid" && n(me).total === 0 && !n(me).loading && S(tc);
    });
  }
  var nc = g(Co, 2);
  {
    var rc = (S) => {
      {
        let ee = /* @__PURE__ */ I(() => JSON.stringify(n(U)));
        xn(
          Pl(S, {
            get key() {
              return n(ee);
            },
            fetchPage: sn,
            get look() {
              return n(be);
            },
            get tall() {
              return n(G);
            },
            onMenu: $,
            onActivate: He,
            onState: (ye) => b(ne, { ...n(ne), ...xt(ye) }, !0)
          }),
          (ye) => b(ce, ye, !0),
          () => n(ce)
        );
      }
    };
    J(nc, (S) => {
      n(te) && S(rc);
    });
  }
  var Lo = g(vs, 2);
  {
    var ac = (S) => {
      {
        let ee = /* @__PURE__ */ I(() => n(te) ? null : (ye) => Zt({ photo: ye }, n(V).at));
        Uh(S, {
          get frames() {
            return n(V).frames;
          },
          get cover() {
            return n(V).cover;
          },
          get origin() {
            return n(V).origin;
          },
          get prints() {
            return n(V).prints;
          },
          get name() {
            return n(V).name;
          },
          get still() {
            return n(V).still;
          },
          get fixing() {
            return n(Vn);
          },
          onfix: E,
          caption: Ye,
          get onsameday() {
            return n(ee);
          },
          get back() {
            return n(re);
          },
          get forward() {
            return n(Te);
          },
          onstep: an,
          onreveal: br,
          onclose: An
        });
      }
    };
    J(Lo, (S) => {
      n(V) && S(ac);
    });
  }
  var No = g(Lo, 2);
  {
    var sc = (S) => {
      {
        let ee = /* @__PURE__ */ I(() => Me(n(le)));
        Ti(S, {
          get x() {
            return n(le).x;
          },
          get y() {
            return n(le).y;
          },
          get items() {
            return n(ee);
          },
          onclose: pe
        });
      }
    };
    J(No, (S) => {
      n(le) && S(sc);
    });
  }
  var Oo = g(No, 2);
  let Io;
  var zo = f(Oo);
  {
    var oc = (S) => {
      {
        let ee = /* @__PURE__ */ I(() => n(A)?.text), ye = /* @__PURE__ */ I(() => n(A)?.retries.size ? { label: "Try again", run: ht } : null);
        Cl(S, {
          error: !0,
          get text() {
            return n(ee);
          },
          get action() {
            return n(ye);
          },
          onclose: () => b(A, null)
        });
      }
    };
    J(zo, (S) => {
      n(A) && S(oc);
    });
  }
  var lc = g(zo, 2);
  {
    var ic = (S) => {
      var ee = Wn(), ye = Ve(ee);
      Ks(ye, () => n(T), (Xe) => {
        {
          let mt = /* @__PURE__ */ I(() => n(T)?.text), ln = /* @__PURE__ */ I(() => n(T)?.undo ? { label: "Undo", run: n(T).undo } : null);
          Cl(Xe, {
            get text() {
              return n(mt);
            },
            get action() {
              return n(ln);
            },
            onclose: () => b(T, null)
          });
        }
      }), y(S, ee);
    };
    J(lc, (S) => {
      n(T) && S(ic);
    });
  }
  D(() => {
    To = ze(vs, 1, "shell", null, To, { bare: n(a) === "grid" }), Io = ze(Oo, 1, "status", null, Io, {
      beside: n(a) === "triage",
      above: n(a) === "grid" && (n(V) || n(Se) && !n(te))
    });
  }), y(e, So), yt();
}
Pt(["click"]);
cf();
_o();
Du(location.pathname === "/add" ? lv : o1, { target: document.getElementById("app") });
