var Vo = Array.isArray, zd = Array.prototype.indexOf, Oo = Array.prototype.includes, Zo = Array.from, Od = Object.defineProperty, Mr = Object.getOwnPropertyDescriptor, Cd = Object.getOwnPropertyDescriptors, eu = Object.prototype, Ld = Array.prototype, Ql = Object.getPrototypeOf, Oi = Object.isExtensible;
function ps(n) {
  return typeof n == "function";
}
const Kt = () => {
};
function Nd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function tu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function $l(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function Zr(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const On = 2, Es = 4, Jo = 8, nu = 1 << 24, pa = 16, _a = 32, cr = 64, Al = 128, ma = 512, En = 1024, Tn = 2048, Pa = 4096, Kn = 8192, oa = 16384, ns = 32768, Rl = 1 << 25, ur = 65536, Co = 1 << 17, Id = 1 << 18, Cs = 1 << 19, Dd = 1 << 20, qa = 1 << 25, es = 65536, Lo = 1 << 21, ws = 1 << 22, Er = 1 << 23, Tr = Symbol("$state"), au = Symbol("legacy props"), Fd = Symbol(""), ru = Symbol("attributes"), Pl = Symbol("class"), zl = Symbol("style"), Ol = Symbol("text"), Mo = Symbol("form reset"), uo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), jd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function su(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Bd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Hd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function qd(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Yd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ud(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Wd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Kd(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Gd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Xd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Vd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Zd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Jd = 1, Qd = 2, ou = 4, $d = 8, ef = 16, tf = 1, nf = 4, af = 8, rf = 16, sf = 1, of = 2, lf = 4, lu = 1, cf = 2, Mn = Symbol("uninitialized"), uf = "http://www.w3.org/1999/xhtml";
function df() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ff() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function hf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function iu(n) {
  return n === this.v;
}
function vf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function cu(n) {
  return !vf(n, this.v);
}
const gf = [];
function Ci(n, t = !1, a = !1) {
  return Eo(n, /* @__PURE__ */ new Map(), "", gf, null, a);
}
function Eo(n, t, a, r, s = null, o = !1) {
  if (typeof n == "object" && n !== null) {
    var l = t.get(n);
    if (l !== void 0) return l;
    if (n instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(n)
    );
    if (n instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(n)
    );
    if (Vo(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Eo(u, t, a, r, null, o));
      }
      return i;
    }
    if (Ql(n) === eu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Eo(
          // @ts-expect-error
          n[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (n instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(n)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    n.toJSON == "function" && !o)
      return Eo(
        /** @type {T & { toJSON(): any } } */
        n.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        n
      );
  }
  if (n instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      n
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(n)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      n
    );
  }
}
let Nn = null;
function Ts(n) {
  Nn = n;
}
function Lt(n, t = !1, a) {
  Nn = {
    p: Nn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Ft
    ),
    l: null
  };
}
function Nt(n) {
  var t = (
    /** @type {ComponentContext} */
    Nn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Ru(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Nn = t.p, n ?? /** @type {T} */
  {};
}
function uu() {
  return !0;
}
let Xr = [];
function du() {
  var n = Xr;
  Xr = [], Nd(n);
}
function Ta(n) {
  if (Xr.length === 0 && !to) {
    var t = Xr;
    queueMicrotask(() => {
      t === Xr && du();
    });
  }
  Xr.push(n);
}
function pf() {
  for (; Xr.length > 0; )
    du();
}
function fu(n) {
  var t = Ft;
  if (t === null)
    return Wt.f |= Er, n;
  if ((t.f & ns) === 0 && (t.f & Es) === 0)
    throw n;
  kr(n, t);
}
function kr(n, t) {
  if (!(t !== null && (t.f & oa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Al) !== 0) {
        if ((t.f & ns) === 0)
          throw n;
        try {
          t.b.error(n);
          return;
        } catch (a) {
          n = a;
        }
      }
      t = t.parent;
    }
    throw n;
  }
}
const mf = -7169;
function _n(n, t) {
  n.f = n.f & mf | t;
}
function ei(n) {
  (n.f & ma) !== 0 || n.deps === null ? _n(n, En) : _n(n, Pa);
}
function hu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & On) === 0 || (t.f & es) === 0 || (t.f ^= es, hu(
        /** @type {Derived} */
        t.deps
      ));
}
function vu(n, t, a) {
  (n.f & Tn) !== 0 ? t.add(n) : (n.f & Pa) !== 0 && a.add(n), hu(n.deps), _n(n, En);
}
let mo = !1;
function _f(n) {
  var t = mo;
  try {
    return mo = !1, [n(), mo];
  } finally {
    mo = t;
  }
}
function ti(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Ta(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Li = !1;
function bf() {
  Li || (Li = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Mo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function wf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  vo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function Wa(n) {
  var t = Wt, a = Ft;
  ba(null), Ua(null);
  try {
    return n();
  } finally {
    ba(t), Ua(a);
  }
}
function yf(n, t, a, r = a) {
  n.addEventListener(t, () => Wa(a));
  const s = (
    /** @type {any} */
    n[Mo]
  );
  s ? n[Mo] = () => {
    s(), r(!0);
  } : n[Mo] = () => r(!0), bf();
}
function gu(n) {
  let t = 0, a = ts(0), r;
  return () => {
    oi() && (e(a), Qo(() => (t === 0 && (r = fn(() => n(() => no(a)))), t += 1, () => {
      Ta(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, no(a));
      });
    })));
  };
}
var xf = ur | Cs;
function kf(n, t, a, r) {
  new Sf(n, t, a, r);
}
class Sf {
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
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #g = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #_ = gu(() => (this.#d = ts(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Ft
      );
      l.b = this, l.f |= Al, r(o);
    }, this.parent = /** @type {Effect} */
    Ft.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ns(() => {
      this.#h();
    }, xf);
  }
  #m() {
    try {
      this.#o = va(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Ta(s), a && (this.#i = va(() => {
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
  #b(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        hf();
        return;
      }
      a = !0, r && Zd(), this.#i !== null && Qr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        kr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = va(() => t(this.#e)), Ta(() => {
      var a = this.#s = document.createDocumentFragment(), r = or();
      a.append(r), this.#o = this.#v(() => va(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Qr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Dt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = va(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        ii(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = va(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Dt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    vu(t, this.#f, this.#p);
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
  #v(t) {
    var a = Ft, r = Wt, s = Nn;
    Ua(this.#r), ba(this.#r), Ts(this.#r.ctx);
    try {
      return Ar.ensure(), t();
    } catch (o) {
      return fu(o), null;
    } finally {
      Ua(a), ba(r), Ts(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && Qr(this.#a, () => {
      this.#a = null;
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Ta(() => {
      this.#u = !1, this.#d && As(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Dt?.is_fork ? (this.#o && Dt.skip_effect(this.#o), this.#a && Dt.skip_effect(this.#a), this.#i && Dt.skip_effect(this.#i), Dt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (na(this.#o), this.#o = null), this.#a && (na(this.#a), this.#a = null), this.#i && (na(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return va(() => {
            var i = (
              /** @type {Effect} */
              Ft
            );
            i.b = this, i.f |= Al, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return kr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ta(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        kr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => kr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Mf(n, t, a, r) {
  const s = ro;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ft
  ), c = Ef(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & oa) === 0) {
      c();
      try {
        r([...l, ...m]);
      } catch (x) {
        kr(x, i);
      }
      No();
    }
  }
  var g = pu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ Tf(m))).then(d).catch((m) => kr(m, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), No();
  }) : h();
}
function Ef() {
  var n = (
    /** @type {Effect} */
    Ft
  ), t = Wt, a = Nn, r = (
    /** @type {Batch} */
    Dt
  );
  return function(o = !0) {
    Ua(n), ba(t), Ts(a), o && (n.f & oa) === 0 && (r?.activate(), r?.apply());
  };
}
function No(n = !0) {
  Ua(null), ba(null), Ts(null), n && Dt?.deactivate();
}
function pu() {
  var n = (
    /** @type {Effect} */
    Ft
  ), t = n.b, a = (
    /** @type {Batch} */
    Dt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function ro(n) {
  var t = On | Tn;
  return Ft !== null && (Ft.f |= Cs), {
    ctx: Nn,
    deps: null,
    effects: null,
    equals: iu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Mn
    ),
    wv: 0,
    parent: Ft,
    ac: null
  };
}
const Xs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Tf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ft
  );
  r === null && Bd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ts(
    /** @type {V} */
    Mn
  ), l = !Wt, i = /* @__PURE__ */ new Set();
  return qf(() => {
    var c = (
      /** @type {Effect} */
      Ft
    ), u = tu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (m) => {
        m !== uo && u.reject(m);
      }).finally(No);
    } catch (m) {
      u.reject(m), No();
    }
    var d = (
      /** @type {Batch} */
      Dt
    );
    if (l) {
      if ((c.f & ns) !== 0)
        var g = pu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Xs);
      else
        for (const m of i.values())
          m.reject(Xs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (m, x = void 0) => {
      g?.(), i.delete(u), x !== Xs && (d.activate(), x ? (o.f |= Er, As(o, x)) : ((o.f & Er) !== 0 && (o.f ^= Er), As(o, m)), d.deactivate());
    };
    u.promise.then(h, (m) => h(null, m || "unknown"));
  }), vo(() => {
    for (const c of i)
      c.reject(Xs);
  }), new Promise((c) => {
    function u(d) {
      function g() {
        d === s ? c(o) : u(s);
      }
      d.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(n) {
  const t = /* @__PURE__ */ ro(n);
  return Lu(t), t;
}
// @__NO_SIDE_EFFECTS__
function fo(n) {
  const t = /* @__PURE__ */ ro(n);
  return t.equals = cu, t;
}
function Af(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      na(
        /** @type {Effect} */
        t[a]
      );
  }
}
function ni(n) {
  var t, a = Ft, r = n.parent;
  if (!dr && r !== null && n.v !== Mn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (oa | Kn)) !== 0)
    return df(), n.v;
  Ua(r);
  try {
    n.f &= ~es, Af(n), t = Fu(n);
  } finally {
    Ua(a);
  }
  return t;
}
function mu(n) {
  var t = ni(n);
  if (!n.equals(t) && (n.wv = Iu(), (!Dt?.is_fork || n.deps === null) && (Dt !== null ? (Dt.capture(n, t, !0), Cl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    _n(n, En);
    return;
  }
  dr || (Aa !== null ? (oi() || Dt?.is_fork) && Aa.set(n, t) : ei(n));
}
function Rf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Wa(() => {
        t.ac.abort(uo), t.ac = null;
      }), t.fn !== null && (t.teardown = Kt), so(t, 0), li(t));
}
function _u(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Rs(t);
}
let ol = null, cs = null, Dt = null, Cl = null, Aa = null, Ll = null, to = !1, ll = !1, ms = null, To = null;
var Ni = 0;
let Pf = 1;
class Ar {
  id = Pf++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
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
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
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
  #g = [];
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
  #p = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    cs === null ? ol = cs = this : (cs.#t = this, this.#n = cs), cs = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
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
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#p.delete(t);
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
        _n(s, Tn), a(s);
      for (s of r.m)
        _n(s, Pa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ni++ > 1e3 && (this.#v(), Of());
    for (const c of this.#c)
      this.#u.delete(c), _n(c, Tn), this.schedule(c);
    for (const c of this.#u)
      _n(c, Pa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ms = [], r = [], s = To = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw yu(c), this.#_() || this.discard(), u;
      }
    if (Dt = null, s.length > 0) {
      var o = Ar.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ms = null, To = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        wu(c, u);
      s.length > 0 && /** @type {unknown} */
      Dt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Cl = this, Ii(r), Ii(a), Cl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Dt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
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
  #y(t, a, r) {
    t.f ^= En;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (_a | cr)) !== 0, i = l && (o & En) !== 0, c = i || (o & Kn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= En : (o & Es) !== 0 ? a.push(s) : go(s) && ((o & pa) !== 0 && this.#u.add(s), Rs(s));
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
  #b() {
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & On) !== 0 && (r.f & (Tn | Pa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & On) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ws | pa) && !this.async_deriveds.has(l) && (this.#u.delete(l), _n(l, Tn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), Dt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var a = 0; a < t.length; a += 1)
      vu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Mn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Er) === 0 && (this.current.set(t, [a, r]), Aa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Dt = this;
  }
  deactivate() {
    Dt = null, Aa = null;
  }
  flush() {
    try {
      ll = !0, Dt = this, this.#m();
    } finally {
      Ni = 0, Ll = null, ms = null, To = null, ll = !1, Dt = null, Aa = null, Jr.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Xs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let g = ol; g !== null; g = g.#t) {
      var t = g.id < this.id, a = [];
      for (const [h, [m, x]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && m !== r)
            g.current.set(h, [m, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const x = g.async_deriveds.get(h);
          x && m.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...g.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        g.current.get(h)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && g.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              g.unskip_effect(h, (m) => {
                (m.f & (pa | ws)) !== 0 ? g.schedule(m) : g.#h([m]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            bu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, m]) => {
            const x = this.current.get(h);
            return x ? x[0] !== m[0] || x[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (oa | Kn | Co)) === 0 && ai(h, u, i) && ((h.f & (ws | pa)) !== 0 ? (_n(h, Tn), g.schedule(h)) : g.#c.add(h));
          if (g.#s.length > 0 && !g.#d) {
            g.apply();
            for (var d of g.#s)
              g.#y(d, [], []);
            g.#s = [];
          }
          g.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#o += 1, t) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#o -= 1, t) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Ta(() => {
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
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= tu()).promise;
  }
  static ensure() {
    if (Dt === null) {
      const t = Dt = new Ar();
      !ll && !to && Ta(() => {
        t.#e || t.flush();
      });
    }
    return Dt;
  }
  apply() {
    {
      Aa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ll = t, t.b?.is_pending && (t.f & (Es | Jo | nu)) !== 0 && (t.f & ns) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ms !== null && a === Ft && (Wt === null || (Wt.f & On) === 0))
        return;
      if ((r & (cr | _a)) !== 0) {
        if ((r & En) === 0)
          return;
        a.f ^= En;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? ol = a : t.#t = a, a === null ? cs = t : a.#n = t, this.linked = !1;
    }
  }
}
function zf(n) {
  var t = to;
  to = !0;
  try {
    for (var a; ; ) {
      if (pf(), Dt === null)
        return (
          /** @type {T} */
          a
        );
      Dt.flush();
    }
  } finally {
    to = t;
  }
}
function Of() {
  try {
    Wd();
  } catch (n) {
    kr(n, Ll);
  }
}
let tr = null;
function Ii(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (oa | Kn)) === 0 && go(r) && (tr = /* @__PURE__ */ new Set(), Rs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && zu(r), tr?.size > 0)) {
        Jr.clear();
        for (const s of tr) {
          if ((s.f & (oa | Kn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            tr.has(l) && (tr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (oa | Kn)) === 0 && Rs(c);
          }
        }
        tr.clear();
      }
    }
    tr = null;
  }
}
function bu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & On) !== 0 ? bu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (ws | pa)) !== 0 && (o & Tn) === 0 && ai(s, t, r) && (_n(s, Tn), ri(
        /** @type {Effect} */
        s
      ));
    }
}
function ai(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Oo.call(t, s))
        return !0;
      if ((s.f & On) !== 0 && ai(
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
  return a.set(n, !1), !1;
}
function ri(n) {
  Dt.schedule(n);
}
function wu(n, t) {
  if (!((n.f & _a) !== 0 && (n.f & En) !== 0)) {
    (n.f & Tn) !== 0 ? t.d.push(n) : (n.f & Pa) !== 0 && t.m.push(n), _n(n, En);
    for (var a = n.first; a !== null; )
      wu(a, t), a = a.next;
  }
}
function yu(n) {
  _n(n, En);
  for (var t = n.first; t !== null; )
    yu(t), t = t.next;
}
let Io = /* @__PURE__ */ new Set();
const Jr = /* @__PURE__ */ new Map();
let xu = !1;
function ts(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: iu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Z(n, t) {
  const a = ts(n);
  return Lu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Cf(n, t = !1, a = !0) {
  const r = ts(n);
  return t || (r.equals = cu), r;
}
function b(n, t, a = !1) {
  Wt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ra || (Wt.f & Co) !== 0) && uu() && (Wt.f & (On | pa | ws | Co)) !== 0 && (Ya === null || !Ya.has(n)) && Vd();
  let r = a ? Ht(t) : t;
  return As(n, r, To);
}
function As(n, t, a = null) {
  if (!n.equals(t)) {
    Jr.set(n, dr ? t : n.v);
    var r = Ar.ensure();
    if (r.capture(n, t), (n.f & On) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Tn) !== 0 && ni(s), Aa === null && ei(s);
    }
    n.wv = Iu(), ku(n, Tn, a), Ft !== null && (Ft.f & En) !== 0 && (Ft.f & (_a | cr)) === 0 && (fa === null ? Wf([n]) : fa.push(n)), !r.is_fork && Io.size > 0 && !xu && Lf();
  }
  return t;
}
function Lf() {
  xu = !1;
  for (const n of Io) {
    (n.f & En) !== 0 && _n(n, Pa);
    let t;
    try {
      t = go(n);
    } catch {
      t = !0;
    }
    t && Rs(n);
  }
  Io.clear();
}
function si(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return b(n, a), r;
}
function no(n) {
  b(n, n.v + 1);
}
function ku(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Tn) === 0;
      if (c && _n(l, t), (i & Co) !== 0)
        Io.add(
          /** @type {Effect} */
          l
        );
      else if ((i & On) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Aa?.delete(u), (i & es) === 0 && (i & ma && (Ft === null || (Ft.f & Lo) === 0) && (l.f |= es), ku(u, Pa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & pa) !== 0 && tr !== null && tr.add(d), a !== null ? a.push(d) : ri(d);
      }
    }
}
function Ht(n) {
  if (typeof n != "object" || n === null || Tr in n)
    return n;
  const t = Ql(n);
  if (t !== eu && t !== Ld)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Vo(n), s = /* @__PURE__ */ Z(0), o = $r, l = (i) => {
    if ($r === o)
      return i();
    var c = Wt, u = $r;
    ba(null), ji(o);
    var d = i();
    return ba(c), ji(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Gd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ Z(u.value);
          return a.set(c, g), g;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Z(Mn));
            a.set(c, d), no(s);
          }
        } else
          b(u, Mn), no(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Tr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Mr(i, c)?.writable) && (d = l(() => {
          var m = Ht(g ? i[c] : Mn), x = /* @__PURE__ */ Z(m);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Mn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var g = a.get(c), h = g?.v;
          if (g !== void 0 && h !== Mn)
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
        if (c === Tr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Mn || Reflect.has(i, c);
        if (u !== void 0 || Ft !== null && (!d || Mr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Ht(i[c]) : Mn, m = /* @__PURE__ */ Z(h);
            return m;
          }), a.set(c, u));
          var g = e(u);
          if (g === Mn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), h = c in i;
        if (r && c === "length")
          for (var m = u; m < /** @type {Source<number>} */
          g.v; m += 1) {
            var x = a.get(m + "");
            x !== void 0 ? b(x, Mn) : m in i && (x = l(() => /* @__PURE__ */ Z(Mn)), a.set(m + "", x));
          }
        if (g === void 0)
          (!h || Mr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ Z(void 0)), b(g, Ht(u)), a.set(c, g));
        else {
          h = g.v !== Mn;
          var _ = l(() => Ht(u));
          b(g, _);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= k.v && b(k, M + 1);
          }
          no(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var h = a.get(g);
          return h === void 0 || h.v !== Mn;
        });
        for (var [u, d] of a)
          d.v !== Mn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Xd();
      }
    }
  );
}
function Di(n) {
  try {
    if (n !== null && typeof n == "object" && Tr in n)
      return n[Tr];
  } catch {
  }
  return n;
}
function Nf(n, t) {
  return Object.is(Di(n), Di(t));
}
var ln, Su, Mu, Eu, Tu;
function If() {
  if (ln === void 0) {
    ln = window, Su = document, Mu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Eu = Mr(t, "firstChild").get, Tu = Mr(t, "nextSibling").get, Oi(n) && (n[Pl] = void 0, n[ru] = null, n[zl] = void 0, n.__e = void 0), Oi(a) && (a[Ol] = void 0);
  }
}
function or(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function nr(n) {
  return (
    /** @type {TemplateNode | null} */
    Eu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function ho(n) {
  return (
    /** @type {TemplateNode | null} */
    Tu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ nr(n);
}
function Qe(n, t = !1) {
  {
    var a = /* @__PURE__ */ nr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ ho(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ ho(r);
  return r;
}
function Df(n) {
  n.textContent = "";
}
function Au() {
  return !1;
}
function Ff(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function jf(n) {
  Ft === null && (Wt === null && Ud(), Yd()), dr && qd();
}
function Bf(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function fr(n, t) {
  var a = Ft;
  a !== null && (a.f & Kn) !== 0 && (n |= Kn);
  var r = {
    ctx: Nn,
    deps: null,
    nodes: null,
    f: n | Tn | ma,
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
  Dt?.register_created_effect(r);
  var s = r;
  if ((n & Es) !== 0)
    ms !== null ? ms.push(r) : Ar.ensure().schedule(r);
  else if (t !== null) {
    try {
      Rs(r);
    } catch (l) {
      throw na(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Cs) === 0 && (s = s.first, (n & pa) !== 0 && (n & ur) !== 0 && s !== null && (s.f |= ur));
  }
  if (s !== null && (s.parent = a, a !== null && Bf(s, a), Wt !== null && (Wt.f & On) !== 0 && (n & cr) === 0)) {
    var o = (
      /** @type {Derived} */
      Wt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function oi() {
  return Wt !== null && !Ra;
}
function vo(n) {
  const t = fr(Jo, null);
  return _n(t, En), t.teardown = n, t;
}
function Pt(n) {
  jf();
  var t = (
    /** @type {Effect} */
    Ft.f
  ), a = !Wt && (t & _a) !== 0 && Nn !== null && !Nn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Nn
    );
    (r.e ??= []).push(n);
  } else
    return Ru(n);
}
function Ru(n) {
  return fr(Es | Dd, n);
}
function Hf(n) {
  Ar.ensure();
  const t = fr(cr | Cs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? Qr(t, () => {
      na(t), r(void 0);
    }) : (na(t), r(void 0));
  });
}
function Ls(n) {
  return fr(Es, n);
}
function qf(n) {
  return fr(ws | Cs, n);
}
function Qo(n, t = 0) {
  return fr(Jo | t, n);
}
function D(n, t = [], a = [], r = []) {
  Mf(r, t, a, (s) => {
    fr(Jo, () => {
      n(...s.map(e));
    });
  });
}
function Ns(n, t = 0) {
  var a = fr(pa | t, n);
  return a;
}
function va(n) {
  return fr(_a | Cs, n);
}
function Pu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = dr, r = Wt;
    Fi(!0), ba(null);
    try {
      t.call(null);
    } finally {
      Fi(a), ba(r);
    }
  }
}
function li(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Wa(() => {
      s.abort(uo);
    });
    var r = a.next;
    (a.f & cr) !== 0 ? a.parent = null : na(a, t), a = r;
  }
}
function Yf(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & _a) === 0 && na(t), t = a;
  }
}
function na(n, t = !0) {
  var a = !1;
  (t || (n.f & Id) !== 0) && n.nodes !== null && n.nodes.end !== null && (Uf(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Rl, li(n, t && !a), so(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Pu(n), n.f ^= Rl, n.f |= oa;
  var s = n.parent;
  s !== null && s.first !== null && zu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Uf(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ ho(n);
    n.remove(), n = a;
  }
}
function zu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function Qr(n, t, a = !0) {
  var r = [];
  Ou(n, r, !0);
  var s = () => {
    a && na(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Ou(n, t, a) {
  if ((n.f & Kn) === 0) {
    n.f ^= Kn;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & cr) === 0) {
        var l = (s.f & ur) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & _a) !== 0 && (n.f & pa) !== 0;
        Ou(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Do(n) {
  Cu(n, !0);
}
function Cu(n, t) {
  if ((n.f & Kn) !== 0) {
    n.f ^= Kn, (n.f & En) === 0 && (_n(n, Tn), Ar.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & ur) !== 0 || (a.f & _a) !== 0;
      Cu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function ii(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ ho(a);
      t.append(a), a = s;
    }
}
let Ao = !1, dr = !1;
function Fi(n) {
  dr = n;
}
let Wt = null, Ra = !1;
function ba(n) {
  Wt = n;
}
let Ft = null;
function Ua(n) {
  Ft = n;
}
let Ya = null;
function Lu(n) {
  Wt !== null && (Ya ??= /* @__PURE__ */ new Set()).add(n);
}
let ea = null, sa = 0, fa = null;
function Wf(n) {
  fa = n;
}
let Nu = 1, Vr = 0, $r = Vr;
function ji(n) {
  $r = n;
}
function Iu() {
  return ++Nu;
}
function go(n) {
  var t = n.f;
  if ((t & Tn) !== 0)
    return !0;
  if (t & On && (n.f &= ~es), (t & Pa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (go(
        /** @type {Derived} */
        o
      ) && mu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & ma) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Aa === null && _n(n, En);
  }
  return !1;
}
function Du(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ya !== null && Ya.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & On) !== 0 ? Du(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? _n(o, Tn) : (o.f & En) !== 0 && _n(o, Pa), ri(
        /** @type {Effect} */
        o
      ));
    }
}
function Fu(n) {
  var t = ea, a = sa, r = fa, s = Wt, o = Ya, l = Nn, i = Ra, c = $r, u = n.f;
  ea = /** @type {null | Value[]} */
  null, sa = 0, fa = null, Wt = (u & (_a | cr)) === 0 ? n : null, Ya = null, Ts(n.ctx), Ra = !1, $r = ++Vr, n.ac !== null && (Wa(() => {
    n.ac.abort(uo);
  }), n.ac = null);
  try {
    n.f |= Lo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= ns;
    var h = n.deps, m = Dt?.is_fork;
    if (ea !== null) {
      var x;
      if (m || so(n, sa), h !== null && sa > 0)
        for (h.length = sa + ea.length, x = 0; x < ea.length; x++)
          h[sa + x] = ea[x];
      else
        n.deps = h = ea;
      if (oi() && (n.f & ma) !== 0)
        for (x = sa; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !m && h !== null && sa < h.length && (so(n, sa), h.length = sa);
    if (uu() && fa !== null && !Ra && h !== null && (n.f & (On | Pa | Tn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      fa.length; x++)
        Du(
          fa[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (Vr++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = Vr;
      if (t !== null)
        for (const _ of t)
          _.rv = Vr;
      fa !== null && (r === null ? r = fa : r.push(.../** @type {Source[]} */
      fa));
    }
    return (n.f & Er) !== 0 && (n.f ^= Er), g;
  } catch (_) {
    return fu(_);
  } finally {
    n.f ^= Lo, ea = t, sa = a, fa = r, Wt = s, Ya = o, Ts(l), Ra = i, $r = c;
  }
}
function Kf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = zd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & On) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ea === null || !Oo.call(ea, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & ma) !== 0 && (o.f ^= ma, o.f &= ~es), o.v !== Mn && ei(o), o.ac !== null && Wa(() => {
      o.ac.abort(uo), o.ac = null, _n(o, Tn);
    }), Rf(o), so(o, 0);
  }
}
function so(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Kf(n, a[r]);
}
function Rs(n) {
  var t = n.f;
  if ((t & oa) === 0) {
    _n(n, En);
    var a = Ft, r = Ao;
    Ft = n, Ao = (t & (_a | cr)) === 0;
    try {
      (t & (pa | nu)) !== 0 ? Yf(n) : li(n), Pu(n);
      var s = Fu(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Nu;
      var o;
    } finally {
      Ao = r, Ft = a;
    }
  }
}
async function Rr() {
  await Promise.resolve(), zf();
}
function e(n) {
  var t = n.f, a = (t & On) !== 0;
  if (Wt !== null && !Ra) {
    var r = Ft !== null && (Ft.f & oa) !== 0;
    if (!r && (Ya === null || !Ya.has(n))) {
      var s = Wt.deps;
      if ((Wt.f & Lo) !== 0)
        n.rv < Vr && (n.rv = Vr, ea === null && s !== null && s[sa] === n ? sa++ : ea === null ? ea = [n] : ea.push(n));
      else {
        Wt.deps ??= [], Oo.call(Wt.deps, n) || Wt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Wt] : Oo.call(o, Wt) || o.push(Wt);
      }
    }
  }
  if (dr && Jr.has(n))
    return Jr.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (dr) {
      var i = l.v;
      return ((l.f & En) === 0 && l.reactions !== null || Bu(l)) && (i = ni(l)), Jr.set(l, i), i;
    }
    var c = (l.f & ma) === 0 && !Ra && Wt !== null && (Ao || (Wt.f & ma) !== 0), u = (l.f & ns) === 0;
    go(l) && (c && (l.f |= ma), mu(l)), c && !u && (_u(l), ju(l));
  }
  if (Aa?.has(n))
    return Aa.get(n);
  if ((n.f & Er) !== 0)
    throw n.v;
  return n.v;
}
function ju(n) {
  if (n.f |= ma, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & On) !== 0 && (t.f & ma) === 0 && (_u(
        /** @type {Derived} */
        t
      ), ju(
        /** @type {Derived} */
        t
      ));
}
function Bu(n) {
  if (n.v === Mn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (Jr.has(t) || (t.f & On) !== 0 && Bu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function fn(n) {
  var t = Ra;
  try {
    return Ra = !0, n();
  } finally {
    Ra = t;
  }
}
const Gf = ["touchstart", "touchmove"];
function Xf(n) {
  return Gf.includes(n);
}
const Vs = Symbol("events"), Hu = /* @__PURE__ */ new Set(), Nl = /* @__PURE__ */ new Set();
function qu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Il.call(t, o), !o.cancelBubble)
      return Wa(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ta(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Vf(n, t, a, r = {}) {
  var s = qu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function zt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = qu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && vo(() => {
    t.removeEventListener(n, l, o);
  });
}
function J(n, t, a) {
  (t[Vs] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    Hu.add(n[t]);
  for (var a of Nl)
    a(n);
}
let Bi = null;
function Il(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Bi = n;
  var l = 0, i = Bi === n && n[Vs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[Vs] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Od(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Wt, g = Ft;
    ba(null), Ua(null);
    try {
      for (var h, m = []; o !== null && o !== t; ) {
        try {
          var x = o[Vs]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (_) {
          h ? m.push(_) : h = _;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let _ of m)
          queueMicrotask(() => {
            throw _;
          });
        throw h;
      }
    } finally {
      n[Vs] = t, delete n.currentTarget, ba(d), Ua(g);
    }
  }
}
const Zf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Jf(n) {
  return (
    /** @type {string} */
    Zf?.createHTML(n) ?? n
  );
}
function Yu(n) {
  var t = Ff("template");
  return t.innerHTML = Jf(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ps(n, t) {
  var a = (
    /** @type {Effect} */
    Ft
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(n, t) {
  var a = (t & lu) !== 0, r = (t & cf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = Yu(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ nr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Mu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ nr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ps(i, c);
    } else
      Ps(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Qf(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & lu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Yu(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ nr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ nr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ nr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ nr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ nr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ps(d, g);
    } else
      Ps(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Dn(n, t) {
  return /* @__PURE__ */ Qf(n, t, "svg");
}
function un(n = "") {
  {
    var t = or(n + "");
    return Ps(t, t), t;
  }
}
function ta() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = or();
  return n.append(t, a), Ps(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Dl = !0;
function j(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Ol] ??= n.nodeValue) && (n[Ol] = a, n.nodeValue = `${a}`);
}
function $f(n, t) {
  return eh(n, t);
}
const _o = /* @__PURE__ */ new Map();
function eh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  If();
  var c = void 0, u = Hf(() => {
    var d = a ?? t.appendChild(or());
    kf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        Lt({});
        var x = (
          /** @type {ComponentContext} */
          Nn
        );
        o && (x.c = o), s && (r.$$events = s), Dl = l, c = n(m, r) || {}, Dl = !0, Nt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (m) => {
      for (var x = 0; x < m.length; x++) {
        var _ = m[x];
        if (!g.has(_)) {
          g.add(_);
          var p = Xf(_);
          for (const P of [t, document]) {
            var k = _o.get(P);
            k === void 0 && (k = /* @__PURE__ */ new Map(), _o.set(P, k));
            var M = k.get(_);
            M === void 0 ? (P.addEventListener(_, Il, { passive: p }), k.set(_, 1)) : k.set(_, M + 1);
          }
        }
      }
    };
    return h(Zo(Hu)), Nl.add(h), () => {
      for (var m of g)
        for (const p of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            _o.get(p)
          ), _ = (
            /** @type {number} */
            x.get(m)
          );
          --_ == 0 ? (p.removeEventListener(m, Il), x.delete(m), x.size === 0 && _o.delete(p)) : x.set(m, _);
        }
      Nl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return th.set(c, u), c;
}
let th = /* @__PURE__ */ new WeakMap();
class $o {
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
  #n = /* @__PURE__ */ new Map();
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
  #o = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(a);
      if (r)
        Do(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Do(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (na(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            ii(l, u), u.append(or()), this.#t.set(o, { effect: l, fragment: u });
          } else
            na(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Qr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (na(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Dt
    ), s = Au();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = or();
        o.append(l), this.#t.set(t, {
          effect: va(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          va(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function K(n, t, a = !1) {
  var r = new $o(n), s = a ? ur : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ns(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const nh = Symbol("NaN");
function oo(n, t, a) {
  var r = new $o(n);
  Ns(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    nh), r.ensure(s, a);
  });
}
function Ea(n, t) {
  return t;
}
function ah(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    Qr(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Fl(n, Zo(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Df(d), d.append(u), n.items.clear();
    }
    Fl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Fl(n, t, a = !0) {
  var r;
  if (n.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of n.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          n.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= qa;
      const l = document.createDocumentFragment();
      ii(o, l);
    } else
      na(t[s], a);
  }
}
var Hi;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & ou) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(or());
  }
  var d = null, g = /* @__PURE__ */ fo(() => {
    var P = a();
    return (
      /** @type {V[]} */
      Vo(P) ? P : P == null ? [] : Zo(P)
    );
  }), h, m = /* @__PURE__ */ new Map(), x = !0;
  function _(P) {
    (M.effect.f & oa) === 0 && (M.pending.delete(P), M.fallback = d, rh(M, h, l, t, r), d !== null && (h.length === 0 ? (d.f & qa) === 0 ? Do(d) : (d.f ^= qa, Zs(d, null, l)) : Qr(d, () => {
      d = null;
    })));
  }
  function p(P) {
    M.pending.delete(P);
  }
  var k = Ns(() => {
    h = /** @type {V[]} */
    e(g);
    for (var P = h.length, O = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      Dt
    ), A = Au(), z = 0; z < P; z += 1) {
      var B = h[z], F = r(B, z), S = x ? null : i.get(F);
      S ? (S.v && As(S.v, B), S.i && As(S.i, z), A && N.unskip_effect(S.e)) : (S = sh(
        i,
        x ? l : Hi ??= or(),
        B,
        F,
        z,
        s,
        t,
        a
      ), x || (S.e.f |= qa), i.set(F, S)), O.add(F);
    }
    if (P === 0 && o && !d && (x ? d = va(() => o(l)) : (d = va(() => o(Hi ??= or())), d.f |= qa)), P > O.size && Hd(), !x)
      if (m.set(N, O), A) {
        for (const [C, L] of i)
          O.has(C) || N.skip_effect(L.e);
        N.oncommit(_), N.ondiscard(p);
      } else
        _(N);
    e(g);
  }), M = { effect: k, items: i, pending: m, outrogroups: null, fallback: d };
  x = !1;
}
function Ys(n) {
  for (; n !== null && (n.f & _a) === 0; )
    n = n.next;
  return n;
}
function rh(n, t, a, r, s) {
  var o = (r & $d) !== 0, l = t.length, i = n.items, c = Ys(n.effect.first), u, d = null, g, h = [], m = [], x, _, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], _ = s(x, k), p = /** @type {EachItem} */
      i.get(_).e, (p.f & qa) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], _ = s(x, k), p = /** @type {EachItem} */
    i.get(_).e, n.outrogroups !== null)
      for (const S of n.outrogroups)
        S.pending.delete(p), S.done.delete(p);
    if ((p.f & Kn) !== 0 && (Do(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & qa) !== 0)
      if (p.f ^= qa, p === c)
        Zs(p, null, a);
      else {
        var M = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), wr(n, d, p), wr(n, p, M), Zs(p, M, a), d = p, h = [], m = [], c = Ys(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < m.length) {
          var P = m[0], O;
          d = P.prev;
          var N = h[0], A = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            Zs(h[O], P, a);
          for (O = 0; O < m.length; O += 1)
            u.delete(m[O]);
          wr(n, N.prev, A.next), wr(n, d, N), wr(n, A, P), c = P, d = A, k -= 1, h = [], m = [];
        } else
          u.delete(p), Zs(p, c, a), wr(n, p.prev, p.next), wr(n, p, d === null ? n.effect.first : d.next), wr(n, d, p), d = p;
        continue;
      }
      for (h = [], m = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = Ys(c.next);
      if (c === null)
        continue;
    }
    (p.f & qa) === 0 && h.push(p), d = p, c = Ys(p.next);
  }
  if (n.outrogroups !== null) {
    for (const S of n.outrogroups)
      S.pending.size === 0 && (Fl(n, Zo(S.done)), n.outrogroups?.delete(S));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Kn) === 0 && z.push(p);
    for (; c !== null; )
      (c.f & Kn) === 0 && c !== n.fallback && z.push(c), c = Ys(c.next);
    var B = z.length;
    if (B > 0) {
      var F = (r & ou) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < B; k += 1)
          z[k].nodes?.a?.measure();
        for (k = 0; k < B; k += 1)
          z[k].nodes?.a?.fix();
      }
      ah(n, z, F);
    }
  }
  o && Ta(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function sh(n, t, a, r, s, o, l, i) {
  var c = (l & Jd) !== 0 ? (l & ef) === 0 ? /* @__PURE__ */ Cf(a, !1, !1) : ts(a) : null, u = (l & Qd) !== 0 ? ts(s) : null;
  return {
    v: c,
    i: u,
    e: va(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function Zs(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ho(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function wr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function po(n, t, ...a) {
  var r = new $o(n);
  Ns(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, ur);
}
function oh(n, t, a) {
  var r = new $o(n);
  Ns(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, ur);
}
const lh = () => performance.now(), ar = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => lh(),
  tasks: /* @__PURE__ */ new Set()
};
function Uu() {
  const n = ar.now();
  ar.tasks.forEach((t) => {
    t.c(n) || (ar.tasks.delete(t), t.f());
  }), ar.tasks.size !== 0 && ar.tick(Uu);
}
function ih(n) {
  let t;
  return ar.tasks.size === 0 && ar.tick(Uu), {
    promise: new Promise((a) => {
      ar.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      ar.tasks.delete(t);
    }
  };
}
function bo(n, t) {
  Wa(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function ch(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function qi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = ch(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const uh = (n) => n;
function dh(n, t, a) {
  var r = (
    /** @type {Effect} */
    Ft
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = Fo(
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
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: g } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = g;
          var m = n.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var x = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            h.transform = h.transform ? `${h.transform} ${x}` : x;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function za(n, t, a, r) {
  var s = (n & sf) !== 0, o = (n & of) !== 0, l = s && o, i = (n & lf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, m;
  function x() {
    return Wa(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || h?.abort(), h = Fo(
        t,
        x(),
        m,
        1,
        () => {
          bo(t, "introstart");
        },
        () => {
          bo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(P) {
      if (!o) {
        P?.(), u = void 0;
        return;
      }
      t.inert = !0, m = Fo(
        t,
        x(),
        h,
        0,
        () => {
          bo(t, "outrostart");
        },
        () => {
          bo(t, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ft
  );
  if ((p.nodes.t ??= []).push(_), s && Dl) {
    var k = i;
    if (!k) {
      for (var M = (
        /** @type {Effect | null} */
        p.parent
      ); M && (M.f & ur) !== 0; )
        for (; (M = M.parent) && (M.f & pa) === 0; )
          ;
      k = !M || (M.f & ns) !== 0;
    }
    k && Ls(() => {
      fn(() => _.in());
    });
  }
}
function Fo(n, t, a, r, s, o) {
  var l = r === 1;
  if (ps(t)) {
    var i, c = !1;
    return Ta(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Fo(n, k, a, r, s, o);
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
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Kt,
      deactivate: Kt,
      reset: Kt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: h = uh } = t;
  var m = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = qi(d(0, 1));
    m.push(x, x);
  }
  var _ = () => 1 - r, p = n.animate(m, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - k, P = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), O = [];
    if (P > 0) {
      var N = !1;
      if (d)
        for (var A = Math.ceil(P / 16.666666666666668), z = 0; z <= A; z += 1) {
          var B = k + M * h(z / A), F = qi(d(B, 1 - B));
          O.push(F), N ||= F.overflow === "hidden";
        }
      N && (n.style.overflow = "hidden"), _ = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + M * h(S / P);
      }, g && ih(() => {
        if (p.playState !== "running") return !1;
        var S = _();
        return g(S, 1 - S), !0;
      });
    }
    p = n.animate(O, { duration: P, fill: "forwards" }), p.onfinish = () => {
      _ = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Kt);
    },
    deactivate: () => {
      o = Kt;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => _()
  };
}
function bn(n, t, a) {
  Ls(() => {
    var r = fn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Wu(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = Wu(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function fh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = Wu(n)) && (r && (r += " "), r += t);
  return r;
}
function el(n) {
  return typeof n == "object" ? fh(n) : n ?? "";
}
const Yi = [...` 	
\r\f \v\uFEFF`];
function hh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Yi.includes(r[l - 1])) && (i === r.length || Yi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Ui(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function vh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Ui(r)), s && (a += Ui(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ve(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Pl]
  );
  if (l !== a || l === void 0) {
    var i = hh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Pl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function il(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function qt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[zl]
  );
  if (s !== t) {
    var o = vh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[zl] = t;
  } else r && (Array.isArray(r) ? (il(n, a?.[0], r[0]), il(n, a?.[1], r[1], "important")) : il(n, a, r));
  return r;
}
function Js(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Vo(t))
      return ff();
    for (var r of n.options)
      r.selected = t.includes(Wi(r));
    return;
  }
  for (r of n.options) {
    var s = Wi(r);
    if (Nf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function wo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && Js(n, n.__value);
  });
  t.observe(n, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), vo(() => {
    t.disconnect();
  });
}
function Wi(n) {
  return "__value" in n ? n.__value : n.value;
}
const gh = Symbol("is custom element"), ph = Symbol("is html"), mh = jd ? "progress" : "PROGRESS";
function rr(n, t) {
  var a = ci(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== mh) || (n.value = t ?? "");
}
function _h(n, t) {
  var a = ci(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function he(n, t, a, r) {
  var s = ci(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Fd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && bh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function ci(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[ru] ??= {
      [gh]: n.nodeName.includes("-"),
      [ph]: n.namespaceURI === uf
    }
  );
}
var Ki = /* @__PURE__ */ new Map();
function bh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Ki.get(t);
  if (a) return a;
  Ki.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Cd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Ql(s);
  }
  return a;
}
function lo(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  yf(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = cl(n) ? ul(o) : o, a(o), Dt !== null && r.add(Dt), await Rr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  fn(t) == null && n.value && (a(cl(n) ? ul(n.value) : n.value), Dt !== null && r.add(Dt)), Qo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Dt
      );
      if (r.has(o))
        return;
    }
    cl(n) && s === ul(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function cl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function ul(n) {
  return n === "" ? null : +n;
}
class ui {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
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
    return r.add(a), this.#e.set(t, r), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          ui.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var wh = /* @__PURE__ */ new ui({
  box: "border-box"
});
function Pr(n, t, a) {
  var r = wh.observe(n, () => a(n[t]));
  Ls(() => (fn(() => a(n[t])), r));
}
function dl(n, t) {
  return n === t || n?.[Tr] === t;
}
function In(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Nn.r
  ), o = (
    /** @type {Effect} */
    Ft
  );
  return Ls(() => {
    var l, i;
    return Qo(() => {
      l = i, i = [], fn(() => {
        dl(a(...i), n) || (t(n, ...i), l && dl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Rl; )
        c = c.parent;
      const u = () => {
        i && dl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function yh(n, t, a = t) {
  var r = n === "x", s = () => Wa(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Qo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ls(s), vo(() => {
    removeEventListener("scroll", s);
  });
}
function Ku(n, t) {
  wf(window, ["resize"], () => Wa(() => t(window[n])));
}
const xh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ps(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      ps(s) && (s = s());
      const o = Mr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ps(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Mr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Tr || t === au) return !1;
    for (let a of n.props)
      if (ps(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (ps(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function kh(...n) {
  return new Proxy({ props: n }, xh);
}
function se(n, t, a, r) {
  var s = !0, o = (a & af) !== 0, l = (a & rf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ro(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? fn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = Tr in n || au in n;
    g = Mr(n, t)?.set ?? (h && t in n ? (O) => n[t] = O : void 0);
  }
  var m, x = !1;
  o ? [m, x] = _f(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), g && (Kd(), g(m)));
  var _;
  if (_ = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & nf) === 0)
    return _;
  if (g) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, N) {
        return arguments.length > 0 ? ((!N || p || x) && g(N ? _() : O), O) : _();
      })
    );
  }
  var k = !1, M = ((a & tf) !== 0 ? ro : fo)(() => (k = !1, _()));
  o && e(M);
  var P = (
    /** @type {Effect} */
    Ft
  );
  return (
    /** @type {() => V} */
    (function(O, N) {
      if (arguments.length > 0) {
        const A = N ? e(M) : o ? Ht(O) : O;
        return b(M, A), k = !0, i !== void 0 && (i = A), O;
      }
      return dr && k || (P.f & oa) !== 0 ? M.v : e(M);
    })
  );
}
function hn(n) {
  Nn === null && su(), Pt(() => {
    const t = fn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Sh(n) {
  Nn === null && su(), hn(() => () => fn(n));
}
const Mh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Mh);
const Eh = "X-Keep", Th = "X-Stay", tl = 1 / 0, di = (n) => n === tl ? "full" : String(n), Ah = (n) => n === "full" ? tl : Number(n), Rh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Ph(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function zh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Oh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: tl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Ch(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const ys = [768, 1536], Gu = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, Gi = globalThis.document?.documentElement.dataset.hosted === "out", fi = /* @__PURE__ */ new Set();
function Lh(n = []) {
  for (const t of n) fi.add(t);
}
const hi = (n, t) => `/${n}/${t}.webp${fi.has(t) ? "?hidden" : ""}`, _s = (n, t = mn) => t ? `/p/384/${n}` : hi("t", n), Xi = (n, t = mn) => t ? `/p/160/${n}` : hi("t", n), Wr = (n) => ys.find((t) => n * Gu <= t) ?? ys[ys.length - 1], jo = (n, t = 1 / 0, a = mn) => a ? `/p/${Wr(t)}/${n}` : hi(Wr(t) === ys[0] ? "m" : "d", n), Xu = ys[ys.length - 1], Nh = (n) => n * Gu > Xu, Ih = (n, t = mn) => t ? `/p/full/${n}` : `/x/${n}.avif${fi.has(n) ? "?hidden" : ""}`;
function Dh(n) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(n))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
const jl = (n, t = {}) => n + Dh(t);
async function ra(n, t = {}) {
  const a = await fetch(jl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Lh(r.hidden), r;
}
async function Ha(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function Vi(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Zt = {
  // --- reads
  photos: (n) => ra("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ra("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ra("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ra("/api/triage/counts", { ...Vi(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ra("/api/triage/files"),
  screen: (n, t = {}) => ra("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ra("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ra("/api/triage/page", { ...Vi(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ra("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => Ha("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => Ha("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => Ha("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => Ha("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ra("/api/people"),
  faces: (n) => ra("/api/people/faces", n),
  name: (n) => Ha("/api/people", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ra("/api/out", n),
  hide: (n, t) => Ha("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => Ha("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => Ha("/api/take-out", { photos: n, out: t }),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Th]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => Ha("/api/reveal", { id: n }),
  revealOrigin: (n) => Ha("/api/reveal", { origin: n }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const n = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await n.json().catch(() => ({}));
    if (n.status !== 202 && n.status !== 409)
      throw new Error(`/api/triage/rebuild ${n.status}`);
    return t;
  },
  rebuildStatus: () => ra("/api/triage/rebuild")
};
function Fh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Vu(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const Zi = ["B", "KB", "MB", "GB", "TB"];
function Bn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < Zi.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Zi[a]}`;
}
function xt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [jh, Bh] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function lr(n, t = "long") {
  return (t === "long" ? jh : Bh).format(nl(n));
}
const Hh = new Intl.DateTimeFormat(void 0, { month: "long" }), vi = new Intl.DateTimeFormat(void 0, { month: "short" }), qh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Zu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function nl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Yh(n) {
  return n ? { name: vi.format(nl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Uh(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = nl(n);
  return {
    month: vi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Zu.format(a)
  };
}
function Wh(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = nl(n), s = n.slice(0, 4), o = qh.format(r), l = Zu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Hh : vi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const gi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Ju = "photos.days";
function Kh() {
  const n = localStorage.getItem(Ju);
  return gi.some(({ value: t }) => t === n) ? n : "above";
}
function Gh(n) {
  return localStorage.setItem(Ju, n), n;
}
async function $a(n, t) {
  let a;
  try {
    a = await fetch(`/api/import${n}`, t === void 0 ? {} : {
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
const Ji = 2e3, ha = {
  status: () => $a(""),
  drives: () => $a("/drives"),
  shots: () => $a("/shots"),
  pick: () => $a("/pick", {}),
  scan: (n) => $a("/scan", n === void 0 ? {} : { source: n }),
  add: () => $a("/add", {}),
  stop: () => $a("/stop", {}),
  drop: () => $a("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Ji)
      await $a("/choose", { [n]: t.slice(a, a + Ji) });
  }
}, Bl = (n) => `/api/import/t/${n.s}.webp`, Xh = (n) => `/api/import/p/${n.s}.webp`, Vh = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Bo = (n) => Vh[n.hint], Qu = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Hl = (n) => n ? lr(n) : "No reliable date";
function Zh(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function al(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ql = (n, t, a = t + "s") => `${xt(n)} ${n === 1 ? t : a}`, Yl = (n, t) => [n && ql(n, "photo"), t && ql(t, "video")].filter(Boolean).join(" and "), Ul = "http://www.w3.org/2000/svg", Kr = {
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
}, sr = {
  ...Kr,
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
}, Jh = [
  { dark: "tint", light: "tintLight", base: Kr },
  { dark: "sheet", light: "sheetLight", base: sr },
  { dark: "control", light: "controlLight", base: sr },
  { dark: "ink", light: "inkLight", base: sr },
  { dark: "tally", light: "tallyLight", base: sr },
  { dark: "tallyInk", light: "tallyInkLight", base: sr }
], Wl = /* @__PURE__ */ new Set();
let ga = { ...sr };
function Qh() {
  return ga;
}
function fl(n) {
  ga = tv(n), pi();
  for (const t of Wl) t(ga);
  return ga;
}
function $h(n) {
  return Wl.add(n), () => Wl.delete(n);
}
function Qs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function ev(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Pn(Qs(n.r, t.r), 0, 255),
    g: Pn(Qs(n.g, t.g), 0, 255),
    b: Pn(Qs(n.b, t.b), 0, 255),
    a: Pn(Qs(n.a, t.a), 0, 1)
  };
}
function tv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(sr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = ev(t[r], s) : a[r] = Qs(t[r], s);
  return a;
}
function da({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${pn(r, 3)})`;
}
function pn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function Qi(n, t) {
  const a = 0.4 + Pn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Pn(t, 0, 100) / 100) };
}
function $i(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Pn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Pn(o ** (0.1 + Pn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const nv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function av(n, t, a) {
  const r = Pn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let m = 0; m <= u; m++) {
    const x = m / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], h = (m, x, _, p) => {
    let k = Math.atan2(m, -x);
    k < 0 && (k += Math.PI * 2);
    let M = Math.atan2(p, _);
    M < 0 && (M += Math.PI * 2);
    const P = pn($i(M, a), 3);
    g.push(`rgba(255, 255, 255, ${P}) ${pn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, x, _] of nv)
    for (let p = 0; p <= u; p++) {
      const [k, M] = d[_ ? u - p : p];
      h(m * (i + k), x * (c + M), m * k ** (r - 1), -x * M ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${pn($i(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function pi() {
  const n = ga, t = document.documentElement.style, a = Qi(n.refFresnelRange, n.refFresnelHardness), r = Qi(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${pn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${pn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", da(n.tint)), t.setProperty("--glass-tint-light", da(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", da(n.sheet)), t.setProperty("--glass-tint-sheet-light", da(n.sheetLight)), t.setProperty("--glass-ctl-dark", da(n.control)), t.setProperty("--glass-ctl-light", da(n.controlLight)), t.setProperty("--glass-text-dark", da(n.ink)), t.setProperty("--glass-text-light", da(n.inkLight)), t.setProperty("--glass-tint-tally-dark", da(n.tally)), t.setProperty("--glass-tint-tally-light", da(n.tallyLight)), t.setProperty("--glass-text-tally-dark", da(n.tallyInk)), t.setProperty("--glass-text-tally-light", da(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${pn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${pn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${pn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${pn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${pn(n.shadowX)}px ${pn(-n.shadowY)}px ${pn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(pn(Pn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${pn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(pn(Math.log2(Pn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${pn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${pn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${pn(Pn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${pn(r.width)}px`), t.setProperty("--glass-glare-blur", `${pn(r.blur)}px`);
}
function Pn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function rv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const sv = 0.75;
function ov(n, t, a) {
  const r = n / 2, s = t / 2, o = Pn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, m) => rv(h - r, m - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, x = Math.asin(Pn(m * m, 0, 1)), _ = Math.asin(Pn(Math.sin(x) / c, 0, 1));
    g[h] = Math.tan(x - _) * i;
  }
  return (h, m) => {
    const x = Math.max(-u(h, m), sv);
    if (x >= i) return null;
    const _ = g[Math.round(x / i * d)];
    if (_ === 0) return null;
    const p = 0.75, k = u(h + p, m) - u(h - p, m), M = u(h, m + p) - u(h, m - p), P = Math.hypot(k, M);
    if (P === 0) return null;
    const O = -_ / P;
    return { dx: k * O, dy: M * O };
  };
}
function lv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let _ = 0; _ < o; _++)
    for (let p = 0; p < s; p++) {
      const k = r((p + 0.5) / a, (_ + 0.5) / a);
      if (!k) continue;
      const M = _ * s + p;
      g[M] = k.dx, h[M] = k.dy;
      const P = Math.hypot(k.dx, k.dy);
      P > m && (m = P);
    }
  const x = m > 0 ? 127 / m : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + Pn(Math.round(g[_] * x), -127, 127), u[p + 1] = 128 + Pn(Math.round(h[_] * x), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const hl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function vl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${pn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const iv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let us = null, cv = 0;
function uv() {
  if (us) return us;
  const n = document.createElementNS(Ul, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), us = document.createElementNS(Ul, "defs"), n.appendChild(us), document.body.appendChild(n), us.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${iv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, us;
}
function wn(n) {
  const t = `glass-refract-${++cv}`, a = document.createElementNS(Ul, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), uv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", ga.blurEdge ? "" : d), n.style.setProperty("--glass-post", ga.blurEdge ? d : "");
  }
  function m() {
    const N = getComputedStyle(n), A = N.borderTopLeftRadius, z = Number.parseFloat(N.getPropertyValue("--glass-roundness"));
    return {
      ...ga,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : ga.shapeRadius,
      shapeRoundness: z ? 2 ** z : ga.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", av(r, s, m()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const N = m(), A = lv(r, s, o, ov(r, s, N)), z = N.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + vl(A.scale * (1 + z), hl[0], "r") + vl(A.scale, hl[1], "g") + vl(A.scale * (1 - z), hl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const B = getComputedStyle(n).backdropFilter.includes("url(");
    B || (d = "", h()), n.classList.toggle("bends", B), u = c.map((F) => ga[F]).join(" ");
  }
  function p() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const k = new ResizeObserver(([N]) => {
    const A = N.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(N.contentRect.width), h: Math.round(N.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, x(), p());
  });
  k.observe(n);
  let M = null;
  function P() {
    M?.removeEventListener("change", P), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", P), p();
  }
  P();
  const O = $h(() => {
    x(), c.map((N) => ga[N]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), M.removeEventListener("change", P), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var dv = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), fv = /* @__PURE__ */ E("<section><!> <!></section>");
function mi(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = fv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = dv(), g = f(d);
      D(() => j(g, a())), y(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  po(c, () => t.children), bn(s, (u) => wn?.(u)), D(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var hv = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), vv = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), gv = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), pv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), mv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), _v = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), bv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), wv = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), yv = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), xv = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function kv(n, t) {
  Lt(t, !0);
  const a = (i) => {
    var c = hv(), u = f(c);
    D(
      (d) => {
        he(c, "title", t.batch.source), j(u, d);
      },
      [() => al(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => t.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      Yl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Bn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && xt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && xt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && xt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && xt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && xt(e(s))
    ]
  ].filter((i) => i[1]));
  mi(n, {
    middle: !0,
    children: (i, c) => {
      var u = xv(), d = Qe(u);
      let g;
      var h = v(f(d));
      {
        var m = (B) => {
          var F = vv();
          y(B, F);
        }, x = (B) => {
          var F = gv();
          y(B, F);
        };
        K(h, (B) => {
          e(r).complete ? B(m) : B(x, -1);
        });
      }
      var _ = v(d, 2);
      {
        var p = (B) => {
          var F = pv(), S = v(Qe(F), 2), C = v(f(S));
          a(C), y(B, F);
        }, k = (B) => {
          var F = mv(), S = v(Qe(F), 2), C = f(S);
          a(C), y(B, F);
        }, M = (B) => {
          var F = wv(), S = v(Qe(F), 2), C = f(S), L = v(C);
          a(L);
          var q = v(L), W = v(S, 2), ue = f(W);
          St(ue, 17, () => e(r).problems, (de) => de.name + de.why, (de, ge) => {
            var U = _v(), V = f(U), re = f(V), X = v(V, 2), Me = f(X);
            D(() => {
              j(re, e(ge).name), j(Me, e(ge).why);
            }), y(de, U);
          });
          var ae = v(ue, 2);
          {
            var $ = (de) => {
              var ge = bv(), U = f(ge);
              D((V) => j(U, `and ${V ?? ""} more`), [
                () => xt(e(r).problem_count - e(r).problems.length)
              ]), y(de, ge);
            };
            K(ae, (de) => {
              e(r).problem_count > e(r).problems.length && de($);
            });
          }
          D(
            (de) => {
              j(C, `${de ?? ""} in `), j(q, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ql(e(r).problem_count, "file")]
          ), y(B, F);
        };
        K(_, (B) => {
          e(r).complete ? B(p) : e(r).checked ? B(M, -1) : B(k, 1);
        });
      }
      var P = v(_, 2);
      St(P, 21, () => e(l), ([B, F]) => B, (B, F) => {
        var S = /* @__PURE__ */ Y(() => Zr(e(F), 2));
        let C = () => e(S)[0], L = () => e(S)[1];
        var q = yv(), W = f(q), ue = f(W), ae = v(W), $ = f(ae);
        D(() => {
          j(ue, C()), j($, L());
        }), y(B, q);
      });
      var O = v(P, 2), N = f(O), A = v(N, 2), z = f(A);
      D(() => {
        g = Ve(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), j(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", N, function(...B) {
        t.onread?.apply(this, B);
      }), J("click", A, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Nt();
}
jt(["click"]);
function io(n) {
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Sv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function _i(n) {
  const t = (
    /** @type {HTMLElement} */
    n.target
  ), a = (
    /** @type {HTMLElement} */
    n.currentTarget
  );
  if (t instanceof HTMLInputElement && n.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = Us(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Sv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Us(d)[Us(d).indexOf(t) + u];
    else if (d) {
      const g = Us(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], m = h ? Us(h) : [];
      i = m.find((x) => x.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Us(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ho(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function qo(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Mv = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Ev = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function bi(n, t) {
  Lt(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(0);
  Pt(() => {
    b(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), hn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), hn(() => io(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Ev();
  zt("pointerdown", ln, (d) => e(s) && !e(s).contains(d.target) && r()()), zt("scroll", ln, () => r()()), zt("blur", ln, () => r()()), zt("keydown", ln, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, g) => {
    var h = Mv(), m = f(h), x = f(m);
    D(() => j(x, e(g).label)), J("click", h, () => i(e(g))), y(d, h);
  }), In(c, (d) => b(s, d), () => e(s)), bn(c, (d) => wn?.(d)), D(() => u = qt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    _i?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), za(1, c, () => Ho, () => ({ duration: 140 })), za(2, c, () => Ho, () => ({ duration: 90 })), y(n, c), Nt();
}
jt(["keydown", "contextmenu", "click"]);
var Tv = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), Av = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function gl(n, t) {
  Lt(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ Z(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Av(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  po(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var k = Tv(), M = f(k);
      D(() => j(M, a())), J("click", k, function(...P) {
        t.onno?.apply(this, P);
      }), y(p, k);
    };
    K(g, (p) => {
      a() && p(h);
    });
  }
  var m = v(g, 2);
  let x;
  var _ = f(m);
  bn(o, (p) => wn?.(p)), In(o, (p) => b(s, p), () => e(s)), D(() => {
    he(o, "aria-label", t.title), j(c, t.title), x = Ve(m, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), j(_, t.yes);
  }), zt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), J("click", o, (p) => p.target === e(s) && t.onno()), J("keydown", o, (p) => p.stopPropagation()), J("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), y(n, o), Nt();
}
jt(["click", "keydown"]);
const Hr = 236, Rv = 300, bs = 6, Ro = 8, Kl = 12, Pv = 42, ec = 58, $u = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function ed(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Qu(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function zv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = tc(a, s, r, t)), s = [];
  }, l = ed(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: ec, indices: u }), r += ec;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (qr([g], t) < Hr * 0.8) {
        o();
        const x = [[]];
        for (const p of d.items)
          qr([{ unit: d, items: x.at(-1) }], t) <= Hr && x.push([]), x.at(-1).push(p);
        const _ = qr([{ unit: d, items: x[0] }], t);
        x.forEach((p, k) => {
          const M = k === x.length - 1;
          r = tc(a, [{ unit: d, items: p, first: !k, last: M }], r, t, _);
        });
        continue;
      }
      const h = qr(s, t), m = qr([...s, g], t);
      s.length && m < Hr && Hr / m > h / Hr && o(), s.push(g), qr(s, t) <= Hr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const xs = (n) => n.unit.items.length > 1;
function td(n, t) {
  return xs(n) || xs(t) ? Kl : bs;
}
function qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= bs * (s.items.length - 1) + (xs(s) ? Ro * 2 : 0), o && (a -= td(n[o - 1], s));
    for (const l of s.items) r += $u(l);
  }), r ? a / r : 1 / 0;
}
function tc(n, t, a, r, s = 0) {
  const o = qr(t, r), l = s ? Math.min(o, s) : o <= Rv ? o : Hr, i = Math.round(l), c = t.some(xs), { first: u, last: d } = t[0], g = c && u ? Pv : 0, h = d ? Ro : bs;
  c && n.at(-1)?.panels?.length === 0 && (a += Kl - bs);
  const m = [], x = [];
  let _ = 0;
  t.forEach((k, M) => {
    M && (_ += td(t[M - 1], k));
    const P = Math.round(_);
    if (xs(k) && (_ += Ro), k.items.forEach((O, N) => {
      N && (_ += bs);
      const A = Math.round(_);
      _ += $u(O) * l, m.push({ index: O.index, twin: O.twin, x: A, y: g, w: Math.round(_) - A, h: i });
    }), xs(k)) {
      _ += Ro;
      const { g: O, size: N } = k.unit, A = s ? r : Math.round(_) - P;
      x.push({ g: O, size: N, x: P, w: A, h: g + i + h, label: u, last: d });
    }
  });
  const p = g + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: m, panels: x }), a + p + (c ? d ? Kl : 0 : bs);
}
function Ov(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Cv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function pl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Po = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function nd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Lv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function nc(n, t, a, r = nd(t)) {
  const s = t.filter((l) => Po[n].has(l, r, a)), o = ed(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Nv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function wi(n) {
  try {
    const t = Uint8Array.from(atob(n), (L) => L.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), m = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, _ = 0;
    const p = (L, q, W) => {
      const ue = [];
      for (let ae = 0; ae < q; ae++)
        for (let $ = ae ? 0 : 1; $ * q < L * (q - ae); $++) {
          const de = t[x + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          ue.push((de / 7.5 - 1) * W);
        }
      return ue;
    }, k = p(h, m, i), M = p(3, 3, u * 1.25), P = p(3, 3, d * 1.25), O = h / m, N = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = N, z.height = A;
    const B = z.getContext("2d", { willReadFrequently: !0 }), F = B.createImageData(N, A), S = [], C = [];
    for (let L = 0, q = 0; L < A; L++)
      for (let W = 0; W < N; W++, q += 4) {
        let ue = s, ae = o, $ = l;
        for (let V = 0; V < h; V++) S[V] = Math.cos(Math.PI / N * (W + 0.5) * V);
        for (let V = 0; V < m; V++) C[V] = Math.cos(Math.PI / A * (L + 0.5) * V);
        for (let V = 0, re = 0; V < m; V++)
          for (let X = V ? 0 : 1; X * m < h * (m - V); X++, re++)
            ue += k[re] * S[X] * C[V] * 2;
        for (let V = 0, re = 0; V < 3; V++)
          for (let X = V ? 0 : 1; X < 3 - V; X++, re++) {
            const Me = S[X] * C[V] * 2;
            ae += M[re] * Me, $ += P[re] * Me;
          }
        const de = ue - 2 / 3 * ae, ge = (3 * ue - de + $) / 2, U = ge - $;
        F.data[q] = Math.max(0, Math.min(255, Math.round(255 * ge))), F.data[q + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), F.data[q + 2] = Math.max(0, Math.min(255, Math.round(255 * de))), F.data[q + 3] = 255;
      }
    return B.putImageData(F, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Iv = /* @__PURE__ */ E("<span> </span>"), Dv = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Fv = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function jv(n, t) {
  Lt(t, !0);
  const a = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    Bo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Fv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  St(c, 20, () => e(a), (m) => m, (m, x) => {
    var _ = Iv();
    let p;
    var k = f(_);
    D(
      (M) => {
        p = Ve(_, 1, "svelte-1q5l86f", null, p, M), j(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Bo(t.shot) })
      ]
    ), y(m, _);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (m) => {
      var x = un("Discard");
      y(m, x);
    }, h = (m) => {
      var x = Dv(), _ = Qe(x), p = f(_);
      D(() => j(p, t.shot.old ? "Turned down before" : "Discarded")), y(m, x);
    };
    K(d, (m) => {
      t.kept ? m(g) : m(h, -1);
    });
  }
  D(
    (m, x) => {
      s = Ve(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(r, "data-shot", t.shot.s), he(r, "data-at", t.box.index), o = qt(r, "", o, m), he(l, "aria-label", t.shot.files[0]), he(i, "src", x), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${wi(t.shot.th)})` : null
      }),
      () => Bl(t.shot)
    ]
  ), J("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), J("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), J("click", u, function(...m) {
    t.onflip?.apply(this, m);
  }), y(n, r), Nt();
}
jt(["contextmenu", "click"]);
const ad = "photos.theme", rd = "dark", Bv = { dark: "#000000", light: "#ffffff" };
function sd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Bv[n]), n;
}
function yi() {
  return document.documentElement.dataset.theme === "light" ? "light" : rd;
}
function Hv() {
  const n = localStorage.getItem(ad);
  return sd(n === "dark" || n === "light" ? n : rd);
}
function xi(n) {
  return localStorage.setItem(ad, n), sd(n);
}
var qv = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Yv = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Uv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gl(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Z(Ht(yi()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Uv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = qv();
      y(u, d);
    }, c = (u) => {
      var d = Yv();
      y(u, d);
    };
    K(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    he(s, "title", e(r)), he(s, "aria-label", e(r));
  }), J("click", s, () => b(a, xi(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Nt();
}
jt(["click"]);
var Wv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), Kv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function rl(n, t) {
  Lt(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = Kv();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var m = (k) => {
      var M = ta(), P = Qe(M);
      po(P, r), y(k, M);
    }, x = (k) => {
      var M = Wv(), P = f(M);
      D(() => j(P, a())), y(k, M);
    };
    K(h, (k) => {
      r() ? k(m) : k(x, -1);
    });
  }
  var _ = v(g, 2), p = f(_);
  Gl(p, {}), bn(c, (k) => wn?.(k)), Ls(() => Pr(c, "clientHeight", o)), D(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), y(n, l), Nt();
}
jt(["click"]);
var Gv = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Xv = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Vv = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Zv = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Jv = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Qv = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), $v = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), eg = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), tg = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function ng(n, t) {
  Lt(t, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => t.members[t.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? t.group.find((le) => le.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const le = t.members.findIndex((Ee) => Ee.g === e(r).g), ye = t.members.filter((Ee) => Ee.g === e(r).g).length, Ze = ye > a ? t.index : le + Math.floor((ye - 1) / 2), at = Math.max(0, Math.min(Ze - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(at, at + a).map((Ee, Te) => ({ item: Ee, at: at + Te }));
  }), l = /* @__PURE__ */ Y(() => t.members.map((le, ye) => ({ item: le, at: ye })).filter(({ item: le, at: ye }) => Math.abs(ye - t.index) < 2 || le.g === e(r).g && Math.abs(ye - t.index) < 12));
  let i = /* @__PURE__ */ Z(0), c = /* @__PURE__ */ Z(0);
  function u(le) {
    if (!le.w || !le.h) return { w: e(i), h: e(c) };
    const ye = Math.min(e(i) / le.w, e(c) / le.h);
    return { w: Math.round(le.w * ye), h: Math.round(le.h * ye) };
  }
  let d = /* @__PURE__ */ Z(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ Z(null);
  Pt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = tg(), m = f(h), x = f(m), _ = f(x), p = v(x, 2), k = f(p), M = v(p, 2);
  {
    var P = (le) => {
      var ye = Gv(), Ze = f(ye);
      D((at) => j(Ze, at), [() => Bo(e(r))]), y(le, ye);
    }, O = /* @__PURE__ */ Y(() => Bo(e(r)));
    K(M, (le) => {
      e(O) && le(P);
    });
  }
  var N = v(M, 4), A = f(N), z = v(N, 2);
  bn(z, (le) => wn?.(le));
  var B = v(m, 2), F = f(B);
  bn(F, (le) => wn?.(le));
  var S = v(F, 2);
  let C;
  var L = f(S);
  St(L, 21, () => e(l), ({ item: le, at: ye }) => le.s, (le, ye) => {
    let Ze = () => e(ye).item, at = () => e(ye).at;
    const Ee = /* @__PURE__ */ Y(() => u(Ze()));
    var Te = Xv();
    let Xe, Ye;
    D(
      (ut, ot) => {
        he(Te, "src", ut), Xe = Ve(Te, 1, "svelte-nogjv9", null, Xe, { now: at() === t.index }), Ye = qt(Te, "", Ye, ot);
      },
      [
        () => Xh(Ze()),
        () => ({
          width: `${e(Ee).w ?? ""}px`,
          height: `${e(Ee).h ?? ""}px`,
          "background-image": `url(${Bl(Ze()) ?? ""})`
        })
      ]
    ), y(le, Te);
  });
  var q = v(L, 2);
  {
    var W = (le) => {
      var ye = Vv();
      y(le, ye);
    };
    K(q, (le) => {
      e(s) && le(W);
    });
  }
  var ue = v(S, 2);
  {
    var ae = (le) => {
      const ye = /* @__PURE__ */ Y(() => u(e(s)));
      var Ze = Zv(), at = f(Ze), Ee = f(at);
      let Te;
      var Xe = v(at, 2), Ye = f(Xe);
      D(
        (ut) => {
          he(Ee, "src", `/d/${e(s).s ?? ""}.webp?now`), Te = qt(Ee, "", Te, {
            width: `${e(ye).w ?? ""}px`,
            height: `${e(ye).h ?? ""}px`
          }), j(Ye, `Already in your library${ut ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Hl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(le, Ze);
    };
    K(ue, (le) => {
      e(s) && le(ae);
    });
  }
  var $ = v(ue, 2);
  bn($, (le) => wn?.(le));
  var de = v(B, 2), ge = f(de);
  St(ge, 21, () => e(o), ({ item: le, at: ye }) => le.s, (le, ye) => {
    let Ze = () => e(ye).item, at = () => e(ye).at;
    var Ee = Jv();
    let Te;
    var Xe = f(Ee);
    D(
      (Ye) => {
        Te = Ve(Ee, 1, "small svelte-nogjv9", null, Te, {
          now: at() === t.index,
          out: !t.kept[Ze().s],
          linked: at() > 0 && t.members[at() - 1].g === Ze().g
        }), he(Ee, "aria-label", Ze().files[0]), he(Xe, "src", Ye);
      },
      [() => Bl(Ze())]
    ), J("click", Ee, () => t.ongo(at() - t.index)), y(le, Ee);
  }), In(ge, (le) => b(g, le), () => e(g));
  var U = v(ge, 2), V = f(U);
  {
    var re = (le) => {
      var ye = $v(), Ze = f(ye);
      {
        var at = (Te) => {
          var Xe = Qv(), Ye = v(Qe(Xe));
          D(() => j(Ye, ` of ${t.group.length ?? ""}`)), y(Te, Xe);
        }, Ee = (Te) => {
          var Xe = un();
          D((Ye) => j(Xe, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Te, Xe);
        };
        K(Ze, (Te) => {
          t.best ? Te(at) : Te(Ee, -1);
        });
      }
      y(le, ye);
    };
    K(V, (le) => {
      t.group.length > 1 && le(re);
    });
  }
  var X = v(V, 2);
  let Me;
  var ze = f(X), fe = v(X, 2), ve = f(fe), _e = v(ve), Ke = f(_e), pe = v(fe, 2);
  {
    var Ae = (le) => {
      var ye = eg();
      J("click", ye, function(...Ze) {
        t.onbest?.apply(this, Ze);
      }), y(le, ye);
    };
    K(pe, (le) => {
      t.group.length > 1 && le(Ae);
    });
  }
  bn(U, (le) => wn?.(le)), In(h, (le) => b(d, le), () => e(d)), D(
    (le, ye, Ze, at) => {
      he(h, "aria-label", e(r).files[0]), j(_, le), j(k, `${ye ?? ""}${Ze ?? ""} · ${at ?? ""}`), j(A, `${t.index + 1} of ${t.members.length ?? ""}`), F.disabled = t.index === 0, C = Ve(S, 1, "svelte-nogjv9", null, C, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, Me = Ve(X, 1, "state svelte-nogjv9", null, Me, { gone: !t.kept[e(r).s] }), j(ze, t.kept[e(r).s] ? "Keeping" : "Discarded"), j(ve, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), j(Ke, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Hl(Qu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Bn(e(r).bytes)
    ]
  ), zt("cancel", h, (le) => {
    le.preventDefault(), t.onclose();
  }), zt("wheel", h, (le) => le.preventDefault()), J("click", z, function(...le) {
    t.onclose?.apply(this, le);
  }), J("click", F, () => t.ongo(-1)), Pr(L, "clientWidth", (le) => b(i, le)), Pr(L, "clientHeight", (le) => b(c, le)), J("click", $, () => t.ongo(1)), J("click", fe, function(...le) {
    t.onflip?.apply(this, le);
  }), y(n, h), Nt();
}
jt(["click"]);
var ag = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), rg = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), sg = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), og = /* @__PURE__ */ E("<div><!></div>"), lg = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), ig = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), cg = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), ug = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), dg = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), fg = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ac = /* @__PURE__ */ E("<li> </li>"), hg = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), vg = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), gg = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), pg = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), mg = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), _g = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function bg(n, t) {
  Lt(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Z([]), o = /* @__PURE__ */ Z(Ht({})), l = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z("all"), u = /* @__PURE__ */ Z([]), d = /* @__PURE__ */ Z(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ Z(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ Z([]), p = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ Z(0), M = /* @__PURE__ */ Z(0), P = /* @__PURE__ */ Z(800), O = /* @__PURE__ */ Z(56);
  const N = /* @__PURE__ */ Y(() => nd(e(s))), A = /* @__PURE__ */ Y(() => new Set([...e(N).values()].filter((te) => te.length > 1).map((te) => pl(te).s))), z = /* @__PURE__ */ Y(() => zv(e(u), e(k))), B = /* @__PURE__ */ Y(() => e(z).rows.filter((te) => te.top + te.height > e(M) - r && te.top < e(M) + e(P) + r)), F = /* @__PURE__ */ Y(() => {
    const te = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ne of e(s))
      e(o)[ne.s] ? (te.keeping += 1, te.bytes += ne.bytes, ne.k === "video" && (te.videos += 1)) : ne.old || (te.discarding += 1);
    return te;
  }), S = /* @__PURE__ */ Y(() => Yl(e(F).keeping - e(F).videos, e(F).videos)), C = /* @__PURE__ */ Y(() => Object.keys(Po).map((te) => [
    te,
    e(s).reduce((ne, Oe) => ne + (Po[te].has(Oe, e(N), e(o)) ? 1 : 0), 0)
  ]));
  async function L() {
    try {
      b(s, Lv((await ha.shots()).shots)), b(o, Object.fromEntries(e(s).map((te) => [te.s, te.keep])), !0), e(l) ? b(u, nc(e(c), e(s), e(o))) : await ae(W.view ?? e(c)), b(l, !0);
    } catch (te) {
      b(i, te.message, !0);
    }
  }
  const q = "photos.import.places";
  let W = {};
  const ue = () => {
    e(l) && (W = {
      ...W,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(q, JSON.stringify(W)));
  };
  hn(() => {
    const te = JSON.parse(sessionStorage.getItem(q) ?? "{}");
    te.of === t.batch.created_at && (W = te), L();
  });
  async function ae(te) {
    ue();
    const ne = te === e(c) && e(l) ? 0 : W[te] ?? 0;
    b(c, te, !0), b(u, nc(te, e(s), e(o), e(N))), b(d, 0), b(g, h = !1, !0), await Rr(), scrollTo(0, ne);
  }
  let $ = Promise.resolve();
  function de(te) {
    for (const [ne, Oe] of te) e(o)[ne] = Oe;
    $ = $.then(async () => {
      try {
        for (const ne of [!0, !1]) {
          const Oe = te.filter((De) => De[1] === ne).map((De) => De[0]);
          Oe.length && await ha.choose(ne ? "keep" : "discard", Oe);
        }
        b(i, "");
      } catch (ne) {
        await L(), b(i, `That was not saved. ${ne.message}`);
      }
    });
  }
  function ge(te) {
    const ne = te.filter(([Oe, De]) => e(o)[Oe.s] !== De).map(([Oe, De]) => [Oe.s, De]);
    return ne.length ? (b(_, [
      ...e(_),
      ne.map(([Oe, De]) => [Oe, !De])
    ]), de(ne), !0) : !1;
  }
  function U() {
    const te = e(_).at(-1);
    if (!te) return;
    b(_, e(_).slice(0, -1)), de(te);
    const ne = e(u).findIndex((Oe) => Oe.s === te[0][0]);
    ne >= 0 && ze(ne);
  }
  const V = (te, ne) => ge(e(N).get(te).map((Oe) => [Oe, ne]));
  function re(te) {
    const ne = pl(e(N).get(te));
    ge(e(N).get(te).map((Oe) => [Oe, Oe === ne])), e(m) && e(u).includes(ne) && ze(e(u).indexOf(ne));
  }
  function X(te) {
    b(d, te, !0), h = b(m, !0);
  }
  function Me(te) {
    const ne = [
      { label: "Open", run: () => X(e(u).indexOf(te)) },
      {
        label: e(o)[te.s] ? "Discard" : "Keep",
        run: () => ge([[te, !e(o)[te.s]]])
      }
    ];
    return e(N).get(te.g).length < 2 ? ne : [
      ...ne,
      {
        label: "Keep only the best alike",
        run: () => re(te.g)
      },
      { label: "Keep all alike", run: () => V(te.g, !0) },
      { label: "Discard all alike", run: () => V(te.g, !1) }
    ];
  }
  async function ze(te) {
    b(d, Math.min(Math.max(te, 0), e(u).length - 1), !0), b(g, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Rr();
    const ne = fe(e(d));
    if (!ne) return;
    const Oe = e(O) + 30;
    ne.top < scrollY ? scrollTo({ top: ne.top - 12 }) : ne.top + ne.height + Oe > scrollY + innerHeight - 90 && scrollTo({ top: ne.top + ne.height + Oe - innerHeight + 90 });
  }
  const fe = (te) => e(z).rows.find((ne) => ne.tiles?.some((Oe) => Oe.index === te));
  function ve() {
    const te = fe(e(d)), ne = te && te.top + e(O) + 30 - scrollY;
    return h && te && ne + te.height > e(O) && ne < innerHeight;
  }
  function _e(te) {
    if (!te.movementX && !te.movementY) return;
    const ne = te.target.closest("[data-shot]");
    ne && (b(d, Number(ne.dataset.at), !0), h = !0, b(g, !1));
  }
  function Ke(te) {
    if (e(x) || e(p) || !e(u).length || te.altKey || te.metaKey) return;
    const ne = te.key.length === 1 ? te.key.toLowerCase() : te.key, Oe = e(u)[e(d)];
    if (te.ctrlKey) {
      if (ne !== "z") return;
      U();
    } else if (ne === "Escape") b(m, !1);
    else if (ne === "?") b(x, "keys");
    else if (ne === "u") U();
    else {
      if ((ne === "Enter" || ne === " ") && te.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (pe.has(ne)) {
        if (!e(m) && !ve()) ze(le());
        else if (e(m) && (ne === "ArrowUp" || ne === "ArrowDown"))
          ze(Cv(e(u), e(d), ne === "ArrowDown" ? 1 : -1));
        else if (ne.startsWith("Arrow")) ze(Ov(e(z).rows, e(d), ne));
        else if (ne === "Enter" || ne === " ")
          b(m, !e(m)), b(g, !0);
        else if (ne === "a") V(Oe.g, !0);
        else if (ne === "b") re(Oe.g);
        else if (ne === "k") ge([[Oe, !0]]);
        else if ((ne === "x" || ne === "Delete") && te.shiftKey) V(Oe.g, !1);
        else if (ne === "x" || ne === "Delete") {
          const De = e(o)[Oe.s];
          ge([[Oe, !De]]), De && e(m) && ze(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !te.ctrlKey && ne.length === 1 && b(g, h, !0), te.preventDefault();
  }
  const pe = /* @__PURE__ */ new Set([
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
  function Ae(te) {
    const ne = te.filter((Oe) => e(u)[Oe].k === "video").length;
    return Yl(te.length - ne, ne);
  }
  function le() {
    return e(z).rows.find((ne) => ne.tiles?.some((Oe) => Oe.index !== void 0) && ne.top >= scrollY)?.tiles.find((ne) => ne.index !== void 0).index ?? 0;
  }
  function ye(te) {
    const ne = e(N).get(te.g), Oe = ne.filter((ht) => e(o)[ht.s]), De = te.size < ne.length ? `${te.size} of ${ne.length} alike` : `${ne.length} alike`;
    return {
      several: ne.length > 1,
      says: ne.length > 1 ? De : "Like one you have",
      twin: ne.length > 1 && ne.some((ht) => ht.twin) ? "and like one you have" : "",
      keeping: Oe.length < ne.length ? `keeping ${Oe.length ? xt(Oe.length) : "none"}` : "",
      best: Oe.length === 1 && Oe[0] === pl(ne),
      all: Oe.length === ne.length,
      none: !Oe.length
    };
  }
  var Ze = _g();
  zt("keydown", ln, Ke), zt("pagehide", ln, ue);
  var at = Qe(Ze);
  rl(at, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(te) {
      b(O, te, !0);
    },
    children: (te, ne) => {
      var Oe = ta(), De = Qe(Oe);
      St(De, 17, () => e(C), ([ht, pt]) => ht, (ht, pt) => {
        var je = /* @__PURE__ */ Y(() => Zr(e(pt), 2));
        let Ie = () => e(je)[0], dt = () => e(je)[1];
        var vt = ta(), yt = Qe(vt);
        {
          var gt = (G) => {
            var xe = ag();
            let Fe;
            var be = f(xe), Le = v(be), $e = f(Le);
            D(
              (oe) => {
                Fe = Ve(xe, 1, "menu", null, Fe, { on: e(c) === Ie() }), he(xe, "aria-pressed", e(c) === Ie()), j(be, `${Po[Ie()].label ?? ""} `), j($e, oe);
              },
              [() => xt(dt())]
            ), J("click", xe, () => ae(Ie())), y(G, xe);
          };
          K(yt, (G) => {
            (dt() || Ie() === "all" || Ie() === e(c)) && G(gt);
          });
        }
        y(ht, vt);
      }), y(te, Oe);
    },
    $$slots: { default: !0 }
  });
  var Ee = v(at, 2);
  let Te;
  var Xe = f(Ee);
  let Ye;
  St(Xe, 21, () => e(B), (te) => te.top, (te, ne) => {
    var Oe = ta(), De = Qe(Oe);
    {
      var ht = (je) => {
        var Ie = ig();
        let dt;
        var vt = f(Ie);
        St(vt, 17, () => e(ne).panels, (gt) => gt.x, (gt, G) => {
          var xe = og();
          let Fe, be;
          var Le = f(xe);
          {
            var $e = (oe) => {
              const ke = /* @__PURE__ */ Y(() => ye(e(G)));
              var Be = sg(), Ge = Qe(Be), et = f(Ge), tt = f(et), st = v(et, 2);
              {
                var kt = (mt) => {
                  var bt = un();
                  D((Et) => j(bt, Et), [
                    () => [e(ke).twin, e(ke).keeping].filter(Boolean).join(", ")
                  ]), y(mt, bt);
                };
                K(st, (mt) => {
                  e(G).w > 480 && mt(kt);
                });
              }
              var ft = v(Ge, 2);
              {
                var it = (mt) => {
                  var bt = rg(), Et = Qe(bt), Yt = v(Et, 2), It = v(Yt, 2);
                  D(() => {
                    Et.disabled = e(ke).best, Yt.disabled = e(ke).all, It.disabled = e(ke).none;
                  }), J("click", Et, () => re(e(G).g)), J("click", Yt, () => V(e(G).g, !0)), J("click", It, () => V(e(G).g, !1)), y(mt, bt);
                };
                K(ft, (mt) => {
                  e(ke).several && mt(it);
                });
              }
              D(() => j(tt, e(ke).says)), y(oe, Be);
            };
            K(Le, (oe) => {
              e(G).label && oe($e);
            });
          }
          D(() => {
            Fe = Ve(xe, 1, "panel svelte-1bn1j5r", null, Fe, { first: e(G).label, last: e(G).last }), be = qt(xe, "", be, {
              left: `${e(G).x ?? ""}px`,
              width: `${e(G).w ?? ""}px`,
              height: `${e(G).h ?? ""}px`
            });
          }), y(gt, xe);
        });
        var yt = v(vt, 2);
        St(yt, 17, () => e(ne).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, G) => {
          var xe = ta(), Fe = Qe(xe);
          {
            var be = ($e) => {
              var oe = lg();
              let ke;
              var Be = f(oe);
              D(() => {
                ke = qt(oe, "", ke, {
                  left: `${e(G).x ?? ""}px`,
                  top: `${e(G).y ?? ""}px`,
                  width: `${e(G).w ?? ""}px`,
                  height: `${e(G).h ?? ""}px`
                }), he(Be, "src", `/t/${e(G).twin.s ?? ""}.webp?now`);
              }), y($e, oe);
            }, Le = ($e) => {
              const oe = /* @__PURE__ */ Y(() => e(u)[e(G).index]);
              {
                let ke = /* @__PURE__ */ Y(() => e(A).has(e(oe).s)), Be = /* @__PURE__ */ Y(() => e(g) && e(d) === e(G).index);
                jv($e, {
                  get shot() {
                    return e(oe);
                  },
                  get box() {
                    return e(G);
                  },
                  get kept() {
                    return e(o)[e(oe).s];
                  },
                  get best() {
                    return e(ke);
                  },
                  get focused() {
                    return e(Be);
                  },
                  onopen: () => X(e(G).index),
                  onflip: () => ge([[e(oe), !e(o)[e(oe).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), b(d, e(G).index, !0), b(p, { x: Ge.clientX, y: Ge.clientY, shot: e(oe) });
                  }
                });
              }
            };
            K(Fe, ($e) => {
              e(G).twin ? $e(be) : $e(Le, -1);
            });
          }
          y(gt, xe);
        }), D(() => dt = qt(Ie, "", dt, {
          top: `${e(ne).top ?? ""}px`,
          height: `${e(ne).height ?? ""}px`
        })), y(je, Ie);
      }, pt = (je) => {
        var Ie = cg();
        let dt;
        var vt = f(Ie), yt = v(vt), gt = f(yt);
        D(
          (G, xe) => {
            dt = qt(Ie, "", dt, { top: `${e(ne).top ?? ""}px` }), j(vt, `${G ?? ""} `), j(gt, xe);
          },
          [
            () => Hl(e(ne).day),
            () => Ae(e(ne).indices)
          ]
        ), y(je, Ie);
      };
      K(De, (je) => {
        e(ne).tiles ? je(ht) : je(pt, -1);
      });
    }
    y(te, Oe);
  });
  var ut = v(Xe, 2);
  {
    var ot = (te) => {
      var ne = ug(), Oe = f(ne);
      D(() => j(Oe, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(te, ne);
    };
    K(ut, (te) => {
      e(l) && !e(u).length && te(ot);
    });
  }
  var Mt = v(Ee, 2);
  {
    var Ne = (te) => {
      var ne = fg(), Oe = f(ne);
      {
        var De = ($e) => {
          var oe = dg(), ke = f(oe);
          D(() => j(ke, e(i) || a())), y($e, oe);
        };
        K(Oe, ($e) => {
          (e(i) || a()) && $e(De);
        });
      }
      var ht = v(Oe, 2), pt = f(ht);
      let je;
      var Ie = v(f(pt)), dt = f(Ie), vt = v(Ie, 4);
      let yt;
      var gt = f(vt), G = v(pt, 2), xe = v(G, 2), Fe = v(xe, 2), be = v(Fe, 2), Le = f(be);
      bn(ht, ($e) => wn?.($e)), D(
        ($e, oe, ke) => {
          je = qt(pt, "", je, $e), j(dt, oe), yt = Ve(vt, 1, "svelte-1bn1j5r", null, yt, { some: e(F).discarding }), j(gt, ke), Fe.disabled = !e(_).length, be.disabled = !e(l), j(Le, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${xt(e(s).length).length ?? ""}ch` }),
          () => xt(e(F).keeping),
          () => xt(e(F).discarding)
        ]
      ), J("click", G, () => b(x, "cancel")), J("click", xe, () => b(x, "keys")), J("click", Fe, U), J("click", be, () => b(x, "add")), y(te, ne);
    };
    K(Mt, (te) => {
      (e(l) || e(i)) && te(Ne);
    });
  }
  var Je = v(Mt, 2);
  {
    var ie = (te) => {
      {
        let ne = /* @__PURE__ */ Y(() => Me(e(p).shot));
        bi(te, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(ne);
          },
          onclose: () => b(p, null)
        });
      }
    };
    K(Je, (te) => {
      e(p) && te(ie);
    });
  }
  var we = v(Je, 2);
  {
    var Re = (te) => {
      const ne = /* @__PURE__ */ Y(() => e(N).get(e(u)[e(d)].g));
      {
        let Oe = /* @__PURE__ */ Y(() => e(A).has(e(u)[e(d)].s));
        ng(te, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Oe);
          },
          get group() {
            return e(ne);
          },
          ongo: (De) => ze(e(d) + De),
          onflip: () => ge([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => re(e(u)[e(d)].g),
          onclose: () => b(m, !1)
        });
      }
    };
    K(we, (te) => {
      e(m) && e(u)[e(d)] && te(Re);
    });
  }
  var Ue = v(we, 2);
  {
    var lt = (te) => {
      {
        let ne = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Oe = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}` : "Finish");
        gl(te, {
          get title() {
            return e(ne);
          },
          get yes() {
            return e(Oe);
          },
          onno: () => b(x, ""),
          onyes: async () => {
            b(x, ""), await $, t.onadd();
          },
          children: (De, ht) => {
            var pt = hg(), je = f(pt);
            {
              var Ie = (xe) => {
                var Fe = ac(), be = f(Fe);
                D((Le) => j(be, `${Le ?? ""} will be copied into the library.`), [() => Bn(e(F).bytes)]), y(xe, Fe);
              };
              K(je, (xe) => {
                e(S) && xe(Ie);
              });
            }
            var dt = v(je, 2);
            {
              var vt = (xe) => {
                var Fe = ac(), be = f(Fe);
                D((Le) => j(be, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => xt(e(F).discarding)]), y(xe, Fe);
              };
              K(dt, (xe) => {
                e(F).discarding && xe(vt);
              });
            }
            var yt = v(dt, 2), gt = v(f(yt)), G = f(gt);
            D(
              (xe) => {
                he(gt, "title", t.batch.source), j(G, xe);
              },
              [() => al(t.batch.source)]
            ), y(De, pt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (te) => {
      gl(te, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ne, Oe) => {
          var De = vg();
          y(ne, De);
        },
        $$slots: { default: !0 }
      });
    }, wt = (te) => {
      gl(te, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(x, ""),
        onyes: () => b(x, ""),
        children: (ne, Oe) => {
          var De = mg(), ht = Qe(De);
          St(
            ht,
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
            ([pt, je]) => pt,
            (pt, je) => {
              var Ie = /* @__PURE__ */ Y(() => Zr(je, 2));
              let dt = () => e(Ie)[0], vt = () => e(Ie)[1];
              var yt = pg(), gt = Qe(yt);
              St(gt, 20, () => dt().split(" "), (Fe) => Fe, (Fe, be) => {
                var Le = gg(), $e = f(Le);
                D(() => j($e, be)), y(Fe, Le);
              });
              var G = v(gt, 2), xe = f(G);
              D(() => j(xe, vt())), y(pt, yt);
            }
          ), y(ne, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(Ue, (te) => {
      e(x) === "add" ? te(lt) : e(x) === "cancel" ? te(ct, 1) : e(x) === "keys" && te(wt, 2);
    });
  }
  D(() => {
    Te = qt(Ee, "", Te, { "padding-top": `${e(O) + 30}px` }), Ye = qt(Xe, "", Ye, { height: `${e(z).height ?? ""}px` });
  }), yh("y", () => e(M), (te) => b(M, te, !0)), Ku("innerHeight", (te) => b(P, te, !0)), J("pointermove", Xe, _e), Pr(Xe, "clientWidth", (te) => b(k, te)), y(n, Ze), Nt();
}
jt(["click", "pointermove"]);
var wg = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), yg = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), xg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), kg = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Sg(n, t) {
  Lt(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(void 0);
  async function u() {
    b(s, (await ha.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  hn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const h = (await ha.pick()).path;
      h && (b(r, h, !0), await Rr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      b(i, h.message, !0);
    } finally {
      b(o, !1);
    }
  }
  async function g(h) {
    b(l, h, !0), b(i, ""), await t.onscan(h), b(l, "");
  }
  mi(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var x = kg(), _ = v(Qe(x), 2);
      St(
        _,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, C) => {
          var L = wg(), q = v(f(L), 2), W = f(q), ue = f(W), ae = v(W, 2), $ = f(ae), de = v(q, 2), ge = f(de);
          D(
            (U, V) => {
              L.disabled = !!e(l), he(L, "title", e(C).path), j(ue, e(C).label || "Card"), j($, `${U ?? ""} · ${V ?? ""} on it`), j(ge, e(l) === e(C).path ? "Starting…" : "Find new photos");
            },
            [
              () => al(e(C).path, 40),
              () => Bn(e(C).used)
            ]
          ), J("click", L, () => g(e(C).path)), y(S, L);
        },
        (S) => {
          var C = yg(), L = f(C);
          D(() => j(L, e(s) ? "Put a card in and it will show up here." : "")), y(S, C);
        }
      );
      var p = v(_, 2), k = v(f(p), 2), M = f(k);
      ti(M);
      var P = v(M, 2), O = f(P), N = v(P, 2);
      let A;
      var z = f(N);
      In(N, (S) => b(c, S), () => e(c));
      var B = v(p, 2);
      {
        var F = (S) => {
          var C = xg(), L = f(C);
          D(() => j(L, e(i) || a())), y(S, C);
        };
        K(B, (S) => {
          (e(i) || a()) && S(F);
        });
      }
      D(
        (S, C) => {
          he(M, "title", e(r)), P.disabled = e(o), j(O, e(o) ? "Choosing…" : "Choose…"), A = Ve(N, 1, "menu", null, A, S), N.disabled = C, j(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), zt("submit", p, (S) => {
        S.preventDefault(), g(e(r));
      }), lo(M, () => e(r), (S) => b(r, S)), J("click", P, d), y(h, x);
    },
    $$slots: { default: !0 }
  }), Nt();
}
jt(["click"]);
var Mg = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Eg = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Tg = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ag = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Rg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Pg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), zg = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), Og = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Cg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Lg = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ng(n, t) {
  Lt(t, !0);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Bn(x) : xt(x), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ Y(() => e(d) > 0.05 ? Zh(e(l).left) : ""), h = /* @__PURE__ */ Y(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), m = /* @__PURE__ */ Y(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ Y(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    mi(n, {
      get title() {
        return e(x);
      },
      children: (_, p) => {
        var k = Lg(), M = Qe(k), P = f(M), O = v(M, 2);
        {
          var N = (A) => {
            var z = Cg(), B = Qe(z);
            oo(B, () => e(i), (U) => {
              var V = Mg();
              let re;
              var X = f(V);
              let Me;
              D(
                (ze) => {
                  re = Ve(V, 1, "track svelte-1p70u5a", null, re, { unknown: t.running && !e(d) }), he(V, "aria-label", a[e(o)[e(i)]]), he(V, "aria-valuenow", ze), Me = qt(X, "", Me, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, V);
            });
            var F = v(B, 2), S = f(F), C = f(S), L = v(S, 2), q = f(L), W = v(F, 2);
            St(W, 22, () => e(o), (U) => U, (U, V, re) => {
              var X = Tg();
              let Me;
              var ze = f(X), fe = f(ze);
              {
                var ve = (Ke) => {
                  var pe = Eg();
                  y(Ke, pe);
                };
                K(fe, (Ke) => {
                  e(re) < e(i) && Ke(ve);
                });
              }
              var _e = v(ze);
              D(() => {
                he(X, "aria-current", e(re) === e(i) ? "step" : void 0), Me = Ve(X, 1, "svelte-1p70u5a", null, Me, {
                  done: e(re) < e(i),
                  now: e(re) === e(i),
                  still: !t.running
                }), j(_e, ` ${a[V] ?? ""}`);
              }), y(U, X);
            });
            var ue = v(W, 2);
            {
              var ae = (U) => {
                var V = Rg(), re = f(V), X = f(re), Me = f(X), ze = v(X), fe = f(ze), ve = v(re, 2);
                St(ve, 17, () => e(h), ([_e, Ke]) => _e, (_e, Ke) => {
                  var pe = /* @__PURE__ */ Y(() => Zr(e(Ke), 2));
                  let Ae = () => e(pe)[0], le = () => e(pe)[1];
                  var ye = Ag(), Ze = f(ye), at = f(Ze), Ee = v(Ze), Te = f(Ee);
                  D(
                    (Xe) => {
                      Ve(ye, 1, el(Ae()), "svelte-1p70u5a"), j(at, Xe), j(Te, le());
                    },
                    [
                      () => t.batch?.files ? xt(t.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), y(_e, ye);
                }), D(
                  (_e, Ke) => {
                    j(Me, _e), j(fe, `found${Ke ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? xt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Bn(t.batch.bytes)}` : ""
                  ]
                ), y(U, V);
              };
              K(ue, (U) => {
                e(s) || U(ae);
              });
            }
            var $ = v(ue, 2);
            {
              var de = (U) => {
                var V = Pg(), re = v(f(V), 2);
                J("click", re, function(...X) {
                  t.onstop?.apply(this, X);
                }), y(U, V);
              }, ge = (U) => {
                var V = Og(), re = f(V);
                let X;
                var Me = f(re), ze = v(re, 2);
                {
                  var fe = (_e) => {
                    var Ke = zg();
                    J("click", Ke, function(...pe) {
                      t.oncancel?.apply(this, pe);
                    }), y(_e, Ke);
                  };
                  K(ze, (_e) => {
                    e(s) || _e(fe);
                  });
                }
                var ve = v(ze, 2);
                D(
                  (_e) => {
                    X = Ve(re, 1, "svelte-1p70u5a", null, X, _e), j(Me, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), J("click", ve, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), y(U, V);
              };
              K($, (U) => {
                t.running ? U(de) : U(ge, -1);
              });
            }
            D(
              (U) => {
                j(C, `${U ?? ""} `), j(q, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, z);
          };
          K(O, (A) => {
            t.running !== "drop" && A(N);
          });
        }
        D(
          (A) => {
            he(M, "title", t.batch?.source), j(P, `${A ?? ""} `);
          },
          [
            () => t.batch ? al(t.batch.source, 72) : ""
          ]
        ), y(_, k);
      },
      $$slots: { default: !0 }
    });
  }
  Nt();
}
jt(["click"]);
var Ig = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), Dg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Fg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function jg(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(Ht(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => e(a)?.batch ?? null), i = /* @__PURE__ */ Y(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      b(a, await ha.status(), !0), b(r, "");
    } catch (_) {
      b(r, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (p) {
      await c(), b(r, p.message, !0);
    }
  }
  Pt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], p = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = _ ? `${_}…` : p ?? "Add photos";
  }), hn(() => {
    let _ = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), _ = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    b(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = ta(), h = Qe(g);
  {
    var m = (_) => {
      {
        let p = /* @__PURE__ */ Y(() => e(a).error || e(r));
        bg(_, {
          get batch() {
            return e(l);
          },
          onadd: () => u(ha.add),
          oncancel: () => u(ha.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, x = (_) => {
      var p = Fg(), k = Qe(p);
      rl(k, {});
      var M = v(k, 2), P = f(M);
      {
        var O = (F) => {
          var S = Ig(), C = f(S);
          D(() => j(C, e(r) || "Loading…")), y(F, S);
        }, N = (F) => {
          var S = Dg();
          y(F, S);
        }, A = (F) => {
          {
            let S = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Sg(F, {
              onscan: (C) => u(() => ha.scan(C)),
              get error() {
                return e(S);
              }
            });
          }
        }, z = (F) => {
          kv(F, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, B = (F) => {
          {
            let S = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), C = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Ng(F, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(C);
              },
              onstop: () => u(ha.stop),
              oncontinue: () => u(() => e(i) === "adding" ? ha.add() : ha.scan()),
              oncancel: () => u(ha.drop)
            });
          }
        };
        K(P, (F) => {
          e(a) === null ? F(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? F(A, 2) : e(i) === "done" && !e(a).running ? F(z, 3) : F(B, -1) : F(N, 1);
        });
      }
      y(_, p);
    };
    K(h, (_) => {
      e(i) === "review" && !e(a).running ? _(m) : _(x, -1);
    });
  }
  y(n, g), Nt();
}
class Bg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = gu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Hg = /\(.+\)/, qg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Yg extends Bg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Hg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => qg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Vf(s, "change", o)
    );
  }
}
const zs = "G:\\photos", rc = [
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
    toRule: (n) => ({ column: "dir_segment", op: "=", value: n.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (n) => n.key === "" ? "(no extension)" : n.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (n) => ({ column: "ext", op: "=", value: n.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (n) => n.key === "unknown" ? "unknown" : n.key.startsWith(">") ? `over ${n.key.slice(1)} px` : `${n.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (n) => n.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : n.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(n.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (n) => ({ column: "dims", op: "=", value: n.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (n) => n.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (n) => ({
      column: "camera",
      op: "=",
      value: n.key === "exif camera" ? 1 : 0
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
    toRule: (n, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${zs}\\${t}\\${n.key}` : `${zs}\\${n.key}`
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
    toRule: (n) => ({ column: "dir_under", op: "=", value: n.key })
  }
];
function od(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = zs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function ki(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Ug(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const sc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Yo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in sc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${sc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Wg(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function ld(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Wg(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const yo = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = Kg(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  D(
    (m, x) => {
      Ve(l, 1, el(t()), "svelte-1vgp6n7"), j(i, a()), j(d, m), j(h, x);
    },
    [
      () => r() === void 0 ? "…" : xt(r()),
      () => r() === void 0 ? "" : Bn(s())
    ]
  ), y(n, o);
};
var Kg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Gg = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Xg(n, t) {
  Lt(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = Gg(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  yo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  yo(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), _ = v(f(x), 2), p = f(_);
  let k;
  var M = f(p);
  yo(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var P = v(M, 2);
  yo(P, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(p, 2), N = f(O), A = v(_, 2);
  let z;
  var B = f(A);
  {
    var F = (q) => {
      var W = un("This can take half a minute.");
      y(q, W);
    }, S = (q) => {
      var W = un("Rules changed since this count. Recounting can take half a minute.");
      y(q, W);
    }, C = (q) => {
      var W = un();
      D(() => j(W, `Saved rules only, counted at ${s() ?? ""}.`)), y(q, W);
    }, L = (q) => {
      var W = un("Not counted yet.");
      y(q, W);
    };
    K(B, (q) => {
      e(i) ? q(F) : o() ? q(S, 1) : r() ? q(C, 2) : q(L, -1);
    });
  }
  D(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ve(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), j(N, e(i) ? "Counting…" : "Recount"), z = Ve(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), J("click", O, function(...q) {
    t.onfiles?.apply(this, q);
  }), y(n, c), Nt();
}
jt(["click"]);
function id(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Vg(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Zg(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function cd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let oc = "";
var Jg = /* @__PURE__ */ E('<span class="badge"> </span>'), Qg = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), $g = /* @__PURE__ */ E('<button class="link">Name people</button>'), ep = /* @__PURE__ */ E('<button class="link">Clear</button>'), tp = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), np = /* @__PURE__ */ E('<span class="n"> </span>'), ap = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), rp = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), sp = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), op = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function ud(n, t) {
  Lt(t, !0);
  let a = se(t, "dimensions", 19, () => []), r = se(t, "filters", 19, () => ({})), s = se(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, i = (O) => {
    const [N, A] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return N !== void 0 && A !== void 0 && N !== A;
  };
  let c = /* @__PURE__ */ Z(Ht(oc)), u = /* @__PURE__ */ Z("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ Y(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: N }) => !O && N.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ Y(() => (e(g)?.options ?? []).filter((O) => e(h).every((N) => O.label.toLowerCase().includes(N))));
  function x(O) {
    b(c, oc = O, !0), b(u, "");
  }
  function _(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), b(u, ""));
  }
  var p = op(), k = f(p);
  St(k, 23, a, (O) => O.name, (O, N, A, z) => {
    const B = /* @__PURE__ */ Y(() => d(e(N).name).length);
    var F = Qg();
    let S;
    var C = f(F), L = f(C), q = v(C, 2);
    {
      var W = (ue) => {
        var ae = Jg(), $ = f(ae);
        D(() => j($, e(B))), y(ue, ae);
      };
      K(q, (ue) => {
        e(B) && ue(W);
      });
    }
    D(
      (ue) => {
        S = Ve(F, 1, "item kind svelte-19tg5h7", null, S, ue), he(F, "aria-selected", e(N) === e(g)), he(F, "data-current", e(N) === e(g)), j(L, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(g),
          starts: i(e(A))
        })
      ]
    ), J("click", F, () => x(e(N).name)), y(O, F);
  });
  var M = v(k, 2);
  {
    var P = (O) => {
      var N = sp(), A = f(N), z = f(A), B = f(z), F = v(z, 2);
      {
        var S = ($) => {
          var de = $g();
          J("click", de, () => location.assign("/people")), y($, de);
        };
        K(F, ($) => {
          e(g).name === "person" && !mn && $(S);
        });
      }
      var C = v(F, 2);
      {
        var L = ($) => {
          var de = ep();
          J("click", de, () => s()(e(g).name, [])), y($, de);
        }, q = /* @__PURE__ */ Y(() => d(e(g).name).length);
        K(C, ($) => {
          e(q) && $(L);
        });
      }
      var W = v(A, 2);
      {
        var ue = ($) => {
          var de = tp();
          D(() => he(de, "aria-label", `Search ${e(g).title ?? ""}`)), J("keydown", de, _), lo(de, () => e(u), (ge) => b(u, ge)), y($, de);
        };
        K(W, ($) => {
          e(g).options.length > o && $(ue);
        });
      }
      var ae = v(W, 2);
      St(
        ae,
        21,
        () => e(m),
        ($) => $.value,
        ($, de) => {
          const ge = /* @__PURE__ */ Y(() => Vg(e(g), r(), e(de).value));
          var U = ap();
          let V;
          var re = f(U), X = v(re, 2), Me = f(X), ze = v(X, 2);
          {
            var fe = (ve) => {
              var _e = np(), Ke = f(_e);
              D((pe) => j(Ke, pe), [() => xt(e(de).count)]), y(ve, _e);
            };
            K(ze, (ve) => {
              e(de).count !== null && ve(fe);
            });
          }
          D(() => {
            V = Ve(U, 1, "item", null, V, { on: e(ge) }), he(U, "role", e(g).one ? "radio" : "checkbox"), he(U, "aria-checked", e(ge)), he(U, "title", e(de).label), Ve(re, 1, el(e(g).one ? "tickmark" : "box")), j(Me, e(de).label);
          }), J("click", U, () => s()(e(g).name, Zg(e(g), r(), e(de).value))), y($, U);
        },
        ($) => {
          var de = rp(), ge = f(de);
          D((U) => j(ge, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y($, de);
        }
      ), D(() => {
        he(N, "aria-label", e(g).title), j(B, e(g).title), he(ae, "role", e(g).one ? "radiogroup" : null), he(ae, "aria-label", e(g).one ? e(g).title : null);
      }), y(O, N);
    };
    K(M, (O) => {
      e(g) && O(P);
    });
  }
  y(n, p), Nt();
}
jt(["click", "keydown"]);
const dd = "photolib.mix";
function lp(n, t) {
  return n[t.name] ?? t.start;
}
function ip(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function fd(n) {
  return Object.keys(n).length > 0;
}
function lc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function ic(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function cp(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function up() {
  try {
    const n = JSON.parse(localStorage.getItem(dd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function dp(n) {
  try {
    localStorage.setItem(dd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var fp = /* @__PURE__ */ E('<button class="link">Reset</button>'), hp = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), vp = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), gp = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function hd(n, t) {
  Lt(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Z(Ht({ ...r() }));
  const l = Vu((k) => s()(k), 220);
  Sh(() => l.now(Ci(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((k) => k.sliders));
  function c(k, M) {
    b(o, ip(e(o), k, M), !0), l(Ci(e(o)));
  }
  function u(k) {
    b(o, k, !0), l.now(k);
  }
  var d = gp(), g = f(d), h = v(f(g), 2), m = v(h, 2);
  {
    var x = (k) => {
      var M = fp();
      J("click", M, () => u({})), y(k, M);
    }, _ = /* @__PURE__ */ Y(() => fd(e(o)));
    K(m, (k) => {
      e(_) && k(x);
    });
  }
  var p = v(g, 2);
  St(p, 21, a, (k) => k.title, (k, M) => {
    var P = vp(), O = f(P), N = f(O), A = v(O, 2);
    St(A, 17, () => e(M).sliders, (z) => z.name, (z, B) => {
      const F = /* @__PURE__ */ Y(() => lp(e(o), e(B)));
      var S = hp();
      let C;
      var L = f(S), q = f(L), W = v(L, 2);
      let ue;
      var ae = f(W);
      D(
        ($) => {
          he(S, "title", e(B).about), C = Ve(S, 1, "svelte-1t49skv", null, C, { moved: e(B).name in e(o) }), j(q, e(B).label), ue = qt(W, "", ue, { "--at": (e(F) + 100) / 200 }), rr(ae, e(F)), he(ae, "aria-label", e(B).label), he(ae, "aria-valuetext", $);
        },
        [
          () => e(F) === 0 ? "Not counted" : `${Math.abs(e(F))}% ${e(F) < 0 ? "less" : "more"}`
        ]
      ), J("input", ae, ($) => c(e(B), $.currentTarget.valueAsNumber)), J("dblclick", ae, () => c(e(B), e(B).start)), y(z, S);
    }), D(() => j(N, e(M).title)), y(k, P);
  }), J("click", h, () => u(cp(e(i)))), y(n, d), Nt();
}
jt(["click", "input", "dblclick"]);
var pp = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ws(n, t) {
  Lt(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ Z(null);
  hn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = pp();
  let o;
  var l = f(s);
  po(l, () => t.children), In(s, (i) => b(r, i), () => e(r)), bn(s, (i) => wn?.(i)), D(() => {
    he(s, "aria-label", t.label), o = qt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    _i?.apply(this, i);
  }), za(1, s, () => Ho, () => ({ duration: 180 })), za(2, s, () => Ho, () => ({ duration: 110 })), y(n, s), Nt();
}
jt(["keydown"]);
var mp = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), _p = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), bp = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), wp = /* @__PURE__ */ E("<!> <!>", 1), yp = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), xp = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function vd(n, t) {
  Lt(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Z(null);
  function u(P) {
    const O = { ...t.stacking, ...P };
    r().photos > 0 ? b(c, O, !0) : o()(O);
  }
  function d(P) {
    P !== e(i) && u({ level: P === a().default ? null : P });
  }
  var g = xp(), h = f(g), m = v(f(h), 2);
  let x;
  var _ = v(h, 2);
  {
    var p = (P) => {
      var O = wp(), N = Qe(O);
      {
        var A = (F) => {
          var S = _p(), C = v(f(S), 2);
          St(C, 21, () => e(l), (W) => W.value, (W, ue) => {
            var ae = mp();
            let $;
            var de = f(ae);
            D(() => {
              $ = Ve(ae, 1, "segment", null, $, { on: e(ue).value === e(i) }), he(ae, "aria-checked", e(ue).value === e(i)), j(de, e(ue).label);
            }), J("click", ae, () => d(e(ue).value)), y(W, ae);
          });
          var L = v(C, 2), q = f(L);
          D((W) => j(q, W), [
            () => e(l).find((W) => W.value === e(i))?.hint ?? ""
          ]), y(F, S);
        };
        K(N, (F) => {
          e(l).length && F(A);
        });
      }
      var z = v(N, 2);
      {
        var B = (F) => {
          var S = bp();
          y(F, S);
        };
        K(z, (F) => {
          s() && F(B);
        });
      }
      y(P, O);
    };
    K(_, (P) => {
      t.stacking.on && P(p);
    });
  }
  var k = v(_, 2);
  {
    var M = (P) => {
      var O = yp(), N = f(O), A = f(N), z = v(N, 2), B = f(z), F = v(B, 2);
      D(
        (S) => j(A, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => xt(r().photos)]
      ), J("click", B, () => b(c, null)), J("click", F, () => {
        const S = e(c);
        b(c, null), o()(S);
      }), y(P, O);
    };
    K(k, (P) => {
      e(c) && P(M);
    });
  }
  D(() => {
    he(h, "aria-checked", t.stacking.on), x = Ve(m, 1, "switch", null, x, { on: t.stacking.on });
  }), J("click", h, () => u({ on: !t.stacking.on })), y(n, g), Nt();
}
jt(["click"]);
const xn = 4, Is = 220, gd = 380, Uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, cc = 384, kp = 0.9;
function Sp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= cc ? !1 : Math.max(t, a) * r >= cc * kp;
}
const Mp = 3;
function pd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Uo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function sl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Si = 28, Xl = 34, Ep = 24, Wo = 28, md = 14, uc = 6, Tp = 2, Ap = 0.375, Rp = 0.95, Pp = 2e-3, zp = 0.01, Op = 0.12, Cp = 960, Lp = 0.02, Np = 800, Ip = 640, Dp = 1.5, Fp = 3, jp = [1, 0.9, 0.8, 0.7], _d = 76, dc = 48, zn = (n) => n.t ?? 0;
function Vl(n, t, a) {
  return t === 0 || zn(n[t]) !== zn(n[t - 1]) ? !0 : zr(n, t, a) !== zr(n, t - 1, a);
}
const Mi = 8;
function zr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Mi && s < n.length && zn(n[s]) === zn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const fc = 2 ** 20;
function Bp(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && zn(n[t]) !== zn(n[t - 1]);
  let d = s && t > 0 && !u ? zr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const m = Math.round(sl(n[h]) * fc) / fc, x = s ? zr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + m, i[h - t + 1] = i[h - t] + m * pd(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
  }
  const g = (h, m) => c[m - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, m) => l[m - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: g,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => g(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, m) {
      const x = g(h + 1, m), _ = o ? (Wo + xn) * g(h, m) + md * x : (Si - xn) * x;
      return (a - xn * (m - h - 1) - _ + i[m - t] - i[h - t]) / (l[m - t] - l[h - t]);
    }
  };
}
function Hp(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let _ = n, p; _ < t; _ = p) {
    for (p = _ + 1; p < t && !l(p); ) p++;
    (s || !l(_) || o(_, p) < a * Rp) && u.fill(1, _ - n, p - n);
  }
  const d = (_) => _ === n || _ === t || l(_) || u[_ - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), m = new Uint8Array(c + 1);
  g[0] = 0;
  for (let _ = n + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const p = _ === t ? r : l(_), k = u[_ - 1 - n];
    for (let M = _ - 1; M >= n && !(u[M - n] !== k || k && !s && i(M + 1, _)); M--) {
      if (!d(M)) continue;
      const P = o(M, _);
      let O = Math.log(P / a) ** 2;
      if (P < a && O >= g[_ - n]) break;
      let N = 0;
      if (P > a) {
        const z = Pp + (p ? zp : Op) * (1 - a / P);
        _ === t && !r ? O = 0 : !s && z < O && ([O, N] = [z, 1]);
      }
      s && !l(M) && i(M + 1, _) && (O += Lp);
      const A = g[M - n] + O;
      A < g[_ - n] && (g[_ - n] = A, h[_ - n] = M, m[_ - n] = N);
    }
  }
  const x = [];
  for (let _ = t; _ > n; _ = x[0].from) {
    const p = h[_ - n];
    x.unshift({ from: p, to: _, height: o(p, _), short: m[_ - n] === 1 });
  }
  return x;
}
function qp(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Mi, d = Bp(n, t, a, o, l, i), g = a <= Ip && c >= gd, h = g ? a * Dp : c / (1 + Ap * c / a), m = g ? a * Fp : Np, x = a <= Cp;
  let _ = t, p = t;
  for (; _ < u; ) {
    for (; p < u && d.wide(_, p) * h < a * uc; ) p++;
    const k = d.wide(_, p) * h < a * uc;
    if (k && !r) break;
    const M = Hp(_, p, h, k, x, d);
    k || (M.length = Math.max(1, M.length - Tp));
    for (const P of M) {
      const O = P.short || P.height > m;
      s(P.from, P.to, Math.round(O ? h : P.height), O), _ = P.to;
    }
  }
  return _;
}
function zo(n, t, a, r, s, o, l = null, i = !1, c = Is) {
  for (; ; ) {
    const u = a < t.length ? zn(t[a]) : 0;
    let d = a;
    for (; d < t.length && zn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = Yp(n, h, a, r, g || s, o, l, i, c * jp[u]), !g) return a;
  }
}
function Yp(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + xn : 0;
  return qp(t, a, r, s, (h, m, x, _ = !1) => {
    const p = [];
    for (let O = h; l && O < m; O++) {
      if (!Vl(t, O, l)) continue;
      const N = zr(t, O, l), z = O === 0 || zn(t[O]) !== zn(t[O - 1]) ? void 0 : zr(t, O - 1, l);
      p.push({ at: O, day: N, month: z === void 0 || N?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const k = zn(t[h]), M = k > 0 && (h === 0 || zn(t[h - 1]) !== k), P = (p.length && !i ? Xl + (h > 0 && !M ? Ep : 0) : 0) + (M ? _d : 0);
    n.push({ top: d + P, height: x, from: h, to: m, lead: P, loose: _, days: p, beside: i, part: M ? k : 0 }), d += P + x + xn;
  }, o, l, i, c);
}
function ir(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Wo + xn + (l > n.from ? md : 0) : l > n.from && (o += Si - xn));
    const i = pd(r, t[l]), c = Math.round(sl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + xn;
  }
  return s;
}
function ml(n, t, a, r) {
  const s = Up(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + _d - dc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: dc }, ...s];
}
function Up(n, t, a, r) {
  if (!n.days.length) return [];
  const s = ir(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - xn - Wo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Wo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Si / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - Xl, height: Xl };
  });
}
function Wp(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function $s(n, t) {
  return Uo[n] ? Wp(t, Uo[n].steps.length) : [];
}
function Ei(n, t, a, r) {
  const { steps: s, lean: o } = Uo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + Mp * (u + 1) / t) };
  });
}
function _l(n, t, a, r, s) {
  const o = Ln(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of ir(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Ln(n, t, a) {
  if (!n.length) return null;
  let r = 0, s = n.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    n[l].top + n[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = n.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    n[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Os = [95, 125, 165, Is, 290, gd], Ti = Os.flatMap((n, t) => t ? [Math.round(Math.sqrt(Os[t - 1] * n)), n] : [n]);
function ks(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ti.reduce((a, r) => t(r) < t(a) ? r : a);
}
const co = Os[0], Ai = Os[Os.length - 1], bd = "photos.zoom";
function ao(n, t, a = Os) {
  const r = ks(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function wd(n) {
  return 100 * Math.log(n / co) / Math.log(Ai / co);
}
function yd(n) {
  return Math.round(co * (Ai / co) ** (n / 100));
}
function Kp() {
  const n = Number(localStorage.getItem(bd));
  return n >= co && n <= Ai ? n : Is;
}
function Gp(n) {
  return localStorage.setItem(bd, String(n)), n;
}
var Xp = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Vp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function hc(n, t) {
  Lt(t, !0);
  const a = (g, h = Kt, m = Kt, x = Kt, _ = Kt, p = Kt, k = Kt, M = Kt, P = Kt) => {
    const O = /* @__PURE__ */ Y(() => ao(t.size, h()));
    var N = Xp(), A = f(N), z = f(A);
    D(() => {
      he(N, "title", x()), he(N, "aria-label", m()), he(N, "aria-disabled", e(O) === null), he(z, "x", _()), he(z, "y", p()), he(z, "width", k()), he(z, "height", M()), he(z, "rx", P());
    }), J("click", N, () => e(O) !== null && t.onzoom(e(O))), y(g, N);
  }, r = /* @__PURE__ */ Y(() => wd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const m = ao(t.size, h, Ti);
    m !== null && t.onzoom(m);
  }
  var o = Vp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), D(
    (g) => {
      c = qt(i, "", c, { "--at": e(r) / 100 }), he(u, "aria-valuetext", `${g ?? ""} pixels tall`), rr(u, e(r));
    },
    [() => ks(t.size)]
  ), J("keydown", u, s), J("input", u, (g) => t.onzoom(yd(g.currentTarget.valueAsNumber))), y(n, o), Nt();
}
jt(["click", "keydown", "input"]);
var Zp = /* @__PURE__ */ E('<span class="badge"> </span>'), Jp = /* @__PURE__ */ E("Filters<!>", 1), Qp = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), $p = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), e1 = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), t1 = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), n1 = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), a1 = /* @__PURE__ */ E("<div><!> <!></div>"), r1 = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), s1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), o1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), l1 = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), i1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), c1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), u1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), d1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), f1 = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), h1 = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), v1 = /* @__PURE__ */ E('<button class="menu go"> </button>'), g1 = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), p1 = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), m1 = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), _1 = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function b1(n, t) {
  Lt(t, !0);
  const a = (be, Le = Kt, $e) => {
    let oe = /* @__PURE__ */ fo(() => $l($e?.(), !1));
    var ke = Qp();
    let Be;
    var Ge = f(ke);
    {
      var et = (ft) => {
        var it = un();
        D(() => j(it, e(ve))), y(ft, it);
      }, tt = (ft) => {
        var it = un("Style");
        y(ft, it);
      }, st = (ft) => {
        var it = Jp(), mt = v(Qe(it));
        {
          var bt = (Et) => {
            var Yt = Zp(), It = f(Yt);
            D(() => j(It, e(_e))), y(Et, Yt);
          };
          K(mt, (Et) => {
            e(_e) && Et(bt);
          });
        }
        y(ft, it);
      }, kt = (ft) => {
        var it = un();
        D(() => j(it, i().on ? "Stacks" : "Stacks off")), y(ft, it);
      };
      K(Ge, (ft) => {
        Le() === "sort" ? ft(et) : Le() === "mix" ? ft(tt, 1) : Le() === "filters" ? ft(st, 2) : ft(kt, -1);
      });
    }
    D(() => {
      Be = Ve(ke, 1, "menu svelte-zne36e", null, Be, { open: e(ge) === Le(), on: e(oe) }), he(ke, "aria-expanded", e(ge) === Le());
    }), J("click", ke, (ft) => Ee(Le(), ft)), y(be, ke);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), u = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), g = se(t, "loading", 3, !1), h = se(t, "day", 3, null), m = se(t, "selecting", 3, !1), x = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = se(t, "onfilter", 3, () => {
  }), p = se(t, "onsort", 3, () => {
  }), k = se(t, "mixes", 3, null), M = se(t, "mix", 19, () => ({})), P = se(t, "onmix", 3, () => {
  }), O = se(t, "ondates", 3, () => {
  }), N = se(t, "onstack", 3, () => {
  }), A = se(t, "onzoom", 3, () => {
  }), z = se(t, "onclear", 3, () => {
  }), B = se(t, "onday", 3, () => {
  }), F = se(t, "onleaveday", 3, () => {
  }), S = se(t, "onselecting", 3, () => {
  }), C = se(t, "oncopy", 3, () => {
  }), L = se(t, "ondeselect", 3, () => {
  }), q = se(t, "onstackthese", 3, null), W = se(t, "ontakeout", 3, null), ue = se(t, "seeingOut", 3, !1), ae = se(t, "fixing", 3, !1), $ = se(t, "ontriage", 3, () => {
  }), de = se(t, "onsignout", 3, null), ge = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ Z(null), V = /* @__PURE__ */ Z(0), re = /* @__PURE__ */ Z(null);
  const X = /* @__PURE__ */ Y(() => u() ?? c()), Me = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), ze = /* @__PURE__ */ Y(() => id(r(), s())), fe = /* @__PURE__ */ Y(() => r()?.sorts ?? []), ve = /* @__PURE__ */ Y(() => e(fe).find((be) => be.value === o())?.label ?? o()), _e = /* @__PURE__ */ Y(() => Object.values(s()).reduce((be, Le) => be + Le.length, 0)), Ke = /* @__PURE__ */ Y(() => cd(e(ze), s()));
  function pe(be) {
    _()(be.dimension, s()[be.dimension].filter((Le) => Le !== be.value));
  }
  let Ae = /* @__PURE__ */ Z(!1);
  const le = /* @__PURE__ */ Y(() => e(ge) === "filters" ? e(Ae) : e(Ke).length > 0), ye = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ Y(() => Math.min(ye[e(ge)] ?? 0, e(V))), at = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(re)?.offsetLeft ?? 0) - 13, e(V) - e(Ze))));
  function Ee(be, Le) {
    b(re, Le.currentTarget, !0), b(Ae, e(Ke).length > 0), b(ge, e(ge) === be ? "" : be, !0);
  }
  function Te() {
    b(ge, ""), e(re)?.focus({ preventScroll: !0 });
  }
  function Xe(be) {
    be.key === "Escape" && e(ge) && Te();
  }
  function Ye(be) {
    e(ge) && !be.target.closest(".popover, [aria-haspopup]") && b(ge, "");
  }
  function ut(be) {
    e(ge) && !be.target.closest(".popover, [aria-haspopup]") && b(ge, "");
  }
  Pt(() => {
    h()?.day, b(ge, "");
  }), hn(() => {
    const be = new ResizeObserver(([Le]) => {
      const $e = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", $e + "px");
    });
    return be.observe(e(U)), () => {
      be.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = _1();
  zt("keydown", ln, Xe), zt("pointerdown", ln, Ye), zt("focusin", ln, ut);
  var Mt = Qe(ot), Ne = f(Mt), Je = f(Ne);
  let ie;
  var we = f(Je), Re = f(we), Ue = f(Re), lt = v(Re, 2), ct = f(lt), wt = v(lt, 2);
  {
    var te = (be) => {
      var Le = $p(), $e = v(Qe(Le), 2), oe = f($e), ke = v($e, 2), Be = f(ke);
      D(
        (Ge) => {
          j(oe, Ge), j(Be, e(Me) === 1 ? "stack" : "stacks");
        },
        [() => xt(e(Me))]
      ), y(be, Le);
    };
    K(wt, (be) => {
      e(Me) && be(te);
    });
  }
  bn(Je, (be) => wn?.(be));
  var ne = v(Ne, 2), Oe = f(ne);
  let De;
  var ht = f(Oe);
  {
    var pt = (be) => {
      var Le = e1(), $e = Qe(Le), oe = f($e), ke = v($e, 2), Be = f(ke), Ge = v(Be, 2), et = f(Ge), tt = v(Ge, 2), st = v(ke, 2), kt = f(st);
      a(kt, () => "stacks", () => !i().on);
      var ft = v(kt, 2);
      hc(ft, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var it = v(ft, 2);
      Gl(it, {}), D(
        (mt, bt, Et) => {
          he(Be, "title", mt), Be.disabled = !h().previous, j(et, bt), he(tt, "title", Et), tt.disabled = !h().next;
        },
        [
          () => h().previous ? lr(h().previous) : "No earlier photos",
          () => lr(h().day),
          () => h().next ? lr(h().next) : "No later photos"
        ]
      ), J("click", oe, () => F()()), J("click", Be, () => B()(h().previous)), J("click", tt, () => B()(h().next)), y(be, Le);
    }, je = (be) => {
      var Le = r1(), $e = Qe(Le), oe = f($e);
      a(oe, () => "sort");
      var ke = v(oe, 2);
      {
        var Be = (It) => {
          {
            let Qt = /* @__PURE__ */ Y(() => fd(M()));
            a(It, () => "mix", () => e(Qt));
          }
        };
        K(ke, (It) => {
          k() && It(Be);
        });
      }
      var Ge = v(ke, 2);
      a(Ge, () => "filters", () => e(_e) > 0);
      var et = v(Ge, 2);
      a(et, () => "stacks", () => !i().on);
      var tt = v(et, 2);
      let st;
      var kt = v(tt, 2);
      {
        var ft = (It) => {
          var Qt = a1();
          let $t;
          var At = f(Qt);
          St(At, 17, () => e(Ke), (Gt) => Gt.dimension + " " + Gt.value, (Gt, kn) => {
            var Hn = t1(), Oa = f(Hn), la = f(Oa);
            D(() => {
              he(Hn, "title", `${e(kn).title ?? ""}: ${e(kn).label ?? ""}`), he(Hn, "aria-label", `Remove ${e(kn).title ?? ""}: ${e(kn).label ?? ""}`), j(la, e(kn).label);
            }), J("click", Hn, () => pe(e(kn))), y(Gt, Hn);
          });
          var nn = v(At, 2);
          {
            var Gn = (Gt) => {
              var kn = n1();
              J("click", kn, () => z()()), y(Gt, kn);
            };
            K(nn, (Gt) => {
              e(Ke).length > 1 && Gt(Gn);
            });
          }
          D(() => $t = Ve(Qt, 1, "chips svelte-zne36e", null, $t, { waiting: !e(le) })), y(It, Qt);
        };
        K(kt, (It) => {
          (e(Ke).length || e(le)) && It(ft);
        });
      }
      var it = v($e, 2), mt = f(it);
      hc(mt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var bt = v(mt, 2);
      Gl(bt, {});
      var Et = v(bt, 2);
      let Yt;
      D(() => {
        st = Ve(tt, 1, "menu svelte-zne36e", null, st, { on: m() }), he(tt, "aria-checked", m()), Yt = Ve(Et, 1, "menu round svelte-zne36e", null, Yt, { open: e(ge) === "more" }), he(Et, "aria-expanded", e(ge) === "more");
      }), J("click", tt, () => S()(!m())), J("click", Et, (It) => Ee("more", It)), y(be, Le);
    };
    K(ht, (be) => {
      h() ? be(pt) : be(je, -1);
    });
  }
  bn(Oe, (be) => wn?.(be));
  var Ie = v(Oe, 2);
  {
    var dt = (be) => {
      Ws(be, {
        label: "Sort",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          var oe = i1(), ke = Qe(oe);
          St(ke, 23, () => e(fe), (et) => et.value, (et, tt, st) => {
            var kt = s1();
            let ft;
            var it = f(kt), mt = f(it);
            D(() => {
              ft = Ve(kt, 1, "item svelte-zne36e", null, ft, {
                pair: e(st) > 0 && e(st) % 2 === 0,
                on: e(tt).value === o()
              }), he(kt, "aria-checked", e(tt).value === o()), he(kt, "data-current", e(tt).value === o()), j(mt, e(tt).label);
            }), J("click", kt, () => {
              p()(e(tt).value), Te();
            }), y(et, kt);
          });
          var Be = v(ke, 2);
          {
            var Ge = (et) => {
              var tt = l1(), st = v(f(tt), 2);
              St(st, 21, () => gi, (kt) => kt.value, (kt, ft) => {
                var it = o1();
                let mt;
                var bt = f(it);
                D(() => {
                  mt = Ve(it, 1, "segment", null, mt, { on: e(ft).value === l() }), he(it, "aria-checked", e(ft).value === l()), j(bt, e(ft).label);
                }), J("click", it, () => O()(e(ft).value)), y(kt, it);
              }), y(et, tt);
            };
            K(Be, (et) => {
              l() !== null && et(Ge);
            });
          }
          y(Le, oe);
        },
        $$slots: { default: !0 }
      });
    }, vt = (be) => {
      Ws(be, {
        label: "Style",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          hd(Le, {
            get groups() {
              return k();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, yt = (be) => {
      Ws(be, {
        label: "Filters",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          ud(Le, {
            get dimensions() {
              return e(ze);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return _();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, gt = (be) => {
      Ws(be, {
        label: "Stacks",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          {
            let oe = /* @__PURE__ */ Y(() => r()?.stacking), ke = /* @__PURE__ */ Y(() => !g() && c() !== null && c() === u());
            vd(Le, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(oe);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(ke);
              },
              get onstack() {
                return N();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, G = (be) => {
      Ws(be, {
        label: "More",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          var oe = d1(), ke = f(oe);
          {
            var Be = (et) => {
              var tt = c1();
              J("click", tt, () => de()()), y(et, tt);
            }, Ge = (et) => {
              var tt = u1(), st = Qe(tt), kt = v(st, 2), ft = v(kt, 2), it = v(ft, 2);
              J("click", st, () => location.assign("/add")), J("click", kt, () => location.assign("/people")), J("click", ft, () => $()()), J("click", it, () => location.assign("/out")), y(et, tt);
            };
            K(ke, (et) => {
              de() ? et(Be) : et(Ge, -1);
            });
          }
          y(Le, oe);
        },
        $$slots: { default: !0 }
      });
    };
    K(Ie, (be) => {
      e(ge) === "sort" ? be(dt) : e(ge) === "mix" && k() ? be(vt, 1) : e(ge) === "filters" ? be(yt, 2) : e(ge) === "stacks" ? be(gt, 3) : e(ge) === "more" && be(G, 4);
    });
  }
  In(Mt, (be) => b(U, be), () => e(U));
  var xe = v(Mt, 2);
  {
    var Fe = (be) => {
      var Le = m1(), $e = f(Le);
      {
        var oe = (Be) => {
          var Ge = g1(), et = Qe(Ge), tt = f(et), st = f(tt), kt = v(tt, 2), ft = f(kt), it = v(kt, 2);
          {
            var mt = (At) => {
              var nn = f1(), Gn = v(Qe(nn), 2), Gt = f(Gn), kn = v(Gn, 2), Hn = f(kn);
              D(
                (Oa) => {
                  j(Gt, Oa), j(Hn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => xt(x().stacks)]
              ), y(At, nn);
            };
            K(it, (At) => {
              x().stacks && At(mt);
            });
          }
          var bt = v(et, 2);
          {
            var Et = (At) => {
              var nn = h1();
              D(() => nn.disabled = ae()), J("click", nn, () => q()()), y(At, nn);
            };
            K(bt, (At) => {
              q() && At(Et);
            });
          }
          var Yt = v(bt, 2);
          {
            var It = (At) => {
              var nn = v1(), Gn = f(nn);
              D(() => {
                nn.disabled = ae(), j(Gn, ue() ? "Put back" : "Take out");
              }), J("click", nn, () => W()()), y(At, nn);
            };
            K(Yt, (At) => {
              W() && At(It);
            });
          }
          var Qt = v(Yt, 2), $t = v(Qt, 2);
          D(
            (At) => {
              j(st, At), j(ft, x().photos === 1 ? "photo" : "photos");
            },
            [() => xt(x().photos)]
          ), J("click", Qt, () => C()()), J("click", $t, () => L()()), y(Be, Ge);
        }, ke = (Be) => {
          var Ge = p1(), et = v(Qe(Ge), 2);
          J("click", et, () => S()(!1)), y(Be, Ge);
        };
        K($e, (Be) => {
          x().photos ? Be(oe) : Be(ke, -1);
        });
      }
      bn(Le, (Be) => wn?.(Be)), za(1, Le, () => qo, () => ({ duration: 180 })), za(2, Le, () => qo, () => ({ duration: 120 })), y(be, Le);
    };
    K(xe, (be) => {
      m() && !h() && be(Fe);
    });
  }
  D(
    (be) => {
      ie = Ve(Je, 1, "glass lifts tally svelte-zne36e", null, ie, { paired: i().on, loading: g() }), he(Je, "aria-busy", g()), j(Ue, be), j(ct, e(X) === 1 ? "photo" : "photos"), De = Ve(Oe, 1, "glass lifts bar svelte-zne36e", null, De, { chipped: e(le) });
    },
    [() => e(X) === null ? "…" : xt(e(X))]
  ), Pr(ne, "clientWidth", (be) => b(V, be)), y(n, ot), Nt();
}
jt(["click"]);
function w1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function y1(n, { delay: t = 0, duration: a = 400, easing: r = w1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * m}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * _}px;border-${u[1]}-width: ${k * p}px;min-${i}: 0`
  };
}
var x1 = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Ss(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = x1(), s = f(r);
  D(() => he(s, "d", a[t.name])), y(n, r);
}
var k1 = /* @__PURE__ */ E('<span class="n"> </span>'), S1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), M1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), E1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), T1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function A1(n, t) {
  Lt(t, !0), hn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [tl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ Y(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((g) => {
      const [h, m] = a[g.edge] ?? [`Up to ${g.edge} pixels`, "To zoom in further"];
      return { ...g, name: h, hint: m };
    })
  ]), s = /* @__PURE__ */ Y(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ Y(() => `${Bn(t.keeping.done)} of ${Bn(t.keeping.total)}`), l = /* @__PURE__ */ Y(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = T1(), c = f(i);
  St(c, 21, () => e(r), (g) => g.edge, (g, h) => {
    var m = S1();
    let x;
    var _ = f(m), p = f(_), k = v(p), M = f(k), P = v(_, 2);
    {
      var O = (N) => {
        var A = k1(), z = f(A);
        D((B) => j(z, B), [() => Bn(e(h).bytes)]), y(N, A);
      };
      K(P, (N) => {
        e(h).bytes && N(O);
      });
    }
    D(() => {
      x = Ve(m, 1, "item svelte-1rx2grp", null, x, { on: e(h).edge === t.keeping.level }), he(m, "aria-checked", e(h).edge === t.keeping.level), j(p, e(h).name), j(M, e(h).hint);
    }), J("click", m, () => e(h).edge !== t.keeping.level && t.onkeep(e(h).edge)), y(g, m);
  });
  var u = v(c, 2);
  {
    var d = (g) => {
      var h = E1(), m = f(h);
      {
        var x = (k) => {
          var M = M1(), P = f(M);
          let O;
          D(() => O = qt(P, "", O, { width: `${e(s) * 100}%` })), y(k, M);
        };
        K(m, (k) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && k(x);
        });
      }
      var _ = v(m, 2), p = f(_);
      D(() => j(p, e(l))), y(g, h);
    };
    K(u, (g) => {
      t.keeping.level && e(l) && g(d);
    });
  }
  y(n, i), Nt();
}
jt(["click"]);
var R1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function ds(n, t) {
  Lt(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ Z(null);
  hn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (g) => {
        const h = (1 - g) ** 3;
        return `opacity: ${Math.min(1, g * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = R1();
  let l;
  var i = f(o);
  po(i, () => t.children), In(o, (c) => b(r, c), () => e(r)), bn(o, (c) => wn?.(c)), D(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), he(o, "aria-label", t.label);
  }), J("keydown", o, function(...c) {
    _i?.apply(this, c);
  }), za(1, o, () => s, () => ({ duration: 240 })), za(2, o, () => s, () => ({ duration: 120 })), y(n, o), Nt();
}
jt(["keydown"]);
var P1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function z1(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Z(!1);
  const r = /* @__PURE__ */ Y(() => wd(t.size) / 100);
  function s(_) {
    const p = ao(t.size, _);
    p !== null && t.onzoom(p);
  }
  function o(_) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    p && (_.preventDefault(), _.stopPropagation(), s(p));
  }
  var l = P1();
  let i, c;
  var u = f(l), d = f(u);
  Ss(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), m = v(g, 2), x = f(m);
  Ss(x, { name: "larger" }), D(
    (_, p) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = qt(l, "", c, { "--at": e(r) }), u.disabled = _, he(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), rr(h, e(r) * 100), m.disabled = p;
    },
    [
      () => ao(t.size, -1) === null,
      () => ao(t.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", h, (_) => t.onzoom(yd(_.currentTarget.valueAsNumber))), J("keydown", h, o), J("pointerdown", h, () => b(a, !0)), J("pointerup", h, () => b(a, !1)), zt("pointercancel", h, () => b(a, !1)), J("change", h, () => b(a, !1)), J("click", m, () => s(1)), y(n, l), Nt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const fs = (n, t = Kt, a = Kt, r = Kt, s) => {
  let o = /* @__PURE__ */ fo(() => $l(s?.(), !1));
  var l = L1(), i = f(l);
  Ss(i, {
    get name() {
      return t();
    }
  }), D(() => {
    he(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, vc = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = D1();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = I1();
    let u;
    var d = f(c);
    D(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), he(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), y(l, c);
  }), D(() => he(o, "aria-label", t())), y(n, o);
};
var O1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), C1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), L1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), N1 = /* @__PURE__ */ E("<!> <!> <!>", 1), I1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), D1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), F1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), j1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), B1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), H1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), q1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), Y1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), U1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), W1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), K1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), G1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), X1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), V1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), Z1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), J1 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Q1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), $1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), em = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), tm = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), nm = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), am = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), rm = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), sm = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), om = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function lm(n, t) {
  Lt(t, !0);
  const a = (oe, ke = Kt, Be = Kt, Ge = Kt, et) => {
    let tt = /* @__PURE__ */ fo(() => $l(et?.(), 0));
    var st = C1();
    let kt;
    var ft = f(st);
    Ss(ft, {
      get name() {
        return Be();
      }
    });
    var it = v(ft, 2);
    {
      var mt = (bt) => {
        var Et = O1(), Yt = f(Et);
        D(() => j(Yt, e(tt))), y(bt, Et);
      };
      K(it, (bt) => {
        e(tt) && bt(mt);
      });
    }
    D(() => {
      kt = Ve(st, 1, "tool svelte-cmxzsd", null, kt, { on: e(V) === ke() }), he(st, "aria-label", Ge()), he(st, "aria-expanded", e(V) === ke());
    }), J("click", st, (bt) => Ye(ke(), bt)), y(oe, st);
  }, r = (oe) => {
    var ke = N1(), Be = Qe(ke);
    a(Be, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = v(Be, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var et = v(Ge, 2);
    fs(et, () => e(ze) === "dark" ? "sun" : "moon", () => e(ze) === "dark" ? "White background" : "Black background", () => () => b(ze, xi(e(ze) === "dark" ? "light" : "dark"), !0)), y(oe, ke);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), c = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), d = se(t, "tiles", 3, null), g = se(t, "stacked", 3, null), h = se(t, "loading", 3, !1), m = se(t, "day", 3, null), x = se(t, "selecting", 3, !1), _ = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = se(t, "onfilter", 3, () => {
  }), k = se(t, "onsort", 3, () => {
  }), M = se(t, "mixes", 3, null), P = se(t, "mix", 19, () => ({})), O = se(t, "onmix", 3, () => {
  }), N = se(t, "ondates", 3, () => {
  }), A = se(t, "onstack", 3, () => {
  }), z = se(t, "onzoom", 3, () => {
  }), B = se(t, "onclear", 3, () => {
  }), F = se(t, "onday", 3, () => {
  }), S = se(t, "onleaveday", 3, () => {
  }), C = se(t, "onselecting", 3, () => {
  }), L = se(t, "oncopy", 3, () => {
  }), q = se(t, "onstackthese", 3, null), W = se(t, "ontakeout", 3, null), ue = se(t, "seeingOut", 3, !1), ae = se(t, "fixing", 3, !1), $ = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), de = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ge = se(t, "onkeep", 3, () => {
  }), U = se(t, "onlookkeep", 3, () => {
  }), V = /* @__PURE__ */ Z(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), re = /* @__PURE__ */ Z(0), X = null, Me = /* @__PURE__ */ Z(null), ze = /* @__PURE__ */ Z(Ht(yi())), fe = /* @__PURE__ */ Z(
    !1
    // the corner's icon has opened into its words
  );
  const ve = /* @__PURE__ */ Y(() => d() ?? u()), _e = /* @__PURE__ */ Y(() => c().on ? g() ?? 0 : 0), Ke = /* @__PURE__ */ Y(() => id(s(), o())), pe = /* @__PURE__ */ Y(() => cd(e(Ke), o())), Ae = /* @__PURE__ */ Y(() => x() && !m()), le = (oe, ke) => `${xt(oe)} ${oe === 1 ? ke : ke + "s"}`, ye = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ze = /* @__PURE__ */ Y(() => s()?.sorts ?? []), at = /* @__PURE__ */ Y(() => e(Ze).flatMap((oe, ke) => ke % 2 ? [] : [
    {
      name: ye[oe.value] ?? oe.label,
      ways: e(Ze).slice(ke, ke + 2)
    }
  ])), Ee = /* @__PURE__ */ Y(() => e(at).find(({ ways: oe }) => oe.some((ke) => ke.value === l()))), Te = /* @__PURE__ */ Y(() => e(Ze).find((oe) => oe.value === l())?.label ?? "");
  function Xe(oe) {
    p()(oe.dimension, o()[oe.dimension].filter((ke) => ke !== oe.value));
  }
  function Ye(oe, ke) {
    X = ke.currentTarget;
    const { left: Be, width: Ge } = X.getBoundingClientRect();
    b(re, Be + Ge / 2), b(V, e(V) === oe ? "" : oe, !0);
  }
  Pt(() => e(V) ? io(() => b(V, "")) : void 0), Pt(() => e(Ae) && !e(V) ? io(() => C()(!1)) : void 0);
  function ut(oe) {
    oe.key !== "Escape" || !e(V) || (b(V, ""), X?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(fe) && $()(), b(fe, !e(fe));
  }
  Pt(() => {
    if (!e(fe)) return;
    const oe = setTimeout(() => b(fe, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function Mt(oe) {
    oe.target.closest(".out") || b(fe, !1), !(!e(V) || oe.target.closest(".popover, .pill, .corner")) && (oe.preventDefault(), oe.stopPropagation(), b(V, ""));
  }
  Pt(() => {
    m()?.day, e(Ae), b(V, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(V) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  hn(() => {
    const oe = document.documentElement.style, ke = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${e(Me).offsetHeight}px - var(--header-top))`));
    ke.observe(e(Me));
    for (const [Be, Ge] of Object.entries(Ne)) oe.setProperty(Be, Ge);
    return () => {
      ke.disconnect();
      for (const Be in Ne) oe.removeProperty(Be);
    };
  });
  var Je = om();
  zt("keydown", ln, ut), zt("click", ln, Mt, !0);
  var ie = Qe(Je), we = f(ie);
  let Re;
  var Ue = f(we), lt = v(we, 2), ct = f(lt), wt = v(lt, 2);
  {
    var te = (oe) => {
      var ke = F1();
      let Be;
      var Ge = f(ke);
      Ss(Ge, { name: "keep" }), D(() => {
        Be = Ve(ke, 1, "corner svelte-cmxzsd", null, Be, { away: e(fe) }), he(ke, "aria-expanded", e(V) === "keep");
      }), J("click", ke, (et) => Ye("keep", et)), y(oe, ke);
    };
    K(wt, (oe) => {
      de() && !m() && oe(te);
    });
  }
  var ne = v(wt, 2);
  {
    var Oe = (oe) => {
      var ke = j1();
      let Be;
      var Ge = f(ke);
      Ss(Ge, { name: "out" }), D(() => {
        Be = Ve(ke, 1, "out svelte-cmxzsd", null, Be, { open: e(fe) }), he(ke, "aria-expanded", e(fe));
      }), J("click", ke, ot), y(oe, ke);
    };
    K(ne, (oe) => {
      $() && !m() && oe(Oe);
    });
  }
  var De = v(ne, 2);
  {
    var ht = (oe) => {
      var ke = H1();
      St(ke, 21, () => e(pe), (Be) => Be.dimension + " " + Be.value, (Be, Ge) => {
        var et = B1(), tt = f(et), st = f(tt);
        D(() => {
          he(et, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), j(st, e(Ge).label);
        }), J("click", et, () => Xe(e(Ge))), y(Be, et);
      }), y(oe, ke);
    };
    K(De, (oe) => {
      e(pe).length && !m() && oe(ht);
    });
  }
  In(ie, (oe) => b(Me, oe), () => e(Me));
  var pt = v(ie, 2);
  let je;
  var Ie = f(pt);
  {
    var dt = (oe) => {
      var ke = X1(), Be = Qe(ke);
      fs(Be, () => "close", () => "Stop selecting", () => () => C()(!1));
      var Ge = v(Be, 2), et = f(Ge);
      {
        var tt = (it) => {
          var mt = Y1(), bt = Qe(mt), Et = f(bt), Yt = v(bt, 2);
          {
            var It = (Qt) => {
              var $t = q1(), At = f($t);
              D((nn) => j(At, nn), [() => le(_().stacks, "stack")]), y(Qt, $t);
            };
            K(Yt, (Qt) => {
              _().stacks && Qt(It);
            });
          }
          D((Qt) => j(Et, Qt), [() => le(_().photos, "photo")]), y(it, mt);
        }, st = (it) => {
          var mt = U1();
          y(it, mt);
        };
        K(et, (it) => {
          _().photos ? it(tt) : it(st, -1);
        });
      }
      var kt = v(Ge, 2);
      {
        var ft = (it) => {
          var mt = G1(), bt = Qe(mt), Et = v(bt, 2);
          {
            var Yt = ($t) => {
              var At = W1();
              D(() => At.disabled = ae()), J("click", At, () => q()()), y($t, At);
            };
            K(Et, ($t) => {
              q() && $t(Yt);
            });
          }
          var It = v(Et, 2);
          {
            var Qt = ($t) => {
              var At = K1(), nn = f(At);
              D(() => {
                At.disabled = ae(), j(nn, ue() ? "Put back" : "Take out");
              }), J("click", At, () => W()()), y($t, At);
            };
            K(It, ($t) => {
              W() && $t(Qt);
            });
          }
          J("click", bt, () => L()()), y(it, mt);
        };
        K(kt, (it) => {
          _().photos && it(ft);
        });
      }
      y(oe, ke);
    }, vt = (oe) => {
      var ke = V1(), Be = Qe(ke);
      fs(Be, () => "close", () => "Back to all photos", () => () => S()());
      var Ge = v(Be, 2);
      fs(Ge, () => "back", () => "Previous day", () => () => F()(m().previous), () => !m().previous);
      var et = v(Ge, 2);
      fs(et, () => "next", () => "Next day", () => () => F()(m().next), () => !m().next);
      var tt = v(et, 2);
      r(tt), y(oe, ke);
    }, yt = (oe) => {
      var ke = Z1(), Be = Qe(ke);
      a(Be, () => "filters", () => "filter", () => "Filters", () => e(pe).length);
      var Ge = v(Be, 2);
      a(Ge, () => "sort", () => "sort", () => "Sort");
      var et = v(Ge, 2);
      {
        var tt = (ft) => {
          a(ft, () => "mix", () => "mix", () => "Style");
        };
        K(et, (ft) => {
          M() && ft(tt);
        });
      }
      var st = v(et, 2);
      r(st);
      var kt = v(st, 2);
      fs(kt, () => "select", () => "Select", () => () => C()(!0)), y(oe, ke);
    };
    K(Ie, (oe) => {
      e(Ae) ? oe(dt) : m() ? oe(vt, 1) : oe(yt, -1);
    });
  }
  bn(pt, (oe) => wn?.(oe));
  var gt = v(pt, 2);
  {
    var G = (oe) => {
      ds(oe, {
        label: "Filters",
        get from() {
          return e(re);
        },
        children: (ke, Be) => {
          var Ge = Q1(), et = Qe(Ge), tt = v(f(et), 2);
          {
            var st = (it) => {
              var mt = J1(), bt = Qe(mt), Et = f(bt), Yt = v(bt, 2);
              D((It) => j(Et, It), [
                () => e(ve) === null ? "" : le(e(ve), "photo")
              ]), J("click", Yt, () => B()()), y(it, mt);
            };
            K(tt, (it) => {
              e(pe).length && it(st);
            });
          }
          var kt = v(et, 2), ft = f(kt);
          ud(ft, {
            get dimensions() {
              return e(Ke);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, xe = (oe) => {
      ds(oe, {
        label: "Sort",
        get from() {
          return e(re);
        },
        children: (ke, Be) => {
          var Ge = nm(), et = v(Qe(Ge), 2), tt = f(et);
          St(tt, 21, () => e(at), (mt) => mt.name, (mt, bt) => {
            var Et = $1();
            let Yt;
            var It = f(Et), Qt = f(It);
            D(() => {
              Yt = Ve(Et, 1, "item svelte-cmxzsd", null, Yt, { on: e(bt) === e(Ee) }), he(Et, "aria-checked", e(bt) === e(Ee)), j(Qt, e(bt).name);
            }), J("click", Et, () => e(bt) !== e(Ee) && k()(e(bt).ways[0].value)), y(mt, Et);
          });
          var st = v(tt, 2);
          {
            var kt = (mt) => {
              var bt = em(), Et = f(bt);
              vc(Et, () => "Order", () => e(Ee).ways, l, k), y(mt, bt);
            };
            K(st, (mt) => {
              e(Ee) && mt(kt);
            });
          }
          var ft = v(st, 2);
          {
            var it = (mt) => {
              var bt = tm(), Et = v(f(bt), 2);
              vc(Et, () => "Dates", () => gi, i, N), za(3, bt, () => y1, () => ({ duration: 200 })), y(mt, bt);
            };
            K(ft, (mt) => {
              i() !== null && mt(it);
            });
          }
          y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (oe) => {
      ds(oe, {
        label: "Style",
        get from() {
          return e(re);
        },
        children: (ke, Be) => {
          var Ge = am(), et = f(Ge);
          hd(et, {
            get groups() {
              return M();
            },
            get mix() {
              return P();
            },
            get onmix() {
              return O();
            }
          }), y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, be = (oe) => {
      ds(oe, {
        label: "Stacks",
        get from() {
          return e(re);
        },
        children: (ke, Be) => {
          var Ge = rm(), et = f(Ge);
          {
            let tt = /* @__PURE__ */ Y(() => s()?.stacking), st = /* @__PURE__ */ Y(() => !h() && u() !== null && u() === d());
            vd(et, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(tt);
              },
              get selected() {
                return _();
              },
              get none() {
                return e(st);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Le = (oe) => {
      ds(oe, {
        label: "Keep on this phone",
        get from() {
          return e(re);
        },
        children: (ke, Be) => {
          var Ge = sm(), et = v(Qe(Ge), 2);
          A1(et, {
            get keeping() {
              return de();
            },
            get onkeep() {
              return ge();
            },
            get onlook() {
              return U();
            }
          }), y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, $e = (oe) => {
      ds(oe, {
        label: "Zoom",
        get from() {
          return e(re);
        },
        slim: !0,
        children: (ke, Be) => {
          z1(ke, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    K(gt, (oe) => {
      e(V) === "filters" ? oe(G) : e(V) === "sort" ? oe(xe, 1) : e(V) === "mix" && M() ? oe(Fe, 2) : e(V) === "stacks" ? oe(be, 3) : e(V) === "keep" && de() ? oe(Le, 4) : e(V) === "zoom" && oe($e, 5);
    });
  }
  D(
    (oe, ke) => {
      he(we, "aria-busy", h()), Re = Ve(we, 1, "svelte-cmxzsd", null, Re, { loading: h() }), j(Ue, oe), j(ct, ke), je = Ve(pt, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Ae) });
    },
    [
      () => m() ? lr(m().day, "short") : e(ve) === null ? "Photos" : le(e(ve), "photo"),
      () => [
        m() ? e(ve) !== null && le(e(ve), "photo") : e(Te),
        e(_e) > 0 && le(e(_e), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, Je), Nt();
}
jt(["click"]);
function im(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Ri = "index.json", cm = /^pictures-(\d+|full)$/, Pi = () => navigator.storage.getDirectory();
async function um() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Pi()).keys()
  ) {
    const a = cm.exec(t)?.[1];
    a && n.push(Ah(a));
  }
  return n;
}
async function dm(n, { create: t = !1 } = {}) {
  const a = await (await Pi()).getDirectoryHandle(`pictures-${di(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Ri)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const fm = async (n) => (await Pi()).removeEntry(`pictures-${di(n)}`, { recursive: !0 });
async function xd(n, t, a) {
  const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const hm = xd, gc = (n, t) => xd(n, Ri, JSON.stringify(t));
async function vm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Ri && t.add(a);
  return t;
}
async function gm(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const kd = "photos.keep", bl = "photos.keep.views", pm = 4, mm = 3e4, _m = 5 * 6e4, bm = 3e3, wm = 3e7, Ks = () => Math.max(0, Number(localStorage.getItem(kd)) || 0), ym = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Gs extends Error {
}
function xm({ onState: n, onSaid: t, views: a }) {
  const r = { level: Ks(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (S) => {
    Object.assign(r, S), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), g = () => navigator.serviceWorker.controller, h = () => g()?.postMessage({ kept: !0 });
  function m() {
    return new Promise((S) => {
      const { port1: C, port2: L } = new MessageChannel();
      C.onmessage = ({ data: q }) => S(q), g().postMessage({ ask: "check" }, [L]);
    });
  }
  async function x() {
    if (!g()) return;
    l = Date.now();
    const S = await m();
    if (t(S), !S.signedOut) {
      if (!S.offline) return p(S.mark);
      l = 0, Ks() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function _(S) {
    const C = await fetch("/api/pictures", { signal: S });
    if (!C.ok) throw new Error(`/api/pictures ${C.status}`);
    const L = Oh(await C.json());
    return u({ offers: Ch(L) }), L;
  }
  function p(S = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: C } = s;
    c = !1;
    const L = () => navigator.locks.request("keep", { signal: C }, () => k(C, S));
    return o = o.then(L).catch((q) => {
      if (C.aborted) return;
      const W = q?.name === "QuotaExceededError";
      u({ state: W ? "full" : q instanceof Gs ? "wifi" : "offline" }), !W && !(q instanceof Gs) && (i = setTimeout(() => p(S), mm));
    }), o;
  }
  async function k(S, C) {
    if (S.aborted) return;
    const L = Ks();
    u({ level: L });
    for (const X of await um()) X > L && await fm(X);
    if (h(), !L) return u({ state: "", done: 0, total: 0 });
    const q = await _(S), W = [];
    let ue = 0, ae = 0;
    for (const { edge: X, bytes: Me, photos: ze } of q) {
      if (X > L || !ze.length) continue;
      const { folder: fe, packs: ve } = await dm(X, { create: !0 }), _e = await vm(fe), { good: Ke, missing: pe } = zh(ze, ve.filter(({ name: ye }) => _e.has(ye)));
      Ke.length < ve.length && await gc(fe, Ke);
      for (const { name: ye } of Ke) _e.delete(ye);
      await gm(fe, _e);
      const Ae = { folder: fe, packs: Ke }, le = Me / ze.length;
      ae += Me, ue += le * (ze.length - pe.length);
      for (const ye of Ph(pe, Rh(X))) W.push({ size: Ae, edge: X, list: ye, each: le });
    }
    if (h(), S.aborted) return;
    const $ = ae - ue, de = new Set(W.map(({ size: X }) => X));
    let ge = performance.now();
    if (u({ done: ue, total: ae, state: W.length ? "working" : "kept" }), d()) {
      if (W.length) throw new Gs();
      c = A(C);
      return;
    }
    const { quota: U = 1 / 0, usage: V = 0 } = await navigator.storage?.estimate?.() ?? {};
    if ($ > U - V) return u({ state: "full" });
    const re = $ > wm ? await B() : null;
    try {
      await z(S, C);
      const X = new AbortController(), Me = AbortSignal.any([S, X.signal]), ze = async () => {
        for (let _e; !Me.aborted && (_e = W.shift()); ) {
          if (d()) throw new Gs();
          if (Ks() !== L) return void p();
          await O(_e, Me), ue += _e.each * _e.list.length, Me.aborted || u({ done: ue }), !(performance.now() - ge < bm) && (ge = performance.now(), await M(_e.size));
        }
      };
      let fe = null;
      const ve = (_e) => {
        fe ??= _e, X.abort();
      };
      await Promise.all(Array.from({ length: pm }, () => ze().catch(ve)));
      for (const _e of de) await M(_e).catch(() => {
      });
      if (fe) throw fe;
    } finally {
      re?.release().catch(() => {
      });
    }
    S.aborted || u({ state: "kept", done: ae });
  }
  async function M({ folder: S, packs: C }) {
    await gc(S, C), h();
  }
  let P = 0;
  async function O({ edge: S, size: C, list: L }, q) {
    const W = await fetch(`/many/${di(S)}/${L.join(",")}`, { signal: q });
    if (!W.ok) throw new Error(`/many ${W.status}`);
    const ue = new Uint8Array(await W.arrayBuffer()), ae = im(ue);
    if (ae.length !== L.length) throw new Error("/many was cut short");
    const $ = ae.flatMap((ge, U) => ge ? [{ s: L[U], bytes: ue.subarray(...ge) }] : []);
    if (!$.length || q.aborted) return;
    const de = `${Date.now().toString(36)}-${P++}`;
    await hm(C.folder, de, new Blob($.map(({ bytes: ge }) => ge))), C.packs.push({ name: de, ids: $.map(({ s: ge }) => ge), sizes: $.map(({ bytes: ge }) => ge.length) });
  }
  const N = (S) => `${S} ${JSON.stringify(a().map((C) => C(null)))}`, A = (S) => !!S && localStorage.getItem(bl) !== N(S);
  async function z(S, C) {
    if (!A(C)) return;
    const L = N(C);
    for (const q of a())
      for (let W = null; ; ) {
        if (d()) throw new Gs();
        const ue = await fetch(q(W), { signal: S, priority: "low", headers: { [Eh]: "1" } });
        if (!ue.ok) throw new Error(`the lists ${ue.status}`);
        if (W = (await ue.json()).next, !W) break;
      }
    localStorage.setItem(bl, L);
  }
  async function B() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const F = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > _m) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(S) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: C }) => C.news ? x() : t(C)), document.addEventListener("visibilitychange", F), window.addEventListener("online", F), navigator.connection?.addEventListener?.("change", F), S && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, g() || await new Promise((C) => navigator.serviceWorker.addEventListener("controllerchange", C, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : _().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(S) {
      return localStorage.setItem(kd, String(S)), localStorage.removeItem(bl), S && navigator.storage?.persist?.(), u({ level: S, state: S ? "working" : "" }), g() && S ? x() : p();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), Ks() > 0 && !!g();
    }
  };
}
const km = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], pc = "That photo is no longer in the library.", mc = "The file for that photo is not where it should be.", Sm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": pc,
  "/api/reveal 404": pc,
  "/api/reveal 403": mc,
  "/api/reveal 409": mc
};
function Mm(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = km.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Sm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Em(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Tm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Em } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = Am(n), h = n.clientWidth / a.width / g, m = n.clientHeight / a.height / g, x = t.left + t.width * u, _ = t.top + t.height * d, p = a.left + a.width * u, k = a.top + a.height * d, M = (x - p) * h, P = (_ - k) * m, O = t.width / a.width, N = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + P * P)) : o,
    easing: l,
    css: (A, z) => {
      var B = z * M, F = z * P, S = A + z * O, C = A + z * N;
      return `transform: ${c} translate(${B}px, ${F}px) scale(${S}, ${C});`;
    }
  };
}
function Am(n) {
  if ("currentCSSZoom" in n)
    return (
      /** @type {number} */
      n.currentCSSZoom
    );
  for (var t = n, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
const Rm = 0.92;
async function Pm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Rm : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const zm = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, Om = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Cm = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Lm = /* @__PURE__ */ Dn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Nm = /* @__PURE__ */ Dn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), Im = /* @__PURE__ */ Dn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Dm = /* @__PURE__ */ E('<span class="n svelte-90l7ri"> </span>'), Fm = /* @__PURE__ */ E('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), jm = /* @__PURE__ */ E('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Bm(n, t) {
  Lt(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ Y(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ Y(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = jm();
  let h;
  var m = f(g);
  let x;
  var _ = f(m);
  {
    var p = (k) => {
      var M = Fm(), P = Qe(M);
      let O;
      var N = v(f(P));
      {
        var A = (ue) => {
          var ae = Lm();
          he(ae, "stroke-dasharray", c);
          let $;
          D(() => $ = qt(ae, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(ue, ae);
        };
        K(N, (ue) => {
          a() !== "failed" && ue(A);
        });
      }
      var z = v(N);
      {
        var B = (ue) => {
          var ae = Nm();
          y(ue, ae);
        };
        K(z, (ue) => {
          e(u) && ue(B);
        });
      }
      var F = v(z);
      {
        var S = (ue) => {
          var ae = Im();
          y(ue, ae);
        };
        K(F, (ue) => {
          a() === "failed" && ue(S);
        });
      }
      var C = v(P, 2), L = f(C), q = v(C, 2);
      {
        var W = (ue) => {
          var ae = Dm(), $ = f(ae);
          D((de) => j($, de), [() => Om(s())]), y(ue, ae);
        };
        K(q, (ue) => {
          a() === "full" && ue(W);
        });
      }
      D(() => {
        O = Ve(P, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), j(L, e(d));
      }), y(k, M);
    };
    K(_, (k) => {
      o() && k(p);
    });
  }
  bn(m, (k) => wn?.(k)), D(() => {
    h = qt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ve(m, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), y(n, g), Nt();
}
function Hm(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function qm(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Ym(n) {
  return { action: "remove", photos: [n.s] };
}
function Um(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Wm(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Km = 25;
function _c(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = sl(o) * a;
    s + xn + l > t && (r.push([]), s = -xn), r.at(-1).push(l), s += xn + l;
  }
  return r;
}
function bc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(sl)));
  const o = (d) => {
    const g = _c(n, t, d).length;
    return g * d + xn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Km && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = _c(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + xn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - xn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((m) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + g * (r + xn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + xn, x;
    });
  });
}
function wc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Gm(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Yr = { scale: 1, x: 0, y: 0 }, Xm = 8, Vm = 2, Zm = 2e-3, Jm = 0.01, Qm = 33, $m = (n, t, a) => Math.max(Xm, Vm * t / (Math.max(n.w, n.h, 1) * a)), e0 = 2.5, t0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? Qm : 1) * (a && Math.abs(n) < 50 ? Jm : Zm));
function yc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function eo(n, t, a, r, s) {
  return n.scale <= 1 ? Yr : {
    scale: n.scale,
    x: yc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: yc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function n0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return eo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const a0 = 8, r0 = 300, s0 = 40, o0 = 60;
function l0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [_, p] = [...s.values()];
    return p ? { x: (_.x + p.x) / 2, y: (_.y + p.y) / 2, gap: Math.max(1, Math.hypot(_.x - p.x, _.y - p.y)) } : _ && { ..._, gap: 0 };
  }
  function g({ pointerId: _, clientX: p, clientY: k, timeStamp: M }) {
    s.set(_, { x: p, y: k }), i = s.size > 1, l = { x: p, y: k }, c = { x: 0, y: 0, at: M }, o = d();
  }
  function h({ pointerId: _, clientX: p, clientY: k, timeStamp: M }) {
    if (!s.has(_)) return;
    if (s.set(_, { x: p, y: k }), !i) {
      if (Math.hypot(p - l.x, k - l.y) < a0) return;
      i = !0, o = d(), c.at = M;
      return;
    }
    const P = d(), [O, N] = [P.x - o.x, P.y - o.y];
    if (s.size > 1) n(P.gap / o.gap, o, O, N);
    else {
      const A = Math.max(1, M - c.at);
      c = { x: c.x * 0.3 + O / A * 0.7, y: c.y * 0.3 + N / A * 0.7, at: M }, t(O, N);
    }
    o = P;
  }
  function m({ pointerId: _, clientX: p, clientY: k, timeStamp: M }) {
    if (!s.delete(_)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - c.at < o0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const P = u !== null && M - u.at < r0 && Math.hypot(p - u.x, k - u.y) < s0;
    u = P ? null : { x: p, y: k, at: M }, r({ x: p, y: k }, P);
  }
  function x({ pointerId: _ }) {
    s.delete(_), i = !0, o = d();
  }
  return { down: g, move: h, up: m, cancel: x, moved: () => i };
}
const wl = (n) => {
  var t = i0();
  y(n, t);
};
var i0 = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), c0 = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), u0 = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), d0 = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), f0 = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), h0 = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), v0 = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), g0 = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), p0 = /* @__PURE__ */ E("<div><!> <!></div>"), m0 = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), _0 = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), b0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), w0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), y0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), x0 = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), k0 = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function S0(n, t) {
  Lt(t, !0);
  const a = (Q, Pe = Kt, qe = Kt, Tt = Kt) => {
    var Ot = u0(), Bt = Qe(Ot), an = v(Bt, 2);
    let jn;
    var Za = v(an, 2);
    {
      var br = (Qn) => {
        var rn = c0();
        D(() => he(rn, "src", e(Ze))), zt("load", rn, (dn) => {
          const Sn = (
            /** @type {HTMLImageElement} */
            dn.currentTarget
          );
          Sn.classList.add("loaded"), b(pe, Math.max(Sn.naturalWidth, Sn.naturalHeight), !0), b(ye, zm(Sn.naturalWidth, Sn.naturalHeight, Xu));
        }), zt("error", rn, Fe), y(Qn, rn);
      };
      K(Za, (Qn) => {
        Pe().id === e(le) && e(Ze) && e(at) === e(le) && Qn(br);
      });
    }
    D(
      (Qn, rn, dn) => {
        he(Bt, "src", Qn), he(Bt, "decoding", mn && !Tt() ? "async" : "sync"), he(an, "src", rn), he(an, "decoding", e(U) >= 0 ? "sync" : "async"), jn = Ve(an, 1, "svelte-5g1i2z", null, jn, dn);
      },
      [
        () => _s(Pe().s),
        () => jo(Pe().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ue).has(Pe().id) })
      ]
    ), zt("load", an, () => b(ue, new Set(e(ue)).add(Pe().id), !0)), y(Q, Ot);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), g = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), m = se(t, "back", 3, !1), x = se(t, "forward", 3, !1), _ = se(t, "onstep", 3, () => {
  }), p = se(t, "onreveal", 3, null), k = se(t, "ontakeout", 3, null), M = se(t, "seeingOut", 3, !1), P = se(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ Z(Ht(document.documentElement.clientWidth)), N = /* @__PURE__ */ Z(Ht(document.documentElement.clientHeight));
  const A = 84, z = 44, B = /* @__PURE__ */ Y(() => e(O) < 640), F = /* @__PURE__ */ Y(() => e(B) ? 64 : 28), S = /* @__PURE__ */ Y(() => e(B) ? 12 : 72), C = /* @__PURE__ */ Y(() => r().length > 1), L = /* @__PURE__ */ Y(() => e(C) ? `${r().length} photos in this stack` : "One photo"), q = /* @__PURE__ */ Y(() => r().findIndex((Q) => Q.id === s()));
  let W = /* @__PURE__ */ Z(null), ue = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Set()));
  const ae = /* @__PURE__ */ Y(() => Math.max(0, e(O) - e(S) * 2)), $ = /* @__PURE__ */ Y(() => Math.max(0, e(N) - e(F) - A)), de = /* @__PURE__ */ Y(() => bc(r(), e(ae), e($)));
  let ge = /* @__PURE__ */ Z(null);
  const U = /* @__PURE__ */ Y(() => Gm(r(), e(ge))), V = /* @__PURE__ */ Y(() => e(de).map((Q, Pe) => Pe === e(U) ? bc([r()[Pe]], e(ae), e($))[0] : Q)), re = /* @__PURE__ */ Y(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ Y(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(q))]), Me = 200, ze = 500, fe = /* @__PURE__ */ Y(() => e(C) ? e(U) : 0);
  let ve = /* @__PURE__ */ Z(Yr), _e = /* @__PURE__ */ Z(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ke = /* @__PURE__ */ Z(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), pe = /* @__PURE__ */ Z(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Ae = /* @__PURE__ */ Z(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), le = /* @__PURE__ */ Z(null), ye = /* @__PURE__ */ Z(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ze = /* @__PURE__ */ Z(null), at = /* @__PURE__ */ Z(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ee = /* @__PURE__ */ Y(() => ({ w: e(O), h: e(N) })), Te = (Q) => ({
    ...e(V)[Q],
    x: e(V)[Q].x + e(S),
    y: e(V)[Q].y + e(F)
  });
  function Xe(Q) {
    e(fe) < 0 || e(Gt) || (Q.preventDefault(), !e(Ae) && (it(), nn(), Ye(t0(Q), { x: Q.clientX, y: Q.clientY })));
  }
  function Ye(Q, Pe) {
    const qe = Te(e(fe)), Tt = $m(qe, e(Ie) === e(le) ? e(pe) : 0, devicePixelRatio);
    b(ve, n0(e(ve), Q, Pe, qe, e(Ee), Tt)), e(Ie) === e(le) && e(ye).state === "failed" && performance.now() - xe > gt && si(G);
  }
  const ut = 300, ot = 300;
  let Mt = 1, Ne = null, Je = !1, ie = 0, we = 0, Re = 0, Ue = !1, lt = !1, ct = /* @__PURE__ */ Z(
    !1
    // a double tap's change of size is seen to happen
  );
  const wt = l0({
    onpinch(Q, Pe, qe, Tt) {
      if (e(Gt) || e(_e) > 1.01) return;
      if (e(fe) >= 0) {
        const an = Te(e(fe)), jn = Ne && {
          x: an.x + an.w / 2 + e(ve).x + Ne.x * an.w * e(ve).scale,
          y: an.y + an.h / 2 + e(ve).y + Ne.y * an.h * e(ve).scale
        };
        Ye(Q, jn ?? Pe), b(ve, eo(e(ve), qe, Tt, an, e(Ee)));
        return;
      }
      if (Mt *= Q, Mt < 1.06) return;
      const Ot = dt(Pe), Bt = Te(Ot);
      Ne = {
        x: (Pe.x - Bt.x) / Bt.w - 0.5,
        y: (Pe.y - Bt.y) / Bt.h - 0.5
      }, Et(Ot, !1);
    },
    onpan(Q, Pe) {
      e(fe) >= 0 && e(_e) <= 1.01 && b(ve, eo(e(ve), Q, Pe, Te(e(fe)), e(Ee)));
    },
    onthrow(Q, Pe) {
      if (e(fe) < 0 || e(ve).scale <= 1 || et()) return;
      let qe = performance.now();
      const Tt = (Ot) => {
        const Bt = Math.min(Math.max(Ot - qe, 0), 32);
        if (qe = Ot, Re = 0, e(fe) < 0 || e(Gt)) return;
        const an = e(ve);
        if (b(ve, eo(e(ve), Q * Bt, Pe * Bt, Te(e(fe)), e(Ee))), Bt && e(
          ve
          // at its edge
        ).x === an.x && e(ve).y === an.y) return;
        const jn = Math.exp(-Bt / ot);
        [Q, Pe] = [Q * jn, Pe * jn], Math.hypot(Q, Pe) > 0.03 && (Re = requestAnimationFrame(Tt));
      };
      Re = requestAnimationFrame(Tt);
    },
    ontap(Q, Pe) {
      if (Je) return Xn();
      !Pe || e(fe) < 0 || e(Gt) || e(_e) > 1.01 || (ie = performance.now() + ut, it(), b(ct, !et()), e(ve).scale > 1 ? b(ve, Yr) : Ye(e0, Q));
    }
  });
  function te() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(we);
  }
  function ne(Q) {
    Q.target.closest(".lane, .actions, .tools") || (Ue = Re !== 0, te(), b(ct, !1), Mt = 1, Ne = null, Je = !Q.target.closest(".frame"), wt.down(Q));
  }
  function Oe(Q) {
    if (Q.pointerType !== "touch") return je();
    wt.up(Q), (wt.moved() || Ue) && (ie = performance.now() + ut);
  }
  function De(Q, Pe) {
    performance.now() < ie || (Q !== e(U) ? Et(Q, Pe.detail === 0) : lt && Pe.detail !== 0 ? (clearTimeout(we), we = setTimeout(() => e(U) >= 0 && !e(Gt) && Yt(), ut)) : Yt());
  }
  function ht(Q) {
    e(ve).scale <= 1 || b(Ae, { x: Q.clientX, y: Q.clientY, gone: !1 }, !0);
  }
  function pt(Q) {
    if (!e(Ae)) return;
    const [Pe, qe] = [Q.clientX - e(Ae).x, Q.clientY - e(Ae).y];
    !e(Ae).gone && Math.hypot(Pe, qe) < 4 || (b(ve, eo(e(ve), Pe, qe, Te(e(fe)), e(Ee))), b(Ae, { x: Q.clientX, y: Q.clientY, gone: !0 }, !0));
  }
  function je() {
    if (e(Ae)?.gone) {
      const Q = (Pe) => Pe.stopPropagation();
      window.addEventListener("click", Q, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Q, { capture: !0 }));
    }
    b(Ae, null);
  }
  const Ie = /* @__PURE__ */ Y(() => r()[e(fe)]?.id);
  Pt(() => {
    e(Ie), b(ve, Yr), b(Ae, null), b(ct, !1), te(), fn(() => e(ye).state) === "loading" && b(le, null);
  });
  function dt({ x: Q, y: Pe }) {
    const qe = (Tt) => {
      const Ot = Te(Tt);
      return Math.hypot(Ot.x + Ot.w / 2 - Q, Ot.y + Ot.h / 2 - Pe);
    };
    return r().reduce((Tt, Ot, Bt) => qe(Bt) < qe(Tt) ? Bt : Tt, 0);
  }
  const vt = () => !mn || Cm(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), yt = /* @__PURE__ */ Y(() => {
    const Q = e(ve).scale * e(_e);
    if (e(Gt) || Q <= 1.01 && (e(fe) < 0 || !vt())) return null;
    const { x: Pe, y: qe } = e(Ke), Tt = window.visualViewport, Ot = e(fe) < 0 ? dt({ x: Pe + Tt.width / 2, y: qe + Tt.height / 2 }) : e(fe);
    return e(V)[Ot] && Nh(Math.max(e(V)[Ot].w, e(V)[Ot].h) * devicePixelRatio * Q) ? r()[Ot].id : null;
  });
  Pt(() => {
    const Q = e(yt) ?? (e(fe) >= 0 && !e(Gt) && vt() ? e(Ie) : null);
    if (!Q) return;
    const Pe = setTimeout(() => b(le, Q, !0), e(yt) ? Me : ze);
    return () => clearTimeout(Pe);
  }), Pt(() => {
    e(yt) && b(at, e(yt), !0);
  });
  const gt = 1e3;
  let G = /* @__PURE__ */ Z(0), xe = 0;
  function Fe() {
    xe = performance.now(), b(ye, { state: "failed" });
  }
  Pt(() => {
    e(G);
    const Q = e(le), Pe = fn(() => r().find((Ot) => Ot.id === Q)?.s);
    if (b(pe, 0), b(ye, { state: null }), !Pe) return;
    const qe = new AbortController();
    let Tt = null;
    return b(ye, { state: "loading", share: null }), Pm(Ih(Pe), (Ot) => !qe.signal.aborted && b(ye, { state: "loading", share: Ot }), qe.signal).then((Ot) => {
      qe.signal.aborted || (Ot ? b(Ze, Tt = URL.createObjectURL(Ot), !0) : b(ye, { state: "most" }));
    }).catch(() => qe.signal.aborted || Fe()), () => {
      qe.abort(), b(Ze, null), Tt && URL.revokeObjectURL(Tt);
    };
  }), hn(() => {
    const Q = window.visualViewport, Pe = () => {
      e(_e) !== Q.scale && nn(), b(_e, Q.scale, !0), b(Ke, { x: Q.offsetLeft, y: Q.offsetTop });
    };
    Pe();
    for (const qe of ["resize", "scroll"]) Q.addEventListener(qe, Pe);
    return () => {
      for (const qe of ["resize", "scroll"]) Q.removeEventListener(qe, Pe);
    };
  });
  function be(Q, Pe, qe) {
    const Tt = Q.id === s() || qe === e(U) ? o() : l().get(Q.id);
    return Tt ? wc(
      {
        x: Tt.left - e(S),
        y: Tt.top - e($e) - e(F),
        w: Tt.width,
        h: Tt.height
      },
      Pe
    ) : null;
  }
  let Le = window.scrollY, $e = /* @__PURE__ */ Z(0);
  Pt(() => {
    o(), Le = window.scrollY;
  });
  let oe = /* @__PURE__ */ Z(null);
  const ke = /* @__PURE__ */ Y(() => e(X)?.id);
  Pt(() => {
    const Q = e(ke);
    let Pe = !0;
    const qe = setTimeout(
      async () => {
        const Tt = await i()(Q);
        Pe && b(oe, Tt, !0);
      },
      90
    );
    return () => {
      Pe = !1, clearTimeout(qe);
    };
  });
  const Be = 220, Ge = 110, et = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tt = /* @__PURE__ */ Z(null), st = null, kt = 0;
  const ft = (Q) => e(W)?.querySelectorAll(".frame")[Q];
  function it() {
    st?.cancel(), st = null, b(tt, null);
  }
  async function mt(Q, Pe) {
    const qe = e(W).querySelector(".frames").getBoundingClientRect(), Tt = ft(Q).getBoundingClientRect();
    if (it(), b(ge, Pe, !0), et() || (b(tt, r()[Q].id, !0), await Rr(), !e(
      W
      // closed meanwhile
    ))) return;
    const Ot = {
      x: Tt.left - qe.left,
      y: Tt.top - qe.top,
      w: Tt.width,
      h: Tt.height
    }, Bt = ft(Q)?.animate({ transform: [wc(Ot, e(V)[Q]) ?? "none", "none"] }, {
      duration: Be,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Bt) return it();
    st = Bt, Bt.onfinish = () => st === Bt && it();
  }
  let bt = !1;
  function Et(Q, Pe) {
    e(Gt) || (bt = Pe, mt(Q, { id: r()[Q].id, at: Q }), e(W).focus({ preventScroll: !0 }));
  }
  async function Yt() {
    const Q = e(U);
    b(ve, Yr), await mt(Q, null), bt && e(W) && ft(Q)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function It(Q) {
    const Pe = e(U) + Q;
    Pe < 0 || Pe >= r().length || (it(), b(ge, { id: r()[Pe].id, at: Pe }, !0));
  }
  Pt(() => {
    e(U), r().length < 2 && b(ge, null), Rr().then(() => {
      document.activeElement === document.body && e(W)?.focus({ preventScroll: !0 });
    });
  });
  const Qt = 1600;
  let $t = /* @__PURE__ */ Z(!1), At = 0;
  function nn() {
    b($t, !1), clearTimeout(At), At = setTimeout(() => b($t, !0), Qt);
  }
  const Gn = 220;
  let Gt = /* @__PURE__ */ Z(!1), kn = 0;
  const Hn = 2400, Oa = /* @__PURE__ */ Y(() => e(ye).state !== null && e(ye).state !== "loading");
  let la = /* @__PURE__ */ Z(!1);
  Pt(() => {
    if (!e(Oa)) return;
    b(la, !0);
    const Q = setTimeout(() => b(la, !1), Hn);
    return () => {
      clearTimeout(Q), b(la, !1);
    };
  });
  const Ca = /* @__PURE__ */ Y(() => e(ye).state !== null && e(ve).scale * e(_e) > 1.01 && !e(Gt) && (e(fe) < 0 || e(Ie) === e(le)) && (!e(Oa) || e(la) || !e($t)));
  function Xn() {
    e(Gt) || (it(), b(ve, Yr), b($e, window.scrollY - Le), b(Gt, !0), kn = setTimeout(P(), Gn));
  }
  function wa(Q, Pe = !1) {
    if (e(Gt)) return;
    if (e(U) < 0) {
      _()(Q, Pe);
      return;
    }
    const qe = performance.now();
    Pe && qe - kt < Ge || (kt = qe, It(Q));
  }
  function as(Q) {
    const Pe = [...e(W).querySelectorAll("button:not(:disabled)")].filter((Ot) => Ot.checkVisibility({ visibilityProperty: !0 })), qe = Pe.indexOf(document.activeElement), Tt = qe >= 0 || document.activeElement === e(W);
    (Q.shiftKey ? qe > 0 : Tt && qe < Pe.length - 1) || (Q.preventDefault(), Pe.at(Q.shiftKey ? -1 : 0)?.focus());
  }
  function Ds(Q) {
    if (!(Q.altKey || Q.ctrlKey || Q.metaKey)) {
      if (Q.key === "Tab") {
        as(Q);
        return;
      }
      if (Q.key === "Escape") {
        e(ve).scale > 1 ? b(ve, Yr) : e(U) >= 0 && !e(Gt) ? Yt() : Xn();
        return;
      }
      if ((Q.key === "Enter" || Q.key === " ") && Q.target === e(W)) {
        if (Q.preventDefault(), Q.repeat || !e(C)) return;
        e(U) >= 0 ? Yt() : Et(Math.max(0, e(q)), !1);
        return;
      }
      Q.key !== "ArrowLeft" && Q.key !== "ArrowRight" || (Q.preventDefault(), wa(Q.key === "ArrowLeft" ? -1 : 1, Q.repeat));
    }
  }
  function Or(Q) {
    if (!(Q.button !== 0 || !e(W).contains(Q.target))) {
      if (lt = Q.pointerType === "touch", lt) return ne(Q);
      Q.target.closest(".frame.near") && ht(Q), Q.target.closest(".frame, .lane, .actions") || Xn();
    }
  }
  hn(() => io(Xn)), Pt(() => e(U) >= 0 ? io(() => !e(Gt) && Yt()) : void 0), hn(() => (e(W)?.focus(), nn(), () => {
    st?.cancel(), te(), clearTimeout(At), clearTimeout(kn);
  }));
  var qn = k0();
  zt("keydown", ln, Ds), zt("pointerdown", ln, Or), zt("pointermove", ln, (Q) => (nn(), Q.pointerType === "touch" ? wt.move(Q) : pt(Q))), zt("pointerup", ln, Oe), zt("pointercancel", ln, (Q) => (wt.cancel(Q), je()));
  let hr, vr;
  var Fn = f(qn);
  let gr, Cr;
  St(Fn, 31, r, (Q) => Q.id, (Q, Pe, qe) => {
    var Tt = p0();
    let Ot, Bt;
    var an = f(Tt);
    {
      var jn = (rn) => {
        var dn = d0(), Sn = f(dn);
        a(Sn, () => e(Pe), () => e(V)[e(qe)], () => e(qe) === e(q)), D(() => he(dn, "aria-label", e(qe) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(q) ? ", the cover" : ""}`)), J("click", dn, (Ja) => De(e(qe), Ja)), y(rn, dn);
      }, Za = (rn) => {
        var dn = f0(), Sn = f(dn);
        a(Sn, () => e(Pe), () => e(V)[e(qe)], () => !0), y(rn, dn);
      };
      K(an, (rn) => {
        e(C) ? rn(jn) : rn(Za, -1);
      });
    }
    var br = v(an, 2);
    {
      var Qn = (rn) => {
        var dn = g0();
        let Sn;
        var Ja = f(dn);
        {
          var os = (ca) => {
            var w = h0(), T = f(w);
            wl(T), y(ca, w);
          }, ls = (ca) => {
            var w = v0(), T = f(w);
            wl(T), J("click", w, () => d()("cover", e(Pe))), y(ca, w);
          };
          K(Ja, (ca) => {
            e(qe) === e(q) ? ca(os) : ca(ls, -1);
          });
        }
        var is = v(Ja, 2);
        D(() => Sn = Ve(dn, 1, "tools svelte-5g1i2z", null, Sn, {
          small: e(V)[e(qe)].w < 264,
          tiny: e(V)[e(qe)].w < 130
        })), J("click", is, () => d()("remove", e(Pe))), y(rn, dn);
      };
      K(br, (rn) => {
        e(C) && u() && rn(Qn);
      });
    }
    D(
      (rn, dn) => {
        Ot = Ve(Tt, 1, "frame svelte-5g1i2z", null, Ot, rn), Bt = qt(Tt, "", Bt, dn);
      },
      [
        () => ({
          cover: e(qe) === e(q),
          large: e(qe) === e(U),
          top: e(Pe).id === e(tt),
          near: e(qe) === e(fe) && e(ve).scale > 1,
          eased: e(qe) === e(fe) && e(ct),
          held: e(qe) === e(fe) && e(Ae) !== null,
          flies: e(qe) === e(q) || l().has(e(Pe).id) || e(Gt) && e(qe) === e(U)
        }),
        () => ({
          left: `${e(V)[e(qe)].x ?? ""}px`,
          top: `${e(V)[e(qe)].y ?? ""}px`,
          width: `${e(V)[e(qe)].w ?? ""}px`,
          height: `${e(V)[e(qe)].h ?? ""}px`,
          "--flight": be(e(Pe), e(V)[e(qe)], e(qe)),
          scale: e(qe) === e(fe) && e(ve).scale > 1 ? e(ve).scale : null,
          translate: e(qe) === e(fe) && e(ve).scale > 1 ? `${e(ve).x}px ${e(ve).y}px` : null
        })
      ]
    ), dh(Tt, () => Tm, () => ({ duration: e(U) >= 0 || et() ? 0 : 220 })), y(Q, Tt);
  });
  var ya = v(Fn, 2);
  let He;
  var xa = f(ya);
  {
    var Fs = (Q) => {
      var Pe = m0(), qe = f(Pe);
      D(() => j(qe, e(re))), y(Q, Pe);
    };
    K(xa, (Q) => {
      e(C) && Q(Fs);
    });
  }
  var Lr = v(xa, 2), pr = f(Lr), Vn = v(Lr, 2);
  {
    var Nr = (Q) => {
      var Pe = _0(), qe = Qe(Pe);
      let Tt;
      var Ot = f(qe);
      wl(Ot);
      var Bt = v(Ot, 1, !0), an = v(qe, 2), jn = f(an);
      D(() => {
        Tt = Ve(qe, 1, "crown svelte-5g1i2z", null, Tt, { on: e(U) === e(q) }), he(qe, "aria-disabled", e(U) === e(q)), j(Bt, e(U) === e(q) ? "Cover" : "Make cover"), j(jn, e(B) ? "Take out" : "Take out of stack");
      }), J("click", qe, () => e(U) !== e(q) && d()("cover", e(X))), J("click", an, () => d()("remove", e(X))), y(Q, Pe);
    }, rs = (Q) => {
      var Pe = b0(), qe = v(f(Pe)), Tt = f(qe);
      D(
        (Ot) => {
          Pe.disabled = !e(oe)?.day, j(Tt, Ot);
        },
        [() => e(oe)?.day ? xt(e(oe).count) : ""]
      ), J("click", Pe, () => c()(s())), y(Q, Pe);
    };
    K(Vn, (Q) => {
      e(U) >= 0 && u() ? Q(Nr) : c() && Q(rs, 1);
    });
  }
  var Ka = v(Vn, 2);
  {
    var ss = (Q) => {
      var Pe = w0();
      D(() => he(Pe, "title", e(C) && e(U) < 0 ? "Show the cover in its folder" : null)), J("click", Pe, () => p()(e(X))), y(Q, Pe);
    };
    K(Ka, (Q) => {
      p() && !(e(B) && e(U) >= 0) && Q(ss);
    });
  }
  var Ir = v(Ka, 2);
  {
    var Dr = (Q) => {
      var Pe = y0(), qe = f(Pe);
      D(() => j(qe, M() ? "Put back" : "Take out")), J("click", Pe, () => k()(e(X))), y(Q, Pe);
    };
    K(Ir, (Q) => {
      k() && (!e(C) || e(U) >= 0) && Q(Dr);
    });
  }
  var Ga = v(Ir, 2);
  {
    var Fr = (Q) => {
      var Pe = x0(), qe = f(Pe);
      D(() => j(qe, e(C) ? "Reset stack" : "Put back in stack")), J("click", Pe, () => d()("reset")), y(Q, Pe);
    }, js = /* @__PURE__ */ Y(() => e(U) < 0 && u() && (e(C) || Wm(u())));
    K(Ga, (Q) => {
      e(js) && Q(Fr);
    });
  }
  bn(ya, (Q) => wn?.(Q));
  var jr = v(ya, 2);
  Bm(jr, kh(() => e(ye), {
    get shown() {
      return e(Ca);
    },
    get corner() {
      return e(Ke);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var mr = v(jr, 2);
  let ka, Br;
  var Zn = f(mr);
  bn(Zn, (Q) => wn?.(Q));
  var _r = v(mr, 2);
  let Xa, Va;
  var Ut = f(_r);
  bn(Ut, (Q) => wn?.(Q));
  var Jn = v(_r, 2);
  let Cn;
  var ia = f(Jn);
  bn(ia, (Q) => wn?.(Q)), In(qn, (Q) => b(W, Q), () => e(W)), D(
    (Q) => {
      hr = Ve(qn, 1, "glass pane svelte-5g1i2z", null, hr, {
        resting: e($t),
        leaving: e(Gt),
        still: h(),
        fixing: g()
      }), he(qn, "aria-label", e(L)), vr = qt(qn, "", vr, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), gr = Ve(Fn, 1, "frames svelte-5g1i2z", null, gr, { one: e(U) >= 0, moving: e(tt) !== null }), Cr = qt(Fn, "", Cr, { inset: `${e(F) ?? ""}px ${e(S) ?? ""}px 84px` }), He = Ve(ya, 1, "glass actions svelte-5g1i2z", null, He, { narrow: e(B) }), j(pr, Q), ka = Ve(mr, 1, "lane svelte-5g1i2z", null, ka, { narrow: e(B) }), Br = qt(mr, "", Br, {
        width: "44px",
        left: `${(e(B) ? e(S) : (e(S) - z) / 2) ?? ""}px`
      }), he(Zn, "title", `${e(U) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(Zn, "aria-label", e(U) >= 0 ? "Previous in this stack" : "Previous"), Zn.disabled = e(U) >= 0 ? e(U) === 0 : !m(), Xa = Ve(_r, 1, "lane svelte-5g1i2z", null, Xa, { narrow: e(B) }), Va = qt(_r, "", Va, {
        width: "44px",
        right: `${(e(B) ? e(S) : (e(S) - z) / 2) ?? ""}px`
      }), he(Ut, "title", `${e(U) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(Ut, "aria-label", e(U) >= 0 ? "Next in this stack" : "Next"), Ut.disabled = e(U) >= 0 ? e(U) === r().length - 1 : !x(), Cn = qt(Jn, "", Cn, {
        width: "44px",
        right: `${(e(B) ? e(S) : (e(S) - z) / 2) ?? ""}px`
      }), he(ia, "title", e(U) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(oe)?.day ? lr(e(oe).day, e(B) ? "short" : "long") : ""
    ]
  ), zt("wheel", qn, Xe), J("click", Zn, () => wa(-1)), J("click", Ut, () => wa(1)), J("click", ia, Xn), Pr(qn, "clientWidth", (Q) => b(O, Q)), Pr(qn, "clientHeight", (Q) => b(N, Q)), y(n, qn), Nt();
}
jt(["click"]);
var M0 = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), E0 = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), T0 = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), A0 = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function R0(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
  async function o() {
    b(r, !0), b(s, null);
    try {
      b(a, await Zt.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(r, !1);
    }
  }
  var l = A0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var m = M0(), x = f(m);
      D(() => j(x, e(s))), y(h, m);
    }, g = (h) => {
      var m = ta(), x = Qe(m);
      {
        var _ = (k) => {
          var M = E0(), P = f(M);
          D(
            (O) => j(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, M);
        }, p = (k) => {
          var M = T0(), P = f(M), O = f(P), N = v(P, 2), A = f(N);
          D(
            (z) => {
              j(O, z), j(A, e(a).command);
            },
            [() => xt(e(a).worklist)]
          ), y(k, M);
        };
        K(x, (k) => {
          e(a).worklist === 0 ? k(_) : k(p, -1);
        });
      }
      y(h, m);
    };
    K(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  D(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), y(n, l), Nt();
}
jt(["click"]);
var P0 = /* @__PURE__ */ E("<button> </button>"), z0 = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), O0 = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), C0 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), L0 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), N0 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), I0 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), D0 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), F0 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), j0 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function B0(n, t) {
  Lt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((X) => X.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const X = await Zt.rebuildStatus();
      b(r, X, !0), b(o, null), X.state === "done" && X.started_at !== e(i) && (b(i, X.started_at, !0), t.oncomplete?.());
    } catch (X) {
      b(o, String(X), !0);
    }
  }
  hn(() => {
    g();
  }), Pt(() => {
    if (!e(c)) return;
    const X = setInterval(g, 700);
    return () => clearInterval(X);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(r, await Zt.rebuild(), !0);
    } catch (X) {
      b(o, String(X), !0);
    }
  }
  var m = j0(), x = Qe(m), _ = f(x), p = f(_), k = v(_, 2);
  {
    var M = (X) => {
      var Me = P0();
      let ze;
      var fe = f(Me);
      D(() => {
        ze = Ve(Me, 1, "link svelte-1xjbga", null, ze, { bad: e(r).state === "failed" }), j(fe, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", Me, () => b(s, !0)), y(X, Me);
    };
    K(k, (X) => {
      e(r) && e(r).state !== "idle" && X(M);
    });
  }
  var P = v(x, 2), O = f(P), N = f(O), A = f(N), z = v(N, 2);
  {
    var B = (X) => {
      var Me = z0(), ze = f(Me);
      D(() => j(ze, e(o))), y(X, Me);
    };
    K(z, (X) => {
      e(o) && X(B);
    });
  }
  var F = v(z, 2), S = f(F);
  {
    var C = (X) => {
      var Me = un();
      D(() => j(Me, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(X, Me);
    }, L = (X) => {
      var Me = un("The grid now matches your rules.");
      y(X, Me);
    }, q = (X) => {
      var Me = un("This can take a few minutes. You can close this and it carries on.");
      y(X, Me);
    };
    K(S, (X) => {
      e(r)?.state === "failed" ? X(C) : e(r)?.state === "done" ? X(L, 1) : e(c) && X(q, 2);
    });
  }
  var W = v(F, 2);
  {
    var ue = (X) => {
      var Me = O0(), ze = f(Me);
      D(() => j(ze, e(r).error)), y(X, Me);
    };
    K(W, (X) => {
      e(r)?.state === "failed" && X(ue);
    });
  }
  var ae = v(W, 2);
  St(ae, 21, () => e(r)?.steps ?? [], Ea, (X, Me) => {
    var ze = D0(), fe = f(ze), ve = f(fe), _e = f(ve);
    {
      var Ke = (ut) => {
        var ot = C0();
        y(ut, ot);
      }, pe = (ut) => {
        var ot = L0();
        y(ut, ot);
      }, Ae = (ut) => {
        var ot = N0();
        D(() => he(ot, "r", e(Me).state === "running" ? 4 : 2)), y(ut, ot);
      };
      K(_e, (ut) => {
        e(Me).state === "done" ? ut(Ke) : e(Me).state === "failed" ? ut(pe, 1) : ut(Ae, -1);
      });
    }
    var le = v(fe, 2), ye = f(le), Ze = v(ye), at = f(Ze), Ee = v(le, 2), Te = f(Ee), Xe = v(Ee, 2);
    {
      var Ye = (ut) => {
        var ot = I0(), Mt = v(f(ot), 2), Ne = f(Mt);
        D(
          (Je) => {
            ot.open = e(Me).state === "failed", j(Ne, Je);
          },
          [() => e(Me).log.join(`
`)]
        ), y(ut, ot);
      };
      K(Xe, (ut) => {
        e(Me).log.length && ut(Ye);
      });
    }
    D(() => {
      Ve(ze, 1, el(e(Me).state), "svelte-1xjbga"), j(ye, a[e(Me).name] ?? e(Me).name), j(at, `, ${e(Me).state ?? ""}`), j(Te, e(Me).seconds === null ? "" : e(Me).seconds + " s");
    }), y(X, ze);
  });
  var $ = v(ae, 2);
  {
    var de = (X) => {
      var Me = F0(), ze = v(f(Me), 6), fe = f(ze);
      D(() => j(fe, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(X, Me);
    };
    K($, (X) => {
      e(u) && X(de);
    });
  }
  var ge = v($, 2), U = f(ge), V = f(U), re = v(U, 2);
  ti(re), In(P, (X) => b(l, X), () => e(l)), D(() => {
    _.disabled = e(c), j(p, e(c) ? "Applying…" : "Apply to grid"), j(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(V, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", _, h), zt("close", P, () => b(s, !1)), J("click", P, (X) => X.target === e(l) && b(s, !1)), J("click", re, () => b(s, !1)), y(n, m), Nt();
}
jt(["click"]);
var H0 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), xc = /* @__PURE__ */ E("<option> </option>"), q0 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Y0 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function U0(n, t) {
  Lt(t, !0);
  let a = se(t, "candidate", 3, null), r = se(t, "saving", 3, !1), s = se(t, "counts", 3, null), o = se(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ Y(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ Y(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, N = Bn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const A = `${xt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${N})`;
    return O > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function _(O, N) {
    const A = { ...a(), [O]: N };
    if (O === "column") {
      const z = i[N] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(N) ? 0 : "";
    }
    O === "op" && N === "is null" && (A.value = null), O === "value" && d.has(A.column) && (A.value = Number(N) || 0), t.onedit(A);
  }
  var p = ta(), k = Qe(p);
  {
    var M = (O) => {
      var N = H0(), A = f(N), z = f(A), B = v(A, 2);
      D((F) => j(z, `Showing ${F ?? ""}.`), [() => Yo(a()).toLowerCase()]), J("click", B, function(...F) {
        t.onclear?.apply(this, F);
      }), y(O, N);
    }, P = (O) => {
      var N = Y0(), A = f(N), z = f(A), B = f(z);
      B.value = B.__value = "exclude";
      var F = v(B);
      F.value = F.__value = "include";
      var S;
      wo(z);
      var C = v(z, 2);
      St(C, 21, () => l, Ea, (pe, Ae) => {
        var le = xc(), ye = f(le), Ze = {};
        D(() => {
          j(ye, c[e(Ae)]), Ze !== (Ze = e(Ae)) && (le.value = (le.__value = e(Ae)) ?? "");
        }), y(pe, le);
      });
      var L;
      wo(C);
      var q = v(C, 2);
      St(q, 21, () => e(g), Ea, (pe, Ae) => {
        var le = xc(), ye = f(le), Ze = {};
        D(() => {
          j(ye, u[e(Ae)]), Ze !== (Ze = e(Ae)) && (le.value = (le.__value = e(Ae)) ?? "");
        }), y(pe, le);
      });
      var W;
      wo(q);
      var ue = v(q, 2);
      {
        var ae = (pe) => {
          var Ae = q0();
          D(() => rr(Ae, a().value ?? "")), J("input", Ae, (le) => _("value", le.currentTarget.value)), y(pe, Ae);
        };
        K(ue, (pe) => {
          e(h) && pe(ae);
        });
      }
      var $ = v(ue, 2), de = f($);
      de.value = de.__value = "end";
      var ge = v(de);
      ge.value = ge.__value = "0";
      var U;
      wo($);
      var V = v(A, 2), re = f(V), X = f(re), Me = f(X), ze = v(X, 2), fe = f(ze), ve = v(re, 2), _e = f(ve), Ke = v(ve, 2);
      D(
        (pe, Ae, le) => {
          S !== (S = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", Js(z, a().decision ?? "exclude")), L !== (L = a().column) && (C.value = (C.__value = a().column) ?? "", Js(C, a().column)), W !== (W = a().op) && (q.value = (q.__value = a().op) ?? "", Js(q, a().op)), U !== (U = pe) && ($.value = ($.__value = pe) ?? "", Js($, pe)), j(Me, e(x)), he(ze, "title", Ae), j(fe, le), ve.disabled = r(), j(_e, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Ug(a()),
          () => Yo(a())
        ]
      ), J("change", z, (pe) => _("decision", pe.currentTarget.value)), J("change", C, (pe) => _("column", pe.currentTarget.value)), J("change", q, (pe) => _("op", pe.currentTarget.value)), J("change", $, (pe) => _("at", pe.currentTarget.value)), J("click", ve, function(...pe) {
        t.onconfirm?.apply(this, pe);
      }), J("click", Ke, function(...pe) {
        t.onclear?.apply(this, pe);
      }), y(O, N);
    };
    K(k, (O) => {
      a() && t.screen.rule === !1 ? O(M) : a() && O(P, 1);
    });
  }
  y(n, p), Nt();
}
jt(["click", "change", "input"]);
var W0 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), K0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), G0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), X0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function V0(n, t) {
  Lt(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = X0(), l = f(o), i = v(f(l));
  {
    var c = (_) => {
      var p = W0(), k = f(p);
      D(() => j(k, a().length)), y(_, p);
    };
    K(i, (_) => {
      a().length && _(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  St(h, 19, a, (_) => _.id, (_, p, k) => {
    var M = K0(), P = f(M), O = f(P), N = v(P, 2), A = f(N), z = v(N, 2);
    let B;
    var F = f(z), S = v(z, 2), C = f(S), L = v(S, 2), q = f(L), W = v(q, 2), ue = v(W, 2);
    D(
      (ae, $, de) => {
        j(O, e(k) + 1), he(N, "title", e(p).predicate), j(A, ae), B = Ve(z, 1, "dec svelte-aof9c2", null, B, { exclude: e(p).decision === "exclude" }), j(F, e(p).decision === "exclude" ? "Exclude" : "Keep"), j(C, `${$ ?? ""} files · ${de ?? ""}`), q.disabled = s() || e(k) === 0, he(q, "aria-label", `Move rule ${e(k) + 1} up`), W.disabled = s() || e(k) === a().length - 1, he(W, "aria-label", `Move rule ${e(k) + 1} down`), ue.disabled = s(), he(ue, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Yo(e(p).term),
        () => xt(e(p).paths),
        () => Bn(e(p).bytes)
      ]
    ), J("click", q, () => t.onmove(e(p), e(k) - 1)), J("click", W, () => t.onmove(e(p), e(k) + 1)), J("click", ue, () => t.ondelete(e(p))), y(_, M);
  });
  var m = v(h, 2);
  {
    var x = (_) => {
      var p = G0(), k = v(f(p), 6), M = f(k);
      D((P, O) => j(M, `${P ?? ""} files · ${O ?? ""}`), [
        () => xt(r().paths),
        () => Bn(r().bytes)
      ]), y(_, p);
    };
    K(m, (_) => {
      r() && _(x);
    });
  }
  D(() => j(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Nt();
}
jt(["click"]);
function Ko(n) {
  return n.k ?? n.s;
}
function hs(n) {
  const t = n.m ?? [n];
  return {
    key: Ko(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function Z0(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || J0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function J0(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function kc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function yl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function Q0(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function $0(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Sd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Sd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function e_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return $0(n) + `
` + a;
}
function t_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => zn(n[u.from]) !== zn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, m = null, x = !1, _ = Is) {
      (!(d === r && g === s && m === o && x === l && _ === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = m, l = x, i = _), n = u, !(r <= 0) && (a = zo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Ln(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : zr(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[Md(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Ln(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => n_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function Md(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function n_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Md(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = ir(n[d], t, a, r)[s - n[d].from], m = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: m };
  const x = (k) => Math.max(k.x - m, m - k.x - k.w, 0);
  return { at: ir(n[g], t, a, r).reduce(
    (k, M) => x(M) < x(k) ? M : k
  ).index, goal: m };
  function p(k) {
    return Ln(n, k, k)[0];
  }
}
function a_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: _, top: p }, k) => {
    if (!_) return;
    const M = _.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: _, top: p, end: Math.max(p, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((_) => _.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((_) => {
    const p = { year: _.year, y: m, tall: u + (_ === g ? 12 * c : 0), slots: Array(12).fill(null) }, k = _ === g ? c : Math.max(0, u - c) / 12;
    for (const M of _.held) {
      const P = Number(M.day.slice(5, 7)) - 1, O = l ? 11 - P : P;
      p.slots[O] = { ...M, y: m + c + O * k, tall: k };
    }
    return m += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function xl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var r_ = /* @__PURE__ */ E("<b> </b>"), s_ = /* @__PURE__ */ E("<div><span> </span> <!></div>"), o_ = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function l_(n, t) {
  Lt(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Z(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Z(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ Z(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Z(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ Y(() => a_(a(), e(g), e(l), e(d))), m = /* @__PURE__ */ Y(() => e(h).rungs), x = /* @__PURE__ */ Y(() => e(i) === null || !e(m).length ? null : xl(e(h), e(i))), _ = /* @__PURE__ */ Y(() => {
    const C = Array.from({ length: 12 }, (L, q) => Yh(`2001-${String(q + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? C.reverse() : C;
  });
  Pt(() => {
    const C = e(o)?.slice(0, 4);
    if (e(c) || !C) return;
    const L = setTimeout(() => b(d, C, !0), s);
    return () => clearTimeout(L);
  });
  let p = null;
  Pt(() => {
    r() || !a().length || (p = null, fn(M));
  });
  function k({ day: C, top: L }) {
    window.scrollTo(0, L), p = { day: C, y: window.scrollY }, M();
  }
  function M() {
    p?.y !== window.scrollY && (p = null);
    const C = p ? p.day : t.dayAt(window.scrollY);
    C !== void 0 && C?.slice(0, 7) !== e(o)?.slice(0, 7) && b(o, C, !0), e(o) && b(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), hn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const P = (C) => Math.max(0, Math.min(e(l), C.clientY - C.currentTarget.getBoundingClientRect().top));
  function O(C) {
    C.button !== 0 || !e(m).length || (C.preventDefault(), C.currentTarget.setPointerCapture(C.pointerId), b(c, !0), b(i, P(C), !0), k(xl(e(h), e(i))));
  }
  function N(C) {
    const L = e(i);
    b(i, P(C), !0), e(c) && e(i) !== L && k(xl(e(h), e(i)));
  }
  function A(C) {
    b(c, !1), b(i, null), C.pointerType !== "mouse" && b(u, !1);
  }
  function z() {
    e(c) || (b(u, !1), b(i, null));
  }
  var B = o_();
  let F, S;
  St(B, 21, () => a().length > 1 ? e(m) : [], (C) => C.year, (C, L) => {
    const q = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(L).year));
    var W = s_();
    let ue, ae;
    var $ = f(W);
    let de;
    var ge = f($), U = v($, 2);
    St(U, 17, () => e(L).slots, Ea, (V, re, X) => {
      var Me = r_();
      let ze;
      qt(Me, "", {}, { "--slot": X + 1 });
      var fe = f(Me);
      D(
        (ve) => {
          ze = Ve(Me, 1, "svelte-13u5rpl", null, ze, ve), j(fe, e(re) ? e(_)[X] : "");
        },
        [
          () => ({
            none: !e(re),
            here: e(q) && e(re)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(re) && e(re).day === e(x)?.day
          })
        ]
      ), y(V, Me);
    }), D(
      (V, re) => {
        ue = Ve(W, 1, "rung svelte-13u5rpl", null, ue, { open: e(h).named && e(L).year === e(d) }), ae = qt(W, "", ae, { "--y": `${e(L).y ?? ""}px` }), de = Ve($, 1, "svelte-13u5rpl", null, de, V), j(ge, re);
      },
      [
        () => ({
          here: e(q),
          aim: e(x)?.day.startsWith(e(L).year)
        }),
        () => e(L).year.slice(2)
      ]
    ), y(C, W);
  }), D(() => {
    F = Ve(B, 1, "edge svelte-13u5rpl", null, F, { using: e(u) }), he(B, "hidden", r()), S = qt(B, "", S, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), zt("pointerenter", B, () => b(u, !0)), J("pointerdown", B, O), J("pointermove", B, N), J("pointerup", B, A), zt("pointercancel", B, A), zt("pointerleave", B, z), Pr(B, "clientHeight", (C) => b(l, C)), y(n, B), Nt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const Gr = 640, i_ = Gr * Gr / 2, er = 32, Sc = 24, Mc = 8, c_ = 3, u_ = 15e3, d_ = 2, f_ = 4, h_ = 80;
function v_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), _ = 0, p = 0, k = 0, M = 0, P = !1, O = !1;
  function N(L) {
    if (!O) {
      g = L.slice(0, er * (P ? s.length : Sc)), h = new Set(g);
      for (let q = g.length - 1; q >= 0; q--) {
        const W = o.get(g[q]);
        W !== void 0 && (o.delete(g[q]), o.set(g[q], W));
      }
      A();
    }
  }
  function A() {
    const L = performance.now();
    for (; !O && k < c_ && u.length < Mc * 2; ) {
      const q = [];
      for (const W of g)
        if (!(o.has(W) || i.has(W) || L - (c.get(W) ?? -1 / 0) < u_) && q.push(W) === Mc)
          break;
      if (!q.length) return;
      for (const W of q) i.add(W);
      z(q);
    }
  }
  async function z(L) {
    k++;
    try {
      const q = await fetch("/g?l=" + L.join("."));
      if (!q.ok) throw new Error(String(q.status));
      const W = new Uint8Array(await q.arrayBuffer());
      let ue = L.length;
      L.forEach((ae, $) => {
        if (W[$] !== 1) {
          c.set(ae, performance.now()), i.delete(ae);
          return;
        }
        u.push({ hash: ae, data: W.subarray(ue, ue += i_) });
      });
    } catch {
      for (const q of L)
        c.set(q, performance.now()), i.delete(q);
    }
    k--, !O && (u.length && !M && (M = requestAnimationFrame(S)), A());
  }
  function B() {
    for (; !P; ) F();
    if (l.length) return l.pop();
    for (const [L, q] of o)
      if (!(h.has(L) || m.has(L)))
        return o.delete(L), q;
    return null;
  }
  function F() {
    const L = n.createTexture();
    if (n.bindTexture(r, L), n.texStorage3D(r, 1, t, Gr, Gr, er), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(L), P = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const q = s.push(L) * er - er;
    for (let W = er - 1; W >= 0; W--) l.push(q + W);
    P = s.length === Sc;
  }
  function S() {
    if (M = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const L = performance.now() + 2;
    for (; u.length && d.length < f_ && performance.now() < L; ) {
      for (let q = 0; q < d_ && u.length; ) {
        const { hash: W, data: ue } = u.shift();
        if (i.delete(W), !h.has(W)) continue;
        const ae = B();
        if (ae === null) {
          c.set(W, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ae / er)]), n.compressedTexSubImage3D(r, 0, 0, 0, ae % er, Gr, Gr, 1, t, ue), o.set(W, ae), x.add(W), q++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (M = requestAnimationFrame(S)), x.size && !p && (p = setTimeout(C, Math.max(0, _ + h_ - performance.now()))), A();
  }
  function C() {
    p = 0, _ = performance.now();
    const L = x;
    x = /* @__PURE__ */ new Set(), a(L);
  }
  return {
    SIDE: Gr,
    want: N,
    /** Where a photograph's is, or null. */
    find(L) {
      const q = o.get(L);
      return q === void 0 ? null : { texture: s[Math.floor(q / er)], layer: q % er };
    },
    /** These stay where they are until something else is pinned. */
    pin(L) {
      m = L;
    },
    stop() {
      O = !0, cancelAnimationFrame(M), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const xr = 256, Ec = xr * xr / 2, g_ = 0.9, vs = 256, p_ = 128, m_ = 64, Tc = 2, __ = 2, b_ = 5e3, w_ = 8, y_ = 16, x_ = 4, k_ = 5, Ac = 1, Rc = [4, 4, 4, 4, 3, 2], kl = 21, zi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, S_ = 12, M_ = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, E_ = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp float side; // of the pictures
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * side;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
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
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Zl(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Pc(n, t, { x: a, y: r, w: s, h: o }) {
  return Ei(n, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const Jl = (n) => n > xr * g_;
function T_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Ac) : t * Ac;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function A_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, M_], [n.FRAGMENT_SHADER, E_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function R_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? A_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let m = 0, x = !1, _ = !1;
  r.useProgram(o);
  const p = (Ne) => r.getUniformLocation(o, Ne), k = p("size"), M = p("from"), P = p("to"), O = p("turn"), N = p("spread"), A = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ne of Rc.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const B = v_(r, l, (Ne) => {
    for (const Je of Ne) _e.has(Je) && (pe = !0);
    pe && t.arrived();
  }), F = [];
  let S = 0, C = !1, L = 0, q = 0;
  function W() {
    for (; !_ && !x && !C && S < Tc && S + F.length < Tc + __; ) {
      const Ne = t.next(m_);
      if (!Ne.length) break;
      for (const Je of Ne) d.add(Je);
      ae(Ne);
    }
    _ || S || F.length || (g.size && !x && !q && L < w_ && (q = setTimeout(ue, b_ * 2 ** Math.min(L++, 4))), t.idle());
  }
  function ue() {
    clearTimeout(q), q = 0, C = !1;
    for (const Ne of g) d.delete(Ne);
    g.clear(), W();
  }
  async function ae(Ne) {
    S++;
    try {
      const Je = await fetch("/g?s=" + Ne.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const ie = new Uint8Array(await Je.arrayBuffer()), we = Ne.filter((Re, Ue) => ie[Ue] === 1);
      we.length && (F.push({ hashes: we, data: ie.subarray(Ne.length) }), L = 0), Ne.forEach((Re, Ue) => ie[Ue] === 1 || g.add(Re));
    } catch {
      for (const Je of Ne) g.add(Je);
      C = !0;
    }
    S--, !_ && (F.length && ge(), W());
  }
  const $ = [];
  let de = 0;
  function ge() {
    !de && !_ && (de = requestAnimationFrame(U));
  }
  function U() {
    if (de = 0, _) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ne = performance.now() + 2;
    let Je = !1;
    for (; F.length && !x && $.length < x_ && performance.now() < Ne; ) {
      const ie = F[0], we = m % vs;
      if (we === 0 && !V()) break;
      const Re = Math.min(y_, ie.hashes.length, vs - we);
      r.bindTexture(i, h[Math.floor(m / vs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        we,
        xr,
        xr,
        Re,
        l,
        ie.data.subarray(0, Re * Ec)
      );
      for (const Ue of ie.hashes.splice(0, Re))
        u.set(Ue, m++), ve.has(Ue) && (pe = !0);
      ie.data = ie.data.subarray(Re * Ec), ie.hashes.length || F.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Je = !0;
    }
    x && (F.length = 0), Je && t.arrived(), F.length && ge(), W();
  }
  function V() {
    if (h.length >= p_)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, xr, xr, vs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let re = 0, X = 0, Me = 0, ze = 0, fe = !0;
  const ve = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let Ke = /* @__PURE__ */ new Set(), pe = !1, Ae = "";
  function le() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Ae && !fe) return !1;
    Ae = Ne;
    const { rim: Je, ink: ie, drops: we, shine: Re, dim: Ue } = zi[Ae];
    return r.uniform1f(p("px"), ze), r.uniform4fv(p("rim"), Je), r.uniform3fv(p("shadow"), ie), r.uniform3fv(p("drops"), we), r.uniform1f(p("shine"), Re), r.uniform1f(p("dim"), Ue), !0;
  }
  function ye(Ne, Je, ie) {
    Je === X && Ne === Me && ie === ze || (X = Je, Me = Ne, ze = ie, a.width = Math.round(Ne * ie), a.height = Math.round(Je * ie), a.style.width = Ne + "px", a.style.height = Je + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), fe = !0);
  }
  function Ze({ rows: Ne, items: Je, width: ie, look: we, top: Re, upward: Ue, vh: lt, whole: ct, between: wt }) {
    if (_ || ie <= 0) return;
    const te = window.devicePixelRatio || 1, ne = Math.min(lt * k_, Math.ceil(ct), Math.floor(c / te));
    if (a.hidden = ne <= 0, a.hidden) return;
    ye(ie, ne, te), le() && (fe = !0);
    const Oe = T_(Re, lt, X, ct, Ue), De = Re - re < lt * (Ue ? 2 : 0.25) && re > 0 || re + X - Re - lt < lt * (Ue ? 0.25 : 2) && re + X < ct;
    if (!fe && (!De || Oe === re)) return;
    fe = !1, re = Oe, a.style.transform = "translateY(" + re + "px)";
    const ht = [], pt = wt(re, re + X);
    for (let Ie = pt ? pt[0] : 0; pt && Ie <= pt[1]; Ie++) {
      const { top: dt, height: vt } = Ne[Ie];
      for (const { index: yt, x: gt, w: G, dy: xe } of ir(Ne[Ie], Je, ie, we)) {
        const Fe = { x: gt, y: dt + xe, w: G, h: vt - xe };
        ht.push({ index: yt, a: Fe, b: Fe, fade: 0 });
      }
    }
    const je = at(ht, Je, we, re, re);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Ee(je);
  }
  function at(Ne, Je, ie, we, Re) {
    const Ue = ze;
    ve.clear(), _e.clear(), Ke = /* @__PURE__ */ new Set(), pe = !1;
    const lt = [[], []];
    let ct = 0;
    const wt = (De, ht, pt, je, Ie, dt, vt) => {
      let yt = u.get(De.s);
      yt === void 0 && (ve.add(De.s), yt = u.get(ht.s), De = ht);
      let gt = yt === void 0 ? null : h[Math.floor(yt / vs)], G = yt === void 0 ? -1 : yt % vs;
      const xe = Jl(Math.max(je.w, je.h, Ie.w, Ie.h) * Ue);
      if (dt <= 0 && (xe || yt === void 0)) {
        const Be = B.find(De.s);
        Be && ({ texture: gt, layer: G } = Be), xe && (Be ? Ke : _e).add(De.s);
      }
      const [Fe, be] = Zl(De, je.w, je.h), [Le, $e] = je === Ie ? [Fe, be] : Zl(De, Ie.w, Ie.h), oe = lt[vt ? 0 : 1][Math.max(0, dt)] ??= /* @__PURE__ */ new Map();
      let ke = oe.get(gt);
      ke || oe.set(gt, ke = []), ke.push(
        je.x * Ue,
        (je.y - we) * Ue,
        je.w * Ue,
        je.h * Ue,
        Ie.x * Ue,
        (Ie.y - Re) * Ue,
        Ie.w * Ue,
        Ie.h * Ue,
        Fe,
        be,
        Le,
        $e,
        G,
        (dt < 0 ? 3 : 5) * Ue,
        dt,
        vt,
        pt[0],
        pt[1],
        pt[2],
        Math.min(je.shown ?? je.h, je.h) * Ue,
        Math.min(Ie.shown ?? Ie.h, Ie.h) * Ue
      ), ct++;
    };
    for (const { index: De, a: ht, b: pt, fade: je } of Ne) {
      const Ie = Je[De], dt = u.has(Ie.s) ? [0, 0, 0] : t.colour(Ie);
      if (!dt) {
        ve.add(Ie.s);
        continue;
      }
      const vt = $s(ie, Ie);
      if (wt(Ie, Ie, dt, ht, pt, vt.length ? 0 : -1, je), !vt.length) continue;
      const yt = Pc(ie, vt.length, ht), gt = ht === pt ? yt : Pc(ie, vt.length, pt);
      vt.forEach((G, xe) => wt(G, Ie, dt, yt[xe], gt[xe], xe + 1, je));
    }
    for (const De of lt) De.reverse();
    const te = new Float32Array(ct * kl);
    let ne = 0;
    for (const De of lt.flat())
      for (const ht of De?.values() ?? [])
        te.set(ht, ne), ne += ht.length;
    const Oe = lt.map(
      (De) => De.filter(Boolean).map(
        (ht) => [...ht].map(([pt, je]) => ({ texture: pt, floats: je.length }))
      )
    );
    return { data: te, passes: Oe };
  }
  function Ee({ passes: Ne }) {
    let Je = 0;
    for (const ie of Ne)
      for (const we of ie) {
        ie.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, S_ * ze), Te(Je, we.reduce((Re, { floats: Ue }) => Re + Ue, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, 0);
        for (const { texture: Re, floats: Ue } of we)
          r.bindTexture(i, Re), r.uniform1f(A, h.includes(Re) ? xr : B.SIDE), Te(Je, Ue), Je += Ue;
      }
  }
  function Te(Ne, Je) {
    let ie = Ne * 4;
    Rc.forEach((we, Re) => {
      r.vertexAttribPointer(Re, we, r.FLOAT, !1, kl * 4, ie), ie += we * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Je / kl);
  }
  const Xe = r.createBuffer();
  let Ye = null;
  function ut(Ne, Je, ie, { width: we, top: Re, vh: Ue }) {
    if (_) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, ye(we, Math.max(X, Ue), lt), (Re < re || Re + Ue > re + X) && (re = Re < re ? Re : Re + Ue - X, a.style.transform = "translateY(" + re + "px)"), le(), fe = !0, r.bindBuffer(r.ARRAY_BUFFER, Xe), (Ye?.near !== Ne.near || pe) && (Ye = { near: Ne.near, set: at(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), B.pin(Ke)), r.uniform1f(M, (Je[0] + Re - re) * lt), r.uniform1f(P, (Je[1] + Re - re) * lt), r.uniform1f(O, ie), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((re + X - Re - Ue) * lt), a.width, Math.ceil(Ue * lt) + 1), Ee(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ye = null, B.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(O, 0), fe = !0;
  }
  function Mt() {
    _ = !0, clearTimeout(q), cancelAnimationFrame(de), F.length = 0, u.clear(), B.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (Mt(), t.lost());
  }), n.prepend(a), {
    paint: Ze,
    glide: ut,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: B.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Ke.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      L = 0, C ? ue() : W();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      fe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return pe && (fe = !0), pe;
    },
    destroy() {
      Mt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const yn = 8, Ur = 18, yr = 5, Go = 24, P_ = 3, z_ = 380, zc = 50, O_ = 16, Ed = (n, t, a) => n + (t - n) * a;
function Sl(n, t, a, r, s = () => 0) {
  return Ei(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Ed(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ms = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Oc = /* @__PURE__ */ new Map();
function C_(n, t) {
  const a = `${n} ${t}`;
  let r = Oc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = zi[n];
  r = document.createElement("canvas"), r.width = Math.round((Go * 2 + 1) * t), r.height = Math.round((yn * 2 + Ur + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(yn - u, yn - u, Go * 2 + 1 - (yn - u) * 2, 200, yr + u);
  };
  c(0), i.fillStyle = Ms(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ms(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ms(s, s[3]), i.fill(), Oc.set(a, r), r;
}
function L_({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function m(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const S of d) S.draw(z);
      const B = performance.now() + P_, F = [...u].map((S) => ({ one: S, near: a(S.el) }));
      F.sort((S, C) => Number(C.near) - Number(S.near));
      for (const { one: S, near: C } of F) {
        if (!C && performance.now() > B) break;
        u.delete(S), S.draw(z);
      }
      (u.size || d.size) && m();
    });
  }
  function x(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function _(A) {
    const z = o.get(A);
    o.delete(A);
    for (const B of z ?? []) B.came(A);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, B] of A)
        B ? x(z, B) : o.has(z) && k(z), s.has(z) && _(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        k(A), s.has(A) && _(A);
    }, i;
  }
  function k(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(A), z.complete && z.naturalWidth) {
      x(A, z);
      return;
    }
    l.set(A, z);
    const B = (F) => {
      l.get(A) === z && (l.delete(A), F && x(A, z), _(A));
    };
    z.decode().then(() => B(!0), () => B(!1));
  }
  function M(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function P(A, z, B = null) {
    let F = A.filter((C) => !M(C));
    const S = F.length && B ? p() : null;
    S || F.forEach(k), F = F.filter((C) => !s.has(C));
    for (const C of F)
      o.has(C) || o.set(C, /* @__PURE__ */ new Set()), o.get(C).add(z);
    return S && S.postMessage({ need: F, list: B() }), F;
  }
  function O(A, z) {
    const B = o.get(A);
    B?.delete(z), !(!B || B.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function N() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), B = /* @__PURE__ */ new Set();
    let F = null, S = !1, C = 0, L = 0, q = [], W = [];
    const ue = { el: A, came: ae, draw: $ };
    function ae(U) {
      B.delete(U), B.size || m(ue);
    }
    function $(U, V = !1) {
      if (!F) return;
      const { frames: re, w: X, h: Me, look: ze, tint: fe } = F;
      let ve = !1;
      W = re.map((Te, Xe) => {
        const Ye = Math.min(1, Math.max(0, (U - L - zc - (Xe + 1) * O_) / z_));
        return ve ||= Ye < 1 && q[Xe] !== C, Ed(q[Xe] ?? 0, C, 1 - (1 - Ye) ** 3);
      }), ve ? d.add(ue) : d.delete(ue);
      const _e = window.devicePixelRatio || 1, Ke = Sl(ze, re.length, X, Me, () => 1), pe = Math.ceil(yn - Ke[Ke.length - 1].y), Ae = Math.round((X + yn * 2) * _e), le = Math.round((pe + Ur) * _e);
      (A.width !== Ae || A.height !== le) && (A.width = Ae, A.height = le, A.style.width = X + yn * 2 + "px", A.style.height = pe + Ur + "px", A.style.top = -pe + "px", A.style.left = -yn + "px");
      const ye = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ze = S ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Ae, le), z.setTransform(_e, 0, 0, _e, yn * _e, pe * _e);
      const at = Sl(ze, re.length, X, Me, (Te) => W[Te]);
      for (let Te = at.length - 1; Te >= 0; Te--)
        de(at[Te], re[Te], fe, Te + 1, ye, _e, Ze, V);
      if (V) return;
      const Ee = z.createLinearGradient(0, yr - 1, 0, Ur);
      Ee.addColorStop(0, "rgb(0 0 0 / 0)"), Ee.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ee, z.fillRect(-yn, yr - 1, X + yn * 2, Ur), z.globalCompositeOperation = "source-over";
    }
    function de({ x: U, y: V, w: re, h: X }, Me, ze, fe, ve, _e, Ke, pe) {
      const { shine: Ae, dim: le, rim: ye } = zi[ve];
      if (pe) {
        const ut = (ot, Mt) => {
          z.beginPath(), z.roundRect(U - ot, V - ot, re + ot * 2, Ur - V + yr * 2, yr + ot), z.fillStyle = Mt, z.fill();
        };
        ut(1, Ms(ye, ye[3])), ut(0, Ms(ze.map((ot) => ot * (1 - le * fe))));
        return;
      }
      const Ze = C_(ve, _e), at = Math.min(Go, re / 2 + yn) * _e, Ee = Math.min(X, Ur - V), Te = (ut, ot, Mt, Ne, Je) => z.drawImage(Ze, ut, 0, ot, Je * _e, Mt, V - yn, Ne, Je);
      Te(0, at, U - yn, at / _e, yn + Ee), Te(Go * _e, _e, U - yn + at / _e, re + yn * 2 - at * 2 / _e, yn + 1), Te(Ze.width - at, at, U + re + yn - at / _e, at / _e, yn + Ee);
      const Xe = (ut = 0) => z.roundRect(U, V + ut, re, Ee + yr, [yr, yr, 0, 0]);
      z.save(), z.beginPath(), Xe(), z.fillStyle = Ms(ze), z.fill(), z.clip();
      const Ye = s.get(Me.s);
      if (Ye) {
        const [ut, ot] = Zl({ w: Ye.width, h: Ye.height }, re, X), [Mt, Ne] = [Ye.width * ut, Ye.height * ot], [Je, ie] = [(Ye.width - Mt) / 2, (Ye.height - Ne) / 2];
        z.drawImage(Ye, Je, ie, Mt, Ne * Ee / X, U, V, re, Ee);
      }
      z.globalAlpha = Ke ? 0.5 : le * fe, z.fillStyle = Ke || "#000", z.fillRect(U, V, re, Ee), Ae && (z.beginPath(), Xe(), Xe(1), z.globalAlpha = Ae, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ge() {
      for (const U of B) O(U, ue);
      B.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, V, re, X, Me, ze = null) {
        ge(), F = { frames: U, w: V, h: re, look: X, tint: Me ?? [0.12, 0.12, 0.14] }, A.hidden = !1, g.add(ue), [C, L, q] = [0, 0, U.map(() => 0)];
        for (const fe of P(U.map(({ s: ve }) => ve), ue, ze)) B.add(fe);
        $(performance.now(), B.size > 0);
      },
      /** The cover is another size. */
      resize(U, V) {
        F && (Object.assign(F, { w: U, h: V }), $(performance.now()));
      },
      hide() {
        F && (ge(), F = null, S = !1, A.hidden = !0, g.delete(ue), u.delete(ue), d.delete(ue));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !F || C === Number(U) || ([q, C, L] = [W, Number(U), performance.now()], U || (L -= zc), d.add(ue), m(ue));
      },
      /** Selected, or not any more. */
      wash(U) {
        S !== U && (S = U, F && m(ue));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!F) return /* @__PURE__ */ new Map();
        const U = Sl(F.look, F.frames.length, F.w, F.h, (V) => W[V]);
        return new Map(F.frames.map(({ id: V }, re) => [V, U[re]]));
      }
    };
  }
  return {
    create: N,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, z = !1) {
      if (!A.length && !i) return;
      const F = A.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !M(S)).reverse();
      p()?.postMessage({ lists: A.map(({ list: S }) => S), needs: F, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const B = /* @__PURE__ */ new Set(), F = {
          came(S) {
            B.delete(S), B.size || z();
          }
        };
        for (const S of P(A, F)) B.add(S);
        B.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of g) m(A);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const N_ = 1.35, I_ = 1.55, D_ = 1.1, F_ = 25, j_ = 15;
function B_({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? F_ : j_, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function Cc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Ti.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? I_ : N_));
  return a ? l.find((i) => s(a(i), a(n)) >= D_) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Lc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function H_(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function q_({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Y_(n, t, a, r) {
  const s = (_, p) => {
    const k = _.rows[p];
    return ir(k, _.items, _.width, _.look).map(({ index: M, x: P, w: O, dy: N }) => ({
      index: M,
      x: P,
      y: k.top + N,
      w: O,
      h: k.height - N,
      top: k.top
    }));
  }, o = Ln(n.rows, ...a), l = Ln(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = W_(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: _, w: p }) => _ + p <= 0 || _ >= n.width, m = (_, [p, k]) => _.top + _.height >= p && _.top <= k;
  for (const [_, p] of u) {
    if (!m(n.rows[_], a) && !m(t.rows[p], r)) continue;
    const k = s(n, _), M = s(t, p), P = Math.max(k[0].index, M[0].index), O = Math.min(k[k.length - 1].index, M[M.length - 1].index), N = (A, z) => A[z - A[0].index];
    for (const A of k) {
      const { index: z } = A, B = z >= P && z <= O, F = z < P ? P : O, S = B ? N(M, z) : Nc(A, N(k, F), N(M, F));
      g.push({ index: z, a: A, b: S, only: B ? 0 : -1, fade: B || h(S) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: z } = A;
      if (z >= P && z <= O) continue;
      const B = z < P ? P : O, F = Nc(A, N(M, B), N(k, B));
      g.push({ index: z, a: F, b: A, only: 1, fade: h(F) ? 0 : 1 });
    }
  }
  const x = (_, p, k, M, P) => {
    const [O, N] = Xo(_.rows, i, c);
    for (let A = O; A <= N; A++) {
      if (M.has(A) || !m(_.rows[A], k)) continue;
      const z = K_(_, p, M, A);
      for (const B of s(_, A)) {
        const F = z(B);
        g.push({ index: B.index, a: P < 0 ? B : F, b: P < 0 ? F : B, only: P, fade: P });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), g;
}
function Xo(n, t, a) {
  const r = (s) => {
    let o = 0, l = n.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      n[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function U_(n, t, a) {
  let [r] = Xo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function W_(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Xo(n, a, r), [c, u] = Xo(t, a, r), d = [];
  for (let m = l, x = c; m <= i && x <= u; ) {
    const _ = Math.min(n[m].to, t[x].to) - Math.max(n[m].from, t[x].from), p = Math.abs(n[m].top + n[m].height / 2 - s);
    _ > 0 && d.push({ i: m, j: x, worth: _ / (1 + 2 * p / o) }), n[m].to < t[x].to ? m++ : x++;
  }
  d.sort((m, x) => x.worth - m.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: x } of d)
    g.has(m) || h.has(x) || (g.set(m, x), h.set(x, m));
  return { ofA: g, ofB: h };
}
function Nc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function K_(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const Ic = 2500, G_ = 6e4, X_ = 1500, Dc = 2, V_ = 200, Fc = 0.5, Z_ = 2, J_ = 2, Q_ = 3e3, $_ = 4, jc = 1, Ml = 2, Bc = 4, eb = 3e7, xo = 1.2, ko = 110, tb = 40, nb = 2200, Hc = 120, ab = 450, rb = 4, sb = 80, qc = 150, ob = 900, lb = 4, ib = 400, gs = 8, cb = 12, ub = 4, db = 48, Yc = 4, Uc = 1, fb = 200, gn = /* @__PURE__ */ new WeakMap();
function hb(n) {
  return gn.get(n).photo.getBoundingClientRect();
}
function vb(n) {
  const { cards: t, photo: a, deck: r } = gn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function gb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = L_({
    address: Xi,
    online: mn,
    seen: (w) => oe.has(Number(w.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let x = 0, _ = null, p = a.look ?? "plain", k = p, M = a.order ?? null, P = a.beside ?? !1, O = a.tall ?? Is, N = ks(O), A = 0, z = null, B = null, F = null, S = null, C = !1, L = !1, q = 0, W = 0, ue = 0, ae = a.onState || (() => {
  }), $ = !0, de = 0, ge = !1, U = !1, V = null, re = !1;
  const X = () => C || m.length > 0;
  function Me(w) {
    w.length && !r.length && (x = Math.max(x, zn(w[0])));
    for (const T of w) (zn(T) <= x ? r : m).push(T);
    a.folded?.(m.length ? zn(m[0]) : null, _);
  }
  function ze(w) {
    if (q <= 0) return;
    const T = s.length, I = He ? He.began : N;
    if (h = zo(s, r, h, q, w, p, M, P, I), s.length > T) {
      const H = s[s.length - 1];
      A = H.top + H.height + xn;
      for (const ee of s.slice(T)) o.push(...ml(ee, r, q, p));
    }
    ve();
  }
  function fe() {
    const w = _ ? _.reduce((ee, me) => ee + (me.t <= x ? me.tiles : 0), 0) : B;
    if (w === null || X() || q <= 0 || h >= w) return 0;
    const T = s.length ? h / s.length : Math.max(1, q / N), I = s.length ? A / s.length : N + xn, H = Math.round((w - h) / T * I);
    return Math.max(0, Math.min(H, eb - A));
  }
  function ve() {
    n.style.height = A + fe() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function Ke(w) {
    for (const ee of [c, i])
      for (let me = ee.length - 1; me >= 0; me--)
        if (ee[me].classList.contains("stacked") === w) return ee.splice(me, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const I = document.createElement("div");
    I.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      gn.get(T).thumbed = !0, Je(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), I.appendChild(H), T.appendChild(I), gn.set(T, { img: H, photo: I, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function pe(w, T, I = !1) {
    const H = gn.get(T);
    for (const ee of [H.img, ...H.cards.map((me) => me.firstChild)])
      ee.complete || ee.removeAttribute("src");
    if (Ne(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(w), $e.delete(w), H.kept = I && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function Ae(w) {
    const T = gn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && w.classList.add("dealt");
  }
  function le(w, T) {
    const I = gn.get(w);
    for (!d && !I.deck && (I.deck = g.create(), w.insertBefore(I.deck.el, I.photo)); d && I.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const ee = document.createElement("img");
      ee.decoding = "async", ee.draggable = !1, ee.fetchPriority = "low", ee.addEventListener("load", () => {
        H.classList.add("in"), Ae(w);
      }), ee.addEventListener("error", () => Ae(w)), H.appendChild(ee), w.insertBefore(H, w.firstChild), H.style.setProperty("--deep", String(I.cards.length + 1)), I.cards.push(H);
    }
    I.tally || (I.tally = document.createElement("span"), I.tally.className = "tally-chip", I.tally.textContent = "0", I.photo.appendChild(I.tally));
  }
  function ye(w, T, I, H, ee, me) {
    const Se = gn.get(w);
    I.length && le(w, I.length), w.classList.remove("dealt"), Se.frames = d ? I : [], Se.w = H, Se.h = ee, !d && I.length && Se.deck.show(I, H, ee, p, je(T), me && !ne ? null : () => it(Number(w.dataset.index)));
    for (const We of Se.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Se.tally && (Se.tally.firstChild.data = String(T.n));
  }
  function Ze(w, T) {
    const I = Ei(p, w.frames.length, w.w, w.h);
    w.frames.forEach((H, ee) => {
      const me = w.cards[ee];
      me.dataset.id = String(H.id), me.className = T ? "print" : "print prompt", me.style.setProperty("--rest", Ue(I[ee].rest)), me.style.setProperty("--open", Ue(I[ee].open)), me.hidden = !1, me.firstChild.src = Xi(H.s);
    });
  }
  const at = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let Te = 0;
  const Xe = (w, T) => a.sharp && !at.has(w.s) && Sp(w, T.w, T.h, devicePixelRatio);
  function Ye(w = _e(), T = window.innerHeight) {
    if (!a.sharp || !$ || He || d && ne >= xo) return;
    const I = d ? 0 : Math.min(T, ne * qc) * (ge ? -1 : 1), H = [];
    for (const [ee, me] of l) {
      const Se = gn.get(me), We = r[ee];
      if (!Se.edge && !Xe(We, Se)) continue;
      const rt = Se.y + Se.h / 2 - w - T / 2, nt = Math.abs(rt - I) - Se.h / 2, Rt = Math.max(Se.w, Se.h) * devicePixelRatio;
      Se.edge && nt > T * 2 ? (Ne(Se), Je(me)) : Wr(Rt) > Se.edge && nt < T && H.push({ el: me, item: We, away: nt, long: Rt });
    }
    H.sort((ee, me) => ee.away - me.away);
    for (const { el: ee, item: me, long: Se } of H.slice(0, rb - Te)) ut(ee, me.s, Se);
  }
  async function ut(w, T, I) {
    const H = gn.get(w), ee = new Image();
    Mt(H), H.coming = ee;
    const me = new Promise((Se, We) => H.halt = We);
    H.edge = Wr(I), ee.alt = "", ee.draggable = !1, ee.src = jo(T, I), Te++;
    try {
      const Se = ee.decode().catch((We) => {
        if (H.coming !== ee || mn || H.edge === Wr(1 / 0)) throw We;
        return H.edge = Wr(1 / 0), ee.src = jo(T), ee.decode();
      });
      await Promise.race([Se, me]), H.coming === ee && ot(H, T, ee);
    } catch {
      H.coming === ee && (H.coming = null, H.sharp || (H.edge = 0, at.add(T)));
    }
    Je(w), Te--, Ye(Oe.top, Oe.vh);
  }
  function ot(w, T, I) {
    w.sharp?.remove(), w.sharp = I, w.coming = null, w.img.after(I), Ee.delete(T), Ee.set(T, { img: I, edge: w.edge }), Ee.size > sb && Ee.delete(Ee.keys().next().value);
  }
  function Mt(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ne(w) {
    w.sharp?.remove(), Mt(w), w.sharp = null, w.edge = 0;
  }
  function Je(w) {
    const T = gn.get(w), I = r[Number(w.dataset.index)];
    if (!I || !T.thumbed) return;
    const H = !T.sharp && w.classList.contains("backed") && d?.clear(I.s) && Xe(I, T);
    w.classList.toggle("loaded", !H);
  }
  let ie = null, we = 0;
  function Re(w, T) {
    if (!d) return;
    const I = ne === 0;
    if (clearTimeout(we), I || (we = setTimeout(() => {
      !$ || He || (ne = 0, Re(_e(), window.innerHeight));
    }, ko)), ie && ie.tall === N && ie.still === I && ie.count === s.length && Math.abs(ie.top - w) < T / 4) return;
    ie = { top: w, tall: N, still: I, count: s.length };
    const ee = ge ? -1 : 1, me = w + T / 2 + ne * qc * ee, [Se, We] = ge ? [Yc, Uc] : [Uc, Yc], rt = Ln(s, me - T * (0.5 + Se), me + T * (0.5 + We));
    if (!rt) return d.want([]);
    const nt = [];
    for (let Xt = rt[0]; Xt <= rt[1]; Xt++) {
      const aa = s[Xt], ua = (aa.top + aa.height / 2 - me) * ee;
      nt.push({ row: aa, away: ua < 0 ? -ua * 2 : ua });
    }
    nt.sort((Xt, aa) => Xt.away - aa.away);
    const Rt = [];
    for (const { row: Xt } of nt)
      for (const { index: aa, w: ua } of ir(Xt, r, q, p))
        (Jl(Math.max(ua, Xt.height) * devicePixelRatio) || I && Rt.length < fb) && Rt.push(r[aa].s);
    d.want(Rt);
  }
  const Ue = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let lt = 0;
  function ct(w = _e()) {
    if (clearTimeout(lt), lt = 0, p === "plain" || !$ || !d) return;
    const T = window.innerHeight, I = w - T / 2, H = Ln(s, I, I + T * 2);
    if (H)
      for (let ee = s[H[0]].from; ee < s[H[1]].to; ee++) {
        const me = gn.get(l.get(ee));
        if (!me || me.asked || (me.asked = !0, !me.frames.length)) continue;
        const Se = l.get(ee).classList.contains("backed");
        Ze(me, ne === 0 && !me.kept && !Se && oe.has(ee));
      }
  }
  let wt = 0, te = 0, ne = 0, Oe = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: T }) {
    ne < xo ? (ct(w), Ye(w, T)) : (d || Ye(w, T), clearTimeout(lt), lt = setTimeout(() => {
      ne = 0, ct(), Ye();
    }, ko));
  }
  function ht(w, T, I, H, ee, me) {
    let Se = l.get(w);
    const We = r[w];
    if ($e.delete(w)) {
      const rt = gn.get(Se);
      rt.w = H, rt.h = ee, rt.deck?.resize(H, ee), Se.classList.contains("loaded") || u.push(w);
    }
    if (!Se) {
      const rt = $s(p, We);
      Se = Ke(rt.length > 0), Se.dataset.index = String(w);
      const nt = gn.get(Se).img;
      ye(Se, We, rt, H, ee, me), nt.fetchPriority = me ? "high" : "low", Se.classList.remove("loaded", "missing"), nt.src = _s(We.s), nt.complete && nt.naturalWidth && (gn.get(Se).thumbed = !0, Se.classList.add("loaded"));
      const Rt = d?.has(We.s) ?? !1;
      Se.classList.toggle("backed", Rt);
      const Xt = Xe(We, gn.get(Se)) ? Ee.get(We.s) : null;
      Xt && !Xt.img.isConnected && Xt.edge >= Wr(Math.max(H, ee) * devicePixelRatio) && (gn.get(Se).edge = Xt.edge, ot(gn.get(Se), We.s, Xt.img)), Rt || u.push(w), a.fill && a.fill(Se, We), pt(Se), Se.isConnected || n.appendChild(Se), l.set(w, Se);
    }
    gn.get(Se).y = I, Se.style.width = H + "px", Se.style.height = ee + "px", Se.style.transform = "translate(" + T + "px," + I + "px)";
  }
  function pt(w) {
    gn.get(w).deck?.wash(w.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function je(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Ie(w, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (gn.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function dt() {
    ue = 0;
    const w = performance.now() + $_, T = [];
    for (const H of u) {
      const ee = l.get(H);
      ee && !ee.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, ee) => Number(oe.has(ee)) - Number(oe.has(H)));
    let I = 0;
    for (; I < T.length && performance.now() < w; ) {
      const H = T[I++];
      Ie(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(I)) u.push(H);
    u.length && (ue = requestAnimationFrame(dt));
  }
  const vt = /* @__PURE__ */ new Map(), yt = [];
  let gt = "";
  function G(w, T) {
    const I = o.length ? Ln(o, w - T, w + T * 2) : null, H = I ? I.join() : "";
    if (H !== gt) {
      gt = H;
      for (const [ee, me] of vt)
        I && ee >= I[0] && ee <= I[1] || (vt.delete(ee), me.remove(), yt.push(me));
      for (let ee = I?.[0] ?? 0; I && ee <= I[1]; ee++) {
        if (vt.has(ee)) continue;
        const me = o[ee], Se = yt.pop() ?? a.makeHead();
        Se.dataset.head = String(ee), xe(Se, me), n.appendChild(Se), vt.set(ee, Se);
      }
    }
  }
  function xe(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, T.part ? [] : be(T.at));
  }
  function Fe() {
    for (const w of vt.values())
      w.remove(), yt.push(w);
    vt.clear(), o.length = 0, gt = "";
  }
  function be(w) {
    let T = w + 1;
    for (; T < r.length && !Vl(r, T, M); ) T++;
    return r.slice(w, T);
  }
  let Le = 0;
  const $e = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Set();
  let ke = 0, Be = 0;
  function Ge(w, T, I) {
    cancelAnimationFrame(ke), ke = 0;
    const H = I ? 1 / 0 : performance.now() + J_, ee = s[w[0]].from, me = s[w[1]].to, Se = [];
    for (const Vt of l.keys()) (Vt < ee || Vt >= me) && Se.push(Vt);
    const We = [];
    for (let Vt = w[0]; Vt <= w[1]; Vt++) We.push(Vt);
    const rt = window.innerHeight, nt = (Vt) => Vt.top < T + rt && Vt.top + Vt.height > T, Rt = (Vt) => nt(Vt) ? 0 : Vt.top < T === ge ? 1 : 2;
    We.sort((Vt, R) => Rt(s[Vt]) - Rt(s[R]) || (ge ? R - Vt : Vt - R)), oe.clear();
    for (const Vt of We) {
      if (!nt(s[Vt])) break;
      for (let R = s[Vt].from; R < s[Vt].to; R++) oe.add(R);
    }
    let Xt = !1, aa = 0;
    const ua = !bt(T, rt);
    for (const Vt of We) {
      const R = s[Vt];
      if (!(!$e.size && l.has(R.from) && l.has(R.to - 1))) {
        if (!(ua && nt(R)) && H < 1 / 0 && (Xt = aa++ >= Z_ || performance.now() > H))
          break;
        for (let ce = R.from; ce < R.to && Se.length; ce++) {
          const Ce = Se.pop();
          pe(Ce, l.get(Ce), !0);
        }
        et(R, nt(R));
      }
    }
    for (const Vt of c) Vt.remove();
    for (i.push(...c.splice(0)); Se.length && !(Xt ||= performance.now() > H); ) {
      const Vt = Se.pop();
      pe(Vt, l.get(Vt));
    }
    Xt && (ke = requestAnimationFrame(() => tt())), u.length && !ue && (ue = requestAnimationFrame(dt));
  }
  function et(w, T) {
    for (const I of ir(w, r, q, p))
      ht(I.index, I.x, w.top + I.dy, I.w, w.height - I.dy, T);
  }
  function tt(w = !1) {
    if (!$ || He) return;
    const T = window.innerHeight, I = window.scrollY, H = I - n.offsetTop, ee = performance.now();
    if (Oe = { top: H, vh: T }, I !== wt) {
      ge = I > 0 && I < wt;
      const nt = Math.max(1, ee - te);
      ne += (Math.abs(I - wt) / nt - ne) * (1 - Math.exp(-nt / tb)), wt = de = I, te = ee;
    } else ee - te >= ko && (ne = 0);
    d?.paint({
      rows: s,
      items: r,
      width: q,
      look: p,
      top: H,
      upward: ge,
      vh: T,
      whole: A,
      between: (nt, Rt) => Ln(s, nt, Rt)
    }), Re(H, T), G(H, T);
    const me = bt(H, T), Se = me ? Fc : ge ? Ml : jc, We = me ? Fc : ge ? jc : Ml, rt = Ln(s, H - T * Se, H + T * (1 + We));
    if (rt) {
      if (I !== Le && (Le = I, wa = ge ? Math.max(0, s[rt[0]].from - V_) : s[rt[0]].from), clearTimeout(Be), !w && ne >= xo && me) {
        clearTimeout(lt), Be = setTimeout(tt, ko);
        return;
      }
      ne && mt(rt, T), Ge(rt, H, w), kt(rt, T), ne || mt(rt, T), De(Oe);
    }
  }
  const st = /* @__PURE__ */ new Map();
  function kt(w, T) {
    if (d || !a.readAhead || ne < xo) return;
    const I = ge ? -1 : 1, H = Math.min(ne * ob, T * lb), ee = s[ge ? w[0] : w[1]];
    for (let me = (ge ? w[0] : w[1]) + I; s[me] && !(Math.abs(s[me].top - ee.top) > H); me += I)
      for (let Se = s[me].from; Se < s[me].to; Se++) {
        const { s: We } = r[Se];
        if (st.has(We)) continue;
        const rt = new Image();
        rt.fetchPriority = "low", rt.src = _s(We), st.set(We, rt);
      }
    for (const [me, Se] of st) {
      if (st.size <= ib) break;
      Se.complete || Se.removeAttribute("src"), st.delete(me);
    }
  }
  let ft = -1;
  function it(w) {
    const T = w - w % gs;
    return r.slice(T, T + gs).flatMap((I) => $s(p, I).map(({ s: H }) => H));
  }
  function mt(w, T) {
    if (d || !a.readAhead || p === "plain") return;
    const I = ge ? w[0] : w[1];
    if (I === ft) return;
    ft = I;
    const H = (nt) => {
      const [Rt, Xt] = Ln(s, Oe.top - T * nt, Oe.top + T * (1 + nt)) ?? w;
      return [Math.floor(s[Rt].from / gs), Math.ceil(s[Xt].to / gs)];
    }, [ee, me] = H(cb), Se = H(ub), We = Math.floor(s[I].from / gs), rt = [];
    for (let nt = ee; nt < me; nt++) {
      const Rt = (nt - We) * (ge ? -1 : 1);
      rt.push({ k: nt, away: Rt < 0 ? -Rt * 2 : Rt, close: nt >= Se[0] && nt < Se[1] });
    }
    rt.sort((nt, Rt) => nt.away - Rt.away), rt.length = Math.min(rt.length, db), g.ahead(rt.map(({ k: nt, close: Rt }) => ({ list: it(nt * gs), close: Rt })), ne > 0);
  }
  function bt(w, T) {
    const I = d && Ln(s, w, w + T);
    if (!I) return !1;
    const H = s[I[0]].from, ee = s[I[1]].to;
    let me = 0;
    for (let Se = H; Se < ee; Se++) d.has(r[Se].s) || me++;
    return me <= (ee - H) * 0.1;
  }
  function Et(w = _e()) {
    return q <= 0 || !$ ? !1 : A - (w + window.innerHeight) < Ic;
  }
  function Yt() {
    return a.readAhead && $ && q > 0 && !X() && r.length < G_;
  }
  function It() {
    Yt() ? At(!0) : d ? d.load() : Qt();
  }
  function Qt() {
    for (let w = 0; w < Dc; w++) qn();
  }
  let $t = Promise.resolve();
  function At(w = !1) {
    return L || X() || re || (L = !0, $t = Oa(w)), $t;
  }
  function nn(w) {
    typeof w.stacks == "number" ? (B = w.stacks, F = typeof w.total == "number" ? w.total : null, S = w.stacked ?? null) : typeof w.total == "number" && (B = w.total);
  }
  function Gn(w, T) {
    z === null && (_ = w.parts ?? null), Me(w.photos), z = w.next, C = z === null, nn(w), ze(X()), d?.spoil(), tt(), d?.load(), ae({ loading: !T, count: r.length, exhausted: X(), total: B, tiles: F, stacked: S });
  }
  async function Gt() {
    const w = W, T = V;
    let I = !1;
    ae({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (w !== W) return;
      const ee = [];
      zo(ee, H.photos, 0, q, H.next === null, p, T.order, T.beside, N);
      const me = ee.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Se = H.photos.slice(0, ee[me < 0 ? ee.length - 1 : me]?.to ?? 0);
      if (await kn(Se, T.pictures), w !== W) return;
      Hn(T.order, T.beside), Gn(H, !1);
    } catch (H) {
      if (I = !0, w !== W) return;
      Hn(T.order, T.beside), ae({ error: String(H) });
    } finally {
      w === W && (L = !1, ae({ loading: !1, count: r.length, exhausted: X(), total: B, tiles: F, stacked: S }), !I && !X() && Et() ? At() : I || It());
    }
  }
  function kn(w, T) {
    const I = w.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const ee = new Image();
      return T.push(ee), ee.fetchPriority = "high", ee.src = _s(H), ee.decode().catch(() => {
      });
    });
    return d || I.push(g.ready(w.flatMap((H) => $s(p, H).map(({ s: ee }) => ee)))), Promise.race([Promise.all(I), new Promise((H) => setTimeout(H, X_))]);
  }
  function Hn(w, T) {
    V = null, ka(), M = w, P = T;
    for (const [I, H] of Array.from(l)) pe(I, H);
    g.ahead([]), ft = -1, r.length = 0, m.length = 0, x = 0, _ = null, a.folded?.(null, null), s.length = 0, Fe(), u.length = 0, h = 0, A = 0, Fn = xa = null, z = null, B = null, F = null, S = null, C = !1, n.style.height = "0px", d?.spoil(), de = 0, $ && window.scrollTo(0, 0);
  }
  async function Oa(w) {
    const T = W;
    let I = !1;
    ae({ loading: !w, count: r.length, exhausted: X(), total: B, tiles: F, stacked: S });
    try {
      do {
        const H = await a.fetchPage(z);
        if (T !== W) return;
        Gn(H, w);
      } while (!X() && Et());
    } catch (H) {
      I = !0, T === W && ae({ error: String(H) });
    } finally {
      T === W && (L = !1, ae({ loading: !1, count: r.length, exhausted: X(), total: B, tiles: F, stacked: S }), I || It());
    }
  }
  function la() {
    m.length && (Zn(), x = zn(m[0]), Me(m.splice(0)), ze(X()), d?.spoil(), tt(), ae({ count: r.length, exhausted: X() }), Et() ? At() : It());
  }
  const Ca = /* @__PURE__ */ new Set();
  let Xn = 0, wa = 0;
  function as(w) {
    for (let T = 0; T < r.length; T++) {
      wa >= r.length && (wa = 0);
      const I = w(r[wa]);
      if (I) return I;
      wa++;
    }
    return null;
  }
  const Ds = () => as(({ s: w }) => Ca.has(w) || d?.has(w) ? null : w);
  function Or(w) {
    const T = /* @__PURE__ */ new Set(), I = ({ s: me }) => !T.has(me) && !d.asked(me), H = (me) => I(me) ? me.s : null, ee = (me) => $s(p, me).find(I)?.s;
    for (const me of [H, ee])
      for (let Se; T.size < w && (Se = as(me)); ) T.add(Se);
    return [...T];
  }
  async function qn() {
    if (!a.readAhead || a.sparing || Xn >= Dc) return;
    Xn++;
    let w = 0;
    for (let T; $ && !L && w < 3 && (T = Ds()) !== null; ) {
      Ca.add(T);
      try {
        await (await fetch(_s(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Ca.delete(T), await new Promise((I) => setTimeout(I, 1e3));
      }
    }
    Xn--;
  }
  let hr = 0;
  function vr() {
    $ && (de = window.scrollY, !hr && (hr = requestAnimationFrame(() => {
      hr = 0;
      const w = _e();
      tt(), Ut && qe(), Et(w) && At();
    })));
  }
  let Fn = null;
  function gr() {
    const w = Ln(s, _e(), _e() + window.innerHeight), T = [];
    if (w)
      for (const I of s.slice(w[0], w[1] + 1))
        for (let H = I.from; H < I.to; H++)
          T.push({ id: r[H].id, at: H, offset: I.top - _e() });
    return T;
  }
  function Cr() {
    if (Fn?.y === window.scrollY) return [Fn.anchor];
    const w = gr(), T = w.filter((I) => I.offset >= n.offsetTop);
    return T.length ? T : w;
  }
  function ya(w, T = null) {
    ka(), xa = ie = null;
    const I = T ?? gr(), H = !d && !w && p === k;
    k = p;
    for (const [We, rt] of Array.from(l))
      H && !rt.classList.contains("backed") ? $e.add(We) : pe(We, rt);
    s.length = 0, Fe(), u.length = 0, h = 0, A = 0, d?.spoil();
    const ee = I.find((We) => We.offset >= n.offsetTop) ?? I[0];
    let me = Fn && Fn.y === window.scrollY ? Fn.anchor : ee;
    if (w) {
      w();
      const We = new Map(r.flatMap((nt, Rt) => (nt.m ?? [nt]).map((Xt) => [Xt.id, Rt]))), rt = I.filter((nt) => We.has(nt.id)).map((nt) => ({ ...nt, at: We.get(nt.id), by: Math.abs(We.get(nt.id) - nt.at) }));
      me = rt.reduce((nt, Rt) => Rt.by < nt.by ? Rt : nt, rt[0]);
    }
    ze(X());
    const Se = me && s.find((We) => We.to > me.at);
    Se && window.scrollY > 0 ? (window.scrollTo(0, Se.top + n.offsetTop - me.offset), Fn = { anchor: me, y: window.scrollY }) : Fn = null, tt(!0);
    for (const We of $e) pe(We, l.get(We));
    a.laid?.(), Et() && At();
  }
  let He = null, xa = null;
  const Fs = () => $ && d !== null && bt(_e(), window.innerHeight);
  function Lr(w, T) {
    const I = w.rows.find((H) => H.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : I.top + I.height / 2, w;
  }
  function pr(w) {
    const T = -Ka(w), I = Ln(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = w.rows[I[0]], { to: ee } = w.rows[I[1]];
    return (me) => U_(Vn(me).rows, H, ee);
  }
  function Vn(w) {
    let T = He.views.get(w);
    if (T) return T;
    T = w === He.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= zo(T.rows, r, 0, q, X(), p, M, P, w);
    const I = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: q, look: p, whole: I.top + I.height + xn }), He.views.set(w, Lr(T, He.anchor)), T;
  }
  function Nr() {
    const w = window.scrollY;
    if (!He && xa?.y === w) return xa.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [I] = Ln(s, _e() + T, _e() + T), H = (me) => Math.abs(me.x + me.w / 2 - q / 2), { index: ee } = ir(s[I], r, q, p).reduce((me, Se) => H(Se) < H(me) ? Se : me);
    return { at: ee, y: s[I].top + s[I].height / 2 - _e() };
  }
  function rs(w) {
    const T = performance.now();
    if (!He) {
      const I = Nr(), H = n.offsetTop;
      He = {
        began: N,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: I,
        size: N,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: H,
        foot: document.documentElement.scrollHeight - H - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Ir)
      }, He.a = Vn(N), clearTimeout(Be), clearTimeout(lt), cancelAnimationFrame(ke);
    }
    He.dragged = T - He.since < Hc, He.since = T, O = w, N = ks(w);
  }
  const Ka = (w) => q_({
    middle: w.middle,
    y: He.anchor.y,
    whole: w.whole,
    head: He.head,
    foot: X() ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ss(w) {
    const T = He.dragged && w - He.since < Hc;
    let I = T ? O : N;
    if (He.b && !T) {
      const { a: { size: H }, b: { size: ee } } = He;
      if (I > Math.min(H, ee) && I < Math.max(H, ee)) {
        const me = pr(He.a);
        I = Lc(me(N), me(H), me(ee)) < 0.5 ? H : ee;
      }
    }
    for (Object.assign(He, B_(He, I, Math.min(40, w - He.then), T), { then: w }); ; ) {
      if (!He.b) {
        const { size: ee, a: me } = He;
        if (ee === me.size) return 0;
        const Se = ee > me.size ? Math.max(ee, I) : Math.min(ee, I), We = Cc(me.size, Se, T ? pr(me) : null);
        if (We === null) return 0;
        He.b = Vn(We);
      }
      const H = Lc(He.size, He.a.size, He.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function Ir() {
    const w = performance.now(), T = window.innerHeight, I = window.scrollY;
    if (Math.abs(I - He.y) > T) {
      He.anchor = Nr();
      for (const Rt of He.views.values()) Lr(Rt, He.anchor);
      He.near = He.ahead = null;
    } else I !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (I - He.y) });
    He.y = I;
    const H = ss(w), { a: ee } = He, me = He.b ?? ee, Se = [ee, me].map(Ka), We = (Rt) => Rt?.a === ee && Rt.b === me && Rt.spans.every(([Xt, aa], ua) => -Se[ua] >= Xt && T - Se[ua] <= aa);
    We(He.near) ? He.b && Fr(T) : (He.near = We(He.ahead) ? He.ahead : Dr(ee, me, T), He.ahead = null, Ga(He.near, T), js());
    const { near: rt } = He, nt = I - He.head;
    n.classList.add("zooming"), d.glide(rt, Se.map((Rt, Xt) => Rt + rt.down[Xt]), H, { width: q, top: nt, vh: T }), mr(Se, H, nt), !He.b && He.size === N && w - He.since > ab ? Br() : He.frame = requestAnimationFrame(Ir);
  }
  function Dr(w, T, I) {
    const H = I * 0.4, ee = [w, T].map(Ka).map((We) => [-We - H, I - We + H]), me = Y_(w, T, ee[0], ee[1]), Se = jr(T, 1, me);
    return w !== T && Se.push(...jr(w, 0, me)), { a: w, b: T, near: me, items: r, look: p, down: ee.map(([We]) => We), spans: ee, signs: Se };
  }
  function Ga(w, T) {
    const [{ down: I }, H] = [w, T / 2 + T * 0.4], ee = [];
    for (const { index: me, a: Se, b: We } of w.near)
      Jl(Math.max(Se.w, Se.h, We.w, We.h) * devicePixelRatio) && ee.push({ s: r[me].s, away: Math.abs(We.y + We.h / 2 - I[1] - H) });
    ie = null, d.want(ee.sort((me, Se) => me.away - Se.away).map(({ s: me }) => me));
  }
  function Fr(w) {
    if (He.ahead) return;
    const { a: T, b: I } = He, H = I.size > T.size ? 1 / 0 : 0;
    let ee = !1;
    const me = pr(I), Se = Cc(I.size, H, (We) => He.views.has(We) ? me(We) : ee ? H : (ee = !0, me(We)));
    Se !== null && !ee && (He.ahead = Dr(I, Vn(Se), w));
  }
  function js() {
    for (const { el: w } of He.signs) w.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: w }) => w));
  }
  function jr(w, T, I) {
    const H = /* @__PURE__ */ new Map();
    for (const rt of I)
      (T ? rt.only >= 0 : rt.only < 0) && H.set(rt.index, rt);
    const ee = [];
    if (!H.size) return ee;
    const me = Math.max(...H.keys()), Se = Math.min(...H.keys()), We = w.rows.filter((rt) => rt.to > Se && rt.from <= me);
    for (const rt of We.flatMap((nt) => ml(nt, r, q, p))) {
      const nt = H.get(rt.at);
      if (!nt) continue;
      const Rt = a.makeHead();
      Rt.classList.add("adrift"), xe(Rt, rt);
      const Xt = T ? nt.b : nt.a;
      rt.part && (Rt.style.width = rt.w + "px"), ee.push({ el: Rt, box: nt, right: rt.x - Xt.x, down: rt.top - Xt.top });
    }
    return ee;
  }
  function mr(w, T, I) {
    for (const { el: H, box: ee, right: me, down: Se } of He.signs) {
      const We = ee.a.top + w[0], rt = ee.a.x + (ee.b.x - ee.a.x) * T + me, nt = We + (ee.b.top + w[1] - We) * T + Se + I;
      H.style.transform = "translate(" + rt.toFixed(2) + "px," + nt.toFixed(2) + "px)", ee.only && (H.style.opacity = H_(ee.only, T).toFixed(3));
    }
  }
  function ka() {
    if (He) {
      cancelAnimationFrame(He.frame);
      for (const { el: w } of He.signs) w.remove();
      He = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Br() {
    const { a: w, anchor: T } = He, I = Math.round(He.head - Ka(w));
    if (ka(), w.rows !== s) {
      for (const [H, ee] of Array.from(l)) pe(H, ee);
      Fe(), u.length = 0, s.length = 0;
      for (const H of w.rows) {
        s.push(H);
        for (const ee of ml(H, r, q, p)) o.push(ee);
      }
      h = w.packed, A = w.whole, ze(X());
    }
    if (Fn = null, !$) {
      de = I;
      return;
    }
    window.scrollY !== I && window.scrollTo(0, I), wt = de = window.scrollY, te = performance.now(), ne = 0, xa = { anchor: T, y: window.scrollY }, tt(), a.laid?.(), Et() && At();
  }
  function Zn() {
    He && (He.a = Vn(N), Br());
  }
  async function _r() {
    const w = ++W;
    L = !0, ae({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const We = Ln(s, _e(), _e() + window.innerHeight * (1 + Ml));
      return We ? s[We[1]].to : 0;
    }, I = [], H = /* @__PURE__ */ new Map(), ee = () => {
      if (!re || window.scrollY <= 0) return I.length >= T();
      const We = Cr(), rt = We.filter((nt) => H.has(nt.id)).map((nt) => H.get(nt.id));
      return rt.length * 2 > We.length && I.length >= Math.max(...rt) + 2 * gr().length;
    };
    let me = null, Se = !1;
    try {
      do {
        const rt = await a.fetchPage(me);
        if (w !== W) return;
        me === null && (_ = rt.parts ?? null);
        for (const nt of rt.photos) {
          if (re) for (const Rt of nt.m ?? [nt]) H.set(Rt.id, I.length);
          I.push(nt);
        }
        me = rt.next, nn(rt);
      } while (me !== null && !ee());
      const We = re ? Cr() : null;
      re = !1, L = !1, z = me, C = me === null, ya(() => {
        r.length = 0, m.length = 0, Me(I);
      }, We);
    } catch (We) {
      Se = !0, w === W && ae({ error: String(We) });
    } finally {
      w === W && (Se && (L = !1), ae({ loading: !1, count: r.length, exhausted: X(), total: B, tiles: F, stacked: S }), Se || It());
    }
  }
  function Xa() {
    if (!$) return;
    const w = n.clientWidth;
    w === q || w <= 0 || (q = w, ya());
  }
  let Va = !1, Ut = null, Jn = 0, Cn = null, ia = !1;
  function Q(w, T) {
    const I = n.getBoundingClientRect();
    return { x: w - I.left, y: T - I.top };
  }
  function Pe(w) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", n.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = w.right - w.left + "px", Cn.style.height = w.bottom - w.top + "px", Cn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function qe() {
    if (!Ut) return;
    const { x: w, y: T } = Q(Ut.cx, Ut.cy);
    if (!Ut.live) {
      if (Math.abs(w - Ut.ax) < Bc && Math.abs(T - Ut.ay) < Bc) return;
      Ut.live = !0, a.sweepStart(Ut.index === null ? null : r[Ut.index], Ut.index);
    }
    const I = {
      left: Math.min(Ut.ax, w),
      right: Math.max(Ut.ax, w),
      top: Math.min(Ut.ay, T),
      bottom: Math.max(Ut.ay, T)
    };
    Pe(I), a.sweepMove(_l(s, r, q, I, p).map((H) => r[H]));
  }
  function Tt(w) {
    if (Zn(), ia = !1, !Va || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: I } = Q(w.clientX, w.clientY), ee = _l(s, r, q, { left: T, top: I, right: T, bottom: I }, p);
    Ut = {
      ax: T,
      ay: I,
      cx: w.clientX,
      cy: w.clientY,
      index: ee.length ? ee[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ot), window.addEventListener("pointerup", Bt), window.addEventListener("pointercancel", Bt);
  }
  function Ot(w) {
    Ut && (Ut.cx = w.clientX, Ut.cy = w.clientY, !Jn && (Jn = requestAnimationFrame(() => {
      Jn = 0, qe();
    })));
  }
  function Bt(w) {
    if (!Ut) return;
    window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Bt), window.removeEventListener("pointercancel", Bt), cancelAnimationFrame(Jn), Jn = 0, Ut.cx = w.clientX, Ut.cy = w.clientY, qe();
    const T = Ut.live;
    Ut = null, Cn && (Cn.hidden = !0), T && (ia = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Tt);
  function an(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: I, y: H } = Q(w.clientX, w.clientY), [ee] = _l(s, r, q, { left: I, top: H, right: I, bottom: H }, p);
    return ee === void 0 ? null : (tt(!0), l.get(ee) ?? null);
  }
  function jn(w) {
    if (ia) {
      ia = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], w);
      return;
    }
    const I = an(w);
    if (!I || !n.contains(I)) return;
    const H = Number(I.dataset.index), ee = r[H];
    ee && a.activate && a.activate(ee, w, I, H);
  }
  n.addEventListener("click", jn);
  let Za = null;
  const br = matchMedia("(prefers-reduced-motion: reduce)");
  function Qn(w) {
    const T = gn.get(w.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const I = w.type === "pointerover" && w.pointerType === "mouse" && !br.matches ? T?.deck : null;
    I !== Za && (Za?.open(!1), I?.open(!0), Za = I);
  }
  n.addEventListener("pointerover", Qn), n.addEventListener("pointerleave", Qn);
  const rn = new MutationObserver(g.redraw);
  rn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function dn(w) {
    const T = a.menu && an(w);
    if (!T) return;
    const I = Number(T.dataset.index);
    r[I] && a.menu(r[I], w, T, I);
  }
  n.addEventListener("contextmenu", dn), window.addEventListener("scroll", vr, { passive: !0 });
  let Sn = 0;
  const Ja = new ResizeObserver(() => {
    clearTimeout(Sn), Sn = setTimeout(Xa, 100);
  });
  Ja.observe(n);
  const os = new IntersectionObserver(
    (w) => {
      $ && w.some((T) => T.isIntersecting) && At();
    },
    { rootMargin: "0px 0px " + Ic + "px 0px" }
  );
  os.observe(t);
  let ls = 3, is = 0;
  function ca() {
    !a.readAhead || a.sparing || ls-- <= 0 || (ie = null, d = R_(n, {
      next: (w) => $ ? Or(w) : [],
      colour: je,
      arrived: () => {
        d.freshen() && tt();
      },
      idle: Qt,
      lost: () => {
        d = null, ka(), ya(), It(), is = setTimeout(() => {
          ca(), It();
        }, Q_);
      }
    }));
  }
  return q = n.clientWidth, At(), ca(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      W++, re = !1;
      for (const I of V?.pictures ?? []) I.complete || I.removeAttribute("src");
      if (a.readAhead && r.length) {
        V = { order: w, beside: T, pictures: [] }, L = !0, $t = Gt();
        return;
      }
      L = !1, Hn(w, T), tt(), At();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== B && (B = T, ve(), ae({ total: B }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of vt) a.fillHead(T, o[w], be(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), pt(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = O, I = M, H = P) {
      V && (Object.assign(V, { order: I, beside: H }), [I, H] = [M, P]);
      const ee = w === p && I === M && H === P;
      if (!(ee && T === O)) {
        if (ee && (He || Fs())) {
          rs(T);
          return;
        }
        p = w, O = T, N = ks(T), M = I, P = H, q = n.clientWidth, ya(), It();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== $ && ($ = w, Zn(), clearTimeout(lt), w && (window.scrollTo(0, de), Xa(), tt(!0), U ? this.refresh() : Et() ? At() : It()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return U = !$, U ? Promise.resolve() : (V ? this.reset(V.order, V.beside) : $t = _r(), $t);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return re = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (H) => H.id === w || H.m?.some((ee) => ee.id === w);
      let I = 0;
      for (; ; ) {
        for (; I < r.length; I++) if (T(r[I])) return I;
        if (m.length) {
          la();
          continue;
        }
        if (C) return -1;
        const H = r.length;
        if (await At(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      He && (Zn(), tt(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), nb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Zn(); w >= h && !X(); ) {
        const ee = h;
        if (await At(), h === ee) break;
      }
      const T = s.find((ee) => ee.to > w);
      if (!T) return null;
      const I = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - I)), tt(!0);
      const H = l.get(w);
      return H ? { item: r[w], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Zn,
    unfold: la,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Va = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = W, I = zr(r, w, M);
      let H = w;
      for (; !Vl(r, H, M); ) H--;
      for (; ; ) {
        const ee = be(H), me = r.length;
        if (X() || H + ee.length < me - Mi) return { from: H, day: I, items: ee };
        if (await At(), T !== W || r.length === me) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      W++, $ = !1, n.removeEventListener("click", jn), n.removeEventListener("pointerover", Qn), n.removeEventListener("pointerleave", Qn), rn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", dn), clearTimeout(lt), n.removeEventListener("pointerdown", Tt), window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Bt), window.removeEventListener("pointercancel", Bt), window.removeEventListener("scroll", vr), Ja.disconnect(), os.disconnect(), clearTimeout(Sn), clearTimeout(Be), clearTimeout(is), cancelAnimationFrame(ke), cancelAnimationFrame(ue), ka(), d?.destroy(), cancelAnimationFrame(Jn), Cn?.remove();
    }
  };
}
var pb = /* @__PURE__ */ E("<small> </small>"), mb = /* @__PURE__ */ E('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), _b = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Wc(n, t) {
  Lt(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Is), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), g = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), m = se(t, "selectedKeys", 19, () => []), x = se(t, "onActivate", 3, () => {
  }), _ = se(t, "onMenu", 3, null), p = se(t, "onDay", 3, () => {
  }), k = se(t, "onOverride", 3, async () => null), M = se(t, "onExcludeFolder", 3, () => {
  }), P = se(t, "onState", 3, () => {
  }), O = se(t, "onSweepStart", 3, () => {
  }), N = se(t, "onSweepMove", 3, () => {
  }), A = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ Z(null), B = /* @__PURE__ */ Z(null), F = /* @__PURE__ */ Z(null), S = null, C = "", L = "";
  const q = /* @__PURE__ */ Y(() => new Set(m())), W = { null: "exclude", exclude: "include", include: "clear" };
  function ue(G) {
    const xe = G.toLowerCase().startsWith(zs.toLowerCase()) ? G.slice(zs.length + 1) : G;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ae(G) {
    const xe = document.createElement("div");
    xe.className = "tile-path", G.appendChild(xe);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", G.appendChild(Fe);
    const be = document.createElement("button");
    be.className = "dirchip", be.type = "button", be.textContent = "Exclude folder", G.appendChild(be);
  }
  function $(G, xe) {
    const Fe = G.querySelector(".tile-path");
    Fe && (Fe.textContent = xe.p ? ue(xe.p) : "");
    const be = G.querySelector(".dirchip");
    if (be) {
      const $e = od(xe.p ?? ""), oe = $e !== "" && ki(g(), $e);
      be.hidden = $e === "", be.disabled = oe, be.dataset.state = oe ? "exclude" : "none", be.title = oe ? `Already excluded: ${$e}` : `Exclude everything in ${$e}, subfolders too`;
    }
    const Le = G.querySelector(".chip");
    Le && (Le.dataset.state = xe.o || "none", Le.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", Le.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const de = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ Y(() => d() === "beside"), U = t_();
  let V = !0, re = !1;
  function X() {
    if (V && e(z).clientWidth > 0) {
      const G = ks(i());
      U.update(S.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), re, e(de), e(ge), G), V = !1;
    }
    return U;
  }
  const Me = (G) => c() ? X().dayAt(G) : void 0;
  let ze = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function fe() {
    V = !0, e(de) && requestIdleCallback(() => {
      e(z) && e(de) && b(ze, X() && re ? U.months() : []);
    });
  }
  let ve = null;
  function _e(G) {
    const xe = G.target.closest(".tile");
    if (!xe || G.ctrlKey || G.altKey || G.metaKey) return;
    const Fe = Number(xe.dataset.index);
    if (G.key === "Tab" && G.shiftKey) {
      e(F).tabIndex = -1, setTimeout(() => e(F).tabIndex = 0);
      return;
    }
    if (G.key === "Enter" || G.key === " " && h()) {
      G.preventDefault(), G.repeat || x()(S.at(Fe).item, xe, Fe, G.shiftKey);
      return;
    }
    const be = X().step(Fe, G.key, window.innerHeight - e(z).offsetTop, ve);
    be && (G.preventDefault(), ve = be.goal, be.at !== Fe && Ke(be.at));
  }
  async function Ke(G) {
    pe(G), S.at(G).tile || await S.walkTo(G), S.focus(G);
  }
  function pe(G) {
    const { top: xe, height: Fe, lead: be } = U.rowOf(G), Le = xe - be, $e = Fe + be, oe = h() ? 78 : 14, ke = Le + $e + e(z).offsetTop + oe - window.innerHeight;
    window.scrollY > Le ? window.scrollTo(0, Le) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function Ae() {
    S.finishZoom();
    const G = X().firstBelow(window.scrollY);
    G >= 0 && Ke(G);
  }
  function le(G) {
    const xe = G.target.closest(".tile"), Fe = xe && S.at(Number(xe.dataset.index)).item;
    if (!Fe) return;
    const be = Fe.d ? lr(Fe.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Fe.n > 1 ? `${be}, stack of ${Fe.n}` : be);
  }
  function ye() {
    e(F).tabIndex = 0, e(F).addEventListener("focus", Ae), e(z).addEventListener("keydown", _e), e(z).addEventListener("pointerdown", () => ve = null), e(z).addEventListener("focusin", le);
  }
  function Ze(G) {
    const xe = document.createElement("span");
    xe.className = "tick", G.appendChild(xe);
  }
  function at(G, xe) {
    G.dataset.selected = e(q).has(Ko(xe)) ? "on" : "off";
  }
  function Ee() {
    const G = document.createElement("div");
    G.className = "day", G.setAttribute("role", "heading"), G.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, G.append(xe, Fe), G;
  }
  function Te(G, xe, Fe, be) {
    const Le = Uh(xe, Fe);
    G.replaceChildren(...["date", "weekday", "month", "year"].map(($e) => {
      const oe = document.createElement("span");
      return oe.className = $e, oe.textContent = Le[$e], oe;
    })), G.classList.toggle("first", Fe), G.classList.toggle("leads", be);
  }
  let Xe = /* @__PURE__ */ Z(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ Z(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ut(G, xe) {
    const Fe = e(Ye).find(($e) => $e.t === xe), be = document.createElement("strong");
    be.textContent = Fe?.title ?? "";
    const Le = document.createElement("span");
    Le.textContent = Fe?.about ?? "", G.replaceChildren(be, ` ${Fe?.photos.toLocaleString() ?? ""}`, Le), G.title = "";
  }
  function ot(G, { day: xe, month: Fe, w: be, beside: Le, leads: $e, part: oe = 0 }, ke) {
    G.classList.toggle("beside", Le === !0), G.classList.toggle("part", oe > 0);
    const [Be, Ge] = G.children;
    if (Be.disabled = oe > 0, oe) return ut(Be, oe);
    Le ? Te(Be, xe, Fe, $e) : Be.replaceChildren(...Wh(xe, Fe, be).flatMap(([kt, ft], it) => {
      const mt = document.createElement("strong");
      return mt.textContent = kt, [it ? " · " : "", mt, ft && " " + ft];
    }));
    const et = xe ? lr(xe) : "No date";
    Be.title = h() || !xe ? "" : `See only ${et}`;
    const tt = h() ? ke.filter((kt) => e(q).has(Ko(kt))).length : 0, st = tt ? tt === ke.length ? "all" : "some" : "none";
    Ge.dataset.state = st, Ge.title = st === "all" ? "Deselect the whole day" : "Select the whole day", Ge.setAttribute("aria-label", `Select the whole day, ${et}`), Ge.setAttribute("aria-pressed", st === "some" ? "mixed" : String(st === "all"));
  }
  hn(() => (S = gb(e(z), e(B), {
    fetchPage: (G) => t.fetchPage(G),
    thumbHash: wi,
    average: Nv,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ae : Ze,
    fill: o() ? $ : at,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(de)),
    beside: fn(() => e(ge)),
    folded: (G, xe) => {
      b(Xe, G, !0), b(Ye, xe ?? []);
    },
    makeHead: Ee,
    fillHead: ot,
    head: ({ day: G, at: xe, part: Fe }, be) => {
      !Fe && be.target.closest(".day-all, .day-name") && p()(G, xe);
    },
    laid: fe,
    menu: _() ? (G, xe, Fe, be) => {
      xe.preventDefault(), _()(G, Fe, be, xe.clientX, xe.clientY);
    } : null,
    onState: (G) => {
      re = G.exhausted ?? re, fe(), P()(G);
    },
    sweepStart: (G, xe) => O()(G, xe),
    sweepMove: (G) => N()(G),
    sweepEnd: () => A()(),
    activate: async (G, xe, Fe, be) => {
      if (xe.target.closest(".dirchip")) {
        M()(G);
        return;
      }
      if (!xe.target.closest(".chip")) {
        x()(G, Fe, be, xe.shiftKey);
        return;
      }
      const Le = W[G.o ?? "null"];
      G.o = await k()(G, Le), $(Fe, G);
    }
  }), C = a(), L = r(), S.setSweeping(h()), S.setActive(c()), o() || ye(), () => S?.destroy())), Pt(() => {
    S?.setSweeping(h());
  }), Pt(() => {
    const G = a(), xe = r(), Fe = s(), be = c(), Le = l(), $e = i(), oe = e(de), ke = e(ge);
    S && (S.setActive(be), be && (V = !0, G !== C ? (C = G, b(ze, []), S.setLook(Le, $e), S.reset(oe, ke)) : (S.setLook(Le, $e, oe, ke), xe !== L && S.regroup()), L = xe, Fe !== null && S.setTotal(Fe)));
  });
  function Mt() {
    S?.finishZoom();
  }
  function Ne(G) {
    return S?.walkTo(G);
  }
  function Je() {
    return S?.refresh();
  }
  function ie(G) {
    return S?.at(G);
  }
  function we(G) {
    S?.focus(G);
  }
  async function Re(G) {
    return await S?.indexOf(G) ?? -1;
  }
  function Ue(G) {
    S?.flash(G);
  }
  function lt(G, xe) {
    return S?.itemsBetween(G, xe) ?? [];
  }
  async function ct(G) {
    return await S?.dayAround(G) ?? { from: G, day: null, items: [] };
  }
  let wt = "";
  Pt(() => {
    const G = g().join(`
`);
    !S || G === wt || (wt = G, S.refill());
  });
  let te = null, ne = !1;
  Pt(() => {
    const G = m(), xe = h();
    !S || G === te && xe === ne || (te = G, ne = xe, S.refill());
  });
  var Oe = {
    finishZoom: Mt,
    walkTo: Ne,
    refresh: Je,
    tileAt: ie,
    focusTile: we,
    indexOf: Re,
    flash: Ue,
    itemsBetween: lt,
    dayAround: ct
  }, De = _b();
  zt("resize", ln, () => V = !0);
  var ht = Qe(De);
  {
    var pt = (G) => {
      {
        let xe = /* @__PURE__ */ Y(() => !c());
        l_(G, {
          dayAt: Me,
          get months() {
            return e(ze);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    K(ht, (G) => {
      e(de) && G(pt);
    });
  }
  var je = v(ht, 2);
  In(je, (G) => b(F, G), () => e(F));
  var Ie = v(je, 2);
  let dt;
  var vt = f(Ie);
  In(vt, (G) => b(B, G), () => e(B)), In(Ie, (G) => b(z, G), () => e(z));
  var yt = v(Ie, 2);
  {
    var gt = (G) => {
      const xe = /* @__PURE__ */ Y(() => e(Ye).find((st) => st.t === e(Xe))), Fe = /* @__PURE__ */ Y(() => e(Ye).filter((st) => st.t > e(Xe)));
      var be = mb(), Le = f(be), $e = f(Le), oe = v($e), ke = f(oe), Be = v(Le, 2), Ge = f(Be), et = v(Be, 2);
      {
        var tt = (st) => {
          var kt = pb(), ft = f(kt);
          D((it) => j(ft, `Then ${it ?? ""}`), [
            () => e(Fe).map((it) => `${it.photos.toLocaleString()} ${it.title.toLowerCase()}`).join(", ")
          ]), y(st, kt);
        };
        K(et, (st) => {
          e(Fe).length && st(tt);
        });
      }
      D(
        (st, kt) => {
          j($e, `Show ${st ?? ""} more: `), j(ke, kt), j(Ge, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), J("click", Le, () => S.unfold()), y(G, be);
    };
    K(yt, (G) => {
      e(Xe) !== null && c() && G(gt);
    });
  }
  return D(() => {
    he(je, "hidden", !c()), dt = Ve(Ie, 1, "canvas", null, dt, { selecting: h() }), he(Ie, "hidden", !c());
  }), y(n, De), Nt(Oe);
}
jt(["click"]);
const Td = "photos.stack", Kc = { on: !0, level: null };
function bb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...Kc };
  }
  return t === null || typeof t != "object" ? { ...Kc } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function wb() {
  return bb(localStorage.getItem(Td));
}
function Gc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Td, JSON.stringify(a)), a;
}
function yb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function El(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var xb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), kb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Sb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Mb = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Eb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Tb = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), Ab = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), Rb = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Pb = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function zb(n, t) {
  Lt(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function c(x) {
    const _ = t.screen.id === 0 && r().find((p) => p.predicate === x.key)?.term;
    return _ ? Yo(_) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : ld(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = ta(), h = Qe(g);
  {
    var m = (x) => {
      var _ = Pb(), p = f(_), k = f(p), M = f(k);
      {
        var P = (F) => {
          var S = xb();
          y(F, S);
        };
        K(M, (F) => {
          e(i) && F(P);
        });
      }
      var O = v(M), N = f(O), A = v(O, 3);
      {
        var z = (F) => {
          var S = kb(), C = f(S);
          D(() => j(C, t.screen.heading[1])), y(F, S);
        };
        K(A, (F) => {
          t.screen.heading[1] && F(z);
        });
      }
      var B = v(p);
      St(B, 21, a, Ea, (F, S, C) => {
        const L = /* @__PURE__ */ Y(() => e(u).get(e(S).key));
        var q = Rb();
        let W;
        var ue = f(q);
        {
          var ae = (pe) => {
            const Ae = /* @__PURE__ */ Y(() => l().has(e(S).key));
            var le = Mb(), ye = f(le);
            let Ze;
            var at = f(ye);
            {
              var Ee = (Te) => {
                var Xe = Sb();
                y(Te, Xe);
              };
              K(at, (Te) => {
                e(Ae) && Te(Ee);
              });
            }
            D(
              (Te) => {
                Ze = Ve(ye, 1, "check svelte-1v3p82v", null, Ze, { on: e(Ae) }), he(ye, "aria-checked", e(Ae)), he(ye, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => c(e(S))]
            ), J("click", ye, (Te) => {
              Te.stopPropagation(), t.oncheck(e(S), C, Te.shiftKey);
            }), y(pe, le);
          };
          K(ue, (pe) => {
            e(i) && pe(ae);
          });
        }
        var $ = v(ue), de = f($), ge = f(de);
        {
          var U = (pe) => {
            var Ae = Eb(), le = f(Ae);
            D(() => {
              he(Ae, "aria-label", d[e(L)]), he(le, "d", e(L) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(pe, Ae);
          };
          K(ge, (pe) => {
            e(L) && pe(U);
          });
        }
        var V = v(de, 2);
        {
          var re = (pe) => {
            var Ae = Tb(), le = f(Ae);
            D(
              (ye) => {
                he(Ae, "aria-pressed", o() === e(S).key), j(le, ye);
              },
              [() => c(e(S))]
            ), y(pe, Ae);
          }, X = (pe) => {
            var Ae = un();
            D((le) => j(Ae, le), [() => c(e(S))]), y(pe, Ae);
          };
          K(V, (pe) => {
            t.screen.sheet !== !1 ? pe(re) : pe(X, -1);
          });
        }
        var Me = v($), ze = f(Me), fe = v(Me), ve = f(fe), _e = v(fe);
        {
          var Ke = (pe) => {
            var Ae = Ab(), le = f(Ae);
            D(() => j(le, e(S).detail ?? "")), y(pe, Ae);
          };
          K(_e, (pe) => {
            t.screen.heading[1] && pe(Ke);
          });
        }
        D(
          (pe, Ae) => {
            W = Ve(q, 1, "svelte-1v3p82v", null, W, {
              picked: o() === e(S).key,
              clickable: t.screen.sheet !== !1
            }), Ve(de, 1, `mark ${e(L) ?? "" ?? ""}`, "svelte-1v3p82v"), he(de, "title", d[e(L)] ?? ""), j(ze, pe), j(ve, Ae);
          },
          [() => xt(e(S).paths), () => Bn(e(S).bytes)]
        ), J("click", q, () => t.onpick(e(S))), y(F, q);
      }), D(() => j(N, t.screen.heading[0] ?? "")), y(x, _);
    };
    K(h, (x) => {
      a().length && x(m);
    });
  }
  y(n, g), Nt();
}
jt(["click"]);
var Ob = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Cb = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), Lb = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Nb = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Xc(n, t) {
  Lt(t, !0);
  let a = se(t, "error", 3, !1), r = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  hn(() => (c(), i));
  var u = Nb();
  let d;
  var g = f(u);
  {
    var h = (P) => {
      var O = Ob();
      y(P, O);
    };
    K(g, (P) => {
      a() && P(h);
    });
  }
  var m = v(g, 2), x = f(m), _ = v(m, 2);
  {
    var p = (P) => {
      var O = Cb(), N = f(O);
      D(() => j(N, r().label)), J("click", O, () => {
        r().run(), s()();
      }), y(P, O);
    };
    K(_, (P) => {
      r() && P(p);
    });
  }
  var k = v(_, 2);
  {
    var M = (P) => {
      var O = Lb();
      J("click", O, () => s()()), y(P, O);
    };
    K(k, (P) => {
      a() && P(M);
    });
  }
  bn(u, (P) => wn?.(P)), D(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(x, t.text);
  }), zt("pointerenter", u, i), zt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), za(1, u, () => qo, () => ({ duration: 180 })), za(2, u, () => qo, () => ({ duration: 120 })), y(n, u), Nt();
}
jt(["focusin", "focusout", "click"]);
var Ib = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Db = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), Fb = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), jb = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), Bb = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), Hb = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), qb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Yb = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), Ub = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Wb = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Kb = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Gb(n, t) {
  Lt(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Set()));
  async function d(k) {
    b(c, new Set(e(c)).add(k), !0);
    const M = await t.onload(k), P = new Map(e(l)), O = new Set(e(u));
    M ? (P.set(k, M), O.delete(k)) : O.add(k), b(l, P, !0), b(u, O, !0), b(c, new Set([...e(c)].filter((N) => N !== k)), !0);
  }
  function g(k) {
    if (e(i).has(k)) {
      b(i, new Set([...e(i)].filter((M) => M !== k)), !0);
      return;
    }
    b(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  Pt(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(t.root) || b(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const m = /* @__PURE__ */ Y(() => {
    const k = [], M = (A, z, B, F, S, C) => {
      const L = e(l).get(A), q = e(i).has(A);
      if (k.push({
        key: A,
        name: z,
        depth: B,
        paths: F,
        bytes: S,
        deeper: C,
        expanded: q,
        here: L?.here ?? null,
        truncated: !!L?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ki(r(), A)
      }), !(!q || !L))
        for (const W of L.children)
          M(W.path, W.name, B + 1, W.paths, W.bytes, W.deeper);
    }, P = e(l).get(t.root), O = P ? P.children.reduce((A, z) => A + z.paths, 0) + P.here.paths : 0, N = P ? P.children.reduce((A, z) => A + z.bytes, 0) + P.here.bytes : 0;
    return M(t.root, t.root, 0, O, N, !0), k;
  }), x = 8;
  var _ = Kb(), p = v(f(_), 2);
  St(p, 17, () => e(m), (k) => k.key, (k, M) => {
    var P = Wb(), O = Qe(P);
    let N;
    var A = f(O);
    let z;
    var B = v(A, 2);
    {
      var F = (fe) => {
        var ve = Db(), _e = f(ve);
        {
          var Ke = (Ae) => {
            var le = un("…");
            y(Ae, le);
          }, pe = (Ae) => {
            var le = Ib(), ye = f(le);
            D(() => he(ye, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Ae, le);
          };
          K(_e, (Ae) => {
            e(M).loading ? Ae(Ke) : Ae(pe, -1);
          });
        }
        D(() => {
          he(ve, "aria-expanded", e(M).expanded), he(ve, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), he(ve, "title", e(M).expanded ? "Close" : "Open");
        }), J("click", ve, () => g(e(M).key)), y(fe, ve);
      }, S = (fe) => {
        var ve = Fb();
        y(fe, ve);
      };
      K(B, (fe) => {
        e(M).deeper ? fe(F) : fe(S, -1);
      });
    }
    var C = v(B, 2);
    {
      var L = (fe) => {
        var ve = jb(), _e = f(ve);
        D(() => j(_e, e(M).key)), y(fe, ve);
      }, q = (fe) => {
        var ve = Bb(), _e = f(ve);
        D(() => {
          he(ve, "title", `Show the kept files in ${e(M).key ?? ""}`), j(_e, e(M).name);
        }), J("click", ve, () => t.onpick(e(M))), y(fe, ve);
      };
      K(C, (fe) => {
        e(M).depth === 0 ? fe(L) : fe(q, -1);
      });
    }
    var W = v(C, 2), ue = f(W), ae = v(W, 2), $ = f(ae), de = v(ae, 2), ge = f(de);
    {
      var U = (fe) => {
        var ve = Hb();
        D(() => {
          ve.disabled = o() || e(M).excluded, he(ve, "aria-label", `Exclude ${e(M).name ?? ""}`), he(ve, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), J("click", ve, () => t.onexclude(e(M))), y(fe, ve);
      };
      K(ge, (fe) => {
        e(M).depth > 0 && fe(U);
      });
    }
    var V = v(O, 2);
    {
      var re = (fe) => {
        var ve = qb();
        let _e;
        D((Ke) => _e = qt(ve, "", _e, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(fe, ve);
      }, X = (fe) => {
        var ve = Yb();
        let _e;
        var Ke = f(ve);
        D(
          (pe, Ae, le) => {
            _e = qt(ve, "", _e, pe), j(Ke, `${Ae ?? ""} files directly inside · ${le ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => xt(e(M).here.paths),
            () => Bn(e(M).here.bytes)
          ]
        ), y(fe, ve);
      };
      K(V, (fe) => {
        e(M).expanded && e(M).failed ? fe(re) : e(M).expanded && e(M).here && e(M).here.paths > 0 && fe(X, 1);
      });
    }
    var Me = v(V, 2);
    {
      var ze = (fe) => {
        var ve = Ub();
        let _e;
        D((Ke) => _e = qt(ve, "", _e, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(fe, ve);
      };
      K(Me, (fe) => {
        e(M).truncated && fe(ze);
      });
    }
    D(
      (fe, ve, _e) => {
        N = Ve(O, 1, "row svelte-pucy57", null, N, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = qt(A, "", z, fe), j(ue, ve), j($, _e);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => xt(e(M).paths),
        () => Bn(e(M).bytes)
      ]
    ), y(k, P);
  }), y(n, _), Nt();
}
jt(["click"]);
var Xb = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), Vb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Zb = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Jb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Qb = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), $b = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), ew = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), tw = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function nw(n, t) {
  Lt(t, !0);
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
        ["headerSide", "Sides", 0, (L) => Math.floor(L / 2), 1],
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
  let i = /* @__PURE__ */ Z(Ht(Qh())), c = /* @__PURE__ */ Z(!0), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(Ht(yi())), g = /* @__PURE__ */ Z(Ht(window.innerWidth));
  const h = (L) => e(d) === "light" ? L.light : L.dark, m = (L) => L in Kr ? Kr : sr, x = (L) => `rgba(${L.r}, ${L.g}, ${L.b}, ${L.a})`, _ = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  hn(() => {
    const L = localStorage.getItem(a);
    if (L)
      try {
        b(i, fl(JSON.parse(L)), !0);
        return;
      } catch {
      }
    pi();
  });
  function p(L) {
    b(i, fl({ ...e(i), ...L }), !0), localStorage.setItem(a, JSON.stringify(e(i))), b(u, !1);
  }
  function k(L) {
    b(i, fl(L), !0), localStorage.setItem(a, JSON.stringify(e(i))), b(u, !1);
  }
  function M(L) {
    p({ [L]: m(L)[L] });
  }
  function P() {
    b(d, xi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(_)), b(u, !0);
  }
  var N = tw();
  let A;
  var z = f(N), B = v(f(z), 4), F = f(B), S = v(z, 2);
  {
    var C = (L) => {
      var q = ew();
      {
        const Ze = (Ee, Te = Kt, Xe = Kt, Ye = Kt) => {
          var ut = Xb();
          let ot;
          D(() => {
            ot = Ve(ut, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Xe() }), he(ut, "aria-label", `Reset ${Te() ?? ""}`);
          }), J("click", ut, function(...Mt) {
            Ye()?.apply(this, Mt);
          }), y(Ee, ut);
        };
        var W = v(f(q), 2);
        St(W, 17, () => r, Ea, (Ee, Te) => {
          var Xe = Zb(), Ye = f(Xe), ut = f(Ye), ot = v(Ye, 2), Mt = f(ot), Ne = v(ot, 2);
          St(Ne, 17, () => e(Te).rows, Ea, (Je, ie) => {
            var we = /* @__PURE__ */ Y(() => Zr(e(ie), 5));
            let Re = () => e(we)[0], Ue = () => e(we)[1], lt = () => e(we)[2], ct = () => e(we)[3], wt = () => e(we)[4];
            const te = /* @__PURE__ */ Y(() => e(i)[Re()] !== m(Re())[Re()]), ne = /* @__PURE__ */ Y(() => typeof ct() == "function" ? ct()(e(g)) : ct());
            var Oe = Vb();
            let De;
            var ht = f(Oe), pt = f(ht), je = v(ht, 2), Ie = v(je, 2), dt = v(Ie, 2);
            Ze(dt, Ue, () => e(te), () => () => M(Re())), D(() => {
              De = Ve(Oe, 1, "row svelte-1hh0fwb", null, De, { moved: e(te) }), j(pt, Ue()), he(je, "min", lt()), he(je, "max", e(ne)), he(je, "step", wt()), he(je, "aria-label", Ue()), rr(je, e(i)[Re()]), he(Ie, "min", lt()), he(Ie, "max", e(ne)), he(Ie, "step", wt()), he(Ie, "aria-label", `${Ue() ?? ""} value`), rr(Ie, e(i)[Re()]);
            }), J("input", je, (vt) => p({ [Re()]: Number(vt.currentTarget.value) })), J("input", Ie, (vt) => p({ [Re()]: Number(vt.currentTarget.value) })), y(Je, Oe);
          }), D(() => {
            j(ut, e(Te).title), j(Mt, e(Te).note);
          }), y(Ee, Xe);
        });
        var ue = v(W, 2), ae = f(ue), $ = v(ue, 2), de = f($), ge = v($, 2);
        St(ge, 17, () => Jh, Ea, (Ee, Te) => {
          const Xe = /* @__PURE__ */ Y(() => h(e(Te))), Ye = /* @__PURE__ */ Y(() => e(i)[e(Xe)]), ut = /* @__PURE__ */ Y(() => e(Te).base[e(Xe)]);
          var ot = Qb(), Mt = f(ot), Ne = f(Mt), Je = v(Ne), ie = f(Je), we = v(Mt, 2), Re = f(we), Ue = v(we, 2);
          St(Ue, 17, () => o, Ea, (te, ne) => {
            var Oe = /* @__PURE__ */ Y(() => Zr(e(ne), 3));
            let De = () => e(Oe)[0], ht = () => e(Oe)[1], pt = () => e(Oe)[2];
            const je = /* @__PURE__ */ Y(() => e(Ye)[De()] !== e(ut)[De()]);
            var Ie = Jb();
            let dt;
            var vt = f(Ie), yt = f(vt), gt = v(vt, 2), G = v(gt, 2), xe = v(G, 2);
            Ze(xe, ht, () => e(je), () => () => p({
              [e(Xe)]: { ...e(Ye), [De()]: e(ut)[De()] }
            })), D(() => {
              dt = Ve(Ie, 1, "row svelte-1hh0fwb", null, dt, { moved: e(je) }), j(yt, ht()), he(gt, "max", pt()), he(gt, "step", pt() === 1 ? 0.01 : 1), he(gt, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${ht() ?? ""}`), rr(gt, e(Ye)[De()]), he(G, "max", pt()), he(G, "step", pt() === 1 ? 0.01 : 1), he(G, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${ht() ?? ""} value`), rr(G, e(Ye)[De()]);
            }), J("input", gt, (Fe) => p({
              [e(Xe)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), J("input", G, (Fe) => p({
              [e(Xe)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), y(te, Ie);
          });
          var lt = v(Ue, 2);
          let ct;
          var wt = f(lt);
          D(
            (te, ne) => {
              j(Ne, `${s[e(Te).dark].title ?? ""} `), j(ie, e(d)), j(Re, s[e(Te).dark].note), ct = qt(lt, "", ct, te), j(wt, ne);
            },
            [
              () => ({ background: x(e(Ye)) }),
              () => x(e(Ye))
            ]
          ), y(Ee, ot);
        });
        var U = v(ge, 2), V = v(f(U), 4);
        let at;
        var re = f(V), X = f(re), Me = v(re, 2);
        Ze(Me, () => "Blur at the edge", () => e(i).blurEdge !== Kr.blurEdge, () => () => M("blurEdge"));
        var ze = v(U, 2), fe = v(f(ze), 4);
        St(fe, 21, () => l, Ea, (Ee, Te) => {
          var Xe = /* @__PURE__ */ Y(() => Zr(e(Te), 2));
          let Ye = () => e(Xe)[0], ut = () => e(Xe)[1];
          var ot = $b(), Mt = f(ot), Ne = f(Mt), Je = v(Mt);
          D(() => {
            j(Ne, Ye()), j(Je, ` — ${ut() ?? ""}`);
          }), y(Ee, ot);
        });
        var ve = v(ze, 2), _e = v(f(ve), 4), Ke = f(_e), pe = v(Ke, 2), Ae = v(pe, 2), le = f(Ae), ye = v(_e, 2);
        D(() => {
          j(ae, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(de, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), at = Ve(V, 1, "row toggle svelte-1hh0fwb", null, at, { moved: e(i).blurEdge !== Kr.blurEdge }), _h(X, e(i).blurEdge), j(le, e(u) ? "Copied" : "Copy"), rr(ye, e(_));
        }), J("click", $, P), J("change", X, (Ee) => p({ blurEdge: Ee.currentTarget.checked })), J("click", Ke, () => k(sr)), J("click", pe, () => k(Kr)), J("click", Ae, O);
      }
      y(L, q);
    };
    K(S, (L) => {
      e(c) && L(C);
    });
  }
  D(() => {
    A = Ve(N, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), he(B, "title", e(c) ? "Fold away" : "Open"), j(F, e(c) ? "–" : "+");
  }), Ku("innerWidth", (L) => b(g, L, !0)), J("click", B, () => b(c, !e(c))), y(n, N), Nt();
}
jt(["click", "input", "change"]);
function Tl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var aw = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), rw = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), sw = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), ow = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), lw = /* @__PURE__ */ E("<h2> </h2>"), iw = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), cw = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), uw = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), dw = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), fw = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), hw = /* @__PURE__ */ E("<!> <!> <!>", 1), vw = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), gw = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), pw = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), mw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), _w = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), bw = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), ww = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), yw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), xw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), kw = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), Sw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Mw = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), Ew = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Tw(n, t) {
  Lt(t, !0);
  const a = location.pathname === "/tune", r = new Yg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? lm : b1);
  let o = /* @__PURE__ */ Z("grid"), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Z(Ht([])), u = /* @__PURE__ */ Z(null), d = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(null), x = /* @__PURE__ */ Z(null), _ = /* @__PURE__ */ Z(null), p = /* @__PURE__ */ Z(null), k = /* @__PURE__ */ Z(!1), M = /* @__PURE__ */ Z(!1), P = /* @__PURE__ */ Z(!1), O = /* @__PURE__ */ Z(!1), N = /* @__PURE__ */ Z(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ Z(null), z = /* @__PURE__ */ Z(null), B = /* @__PURE__ */ Z(null), F = /* @__PURE__ */ Z(0);
  function S() {
    const R = new URLSearchParams(location.search).get("person");
    return !R || !/^[1-9][0-9]*$/.test(R) ? {} : (history.replaceState(null, "", location.pathname), { person: [R] });
  }
  let C = /* @__PURE__ */ Z(null), L = /* @__PURE__ */ Z(Ht(S())), q = /* @__PURE__ */ Z("newest");
  const W = /* @__PURE__ */ Y(() => e(q) === "newest" || e(q) === "oldest");
  let ue = /* @__PURE__ */ Z(Ht(
    up()
    // how much each style counts in Best photos, remembered too
  ));
  const ae = /* @__PURE__ */ Y(() => e(C)?.mix?.sorts.includes(e(q)) ? e(C).mix.groups : null);
  let $ = /* @__PURE__ */ Z(Ht(
    Kh()
    // "above" their days, "beside" them, or "off"
  )), de = /* @__PURE__ */ Z(Ht(wb())), ge = /* @__PURE__ */ Z(Ht(
    Kp()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ Z(null), V = /* @__PURE__ */ Z(null), re = /* @__PURE__ */ Z(null), X = /* @__PURE__ */ Z(null), Me = /* @__PURE__ */ Z(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ze = /* @__PURE__ */ Y(() => e(re) ? e(X) : e(V)), fe = /* @__PURE__ */ Y(() => e(re) ? e(Me) : e(N)), ve = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(re) && e(N).total === null ? e(z) : null);
  let _e = /* @__PURE__ */ Z(null), Ke = /* @__PURE__ */ Z(!1), pe = /* @__PURE__ */ Z(Ht([])), Ae = /* @__PURE__ */ Z(null), le = null;
  const ye = /* @__PURE__ */ Y(() => rc[e(l)]), Ze = /* @__PURE__ */ Y(() => e(ye).table !== !1), at = /* @__PURE__ */ Y(() => e(Ze) || e(ye).tree === !0), Ee = /* @__PURE__ */ Y(() => e(ye).sheet !== !1 && (e(d) !== null || !e(at))), Te = /* @__PURE__ */ Y(() => ({
    sort: e(q),
    ...e(ae) && { mix: ic(lc(e(ue), e(ae))) },
    ...Object.fromEntries(Object.entries(e(L)).filter(([, R]) => R.length > 0))
  })), Xe = /* @__PURE__ */ Y(() => ({ ...e(Te), ...El(e(de)) })), Ye = /* @__PURE__ */ Y(() => e(L).kind?.length ? { kind: e(L).kind } : {}), ut = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(re)?.day, ...e(Ye) })), ot = /* @__PURE__ */ Y(() => ({ ...e(ut), ...El(e(de)) })), Mt = /* @__PURE__ */ Y(() => e(de).on ? "deck" : "plain"), Ne = /* @__PURE__ */ Y(() => e(pe).map((R) => R.key)), Je = /* @__PURE__ */ Y(() => Q0(e(pe))), ie = /* @__PURE__ */ Y(() => Sd(e(de)));
  Pt(() => {
    e(ie), fn(() => {
      b(pe, [], !0), e(
        B
        // it would bring back stacks that are gone
      )?.undo && b(B, null);
    });
  }), Pt(() => {
    e(Xe), fn(() => {
      b(Ae, null);
    });
  });
  const we = (R) => e(o) === "grid" ? `grid:${JSON.stringify(R)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ Y(() => we(e(Te))), Ue = /* @__PURE__ */ Y(() => we(e(Xe))), lt = /* @__PURE__ */ Y(() => e(ye).rule === !1 || e(g).size === 0 ? [] : e(c).filter((R) => e(g).has(R.key)).map((R) => e(ye).toRule(R, e(i))).filter((R) => R && ld(e(m)?.rules ?? [], R) !== "exclude")), ct = /* @__PURE__ */ Y(() => (e(m)?.rules ?? []).filter((R) => R.decision === "exclude" && R.term?.column === "dir_under").map((R) => String(R.term.value).replace(/[\\/]+$/, "").toLowerCase())), wt = Fh();
  function te(R, ce = null) {
    const { text: Ce, again: _t, soon: Ct } = Mm(R, mn);
    if (mn && ce && _t && e(o) === "grid" && !e(re) && e(N).total === null) {
      const on = String(R).includes("/api/") ? "Your photos did not load" : Ce;
      b(
        z,
        {
          text: on,
          soon: Ct,
          retries: new Set(e(z)?.retries).add(ce)
        },
        !0
      );
      return;
    }
    const sn = new Set(e(A)?.retries);
    ce && _t && sn.add(ce), b(A, { text: Ce, retries: sn }, !0);
  }
  function ne() {
    const { retries: R } = e(A);
    b(A, null);
    for (const ce of R) ce();
  }
  function Oe() {
    for (const R of e(z).retries) R();
  }
  Pt(() => {
    if (!e(ve)?.soon) return;
    const R = setInterval(() => document.hidden || Oe(), 2e4);
    return () => clearInterval(R);
  });
  async function De(R, ce = null) {
    try {
      return e(A)?.retries.size || b(A, null), await R();
    } catch (Ce) {
      return te(Ce, ce), null;
    }
  }
  function ht(R, { undo: ce = null } = {}) {
    b(B, { text: R, undo: ce }, !0);
  }
  const pt = () => e(ze)?.refresh();
  async function je(R) {
    const ce = await R;
    return e(A)?.retries.has(pt) && b(A, null), ce;
  }
  function Ie({ error: R, ...ce }) {
    return R && te(R, pt), ce;
  }
  const dt = Vu(
    () => {
      b(M, !0), De(async () => {
        const R = e(d), ce = R?.at === "end" || R?.at === void 0 ? void 0 : 0, { stale: Ce, value: _t } = await wt(() => Zt.counts(R, ce));
        Ce || (b(m, _t, !0), b(x, R, !0));
      }).finally(() => {
        b(M, !1);
      });
    },
    220
  );
  async function vt() {
    b(_, "loading");
    const R = await De(() => Zt.files());
    b(_, R, !0), b(k, !1), b(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function yt(R = !1) {
    if (e(o) !== "triage" || !e(Ze)) {
      b(c, [], !0);
      return;
    }
    b(O, !0);
    const ce = e(ye).name === "source_folder" && e(i) ? { root: e(i) } : {};
    R && (ce.live = "1");
    const Ce = await De(() => Zt.screen(e(ye).name, ce));
    b(c, Ce?.rows ?? [], !0), b(O, !1);
  }
  let gt = !1;
  Pt(() => {
    e(l), e(o), fn(() => {
      b(u, null), b(d, null), b(i, null), Le(), e(o) === "triage" && (yt(), dt.now(), gt || (gt = !0, vt()));
    });
  }), Pt(() => {
    e(i), fn(() => {
      e(o) === "triage" && (Le(), yt());
    });
  });
  async function G() {
    await De(
      async () => {
        b(C, await Zt.facets(), !0);
      },
      G
    );
  }
  hn(G), Pt(() => {
    if (!e(C)) return;
    const R = e(C).stacking?.levels ?? [];
    fn(() => {
      const ce = yb(e(de), R);
      ce !== e(de) && b(de, Gc(ce), !0);
    });
  });
  function xe(R, ce) {
    b(L, { ...e(L), [R]: ce }, !0);
  }
  function Fe(R) {
    if (e(ye).sheet !== !1) {
      if (e(ye).drill && !e(i)) {
        b(u, R.key, !0), b(
          d,
          {
            ...e(ye).toRule(R, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(i, R.key, !0), dt();
        return;
      }
      b(u, R.key, !0), b(
        d,
        {
          ...e(ye).toRule(R, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), dt();
    }
  }
  function be(R, ce, Ce) {
    const _t = new Set(e(g)), Ct = !_t.has(R.key), sn = Ce && e(h) !== null ? e(c).findIndex((Jt) => Jt.key === e(h)) : -1, [on, en] = sn < 0 ? [ce, ce] : sn < ce ? [sn, ce] : [ce, sn];
    for (let Jt = on; Jt <= en; Jt++)
      Ct ? _t.add(e(c)[Jt].key) : _t.delete(e(c)[Jt].key);
    b(g, _t, !0), b(h, R.key, !0);
  }
  function Le() {
    b(g, /* @__PURE__ */ new Set(), !0), b(h, null);
  }
  function $e(R) {
    b(d, R, !0), b(
      u,
      null
      // it no longer corresponds to a row
    ), dt();
  }
  function oe(R = !1) {
    b(d, null), b(u, null), R && b(i, null), dt.now();
  }
  async function ke() {
    b(
      k,
      !0
      // the distinct-content number now says so on its face
    ), si(F), await yt(), dt.now();
  }
  async function Be() {
    if (!e(d)) return;
    b(P, !0);
    const R = e(d).at === "end" ? void 0 : 0, ce = await De(() => Zt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      },
      R
    ));
    b(P, !1), ce && (b(d, null), b(u, null), await ke());
  }
  async function Ge() {
    const R = e(lt);
    if (!R.length) {
      Le();
      return;
    }
    b(P, !0);
    for (const ce of R)
      if (!await De(() => Zt.addRule({
        column: ce.column,
        op: ce.op,
        value: ce.value,
        decision: "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      }))) break;
    b(P, !1), Le(), b(d, null), b(u, null), await ke();
  }
  async function et(R) {
    if (!R || ki(e(ct), R)) return;
    b(P, !0);
    const ce = await De(() => Zt.addRule({
      column: "dir_under",
      op: "=",
      value: R,
      decision: "exclude",
      note: `screen ${e(ye).id} ${e(ye).title}`
    }));
    b(P, !1), ce && await ke();
  }
  const tt = (R) => et(od(R.p ?? "")), st = (R) => et(R.key);
  async function kt(R) {
    b(P, !0), await De(() => Zt.deleteRule(R.id)), b(P, !1), await ke();
  }
  async function ft(R, ce) {
    b(P, !0), await De(() => Zt.moveRule(R.id, ce)), b(P, !1), await ke();
  }
  async function it() {
    await De(async () => {
      b(C, await Zt.facets(), !0);
    });
  }
  async function mt(R, ce) {
    const Ce = await De(() => Zt.override(R.s, ce));
    return Ce ? (b(k, !0), dt(), Ce.decision) : R.o ?? null;
  }
  let bt = /* @__PURE__ */ Z(null);
  const Et = 15e3;
  let Yt = !1;
  const It = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Qt = mn && ym() && (It || navigator.serviceWorker.controller) ? xm({
    onState: (R) => b(bt, R, !0),
    onSaid: At,
    views: $t
  }) : null;
  function $t() {
    const R = El(e(de)), ce = (Ce) => ({
      sort: Ce,
      ...e(C)?.mix?.sorts.includes(Ce) && { mix: ic(lc(e(ue), e(C).mix.groups)) }
    });
    return [
      () => jl("/api/facets"),
      ...[
        { ...ce("newest"), ...R },
        { ...ce("oldest"), ...R },
        { ...ce("best"), ...R },
        ...e(de).on ? [ce("newest")] : []
      ].map((Ce) => (_t) => jl("/api/photos", kn(Ce, _t)))
    ];
  }
  function At({ signedOut: R, released: ce, changed: Ce }) {
    R ? location.replace("/login") : ce && performance.now() < Et && !e(U) && !e(_e) && !e(Ke) && !e(re) && !window.scrollY ? location.reload() : Ce && (Yt = !0, nn());
  }
  async function nn() {
    !Yt || e(U) || (Yt = !1, e(re) && e(V)?.refresh(), e(ze)?.refresh(), b(C, await Zt.facets().catch(() => null) ?? e(C), !0));
  }
  Pt(() => {
    e(U) || fn(nn);
  });
  let Gn = !1;
  Pt(() => {
    Gn || !Qt || !e(C) || e(N).total === null || (Gn = !0, Qt.start(It).catch(() => {
    }));
  });
  async function Gt() {
    const R = !!Qt?.halt();
    await De(() => Zt.signOut(R)) === null && Qt?.resume();
  }
  const kn = (R, ce) => ({ limit: ce ? 1e3 : 200, ...R, ...ce || {} });
  async function Hn(R) {
    if (e(o) !== "grid") return Zt.page(e(d), R);
    const ce = e(Ue), Ce = await je(Zt.photos(kn(e(Xe), R)));
    return e(pe).length && ce === e(Ue) && b(pe, Z0(e(pe), Ce.photos.map(hs)), !0), Ce;
  }
  const Oa = (R) => R.m ?? [{ id: R.id, s: R.s, w: R.w, h: R.h }];
  function la(R, ce, Ce, _t = !1) {
    if (e(o) === "grid") {
      if (e(Ke) && !e(re)) {
        if (_t && e(Ae) !== null) {
          const Ct = e(V)?.itemsBetween(e(Ae), Ce) ?? [];
          b(pe, yl(e(pe), Ct.map(hs), !Xn(R)), !0);
        } else
          b(pe, kc(e(pe), hs(R)), !0);
        b(Ae, Ce, !0);
        return;
      }
      Ca(R, ce, Ce);
      return;
    }
    De(() => Zt.revealOrigin(R.id));
  }
  function Ca(R, ce, Ce) {
    b(
      U,
      {
        name: R.k ?? null,
        frames: Oa(R),
        cover: R.id,
        origin: ce && hb(ce),
        prints: ce ? vb(ce) : /* @__PURE__ */ new Map(),
        at: Ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Xn = (R) => e(pe).some((ce) => ce.key === Ko(R));
  function wa(R, ce) {
    le = {
      from: e(pe),
      adding: R === null || !Xn(R)
    }, ce !== null && b(Ae, ce, !0);
  }
  function as(R) {
    b(pe, yl(le.from, R.map(hs), le.adding), !0);
  }
  function Ds() {
    le = null;
  }
  function Or() {
    b(pe, [], !0), b(Ae, null);
  }
  function qn() {
    const R = e(pe);
    Or(), !(R.length < 2) && ht("Selection cleared", {
      undo: () => {
        b(Ke, !0), b(pe, R, !0);
      }
    });
  }
  function hr(R, ce) {
    b(Ke, !0), b(pe, kc(e(pe), hs(R)), !0), b(Ae, ce, !0);
  }
  async function vr(R, ce = !1) {
    const Ce = e(Ue), { from: _t, items: Ct } = await e(V)?.dayAround(R) ?? { from: R, items: [] };
    !Ct.length || Ce !== e(Ue) || (b(Ke, !0), b(pe, yl(e(pe), Ct.map(hs), ce || !Ct.every(Xn)), !0), b(Ae, _t, !0));
  }
  function Fn(R, ce) {
    e(Ke) ? vr(ce) : R && Jn({ day: R }, ce);
  }
  const gr = /* @__PURE__ */ Y(() => e(U) !== null && Tl(e(U).at, -1, e(fe).count, e(fe).exhausted) !== null), Cr = /* @__PURE__ */ Y(() => e(U) !== null && Tl(e(U).at, 1, e(fe).count, e(fe).exhausted) !== null), ya = 120;
  let He = !1, xa = 0;
  async function Fs(R, ce = !1) {
    const Ce = performance.now();
    if (!e(U) || He || ce && Ce - xa < ya) return;
    const _t = Tl(e(U).at, R, e(fe).count, e(fe).exhausted);
    if (_t !== null) {
      xa = Ce, He = !0;
      try {
        const Ct = await e(ze)?.walkTo(_t);
        if (!Ct || !e(U)) return;
        Ca(Ct.item, Ct.tile, _t), e(U).still = !0;
      } finally {
        He = !1;
      }
    }
  }
  Pt(() => {
    const R = e(U)?.at;
    if (R === void 0 || mn && !e(U).still) return;
    const ce = setTimeout(
      () => {
        for (const Ce of [R + 1, R - 1]) {
          const _t = Ce >= 0 && Ce < e(fe).count ? e(ze)?.tileAt(Ce)?.item : null;
          _t && !(mn && _t.m) && (new Image().src = jo(_t.s));
        }
      },
      200
    );
    return () => clearTimeout(ce);
  });
  async function Lr() {
    const R = e(U)?.at ?? null;
    b(U, null), await Rr(), R !== null && e(ze)?.focusTile(R);
  }
  function pr(R) {
    De(() => Zt.revealPhoto(R.id));
  }
  let Vn = /* @__PURE__ */ Z(!1);
  const Nr = (R) => rs(() => Zt.fixStack(R));
  async function rs(R) {
    if (e(Vn)) return !1;
    b(Vn, !0);
    try {
      return await De(async () => (await R(), !0)) ? (e(
        re
        // hidden, so it waits until it is shown
      ) && e(V)?.refresh(), await e(ze)?.refresh(), !0) : !1;
    } finally {
      b(Vn, !1);
    }
  }
  async function Ka(R, ce) {
    const { frames: Ce, cover: _t, taken: Ct } = e(U), sn = R === "cover" ? qm(Ce, ce) : R === "remove" ? Ym(ce) : Um(Ce, Ct);
    if (!await Nr(sn)) return;
    ht(R === "reset" && Ce.length === 1 ? "Put back in its stack" : Ir[R]);
    const on = R === "remove" ? Ce.filter((Jt) => Jt.id !== ce.id) : Ce, en = R === "cover" ? ce : on.find((Jt) => Jt.id === _t) ?? on[0];
    await ss(en) && (e(U).taken = R === "remove" ? [...Ct, ce.s] : R === "reset" ? [] : Ct);
  }
  async function ss(R) {
    if (!e(U)) return !1;
    const ce = R ? await e(ze)?.indexOf(R.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (ce < 0)
      return b(U, null), !1;
    const { item: Ce, tile: _t } = e(ze).tileAt(ce);
    return Ca(Ce, _t, ce), e(U).still = !0, !0;
  }
  const Ir = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Dr = "out", Ga = /* @__PURE__ */ Y(() => e(L).kind?.includes(Dr) ?? !1);
  async function Fr(R, ce) {
    if (!await rs(() => Zt.takeOut(R, ce))) return !1;
    ht(`${xt(R.length)} ${R.length === 1 ? "photo" : "photos"} ${ce ? "taken out" : "put back"}`, { undo: () => Fr(R, !ce) }), await G();
    const Ce = e(C)?.dimensions.find((_t) => _t.name === "kind")?.options ?? [];
    return e(Ga) && !Ce.some((_t) => _t.value === Dr) && xe("kind", []), !0;
  }
  async function js() {
    await Fr(e(pe).flatMap((R) => R.shas), !e(Ga)) && Or();
  }
  async function jr(R) {
    const { frames: ce, cover: Ce } = e(U);
    if (!await Fr([R.s], !e(Ga))) return;
    const _t = ce.filter((Ct) => Ct.id !== R.id);
    await ss(_t.find((Ct) => Ct.id === Ce) ?? _t[0]);
  }
  async function mr() {
    const [R] = e(pe)[0].ids, { photos: ce } = e(Je);
    if (!await Nr(Hm(e(pe)))) return;
    Or(), ht(`Stacked ${xt(ce)} photos`);
    const Ce = await e(V)?.indexOf(R) ?? -1;
    Ce >= 0 && e(V).flash(Ce);
  }
  function ka(R, ce, Ce, _t, Ct) {
    b(_e, { item: R, tile: ce, at: Ce, x: _t, y: Ct }, !0);
  }
  function Br() {
    const R = e(_e)?.at ?? null;
    b(_e, null), R !== null && e(ze)?.focusTile(R);
  }
  function Zn({ item: R, tile: ce, at: Ce }) {
    return [
      {
        label: R.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ca(R, ce, Ce)
      },
      ...e(re) ? [] : [
        {
          label: "Same day",
          run: () => Jn({ photo: R.id }, Ce)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => pr(R) }],
      ...e(re) ? [] : [
        {
          label: Xn(R) ? "Deselect" : "Select",
          run: () => hr(R, Ce)
        }
      ],
      ...e(Ke) && !e(re) && e(W) && e($) !== "off" ? [{ label: "Select whole day", run: () => vr(Ce, !0) }] : []
    ];
  }
  const _r = (R) => Zt.day({ photo: R, ...e(Ye) }).catch(() => null), Xa = (R) => location.pathname + (R ? `?day=${R}` : "");
  async function Va(R, ce) {
    const Ce = await De(() => Zt.day({ ...R, ...e(Ye) }), ce);
    return Ce && !Ce.day && ht("That photo has no date, so it is not in any day"), Ce?.day ? Ce : null;
  }
  let Ut = null;
  async function Jn(R, ce) {
    const Ce = await Va(R, () => Jn(R, ce));
    if (!Ce || e(re)) return;
    const _t = R.photo ?? null;
    b(U, null), Ut = ce, e(
      V
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _t, entered: !0 }, "", Xa(Ce.day)), b(re, { ...Ce, photo: _t }, !0);
  }
  async function Cn(R) {
    const ce = await Va({ day: R }, () => Cn(R));
    !ce || !e(re) || (history.replaceState({ ...history.state, photo: null }, "", Xa(ce.day)), b(re, { ...ce, photo: null }, !0));
  }
  function ia() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Xa(null)), Q();
  }
  async function Q() {
    b(U, null), b(_e, null), e(re) && (b(re, null), await Rr(), Ut !== null && e(V)?.flash(Ut), Ut = null);
  }
  async function Pe() {
    const R = new URLSearchParams(location.search).get("day"), ce = R ? await Va({ day: R }, Pe) : null;
    if (!ce) {
      Q();
      return;
    }
    b(U, null), b(_e, null), b(re, { ...ce, photo: history.state?.photo ?? null }, !0);
  }
  hn(Pe), Pt(() => {
    const R = e(re)?.photo, ce = e(X);
    !R || !ce || fn(async () => {
      const Ce = await ce.indexOf(R);
      Ce < 0 || e(re)?.photo !== R || (await ce.walkTo(Ce), ce.flash(Ce));
    });
  });
  const qe = (R) => je(Zt.photos({ limit: 500, ...e(ot), ...R || {} }));
  async function Tt() {
    const { photos: R } = e(Je);
    try {
      await navigator.clipboard.writeText(e_(
        {
          stacking: e(de),
          sort: e(q),
          filters: e(L)
        },
        e(pe)
      )), ht(`Copied the ${R === 1 ? "id" : "ids"} of ${xt(R)} ${R === 1 ? "photo" : "photos"}`);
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
  function Ot(R) {
    R.key !== "Escape" || e(o) !== "grid" || e(U) || e(_e) || document.querySelector(".popover") || (e(re) ? ia() : e(pe).length ? qn() : b(Ke, !1));
  }
  Pt(() => {
    document.title = e(re) ? `${lr(e(re).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Bt = Ew();
  zt("popstate", ln, Pe), zt("keydown", ln, Ot, !0);
  var an = Qe(Bt);
  {
    var jn = (R) => {
      var ce = sw(), Ce = f(ce);
      {
        var _t = (on) => {
          var en = aw();
          y(on, en);
        }, Ct = (on) => {
          var en = rw(), Jt = Qe(en), tn = f(Jt), La = v(Jt, 2);
          D(() => j(tn, e(ve).text)), J("click", La, Oe), y(on, en);
        };
        K(Ce, (on) => {
          e(ve).soon ? on(_t) : on(Ct, -1);
        });
      }
      var sn = v(Ce, 2);
      J("click", sn, Gt), y(R, ce);
    }, Za = (R) => {
      var ce = ta(), Ce = Qe(ce);
      {
        let _t = /* @__PURE__ */ Y(() => e(W) ? e($) : null), Ct = /* @__PURE__ */ Y(() => !mn && e(de).on && e(pe).length > 1 ? mr : null), sn = /* @__PURE__ */ Y(() => Gi ? js : null), on = /* @__PURE__ */ Y(() => mn ? Gt : null);
        oh(Ce, () => e(s), (en, Jt) => {
          Jt(en, {
            get facets() {
              return e(C);
            },
            get filters() {
              return e(L);
            },
            get sort() {
              return e(q);
            },
            get dates() {
              return e(_t);
            },
            get stacking() {
              return e(de);
            },
            get total() {
              return e(fe).total;
            },
            get tiles() {
              return e(fe).tiles;
            },
            get stacked() {
              return e(fe).stacked;
            },
            get loading() {
              return e(fe).loading;
            },
            get day() {
              return e(re);
            },
            onday: Cn,
            onleaveday: ia,
            get selecting() {
              return e(Ke);
            },
            get selectedTally() {
              return e(Je);
            },
            onfilter: xe,
            onsort: (tn) => b(q, tn, !0),
            get mixes() {
              return e(ae);
            },
            get mix() {
              return e(ue);
            },
            onmix: (tn) => b(ue, dp(tn), !0),
            ondates: (tn) => b($, Gh(tn), !0),
            onstack: (tn) => b(de, Gc(tn), !0),
            get size() {
              return e(ge);
            },
            onzoom: (tn) => b(ge, Gp(tn), !0),
            onclear: () => b(L, {}, !0),
            onselecting: (tn) => {
              b(Ke, tn, !0), tn || qn();
            },
            oncopy: Tt,
            get onstackthese() {
              return e(Ct);
            },
            get ontakeout() {
              return e(sn);
            },
            get seeingOut() {
              return e(Ga);
            },
            get fixing() {
              return e(Vn);
            },
            ondeselect: qn,
            ontriage: () => b(o, "triage"),
            get onsignout() {
              return e(on);
            },
            get keeping() {
              return e(bt);
            },
            onkeep: (tn) => Qt.keep(tn),
            onlookkeep: () => Qt.look()
          });
        });
      }
      y(R, ce);
    };
    K(an, (R) => {
      e(ve) ? R(jn) : e(o) === "grid" && R(Za, 1);
    });
  }
  var br = v(an, 2);
  {
    var Qn = (R) => {
      nw(R, {});
    };
    K(br, (R) => {
      a && R(Qn);
    });
  }
  var rn = v(br, 2);
  let dn;
  var Sn = f(rn);
  {
    var Ja = (R) => {
      var ce = vw(), Ce = f(ce), _t = v(Ce, 4);
      St(_t, 21, () => rc, Ea, (vn, An, Ia) => {
        var cn = ow();
        let $n;
        var Sa = f(cn), Qa = f(Sa), Rn = v(Sa, 1, !0);
        D(() => {
          $n = Ve(cn, 1, "nav svelte-1n46o8q", null, $n, { on: Ia === e(l) }), he(cn, "aria-current", Ia === e(l) ? "page" : void 0), j(Qa, e(An).id), j(Rn, e(An).title);
        }), J("click", cn, () => b(l, Ia, !0)), y(vn, cn);
      });
      var Ct = v(_t, 2);
      {
        var sn = (vn) => {
          var An = lw(), Ia = f(An);
          D(() => j(Ia, e(ye).picker)), y(vn, An);
        };
        K(Ct, (vn) => {
          e(ye).picker && vn(sn);
        });
      }
      var on = v(Ct, 2);
      {
        var en = (vn) => {
          var An = hw(), Ia = Qe(An);
          {
            var cn = (Rn) => {
              var Yn = dw(), Un = f(Yn);
              {
                var Ma = (Fa) => {
                  var ja = iw(), Wn = Qe(ja), Ba = /* @__PURE__ */ Y(() => oe.bind(null, !0)), Bs = v(Wn, 2), Hs = f(Bs);
                  D(() => j(Hs, `in ${e(i) ?? ""}`)), J("click", Wn, function(...qs) {
                    e(Ba)?.apply(this, qs);
                  }), y(Fa, ja);
                }, Da = (Fa) => {
                  var ja = uw(), Wn = Qe(ja), Ba = f(Wn), Bs = v(Wn, 2);
                  {
                    var Hs = (qs) => {
                      var Pd = cw();
                      y(qs, Pd);
                    };
                    K(Bs, (qs) => {
                      e(c)[0]?.scope === "whole inventory" && qs(Hs);
                    });
                  }
                  D(() => j(Ba, e(ye).relive)), J("click", Wn, () => yt(!0)), y(Fa, ja);
                };
                K(Un, (Fa) => {
                  e(ye).drill && e(i) ? Fa(Ma) : Fa(Da, -1);
                });
              }
              y(Rn, Yn);
            };
            K(Ia, (Rn) => {
              (e(ye).drill && e(i) || e(ye).relive) && Rn(cn);
            });
          }
          var $n = v(Ia, 2);
          {
            var Sa = (Rn) => {
              var Yn = fw();
              y(Rn, Yn);
            };
            K($n, (Rn) => {
              e(O) && Rn(Sa);
            });
          }
          var Qa = v($n, 2);
          {
            let Rn = /* @__PURE__ */ Y(() => e(m)?.rules ?? []);
            zb(Qa, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ye);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(g);
              },
              get rules() {
                return e(Rn);
              },
              get picked() {
                return e(u);
              },
              onpick: Fe,
              oncheck: be
            });
          }
          y(vn, An);
        };
        K(on, (vn) => {
          e(Ze) && vn(en);
        });
      }
      var Jt = v(on, 2);
      {
        var tn = (vn) => {
          Gb(vn, {
            get root() {
              return zs;
            },
            get version() {
              return e(F);
            },
            get excludedDirs() {
              return e(ct);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(P);
            },
            onload: (An) => De(() => Zt.tree(An)),
            onpick: Fe,
            onexclude: st
          });
        };
        K(Jt, (vn) => {
          e(ye).tree && vn(tn);
        });
      }
      var La = v(Jt, 2);
      {
        let vn = /* @__PURE__ */ Y(() => e(m)?.rules ?? []), An = /* @__PURE__ */ Y(() => e(m)?.unmatched ?? null);
        V0(La, {
          get rules() {
            return e(vn);
          },
          get unmatched() {
            return e(An);
          },
          get busy() {
            return e(P);
          },
          ondelete: kt,
          onmove: ft
        });
      }
      var Na = v(La, 2);
      B0(Na, { oncomplete: it }), J("click", Ce, () => b(o, "grid")), y(R, ce);
    };
    K(Sn, (R) => {
      e(o) === "triage" && R(Ja);
    });
  }
  var os = v(Sn, 2), ls = f(os);
  {
    var is = (R) => {
      var ce = ww(), Ce = Qe(ce), _t = f(Ce), Ct = v(Ce, 2), sn = f(Ct), on = v(Ct, 2);
      Xg(on, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(_);
        },
        get filesAt() {
          return e(p);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(M);
        },
        onfiles: vt
      });
      var en = v(on, 2);
      {
        var Jt = (cn) => {
          R0(cn, {});
        };
        K(en, (cn) => {
          e(ye).name === "dimensions" && cn(Jt);
        });
      }
      var tn = v(en, 2);
      {
        var La = (cn) => {
          var $n = gw(), Sa = f($n), Qa = f(Sa), Rn = v(Sa, 2), Yn = f(Rn);
          {
            var Un = (Wn) => {
              var Ba = un("Already excluded.");
              y(Wn, Ba);
            }, Ma = (Wn) => {
              var Ba = un();
              D(
                (Bs, Hs) => j(Ba, `Saves ${Bs ?? ""} exclude ${e(lt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Hs ?? ""}`),
                [
                  () => xt(e(lt).length),
                  () => e(lt).length < e(g).size ? ` ${xt(e(g).size - e(lt).length)} already excluded.` : ""
                ]
              ), y(Wn, Ba);
            };
            K(Yn, (Wn) => {
              e(lt).length ? Wn(Ma, -1) : Wn(Un);
            });
          }
          var Da = v(Rn, 2), Fa = f(Da), ja = v(Da, 2);
          D(
            (Wn, Ba) => {
              j(Qa, `${Wn ?? ""} ticked`), Da.disabled = e(P) || !e(lt).length, j(Fa, Ba), ja.disabled = e(P);
            },
            [
              () => xt(e(g).size),
              () => e(P) ? "Saving…" : `Exclude ${xt(e(lt).length)}`
            ]
          ), J("click", Da, Ge), J("click", ja, Le), y(cn, $n);
        };
        K(tn, (cn) => {
          e(g).size && cn(La);
        });
      }
      var Na = v(tn, 2);
      {
        let cn = /* @__PURE__ */ Y(() => e(x) === e(d) ? e(m) : null);
        U0(Na, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ye);
          },
          get saving() {
            return e(P);
          },
          get counts() {
            return e(cn);
          },
          get busy() {
            return e(M);
          },
          onedit: $e,
          onconfirm: Be,
          onclear: oe
        });
      }
      var vn = v(Na, 2);
      {
        var An = (cn) => {
          var $n = pw(), Sa = f($n), Qa = f(Sa);
          {
            var Rn = (Un) => {
              var Ma = un("No kept files match.");
              y(Un, Ma);
            }, Yn = (Un) => {
              var Ma = un();
              D((Da) => j(Ma, `${Da ?? ""} files${e(N).loading ? " · loading…" : ""}`), [() => xt(e(N).total ?? e(N).count)]), y(Un, Ma);
            };
            K(Qa, (Un) => {
              e(N).exhausted && !e(N).count ? Un(Rn) : Un(Yn, -1);
            });
          }
          y(cn, $n);
        }, Ia = (cn) => {
          var $n = bw(), Sa = f($n);
          {
            var Qa = (Yn) => {
              var Un = mw();
              y(Yn, Un);
            }, Rn = (Yn) => {
              var Un = _w(), Ma = Qe(Un), Da = f(Ma), Fa = v(Ma, 2), ja = f(Fa);
              D(() => {
                j(Da, `${e(ye).prompt ?? ""} on the left`), j(ja, `Its files appear here${e(ye).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Yn, Un);
            };
            K(Sa, (Yn) => {
              e(ye).sheet === !1 ? Yn(Qa) : Yn(Rn, -1);
            });
          }
          y(cn, $n);
        };
        K(vn, (cn) => {
          e(Ee) ? cn(An) : cn(Ia, -1);
        });
      }
      D(() => {
        j(_t, e(ye).title), j(sn, e(ye).blurb);
      }), y(R, ce);
    };
    K(ls, (R) => {
      e(o) === "triage" && R(is);
    });
  }
  var ca = v(ls, 2);
  {
    var w = (R) => {
      var ce = ta(), Ce = Qe(ce);
      oo(Ce, () => e(o), (_t) => {
        {
          let Ct = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ie) : ""), sn = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), on = /* @__PURE__ */ Y(() => e(o) === "triage"), en = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Ke)), Jt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(Mt) : "plain"), tn = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ge) : void 0), La = /* @__PURE__ */ Y(() => !e(re)), Na = /* @__PURE__ */ Y(() => e(o) === "grid" && e(W) ? e(q) : null), vn = /* @__PURE__ */ Y(() => e(o) === "grid" ? ka : null);
          In(
            Wc(_t, {
              get key() {
                return e(Re);
              },
              get grouped() {
                return e(Ct);
              },
              fetchPage: Hn,
              get total() {
                return e(sn);
              },
              get triage() {
                return e(on);
              },
              get excludedDirs() {
                return e(ct);
              },
              get selecting() {
                return e(en);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(Jt);
              },
              get tall() {
                return e(tn);
              },
              get active() {
                return e(La);
              },
              get dated() {
                return e(Na);
              },
              get dates() {
                return e($);
              },
              onDay: Fn,
              get onMenu() {
                return e(vn);
              },
              onActivate: la,
              onOverride: mt,
              onExcludeFolder: tt,
              onSweepStart: wa,
              onSweepMove: as,
              onSweepEnd: Ds,
              onState: (An) => b(N, { ...e(N), ...Ie(An) }, !0)
            }),
            (An) => b(V, An, !0),
            () => e(V)
          );
        }
      }), y(R, ce);
    };
    K(ca, (R) => {
      (e(Ee) || e(o) === "grid") && R(w);
    });
  }
  var T = v(ca, 2);
  {
    var I = (R) => {
      var ce = Mw(), Ce = f(ce);
      {
        var _t = (en) => {
          var Jt = yw(), tn = v(Qe(Jt), 2);
          J("click", tn, ia), y(en, Jt);
        }, Ct = (en) => {
          var Jt = xw(), tn = v(Qe(Jt), 2);
          J("click", tn, () => b(L, {}, !0)), y(en, Jt);
        }, sn = /* @__PURE__ */ Y(() => Object.values(e(L)).some((en) => en.length)), on = (en) => {
          var Jt = Sw(), tn = v(Qe(Jt), 2);
          {
            var La = (Na) => {
              var vn = kw();
              J("click", vn, () => location.assign("/add")), y(Na, vn);
            };
            K(tn, (Na) => {
              mn || Na(La);
            });
          }
          y(en, Jt);
        };
        K(Ce, (en) => {
          e(re) ? en(_t) : e(sn) ? en(Ct, 1) : en(on, -1);
        });
      }
      y(R, ce);
    };
    K(T, (R) => {
      e(o) === "grid" && e(fe).total === 0 && !e(fe).loading && R(I);
    });
  }
  var H = v(T, 2);
  {
    var ee = (R) => {
      {
        let ce = /* @__PURE__ */ Y(() => JSON.stringify(e(ut)));
        In(
          Wc(R, {
            get key() {
              return e(ce);
            },
            get grouped() {
              return e(ie);
            },
            fetchPage: qe,
            get look() {
              return e(Mt);
            },
            get tall() {
              return e(ge);
            },
            onMenu: ka,
            onActivate: la,
            onState: (Ce) => b(Me, { ...e(Me), ...Ie(Ce) }, !0)
          }),
          (Ce) => b(X, Ce, !0),
          () => e(X)
        );
      }
    };
    K(H, (R) => {
      e(re) && R(ee);
    });
  }
  var me = v(rn, 2);
  {
    var Se = (R) => {
      {
        let ce = /* @__PURE__ */ Y(() => mn ? null : e(U).name), Ce = /* @__PURE__ */ Y(() => e(re) ? null : (sn) => Jn({ photo: sn }, e(U).at)), _t = /* @__PURE__ */ Y(() => mn ? null : pr), Ct = /* @__PURE__ */ Y(() => Gi ? jr : null);
        S0(R, {
          get frames() {
            return e(U).frames;
          },
          get cover() {
            return e(U).cover;
          },
          get origin() {
            return e(U).origin;
          },
          get prints() {
            return e(U).prints;
          },
          get name() {
            return e(ce);
          },
          get still() {
            return e(U).still;
          },
          get fixing() {
            return e(Vn);
          },
          onfix: Ka,
          caption: _r,
          get onsameday() {
            return e(Ce);
          },
          get back() {
            return e(gr);
          },
          get forward() {
            return e(Cr);
          },
          onstep: Fs,
          get onreveal() {
            return e(_t);
          },
          get ontakeout() {
            return e(Ct);
          },
          get seeingOut() {
            return e(Ga);
          },
          onclose: Lr
        });
      }
    };
    K(me, (R) => {
      e(U) && R(Se);
    });
  }
  var We = v(me, 2);
  {
    var rt = (R) => {
      {
        let ce = /* @__PURE__ */ Y(() => Zn(e(_e)));
        bi(R, {
          get x() {
            return e(_e).x;
          },
          get y() {
            return e(_e).y;
          },
          get items() {
            return e(ce);
          },
          onclose: Br
        });
      }
    };
    K(We, (R) => {
      e(_e) && R(rt);
    });
  }
  var nt = v(We, 2);
  let Rt;
  var Xt = f(nt);
  {
    var aa = (R) => {
      {
        let ce = /* @__PURE__ */ Y(() => e(A)?.text), Ce = /* @__PURE__ */ Y(() => e(A)?.retries.size ? { label: "Try again", run: ne } : null);
        Xc(R, {
          error: !0,
          get text() {
            return e(ce);
          },
          get action() {
            return e(Ce);
          },
          onclose: () => b(A, null)
        });
      }
    };
    K(Xt, (R) => {
      e(A) && R(aa);
    });
  }
  var ua = v(Xt, 2);
  {
    var Vt = (R) => {
      var ce = ta(), Ce = Qe(ce);
      oo(Ce, () => e(B), (_t) => {
        {
          let Ct = /* @__PURE__ */ Y(() => e(B)?.text), sn = /* @__PURE__ */ Y(() => e(B)?.undo ? { label: "Undo", run: e(B).undo } : null);
          Xc(_t, {
            get text() {
              return e(Ct);
            },
            get action() {
              return e(sn);
            },
            onclose: () => b(B, null)
          });
        }
      }), y(R, ce);
    };
    K(ua, (R) => {
      e(B) && R(Vt);
    });
  }
  D(() => {
    dn = Ve(rn, 1, "shell", null, dn, { bare: e(o) === "grid" }), Rt = Ve(nt, 1, "status", null, Rt, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(Ke) && !e(re))
    });
  }), y(n, Bt), Nt();
}
jt(["click"]);
const So = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Vc(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Aw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Zc({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Rw(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Pw = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Jc = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var zw = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), Ow = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), Cw = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), Lw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Nw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Iw = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Dw = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), Fw = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), jw = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), Bw = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Hw = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), qw = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), Yw = /* @__PURE__ */ E("<button><!> <!></button>"), Uw = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), Ww = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), Kw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), Gw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Xw = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), Vw = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), Zw = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function Jw(n, t) {
  Lt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Z((() => {
    const ie = new URLSearchParams(location.search).get("list");
    return So.find((we) => we.list === ie) ?? So[0];
  })()), o = /* @__PURE__ */ Z([]), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(""), d = null, g = /* @__PURE__ */ Z(null), h = 0, m = /* @__PURE__ */ Z(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, _ = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(!1), k = /* @__PURE__ */ Z([]), M = /* @__PURE__ */ Z(""), P = /* @__PURE__ */ Z(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ Y(() => e(p) || e(s).list === "rules");
  async function N(ie = !1) {
    if (ie && (e(c) || !e(l))) return;
    const we = ie ? h : ++h;
    b(c, !0), b(u, "");
    try {
      const Re = await Zt.out({ list: e(s).list, ...ie ? e(l) : {} });
      if (we !== h) return;
      b(o, ie ? [...e(o), ...Re.photos] : Re.photos), b(l, Re.next), Re.counts && b(i, Re.counts);
    } catch (Re) {
      we === h && b(u, Re.message, !0);
    } finally {
      we === h && b(c, !1);
    }
  }
  function A(ie) {
    history.replaceState(null, "", ie === So[0] ? "/out" : `/out?list=${ie.list}`), b(s, ie), b(o, []), b(l, null), d = null, b(k, []), L(), scrollTo(0, 0), N();
  }
  async function z(ie, we) {
    L();
    const Re = ie.shiftKey ? d : null;
    if (e(O)) {
      b(k, Aw(e(k), Vc(e(o), we, Re))), d = we;
      return;
    }
    const Ue = Re === null ? !e(o)[we].hidden : e(o)[Re].hidden, lt = Vc(e(o), we, Re);
    d = we;
    try {
      const ct = await Zt.hide(lt, Ue);
      b(o, Rw(e(o), ct.photos, ct.hidden)), b(i, { ...e(i), marked: ct.marked }), b(u, "");
    } catch (ct) {
      b(u, ct.message, !0);
    }
  }
  async function B(ie) {
    try {
      await navigator.clipboard.writeText(ie.join(`
`)), b(M, ie.length === 1 ? "ID copied" : `${xt(ie.length)} IDs copied`, !0), setTimeout(() => b(M, ""), 2e3);
    } catch (we) {
      b(u, we.message, !0);
    }
  }
  function F(ie) {
    b(p, ie, !0), b(k, []), d = null;
  }
  function S() {
    b(_, !1), L();
  }
  function C(ie, we) {
    if (ie.pointerType !== "mouse" || we.hidden && !e(_) || !we.th) return;
    const Re = ie.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Ue = Re.right + 540 < document.documentElement.clientWidth;
        b(m, {
          src: Zc(we, { large: !0, show: e(_) }),
          x: Ue ? Re.right + 10 : Math.max(10, Re.left - 530),
          y: Math.max(10, Math.min(Re.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function L() {
    clearTimeout(x), b(m, null);
  }
  hn(() => (document.title = "Triaged out", N(), L)), Pt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const ie = new IntersectionObserver(([we]) => we.isIntersecting && N(!0), { rootMargin: "1200px" });
    return ie.observe(e(g)), () => ie.disconnect();
  });
  var q = Zw();
  zt("scroll", ln, L), zt("blur", ln, S), zt("visibilitychange", Su, () => document.hidden && S());
  var W = Qe(q);
  rl(W, { title: "Triaged out" });
  var ue = v(W, 2), ae = f(ue), $ = f(ae);
  St($, 17, () => So, (ie) => ie.list, (ie, we) => {
    var Re = Ow(), Ue = f(Re), lt = v(Ue);
    {
      var ct = (wt) => {
        var te = zw(), ne = f(te);
        D((Oe) => j(ne, Oe), [() => xt(e(i)[e(we).list])]), y(wt, te);
      };
      K(lt, (wt) => {
        e(i) && wt(ct);
      });
    }
    D(() => {
      he(Re, "aria-pressed", e(we) === e(s)), j(Ue, e(we).title);
    }), J("click", Re, () => A(e(we))), y(ie, Re);
  });
  var de = v($, 2), ge = f(de);
  {
    var U = (ie) => {
      var we = Cw();
      D(() => he(we, "aria-pressed", e(p))), J("click", we, () => F(!e(p))), y(ie, we);
    };
    K(ge, (ie) => {
      e(s).list !== "rules" && ie(U);
    });
  }
  var V = v(ge, 2), re = f(V), X = v(ae, 2), Me = f(X), ze = v(Me);
  {
    var fe = (ie) => {
      var we = un();
      D((Re) => j(we, `Another ${Re ?? ""} have no preview to show.`), [() => xt(e(i).no_preview)]), y(ie, we);
    };
    K(ze, (ie) => {
      e(s).list === "rules" && e(i)?.no_preview && ie(fe);
    });
  }
  var ve = v(X, 2);
  {
    var _e = (ie) => {
      var we = Lw();
      y(ie, we);
    }, Ke = (ie) => {
      var we = Nw();
      y(ie, we);
    };
    K(ve, (ie) => {
      e(O) ? ie(_e) : e(s).list === "picked" && ie(Ke, 1);
    });
  }
  var pe = v(ve, 2);
  {
    var Ae = (ie) => {
      var we = Iw();
      y(ie, we);
    };
    K(pe, (ie) => {
      e(_) && ie(Ae);
    });
  }
  var le = v(pe, 2);
  {
    var ye = (ie) => {
      var we = Dw(), Re = f(we);
      D(() => j(Re, `That did not work: ${e(u) ?? ""}`)), y(ie, we);
    };
    K(le, (ie) => {
      e(u) && ie(ye);
    });
  }
  var Ze = v(le, 2);
  St(Ze, 23, () => e(o), (ie) => ie.s, (ie, we, Re) => {
    var Ue = Yw();
    let lt, ct;
    var wt = f(Ue);
    {
      var te = (je) => {
        var Ie = Fw(), dt = v(f(Ie), 2);
        {
          var vt = (yt) => {
            var gt = un("Hidden from Claude");
            y(yt, gt);
          };
          K(dt, (yt) => {
            e(s).list !== "rules" && yt(vt);
          });
        }
        y(je, Ie);
      }, ne = (je) => {
        var Ie = Bw(), dt = Qe(Ie), vt = v(dt, 2);
        {
          var yt = (gt) => {
            var G = jw();
            y(gt, G);
          };
          K(vt, (gt) => {
            e(we).hidden && e(s).list !== "rules" && gt(yt);
          });
        }
        D((gt) => he(dt, "src", gt), [() => Zc(e(we), { show: e(_) })]), y(je, Ie);
      }, Oe = (je) => {
        var Ie = Hw(), dt = f(Ie);
        D(() => j(dt, e(we).name ?? "No preview")), y(je, Ie);
      };
      K(wt, (je) => {
        e(we).hidden && !e(_) ? je(te) : e(we).th ? je(ne, 1) : je(Oe, -1);
      });
    }
    var De = v(wt, 2);
    {
      var ht = (je) => {
        var Ie = qw(), dt = f(Ie);
        D((vt) => j(dt, vt), [() => Jc(e(we))]), y(je, Ie);
      }, pt = /* @__PURE__ */ Y(() => Jc(e(we)));
      K(De, (je) => {
        e(pt) && je(ht);
      });
    }
    D(
      (je, Ie, dt) => {
        lt = Ve(Ue, 1, "photo svelte-g686va", null, lt, je), he(Ue, "aria-pressed", Ie), he(Ue, "aria-label", `${e(we).name ?? "Unnamed" ?? ""}${e(we).hidden ? ", hidden from Claude" : ""}`), he(Ue, "title", e(we).name), ct = qt(Ue, "", ct, dt);
      },
      [
        () => ({
          hidden: e(we).hidden,
          selected: e(k).includes(e(we).s)
        }),
        () => e(O) ? e(k).includes(e(we).s) : e(we).hidden,
        () => ({
          "--shape": Pw(e(we)),
          "background-image": e(we).hidden && !e(_) && e(we).th ? `url(${wi(e(we).th)})` : null
        })
      ]
    ), J("click", Ue, (je) => z(je, e(Re))), zt("pointerenter", Ue, (je) => C(je, e(we))), zt("pointerleave", Ue, L), J("contextmenu", Ue, (je) => {
      je.preventDefault(), L(), b(P, { x: je.clientX, y: je.clientY, s: e(we).s });
    }), y(ie, Ue);
  });
  var at = v(Ze, 2);
  {
    var Ee = (ie) => {
      var we = Uw();
      y(ie, we);
    }, Te = (ie) => {
      var we = Ww(), Re = f(we);
      D(() => j(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(ie, we);
    };
    K(at, (ie) => {
      e(c) ? ie(Ee) : !e(o).length && !e(u) && ie(Te, 1);
    });
  }
  var Xe = v(at, 2);
  In(Xe, (ie) => b(g, ie), () => e(g));
  var Ye = v(ue, 2);
  {
    var ut = (ie) => {
      var we = ta(), Re = Qe(we);
      oo(Re, () => e(P), (Ue) => {
        {
          let lt = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ct) => () => B([ct]))(e(P).s)
            }
          ]);
          bi(Ue, {
            get x() {
              return e(P).x;
            },
            get y() {
              return e(P).y;
            },
            get items() {
              return e(lt);
            },
            onclose: () => b(P, null)
          });
        }
      }), y(ie, we);
    };
    K(Ye, (ie) => {
      e(P) && ie(ut);
    });
  }
  var ot = v(Ye, 2);
  {
    var Mt = (ie) => {
      var we = Xw(), Re = f(we);
      {
        var Ue = (ct) => {
          var wt = Kw(), te = f(wt);
          D(() => j(te, e(M))), y(ct, wt);
        }, lt = (ct) => {
          var wt = Gw(), te = Qe(wt), ne = f(te), Oe = v(te, 2), De = f(Oe), ht = v(Oe, 2);
          D(
            (pt) => {
              j(ne, `${pt ?? ""} selected`), j(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => xt(e(k).length)]
          ), J("click", Oe, () => B(e(k))), J("click", ht, () => b(k, [])), y(ct, wt);
        };
        K(Re, (ct) => {
          e(M) ? ct(Ue) : ct(lt, -1);
        });
      }
      y(ie, we);
    };
    K(ot, (ie) => {
      (e(k).length || e(M)) && ie(Mt);
    });
  }
  var Ne = v(ot, 2);
  {
    var Je = (ie) => {
      var we = Vw();
      let Re;
      D(() => {
        he(we, "src", e(m).src), Re = qt(we, "", Re, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), y(ie, we);
    };
    K(Ne, (ie) => {
      e(m) && ie(Je);
    });
  }
  D(() => {
    he(V, "aria-pressed", e(_)), j(re, e(_) ? "Blur hidden photos" : "Show hidden photos"), j(Me, `${e(s).about ?? ""} `);
  }), J("click", V, () => e(_) ? S() : b(_, !0)), y(n, q), Nt();
}
jt(["click", "contextmenu"]);
var Qw = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), $w = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), ey = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Ad(n, t) {
  Lt(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ Z(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, _) {
    if (x.pointerType !== "mouse") return;
    const p = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = p.right + 340 < document.documentElement.clientWidth;
        b(
          l,
          {
            s: _.s,
            x: k ? p.right + 10 : p.left - 330,
            y: Math.max(10, Math.min(p.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), b(l, null);
  }
  Pt(() => () => clearTimeout(i));
  var d = ey();
  zt("scroll", ln, u);
  var g = Qe(d);
  St(g, 23, () => t.faces, (x) => x.id, (x, _, p) => {
    var k = Qw();
    let M;
    var P = f(k);
    D(
      (O, N, A) => {
        he(k, "aria-pressed", O), he(k, "aria-label", `Face ${e(p) + 1}${N ?? ""}`), M = Ve(k, 1, "svelte-1v0n1ex", null, M, A), he(P, "src", `/f/${e(_).id ?? ""}`);
      },
      [
        () => a().has(e(_).id),
        () => a().has(e(_).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(_).id) })
      ]
    ), J("click", k, () => r()(e(_))), zt("pointerenter", k, (O) => c(O, e(_))), zt("pointerleave", k, u), y(x, k);
  });
  var h = v(g, 2);
  {
    var m = (x) => {
      var _ = $w();
      let p;
      D(
        (k) => {
          he(_, "src", k), p = qt(_, "", p, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => _s(e(l).s)]
      ), y(x, _);
    };
    K(h, (x) => {
      e(l) && x(m);
    });
  }
  y(n, d), Nt();
}
jt(["click"]);
const Qc = 40;
function ty(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Sr = (n) => n.trim().split(/\s+/).join(" ");
function ny(n, t, a, r) {
  return r.size ? { action: "name", name: Sr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Sr(n), grp: t.grp };
}
const ay = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function ry(n) {
  return ay.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Rd(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var sy = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), oy = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), ly = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function $c(n, t) {
  Lt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Z(Ht(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      b(s, null), b(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      b(s, (await Zt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Sr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(ny(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = ly(), u = f(c);
  St(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var B = sy();
    D(() => he(B, "src", `/f/${z ?? ""}`)), y(A, B);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), m = v(d, 2), x = f(m), _ = f(x), p = v(x, 2), k = f(p), M = v(p, 2), P = f(M), O = v(m, 2);
  {
    var N = (A) => {
      var z = oy(), B = f(z), F = f(B), S = v(B, 2);
      Ad(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (C) => b(o, Rd(e(o), C.id), !0)
      }), D((C) => j(F, C), [
        () => e(o).size ? `${xt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, z);
    };
    K(O, (A) => {
      e(s) && A(N);
    });
  }
  D(
    (A, z) => {
      he(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), he(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = A, j(_, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), he(p, "aria-expanded", e(s) !== null), j(k, e(s) ? "Hide them" : "See them all"), M.disabled = a(), j(P, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Sr(e(r)),
      () => xt(t.group.photos)
    ]
  ), zt("submit", d, i), lo(g, () => e(r), (A) => b(r, A)), J("click", p, l), J("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Nt();
}
jt(["click"]);
var iy = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), cy = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), uy = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), dy = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), fy = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), hy = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), vy = /* @__PURE__ */ E("<button> </button>"), gy = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), py = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), my = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function _y(n, t) {
  Lt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(Ht(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ Z(""), l = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(!1);
  Pt(() => {
    t.version;
    const S = t.person.id;
    let C = !0;
    return Zt.faces({ person: S }).then(
      (L) => {
        if (!C) return;
        b(r, L.faces);
        const q = new Set(e(r).map((W) => W.id));
        b(s, new Set([...e(s)].filter((W) => q.has(W))), !0);
      },
      (L) => C && t.onfail(L)
    ), () => C = !1;
  });
  const c = /* @__PURE__ */ Y(() => ry(e(r) ?? [])), u = (S) => b(s, Rd(e(s), S.id), !0);
  async function d(S) {
    await t.onanswer(S) && (b(s, /* @__PURE__ */ new Set(), !0), b(o, ""));
  }
  async function g(S) {
    S.preventDefault();
    const C = Sr(e(l));
    if (!C || C === t.person.name) return b(i, !1);
    const L = t.people.find((q) => q.id !== t.person.id && q.name.toLowerCase() === C.toLowerCase());
    L && !confirm(`${L.name} is already here. Make ${t.person.name} and ${L.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: C }) && b(i, !1);
  }
  function h() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const m = (S) => t.onanswer({ action: "yes", person: t.person.id, faces: S });
  var x = my(), _ = Qe(x), p = f(_);
  {
    var k = (S) => {
      var C = iy(), L = f(C);
      ti(L);
      var q = v(L, 2), W = v(q, 2);
      D(() => q.disabled = a()), zt("submit", C, g), lo(L, () => e(l), (ue) => b(l, ue)), J("click", W, () => b(i, !1)), y(S, C);
    }, M = (S) => {
      var C = cy(), L = Qe(C), q = f(L), W = v(L, 2), ue = f(W), ae = v(W, 2), $ = v(ae, 2);
      D(
        (de) => {
          j(q, t.person.name), j(ue, `See ${de ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), $.disabled = a();
        },
        [() => xt(t.person.photos)]
      ), J("click", W, () => location.assign(`/?person=${t.person.id}`)), J("click", ae, () => (b(l, t.person.name, !0), b(i, !0))), J("click", $, h), y(S, C);
    };
    K(p, (S) => {
      e(i) ? S(k) : S(M, -1);
    });
  }
  var P = v(_, 2);
  {
    var O = (S) => {
      var C = uy();
      y(S, C);
    }, N = (S) => {
      var C = dy(), L = f(C);
      D(() => j(L, `No faces are ${t.person.name ?? ""}’s any more.`)), y(S, C);
    }, A = (S) => {
      var C = hy(), L = Qe(C);
      St(L, 21, () => e(c), (ue) => ue.level, (ue, ae) => {
        var $ = fy(), de = f($), ge = v(de), U = f(ge);
        D(
          (V) => {
            j(de, `${e(ae).title ?? ""} `), j(U, V);
          },
          [() => xt(e(ae).faces.length)]
        ), J("click", $, () => document.getElementById(e(ae).level)?.scrollIntoView({ behavior: "smooth" })), y(ue, $);
      });
      var q = v(L, 2), W = f(q);
      D(() => j(W, `Press the ones that are not ${t.person.name ?? ""}.`)), y(S, C);
    };
    K(P, (S) => {
      e(r) === null ? S(O) : e(c).length ? S(A, -1) : S(N, 1);
    });
  }
  var z = v(P, 2);
  St(z, 17, () => e(c), (S) => S.level, (S, C) => {
    const L = /* @__PURE__ */ Y(() => e(C).faces.filter((re) => !e(s).has(re.id)).map((re) => re.id));
    var q = gy(), W = f(q), ue = f(W), ae = f(ue), $ = v(ue, 2);
    {
      var de = (re) => {
        var X = vy(), Me = f(X);
        D(() => {
          X.disabled = a() || !e(L).length, j(Me, e(L).length < e(C).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", X, () => m(e(L))), y(re, X);
      };
      K($, (re) => {
        e(C).level !== "said" && re(de);
      });
    }
    var ge = v(W, 2), U = f(ge), V = v(ge, 2);
    Ad(V, {
      get faces() {
        return e(C).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), D(() => {
      he(q, "id", e(C).level), j(ae, e(C).title), j(U, e(C).about);
    }), y(S, q);
  });
  var B = v(z, 2);
  {
    var F = (S) => {
      var C = py(), L = f(C), q = f(L), W = v(L, 2), ue = f(W), ae = v(W, 2), $ = v(ae, 2), de = v($, 2);
      D(
        (ge, U) => {
          j(q, ge), W.disabled = a(), j(ue, `Not ${t.person.name ?? ""}`), $.disabled = U;
        },
        [
          () => xt(e(s).size),
          () => a() || !Sr(e(o))
        ]
      ), zt("submit", C, (ge) => {
        ge.preventDefault(), Sr(e(o)) && d({
          action: "name",
          name: Sr(e(o)),
          faces: [...e(s)]
        });
      }), J("click", W, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), lo(ae, () => e(o), (ge) => b(o, ge)), J("click", de, () => b(s, /* @__PURE__ */ new Set(), !0)), y(S, C);
    };
    K(B, (S) => {
      e(s).size && S(F);
    });
  }
  y(n, x), Nt();
}
jt(["click"]);
var by = /* @__PURE__ */ E("<option></option>"), wy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), yy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), xy = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), ky = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Sy = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), My = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Ey = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Ty = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Ay = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Ry = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Py = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), zy = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Oy = /* @__PURE__ */ E("<button>Show more</button>"), Cy = /* @__PURE__ */ E("<button> </button>"), Ly = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Ny = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Iy(n, t) {
  Lt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Z(Ht(Qc)), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1);
  const g = /* @__PURE__ */ Y(() => e(r)?.people.find((ae) => ae.id === e(i)) ?? null), h = /* @__PURE__ */ Y(() => ty(e(r)?.groups ?? [])), m = /* @__PURE__ */ Y(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (ae) => b(s, ae.message, !0);
  let _ = 0;
  async function p() {
    clearTimeout(_);
    try {
      b(r, await Zt.people()), si(l);
    } catch (ae) {
      x(ae);
    }
    e(r)?.matching && (_ = setTimeout(p, 1200));
  }
  async function k(ae) {
    if (e(o)) return !1;
    b(o, !0), b(s, "");
    try {
      const { person: $ } = await Zt.name(ae);
      return await p(), ae.action === "rename" && M($, !0), !0;
    } catch ($) {
      return x($), !1;
    } finally {
      b(o, !1);
    }
  }
  function M(ae, $ = !1) {
    const de = ae ? `/people?who=${ae}` : "/people";
    $ ? history.replaceState(null, "", de) : history.pushState(null, "", de), b(i, ae, !0), scrollTo(0, 0);
  }
  hn(() => (p(), () => clearTimeout(_))), Pt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var P = Ny();
  zt("popstate", ln, () => b(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Qe(P);
  rl(O, { title: "People" });
  var N = v(O, 2);
  St(N, 21, () => e(r)?.people ?? [], (ae) => ae.id, (ae, $) => {
    var de = by(), ge = {};
    D(() => {
      ge !== (ge = e($).name) && (de.value = (de.__value = e($).name) ?? "");
    }), y(ae, de);
  });
  var A = v(N, 2), z = f(A);
  {
    var B = (ae) => {
      var $ = wy(), de = f($);
      D(() => j(de, `That did not work: ${e(s) ?? ""}`)), y(ae, $);
    };
    K(z, (ae) => {
      e(s) && ae(B);
    });
  }
  var F = v(z, 2);
  {
    var S = (ae) => {
      var $ = yy();
      y(ae, $);
    };
    K(F, (ae) => {
      e(r)?.failed && ae(S);
    });
  }
  var C = v(F, 2);
  {
    var L = (ae) => {
      var $ = ta(), de = Qe($);
      {
        var ge = (U) => {
          var V = xy();
          y(U, V);
        };
        K(de, (U) => {
          e(s) || U(ge);
        });
      }
      y(ae, $);
    }, q = (ae) => {
      var $ = ky();
      y(ae, $);
    }, W = (ae) => {
      var $ = Sy(), de = Qe($), ge = v(de, 2);
      oo(ge, () => e(g).id, (U) => {
        _y(U, {
          get person() {
            return e(g);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      }), J("click", de, () => M(null)), y(ae, $);
    }, ue = (ae) => {
      var $ = Ly(), de = Qe($);
      {
        var ge = (Ee) => {
          var Te = Ry();
          St(Te, 21, () => e(r).people, (Xe) => Xe.id, (Xe, Ye) => {
            var ut = Ay(), ot = f(ut);
            {
              var Mt = (ct) => {
                var wt = My();
                D(() => he(wt, "src", `/f/${e(Ye).face ?? ""}`)), y(ct, wt);
              }, Ne = (ct) => {
                var wt = Ey();
                y(ct, wt);
              };
              K(ot, (ct) => {
                e(Ye).face ? ct(Mt) : ct(Ne, -1);
              });
            }
            var Je = v(ot, 2), ie = f(Je), we = v(Je, 2), Re = f(we), Ue = v(we, 2);
            {
              var lt = (ct) => {
                var wt = Ty(), te = f(wt);
                D((ne) => j(te, `${ne ?? ""} to check`), [() => xt(e(Ye).unsure)]), y(ct, wt);
              };
              K(Ue, (ct) => {
                e(Ye).unsure && ct(lt);
              });
            }
            D(
              (ct) => {
                j(ie, e(Ye).name), j(Re, `${ct ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => xt(e(Ye).photos)]
            ), J("click", ut, () => M(e(Ye).id)), y(Xe, ut);
          }), y(Ee, Te);
        };
        K(de, (Ee) => {
          e(r).people.length && Ee(ge);
        });
      }
      var U = v(de, 2);
      {
        var V = (Ee) => {
          var Te = zy(), Xe = v(f(Te), 4);
          St(Xe, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (ot) => ot.grp, (ot, Mt) => {
            $c(ot, {
              get group() {
                return e(Mt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var Ye = v(Xe, 2);
          {
            var ut = (ot) => {
              var Mt = Py(), Ne = f(Mt), Je = f(Ne);
              D((ie) => j(Je, `Show all ${ie ?? ""}`), [() => xt(e(h).pets.length)]), J("click", Ne, () => b(d, !0)), y(ot, Mt);
            };
            K(Ye, (ot) => {
              e(h).pets.length > a && !e(d) && ot(ut);
            });
          }
          y(Ee, Te);
        };
        K(U, (Ee) => {
          e(h).pets.length && Ee(V);
        });
      }
      var re = v(U, 2), X = f(re), Me = f(X), ze = v(X, 2), fe = f(ze);
      {
        var ve = (Ee) => {
          var Te = un("Finding more photos of the people you named…");
          y(Ee, Te);
        }, _e = (Ee) => {
          var Te = un();
          D((Xe) => j(Te, `${Xe ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => xt(e(h).likely.length)]), y(Ee, Te);
        }, Ke = (Ee) => {
          var Te = un("Everybody you seem to know has a name.");
          y(Ee, Te);
        };
        K(fe, (Ee) => {
          e(r).matching ? Ee(ve) : e(h).likely.length ? Ee(_e, 1) : Ee(Ke, -1);
        });
      }
      var pe = v(ze, 2);
      St(pe, 17, () => e(m).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Te) => {
        $c(Ee, {
          get group() {
            return e(Te);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ae = v(pe, 2), le = f(Ae);
      {
        var ye = (Ee) => {
          var Te = Oy();
          J("click", Te, () => b(c, e(c) + Qc)), y(Ee, Te);
        };
        K(le, (Ee) => {
          e(m).length > e(c) && Ee(ye);
        });
      }
      var Ze = v(le, 2);
      {
        var at = (Ee) => {
          var Te = Cy(), Xe = f(Te);
          D((Ye) => j(Xe, `Include ${Ye ?? ""} who look like strangers`), [() => xt(e(h).others.length)]), J("click", Te, () => b(u, !0)), y(Ee, Te);
        };
        K(Ze, (Ee) => {
          e(h).others.length && !e(u) && Ee(at);
        });
      }
      D(() => j(Me, e(r).people.length ? "Who else is here" : "Who is here")), y(ae, $);
    };
    K(C, (ae) => {
      e(r) === null ? ae(L) : e(r).ready ? e(g) ? ae(W, 2) : ae(ue, -1) : ae(q, 1);
    });
  }
  y(n, P), Nt();
}
jt(["click"]);
Hv();
pi();
const Dy = { "/add": jg, "/people": Iy, "/out": Jw };
$f(Dy[location.pathname] ?? Tw, { target: document.getElementById("app") });
