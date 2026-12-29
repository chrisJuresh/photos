var Vo = Array.isArray, Od = Array.prototype.indexOf, Oo = Array.prototype.includes, Zo = Array.from, Cd = Object.defineProperty, Mr = Object.getOwnPropertyDescriptor, Ld = Object.getOwnPropertyDescriptors, eu = Object.prototype, Nd = Array.prototype, Ql = Object.getPrototypeOf, Oi = Object.isExtensible;
function ps(n) {
  return typeof n == "function";
}
const Kt = () => {
};
function Id(n) {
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
const On = 2, Es = 4, Jo = 8, nu = 1 << 24, pa = 16, _a = 32, cr = 64, Al = 128, ma = 512, En = 1024, Tn = 2048, Pa = 4096, Kn = 8192, oa = 16384, ns = 32768, Rl = 1 << 25, ur = 65536, Co = 1 << 17, Dd = 1 << 18, Cs = 1 << 19, Fd = 1 << 20, qa = 1 << 25, es = 65536, Lo = 1 << 21, ws = 1 << 22, Er = 1 << 23, Tr = Symbol("$state"), au = Symbol("legacy props"), jd = Symbol(""), ru = Symbol("attributes"), Pl = Symbol("class"), zl = Symbol("style"), Ol = Symbol("text"), Mo = Symbol("form reset"), uo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Bd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function su(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Hd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function qd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Yd(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ud() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Wd(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Kd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Gd(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Xd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Vd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Zd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Jd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Qd = 1, $d = 2, ou = 4, ef = 8, tf = 16, nf = 1, af = 4, rf = 8, sf = 16, of = 1, lf = 2, cf = 4, lu = 1, uf = 2, Mn = Symbol("uninitialized"), df = "http://www.w3.org/1999/xhtml";
function ff() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function hf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function vf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function iu(n) {
  return n === this.v;
}
function gf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function cu(n) {
  return !gf(n, this.v);
}
const pf = [];
function Ci(n, t = !1, a = !1) {
  return Eo(n, /* @__PURE__ */ new Map(), "", pf, null, a);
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
  Xr = [], Id(n);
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
function mf() {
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
const _f = -7169;
function _n(n, t) {
  n.f = n.f & _f | t;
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
function bf(n) {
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
function wf() {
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
function yf(n, t, a, r = !0) {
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
function xf(n, t, a, r = a) {
  n.addEventListener(t, () => Wa(a));
  const s = (
    /** @type {any} */
    n[Mo]
  );
  s ? n[Mo] = () => {
    s(), r(!0);
  } : n[Mo] = () => r(!0), wf();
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
var kf = ur | Cs;
function Sf(n, t, a, r) {
  new Mf(n, t, a, r);
}
class Mf {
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
    }, kf);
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
        vf();
        return;
      }
      a = !0, r && Jd(), this.#i !== null && Qr(this.#i, () => {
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
function Ef(n, t, a, r) {
  const s = ro;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ft
  ), c = Tf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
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
    Promise.all(a.map((m) => /* @__PURE__ */ Af(m))).then(d).catch((m) => kr(m, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), No();
  }) : h();
}
function Tf() {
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
function Af(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ft
  );
  r === null && Hd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ts(
    /** @type {V} */
    Mn
  ), l = !Wt, i = /* @__PURE__ */ new Set();
  return Yf(() => {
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
function Rf(n) {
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
    return ff(), n.v;
  Ua(r);
  try {
    n.f &= ~es, Rf(n), t = Fu(n);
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
function Pf(n) {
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
let zf = 1;
class Ar {
  id = zf++;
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
    this.#e = !0, Ni++ > 1e3 && (this.#v(), Cf());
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
function Of(n) {
  var t = to;
  to = !0;
  try {
    for (var a; ; ) {
      if (mf(), Dt === null)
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
function Cf() {
  try {
    Kd();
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
function V(n, t) {
  const a = ts(n);
  return Lu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Lf(n, t = !1, a = !0) {
  const r = ts(n);
  return t || (r.equals = cu), r;
}
function b(n, t, a = !1) {
  Wt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ra || (Wt.f & Co) !== 0) && uu() && (Wt.f & (On | pa | ws | Co)) !== 0 && (Ya === null || !Ya.has(n)) && Zd();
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
    n.wv = Iu(), ku(n, Tn, a), Ft !== null && (Ft.f & En) !== 0 && (Ft.f & (_a | cr)) === 0 && (fa === null ? Kf([n]) : fa.push(n)), !r.is_fork && Io.size > 0 && !xu && Nf();
  }
  return t;
}
function Nf() {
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
  if (t !== eu && t !== Nd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Vo(n), s = /* @__PURE__ */ V(0), o = $r, l = (i) => {
    if ($r === o)
      return i();
    var c = Wt, u = $r;
    ba(null), ji(o);
    var d = i();
    return ba(c), ji(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Xd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ V(u.value);
          return a.set(c, g), g;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Mn));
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
          var m = Ht(g ? i[c] : Mn), x = /* @__PURE__ */ V(m);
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
            var h = d ? Ht(i[c]) : Mn, m = /* @__PURE__ */ V(h);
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
            x !== void 0 ? b(x, Mn) : m in i && (x = l(() => /* @__PURE__ */ V(Mn)), a.set(m + "", x));
          }
        if (g === void 0)
          (!h || Mr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ V(void 0)), b(g, Ht(u)), a.set(c, g));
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
        Vd();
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
function If(n, t) {
  return Object.is(Di(n), Di(t));
}
var ln, Su, Mu, Eu, Tu;
function Df() {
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
function Ff(n) {
  n.textContent = "";
}
function Au() {
  return !1;
}
function jf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Bf(n) {
  Ft === null && (Wt === null && Wd(), Ud()), dr && Yd();
}
function Hf(n, t) {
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
  if (s !== null && (s.parent = a, a !== null && Hf(s, a), Wt !== null && (Wt.f & On) !== 0 && (n & cr) === 0)) {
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
  Bf();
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
  return fr(Es | Fd, n);
}
function qf(n) {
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
function Yf(n) {
  return fr(ws | Cs, n);
}
function Qo(n, t = 0) {
  return fr(Jo | t, n);
}
function D(n, t = [], a = [], r = []) {
  Ef(r, t, a, (s) => {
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
function Uf(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & _a) === 0 && na(t), t = a;
  }
}
function na(n, t = !0) {
  var a = !1;
  (t || (n.f & Dd) !== 0) && n.nodes !== null && n.nodes.end !== null && (Wf(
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
function Wf(n, t) {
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
function Kf(n) {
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
function Gf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Od.call(a, n);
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
    }), Pf(o), so(o, 0);
  }
}
function so(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Gf(n, a[r]);
}
function Rs(n) {
  var t = n.f;
  if ((t & oa) === 0) {
    _n(n, En);
    var a = Ft, r = Ao;
    Ft = n, Ao = (t & (_a | cr)) === 0;
    try {
      (t & (pa | nu)) !== 0 ? Uf(n) : li(n), Pu(n);
      var s = Fu(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Nu;
      var o;
    } finally {
      Ao = r, Ft = a;
    }
  }
}
async function Rr() {
  await Promise.resolve(), Of();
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
const Xf = ["touchstart", "touchmove"];
function Vf(n) {
  return Xf.includes(n);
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
function Zf(n, t, a, r = {}) {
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
function Z(n, t, a) {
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
    Cd(n, "currentTarget", {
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
const Jf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Qf(n) {
  return (
    /** @type {string} */
    Jf?.createHTML(n) ?? n
  );
}
function Yu(n) {
  var t = jf("template");
  return t.innerHTML = Qf(n.replaceAll("<!>", "<!---->")), t.content;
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
  var a = (t & lu) !== 0, r = (t & uf) !== 0, s, o = !n.startsWith("<!>");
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
function $f(n, t, a = "svg") {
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
  return /* @__PURE__ */ $f(n, t, "svg");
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
function eh(n, t) {
  return th(n, t);
}
const _o = /* @__PURE__ */ new Map();
function th(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Df();
  var c = void 0, u = qf(() => {
    var d = a ?? t.appendChild(or());
    Sf(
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
          var p = Vf(_);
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
  return nh.set(c, u), c;
}
let nh = /* @__PURE__ */ new WeakMap();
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
function G(n, t, a = !1) {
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
const ah = Symbol("NaN");
function oo(n, t, a) {
  var r = new $o(n);
  Ns(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    ah), r.ensure(s, a);
  });
}
function Ea(n, t) {
  return t;
}
function rh(n, t, a) {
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
      Ff(d), d.append(u), n.items.clear();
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
    (M.effect.f & oa) === 0 && (M.pending.delete(P), M.fallback = d, sh(M, h, l, t, r), d !== null && (h.length === 0 ? (d.f & qa) === 0 ? Do(d) : (d.f ^= qa, Zs(d, null, l)) : Qr(d, () => {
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
      S ? (S.v && As(S.v, B), S.i && As(S.i, z), A && N.unskip_effect(S.e)) : (S = oh(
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
    if (P === 0 && o && !d && (x ? d = va(() => o(l)) : (d = va(() => o(Hi ??= or())), d.f |= qa)), P > O.size && qd(), !x)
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
function sh(n, t, a, r, s) {
  var o = (r & ef) !== 0, l = t.length, i = n.items, c = Ys(n.effect.first), u, d = null, g, h = [], m = [], x, _, p, k;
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
      rh(n, z, F);
    }
  }
  o && Ta(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function oh(n, t, a, r, s, o, l, i) {
  var c = (l & Qd) !== 0 ? (l & tf) === 0 ? /* @__PURE__ */ Lf(a, !1, !1) : ts(a) : null, u = (l & $d) !== 0 ? ts(s) : null;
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
function lh(n, t, a) {
  var r = new $o(n);
  Ns(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, ur);
}
const ih = () => performance.now(), ar = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => ih(),
  tasks: /* @__PURE__ */ new Set()
};
function Uu() {
  const n = ar.now();
  ar.tasks.forEach((t) => {
    t.c(n) || (ar.tasks.delete(t), t.f());
  }), ar.tasks.size !== 0 && ar.tick(Uu);
}
function ch(n) {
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
function uh(n) {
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
    const l = uh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const dh = (n) => n;
function fh(n, t, a) {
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
  var s = (n & of) !== 0, o = (n & lf) !== 0, l = s && o, i = (n & cf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, m;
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
  const { delay: u = 0, css: d, tick: g, easing: h = dh } = t;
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
      }, g && ch(() => {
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
function hh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = Wu(n)) && (r && (r += " "), r += t);
  return r;
}
function el(n) {
  return typeof n == "object" ? hh(n) : n ?? "";
}
const Yi = [...` 	
\r\f \v\uFEFF`];
function vh(n, t, a) {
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
function gh(n, t) {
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
    var i = vh(a, r, o);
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
    var o = gh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[zl] = t;
  } else r && (Array.isArray(r) ? (il(n, a?.[0], r[0]), il(n, a?.[1], r[1], "important")) : il(n, a, r));
  return r;
}
function Js(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Vo(t))
      return hf();
    for (var r of n.options)
      r.selected = t.includes(Wi(r));
    return;
  }
  for (r of n.options) {
    var s = Wi(r);
    if (If(s, t)) {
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
const ph = Symbol("is custom element"), mh = Symbol("is html"), _h = Bd ? "progress" : "PROGRESS";
function rr(n, t) {
  var a = ci(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== _h) || (n.value = t ?? "");
}
function bh(n, t) {
  var a = ci(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function he(n, t, a, r) {
  var s = ci(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[jd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && wh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function ci(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[ru] ??= {
      [ph]: n.nodeName.includes("-"),
      [mh]: n.namespaceURI === df
    }
  );
}
var Ki = /* @__PURE__ */ new Map();
function wh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Ki.get(t);
  if (a) return a;
  Ki.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Ld(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Ql(s);
  }
  return a;
}
function lo(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  xf(n, "input", async (s) => {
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
var yh = /* @__PURE__ */ new ui({
  box: "border-box"
});
function Pr(n, t, a) {
  var r = yh.observe(n, () => a(n[t]));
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
function xh(n, t, a = t) {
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
  yf(window, ["resize"], () => Wa(() => t(window[n])));
}
const kh = {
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
function Sh(...n) {
  return new Proxy({ props: n }, kh);
}
function se(n, t, a, r) {
  var s = !0, o = (a & rf) !== 0, l = (a & sf) !== 0, i = (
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
  o ? [m, x] = bf(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), g && (Gd(), g(m)));
  var _;
  if (_ = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & af) === 0)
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
  var k = !1, M = ((a & nf) !== 0 ? ro : fo)(() => (k = !1, _()));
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
function Mh(n) {
  Nn === null && su(), hn(() => () => fn(n));
}
const Eh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Eh);
const Th = "X-Keep", Ah = "X-Stay", tl = 1 / 0, di = (n) => n === tl ? "full" : String(n), Rh = (n) => n === "full" ? tl : Number(n), Ph = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function zh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Oh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Ch({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: tl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Lh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const ys = [768, 1536], Gu = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, Gi = globalThis.document?.documentElement.dataset.hosted === "out", fi = /* @__PURE__ */ new Set();
function Nh(n = []) {
  for (const t of n) fi.add(t);
}
const hi = (n, t) => `/${n}/${t}.webp${fi.has(t) ? "?hidden" : ""}`, _s = (n, t = mn) => t ? `/p/384/${n}` : hi("t", n), Xi = (n, t = mn) => t ? `/p/160/${n}` : hi("t", n), Wr = (n) => ys.find((t) => n * Gu <= t) ?? ys[ys.length - 1], jo = (n, t = 1 / 0, a = mn) => a ? `/p/${Wr(t)}/${n}` : hi(Wr(t) === ys[0] ? "m" : "d", n), Xu = ys[ys.length - 1], Ih = (n) => n * Gu > Xu, Dh = (n, t = mn) => t ? `/p/full/${n}` : `/x/${n}.avif${fi.has(n) ? "?hidden" : ""}`;
function Fh(n) {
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
const jl = (n, t = {}) => n + Fh(t);
async function ra(n, t = {}) {
  const a = await fetch(jl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Nh(r.hidden), r;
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
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Ah]: "1" } : {} });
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
function jh() {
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
const [Bh, Hh] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function lr(n, t = "long") {
  return (t === "long" ? Bh : Hh).format(nl(n));
}
const qh = new Intl.DateTimeFormat(void 0, { month: "long" }), vi = new Intl.DateTimeFormat(void 0, { month: "short" }), Yh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Zu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function nl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Uh(n) {
  return n ? { name: vi.format(nl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Wh(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = nl(n);
  return {
    month: vi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Zu.format(a)
  };
}
function Kh(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = nl(n), s = n.slice(0, 4), o = Yh.format(r), l = Zu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? qh : vi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const gi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Ju = "photos.days";
function Gh() {
  const n = localStorage.getItem(Ju);
  return gi.some(({ value: t }) => t === n) ? n : "above";
}
function Xh(n) {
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
}, Bl = (n) => `/api/import/t/${n.s}.webp`, Vh = (n) => `/api/import/p/${n.s}.webp`, Zh = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Bo = (n) => Zh[n.hint], Qu = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Hl = (n) => n ? lr(n) : "No reliable date";
function Jh(n) {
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
}, Qh = [
  { dark: "tint", light: "tintLight", base: Kr },
  { dark: "sheet", light: "sheetLight", base: sr },
  { dark: "control", light: "controlLight", base: sr },
  { dark: "ink", light: "inkLight", base: sr },
  { dark: "tally", light: "tallyLight", base: sr },
  { dark: "tallyInk", light: "tallyInkLight", base: sr }
], Wl = /* @__PURE__ */ new Set();
let ga = { ...sr };
function $h() {
  return ga;
}
function fl(n) {
  ga = nv(n), pi();
  for (const t of Wl) t(ga);
  return ga;
}
function ev(n) {
  return Wl.add(n), () => Wl.delete(n);
}
function Qs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function tv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Pn(Qs(n.r, t.r), 0, 255),
    g: Pn(Qs(n.g, t.g), 0, 255),
    b: Pn(Qs(n.b, t.b), 0, 255),
    a: Pn(Qs(n.a, t.a), 0, 1)
  };
}
function nv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(sr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = tv(t[r], s) : a[r] = Qs(t[r], s);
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
const av = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function rv(n, t, a) {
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
  for (const [m, x, _] of av)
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
function sv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const ov = 0.75;
function lv(n, t, a) {
  const r = n / 2, s = t / 2, o = Pn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, m) => sv(h - r, m - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, x = Math.asin(Pn(m * m, 0, 1)), _ = Math.asin(Pn(Math.sin(x) / c, 0, 1));
    g[h] = Math.tan(x - _) * i;
  }
  return (h, m) => {
    const x = Math.max(-u(h, m), ov);
    if (x >= i) return null;
    const _ = g[Math.round(x / i * d)];
    if (_ === 0) return null;
    const p = 0.75, k = u(h + p, m) - u(h - p, m), M = u(h, m + p) - u(h, m - p), P = Math.hypot(k, M);
    if (P === 0) return null;
    const O = -_ / P;
    return { dx: k * O, dy: M * O };
  };
}
function iv(n, t, a, r) {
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
const cv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let us = null, uv = 0;
function dv() {
  if (us) return us;
  const n = document.createElementNS(Ul, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), us = document.createElementNS(Ul, "defs"), n.appendChild(us), document.body.appendChild(n), us.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${cv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, us;
}
function wn(n) {
  const t = `glass-refract-${++uv}`, a = document.createElementNS(Ul, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), dv().appendChild(a);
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
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", rv(r, s, m()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const N = m(), A = iv(r, s, o, lv(r, s, N)), z = N.refDispersion * 2 / 100;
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
  const O = ev(() => {
    x(), c.map((N) => ga[N]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), M.removeEventListener("change", P), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var fv = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), hv = /* @__PURE__ */ E("<section><!> <!></section>");
function mi(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = hv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = fv(), g = f(d);
      D(() => j(g, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  po(c, () => t.children), bn(s, (u) => wn?.(u)), D(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var vv = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), gv = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), pv = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), mv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), _v = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), bv = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), wv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), yv = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), xv = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), kv = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Sv(n, t) {
  Lt(t, !0);
  const a = (i) => {
    var c = vv(), u = f(c);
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
      var u = kv(), d = Qe(u);
      let g;
      var h = v(f(d));
      {
        var m = (B) => {
          var F = gv();
          y(B, F);
        }, x = (B) => {
          var F = pv();
          y(B, F);
        };
        G(h, (B) => {
          e(r).complete ? B(m) : B(x, -1);
        });
      }
      var _ = v(d, 2);
      {
        var p = (B) => {
          var F = mv(), S = v(Qe(F), 2), C = v(f(S));
          a(C), y(B, F);
        }, k = (B) => {
          var F = _v(), S = v(Qe(F), 2), C = f(S);
          a(C), y(B, F);
        }, M = (B) => {
          var F = yv(), S = v(Qe(F), 2), C = f(S), L = v(C);
          a(L);
          var q = v(L), W = v(S, 2), de = f(W);
          St(de, 17, () => e(r).problems, (fe) => fe.name + fe.why, (fe, ge) => {
            var U = bv(), K = f(U), te = f(K), J = v(K, 2), Me = f(J);
            D(() => {
              j(te, e(ge).name), j(Me, e(ge).why);
            }), y(fe, U);
          });
          var re = v(de, 2);
          {
            var ee = (fe) => {
              var ge = wv(), U = f(ge);
              D((K) => j(U, `and ${K ?? ""} more`), [
                () => xt(e(r).problem_count - e(r).problems.length)
              ]), y(fe, ge);
            };
            G(re, (fe) => {
              e(r).problem_count > e(r).problems.length && fe(ee);
            });
          }
          D(
            (fe) => {
              j(C, `${fe ?? ""} in `), j(q, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ql(e(r).problem_count, "file")]
          ), y(B, F);
        };
        G(_, (B) => {
          e(r).complete ? B(p) : e(r).checked ? B(M, -1) : B(k, 1);
        });
      }
      var P = v(_, 2);
      St(P, 21, () => e(l), ([B, F]) => B, (B, F) => {
        var S = /* @__PURE__ */ Y(() => Zr(e(F), 2));
        let C = () => e(S)[0], L = () => e(S)[1];
        var q = xv(), W = f(q), de = f(W), re = v(W), ee = f(re);
        D(() => {
          j(de, C()), j(ee, L());
        }), y(B, q);
      });
      var O = v(P, 2), N = f(O), A = v(N, 2), z = f(A);
      D(() => {
        g = Ve(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), j(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Z("click", N, function(...B) {
        t.onread?.apply(this, B);
      }), Z("click", A, () => {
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
const Mv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
    const [c, u] = Mv[n.key] ?? [];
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
var Ev = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Tv = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function bi(n, t) {
  Lt(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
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
  var c = Tv();
  zt("pointerdown", ln, (d) => e(s) && !e(s).contains(d.target) && r()()), zt("scroll", ln, () => r()()), zt("blur", ln, () => r()()), zt("keydown", ln, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, g) => {
    var h = Ev(), m = f(h), x = f(m);
    D(() => j(x, e(g).label)), Z("click", h, () => i(e(g))), y(d, h);
  }), In(c, (d) => b(s, d), () => e(s)), bn(c, (d) => wn?.(d)), D(() => u = qt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    _i?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), za(1, c, () => Ho, () => ({ duration: 140 })), za(2, c, () => Ho, () => ({ duration: 90 })), y(n, c), Nt();
}
jt(["keydown", "contextmenu", "click"]);
var Av = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), Rv = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function gl(n, t) {
  Lt(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Rv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  po(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var k = Av(), M = f(k);
      D(() => j(M, a())), Z("click", k, function(...P) {
        t.onno?.apply(this, P);
      }), y(p, k);
    };
    G(g, (p) => {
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
  }), Z("click", o, (p) => p.target === e(s) && t.onno()), Z("keydown", o, (p) => p.stopPropagation()), Z("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), y(n, o), Nt();
}
jt(["click", "keydown"]);
const Hr = 236, Pv = 300, bs = 6, Ro = 8, Kl = 12, zv = 42, ec = 58, $u = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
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
function Ov(n, t) {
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
  const o = qr(t, r), l = s ? Math.min(o, s) : o <= Pv ? o : Hr, i = Math.round(l), c = t.some(xs), { first: u, last: d } = t[0], g = c && u ? zv : 0, h = d ? Ro : bs;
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
function Cv(n, t, a) {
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
function Lv(n, t, a) {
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
const Nv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function nc(n, t, a, r = nd(t)) {
  const s = t.filter((l) => Po[n].has(l, r, a)), o = ed(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Iv(n) {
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
      const de = [];
      for (let re = 0; re < q; re++)
        for (let ee = re ? 0 : 1; ee * q < L * (q - re); ee++) {
          const fe = t[x + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          de.push((fe / 7.5 - 1) * W);
        }
      return de;
    }, k = p(h, m, i), M = p(3, 3, u * 1.25), P = p(3, 3, d * 1.25), O = h / m, N = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = N, z.height = A;
    const B = z.getContext("2d", { willReadFrequently: !0 }), F = B.createImageData(N, A), S = [], C = [];
    for (let L = 0, q = 0; L < A; L++)
      for (let W = 0; W < N; W++, q += 4) {
        let de = s, re = o, ee = l;
        for (let K = 0; K < h; K++) S[K] = Math.cos(Math.PI / N * (W + 0.5) * K);
        for (let K = 0; K < m; K++) C[K] = Math.cos(Math.PI / A * (L + 0.5) * K);
        for (let K = 0, te = 0; K < m; K++)
          for (let J = K ? 0 : 1; J * m < h * (m - K); J++, te++)
            de += k[te] * S[J] * C[K] * 2;
        for (let K = 0, te = 0; K < 3; K++)
          for (let J = K ? 0 : 1; J < 3 - K; J++, te++) {
            const Me = S[J] * C[K] * 2;
            re += M[te] * Me, ee += P[te] * Me;
          }
        const fe = de - 2 / 3 * re, ge = (3 * de - fe + ee) / 2, U = ge - ee;
        F.data[q] = Math.max(0, Math.min(255, Math.round(255 * ge))), F.data[q + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), F.data[q + 2] = Math.max(0, Math.min(255, Math.round(255 * fe))), F.data[q + 3] = 255;
      }
    return B.putImageData(F, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Dv = /* @__PURE__ */ E("<span> </span>"), Fv = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), jv = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Bv(n, t) {
  Lt(t, !0);
  const a = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    Bo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = jv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  St(c, 20, () => e(a), (m) => m, (m, x) => {
    var _ = Dv();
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
      var x = Fv(), _ = Qe(x), p = f(_);
      D(() => j(p, t.shot.old ? "Turned down before" : "Discarded")), y(m, x);
    };
    G(d, (m) => {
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
  ), Z("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), Z("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), Z("click", u, function(...m) {
    t.onflip?.apply(this, m);
  }), y(n, r), Nt();
}
jt(["contextmenu", "click"]);
const ad = "photos.theme", rd = "dark", Hv = { dark: "#000000", light: "#ffffff" };
function sd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Hv[n]), n;
}
function yi() {
  return document.documentElement.dataset.theme === "light" ? "light" : rd;
}
function qv() {
  const n = localStorage.getItem(ad);
  return sd(n === "dark" || n === "light" ? n : rd);
}
function xi(n) {
  return localStorage.setItem(ad, n), sd(n);
}
var Yv = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Uv = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Wv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gl(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ V(Ht(yi()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Wv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Yv();
      y(u, d);
    }, c = (u) => {
      var d = Uv();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    he(s, "title", e(r)), he(s, "aria-label", e(r));
  }), Z("click", s, () => b(a, xi(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Nt();
}
jt(["click"]);
var Kv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), Gv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function rl(n, t) {
  Lt(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = Gv();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var m = (k) => {
      var M = ta(), P = Qe(M);
      po(P, r), y(k, M);
    }, x = (k) => {
      var M = Kv(), P = f(M);
      D(() => j(P, a())), y(k, M);
    };
    G(h, (k) => {
      r() ? k(m) : k(x, -1);
    });
  }
  var _ = v(g, 2), p = f(_);
  Gl(p, {}), bn(c, (k) => wn?.(k)), Ls(() => Pr(c, "clientHeight", o)), D(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Z("click", d, () => location.assign("/")), y(n, l), Nt();
}
jt(["click"]);
var Xv = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Vv = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Zv = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Jv = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Qv = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), $v = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), eg = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), tg = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ng = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function ag(n, t) {
  Lt(t, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => t.members[t.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? t.group.find((le) => le.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const le = t.members.findIndex((Ee) => Ee.g === e(r).g), xe = t.members.filter((Ee) => Ee.g === e(r).g).length, Ze = xe > a ? t.index : le + Math.floor((xe - 1) / 2), at = Math.max(0, Math.min(Ze - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(at, at + a).map((Ee, Te) => ({ item: Ee, at: at + Te }));
  }), l = /* @__PURE__ */ Y(() => t.members.map((le, xe) => ({ item: le, at: xe })).filter(({ item: le, at: xe }) => Math.abs(xe - t.index) < 2 || le.g === e(r).g && Math.abs(xe - t.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(le) {
    if (!le.w || !le.h) return { w: e(i), h: e(c) };
    const xe = Math.min(e(i) / le.w, e(c) / le.h);
    return { w: Math.round(le.w * xe), h: Math.round(le.h * xe) };
  }
  let d = /* @__PURE__ */ V(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ V(null);
  Pt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = ng(), m = f(h), x = f(m), _ = f(x), p = v(x, 2), k = f(p), M = v(p, 2);
  {
    var P = (le) => {
      var xe = Xv(), Ze = f(xe);
      D((at) => j(Ze, at), [() => Bo(e(r))]), y(le, xe);
    }, O = /* @__PURE__ */ Y(() => Bo(e(r)));
    G(M, (le) => {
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
  St(L, 21, () => e(l), ({ item: le, at: xe }) => le.s, (le, xe) => {
    let Ze = () => e(xe).item, at = () => e(xe).at;
    const Ee = /* @__PURE__ */ Y(() => u(Ze()));
    var Te = Vv();
    let Xe, Ye;
    D(
      (ut, ot) => {
        he(Te, "src", ut), Xe = Ve(Te, 1, "svelte-nogjv9", null, Xe, { now: at() === t.index }), Ye = qt(Te, "", Ye, ot);
      },
      [
        () => Vh(Ze()),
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
      var xe = Zv();
      y(le, xe);
    };
    G(q, (le) => {
      e(s) && le(W);
    });
  }
  var de = v(S, 2);
  {
    var re = (le) => {
      const xe = /* @__PURE__ */ Y(() => u(e(s)));
      var Ze = Jv(), at = f(Ze), Ee = f(at);
      let Te;
      var Xe = v(at, 2), Ye = f(Xe);
      D(
        (ut) => {
          he(Ee, "src", `/d/${e(s).s ?? ""}.webp?now`), Te = qt(Ee, "", Te, {
            width: `${e(xe).w ?? ""}px`,
            height: `${e(xe).h ?? ""}px`
          }), j(Ye, `Already in your library${ut ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Hl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(le, Ze);
    };
    G(de, (le) => {
      e(s) && le(re);
    });
  }
  var ee = v(de, 2);
  bn(ee, (le) => wn?.(le));
  var fe = v(B, 2), ge = f(fe);
  St(ge, 21, () => e(o), ({ item: le, at: xe }) => le.s, (le, xe) => {
    let Ze = () => e(xe).item, at = () => e(xe).at;
    var Ee = Qv();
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
    ), Z("click", Ee, () => t.ongo(at() - t.index)), y(le, Ee);
  }), In(ge, (le) => b(g, le), () => e(g));
  var U = v(ge, 2), K = f(U);
  {
    var te = (le) => {
      var xe = eg(), Ze = f(xe);
      {
        var at = (Te) => {
          var Xe = $v(), Ye = v(Qe(Xe));
          D(() => j(Ye, ` of ${t.group.length ?? ""}`)), y(Te, Xe);
        }, Ee = (Te) => {
          var Xe = un();
          D((Ye) => j(Xe, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Te, Xe);
        };
        G(Ze, (Te) => {
          t.best ? Te(at) : Te(Ee, -1);
        });
      }
      y(le, xe);
    };
    G(K, (le) => {
      t.group.length > 1 && le(te);
    });
  }
  var J = v(K, 2);
  let Me;
  var Ce = f(J), ie = v(J, 2), ve = f(ie), ke = v(ve), Ke = f(ke), pe = v(ie, 2);
  {
    var Ae = (le) => {
      var xe = tg();
      Z("click", xe, function(...Ze) {
        t.onbest?.apply(this, Ze);
      }), y(le, xe);
    };
    G(pe, (le) => {
      t.group.length > 1 && le(Ae);
    });
  }
  bn(U, (le) => wn?.(le)), In(h, (le) => b(d, le), () => e(d)), D(
    (le, xe, Ze, at) => {
      he(h, "aria-label", e(r).files[0]), j(_, le), j(k, `${xe ?? ""}${Ze ?? ""} · ${at ?? ""}`), j(A, `${t.index + 1} of ${t.members.length ?? ""}`), F.disabled = t.index === 0, C = Ve(S, 1, "svelte-nogjv9", null, C, { out: !t.kept[e(r).s] }), ee.disabled = t.index === t.members.length - 1, Me = Ve(J, 1, "state svelte-nogjv9", null, Me, { gone: !t.kept[e(r).s] }), j(Ce, t.kept[e(r).s] ? "Keeping" : "Discarded"), j(ve, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), j(Ke, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Hl(Qu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Bn(e(r).bytes)
    ]
  ), zt("cancel", h, (le) => {
    le.preventDefault(), t.onclose();
  }), zt("wheel", h, (le) => le.preventDefault()), Z("click", z, function(...le) {
    t.onclose?.apply(this, le);
  }), Z("click", F, () => t.ongo(-1)), Pr(L, "clientWidth", (le) => b(i, le)), Pr(L, "clientHeight", (le) => b(c, le)), Z("click", ee, () => t.ongo(1)), Z("click", ie, function(...le) {
    t.onflip?.apply(this, le);
  }), y(n, h), Nt();
}
jt(["click"]);
var rg = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), sg = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), og = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), lg = /* @__PURE__ */ E("<div><!></div>"), ig = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), cg = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), ug = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), dg = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), fg = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), hg = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ac = /* @__PURE__ */ E("<li> </li>"), vg = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), gg = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), pg = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), mg = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), _g = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), bg = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function wg(n, t) {
  Lt(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Ht({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ V([]), p = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ V(0), M = /* @__PURE__ */ V(0), P = /* @__PURE__ */ V(800), O = /* @__PURE__ */ V(56);
  const N = /* @__PURE__ */ Y(() => nd(e(s))), A = /* @__PURE__ */ Y(() => new Set([...e(N).values()].filter((ne) => ne.length > 1).map((ne) => pl(ne).s))), z = /* @__PURE__ */ Y(() => Ov(e(u), e(k))), B = /* @__PURE__ */ Y(() => e(z).rows.filter((ne) => ne.top + ne.height > e(M) - r && ne.top < e(M) + e(P) + r)), F = /* @__PURE__ */ Y(() => {
    const ne = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ae of e(s))
      e(o)[ae.s] ? (ne.keeping += 1, ne.bytes += ae.bytes, ae.k === "video" && (ne.videos += 1)) : ae.old || (ne.discarding += 1);
    return ne;
  }), S = /* @__PURE__ */ Y(() => Yl(e(F).keeping - e(F).videos, e(F).videos)), C = /* @__PURE__ */ Y(() => Object.keys(Po).map((ne) => [
    ne,
    e(s).reduce((ae, ze) => ae + (Po[ne].has(ze, e(N), e(o)) ? 1 : 0), 0)
  ]));
  async function L() {
    try {
      b(s, Nv((await ha.shots()).shots)), b(o, Object.fromEntries(e(s).map((ne) => [ne.s, ne.keep])), !0), e(l) ? b(u, nc(e(c), e(s), e(o))) : await re(W.view ?? e(c)), b(l, !0);
    } catch (ne) {
      b(i, ne.message, !0);
    }
  }
  const q = "photos.import.places";
  let W = {};
  const de = () => {
    e(l) && (W = {
      ...W,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(q, JSON.stringify(W)));
  };
  hn(() => {
    const ne = JSON.parse(sessionStorage.getItem(q) ?? "{}");
    ne.of === t.batch.created_at && (W = ne), L();
  });
  async function re(ne) {
    de();
    const ae = ne === e(c) && e(l) ? 0 : W[ne] ?? 0;
    b(c, ne, !0), b(u, nc(ne, e(s), e(o), e(N))), b(d, 0), b(g, h = !1, !0), await Rr(), scrollTo(0, ae);
  }
  let ee = Promise.resolve();
  function fe(ne) {
    for (const [ae, ze] of ne) e(o)[ae] = ze;
    ee = ee.then(async () => {
      try {
        for (const ae of [!0, !1]) {
          const ze = ne.filter((De) => De[1] === ae).map((De) => De[0]);
          ze.length && await ha.choose(ae ? "keep" : "discard", ze);
        }
        b(i, "");
      } catch (ae) {
        await L(), b(i, `That was not saved. ${ae.message}`);
      }
    });
  }
  function ge(ne) {
    const ae = ne.filter(([ze, De]) => e(o)[ze.s] !== De).map(([ze, De]) => [ze.s, De]);
    return ae.length ? (b(_, [
      ...e(_),
      ae.map(([ze, De]) => [ze, !De])
    ]), fe(ae), !0) : !1;
  }
  function U() {
    const ne = e(_).at(-1);
    if (!ne) return;
    b(_, e(_).slice(0, -1)), fe(ne);
    const ae = e(u).findIndex((ze) => ze.s === ne[0][0]);
    ae >= 0 && Ce(ae);
  }
  const K = (ne, ae) => ge(e(N).get(ne).map((ze) => [ze, ae]));
  function te(ne) {
    const ae = pl(e(N).get(ne));
    ge(e(N).get(ne).map((ze) => [ze, ze === ae])), e(m) && e(u).includes(ae) && Ce(e(u).indexOf(ae));
  }
  function J(ne) {
    b(d, ne, !0), h = b(m, !0);
  }
  function Me(ne) {
    const ae = [
      { label: "Open", run: () => J(e(u).indexOf(ne)) },
      {
        label: e(o)[ne.s] ? "Discard" : "Keep",
        run: () => ge([[ne, !e(o)[ne.s]]])
      }
    ];
    return e(N).get(ne.g).length < 2 ? ae : [
      ...ae,
      {
        label: "Keep only the best alike",
        run: () => te(ne.g)
      },
      { label: "Keep all alike", run: () => K(ne.g, !0) },
      { label: "Discard all alike", run: () => K(ne.g, !1) }
    ];
  }
  async function Ce(ne) {
    b(d, Math.min(Math.max(ne, 0), e(u).length - 1), !0), b(g, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Rr();
    const ae = ie(e(d));
    if (!ae) return;
    const ze = e(O) + 30;
    ae.top < scrollY ? scrollTo({ top: ae.top - 12 }) : ae.top + ae.height + ze > scrollY + innerHeight - 90 && scrollTo({ top: ae.top + ae.height + ze - innerHeight + 90 });
  }
  const ie = (ne) => e(z).rows.find((ae) => ae.tiles?.some((ze) => ze.index === ne));
  function ve() {
    const ne = ie(e(d)), ae = ne && ne.top + e(O) + 30 - scrollY;
    return h && ne && ae + ne.height > e(O) && ae < innerHeight;
  }
  function ke(ne) {
    if (!ne.movementX && !ne.movementY) return;
    const ae = ne.target.closest("[data-shot]");
    ae && (b(d, Number(ae.dataset.at), !0), h = !0, b(g, !1));
  }
  function Ke(ne) {
    if (e(x) || e(p) || !e(u).length || ne.altKey || ne.metaKey) return;
    const ae = ne.key.length === 1 ? ne.key.toLowerCase() : ne.key, ze = e(u)[e(d)];
    if (ne.ctrlKey) {
      if (ae !== "z") return;
      U();
    } else if (ae === "Escape") b(m, !1);
    else if (ae === "?") b(x, "keys");
    else if (ae === "u") U();
    else {
      if ((ae === "Enter" || ae === " ") && ne.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (pe.has(ae)) {
        if (!e(m) && !ve()) Ce(le());
        else if (e(m) && (ae === "ArrowUp" || ae === "ArrowDown"))
          Ce(Lv(e(u), e(d), ae === "ArrowDown" ? 1 : -1));
        else if (ae.startsWith("Arrow")) Ce(Cv(e(z).rows, e(d), ae));
        else if (ae === "Enter" || ae === " ")
          b(m, !e(m)), b(g, !0);
        else if (ae === "a") K(ze.g, !0);
        else if (ae === "b") te(ze.g);
        else if (ae === "k") ge([[ze, !0]]);
        else if ((ae === "x" || ae === "Delete") && ne.shiftKey) K(ze.g, !1);
        else if (ae === "x" || ae === "Delete") {
          const De = e(o)[ze.s];
          ge([[ze, !De]]), De && e(m) && Ce(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !ne.ctrlKey && ae.length === 1 && b(g, h, !0), ne.preventDefault();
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
  function Ae(ne) {
    const ae = ne.filter((ze) => e(u)[ze].k === "video").length;
    return Yl(ne.length - ae, ae);
  }
  function le() {
    return e(z).rows.find((ae) => ae.tiles?.some((ze) => ze.index !== void 0) && ae.top >= scrollY)?.tiles.find((ae) => ae.index !== void 0).index ?? 0;
  }
  function xe(ne) {
    const ae = e(N).get(ne.g), ze = ae.filter((ht) => e(o)[ht.s]), De = ne.size < ae.length ? `${ne.size} of ${ae.length} alike` : `${ae.length} alike`;
    return {
      several: ae.length > 1,
      says: ae.length > 1 ? De : "Like one you have",
      twin: ae.length > 1 && ae.some((ht) => ht.twin) ? "and like one you have" : "",
      keeping: ze.length < ae.length ? `keeping ${ze.length ? xt(ze.length) : "none"}` : "",
      best: ze.length === 1 && ze[0] === pl(ae),
      all: ze.length === ae.length,
      none: !ze.length
    };
  }
  var Ze = bg();
  zt("keydown", ln, Ke), zt("pagehide", ln, de);
  var at = Qe(Ze);
  rl(at, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(ne) {
      b(O, ne, !0);
    },
    children: (ne, ae) => {
      var ze = ta(), De = Qe(ze);
      St(De, 17, () => e(C), ([ht, pt]) => ht, (ht, pt) => {
        var je = /* @__PURE__ */ Y(() => Zr(e(pt), 2));
        let Ie = () => e(je)[0], dt = () => e(je)[1];
        var vt = ta(), yt = Qe(vt);
        {
          var gt = (X) => {
            var we = rg();
            let Fe;
            var _e = f(we), Le = v(_e), $e = f(Le);
            D(
              (oe) => {
                Fe = Ve(we, 1, "menu", null, Fe, { on: e(c) === Ie() }), he(we, "aria-pressed", e(c) === Ie()), j(_e, `${Po[Ie()].label ?? ""} `), j($e, oe);
              },
              [() => xt(dt())]
            ), Z("click", we, () => re(Ie())), y(X, we);
          };
          G(yt, (X) => {
            (dt() || Ie() === "all" || Ie() === e(c)) && X(gt);
          });
        }
        y(ht, vt);
      }), y(ne, ze);
    },
    $$slots: { default: !0 }
  });
  var Ee = v(at, 2);
  let Te;
  var Xe = f(Ee);
  let Ye;
  St(Xe, 21, () => e(B), (ne) => ne.top, (ne, ae) => {
    var ze = ta(), De = Qe(ze);
    {
      var ht = (je) => {
        var Ie = cg();
        let dt;
        var vt = f(Ie);
        St(vt, 17, () => e(ae).panels, (gt) => gt.x, (gt, X) => {
          var we = lg();
          let Fe, _e;
          var Le = f(we);
          {
            var $e = (oe) => {
              const ye = /* @__PURE__ */ Y(() => xe(e(X)));
              var Be = og(), Ge = Qe(Be), et = f(Ge), tt = f(et), st = v(et, 2);
              {
                var kt = (mt) => {
                  var bt = un();
                  D((Et) => j(bt, Et), [
                    () => [e(ye).twin, e(ye).keeping].filter(Boolean).join(", ")
                  ]), y(mt, bt);
                };
                G(st, (mt) => {
                  e(X).w > 480 && mt(kt);
                });
              }
              var ft = v(Ge, 2);
              {
                var it = (mt) => {
                  var bt = sg(), Et = Qe(bt), Yt = v(Et, 2), It = v(Yt, 2);
                  D(() => {
                    Et.disabled = e(ye).best, Yt.disabled = e(ye).all, It.disabled = e(ye).none;
                  }), Z("click", Et, () => te(e(X).g)), Z("click", Yt, () => K(e(X).g, !0)), Z("click", It, () => K(e(X).g, !1)), y(mt, bt);
                };
                G(ft, (mt) => {
                  e(ye).several && mt(it);
                });
              }
              D(() => j(tt, e(ye).says)), y(oe, Be);
            };
            G(Le, (oe) => {
              e(X).label && oe($e);
            });
          }
          D(() => {
            Fe = Ve(we, 1, "panel svelte-1bn1j5r", null, Fe, { first: e(X).label, last: e(X).last }), _e = qt(we, "", _e, {
              left: `${e(X).x ?? ""}px`,
              width: `${e(X).w ?? ""}px`,
              height: `${e(X).h ?? ""}px`
            });
          }), y(gt, we);
        });
        var yt = v(vt, 2);
        St(yt, 17, () => e(ae).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, X) => {
          var we = ta(), Fe = Qe(we);
          {
            var _e = ($e) => {
              var oe = ig();
              let ye;
              var Be = f(oe);
              D(() => {
                ye = qt(oe, "", ye, {
                  left: `${e(X).x ?? ""}px`,
                  top: `${e(X).y ?? ""}px`,
                  width: `${e(X).w ?? ""}px`,
                  height: `${e(X).h ?? ""}px`
                }), he(Be, "src", `/t/${e(X).twin.s ?? ""}.webp?now`);
              }), y($e, oe);
            }, Le = ($e) => {
              const oe = /* @__PURE__ */ Y(() => e(u)[e(X).index]);
              {
                let ye = /* @__PURE__ */ Y(() => e(A).has(e(oe).s)), Be = /* @__PURE__ */ Y(() => e(g) && e(d) === e(X).index);
                Bv($e, {
                  get shot() {
                    return e(oe);
                  },
                  get box() {
                    return e(X);
                  },
                  get kept() {
                    return e(o)[e(oe).s];
                  },
                  get best() {
                    return e(ye);
                  },
                  get focused() {
                    return e(Be);
                  },
                  onopen: () => J(e(X).index),
                  onflip: () => ge([[e(oe), !e(o)[e(oe).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), b(d, e(X).index, !0), b(p, { x: Ge.clientX, y: Ge.clientY, shot: e(oe) });
                  }
                });
              }
            };
            G(Fe, ($e) => {
              e(X).twin ? $e(_e) : $e(Le, -1);
            });
          }
          y(gt, we);
        }), D(() => dt = qt(Ie, "", dt, {
          top: `${e(ae).top ?? ""}px`,
          height: `${e(ae).height ?? ""}px`
        })), y(je, Ie);
      }, pt = (je) => {
        var Ie = ug();
        let dt;
        var vt = f(Ie), yt = v(vt), gt = f(yt);
        D(
          (X, we) => {
            dt = qt(Ie, "", dt, { top: `${e(ae).top ?? ""}px` }), j(vt, `${X ?? ""} `), j(gt, we);
          },
          [
            () => Hl(e(ae).day),
            () => Ae(e(ae).indices)
          ]
        ), y(je, Ie);
      };
      G(De, (je) => {
        e(ae).tiles ? je(ht) : je(pt, -1);
      });
    }
    y(ne, ze);
  });
  var ut = v(Xe, 2);
  {
    var ot = (ne) => {
      var ae = dg(), ze = f(ae);
      D(() => j(ze, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(ne, ae);
    };
    G(ut, (ne) => {
      e(l) && !e(u).length && ne(ot);
    });
  }
  var Mt = v(Ee, 2);
  {
    var Ne = (ne) => {
      var ae = hg(), ze = f(ae);
      {
        var De = ($e) => {
          var oe = fg(), ye = f(oe);
          D(() => j(ye, e(i) || a())), y($e, oe);
        };
        G(ze, ($e) => {
          (e(i) || a()) && $e(De);
        });
      }
      var ht = v(ze, 2), pt = f(ht);
      let je;
      var Ie = v(f(pt)), dt = f(Ie), vt = v(Ie, 4);
      let yt;
      var gt = f(vt), X = v(pt, 2), we = v(X, 2), Fe = v(we, 2), _e = v(Fe, 2), Le = f(_e);
      bn(ht, ($e) => wn?.($e)), D(
        ($e, oe, ye) => {
          je = qt(pt, "", je, $e), j(dt, oe), yt = Ve(vt, 1, "svelte-1bn1j5r", null, yt, { some: e(F).discarding }), j(gt, ye), Fe.disabled = !e(_).length, _e.disabled = !e(l), j(Le, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${xt(e(s).length).length ?? ""}ch` }),
          () => xt(e(F).keeping),
          () => xt(e(F).discarding)
        ]
      ), Z("click", X, () => b(x, "cancel")), Z("click", we, () => b(x, "keys")), Z("click", Fe, U), Z("click", _e, () => b(x, "add")), y(ne, ae);
    };
    G(Mt, (ne) => {
      (e(l) || e(i)) && ne(Ne);
    });
  }
  var Je = v(Mt, 2);
  {
    var ce = (ne) => {
      {
        let ae = /* @__PURE__ */ Y(() => Me(e(p).shot));
        bi(ne, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(ae);
          },
          onclose: () => b(p, null)
        });
      }
    };
    G(Je, (ne) => {
      e(p) && ne(ce);
    });
  }
  var be = v(Je, 2);
  {
    var Re = (ne) => {
      const ae = /* @__PURE__ */ Y(() => e(N).get(e(u)[e(d)].g));
      {
        let ze = /* @__PURE__ */ Y(() => e(A).has(e(u)[e(d)].s));
        ag(ne, {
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
            return e(ze);
          },
          get group() {
            return e(ae);
          },
          ongo: (De) => Ce(e(d) + De),
          onflip: () => ge([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => te(e(u)[e(d)].g),
          onclose: () => b(m, !1)
        });
      }
    };
    G(be, (ne) => {
      e(m) && e(u)[e(d)] && ne(Re);
    });
  }
  var Ue = v(be, 2);
  {
    var lt = (ne) => {
      {
        let ae = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), ze = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}` : "Finish");
        gl(ne, {
          get title() {
            return e(ae);
          },
          get yes() {
            return e(ze);
          },
          onno: () => b(x, ""),
          onyes: async () => {
            b(x, ""), await ee, t.onadd();
          },
          children: (De, ht) => {
            var pt = vg(), je = f(pt);
            {
              var Ie = (we) => {
                var Fe = ac(), _e = f(Fe);
                D((Le) => j(_e, `${Le ?? ""} will be copied into the library.`), [() => Bn(e(F).bytes)]), y(we, Fe);
              };
              G(je, (we) => {
                e(S) && we(Ie);
              });
            }
            var dt = v(je, 2);
            {
              var vt = (we) => {
                var Fe = ac(), _e = f(Fe);
                D((Le) => j(_e, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => xt(e(F).discarding)]), y(we, Fe);
              };
              G(dt, (we) => {
                e(F).discarding && we(vt);
              });
            }
            var yt = v(dt, 2), gt = v(f(yt)), X = f(gt);
            D(
              (we) => {
                he(gt, "title", t.batch.source), j(X, we);
              },
              [() => al(t.batch.source)]
            ), y(De, pt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (ne) => {
      gl(ne, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ae, ze) => {
          var De = gg();
          y(ae, De);
        },
        $$slots: { default: !0 }
      });
    }, wt = (ne) => {
      gl(ne, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(x, ""),
        onyes: () => b(x, ""),
        children: (ae, ze) => {
          var De = _g(), ht = Qe(De);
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
              var yt = mg(), gt = Qe(yt);
              St(gt, 20, () => dt().split(" "), (Fe) => Fe, (Fe, _e) => {
                var Le = pg(), $e = f(Le);
                D(() => j($e, _e)), y(Fe, Le);
              });
              var X = v(gt, 2), we = f(X);
              D(() => j(we, vt())), y(pt, yt);
            }
          ), y(ae, De);
        },
        $$slots: { default: !0 }
      });
    };
    G(Ue, (ne) => {
      e(x) === "add" ? ne(lt) : e(x) === "cancel" ? ne(ct, 1) : e(x) === "keys" && ne(wt, 2);
    });
  }
  D(() => {
    Te = qt(Ee, "", Te, { "padding-top": `${e(O) + 30}px` }), Ye = qt(Xe, "", Ye, { height: `${e(z).height ?? ""}px` });
  }), xh("y", () => e(M), (ne) => b(M, ne, !0)), Ku("innerHeight", (ne) => b(P, ne, !0)), Z("pointermove", Xe, ke), Pr(Xe, "clientWidth", (ne) => b(k, ne)), y(n, Ze), Nt();
}
jt(["click", "pointermove"]);
var yg = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), xg = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), kg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), Sg = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Mg(n, t) {
  Lt(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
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
      var x = Sg(), _ = v(Qe(x), 2);
      St(
        _,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, C) => {
          var L = yg(), q = v(f(L), 2), W = f(q), de = f(W), re = v(W, 2), ee = f(re), fe = v(q, 2), ge = f(fe);
          D(
            (U, K) => {
              L.disabled = !!e(l), he(L, "title", e(C).path), j(de, e(C).label || "Card"), j(ee, `${U ?? ""} · ${K ?? ""} on it`), j(ge, e(l) === e(C).path ? "Starting…" : "Find new photos");
            },
            [
              () => al(e(C).path, 40),
              () => Bn(e(C).used)
            ]
          ), Z("click", L, () => g(e(C).path)), y(S, L);
        },
        (S) => {
          var C = xg(), L = f(C);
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
          var C = kg(), L = f(C);
          D(() => j(L, e(i) || a())), y(S, C);
        };
        G(B, (S) => {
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
      }), lo(M, () => e(r), (S) => b(r, S)), Z("click", P, d), y(h, x);
    },
    $$slots: { default: !0 }
  }), Nt();
}
jt(["click"]);
var Eg = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Tg = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ag = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Rg = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Pg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), zg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Og = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), Cg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Lg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ng = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ig(n, t) {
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Bn(x) : xt(x), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ Y(() => e(d) > 0.05 ? Jh(e(l).left) : ""), h = /* @__PURE__ */ Y(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), m = /* @__PURE__ */ Y(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ Y(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    mi(n, {
      get title() {
        return e(x);
      },
      children: (_, p) => {
        var k = Ng(), M = Qe(k), P = f(M), O = v(M, 2);
        {
          var N = (A) => {
            var z = Lg(), B = Qe(z);
            oo(B, () => e(i), (U) => {
              var K = Eg();
              let te;
              var J = f(K);
              let Me;
              D(
                (Ce) => {
                  te = Ve(K, 1, "track svelte-1p70u5a", null, te, { unknown: t.running && !e(d) }), he(K, "aria-label", a[e(o)[e(i)]]), he(K, "aria-valuenow", Ce), Me = qt(J, "", Me, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, K);
            });
            var F = v(B, 2), S = f(F), C = f(S), L = v(S, 2), q = f(L), W = v(F, 2);
            St(W, 22, () => e(o), (U) => U, (U, K, te) => {
              var J = Ag();
              let Me;
              var Ce = f(J), ie = f(Ce);
              {
                var ve = (Ke) => {
                  var pe = Tg();
                  y(Ke, pe);
                };
                G(ie, (Ke) => {
                  e(te) < e(i) && Ke(ve);
                });
              }
              var ke = v(Ce);
              D(() => {
                he(J, "aria-current", e(te) === e(i) ? "step" : void 0), Me = Ve(J, 1, "svelte-1p70u5a", null, Me, {
                  done: e(te) < e(i),
                  now: e(te) === e(i),
                  still: !t.running
                }), j(ke, ` ${a[K] ?? ""}`);
              }), y(U, J);
            });
            var de = v(W, 2);
            {
              var re = (U) => {
                var K = Pg(), te = f(K), J = f(te), Me = f(J), Ce = v(J), ie = f(Ce), ve = v(te, 2);
                St(ve, 17, () => e(h), ([ke, Ke]) => ke, (ke, Ke) => {
                  var pe = /* @__PURE__ */ Y(() => Zr(e(Ke), 2));
                  let Ae = () => e(pe)[0], le = () => e(pe)[1];
                  var xe = Rg(), Ze = f(xe), at = f(Ze), Ee = v(Ze), Te = f(Ee);
                  D(
                    (Xe) => {
                      Ve(xe, 1, el(Ae()), "svelte-1p70u5a"), j(at, Xe), j(Te, le());
                    },
                    [
                      () => t.batch?.files ? xt(t.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), y(ke, xe);
                }), D(
                  (ke, Ke) => {
                    j(Me, ke), j(ie, `found${Ke ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? xt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Bn(t.batch.bytes)}` : ""
                  ]
                ), y(U, K);
              };
              G(de, (U) => {
                e(s) || U(re);
              });
            }
            var ee = v(de, 2);
            {
              var fe = (U) => {
                var K = zg(), te = v(f(K), 2);
                Z("click", te, function(...J) {
                  t.onstop?.apply(this, J);
                }), y(U, K);
              }, ge = (U) => {
                var K = Cg(), te = f(K);
                let J;
                var Me = f(te), Ce = v(te, 2);
                {
                  var ie = (ke) => {
                    var Ke = Og();
                    Z("click", Ke, function(...pe) {
                      t.oncancel?.apply(this, pe);
                    }), y(ke, Ke);
                  };
                  G(Ce, (ke) => {
                    e(s) || ke(ie);
                  });
                }
                var ve = v(Ce, 2);
                D(
                  (ke) => {
                    J = Ve(te, 1, "svelte-1p70u5a", null, J, ke), j(Me, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), Z("click", ve, function(...ke) {
                  t.oncontinue?.apply(this, ke);
                }), y(U, K);
              };
              G(ee, (U) => {
                t.running ? U(fe) : U(ge, -1);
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
          G(O, (A) => {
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
var Dg = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), Fg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), jg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Bg(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Ht(localStorage.getItem(s)));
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
        wg(_, {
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
      var p = jg(), k = Qe(p);
      rl(k, {});
      var M = v(k, 2), P = f(M);
      {
        var O = (F) => {
          var S = Dg(), C = f(S);
          D(() => j(C, e(r) || "Loading…")), y(F, S);
        }, N = (F) => {
          var S = Fg();
          y(F, S);
        }, A = (F) => {
          {
            let S = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Mg(F, {
              onscan: (C) => u(() => ha.scan(C)),
              get error() {
                return e(S);
              }
            });
          }
        }, z = (F) => {
          Sv(F, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, B = (F) => {
          {
            let S = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), C = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Ig(F, {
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
        G(P, (F) => {
          e(a) === null ? F(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? F(A, 2) : e(i) === "done" && !e(a).running ? F(z, 3) : F(B, -1) : F(N, 1);
        });
      }
      y(_, p);
    };
    G(h, (_) => {
      e(i) === "review" && !e(a).running ? _(m) : _(x, -1);
    });
  }
  y(n, g), Nt();
}
class Hg {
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
const qg = /\(.+\)/, Yg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Ug extends Hg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = qg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Yg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Zf(s, "change", o)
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
function Wg(n) {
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
function Kg(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function ld(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Kg(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const yo = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = Gg(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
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
var Gg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Xg = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Vg(n, t) {
  Lt(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = Xg(), u = f(c);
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
    G(B, (q) => {
      e(i) ? q(F) : o() ? q(S, 1) : r() ? q(C, 2) : q(L, -1);
    });
  }
  D(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ve(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), j(N, e(i) ? "Counting…" : "Recount"), z = Ve(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), Z("click", O, function(...q) {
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
function Zg(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Jg(n, t, a) {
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
var Qg = /* @__PURE__ */ E('<span class="badge"> </span>'), $g = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), ep = /* @__PURE__ */ E('<button class="link">Name people</button>'), tp = /* @__PURE__ */ E('<button class="link">Clear</button>'), np = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), ap = /* @__PURE__ */ E('<span class="n"> </span>'), rp = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), sp = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), op = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), lp = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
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
  let c = /* @__PURE__ */ V(Ht(oc)), u = /* @__PURE__ */ V("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ Y(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: N }) => !O && N.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ Y(() => (e(g)?.options ?? []).filter((O) => e(h).every((N) => O.label.toLowerCase().includes(N))));
  function x(O) {
    b(c, oc = O, !0), b(u, "");
  }
  function _(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), b(u, ""));
  }
  var p = lp(), k = f(p);
  St(k, 23, a, (O) => O.name, (O, N, A, z) => {
    const B = /* @__PURE__ */ Y(() => d(e(N).name).length);
    var F = $g();
    let S;
    var C = f(F), L = f(C), q = v(C, 2);
    {
      var W = (de) => {
        var re = Qg(), ee = f(re);
        D(() => j(ee, e(B))), y(de, re);
      };
      G(q, (de) => {
        e(B) && de(W);
      });
    }
    D(
      (de) => {
        S = Ve(F, 1, "item kind svelte-19tg5h7", null, S, de), he(F, "aria-selected", e(N) === e(g)), he(F, "data-current", e(N) === e(g)), j(L, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(g),
          starts: i(e(A))
        })
      ]
    ), Z("click", F, () => x(e(N).name)), y(O, F);
  });
  var M = v(k, 2);
  {
    var P = (O) => {
      var N = op(), A = f(N), z = f(A), B = f(z), F = v(z, 2);
      {
        var S = (ee) => {
          var fe = ep();
          Z("click", fe, () => location.assign("/people")), y(ee, fe);
        };
        G(F, (ee) => {
          e(g).name === "person" && !mn && ee(S);
        });
      }
      var C = v(F, 2);
      {
        var L = (ee) => {
          var fe = tp();
          Z("click", fe, () => s()(e(g).name, [])), y(ee, fe);
        }, q = /* @__PURE__ */ Y(() => d(e(g).name).length);
        G(C, (ee) => {
          e(q) && ee(L);
        });
      }
      var W = v(A, 2);
      {
        var de = (ee) => {
          var fe = np();
          D(() => he(fe, "aria-label", `Search ${e(g).title ?? ""}`)), Z("keydown", fe, _), lo(fe, () => e(u), (ge) => b(u, ge)), y(ee, fe);
        };
        G(W, (ee) => {
          e(g).options.length > o && ee(de);
        });
      }
      var re = v(W, 2);
      St(
        re,
        21,
        () => e(m),
        (ee) => ee.value,
        (ee, fe) => {
          const ge = /* @__PURE__ */ Y(() => Zg(e(g), r(), e(fe).value));
          var U = rp();
          let K;
          var te = f(U), J = v(te, 2), Me = f(J), Ce = v(J, 2);
          {
            var ie = (ve) => {
              var ke = ap(), Ke = f(ke);
              D((pe) => j(Ke, pe), [() => xt(e(fe).count)]), y(ve, ke);
            };
            G(Ce, (ve) => {
              e(fe).count !== null && ve(ie);
            });
          }
          D(() => {
            K = Ve(U, 1, "item", null, K, { on: e(ge) }), he(U, "role", e(g).one ? "radio" : "checkbox"), he(U, "aria-checked", e(ge)), he(U, "title", e(fe).label), Ve(te, 1, el(e(g).one ? "tickmark" : "box")), j(Me, e(fe).label);
          }), Z("click", U, () => s()(e(g).name, Jg(e(g), r(), e(fe).value))), y(ee, U);
        },
        (ee) => {
          var fe = sp(), ge = f(fe);
          D((U) => j(ge, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(ee, fe);
        }
      ), D(() => {
        he(N, "aria-label", e(g).title), j(B, e(g).title), he(re, "role", e(g).one ? "radiogroup" : null), he(re, "aria-label", e(g).one ? e(g).title : null);
      }), y(O, N);
    };
    G(M, (O) => {
      e(g) && O(P);
    });
  }
  y(n, p), Nt();
}
jt(["click", "keydown"]);
const dd = "photolib.mix";
function ip(n, t) {
  return n[t.name] ?? t.start;
}
function cp(n, t, a) {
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
function up(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function dp() {
  try {
    const n = JSON.parse(localStorage.getItem(dd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function fp(n) {
  try {
    localStorage.setItem(dd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var hp = /* @__PURE__ */ E('<button class="link">Reset</button>'), vp = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), gp = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), pp = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function hd(n, t) {
  Lt(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(Ht({ ...r() }));
  const l = Vu((k) => s()(k), 220);
  Mh(() => l.now(Ci(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((k) => k.sliders));
  function c(k, M) {
    b(o, cp(e(o), k, M), !0), l(Ci(e(o)));
  }
  function u(k) {
    b(o, k, !0), l.now(k);
  }
  var d = pp(), g = f(d), h = v(f(g), 2), m = v(h, 2);
  {
    var x = (k) => {
      var M = hp();
      Z("click", M, () => u({})), y(k, M);
    }, _ = /* @__PURE__ */ Y(() => fd(e(o)));
    G(m, (k) => {
      e(_) && k(x);
    });
  }
  var p = v(g, 2);
  St(p, 21, a, (k) => k.title, (k, M) => {
    var P = gp(), O = f(P), N = f(O), A = v(O, 2);
    St(A, 17, () => e(M).sliders, (z) => z.name, (z, B) => {
      const F = /* @__PURE__ */ Y(() => ip(e(o), e(B)));
      var S = vp();
      let C;
      var L = f(S), q = f(L), W = v(L, 2);
      let de;
      var re = f(W);
      D(
        (ee) => {
          he(S, "title", e(B).about), C = Ve(S, 1, "svelte-1t49skv", null, C, { moved: e(B).name in e(o) }), j(q, e(B).label), de = qt(W, "", de, { "--at": (e(F) + 100) / 200 }), rr(re, e(F)), he(re, "aria-label", e(B).label), he(re, "aria-valuetext", ee);
        },
        [
          () => e(F) === 0 ? "Not counted" : `${Math.abs(e(F))}% ${e(F) < 0 ? "less" : "more"}`
        ]
      ), Z("input", re, (ee) => c(e(B), ee.currentTarget.valueAsNumber)), Z("dblclick", re, () => c(e(B), e(B).start)), y(z, S);
    }), D(() => j(N, e(M).title)), y(k, P);
  }), Z("click", h, () => u(up(e(i)))), y(n, d), Nt();
}
jt(["click", "input", "dblclick"]);
var mp = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ws(n, t) {
  Lt(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ V(null);
  hn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = mp();
  let o;
  var l = f(s);
  po(l, () => t.children), In(s, (i) => b(r, i), () => e(r)), bn(s, (i) => wn?.(i)), D(() => {
    he(s, "aria-label", t.label), o = qt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    _i?.apply(this, i);
  }), za(1, s, () => Ho, () => ({ duration: 180 })), za(2, s, () => Ho, () => ({ duration: 110 })), y(n, s), Nt();
}
jt(["keydown"]);
var _p = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), bp = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), wp = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), yp = /* @__PURE__ */ E("<!> <!>", 1), xp = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), kp = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function vd(n, t) {
  Lt(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(P) {
    const O = { ...t.stacking, ...P };
    r().photos > 0 ? b(c, O, !0) : o()(O);
  }
  function d(P) {
    P !== e(i) && u({ level: P === a().default ? null : P });
  }
  var g = kp(), h = f(g), m = v(f(h), 2);
  let x;
  var _ = v(h, 2);
  {
    var p = (P) => {
      var O = yp(), N = Qe(O);
      {
        var A = (F) => {
          var S = bp(), C = v(f(S), 2);
          St(C, 21, () => e(l), (W) => W.value, (W, de) => {
            var re = _p();
            let ee;
            var fe = f(re);
            D(() => {
              ee = Ve(re, 1, "segment", null, ee, { on: e(de).value === e(i) }), he(re, "aria-checked", e(de).value === e(i)), j(fe, e(de).label);
            }), Z("click", re, () => d(e(de).value)), y(W, re);
          });
          var L = v(C, 2), q = f(L);
          D((W) => j(q, W), [
            () => e(l).find((W) => W.value === e(i))?.hint ?? ""
          ]), y(F, S);
        };
        G(N, (F) => {
          e(l).length && F(A);
        });
      }
      var z = v(N, 2);
      {
        var B = (F) => {
          var S = wp();
          y(F, S);
        };
        G(z, (F) => {
          s() && F(B);
        });
      }
      y(P, O);
    };
    G(_, (P) => {
      t.stacking.on && P(p);
    });
  }
  var k = v(_, 2);
  {
    var M = (P) => {
      var O = xp(), N = f(O), A = f(N), z = v(N, 2), B = f(z), F = v(B, 2);
      D(
        (S) => j(A, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => xt(r().photos)]
      ), Z("click", B, () => b(c, null)), Z("click", F, () => {
        const S = e(c);
        b(c, null), o()(S);
      }), y(P, O);
    };
    G(k, (P) => {
      e(c) && P(M);
    });
  }
  D(() => {
    he(h, "aria-checked", t.stacking.on), x = Ve(m, 1, "switch", null, x, { on: t.stacking.on });
  }), Z("click", h, () => u({ on: !t.stacking.on })), y(n, g), Nt();
}
jt(["click"]);
const xn = 4, Is = 220, gd = 380, Uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, cc = 384, Sp = 0.9;
function Mp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= cc ? !1 : Math.max(t, a) * r >= cc * Sp;
}
const Ep = 3;
function pd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Uo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function sl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Si = 28, Xl = 34, Tp = 24, Wo = 28, md = 14, uc = 6, Ap = 2, Rp = 0.375, Pp = 0.95, zp = 2e-3, Op = 0.01, Cp = 0.12, Lp = 960, Np = 0.02, Ip = 800, Dp = 640, Fp = 1.5, jp = 3, Bp = [1, 0.9, 0.8, 0.7], _d = 76, dc = 48, zn = (n) => n.t ?? 0;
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
function Hp(n, t, a, r, s, o) {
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
function qp(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let _ = n, p; _ < t; _ = p) {
    for (p = _ + 1; p < t && !l(p); ) p++;
    (s || !l(_) || o(_, p) < a * Pp) && u.fill(1, _ - n, p - n);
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
        const z = zp + (p ? Op : Cp) * (1 - a / P);
        _ === t && !r ? O = 0 : !s && z < O && ([O, N] = [z, 1]);
      }
      s && !l(M) && i(M + 1, _) && (O += Np);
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
function Yp(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Mi, d = Hp(n, t, a, o, l, i), g = a <= Dp && c >= gd, h = g ? a * Fp : c / (1 + Rp * c / a), m = g ? a * jp : Ip, x = a <= Lp;
  let _ = t, p = t;
  for (; _ < u; ) {
    for (; p < u && d.wide(_, p) * h < a * uc; ) p++;
    const k = d.wide(_, p) * h < a * uc;
    if (k && !r) break;
    const M = qp(_, p, h, k, x, d);
    k || (M.length = Math.max(1, M.length - Ap));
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
    if (a = Up(n, h, a, r, g || s, o, l, i, c * Bp[u]), !g) return a;
  }
}
function Up(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + xn : 0;
  return Yp(t, a, r, s, (h, m, x, _ = !1) => {
    const p = [];
    for (let O = h; l && O < m; O++) {
      if (!Vl(t, O, l)) continue;
      const N = zr(t, O, l), z = O === 0 || zn(t[O]) !== zn(t[O - 1]) ? void 0 : zr(t, O - 1, l);
      p.push({ at: O, day: N, month: z === void 0 || N?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const k = zn(t[h]), M = k > 0 && (h === 0 || zn(t[h - 1]) !== k), P = (p.length && !i ? Xl + (h > 0 && !M ? Tp : 0) : 0) + (M ? _d : 0);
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
  const s = Wp(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + _d - dc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: dc }, ...s];
}
function Wp(n, t, a, r) {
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
function Kp(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function $s(n, t) {
  return Uo[n] ? Kp(t, Uo[n].steps.length) : [];
}
function Ei(n, t, a, r) {
  const { steps: s, lean: o } = Uo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + Ep * (u + 1) / t) };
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
function Gp() {
  const n = Number(localStorage.getItem(bd));
  return n >= co && n <= Ai ? n : Is;
}
function Xp(n) {
  return localStorage.setItem(bd, String(n)), n;
}
var Vp = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Zp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function hc(n, t) {
  Lt(t, !0);
  const a = (g, h = Kt, m = Kt, x = Kt, _ = Kt, p = Kt, k = Kt, M = Kt, P = Kt) => {
    const O = /* @__PURE__ */ Y(() => ao(t.size, h()));
    var N = Vp(), A = f(N), z = f(A);
    D(() => {
      he(N, "title", x()), he(N, "aria-label", m()), he(N, "aria-disabled", e(O) === null), he(z, "x", _()), he(z, "y", p()), he(z, "width", k()), he(z, "height", M()), he(z, "rx", P());
    }), Z("click", N, () => e(O) !== null && t.onzoom(e(O))), y(g, N);
  }, r = /* @__PURE__ */ Y(() => wd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const m = ao(t.size, h, Ti);
    m !== null && t.onzoom(m);
  }
  var o = Zp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), D(
    (g) => {
      c = qt(i, "", c, { "--at": e(r) / 100 }), he(u, "aria-valuetext", `${g ?? ""} pixels tall`), rr(u, e(r));
    },
    [() => ks(t.size)]
  ), Z("keydown", u, s), Z("input", u, (g) => t.onzoom(yd(g.currentTarget.valueAsNumber))), y(n, o), Nt();
}
jt(["click", "keydown", "input"]);
var Jp = /* @__PURE__ */ E('<span class="badge"> </span>'), Qp = /* @__PURE__ */ E("Filters<!>", 1), $p = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), e1 = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), t1 = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), n1 = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), a1 = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), r1 = /* @__PURE__ */ E("<div><!> <!></div>"), s1 = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), o1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), l1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), i1 = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), c1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), u1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), d1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), f1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), h1 = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), v1 = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), g1 = /* @__PURE__ */ E('<button class="menu go"> </button>'), p1 = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), m1 = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), _1 = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), b1 = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function w1(n, t) {
  Lt(t, !0);
  const a = (_e, Le = Kt, $e) => {
    let oe = /* @__PURE__ */ fo(() => $l($e?.(), !1));
    var ye = $p();
    let Be;
    var Ge = f(ye);
    {
      var et = (ft) => {
        var it = un();
        D(() => j(it, e(ve))), y(ft, it);
      }, tt = (ft) => {
        var it = un("Style");
        y(ft, it);
      }, st = (ft) => {
        var it = Qp(), mt = v(Qe(it));
        {
          var bt = (Et) => {
            var Yt = Jp(), It = f(Yt);
            D(() => j(It, e(ke))), y(Et, Yt);
          };
          G(mt, (Et) => {
            e(ke) && Et(bt);
          });
        }
        y(ft, it);
      }, kt = (ft) => {
        var it = un();
        D(() => j(it, i().on ? "Stacks" : "Stacks off")), y(ft, it);
      };
      G(Ge, (ft) => {
        Le() === "sort" ? ft(et) : Le() === "mix" ? ft(tt, 1) : Le() === "filters" ? ft(st, 2) : ft(kt, -1);
      });
    }
    D(() => {
      Be = Ve(ye, 1, "menu svelte-zne36e", null, Be, { open: e(ge) === Le(), on: e(oe) }), he(ye, "aria-expanded", e(ge) === Le());
    }), Z("click", ye, (ft) => Ee(Le(), ft)), y(_e, ye);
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
  }), q = se(t, "onstackthese", 3, null), W = se(t, "ontakeout", 3, null), de = se(t, "seeingOut", 3, !1), re = se(t, "fixing", 3, !1), ee = se(t, "ontriage", 3, () => {
  }), fe = se(t, "onsignout", 3, null), ge = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ V(null), K = /* @__PURE__ */ V(0), te = /* @__PURE__ */ V(null);
  const J = /* @__PURE__ */ Y(() => u() ?? c()), Me = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), Ce = /* @__PURE__ */ Y(() => id(r(), s())), ie = /* @__PURE__ */ Y(() => r()?.sorts ?? []), ve = /* @__PURE__ */ Y(() => e(ie).find((_e) => _e.value === o())?.label ?? o()), ke = /* @__PURE__ */ Y(() => Object.values(s()).reduce((_e, Le) => _e + Le.length, 0)), Ke = /* @__PURE__ */ Y(() => cd(e(Ce), s()));
  function pe(_e) {
    _()(_e.dimension, s()[_e.dimension].filter((Le) => Le !== _e.value));
  }
  let Ae = /* @__PURE__ */ V(!1);
  const le = /* @__PURE__ */ Y(() => e(ge) === "filters" ? e(Ae) : e(Ke).length > 0), xe = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ Y(() => Math.min(xe[e(ge)] ?? 0, e(K))), at = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(te)?.offsetLeft ?? 0) - 13, e(K) - e(Ze))));
  function Ee(_e, Le) {
    b(te, Le.currentTarget, !0), b(Ae, e(Ke).length > 0), b(ge, e(ge) === _e ? "" : _e, !0);
  }
  function Te() {
    b(ge, ""), e(te)?.focus({ preventScroll: !0 });
  }
  function Xe(_e) {
    _e.key === "Escape" && e(ge) && Te();
  }
  function Ye(_e) {
    e(ge) && !_e.target.closest(".popover, [aria-haspopup]") && b(ge, "");
  }
  function ut(_e) {
    e(ge) && !_e.target.closest(".popover, [aria-haspopup]") && b(ge, "");
  }
  Pt(() => {
    h()?.day, b(ge, "");
  }), hn(() => {
    const _e = new ResizeObserver(([Le]) => {
      const $e = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", $e + "px");
    });
    return _e.observe(e(U)), () => {
      _e.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = b1();
  zt("keydown", ln, Xe), zt("pointerdown", ln, Ye), zt("focusin", ln, ut);
  var Mt = Qe(ot), Ne = f(Mt), Je = f(Ne);
  let ce;
  var be = f(Je), Re = f(be), Ue = f(Re), lt = v(Re, 2), ct = f(lt), wt = v(lt, 2);
  {
    var ne = (_e) => {
      var Le = e1(), $e = v(Qe(Le), 2), oe = f($e), ye = v($e, 2), Be = f(ye);
      D(
        (Ge) => {
          j(oe, Ge), j(Be, e(Me) === 1 ? "stack" : "stacks");
        },
        [() => xt(e(Me))]
      ), y(_e, Le);
    };
    G(wt, (_e) => {
      e(Me) && _e(ne);
    });
  }
  bn(Je, (_e) => wn?.(_e));
  var ae = v(Ne, 2), ze = f(ae);
  let De;
  var ht = f(ze);
  {
    var pt = (_e) => {
      var Le = t1(), $e = Qe(Le), oe = f($e), ye = v($e, 2), Be = f(ye), Ge = v(Be, 2), et = f(Ge), tt = v(Ge, 2), st = v(ye, 2), kt = f(st);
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
      ), Z("click", oe, () => F()()), Z("click", Be, () => B()(h().previous)), Z("click", tt, () => B()(h().next)), y(_e, Le);
    }, je = (_e) => {
      var Le = s1(), $e = Qe(Le), oe = f($e);
      a(oe, () => "sort");
      var ye = v(oe, 2);
      {
        var Be = (It) => {
          {
            let Qt = /* @__PURE__ */ Y(() => fd(M()));
            a(It, () => "mix", () => e(Qt));
          }
        };
        G(ye, (It) => {
          k() && It(Be);
        });
      }
      var Ge = v(ye, 2);
      a(Ge, () => "filters", () => e(ke) > 0);
      var et = v(Ge, 2);
      a(et, () => "stacks", () => !i().on);
      var tt = v(et, 2);
      let st;
      var kt = v(tt, 2);
      {
        var ft = (It) => {
          var Qt = r1();
          let $t;
          var At = f(Qt);
          St(At, 17, () => e(Ke), (Gt) => Gt.dimension + " " + Gt.value, (Gt, kn) => {
            var Hn = n1(), Oa = f(Hn), la = f(Oa);
            D(() => {
              he(Hn, "title", `${e(kn).title ?? ""}: ${e(kn).label ?? ""}`), he(Hn, "aria-label", `Remove ${e(kn).title ?? ""}: ${e(kn).label ?? ""}`), j(la, e(kn).label);
            }), Z("click", Hn, () => pe(e(kn))), y(Gt, Hn);
          });
          var nn = v(At, 2);
          {
            var Gn = (Gt) => {
              var kn = a1();
              Z("click", kn, () => z()()), y(Gt, kn);
            };
            G(nn, (Gt) => {
              e(Ke).length > 1 && Gt(Gn);
            });
          }
          D(() => $t = Ve(Qt, 1, "chips svelte-zne36e", null, $t, { waiting: !e(le) })), y(It, Qt);
        };
        G(kt, (It) => {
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
      }), Z("click", tt, () => S()(!m())), Z("click", Et, (It) => Ee("more", It)), y(_e, Le);
    };
    G(ht, (_e) => {
      h() ? _e(pt) : _e(je, -1);
    });
  }
  bn(ze, (_e) => wn?.(_e));
  var Ie = v(ze, 2);
  {
    var dt = (_e) => {
      Ws(_e, {
        label: "Sort",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          var oe = c1(), ye = Qe(oe);
          St(ye, 23, () => e(ie), (et) => et.value, (et, tt, st) => {
            var kt = o1();
            let ft;
            var it = f(kt), mt = f(it);
            D(() => {
              ft = Ve(kt, 1, "item svelte-zne36e", null, ft, {
                pair: e(st) > 0 && e(st) % 2 === 0,
                on: e(tt).value === o()
              }), he(kt, "aria-checked", e(tt).value === o()), he(kt, "data-current", e(tt).value === o()), j(mt, e(tt).label);
            }), Z("click", kt, () => {
              p()(e(tt).value), Te();
            }), y(et, kt);
          });
          var Be = v(ye, 2);
          {
            var Ge = (et) => {
              var tt = i1(), st = v(f(tt), 2);
              St(st, 21, () => gi, (kt) => kt.value, (kt, ft) => {
                var it = l1();
                let mt;
                var bt = f(it);
                D(() => {
                  mt = Ve(it, 1, "segment", null, mt, { on: e(ft).value === l() }), he(it, "aria-checked", e(ft).value === l()), j(bt, e(ft).label);
                }), Z("click", it, () => O()(e(ft).value)), y(kt, it);
              }), y(et, tt);
            };
            G(Be, (et) => {
              l() !== null && et(Ge);
            });
          }
          y(Le, oe);
        },
        $$slots: { default: !0 }
      });
    }, vt = (_e) => {
      Ws(_e, {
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
    }, yt = (_e) => {
      Ws(_e, {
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
              return e(Ce);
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
    }, gt = (_e) => {
      Ws(_e, {
        label: "Stacks",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          {
            let oe = /* @__PURE__ */ Y(() => r()?.stacking), ye = /* @__PURE__ */ Y(() => !g() && c() !== null && c() === u());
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
                return e(ye);
              },
              get onstack() {
                return N();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, X = (_e) => {
      Ws(_e, {
        label: "More",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          var oe = f1(), ye = f(oe);
          {
            var Be = (et) => {
              var tt = u1();
              Z("click", tt, () => fe()()), y(et, tt);
            }, Ge = (et) => {
              var tt = d1(), st = Qe(tt), kt = v(st, 2), ft = v(kt, 2), it = v(ft, 2);
              Z("click", st, () => location.assign("/add")), Z("click", kt, () => location.assign("/people")), Z("click", ft, () => ee()()), Z("click", it, () => location.assign("/out")), y(et, tt);
            };
            G(ye, (et) => {
              fe() ? et(Be) : et(Ge, -1);
            });
          }
          y(Le, oe);
        },
        $$slots: { default: !0 }
      });
    };
    G(Ie, (_e) => {
      e(ge) === "sort" ? _e(dt) : e(ge) === "mix" && k() ? _e(vt, 1) : e(ge) === "filters" ? _e(yt, 2) : e(ge) === "stacks" ? _e(gt, 3) : e(ge) === "more" && _e(X, 4);
    });
  }
  In(Mt, (_e) => b(U, _e), () => e(U));
  var we = v(Mt, 2);
  {
    var Fe = (_e) => {
      var Le = _1(), $e = f(Le);
      {
        var oe = (Be) => {
          var Ge = p1(), et = Qe(Ge), tt = f(et), st = f(tt), kt = v(tt, 2), ft = f(kt), it = v(kt, 2);
          {
            var mt = (At) => {
              var nn = h1(), Gn = v(Qe(nn), 2), Gt = f(Gn), kn = v(Gn, 2), Hn = f(kn);
              D(
                (Oa) => {
                  j(Gt, Oa), j(Hn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => xt(x().stacks)]
              ), y(At, nn);
            };
            G(it, (At) => {
              x().stacks && At(mt);
            });
          }
          var bt = v(et, 2);
          {
            var Et = (At) => {
              var nn = v1();
              D(() => nn.disabled = re()), Z("click", nn, () => q()()), y(At, nn);
            };
            G(bt, (At) => {
              q() && At(Et);
            });
          }
          var Yt = v(bt, 2);
          {
            var It = (At) => {
              var nn = g1(), Gn = f(nn);
              D(() => {
                nn.disabled = re(), j(Gn, de() ? "Put back" : "Take out");
              }), Z("click", nn, () => W()()), y(At, nn);
            };
            G(Yt, (At) => {
              W() && At(It);
            });
          }
          var Qt = v(Yt, 2), $t = v(Qt, 2);
          D(
            (At) => {
              j(st, At), j(ft, x().photos === 1 ? "photo" : "photos");
            },
            [() => xt(x().photos)]
          ), Z("click", Qt, () => C()()), Z("click", $t, () => L()()), y(Be, Ge);
        }, ye = (Be) => {
          var Ge = m1(), et = v(Qe(Ge), 2);
          Z("click", et, () => S()(!1)), y(Be, Ge);
        };
        G($e, (Be) => {
          x().photos ? Be(oe) : Be(ye, -1);
        });
      }
      bn(Le, (Be) => wn?.(Be)), za(1, Le, () => qo, () => ({ duration: 180 })), za(2, Le, () => qo, () => ({ duration: 120 })), y(_e, Le);
    };
    G(we, (_e) => {
      m() && !h() && _e(Fe);
    });
  }
  D(
    (_e) => {
      ce = Ve(Je, 1, "glass lifts tally svelte-zne36e", null, ce, { paired: i().on, loading: g() }), he(Je, "aria-busy", g()), j(Ue, _e), j(ct, e(J) === 1 ? "photo" : "photos"), De = Ve(ze, 1, "glass lifts bar svelte-zne36e", null, De, { chipped: e(le) });
    },
    [() => e(J) === null ? "…" : xt(e(J))]
  ), Pr(ae, "clientWidth", (_e) => b(K, _e)), y(n, ot), Nt();
}
jt(["click"]);
function y1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function x1(n, { delay: t = 0, duration: a = 400, easing: r = y1, axis: s = "y" } = {}) {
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
var k1 = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var r = k1(), s = f(r);
  D(() => he(s, "d", a[t.name])), y(n, r);
}
var S1 = /* @__PURE__ */ E('<span class="n"> </span>'), M1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), E1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), T1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), A1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function R1(n, t) {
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
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = A1(), c = f(i);
  St(c, 21, () => e(r), (g) => g.edge, (g, h) => {
    var m = M1();
    let x;
    var _ = f(m), p = f(_), k = v(p), M = f(k), P = v(_, 2);
    {
      var O = (N) => {
        var A = S1(), z = f(A);
        D((B) => j(z, B), [() => Bn(e(h).bytes)]), y(N, A);
      };
      G(P, (N) => {
        e(h).bytes && N(O);
      });
    }
    D(() => {
      x = Ve(m, 1, "item svelte-1rx2grp", null, x, { on: e(h).edge === t.keeping.level }), he(m, "aria-checked", e(h).edge === t.keeping.level), j(p, e(h).name), j(M, e(h).hint);
    }), Z("click", m, () => e(h).edge !== t.keeping.level && t.onkeep(e(h).edge)), y(g, m);
  });
  var u = v(c, 2);
  {
    var d = (g) => {
      var h = T1(), m = f(h);
      {
        var x = (k) => {
          var M = E1(), P = f(M);
          let O;
          D(() => O = qt(P, "", O, { width: `${e(s) * 100}%` })), y(k, M);
        };
        G(m, (k) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && k(x);
        });
      }
      var _ = v(m, 2), p = f(_);
      D(() => j(p, e(l))), y(g, h);
    };
    G(u, (g) => {
      t.keeping.level && e(l) && g(d);
    });
  }
  y(n, i), Nt();
}
jt(["click"]);
var P1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function ds(n, t) {
  Lt(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ V(null);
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
  var o = P1();
  let l;
  var i = f(o);
  po(i, () => t.children), In(o, (c) => b(r, c), () => e(r)), bn(o, (c) => wn?.(c)), D(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), he(o, "aria-label", t.label);
  }), Z("keydown", o, function(...c) {
    _i?.apply(this, c);
  }), za(1, o, () => s, () => ({ duration: 240 })), za(2, o, () => s, () => ({ duration: 120 })), y(n, o), Nt();
}
jt(["keydown"]);
var z1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function O1(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ Y(() => wd(t.size) / 100);
  function s(_) {
    const p = ao(t.size, _);
    p !== null && t.onzoom(p);
  }
  function o(_) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    p && (_.preventDefault(), _.stopPropagation(), s(p));
  }
  var l = z1();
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
  ), Z("click", u, () => s(-1)), Z("input", h, (_) => t.onzoom(yd(_.currentTarget.valueAsNumber))), Z("keydown", h, o), Z("pointerdown", h, () => b(a, !0)), Z("pointerup", h, () => b(a, !1)), zt("pointercancel", h, () => b(a, !1)), Z("change", h, () => b(a, !1)), Z("click", m, () => s(1)), y(n, l), Nt();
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
  var l = N1(), i = f(l);
  Ss(i, {
    get name() {
      return t();
    }
  }), D(() => {
    he(l, "aria-label", a()), l.disabled = e(o);
  }), Z("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, vc = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = F1();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = D1();
    let u;
    var d = f(c);
    D(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), he(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), Z("click", c, () => s()(e(i).value)), y(l, c);
  }), D(() => he(o, "aria-label", t())), y(n, o);
};
var C1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), L1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), N1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), I1 = /* @__PURE__ */ E("<!> <!> <!>", 1), D1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), F1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), j1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), B1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), H1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), q1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), Y1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), U1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), W1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), K1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), G1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), X1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), V1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Z1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), J1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), Q1 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), $1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), em = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), tm = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), nm = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), am = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), rm = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), sm = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), om = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), lm = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function im(n, t) {
  Lt(t, !0);
  const a = (oe, ye = Kt, Be = Kt, Ge = Kt, et) => {
    let tt = /* @__PURE__ */ fo(() => $l(et?.(), 0));
    var st = L1();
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
        var Et = C1(), Yt = f(Et);
        D(() => j(Yt, e(tt))), y(bt, Et);
      };
      G(it, (bt) => {
        e(tt) && bt(mt);
      });
    }
    D(() => {
      kt = Ve(st, 1, "tool svelte-cmxzsd", null, kt, { on: e(K) === ye() }), he(st, "aria-label", Ge()), he(st, "aria-expanded", e(K) === ye());
    }), Z("click", st, (bt) => Ye(ye(), bt)), y(oe, st);
  }, r = (oe) => {
    var ye = I1(), Be = Qe(ye);
    a(Be, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = v(Be, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var et = v(Ge, 2);
    fs(et, () => e(Ce) === "dark" ? "sun" : "moon", () => e(Ce) === "dark" ? "White background" : "Black background", () => () => b(Ce, xi(e(Ce) === "dark" ? "light" : "dark"), !0)), y(oe, ye);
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
  }), q = se(t, "onstackthese", 3, null), W = se(t, "ontakeout", 3, null), de = se(t, "seeingOut", 3, !1), re = se(t, "fixing", 3, !1), ee = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), fe = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ge = se(t, "onkeep", 3, () => {
  }), U = se(t, "onlookkeep", 3, () => {
  }), K = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), te = /* @__PURE__ */ V(0), J = null, Me = /* @__PURE__ */ V(null), Ce = /* @__PURE__ */ V(Ht(yi())), ie = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const ve = /* @__PURE__ */ Y(() => d() ?? u()), ke = /* @__PURE__ */ Y(() => c().on ? g() ?? 0 : 0), Ke = /* @__PURE__ */ Y(() => id(s(), o())), pe = /* @__PURE__ */ Y(() => cd(e(Ke), o())), Ae = /* @__PURE__ */ Y(() => x() && !m()), le = (oe, ye) => `${xt(oe)} ${oe === 1 ? ye : ye + "s"}`, xe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ze = /* @__PURE__ */ Y(() => s()?.sorts ?? []), at = /* @__PURE__ */ Y(() => e(Ze).flatMap((oe, ye) => ye % 2 ? [] : [
    {
      name: xe[oe.value] ?? oe.label,
      ways: e(Ze).slice(ye, ye + 2)
    }
  ])), Ee = /* @__PURE__ */ Y(() => e(at).find(({ ways: oe }) => oe.some((ye) => ye.value === l()))), Te = /* @__PURE__ */ Y(() => e(Ze).find((oe) => oe.value === l())?.label ?? "");
  function Xe(oe) {
    p()(oe.dimension, o()[oe.dimension].filter((ye) => ye !== oe.value));
  }
  function Ye(oe, ye) {
    J = ye.currentTarget;
    const { left: Be, width: Ge } = J.getBoundingClientRect();
    b(te, Be + Ge / 2), b(K, e(K) === oe ? "" : oe, !0);
  }
  Pt(() => e(K) ? io(() => b(K, "")) : void 0), Pt(() => e(Ae) && !e(K) ? io(() => C()(!1)) : void 0);
  function ut(oe) {
    oe.key !== "Escape" || !e(K) || (b(K, ""), J?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(ie) && ee()(), b(ie, !e(ie));
  }
  Pt(() => {
    if (!e(ie)) return;
    const oe = setTimeout(() => b(ie, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function Mt(oe) {
    oe.target.closest(".out") || b(ie, !1), !(!e(K) || oe.target.closest(".popover, .pill, .corner")) && (oe.preventDefault(), oe.stopPropagation(), b(K, ""));
  }
  Pt(() => {
    m()?.day, e(Ae), b(K, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(K) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  hn(() => {
    const oe = document.documentElement.style, ye = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${e(Me).offsetHeight}px - var(--header-top))`));
    ye.observe(e(Me));
    for (const [Be, Ge] of Object.entries(Ne)) oe.setProperty(Be, Ge);
    return () => {
      ye.disconnect();
      for (const Be in Ne) oe.removeProperty(Be);
    };
  });
  var Je = lm();
  zt("keydown", ln, ut), zt("click", ln, Mt, !0);
  var ce = Qe(Je), be = f(ce);
  let Re;
  var Ue = f(be), lt = v(be, 2), ct = f(lt), wt = v(lt, 2);
  {
    var ne = (oe) => {
      var ye = j1();
      let Be;
      var Ge = f(ye);
      Ss(Ge, { name: "keep" }), D(() => {
        Be = Ve(ye, 1, "corner svelte-cmxzsd", null, Be, { away: e(ie) }), he(ye, "aria-expanded", e(K) === "keep");
      }), Z("click", ye, (et) => Ye("keep", et)), y(oe, ye);
    };
    G(wt, (oe) => {
      fe() && !m() && oe(ne);
    });
  }
  var ae = v(wt, 2);
  {
    var ze = (oe) => {
      var ye = B1();
      let Be;
      var Ge = f(ye);
      Ss(Ge, { name: "out" }), D(() => {
        Be = Ve(ye, 1, "out svelte-cmxzsd", null, Be, { open: e(ie) }), he(ye, "aria-expanded", e(ie));
      }), Z("click", ye, ot), y(oe, ye);
    };
    G(ae, (oe) => {
      ee() && !m() && oe(ze);
    });
  }
  var De = v(ae, 2);
  {
    var ht = (oe) => {
      var ye = q1();
      St(ye, 21, () => e(pe), (Be) => Be.dimension + " " + Be.value, (Be, Ge) => {
        var et = H1(), tt = f(et), st = f(tt);
        D(() => {
          he(et, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), j(st, e(Ge).label);
        }), Z("click", et, () => Xe(e(Ge))), y(Be, et);
      }), y(oe, ye);
    };
    G(De, (oe) => {
      e(pe).length && !m() && oe(ht);
    });
  }
  In(ce, (oe) => b(Me, oe), () => e(Me));
  var pt = v(ce, 2);
  let je;
  var Ie = f(pt);
  {
    var dt = (oe) => {
      var ye = V1(), Be = Qe(ye);
      fs(Be, () => "close", () => "Stop selecting", () => () => C()(!1));
      var Ge = v(Be, 2), et = f(Ge);
      {
        var tt = (it) => {
          var mt = U1(), bt = Qe(mt), Et = f(bt), Yt = v(bt, 2);
          {
            var It = (Qt) => {
              var $t = Y1(), At = f($t);
              D((nn) => j(At, nn), [() => le(_().stacks, "stack")]), y(Qt, $t);
            };
            G(Yt, (Qt) => {
              _().stacks && Qt(It);
            });
          }
          D((Qt) => j(Et, Qt), [() => le(_().photos, "photo")]), y(it, mt);
        }, st = (it) => {
          var mt = W1();
          y(it, mt);
        };
        G(et, (it) => {
          _().photos ? it(tt) : it(st, -1);
        });
      }
      var kt = v(Ge, 2);
      {
        var ft = (it) => {
          var mt = X1(), bt = Qe(mt), Et = v(bt, 2);
          {
            var Yt = ($t) => {
              var At = K1();
              D(() => At.disabled = re()), Z("click", At, () => q()()), y($t, At);
            };
            G(Et, ($t) => {
              q() && $t(Yt);
            });
          }
          var It = v(Et, 2);
          {
            var Qt = ($t) => {
              var At = G1(), nn = f(At);
              D(() => {
                At.disabled = re(), j(nn, de() ? "Put back" : "Take out");
              }), Z("click", At, () => W()()), y($t, At);
            };
            G(It, ($t) => {
              W() && $t(Qt);
            });
          }
          Z("click", bt, () => L()()), y(it, mt);
        };
        G(kt, (it) => {
          _().photos && it(ft);
        });
      }
      y(oe, ye);
    }, vt = (oe) => {
      var ye = Z1(), Be = Qe(ye);
      fs(Be, () => "close", () => "Back to all photos", () => () => S()());
      var Ge = v(Be, 2);
      fs(Ge, () => "back", () => "Previous day", () => () => F()(m().previous), () => !m().previous);
      var et = v(Ge, 2);
      fs(et, () => "next", () => "Next day", () => () => F()(m().next), () => !m().next);
      var tt = v(et, 2);
      r(tt), y(oe, ye);
    }, yt = (oe) => {
      var ye = J1(), Be = Qe(ye);
      a(Be, () => "filters", () => "filter", () => "Filters", () => e(pe).length);
      var Ge = v(Be, 2);
      a(Ge, () => "sort", () => "sort", () => "Sort");
      var et = v(Ge, 2);
      {
        var tt = (ft) => {
          a(ft, () => "mix", () => "mix", () => "Style");
        };
        G(et, (ft) => {
          M() && ft(tt);
        });
      }
      var st = v(et, 2);
      r(st);
      var kt = v(st, 2);
      fs(kt, () => "select", () => "Select", () => () => C()(!0)), y(oe, ye);
    };
    G(Ie, (oe) => {
      e(Ae) ? oe(dt) : m() ? oe(vt, 1) : oe(yt, -1);
    });
  }
  bn(pt, (oe) => wn?.(oe));
  var gt = v(pt, 2);
  {
    var X = (oe) => {
      ds(oe, {
        label: "Filters",
        get from() {
          return e(te);
        },
        children: (ye, Be) => {
          var Ge = $1(), et = Qe(Ge), tt = v(f(et), 2);
          {
            var st = (it) => {
              var mt = Q1(), bt = Qe(mt), Et = f(bt), Yt = v(bt, 2);
              D((It) => j(Et, It), [
                () => e(ve) === null ? "" : le(e(ve), "photo")
              ]), Z("click", Yt, () => B()()), y(it, mt);
            };
            G(tt, (it) => {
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
          }), y(ye, Ge);
        },
        $$slots: { default: !0 }
      });
    }, we = (oe) => {
      ds(oe, {
        label: "Sort",
        get from() {
          return e(te);
        },
        children: (ye, Be) => {
          var Ge = am(), et = v(Qe(Ge), 2), tt = f(et);
          St(tt, 21, () => e(at), (mt) => mt.name, (mt, bt) => {
            var Et = em();
            let Yt;
            var It = f(Et), Qt = f(It);
            D(() => {
              Yt = Ve(Et, 1, "item svelte-cmxzsd", null, Yt, { on: e(bt) === e(Ee) }), he(Et, "aria-checked", e(bt) === e(Ee)), j(Qt, e(bt).name);
            }), Z("click", Et, () => e(bt) !== e(Ee) && k()(e(bt).ways[0].value)), y(mt, Et);
          });
          var st = v(tt, 2);
          {
            var kt = (mt) => {
              var bt = tm(), Et = f(bt);
              vc(Et, () => "Order", () => e(Ee).ways, l, k), y(mt, bt);
            };
            G(st, (mt) => {
              e(Ee) && mt(kt);
            });
          }
          var ft = v(st, 2);
          {
            var it = (mt) => {
              var bt = nm(), Et = v(f(bt), 2);
              vc(Et, () => "Dates", () => gi, i, N), za(3, bt, () => x1, () => ({ duration: 200 })), y(mt, bt);
            };
            G(ft, (mt) => {
              i() !== null && mt(it);
            });
          }
          y(ye, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (oe) => {
      ds(oe, {
        label: "Style",
        get from() {
          return e(te);
        },
        children: (ye, Be) => {
          var Ge = rm(), et = f(Ge);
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
          }), y(ye, Ge);
        },
        $$slots: { default: !0 }
      });
    }, _e = (oe) => {
      ds(oe, {
        label: "Stacks",
        get from() {
          return e(te);
        },
        children: (ye, Be) => {
          var Ge = sm(), et = f(Ge);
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
          y(ye, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Le = (oe) => {
      ds(oe, {
        label: "Keep on this phone",
        get from() {
          return e(te);
        },
        children: (ye, Be) => {
          var Ge = om(), et = v(Qe(Ge), 2);
          R1(et, {
            get keeping() {
              return fe();
            },
            get onkeep() {
              return ge();
            },
            get onlook() {
              return U();
            }
          }), y(ye, Ge);
        },
        $$slots: { default: !0 }
      });
    }, $e = (oe) => {
      ds(oe, {
        label: "Zoom",
        get from() {
          return e(te);
        },
        slim: !0,
        children: (ye, Be) => {
          O1(ye, {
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
    G(gt, (oe) => {
      e(K) === "filters" ? oe(X) : e(K) === "sort" ? oe(we, 1) : e(K) === "mix" && M() ? oe(Fe, 2) : e(K) === "stacks" ? oe(_e, 3) : e(K) === "keep" && fe() ? oe(Le, 4) : e(K) === "zoom" && oe($e, 5);
    });
  }
  D(
    (oe, ye) => {
      he(be, "aria-busy", h()), Re = Ve(be, 1, "svelte-cmxzsd", null, Re, { loading: h() }), j(Ue, oe), j(ct, ye), je = Ve(pt, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Ae) });
    },
    [
      () => m() ? lr(m().day, "short") : e(ve) === null ? "Photos" : le(e(ve), "photo"),
      () => [
        m() ? e(ve) !== null && le(e(ve), "photo") : e(Te),
        e(ke) > 0 && le(e(ke), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, Je), Nt();
}
jt(["click"]);
function cm(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Ri = "index.json", um = /^pictures-(\d+|full)$/, Pi = () => navigator.storage.getDirectory();
async function dm() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Pi()).keys()
  ) {
    const a = um.exec(t)?.[1];
    a && n.push(Rh(a));
  }
  return n;
}
async function fm(n, { create: t = !1 } = {}) {
  const a = await (await Pi()).getDirectoryHandle(`pictures-${di(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Ri)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const hm = async (n) => (await Pi()).removeEntry(`pictures-${di(n)}`, { recursive: !0 });
class xd extends Error {
}
async function kd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new xd("could not be written", { cause: r });
  }
}
const vm = kd, gc = (n, t) => kd(n, Ri, JSON.stringify(t));
async function gm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Ri && t.add(a);
  return t;
}
async function pm(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Sd = "photos.keep", bl = "photos.keep.views", mm = 4, _m = 3e4, bm = 5 * 6e4, wm = 3e3, ym = 3e7, Ks = () => Math.max(0, Number(localStorage.getItem(Sd)) || 0), xm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Gs extends Error {
}
function km({ onState: n, onSaid: t, views: a }) {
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
    const L = Ch(await C.json());
    return u({ offers: Lh(L) }), L;
  }
  function p(S = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: C } = s;
    c = !1;
    const L = () => navigator.locks.request("keep", { signal: C }, () => k(C, S));
    return o = o.then(L).catch((q) => {
      if (C.aborted) return;
      const W = q instanceof xd;
      u({ state: W ? "full" : q instanceof Gs ? "wifi" : "offline" }), !W && !(q instanceof Gs) && (i = setTimeout(() => p(S), _m));
    }), o;
  }
  async function k(S, C) {
    if (S.aborted) return;
    const L = Ks();
    u({ level: L });
    for (const K of await dm()) K > L && await hm(K);
    if (h(), !L) return u({ state: "", done: 0, total: 0 });
    const q = await _(S), W = [];
    let de = 0, re = 0;
    for (const { edge: K, bytes: te, photos: J } of q) {
      if (K > L || !J.length) continue;
      const { folder: Me, packs: Ce } = await fm(K, { create: !0 }), ie = await gm(Me), { good: ve, missing: ke } = Oh(J, Ce.filter(({ name: Ae }) => ie.has(Ae)));
      for (const { name: Ae } of ve) ie.delete(Ae);
      await pm(Me, ie), ve.length < Ce.length && await gc(Me, ve);
      const Ke = { folder: Me, packs: ve }, pe = te / J.length;
      re += te, de += pe * (J.length - ke.length);
      for (const Ae of zh(ke, Ph(K))) W.push({ size: Ke, edge: K, list: Ae, each: pe });
    }
    if (h(), S.aborted) return;
    const ee = re - de, fe = new Set(W.map(({ size: K }) => K));
    let ge = performance.now();
    if (u({ done: de, total: re, state: W.length ? "working" : "kept" }), d()) {
      if (W.length) throw new Gs();
      c = A(C);
      return;
    }
    const U = ee > ym ? await B() : null;
    try {
      await z(S, C);
      const K = new AbortController(), te = AbortSignal.any([S, K.signal]), J = async () => {
        for (let ie; !te.aborted && (ie = W.shift()); ) {
          if (d()) throw new Gs();
          if (Ks() !== L) return void p();
          await O(ie, te), de += ie.each * ie.list.length, te.aborted || u({ done: de }), !(performance.now() - ge < wm) && (ge = performance.now(), await M(ie.size));
        }
      };
      let Me = null;
      const Ce = (ie) => {
        Me ??= ie, K.abort();
      };
      await Promise.all(Array.from({ length: mm }, () => J().catch(Ce)));
      for (const ie of fe) await M(ie).catch(() => {
      });
      if (Me) throw Me;
    } finally {
      U?.release().catch(() => {
      });
    }
    S.aborted || u({ state: "kept", done: re });
  }
  async function M({ folder: S, packs: C }) {
    await gc(S, C), h();
  }
  let P = 0;
  async function O({ edge: S, size: C, list: L }, q) {
    const W = await fetch(`/many/${di(S)}/${L.join(",")}`, { signal: q });
    if (!W.ok) throw new Error(`/many ${W.status}`);
    const de = new Uint8Array(await W.arrayBuffer()), re = cm(de);
    if (re.length !== L.length) throw new Error("/many was cut short");
    const ee = re.flatMap((ge, U) => ge ? [{ s: L[U], bytes: de.subarray(...ge) }] : []);
    if (!ee.length || q.aborted) return;
    const fe = `${Date.now().toString(36)}-${P++}`;
    await vm(C.folder, fe, new Blob(ee.map(({ bytes: ge }) => ge))), C.packs.push({ name: fe, ids: ee.map(({ s: ge }) => ge), sizes: ee.map(({ bytes: ge }) => ge.length) });
  }
  const N = (S) => `${S} ${JSON.stringify(a().map((C) => C(null)))}`, A = (S) => !!S && localStorage.getItem(bl) !== N(S);
  async function z(S, C) {
    if (!A(C)) return;
    const L = N(C);
    for (const q of a())
      for (let W = null; ; ) {
        if (d()) throw new Gs();
        const de = await fetch(q(W), { signal: S, priority: "low", headers: { [Th]: "1" } });
        if (!de.ok) throw new Error(`the lists ${de.status}`);
        if (W = (await de.json()).next, !W) break;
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
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > bm) && x();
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
      return localStorage.setItem(Sd, String(S)), localStorage.removeItem(bl), S && navigator.storage?.persist?.(), u({ level: S, state: S ? "working" : "" }), g() && S ? x() : p();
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
const Sm = [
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
], pc = "That photo is no longer in the library.", mc = "The file for that photo is not where it should be.", Mm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": pc,
  "/api/reveal 404": pc,
  "/api/reveal 403": mc,
  "/api/reveal 409": mc
};
function Em(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Sm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Mm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Tm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Am(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Tm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = Rm(n), h = n.clientWidth / a.width / g, m = n.clientHeight / a.height / g, x = t.left + t.width * u, _ = t.top + t.height * d, p = a.left + a.width * u, k = a.top + a.height * d, M = (x - p) * h, P = (_ - k) * m, O = t.width / a.width, N = t.height / a.height;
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
function Rm(n) {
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
const Pm = 0.92;
async function zm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Pm : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Om = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, Cm = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Lm = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Nm = /* @__PURE__ */ Dn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Im = /* @__PURE__ */ Dn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), Dm = /* @__PURE__ */ Dn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Fm = /* @__PURE__ */ E('<span class="n svelte-90l7ri"> </span>'), jm = /* @__PURE__ */ E('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Bm = /* @__PURE__ */ E('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Hm(n, t) {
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
  var g = Bm();
  let h;
  var m = f(g);
  let x;
  var _ = f(m);
  {
    var p = (k) => {
      var M = jm(), P = Qe(M);
      let O;
      var N = v(f(P));
      {
        var A = (de) => {
          var re = Nm();
          he(re, "stroke-dasharray", c);
          let ee;
          D(() => ee = qt(re, "", ee, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(de, re);
        };
        G(N, (de) => {
          a() !== "failed" && de(A);
        });
      }
      var z = v(N);
      {
        var B = (de) => {
          var re = Im();
          y(de, re);
        };
        G(z, (de) => {
          e(u) && de(B);
        });
      }
      var F = v(z);
      {
        var S = (de) => {
          var re = Dm();
          y(de, re);
        };
        G(F, (de) => {
          a() === "failed" && de(S);
        });
      }
      var C = v(P, 2), L = f(C), q = v(C, 2);
      {
        var W = (de) => {
          var re = Fm(), ee = f(re);
          D((fe) => j(ee, fe), [() => Cm(s())]), y(de, re);
        };
        G(q, (de) => {
          a() === "full" && de(W);
        });
      }
      D(() => {
        O = Ve(P, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), j(L, e(d));
      }), y(k, M);
    };
    G(_, (k) => {
      o() && k(p);
    });
  }
  bn(m, (k) => wn?.(k)), D(() => {
    h = qt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ve(m, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), y(n, g), Nt();
}
function qm(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Ym(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Um(n) {
  return { action: "remove", photos: [n.s] };
}
function Wm(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Km(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Gm = 25;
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
  for (let d = 0; d < Gm && r < s; d++) {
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
function Xm(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Yr = { scale: 1, x: 0, y: 0 }, Vm = 8, Zm = 2, Jm = 2e-3, Qm = 0.01, $m = 33, e0 = (n, t, a) => Math.max(Vm, Zm * t / (Math.max(n.w, n.h, 1) * a)), t0 = 2.5, n0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? $m : 1) * (a && Math.abs(n) < 50 ? Qm : Jm));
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
function a0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return eo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const r0 = 8, s0 = 300, o0 = 40, l0 = 60;
function i0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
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
      if (Math.hypot(p - l.x, k - l.y) < r0) return;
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
      M - c.at < l0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const P = u !== null && M - u.at < s0 && Math.hypot(p - u.x, k - u.y) < o0;
    u = P ? null : { x: p, y: k, at: M }, r({ x: p, y: k }, P);
  }
  function x({ pointerId: _ }) {
    s.delete(_), i = !0, o = d();
  }
  return { down: g, move: h, up: m, cancel: x, moved: () => i };
}
const wl = (n) => {
  var t = c0();
  y(n, t);
};
var c0 = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), u0 = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), d0 = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), f0 = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), h0 = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), v0 = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), g0 = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), p0 = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), m0 = /* @__PURE__ */ E("<div><!> <!></div>"), _0 = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), b0 = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), w0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), y0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), x0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), k0 = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), S0 = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function M0(n, t) {
  Lt(t, !0);
  const a = (Q, Pe = Kt, qe = Kt, Tt = Kt) => {
    var Ot = d0(), Bt = Qe(Ot), an = v(Bt, 2);
    let jn;
    var Za = v(an, 2);
    {
      var br = (Qn) => {
        var rn = u0();
        D(() => he(rn, "src", e(Ze))), zt("load", rn, (dn) => {
          const Sn = (
            /** @type {HTMLImageElement} */
            dn.currentTarget
          );
          Sn.classList.add("loaded"), b(pe, Math.max(Sn.naturalWidth, Sn.naturalHeight), !0), b(xe, Om(Sn.naturalWidth, Sn.naturalHeight, Xu));
        }), zt("error", rn, Fe), y(Qn, rn);
      };
      G(Za, (Qn) => {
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
        () => ({ loaded: e(de).has(Pe().id) })
      ]
    ), zt("load", an, () => b(de, new Set(e(de)).add(Pe().id), !0)), y(Q, Ot);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), g = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), m = se(t, "back", 3, !1), x = se(t, "forward", 3, !1), _ = se(t, "onstep", 3, () => {
  }), p = se(t, "onreveal", 3, null), k = se(t, "ontakeout", 3, null), M = se(t, "seeingOut", 3, !1), P = se(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ V(Ht(document.documentElement.clientWidth)), N = /* @__PURE__ */ V(Ht(document.documentElement.clientHeight));
  const A = 84, z = 44, B = /* @__PURE__ */ Y(() => e(O) < 640), F = /* @__PURE__ */ Y(() => e(B) ? 64 : 28), S = /* @__PURE__ */ Y(() => e(B) ? 12 : 72), C = /* @__PURE__ */ Y(() => r().length > 1), L = /* @__PURE__ */ Y(() => e(C) ? `${r().length} photos in this stack` : "One photo"), q = /* @__PURE__ */ Y(() => r().findIndex((Q) => Q.id === s()));
  let W = /* @__PURE__ */ V(null), de = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Set()));
  const re = /* @__PURE__ */ Y(() => Math.max(0, e(O) - e(S) * 2)), ee = /* @__PURE__ */ Y(() => Math.max(0, e(N) - e(F) - A)), fe = /* @__PURE__ */ Y(() => bc(r(), e(re), e(ee)));
  let ge = /* @__PURE__ */ V(null);
  const U = /* @__PURE__ */ Y(() => Xm(r(), e(ge))), K = /* @__PURE__ */ Y(() => e(fe).map((Q, Pe) => Pe === e(U) ? bc([r()[Pe]], e(re), e(ee))[0] : Q)), te = /* @__PURE__ */ Y(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), J = /* @__PURE__ */ Y(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(q))]), Me = 200, Ce = 500, ie = /* @__PURE__ */ Y(() => e(C) ? e(U) : 0);
  let ve = /* @__PURE__ */ V(Yr), ke = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ke = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), pe = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Ae = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), le = /* @__PURE__ */ V(null), xe = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ze = /* @__PURE__ */ V(null), at = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ee = /* @__PURE__ */ Y(() => ({ w: e(O), h: e(N) })), Te = (Q) => ({
    ...e(K)[Q],
    x: e(K)[Q].x + e(S),
    y: e(K)[Q].y + e(F)
  });
  function Xe(Q) {
    e(ie) < 0 || e(Gt) || (Q.preventDefault(), !e(Ae) && (it(), nn(), Ye(n0(Q), { x: Q.clientX, y: Q.clientY })));
  }
  function Ye(Q, Pe) {
    const qe = Te(e(ie)), Tt = e0(qe, e(Ie) === e(le) ? e(pe) : 0, devicePixelRatio);
    b(ve, a0(e(ve), Q, Pe, qe, e(Ee), Tt)), e(Ie) === e(le) && e(xe).state === "failed" && performance.now() - we > gt && si(X);
  }
  const ut = 300, ot = 300;
  let Mt = 1, Ne = null, Je = !1, ce = 0, be = 0, Re = 0, Ue = !1, lt = !1, ct = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const wt = i0({
    onpinch(Q, Pe, qe, Tt) {
      if (e(Gt) || e(ke) > 1.01) return;
      if (e(ie) >= 0) {
        const an = Te(e(ie)), jn = Ne && {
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
      e(ie) >= 0 && e(ke) <= 1.01 && b(ve, eo(e(ve), Q, Pe, Te(e(ie)), e(Ee)));
    },
    onthrow(Q, Pe) {
      if (e(ie) < 0 || e(ve).scale <= 1 || et()) return;
      let qe = performance.now();
      const Tt = (Ot) => {
        const Bt = Math.min(Math.max(Ot - qe, 0), 32);
        if (qe = Ot, Re = 0, e(ie) < 0 || e(Gt)) return;
        const an = e(ve);
        if (b(ve, eo(e(ve), Q * Bt, Pe * Bt, Te(e(ie)), e(Ee))), Bt && e(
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
      !Pe || e(ie) < 0 || e(Gt) || e(ke) > 1.01 || (ce = performance.now() + ut, it(), b(ct, !et()), e(ve).scale > 1 ? b(ve, Yr) : Ye(t0, Q));
    }
  });
  function ne() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(be);
  }
  function ae(Q) {
    Q.target.closest(".lane, .actions, .tools") || (Ue = Re !== 0, ne(), b(ct, !1), Mt = 1, Ne = null, Je = !Q.target.closest(".frame"), wt.down(Q));
  }
  function ze(Q) {
    if (Q.pointerType !== "touch") return je();
    wt.up(Q), (wt.moved() || Ue) && (ce = performance.now() + ut);
  }
  function De(Q, Pe) {
    performance.now() < ce || (Q !== e(U) ? Et(Q, Pe.detail === 0) : lt && Pe.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(U) >= 0 && !e(Gt) && Yt(), ut)) : Yt());
  }
  function ht(Q) {
    e(ve).scale <= 1 || b(Ae, { x: Q.clientX, y: Q.clientY, gone: !1 }, !0);
  }
  function pt(Q) {
    if (!e(Ae)) return;
    const [Pe, qe] = [Q.clientX - e(Ae).x, Q.clientY - e(Ae).y];
    !e(Ae).gone && Math.hypot(Pe, qe) < 4 || (b(ve, eo(e(ve), Pe, qe, Te(e(ie)), e(Ee))), b(Ae, { x: Q.clientX, y: Q.clientY, gone: !0 }, !0));
  }
  function je() {
    if (e(Ae)?.gone) {
      const Q = (Pe) => Pe.stopPropagation();
      window.addEventListener("click", Q, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Q, { capture: !0 }));
    }
    b(Ae, null);
  }
  const Ie = /* @__PURE__ */ Y(() => r()[e(ie)]?.id);
  Pt(() => {
    e(Ie), b(ve, Yr), b(Ae, null), b(ct, !1), ne(), fn(() => e(xe).state) === "loading" && b(le, null);
  });
  function dt({ x: Q, y: Pe }) {
    const qe = (Tt) => {
      const Ot = Te(Tt);
      return Math.hypot(Ot.x + Ot.w / 2 - Q, Ot.y + Ot.h / 2 - Pe);
    };
    return r().reduce((Tt, Ot, Bt) => qe(Bt) < qe(Tt) ? Bt : Tt, 0);
  }
  const vt = () => !mn || Lm(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), yt = /* @__PURE__ */ Y(() => {
    const Q = e(ve).scale * e(ke);
    if (e(Gt) || Q <= 1.01 && (e(ie) < 0 || !vt())) return null;
    const { x: Pe, y: qe } = e(Ke), Tt = window.visualViewport, Ot = e(ie) < 0 ? dt({ x: Pe + Tt.width / 2, y: qe + Tt.height / 2 }) : e(ie);
    return e(K)[Ot] && Ih(Math.max(e(K)[Ot].w, e(K)[Ot].h) * devicePixelRatio * Q) ? r()[Ot].id : null;
  });
  Pt(() => {
    const Q = e(yt) ?? (e(ie) >= 0 && !e(Gt) && vt() ? e(Ie) : null);
    if (!Q) return;
    const Pe = setTimeout(() => b(le, Q, !0), e(yt) ? Me : Ce);
    return () => clearTimeout(Pe);
  }), Pt(() => {
    e(yt) && b(at, e(yt), !0);
  });
  const gt = 1e3;
  let X = /* @__PURE__ */ V(0), we = 0;
  function Fe() {
    we = performance.now(), b(xe, { state: "failed" });
  }
  Pt(() => {
    e(X);
    const Q = e(le), Pe = fn(() => r().find((Ot) => Ot.id === Q)?.s);
    if (b(pe, 0), b(xe, { state: null }), !Pe) return;
    const qe = new AbortController();
    let Tt = null;
    return b(xe, { state: "loading", share: null }), zm(Dh(Pe), (Ot) => !qe.signal.aborted && b(xe, { state: "loading", share: Ot }), qe.signal).then((Ot) => {
      qe.signal.aborted || (Ot ? b(Ze, Tt = URL.createObjectURL(Ot), !0) : b(xe, { state: "most" }));
    }).catch(() => qe.signal.aborted || Fe()), () => {
      qe.abort(), b(Ze, null), Tt && URL.revokeObjectURL(Tt);
    };
  }), hn(() => {
    const Q = window.visualViewport, Pe = () => {
      e(ke) !== Q.scale && nn(), b(ke, Q.scale, !0), b(Ke, { x: Q.offsetLeft, y: Q.offsetTop });
    };
    Pe();
    for (const qe of ["resize", "scroll"]) Q.addEventListener(qe, Pe);
    return () => {
      for (const qe of ["resize", "scroll"]) Q.removeEventListener(qe, Pe);
    };
  });
  function _e(Q, Pe, qe) {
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
  let Le = window.scrollY, $e = /* @__PURE__ */ V(0);
  Pt(() => {
    o(), Le = window.scrollY;
  });
  let oe = /* @__PURE__ */ V(null);
  const ye = /* @__PURE__ */ Y(() => e(J)?.id);
  Pt(() => {
    const Q = e(ye);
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
  let tt = /* @__PURE__ */ V(null), st = null, kt = 0;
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
    }, Bt = ft(Q)?.animate({ transform: [wc(Ot, e(K)[Q]) ?? "none", "none"] }, {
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
  let $t = /* @__PURE__ */ V(!1), At = 0;
  function nn() {
    b($t, !1), clearTimeout(At), At = setTimeout(() => b($t, !0), Qt);
  }
  const Gn = 220;
  let Gt = /* @__PURE__ */ V(!1), kn = 0;
  const Hn = 2400, Oa = /* @__PURE__ */ Y(() => e(xe).state !== null && e(xe).state !== "loading");
  let la = /* @__PURE__ */ V(!1);
  Pt(() => {
    if (!e(Oa)) return;
    b(la, !0);
    const Q = setTimeout(() => b(la, !1), Hn);
    return () => {
      clearTimeout(Q), b(la, !1);
    };
  });
  const Ca = /* @__PURE__ */ Y(() => e(xe).state !== null && e(ve).scale * e(ke) > 1.01 && !e(Gt) && (e(ie) < 0 || e(Ie) === e(le)) && (!e(Oa) || e(la) || !e($t)));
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
      if (lt = Q.pointerType === "touch", lt) return ae(Q);
      Q.target.closest(".frame.near") && ht(Q), Q.target.closest(".frame, .lane, .actions") || Xn();
    }
  }
  hn(() => io(Xn)), Pt(() => e(U) >= 0 ? io(() => !e(Gt) && Yt()) : void 0), hn(() => (e(W)?.focus(), nn(), () => {
    st?.cancel(), ne(), clearTimeout(At), clearTimeout(kn);
  }));
  var qn = S0();
  zt("keydown", ln, Ds), zt("pointerdown", ln, Or), zt("pointermove", ln, (Q) => (nn(), Q.pointerType === "touch" ? wt.move(Q) : pt(Q))), zt("pointerup", ln, ze), zt("pointercancel", ln, (Q) => (wt.cancel(Q), je()));
  let hr, vr;
  var Fn = f(qn);
  let gr, Cr;
  St(Fn, 31, r, (Q) => Q.id, (Q, Pe, qe) => {
    var Tt = m0();
    let Ot, Bt;
    var an = f(Tt);
    {
      var jn = (rn) => {
        var dn = f0(), Sn = f(dn);
        a(Sn, () => e(Pe), () => e(K)[e(qe)], () => e(qe) === e(q)), D(() => he(dn, "aria-label", e(qe) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(q) ? ", the cover" : ""}`)), Z("click", dn, (Ja) => De(e(qe), Ja)), y(rn, dn);
      }, Za = (rn) => {
        var dn = h0(), Sn = f(dn);
        a(Sn, () => e(Pe), () => e(K)[e(qe)], () => !0), y(rn, dn);
      };
      G(an, (rn) => {
        e(C) ? rn(jn) : rn(Za, -1);
      });
    }
    var br = v(an, 2);
    {
      var Qn = (rn) => {
        var dn = p0();
        let Sn;
        var Ja = f(dn);
        {
          var os = (ca) => {
            var w = v0(), T = f(w);
            wl(T), y(ca, w);
          }, ls = (ca) => {
            var w = g0(), T = f(w);
            wl(T), Z("click", w, () => d()("cover", e(Pe))), y(ca, w);
          };
          G(Ja, (ca) => {
            e(qe) === e(q) ? ca(os) : ca(ls, -1);
          });
        }
        var is = v(Ja, 2);
        D(() => Sn = Ve(dn, 1, "tools svelte-5g1i2z", null, Sn, {
          small: e(K)[e(qe)].w < 264,
          tiny: e(K)[e(qe)].w < 130
        })), Z("click", is, () => d()("remove", e(Pe))), y(rn, dn);
      };
      G(br, (rn) => {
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
          near: e(qe) === e(ie) && e(ve).scale > 1,
          eased: e(qe) === e(ie) && e(ct),
          held: e(qe) === e(ie) && e(Ae) !== null,
          flies: e(qe) === e(q) || l().has(e(Pe).id) || e(Gt) && e(qe) === e(U)
        }),
        () => ({
          left: `${e(K)[e(qe)].x ?? ""}px`,
          top: `${e(K)[e(qe)].y ?? ""}px`,
          width: `${e(K)[e(qe)].w ?? ""}px`,
          height: `${e(K)[e(qe)].h ?? ""}px`,
          "--flight": _e(e(Pe), e(K)[e(qe)], e(qe)),
          scale: e(qe) === e(ie) && e(ve).scale > 1 ? e(ve).scale : null,
          translate: e(qe) === e(ie) && e(ve).scale > 1 ? `${e(ve).x}px ${e(ve).y}px` : null
        })
      ]
    ), fh(Tt, () => Am, () => ({ duration: e(U) >= 0 || et() ? 0 : 220 })), y(Q, Tt);
  });
  var ya = v(Fn, 2);
  let He;
  var xa = f(ya);
  {
    var Fs = (Q) => {
      var Pe = _0(), qe = f(Pe);
      D(() => j(qe, e(te))), y(Q, Pe);
    };
    G(xa, (Q) => {
      e(C) && Q(Fs);
    });
  }
  var Lr = v(xa, 2), pr = f(Lr), Vn = v(Lr, 2);
  {
    var Nr = (Q) => {
      var Pe = b0(), qe = Qe(Pe);
      let Tt;
      var Ot = f(qe);
      wl(Ot);
      var Bt = v(Ot, 1, !0), an = v(qe, 2), jn = f(an);
      D(() => {
        Tt = Ve(qe, 1, "crown svelte-5g1i2z", null, Tt, { on: e(U) === e(q) }), he(qe, "aria-disabled", e(U) === e(q)), j(Bt, e(U) === e(q) ? "Cover" : "Make cover"), j(jn, e(B) ? "Take out" : "Take out of stack");
      }), Z("click", qe, () => e(U) !== e(q) && d()("cover", e(J))), Z("click", an, () => d()("remove", e(J))), y(Q, Pe);
    }, rs = (Q) => {
      var Pe = w0(), qe = v(f(Pe)), Tt = f(qe);
      D(
        (Ot) => {
          Pe.disabled = !e(oe)?.day, j(Tt, Ot);
        },
        [() => e(oe)?.day ? xt(e(oe).count) : ""]
      ), Z("click", Pe, () => c()(s())), y(Q, Pe);
    };
    G(Vn, (Q) => {
      e(U) >= 0 && u() ? Q(Nr) : c() && Q(rs, 1);
    });
  }
  var Ka = v(Vn, 2);
  {
    var ss = (Q) => {
      var Pe = y0();
      D(() => he(Pe, "title", e(C) && e(U) < 0 ? "Show the cover in its folder" : null)), Z("click", Pe, () => p()(e(J))), y(Q, Pe);
    };
    G(Ka, (Q) => {
      p() && !(e(B) && e(U) >= 0) && Q(ss);
    });
  }
  var Ir = v(Ka, 2);
  {
    var Dr = (Q) => {
      var Pe = x0(), qe = f(Pe);
      D(() => j(qe, M() ? "Put back" : "Take out")), Z("click", Pe, () => k()(e(J))), y(Q, Pe);
    };
    G(Ir, (Q) => {
      k() && (!e(C) || e(U) >= 0) && Q(Dr);
    });
  }
  var Ga = v(Ir, 2);
  {
    var Fr = (Q) => {
      var Pe = k0(), qe = f(Pe);
      D(() => j(qe, e(C) ? "Reset stack" : "Put back in stack")), Z("click", Pe, () => d()("reset")), y(Q, Pe);
    }, js = /* @__PURE__ */ Y(() => e(U) < 0 && u() && (e(C) || Km(u())));
    G(Ga, (Q) => {
      e(js) && Q(Fr);
    });
  }
  bn(ya, (Q) => wn?.(Q));
  var jr = v(ya, 2);
  Hm(jr, Sh(() => e(xe), {
    get shown() {
      return e(Ca);
    },
    get corner() {
      return e(Ke);
    },
    get pinch() {
      return e(ke);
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
        "touch-action": e(ke) > 1.01 ? "auto" : "none"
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
  ), zt("wheel", qn, Xe), Z("click", Zn, () => wa(-1)), Z("click", Ut, () => wa(1)), Z("click", ia, Xn), Pr(qn, "clientWidth", (Q) => b(O, Q)), Pr(qn, "clientHeight", (Q) => b(N, Q)), y(n, qn), Nt();
}
jt(["click"]);
var E0 = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), T0 = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), A0 = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), R0 = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function P0(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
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
  var l = R0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var m = E0(), x = f(m);
      D(() => j(x, e(s))), y(h, m);
    }, g = (h) => {
      var m = ta(), x = Qe(m);
      {
        var _ = (k) => {
          var M = T0(), P = f(M);
          D(
            (O) => j(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, M);
        }, p = (k) => {
          var M = A0(), P = f(M), O = f(P), N = v(P, 2), A = f(N);
          D(
            (z) => {
              j(O, z), j(A, e(a).command);
            },
            [() => xt(e(a).worklist)]
          ), y(k, M);
        };
        G(x, (k) => {
          e(a).worklist === 0 ? k(_) : k(p, -1);
        });
      }
      y(h, m);
    };
    G(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  D(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), y(n, l), Nt();
}
jt(["click"]);
var z0 = /* @__PURE__ */ E("<button> </button>"), O0 = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), C0 = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), L0 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), N0 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), I0 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), D0 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), F0 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), j0 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), B0 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function H0(n, t) {
  Lt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((J) => J.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const J = await Zt.rebuildStatus();
      b(r, J, !0), b(o, null), J.state === "done" && J.started_at !== e(i) && (b(i, J.started_at, !0), t.oncomplete?.());
    } catch (J) {
      b(o, String(J), !0);
    }
  }
  hn(() => {
    g();
  }), Pt(() => {
    if (!e(c)) return;
    const J = setInterval(g, 700);
    return () => clearInterval(J);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(r, await Zt.rebuild(), !0);
    } catch (J) {
      b(o, String(J), !0);
    }
  }
  var m = B0(), x = Qe(m), _ = f(x), p = f(_), k = v(_, 2);
  {
    var M = (J) => {
      var Me = z0();
      let Ce;
      var ie = f(Me);
      D(() => {
        Ce = Ve(Me, 1, "link svelte-1xjbga", null, Ce, { bad: e(r).state === "failed" }), j(ie, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", Me, () => b(s, !0)), y(J, Me);
    };
    G(k, (J) => {
      e(r) && e(r).state !== "idle" && J(M);
    });
  }
  var P = v(x, 2), O = f(P), N = f(O), A = f(N), z = v(N, 2);
  {
    var B = (J) => {
      var Me = O0(), Ce = f(Me);
      D(() => j(Ce, e(o))), y(J, Me);
    };
    G(z, (J) => {
      e(o) && J(B);
    });
  }
  var F = v(z, 2), S = f(F);
  {
    var C = (J) => {
      var Me = un();
      D(() => j(Me, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(J, Me);
    }, L = (J) => {
      var Me = un("The grid now matches your rules.");
      y(J, Me);
    }, q = (J) => {
      var Me = un("This can take a few minutes. You can close this and it carries on.");
      y(J, Me);
    };
    G(S, (J) => {
      e(r)?.state === "failed" ? J(C) : e(r)?.state === "done" ? J(L, 1) : e(c) && J(q, 2);
    });
  }
  var W = v(F, 2);
  {
    var de = (J) => {
      var Me = C0(), Ce = f(Me);
      D(() => j(Ce, e(r).error)), y(J, Me);
    };
    G(W, (J) => {
      e(r)?.state === "failed" && J(de);
    });
  }
  var re = v(W, 2);
  St(re, 21, () => e(r)?.steps ?? [], Ea, (J, Me) => {
    var Ce = F0(), ie = f(Ce), ve = f(ie), ke = f(ve);
    {
      var Ke = (ut) => {
        var ot = L0();
        y(ut, ot);
      }, pe = (ut) => {
        var ot = N0();
        y(ut, ot);
      }, Ae = (ut) => {
        var ot = I0();
        D(() => he(ot, "r", e(Me).state === "running" ? 4 : 2)), y(ut, ot);
      };
      G(ke, (ut) => {
        e(Me).state === "done" ? ut(Ke) : e(Me).state === "failed" ? ut(pe, 1) : ut(Ae, -1);
      });
    }
    var le = v(ie, 2), xe = f(le), Ze = v(xe), at = f(Ze), Ee = v(le, 2), Te = f(Ee), Xe = v(Ee, 2);
    {
      var Ye = (ut) => {
        var ot = D0(), Mt = v(f(ot), 2), Ne = f(Mt);
        D(
          (Je) => {
            ot.open = e(Me).state === "failed", j(Ne, Je);
          },
          [() => e(Me).log.join(`
`)]
        ), y(ut, ot);
      };
      G(Xe, (ut) => {
        e(Me).log.length && ut(Ye);
      });
    }
    D(() => {
      Ve(Ce, 1, el(e(Me).state), "svelte-1xjbga"), j(xe, a[e(Me).name] ?? e(Me).name), j(at, `, ${e(Me).state ?? ""}`), j(Te, e(Me).seconds === null ? "" : e(Me).seconds + " s");
    }), y(J, Ce);
  });
  var ee = v(re, 2);
  {
    var fe = (J) => {
      var Me = j0(), Ce = v(f(Me), 6), ie = f(Ce);
      D(() => j(ie, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(J, Me);
    };
    G(ee, (J) => {
      e(u) && J(fe);
    });
  }
  var ge = v(ee, 2), U = f(ge), K = f(U), te = v(U, 2);
  ti(te), In(P, (J) => b(l, J), () => e(l)), D(() => {
    _.disabled = e(c), j(p, e(c) ? "Applying…" : "Apply to grid"), j(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", _, h), zt("close", P, () => b(s, !1)), Z("click", P, (J) => J.target === e(l) && b(s, !1)), Z("click", te, () => b(s, !1)), y(n, m), Nt();
}
jt(["click"]);
var q0 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), xc = /* @__PURE__ */ E("<option> </option>"), Y0 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), U0 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function W0(n, t) {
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
      var N = q0(), A = f(N), z = f(A), B = v(A, 2);
      D((F) => j(z, `Showing ${F ?? ""}.`), [() => Yo(a()).toLowerCase()]), Z("click", B, function(...F) {
        t.onclear?.apply(this, F);
      }), y(O, N);
    }, P = (O) => {
      var N = U0(), A = f(N), z = f(A), B = f(z);
      B.value = B.__value = "exclude";
      var F = v(B);
      F.value = F.__value = "include";
      var S;
      wo(z);
      var C = v(z, 2);
      St(C, 21, () => l, Ea, (pe, Ae) => {
        var le = xc(), xe = f(le), Ze = {};
        D(() => {
          j(xe, c[e(Ae)]), Ze !== (Ze = e(Ae)) && (le.value = (le.__value = e(Ae)) ?? "");
        }), y(pe, le);
      });
      var L;
      wo(C);
      var q = v(C, 2);
      St(q, 21, () => e(g), Ea, (pe, Ae) => {
        var le = xc(), xe = f(le), Ze = {};
        D(() => {
          j(xe, u[e(Ae)]), Ze !== (Ze = e(Ae)) && (le.value = (le.__value = e(Ae)) ?? "");
        }), y(pe, le);
      });
      var W;
      wo(q);
      var de = v(q, 2);
      {
        var re = (pe) => {
          var Ae = Y0();
          D(() => rr(Ae, a().value ?? "")), Z("input", Ae, (le) => _("value", le.currentTarget.value)), y(pe, Ae);
        };
        G(de, (pe) => {
          e(h) && pe(re);
        });
      }
      var ee = v(de, 2), fe = f(ee);
      fe.value = fe.__value = "end";
      var ge = v(fe);
      ge.value = ge.__value = "0";
      var U;
      wo(ee);
      var K = v(A, 2), te = f(K), J = f(te), Me = f(J), Ce = v(J, 2), ie = f(Ce), ve = v(te, 2), ke = f(ve), Ke = v(ve, 2);
      D(
        (pe, Ae, le) => {
          S !== (S = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", Js(z, a().decision ?? "exclude")), L !== (L = a().column) && (C.value = (C.__value = a().column) ?? "", Js(C, a().column)), W !== (W = a().op) && (q.value = (q.__value = a().op) ?? "", Js(q, a().op)), U !== (U = pe) && (ee.value = (ee.__value = pe) ?? "", Js(ee, pe)), j(Me, e(x)), he(Ce, "title", Ae), j(ie, le), ve.disabled = r(), j(ke, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Wg(a()),
          () => Yo(a())
        ]
      ), Z("change", z, (pe) => _("decision", pe.currentTarget.value)), Z("change", C, (pe) => _("column", pe.currentTarget.value)), Z("change", q, (pe) => _("op", pe.currentTarget.value)), Z("change", ee, (pe) => _("at", pe.currentTarget.value)), Z("click", ve, function(...pe) {
        t.onconfirm?.apply(this, pe);
      }), Z("click", Ke, function(...pe) {
        t.onclear?.apply(this, pe);
      }), y(O, N);
    };
    G(k, (O) => {
      a() && t.screen.rule === !1 ? O(M) : a() && O(P, 1);
    });
  }
  y(n, p), Nt();
}
jt(["click", "change", "input"]);
var K0 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), G0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), X0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), V0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Z0(n, t) {
  Lt(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = V0(), l = f(o), i = v(f(l));
  {
    var c = (_) => {
      var p = K0(), k = f(p);
      D(() => j(k, a().length)), y(_, p);
    };
    G(i, (_) => {
      a().length && _(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  St(h, 19, a, (_) => _.id, (_, p, k) => {
    var M = G0(), P = f(M), O = f(P), N = v(P, 2), A = f(N), z = v(N, 2);
    let B;
    var F = f(z), S = v(z, 2), C = f(S), L = v(S, 2), q = f(L), W = v(q, 2), de = v(W, 2);
    D(
      (re, ee, fe) => {
        j(O, e(k) + 1), he(N, "title", e(p).predicate), j(A, re), B = Ve(z, 1, "dec svelte-aof9c2", null, B, { exclude: e(p).decision === "exclude" }), j(F, e(p).decision === "exclude" ? "Exclude" : "Keep"), j(C, `${ee ?? ""} files · ${fe ?? ""}`), q.disabled = s() || e(k) === 0, he(q, "aria-label", `Move rule ${e(k) + 1} up`), W.disabled = s() || e(k) === a().length - 1, he(W, "aria-label", `Move rule ${e(k) + 1} down`), de.disabled = s(), he(de, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Yo(e(p).term),
        () => xt(e(p).paths),
        () => Bn(e(p).bytes)
      ]
    ), Z("click", q, () => t.onmove(e(p), e(k) - 1)), Z("click", W, () => t.onmove(e(p), e(k) + 1)), Z("click", de, () => t.ondelete(e(p))), y(_, M);
  });
  var m = v(h, 2);
  {
    var x = (_) => {
      var p = X0(), k = v(f(p), 6), M = f(k);
      D((P, O) => j(M, `${P ?? ""} files · ${O ?? ""}`), [
        () => xt(r().paths),
        () => Bn(r().bytes)
      ]), y(_, p);
    };
    G(m, (_) => {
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
function J0(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || Q0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function Q0(n, t) {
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
function $0(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function e_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Md(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Md(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function t_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return e_(n) + `
` + a;
}
function n_() {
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
    rowOf: (u) => t[Ed(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Ln(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => a_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function Ed(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function a_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ed(n, s);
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
function r_(n, t, a, r = null) {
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
var s_ = /* @__PURE__ */ E("<b> </b>"), o_ = /* @__PURE__ */ E("<div><span> </span> <!></div>"), l_ = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function i_(n, t) {
  Lt(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ V(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ V(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ V(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ Y(() => r_(a(), e(g), e(l), e(d))), m = /* @__PURE__ */ Y(() => e(h).rungs), x = /* @__PURE__ */ Y(() => e(i) === null || !e(m).length ? null : xl(e(h), e(i))), _ = /* @__PURE__ */ Y(() => {
    const C = Array.from({ length: 12 }, (L, q) => Uh(`2001-${String(q + 1).padStart(2, "0")}-01`).name[0]);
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
  var B = l_();
  let F, S;
  St(B, 21, () => a().length > 1 ? e(m) : [], (C) => C.year, (C, L) => {
    const q = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(L).year));
    var W = o_();
    let de, re;
    var ee = f(W);
    let fe;
    var ge = f(ee), U = v(ee, 2);
    St(U, 17, () => e(L).slots, Ea, (K, te, J) => {
      var Me = s_();
      let Ce;
      qt(Me, "", {}, { "--slot": J + 1 });
      var ie = f(Me);
      D(
        (ve) => {
          Ce = Ve(Me, 1, "svelte-13u5rpl", null, Ce, ve), j(ie, e(te) ? e(_)[J] : "");
        },
        [
          () => ({
            none: !e(te),
            here: e(q) && e(te)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(te) && e(te).day === e(x)?.day
          })
        ]
      ), y(K, Me);
    }), D(
      (K, te) => {
        de = Ve(W, 1, "rung svelte-13u5rpl", null, de, { open: e(h).named && e(L).year === e(d) }), re = qt(W, "", re, { "--y": `${e(L).y ?? ""}px` }), fe = Ve(ee, 1, "svelte-13u5rpl", null, fe, K), j(ge, te);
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
  }), zt("pointerenter", B, () => b(u, !0)), Z("pointerdown", B, O), Z("pointermove", B, N), Z("pointerup", B, A), zt("pointercancel", B, A), zt("pointerleave", B, z), Pr(B, "clientHeight", (C) => b(l, C)), y(n, B), Nt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const Gr = 640, c_ = Gr * Gr / 2, er = 32, Sc = 24, Mc = 8, u_ = 3, d_ = 15e3, f_ = 2, h_ = 4, v_ = 80;
function g_(n, t, a) {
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
    for (; !O && k < u_ && u.length < Mc * 2; ) {
      const q = [];
      for (const W of g)
        if (!(o.has(W) || i.has(W) || L - (c.get(W) ?? -1 / 0) < d_) && q.push(W) === Mc)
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
      let de = L.length;
      L.forEach((re, ee) => {
        if (W[ee] !== 1) {
          c.set(re, performance.now()), i.delete(re);
          return;
        }
        u.push({ hash: re, data: W.subarray(de, de += c_) });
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
    for (; u.length && d.length < h_ && performance.now() < L; ) {
      for (let q = 0; q < f_ && u.length; ) {
        const { hash: W, data: de } = u.shift();
        if (i.delete(W), !h.has(W)) continue;
        const re = B();
        if (re === null) {
          c.set(W, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(re / er)]), n.compressedTexSubImage3D(r, 0, 0, 0, re % er, Gr, Gr, 1, t, de), o.set(W, re), x.add(W), q++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (M = requestAnimationFrame(S)), x.size && !p && (p = setTimeout(C, Math.max(0, _ + v_ - performance.now()))), A();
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
const xr = 256, Ec = xr * xr / 2, p_ = 0.9, vs = 256, m_ = 128, __ = 64, Tc = 2, b_ = 2, w_ = 5e3, y_ = 8, x_ = 16, k_ = 4, S_ = 5, Ac = 1, Rc = [4, 4, 4, 4, 3, 2], kl = 21, zi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, M_ = 12, E_ = `#version 300 es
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
}`, T_ = `#version 300 es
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
const Jl = (n) => n > xr * p_;
function A_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Ac) : t * Ac;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function R_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, E_], [n.FRAGMENT_SHADER, T_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function P_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? R_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let m = 0, x = !1, _ = !1;
  r.useProgram(o);
  const p = (Ne) => r.getUniformLocation(o, Ne), k = p("size"), M = p("from"), P = p("to"), O = p("turn"), N = p("spread"), A = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ne of Rc.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const B = g_(r, l, (Ne) => {
    for (const Je of Ne) ke.has(Je) && (pe = !0);
    pe && t.arrived();
  }), F = [];
  let S = 0, C = !1, L = 0, q = 0;
  function W() {
    for (; !_ && !x && !C && S < Tc && S + F.length < Tc + b_; ) {
      const Ne = t.next(__);
      if (!Ne.length) break;
      for (const Je of Ne) d.add(Je);
      re(Ne);
    }
    _ || S || F.length || (g.size && !x && !q && L < y_ && (q = setTimeout(de, w_ * 2 ** Math.min(L++, 4))), t.idle());
  }
  function de() {
    clearTimeout(q), q = 0, C = !1;
    for (const Ne of g) d.delete(Ne);
    g.clear(), W();
  }
  async function re(Ne) {
    S++;
    try {
      const Je = await fetch("/g?s=" + Ne.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const ce = new Uint8Array(await Je.arrayBuffer()), be = Ne.filter((Re, Ue) => ce[Ue] === 1);
      be.length && (F.push({ hashes: be, data: ce.subarray(Ne.length) }), L = 0), Ne.forEach((Re, Ue) => ce[Ue] === 1 || g.add(Re));
    } catch {
      for (const Je of Ne) g.add(Je);
      C = !0;
    }
    S--, !_ && (F.length && ge(), W());
  }
  const ee = [];
  let fe = 0;
  function ge() {
    !fe && !_ && (fe = requestAnimationFrame(U));
  }
  function U() {
    if (fe = 0, _) return;
    for (; ee.length && r.getSyncParameter(ee[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(ee.shift());
    const Ne = performance.now() + 2;
    let Je = !1;
    for (; F.length && !x && ee.length < k_ && performance.now() < Ne; ) {
      const ce = F[0], be = m % vs;
      if (be === 0 && !K()) break;
      const Re = Math.min(x_, ce.hashes.length, vs - be);
      r.bindTexture(i, h[Math.floor(m / vs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        xr,
        xr,
        Re,
        l,
        ce.data.subarray(0, Re * Ec)
      );
      for (const Ue of ce.hashes.splice(0, Re))
        u.set(Ue, m++), ve.has(Ue) && (pe = !0);
      ce.data = ce.data.subarray(Re * Ec), ce.hashes.length || F.shift(), ee.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Je = !0;
    }
    x && (F.length = 0), Je && t.arrived(), F.length && ge(), W();
  }
  function K() {
    if (h.length >= m_)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, xr, xr, vs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let te = 0, J = 0, Me = 0, Ce = 0, ie = !0;
  const ve = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set();
  let Ke = /* @__PURE__ */ new Set(), pe = !1, Ae = "";
  function le() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Ae && !ie) return !1;
    Ae = Ne;
    const { rim: Je, ink: ce, drops: be, shine: Re, dim: Ue } = zi[Ae];
    return r.uniform1f(p("px"), Ce), r.uniform4fv(p("rim"), Je), r.uniform3fv(p("shadow"), ce), r.uniform3fv(p("drops"), be), r.uniform1f(p("shine"), Re), r.uniform1f(p("dim"), Ue), !0;
  }
  function xe(Ne, Je, ce) {
    Je === J && Ne === Me && ce === Ce || (J = Je, Me = Ne, Ce = ce, a.width = Math.round(Ne * ce), a.height = Math.round(Je * ce), a.style.width = Ne + "px", a.style.height = Je + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), ie = !0);
  }
  function Ze({ rows: Ne, items: Je, width: ce, look: be, top: Re, upward: Ue, vh: lt, whole: ct, between: wt }) {
    if (_ || ce <= 0) return;
    const ne = window.devicePixelRatio || 1, ae = Math.min(lt * S_, Math.ceil(ct), Math.floor(c / ne));
    if (a.hidden = ae <= 0, a.hidden) return;
    xe(ce, ae, ne), le() && (ie = !0);
    const ze = A_(Re, lt, J, ct, Ue), De = Re - te < lt * (Ue ? 2 : 0.25) && te > 0 || te + J - Re - lt < lt * (Ue ? 0.25 : 2) && te + J < ct;
    if (!ie && (!De || ze === te)) return;
    ie = !1, te = ze, a.style.transform = "translateY(" + te + "px)";
    const ht = [], pt = wt(te, te + J);
    for (let Ie = pt ? pt[0] : 0; pt && Ie <= pt[1]; Ie++) {
      const { top: dt, height: vt } = Ne[Ie];
      for (const { index: yt, x: gt, w: X, dy: we } of ir(Ne[Ie], Je, ce, be)) {
        const Fe = { x: gt, y: dt + we, w: X, h: vt - we };
        ht.push({ index: yt, a: Fe, b: Fe, fade: 0 });
      }
    }
    const je = at(ht, Je, be, te, te);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Ee(je);
  }
  function at(Ne, Je, ce, be, Re) {
    const Ue = Ce;
    ve.clear(), ke.clear(), Ke = /* @__PURE__ */ new Set(), pe = !1;
    const lt = [[], []];
    let ct = 0;
    const wt = (De, ht, pt, je, Ie, dt, vt) => {
      let yt = u.get(De.s);
      yt === void 0 && (ve.add(De.s), yt = u.get(ht.s), De = ht);
      let gt = yt === void 0 ? null : h[Math.floor(yt / vs)], X = yt === void 0 ? -1 : yt % vs;
      const we = Jl(Math.max(je.w, je.h, Ie.w, Ie.h) * Ue);
      if (dt <= 0 && (we || yt === void 0)) {
        const Be = B.find(De.s);
        Be && ({ texture: gt, layer: X } = Be), we && (Be ? Ke : ke).add(De.s);
      }
      const [Fe, _e] = Zl(De, je.w, je.h), [Le, $e] = je === Ie ? [Fe, _e] : Zl(De, Ie.w, Ie.h), oe = lt[vt ? 0 : 1][Math.max(0, dt)] ??= /* @__PURE__ */ new Map();
      let ye = oe.get(gt);
      ye || oe.set(gt, ye = []), ye.push(
        je.x * Ue,
        (je.y - be) * Ue,
        je.w * Ue,
        je.h * Ue,
        Ie.x * Ue,
        (Ie.y - Re) * Ue,
        Ie.w * Ue,
        Ie.h * Ue,
        Fe,
        _e,
        Le,
        $e,
        X,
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
      const vt = $s(ce, Ie);
      if (wt(Ie, Ie, dt, ht, pt, vt.length ? 0 : -1, je), !vt.length) continue;
      const yt = Pc(ce, vt.length, ht), gt = ht === pt ? yt : Pc(ce, vt.length, pt);
      vt.forEach((X, we) => wt(X, Ie, dt, yt[we], gt[we], we + 1, je));
    }
    for (const De of lt) De.reverse();
    const ne = new Float32Array(ct * kl);
    let ae = 0;
    for (const De of lt.flat())
      for (const ht of De?.values() ?? [])
        ne.set(ht, ae), ae += ht.length;
    const ze = lt.map(
      (De) => De.filter(Boolean).map(
        (ht) => [...ht].map(([pt, je]) => ({ texture: pt, floats: je.length }))
      )
    );
    return { data: ne, passes: ze };
  }
  function Ee({ passes: Ne }) {
    let Je = 0;
    for (const ce of Ne)
      for (const be of ce) {
        ce.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, M_ * Ce), Te(Je, be.reduce((Re, { floats: Ue }) => Re + Ue, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, 0);
        for (const { texture: Re, floats: Ue } of be)
          r.bindTexture(i, Re), r.uniform1f(A, h.includes(Re) ? xr : B.SIDE), Te(Je, Ue), Je += Ue;
      }
  }
  function Te(Ne, Je) {
    let ce = Ne * 4;
    Rc.forEach((be, Re) => {
      r.vertexAttribPointer(Re, be, r.FLOAT, !1, kl * 4, ce), ce += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Je / kl);
  }
  const Xe = r.createBuffer();
  let Ye = null;
  function ut(Ne, Je, ce, { width: be, top: Re, vh: Ue }) {
    if (_) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, xe(be, Math.max(J, Ue), lt), (Re < te || Re + Ue > te + J) && (te = Re < te ? Re : Re + Ue - J, a.style.transform = "translateY(" + te + "px)"), le(), ie = !0, r.bindBuffer(r.ARRAY_BUFFER, Xe), (Ye?.near !== Ne.near || pe) && (Ye = { near: Ne.near, set: at(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), B.pin(Ke)), r.uniform1f(M, (Je[0] + Re - te) * lt), r.uniform1f(P, (Je[1] + Re - te) * lt), r.uniform1f(O, ce), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((te + J - Re - Ue) * lt), a.width, Math.ceil(Ue * lt) + 1), Ee(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ye = null, B.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(O, 0), ie = !0;
  }
  function Mt() {
    _ = !0, clearTimeout(q), cancelAnimationFrame(fe), F.length = 0, u.clear(), B.stop(), a.remove();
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
      L = 0, C ? de() : W();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ie = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return pe && (ie = !0), pe;
    },
    destroy() {
      Mt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const yn = 8, Ur = 18, yr = 5, Go = 24, z_ = 3, O_ = 380, zc = 50, C_ = 16, Td = (n, t, a) => n + (t - n) * a;
function Sl(n, t, a, r, s = () => 0) {
  return Ei(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Td(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ms = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Oc = /* @__PURE__ */ new Map();
function L_(n, t) {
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
function N_({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function m(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const S of d) S.draw(z);
      const B = performance.now() + z_, F = [...u].map((S) => ({ one: S, near: a(S.el) }));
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
    const de = { el: A, came: re, draw: ee };
    function re(U) {
      B.delete(U), B.size || m(de);
    }
    function ee(U, K = !1) {
      if (!F) return;
      const { frames: te, w: J, h: Me, look: Ce, tint: ie } = F;
      let ve = !1;
      W = te.map((Te, Xe) => {
        const Ye = Math.min(1, Math.max(0, (U - L - zc - (Xe + 1) * C_) / O_));
        return ve ||= Ye < 1 && q[Xe] !== C, Td(q[Xe] ?? 0, C, 1 - (1 - Ye) ** 3);
      }), ve ? d.add(de) : d.delete(de);
      const ke = window.devicePixelRatio || 1, Ke = Sl(Ce, te.length, J, Me, () => 1), pe = Math.ceil(yn - Ke[Ke.length - 1].y), Ae = Math.round((J + yn * 2) * ke), le = Math.round((pe + Ur) * ke);
      (A.width !== Ae || A.height !== le) && (A.width = Ae, A.height = le, A.style.width = J + yn * 2 + "px", A.style.height = pe + Ur + "px", A.style.top = -pe + "px", A.style.left = -yn + "px");
      const xe = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ze = S ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Ae, le), z.setTransform(ke, 0, 0, ke, yn * ke, pe * ke);
      const at = Sl(Ce, te.length, J, Me, (Te) => W[Te]);
      for (let Te = at.length - 1; Te >= 0; Te--)
        fe(at[Te], te[Te], ie, Te + 1, xe, ke, Ze, K);
      if (K) return;
      const Ee = z.createLinearGradient(0, yr - 1, 0, Ur);
      Ee.addColorStop(0, "rgb(0 0 0 / 0)"), Ee.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ee, z.fillRect(-yn, yr - 1, J + yn * 2, Ur), z.globalCompositeOperation = "source-over";
    }
    function fe({ x: U, y: K, w: te, h: J }, Me, Ce, ie, ve, ke, Ke, pe) {
      const { shine: Ae, dim: le, rim: xe } = zi[ve];
      if (pe) {
        const ut = (ot, Mt) => {
          z.beginPath(), z.roundRect(U - ot, K - ot, te + ot * 2, Ur - K + yr * 2, yr + ot), z.fillStyle = Mt, z.fill();
        };
        ut(1, Ms(xe, xe[3])), ut(0, Ms(Ce.map((ot) => ot * (1 - le * ie))));
        return;
      }
      const Ze = L_(ve, ke), at = Math.min(Go, te / 2 + yn) * ke, Ee = Math.min(J, Ur - K), Te = (ut, ot, Mt, Ne, Je) => z.drawImage(Ze, ut, 0, ot, Je * ke, Mt, K - yn, Ne, Je);
      Te(0, at, U - yn, at / ke, yn + Ee), Te(Go * ke, ke, U - yn + at / ke, te + yn * 2 - at * 2 / ke, yn + 1), Te(Ze.width - at, at, U + te + yn - at / ke, at / ke, yn + Ee);
      const Xe = (ut = 0) => z.roundRect(U, K + ut, te, Ee + yr, [yr, yr, 0, 0]);
      z.save(), z.beginPath(), Xe(), z.fillStyle = Ms(Ce), z.fill(), z.clip();
      const Ye = s.get(Me.s);
      if (Ye) {
        const [ut, ot] = Zl({ w: Ye.width, h: Ye.height }, te, J), [Mt, Ne] = [Ye.width * ut, Ye.height * ot], [Je, ce] = [(Ye.width - Mt) / 2, (Ye.height - Ne) / 2];
        z.drawImage(Ye, Je, ce, Mt, Ne * Ee / J, U, K, te, Ee);
      }
      z.globalAlpha = Ke ? 0.5 : le * ie, z.fillStyle = Ke || "#000", z.fillRect(U, K, te, Ee), Ae && (z.beginPath(), Xe(), Xe(1), z.globalAlpha = Ae, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ge() {
      for (const U of B) O(U, de);
      B.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, K, te, J, Me, Ce = null) {
        ge(), F = { frames: U, w: K, h: te, look: J, tint: Me ?? [0.12, 0.12, 0.14] }, A.hidden = !1, g.add(de), [C, L, q] = [0, 0, U.map(() => 0)];
        for (const ie of P(U.map(({ s: ve }) => ve), de, Ce)) B.add(ie);
        ee(performance.now(), B.size > 0);
      },
      /** The cover is another size. */
      resize(U, K) {
        F && (Object.assign(F, { w: U, h: K }), ee(performance.now()));
      },
      hide() {
        F && (ge(), F = null, S = !1, A.hidden = !0, g.delete(de), u.delete(de), d.delete(de));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !F || C === Number(U) || ([q, C, L] = [W, Number(U), performance.now()], U || (L -= zc), d.add(de), m(de));
      },
      /** Selected, or not any more. */
      wash(U) {
        S !== U && (S = U, F && m(de));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!F) return /* @__PURE__ */ new Map();
        const U = Sl(F.look, F.frames.length, F.w, F.h, (K) => W[K]);
        return new Map(F.frames.map(({ id: K }, te) => [K, U[te]]));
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
const I_ = 1.35, D_ = 1.55, F_ = 1.1, j_ = 25, B_ = 15;
function H_({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? j_ : B_, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function Cc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Ti.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? D_ : I_));
  return a ? l.find((i) => s(a(i), a(n)) >= F_) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Lc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function q_(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Y_({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function U_(n, t, a, r) {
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
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = K_(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: _, w: p }) => _ + p <= 0 || _ >= n.width, m = (_, [p, k]) => _.top + _.height >= p && _.top <= k;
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
      const z = G_(_, p, M, A);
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
function W_(n, t, a) {
  let [r] = Xo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function K_(n, t, a, r, s = 0, o = 1 / 0) {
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
function G_(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const Ic = 2500, X_ = 6e4, V_ = 1500, Dc = 2, Z_ = 200, Fc = 0.5, J_ = 2, Q_ = 2, $_ = 3e3, eb = 4, jc = 1, Ml = 2, Bc = 4, tb = 3e7, xo = 1.2, ko = 110, nb = 40, ab = 2200, Hc = 120, rb = 450, sb = 4, ob = 80, qc = 150, lb = 900, ib = 4, cb = 400, gs = 8, ub = 12, db = 4, fb = 48, Yc = 4, Uc = 1, hb = 200, gn = /* @__PURE__ */ new WeakMap();
function vb(n) {
  return gn.get(n).photo.getBoundingClientRect();
}
function gb(n) {
  const { cards: t, photo: a, deck: r } = gn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function pb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = N_({
    address: Xi,
    online: mn,
    seen: (w) => oe.has(Number(w.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let x = 0, _ = null, p = a.look ?? "plain", k = p, M = a.order ?? null, P = a.beside ?? !1, O = a.tall ?? Is, N = ks(O), A = 0, z = null, B = null, F = null, S = null, C = !1, L = !1, q = 0, W = 0, de = 0, re = a.onState || (() => {
  }), ee = !0, fe = 0, ge = !1, U = !1, K = null, te = !1;
  const J = () => C || m.length > 0;
  function Me(w) {
    w.length && !r.length && (x = Math.max(x, zn(w[0])));
    for (const T of w) (zn(T) <= x ? r : m).push(T);
    a.folded?.(m.length ? zn(m[0]) : null, _);
  }
  function Ce(w) {
    if (q <= 0) return;
    const T = s.length, I = He ? He.began : N;
    if (h = zo(s, r, h, q, w, p, M, P, I), s.length > T) {
      const H = s[s.length - 1];
      A = H.top + H.height + xn;
      for (const $ of s.slice(T)) o.push(...ml($, r, q, p));
    }
    ve();
  }
  function ie() {
    const w = _ ? _.reduce(($, me) => $ + (me.t <= x ? me.tiles : 0), 0) : B;
    if (w === null || J() || q <= 0 || h >= w) return 0;
    const T = s.length ? h / s.length : Math.max(1, q / N), I = s.length ? A / s.length : N + xn, H = Math.round((w - h) / T * I);
    return Math.max(0, Math.min(H, tb - A));
  }
  function ve() {
    n.style.height = A + ie() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function ke() {
    return window.scrollY - n.offsetTop;
  }
  function Ke(w) {
    for (const $ of [c, i])
      for (let me = $.length - 1; me >= 0; me--)
        if ($[me].classList.contains("stacked") === w) return $.splice(me, 1)[0];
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
    for (const $ of [H.img, ...H.cards.map((me) => me.firstChild)])
      $.complete || $.removeAttribute("src");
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
      const $ = document.createElement("img");
      $.decoding = "async", $.draggable = !1, $.fetchPriority = "low", $.addEventListener("load", () => {
        H.classList.add("in"), Ae(w);
      }), $.addEventListener("error", () => Ae(w)), H.appendChild($), w.insertBefore(H, w.firstChild), H.style.setProperty("--deep", String(I.cards.length + 1)), I.cards.push(H);
    }
    I.tally || (I.tally = document.createElement("span"), I.tally.className = "tally-chip", I.tally.textContent = "0", I.photo.appendChild(I.tally));
  }
  function xe(w, T, I, H, $, me) {
    const Se = gn.get(w);
    I.length && le(w, I.length), w.classList.remove("dealt"), Se.frames = d ? I : [], Se.w = H, Se.h = $, !d && I.length && Se.deck.show(I, H, $, p, je(T), me && !ae ? null : () => it(Number(w.dataset.index)));
    for (const We of Se.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Se.tally && (Se.tally.firstChild.data = String(T.n));
  }
  function Ze(w, T) {
    const I = Ei(p, w.frames.length, w.w, w.h);
    w.frames.forEach((H, $) => {
      const me = w.cards[$];
      me.dataset.id = String(H.id), me.className = T ? "print" : "print prompt", me.style.setProperty("--rest", Ue(I[$].rest)), me.style.setProperty("--open", Ue(I[$].open)), me.hidden = !1, me.firstChild.src = Xi(H.s);
    });
  }
  const at = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let Te = 0;
  const Xe = (w, T) => a.sharp && !at.has(w.s) && Mp(w, T.w, T.h, devicePixelRatio);
  function Ye(w = ke(), T = window.innerHeight) {
    if (!a.sharp || !ee || He || d && ae >= xo) return;
    const I = d ? 0 : Math.min(T, ae * qc) * (ge ? -1 : 1), H = [];
    for (const [$, me] of l) {
      const Se = gn.get(me), We = r[$];
      if (!Se.edge && !Xe(We, Se)) continue;
      const rt = Se.y + Se.h / 2 - w - T / 2, nt = Math.abs(rt - I) - Se.h / 2, Rt = Math.max(Se.w, Se.h) * devicePixelRatio;
      Se.edge && nt > T * 2 ? (Ne(Se), Je(me)) : Wr(Rt) > Se.edge && nt < T && H.push({ el: me, item: We, away: nt, long: Rt });
    }
    H.sort(($, me) => $.away - me.away);
    for (const { el: $, item: me, long: Se } of H.slice(0, sb - Te)) ut($, me.s, Se);
  }
  async function ut(w, T, I) {
    const H = gn.get(w), $ = new Image();
    Mt(H), H.coming = $;
    const me = new Promise((Se, We) => H.halt = We);
    H.edge = Wr(I), $.alt = "", $.draggable = !1, $.src = jo(T, I), Te++;
    try {
      const Se = $.decode().catch((We) => {
        if (H.coming !== $ || mn || H.edge === Wr(1 / 0)) throw We;
        return H.edge = Wr(1 / 0), $.src = jo(T), $.decode();
      });
      await Promise.race([Se, me]), H.coming === $ && ot(H, T, $);
    } catch {
      H.coming === $ && (H.coming = null, H.sharp || (H.edge = 0, at.add(T)));
    }
    Je(w), Te--, Ye(ze.top, ze.vh);
  }
  function ot(w, T, I) {
    w.sharp?.remove(), w.sharp = I, w.coming = null, w.img.after(I), Ee.delete(T), Ee.set(T, { img: I, edge: w.edge }), Ee.size > ob && Ee.delete(Ee.keys().next().value);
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
  let ce = null, be = 0;
  function Re(w, T) {
    if (!d) return;
    const I = ae === 0;
    if (clearTimeout(be), I || (be = setTimeout(() => {
      !ee || He || (ae = 0, Re(ke(), window.innerHeight));
    }, ko)), ce && ce.tall === N && ce.still === I && ce.count === s.length && Math.abs(ce.top - w) < T / 4) return;
    ce = { top: w, tall: N, still: I, count: s.length };
    const $ = ge ? -1 : 1, me = w + T / 2 + ae * qc * $, [Se, We] = ge ? [Yc, Uc] : [Uc, Yc], rt = Ln(s, me - T * (0.5 + Se), me + T * (0.5 + We));
    if (!rt) return d.want([]);
    const nt = [];
    for (let Xt = rt[0]; Xt <= rt[1]; Xt++) {
      const aa = s[Xt], ua = (aa.top + aa.height / 2 - me) * $;
      nt.push({ row: aa, away: ua < 0 ? -ua * 2 : ua });
    }
    nt.sort((Xt, aa) => Xt.away - aa.away);
    const Rt = [];
    for (const { row: Xt } of nt)
      for (const { index: aa, w: ua } of ir(Xt, r, q, p))
        (Jl(Math.max(ua, Xt.height) * devicePixelRatio) || I && Rt.length < hb) && Rt.push(r[aa].s);
    d.want(Rt);
  }
  const Ue = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let lt = 0;
  function ct(w = ke()) {
    if (clearTimeout(lt), lt = 0, p === "plain" || !ee || !d) return;
    const T = window.innerHeight, I = w - T / 2, H = Ln(s, I, I + T * 2);
    if (H)
      for (let $ = s[H[0]].from; $ < s[H[1]].to; $++) {
        const me = gn.get(l.get($));
        if (!me || me.asked || (me.asked = !0, !me.frames.length)) continue;
        const Se = l.get($).classList.contains("backed");
        Ze(me, ae === 0 && !me.kept && !Se && oe.has($));
      }
  }
  let wt = 0, ne = 0, ae = 0, ze = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: T }) {
    ae < xo ? (ct(w), Ye(w, T)) : (d || Ye(w, T), clearTimeout(lt), lt = setTimeout(() => {
      ae = 0, ct(), Ye();
    }, ko));
  }
  function ht(w, T, I, H, $, me) {
    let Se = l.get(w);
    const We = r[w];
    if ($e.delete(w)) {
      const rt = gn.get(Se);
      rt.w = H, rt.h = $, rt.deck?.resize(H, $), Se.classList.contains("loaded") || u.push(w);
    }
    if (!Se) {
      const rt = $s(p, We);
      Se = Ke(rt.length > 0), Se.dataset.index = String(w);
      const nt = gn.get(Se).img;
      xe(Se, We, rt, H, $, me), nt.fetchPriority = me ? "high" : "low", Se.classList.remove("loaded", "missing"), nt.src = _s(We.s), nt.complete && nt.naturalWidth && (gn.get(Se).thumbed = !0, Se.classList.add("loaded"));
      const Rt = d?.has(We.s) ?? !1;
      Se.classList.toggle("backed", Rt);
      const Xt = Xe(We, gn.get(Se)) ? Ee.get(We.s) : null;
      Xt && !Xt.img.isConnected && Xt.edge >= Wr(Math.max(H, $) * devicePixelRatio) && (gn.get(Se).edge = Xt.edge, ot(gn.get(Se), We.s, Xt.img)), Rt || u.push(w), a.fill && a.fill(Se, We), pt(Se), Se.isConnected || n.appendChild(Se), l.set(w, Se);
    }
    gn.get(Se).y = I, Se.style.width = H + "px", Se.style.height = $ + "px", Se.style.transform = "translate(" + T + "px," + I + "px)";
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
    de = 0;
    const w = performance.now() + eb, T = [];
    for (const H of u) {
      const $ = l.get(H);
      $ && !$.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, $) => Number(oe.has($)) - Number(oe.has(H)));
    let I = 0;
    for (; I < T.length && performance.now() < w; ) {
      const H = T[I++];
      Ie(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(I)) u.push(H);
    u.length && (de = requestAnimationFrame(dt));
  }
  const vt = /* @__PURE__ */ new Map(), yt = [];
  let gt = "";
  function X(w, T) {
    const I = o.length ? Ln(o, w - T, w + T * 2) : null, H = I ? I.join() : "";
    if (H !== gt) {
      gt = H;
      for (const [$, me] of vt)
        I && $ >= I[0] && $ <= I[1] || (vt.delete($), me.remove(), yt.push(me));
      for (let $ = I?.[0] ?? 0; I && $ <= I[1]; $++) {
        if (vt.has($)) continue;
        const me = o[$], Se = yt.pop() ?? a.makeHead();
        Se.dataset.head = String($), we(Se, me), n.appendChild(Se), vt.set($, Se);
      }
    }
  }
  function we(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, T.part ? [] : _e(T.at));
  }
  function Fe() {
    for (const w of vt.values())
      w.remove(), yt.push(w);
    vt.clear(), o.length = 0, gt = "";
  }
  function _e(w) {
    let T = w + 1;
    for (; T < r.length && !Vl(r, T, M); ) T++;
    return r.slice(w, T);
  }
  let Le = 0;
  const $e = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Set();
  let ye = 0, Be = 0;
  function Ge(w, T, I) {
    cancelAnimationFrame(ye), ye = 0;
    const H = I ? 1 / 0 : performance.now() + Q_, $ = s[w[0]].from, me = s[w[1]].to, Se = [];
    for (const Vt of l.keys()) (Vt < $ || Vt >= me) && Se.push(Vt);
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
        if (!(ua && nt(R)) && H < 1 / 0 && (Xt = aa++ >= J_ || performance.now() > H))
          break;
        for (let ue = R.from; ue < R.to && Se.length; ue++) {
          const Oe = Se.pop();
          pe(Oe, l.get(Oe), !0);
        }
        et(R, nt(R));
      }
    }
    for (const Vt of c) Vt.remove();
    for (i.push(...c.splice(0)); Se.length && !(Xt ||= performance.now() > H); ) {
      const Vt = Se.pop();
      pe(Vt, l.get(Vt));
    }
    Xt && (ye = requestAnimationFrame(() => tt())), u.length && !de && (de = requestAnimationFrame(dt));
  }
  function et(w, T) {
    for (const I of ir(w, r, q, p))
      ht(I.index, I.x, w.top + I.dy, I.w, w.height - I.dy, T);
  }
  function tt(w = !1) {
    if (!ee || He) return;
    const T = window.innerHeight, I = window.scrollY, H = I - n.offsetTop, $ = performance.now();
    if (ze = { top: H, vh: T }, I !== wt) {
      ge = I > 0 && I < wt;
      const nt = Math.max(1, $ - ne);
      ae += (Math.abs(I - wt) / nt - ae) * (1 - Math.exp(-nt / nb)), wt = fe = I, ne = $;
    } else $ - ne >= ko && (ae = 0);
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
    }), Re(H, T), X(H, T);
    const me = bt(H, T), Se = me ? Fc : ge ? Ml : jc, We = me ? Fc : ge ? jc : Ml, rt = Ln(s, H - T * Se, H + T * (1 + We));
    if (rt) {
      if (I !== Le && (Le = I, wa = ge ? Math.max(0, s[rt[0]].from - Z_) : s[rt[0]].from), clearTimeout(Be), !w && ae >= xo && me) {
        clearTimeout(lt), Be = setTimeout(tt, ko);
        return;
      }
      ae && mt(rt, T), Ge(rt, H, w), kt(rt, T), ae || mt(rt, T), De(ze);
    }
  }
  const st = /* @__PURE__ */ new Map();
  function kt(w, T) {
    if (d || !a.readAhead || ae < xo) return;
    const I = ge ? -1 : 1, H = Math.min(ae * lb, T * ib), $ = s[ge ? w[0] : w[1]];
    for (let me = (ge ? w[0] : w[1]) + I; s[me] && !(Math.abs(s[me].top - $.top) > H); me += I)
      for (let Se = s[me].from; Se < s[me].to; Se++) {
        const { s: We } = r[Se];
        if (st.has(We)) continue;
        const rt = new Image();
        rt.fetchPriority = "low", rt.src = _s(We), st.set(We, rt);
      }
    for (const [me, Se] of st) {
      if (st.size <= cb) break;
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
      const [Rt, Xt] = Ln(s, ze.top - T * nt, ze.top + T * (1 + nt)) ?? w;
      return [Math.floor(s[Rt].from / gs), Math.ceil(s[Xt].to / gs)];
    }, [$, me] = H(ub), Se = H(db), We = Math.floor(s[I].from / gs), rt = [];
    for (let nt = $; nt < me; nt++) {
      const Rt = (nt - We) * (ge ? -1 : 1);
      rt.push({ k: nt, away: Rt < 0 ? -Rt * 2 : Rt, close: nt >= Se[0] && nt < Se[1] });
    }
    rt.sort((nt, Rt) => nt.away - Rt.away), rt.length = Math.min(rt.length, fb), g.ahead(rt.map(({ k: nt, close: Rt }) => ({ list: it(nt * gs), close: Rt })), ae > 0);
  }
  function bt(w, T) {
    const I = d && Ln(s, w, w + T);
    if (!I) return !1;
    const H = s[I[0]].from, $ = s[I[1]].to;
    let me = 0;
    for (let Se = H; Se < $; Se++) d.has(r[Se].s) || me++;
    return me <= ($ - H) * 0.1;
  }
  function Et(w = ke()) {
    return q <= 0 || !ee ? !1 : A - (w + window.innerHeight) < Ic;
  }
  function Yt() {
    return a.readAhead && ee && q > 0 && !J() && r.length < X_;
  }
  function It() {
    Yt() ? At(!0) : d ? d.load() : Qt();
  }
  function Qt() {
    for (let w = 0; w < Dc; w++) qn();
  }
  let $t = Promise.resolve();
  function At(w = !1) {
    return L || J() || te || (L = !0, $t = Oa(w)), $t;
  }
  function nn(w) {
    typeof w.stacks == "number" ? (B = w.stacks, F = typeof w.total == "number" ? w.total : null, S = w.stacked ?? null) : typeof w.total == "number" && (B = w.total);
  }
  function Gn(w, T) {
    z === null && (_ = w.parts ?? null), Me(w.photos), z = w.next, C = z === null, nn(w), Ce(J()), d?.spoil(), tt(), d?.load(), re({ loading: !T, count: r.length, exhausted: J(), total: B, tiles: F, stacked: S });
  }
  async function Gt() {
    const w = W, T = K;
    let I = !1;
    re({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (w !== W) return;
      const $ = [];
      zo($, H.photos, 0, q, H.next === null, p, T.order, T.beside, N);
      const me = $.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Se = H.photos.slice(0, $[me < 0 ? $.length - 1 : me]?.to ?? 0);
      if (await kn(Se, T.pictures), w !== W) return;
      Hn(T.order, T.beside), Gn(H, !1);
    } catch (H) {
      if (I = !0, w !== W) return;
      Hn(T.order, T.beside), re({ error: String(H) });
    } finally {
      w === W && (L = !1, re({ loading: !1, count: r.length, exhausted: J(), total: B, tiles: F, stacked: S }), !I && !J() && Et() ? At() : I || It());
    }
  }
  function kn(w, T) {
    const I = w.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const $ = new Image();
      return T.push($), $.fetchPriority = "high", $.src = _s(H), $.decode().catch(() => {
      });
    });
    return d || I.push(g.ready(w.flatMap((H) => $s(p, H).map(({ s: $ }) => $)))), Promise.race([Promise.all(I), new Promise((H) => setTimeout(H, V_))]);
  }
  function Hn(w, T) {
    K = null, ka(), M = w, P = T;
    for (const [I, H] of Array.from(l)) pe(I, H);
    g.ahead([]), ft = -1, r.length = 0, m.length = 0, x = 0, _ = null, a.folded?.(null, null), s.length = 0, Fe(), u.length = 0, h = 0, A = 0, Fn = xa = null, z = null, B = null, F = null, S = null, C = !1, n.style.height = "0px", d?.spoil(), fe = 0, ee && window.scrollTo(0, 0);
  }
  async function Oa(w) {
    const T = W;
    let I = !1;
    re({ loading: !w, count: r.length, exhausted: J(), total: B, tiles: F, stacked: S });
    try {
      do {
        const H = await a.fetchPage(z);
        if (T !== W) return;
        Gn(H, w);
      } while (!J() && Et());
    } catch (H) {
      I = !0, T === W && re({ error: String(H) });
    } finally {
      T === W && (L = !1, re({ loading: !1, count: r.length, exhausted: J(), total: B, tiles: F, stacked: S }), I || It());
    }
  }
  function la() {
    m.length && (Zn(), x = zn(m[0]), Me(m.splice(0)), Ce(J()), d?.spoil(), tt(), re({ count: r.length, exhausted: J() }), Et() ? At() : It());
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
    const T = /* @__PURE__ */ new Set(), I = ({ s: me }) => !T.has(me) && !d.asked(me), H = (me) => I(me) ? me.s : null, $ = (me) => $s(p, me).find(I)?.s;
    for (const me of [H, $])
      for (let Se; T.size < w && (Se = as(me)); ) T.add(Se);
    return [...T];
  }
  async function qn() {
    if (!a.readAhead || a.sparing || Xn >= Dc) return;
    Xn++;
    let w = 0;
    for (let T; ee && !L && w < 3 && (T = Ds()) !== null; ) {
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
    ee && (fe = window.scrollY, !hr && (hr = requestAnimationFrame(() => {
      hr = 0;
      const w = ke();
      tt(), Ut && qe(), Et(w) && At();
    })));
  }
  let Fn = null;
  function gr() {
    const w = Ln(s, ke(), ke() + window.innerHeight), T = [];
    if (w)
      for (const I of s.slice(w[0], w[1] + 1))
        for (let H = I.from; H < I.to; H++)
          T.push({ id: r[H].id, at: H, offset: I.top - ke() });
    return T;
  }
  function Cr() {
    if (Fn?.y === window.scrollY) return [Fn.anchor];
    const w = gr(), T = w.filter((I) => I.offset >= n.offsetTop);
    return T.length ? T : w;
  }
  function ya(w, T = null) {
    ka(), xa = ce = null;
    const I = T ?? gr(), H = !d && !w && p === k;
    k = p;
    for (const [We, rt] of Array.from(l))
      H && !rt.classList.contains("backed") ? $e.add(We) : pe(We, rt);
    s.length = 0, Fe(), u.length = 0, h = 0, A = 0, d?.spoil();
    const $ = I.find((We) => We.offset >= n.offsetTop) ?? I[0];
    let me = Fn && Fn.y === window.scrollY ? Fn.anchor : $;
    if (w) {
      w();
      const We = new Map(r.flatMap((nt, Rt) => (nt.m ?? [nt]).map((Xt) => [Xt.id, Rt]))), rt = I.filter((nt) => We.has(nt.id)).map((nt) => ({ ...nt, at: We.get(nt.id), by: Math.abs(We.get(nt.id) - nt.at) }));
      me = rt.reduce((nt, Rt) => Rt.by < nt.by ? Rt : nt, rt[0]);
    }
    Ce(J());
    const Se = me && s.find((We) => We.to > me.at);
    Se && window.scrollY > 0 ? (window.scrollTo(0, Se.top + n.offsetTop - me.offset), Fn = { anchor: me, y: window.scrollY }) : Fn = null, tt(!0);
    for (const We of $e) pe(We, l.get(We));
    a.laid?.(), Et() && At();
  }
  let He = null, xa = null;
  const Fs = () => ee && d !== null && bt(ke(), window.innerHeight);
  function Lr(w, T) {
    const I = w.rows.find((H) => H.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : I.top + I.height / 2, w;
  }
  function pr(w) {
    const T = -Ka(w), I = Ln(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = w.rows[I[0]], { to: $ } = w.rows[I[1]];
    return (me) => W_(Vn(me).rows, H, $);
  }
  function Vn(w) {
    let T = He.views.get(w);
    if (T) return T;
    T = w === He.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= zo(T.rows, r, 0, q, J(), p, M, P, w);
    const I = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: q, look: p, whole: I.top + I.height + xn }), He.views.set(w, Lr(T, He.anchor)), T;
  }
  function Nr() {
    const w = window.scrollY;
    if (!He && xa?.y === w) return xa.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [I] = Ln(s, ke() + T, ke() + T), H = (me) => Math.abs(me.x + me.w / 2 - q / 2), { index: $ } = ir(s[I], r, q, p).reduce((me, Se) => H(Se) < H(me) ? Se : me);
    return { at: $, y: s[I].top + s[I].height / 2 - ke() };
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
      }, He.a = Vn(N), clearTimeout(Be), clearTimeout(lt), cancelAnimationFrame(ye);
    }
    He.dragged = T - He.since < Hc, He.since = T, O = w, N = ks(w);
  }
  const Ka = (w) => Y_({
    middle: w.middle,
    y: He.anchor.y,
    whole: w.whole,
    head: He.head,
    foot: J() ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ss(w) {
    const T = He.dragged && w - He.since < Hc;
    let I = T ? O : N;
    if (He.b && !T) {
      const { a: { size: H }, b: { size: $ } } = He;
      if (I > Math.min(H, $) && I < Math.max(H, $)) {
        const me = pr(He.a);
        I = Lc(me(N), me(H), me($)) < 0.5 ? H : $;
      }
    }
    for (Object.assign(He, H_(He, I, Math.min(40, w - He.then), T), { then: w }); ; ) {
      if (!He.b) {
        const { size: $, a: me } = He;
        if ($ === me.size) return 0;
        const Se = $ > me.size ? Math.max($, I) : Math.min($, I), We = Cc(me.size, Se, T ? pr(me) : null);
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
    const H = ss(w), { a: $ } = He, me = He.b ?? $, Se = [$, me].map(Ka), We = (Rt) => Rt?.a === $ && Rt.b === me && Rt.spans.every(([Xt, aa], ua) => -Se[ua] >= Xt && T - Se[ua] <= aa);
    We(He.near) ? He.b && Fr(T) : (He.near = We(He.ahead) ? He.ahead : Dr($, me, T), He.ahead = null, Ga(He.near, T), js());
    const { near: rt } = He, nt = I - He.head;
    n.classList.add("zooming"), d.glide(rt, Se.map((Rt, Xt) => Rt + rt.down[Xt]), H, { width: q, top: nt, vh: T }), mr(Se, H, nt), !He.b && He.size === N && w - He.since > rb ? Br() : He.frame = requestAnimationFrame(Ir);
  }
  function Dr(w, T, I) {
    const H = I * 0.4, $ = [w, T].map(Ka).map((We) => [-We - H, I - We + H]), me = U_(w, T, $[0], $[1]), Se = jr(T, 1, me);
    return w !== T && Se.push(...jr(w, 0, me)), { a: w, b: T, near: me, items: r, look: p, down: $.map(([We]) => We), spans: $, signs: Se };
  }
  function Ga(w, T) {
    const [{ down: I }, H] = [w, T / 2 + T * 0.4], $ = [];
    for (const { index: me, a: Se, b: We } of w.near)
      Jl(Math.max(Se.w, Se.h, We.w, We.h) * devicePixelRatio) && $.push({ s: r[me].s, away: Math.abs(We.y + We.h / 2 - I[1] - H) });
    ce = null, d.want($.sort((me, Se) => me.away - Se.away).map(({ s: me }) => me));
  }
  function Fr(w) {
    if (He.ahead) return;
    const { a: T, b: I } = He, H = I.size > T.size ? 1 / 0 : 0;
    let $ = !1;
    const me = pr(I), Se = Cc(I.size, H, (We) => He.views.has(We) ? me(We) : $ ? H : ($ = !0, me(We)));
    Se !== null && !$ && (He.ahead = Dr(I, Vn(Se), w));
  }
  function js() {
    for (const { el: w } of He.signs) w.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: w }) => w));
  }
  function jr(w, T, I) {
    const H = /* @__PURE__ */ new Map();
    for (const rt of I)
      (T ? rt.only >= 0 : rt.only < 0) && H.set(rt.index, rt);
    const $ = [];
    if (!H.size) return $;
    const me = Math.max(...H.keys()), Se = Math.min(...H.keys()), We = w.rows.filter((rt) => rt.to > Se && rt.from <= me);
    for (const rt of We.flatMap((nt) => ml(nt, r, q, p))) {
      const nt = H.get(rt.at);
      if (!nt) continue;
      const Rt = a.makeHead();
      Rt.classList.add("adrift"), we(Rt, rt);
      const Xt = T ? nt.b : nt.a;
      rt.part && (Rt.style.width = rt.w + "px"), $.push({ el: Rt, box: nt, right: rt.x - Xt.x, down: rt.top - Xt.top });
    }
    return $;
  }
  function mr(w, T, I) {
    for (const { el: H, box: $, right: me, down: Se } of He.signs) {
      const We = $.a.top + w[0], rt = $.a.x + ($.b.x - $.a.x) * T + me, nt = We + ($.b.top + w[1] - We) * T + Se + I;
      H.style.transform = "translate(" + rt.toFixed(2) + "px," + nt.toFixed(2) + "px)", $.only && (H.style.opacity = q_($.only, T).toFixed(3));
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
      for (const [H, $] of Array.from(l)) pe(H, $);
      Fe(), u.length = 0, s.length = 0;
      for (const H of w.rows) {
        s.push(H);
        for (const $ of ml(H, r, q, p)) o.push($);
      }
      h = w.packed, A = w.whole, Ce(J());
    }
    if (Fn = null, !ee) {
      fe = I;
      return;
    }
    window.scrollY !== I && window.scrollTo(0, I), wt = fe = window.scrollY, ne = performance.now(), ae = 0, xa = { anchor: T, y: window.scrollY }, tt(), a.laid?.(), Et() && At();
  }
  function Zn() {
    He && (He.a = Vn(N), Br());
  }
  async function _r() {
    const w = ++W;
    L = !0, re({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const We = Ln(s, ke(), ke() + window.innerHeight * (1 + Ml));
      return We ? s[We[1]].to : 0;
    }, I = [], H = /* @__PURE__ */ new Map(), $ = () => {
      if (!te || window.scrollY <= 0) return I.length >= T();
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
          if (te) for (const Rt of nt.m ?? [nt]) H.set(Rt.id, I.length);
          I.push(nt);
        }
        me = rt.next, nn(rt);
      } while (me !== null && !$());
      const We = te ? Cr() : null;
      te = !1, L = !1, z = me, C = me === null, ya(() => {
        r.length = 0, m.length = 0, Me(I);
      }, We);
    } catch (We) {
      Se = !0, w === W && re({ error: String(We) });
    } finally {
      w === W && (Se && (L = !1), re({ loading: !1, count: r.length, exhausted: J(), total: B, tiles: F, stacked: S }), Se || It());
    }
  }
  function Xa() {
    if (!ee) return;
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
    const { x: T, y: I } = Q(w.clientX, w.clientY), $ = _l(s, r, q, { left: T, top: I, right: T, bottom: I }, p);
    Ut = {
      ax: T,
      ay: I,
      cx: w.clientX,
      cy: w.clientY,
      index: $.length ? $[0] : null,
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
    const { x: I, y: H } = Q(w.clientX, w.clientY), [$] = _l(s, r, q, { left: I, top: H, right: I, bottom: H }, p);
    return $ === void 0 ? null : (tt(!0), l.get($) ?? null);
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
    const H = Number(I.dataset.index), $ = r[H];
    $ && a.activate && a.activate($, w, I, H);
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
      ee && w.some((T) => T.isIntersecting) && At();
    },
    { rootMargin: "0px 0px " + Ic + "px 0px" }
  );
  os.observe(t);
  let ls = 3, is = 0;
  function ca() {
    !a.readAhead || a.sparing || ls-- <= 0 || (ce = null, d = P_(n, {
      next: (w) => ee ? Or(w) : [],
      colour: je,
      arrived: () => {
        d.freshen() && tt();
      },
      idle: Qt,
      lost: () => {
        d = null, ka(), ya(), It(), is = setTimeout(() => {
          ca(), It();
        }, $_);
      }
    }));
  }
  return q = n.clientWidth, At(), ca(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      W++, te = !1;
      for (const I of K?.pictures ?? []) I.complete || I.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: w, beside: T, pictures: [] }, L = !0, $t = Gt();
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
      T !== B && (B = T, ve(), re({ total: B }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of vt) a.fillHead(T, o[w], _e(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), pt(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = O, I = M, H = P) {
      K && (Object.assign(K, { order: I, beside: H }), [I, H] = [M, P]);
      const $ = w === p && I === M && H === P;
      if (!($ && T === O)) {
        if ($ && (He || Fs())) {
          rs(T);
          return;
        }
        p = w, O = T, N = ks(T), M = I, P = H, q = n.clientWidth, ya(), It();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== ee && (ee = w, Zn(), clearTimeout(lt), w && (window.scrollTo(0, fe), Xa(), tt(!0), U ? this.refresh() : Et() ? At() : It()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return U = !ee, U ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : $t = _r(), $t);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return te = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (H) => H.id === w || H.m?.some(($) => $.id === w);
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
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), ab));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Zn(); w >= h && !J(); ) {
        const $ = h;
        if (await At(), h === $) break;
      }
      const T = s.find(($) => $.to > w);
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
        const $ = _e(H), me = r.length;
        if (J() || H + $.length < me - Mi) return { from: H, day: I, items: $ };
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
      W++, ee = !1, n.removeEventListener("click", jn), n.removeEventListener("pointerover", Qn), n.removeEventListener("pointerleave", Qn), rn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", dn), clearTimeout(lt), n.removeEventListener("pointerdown", Tt), window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Bt), window.removeEventListener("pointercancel", Bt), window.removeEventListener("scroll", vr), Ja.disconnect(), os.disconnect(), clearTimeout(Sn), clearTimeout(Be), clearTimeout(is), cancelAnimationFrame(ye), cancelAnimationFrame(de), ka(), d?.destroy(), cancelAnimationFrame(Jn), Cn?.remove();
    }
  };
}
var mb = /* @__PURE__ */ E("<small> </small>"), _b = /* @__PURE__ */ E('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), bb = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Wc(n, t) {
  Lt(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Is), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), g = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), m = se(t, "selectedKeys", 19, () => []), x = se(t, "onActivate", 3, () => {
  }), _ = se(t, "onMenu", 3, null), p = se(t, "onDay", 3, () => {
  }), k = se(t, "onOverride", 3, async () => null), M = se(t, "onExcludeFolder", 3, () => {
  }), P = se(t, "onState", 3, () => {
  }), O = se(t, "onSweepStart", 3, () => {
  }), N = se(t, "onSweepMove", 3, () => {
  }), A = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ V(null), B = /* @__PURE__ */ V(null), F = /* @__PURE__ */ V(null), S = null, C = "", L = "";
  const q = /* @__PURE__ */ Y(() => new Set(m())), W = { null: "exclude", exclude: "include", include: "clear" };
  function de(X) {
    const we = X.toLowerCase().startsWith(zs.toLowerCase()) ? X.slice(zs.length + 1) : X;
    return we.length > 64 ? "…" + we.slice(-64) : we;
  }
  function re(X) {
    const we = document.createElement("div");
    we.className = "tile-path", X.appendChild(we);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", X.appendChild(Fe);
    const _e = document.createElement("button");
    _e.className = "dirchip", _e.type = "button", _e.textContent = "Exclude folder", X.appendChild(_e);
  }
  function ee(X, we) {
    const Fe = X.querySelector(".tile-path");
    Fe && (Fe.textContent = we.p ? de(we.p) : "");
    const _e = X.querySelector(".dirchip");
    if (_e) {
      const $e = od(we.p ?? ""), oe = $e !== "" && ki(g(), $e);
      _e.hidden = $e === "", _e.disabled = oe, _e.dataset.state = oe ? "exclude" : "none", _e.title = oe ? `Already excluded: ${$e}` : `Exclude everything in ${$e}, subfolders too`;
    }
    const Le = X.querySelector(".chip");
    Le && (Le.dataset.state = we.o || "none", Le.textContent = we.o === "exclude" ? "Excluded" : we.o === "include" ? "Kept" : "Exclude this file", Le.title = we.o === "exclude" ? "You excluded this file. Click to keep it" : we.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const fe = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ Y(() => d() === "beside"), U = n_();
  let K = !0, te = !1;
  function J() {
    if (K && e(z).clientWidth > 0) {
      const X = ks(i());
      U.update(S.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), te, e(fe), e(ge), X), K = !1;
    }
    return U;
  }
  const Me = (X) => c() ? J().dayAt(X) : void 0;
  let Ce = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ie() {
    K = !0, e(fe) && requestIdleCallback(() => {
      e(z) && e(fe) && b(Ce, J() && te ? U.months() : []);
    });
  }
  let ve = null;
  function ke(X) {
    const we = X.target.closest(".tile");
    if (!we || X.ctrlKey || X.altKey || X.metaKey) return;
    const Fe = Number(we.dataset.index);
    if (X.key === "Tab" && X.shiftKey) {
      e(F).tabIndex = -1, setTimeout(() => e(F).tabIndex = 0);
      return;
    }
    if (X.key === "Enter" || X.key === " " && h()) {
      X.preventDefault(), X.repeat || x()(S.at(Fe).item, we, Fe, X.shiftKey);
      return;
    }
    const _e = J().step(Fe, X.key, window.innerHeight - e(z).offsetTop, ve);
    _e && (X.preventDefault(), ve = _e.goal, _e.at !== Fe && Ke(_e.at));
  }
  async function Ke(X) {
    pe(X), S.at(X).tile || await S.walkTo(X), S.focus(X);
  }
  function pe(X) {
    const { top: we, height: Fe, lead: _e } = U.rowOf(X), Le = we - _e, $e = Fe + _e, oe = h() ? 78 : 14, ye = Le + $e + e(z).offsetTop + oe - window.innerHeight;
    window.scrollY > Le ? window.scrollTo(0, Le) : window.scrollY < ye && window.scrollTo(0, ye);
  }
  function Ae() {
    S.finishZoom();
    const X = J().firstBelow(window.scrollY);
    X >= 0 && Ke(X);
  }
  function le(X) {
    const we = X.target.closest(".tile"), Fe = we && S.at(Number(we.dataset.index)).item;
    if (!Fe) return;
    const _e = Fe.d ? lr(Fe.d) : "No date";
    we.setAttribute("role", "button"), we.setAttribute("aria-label", Fe.n > 1 ? `${_e}, stack of ${Fe.n}` : _e);
  }
  function xe() {
    e(F).tabIndex = 0, e(F).addEventListener("focus", Ae), e(z).addEventListener("keydown", ke), e(z).addEventListener("pointerdown", () => ve = null), e(z).addEventListener("focusin", le);
  }
  function Ze(X) {
    const we = document.createElement("span");
    we.className = "tick", X.appendChild(we);
  }
  function at(X, we) {
    X.dataset.selected = e(q).has(Ko(we)) ? "on" : "off";
  }
  function Ee() {
    const X = document.createElement("div");
    X.className = "day", X.setAttribute("role", "heading"), X.setAttribute("aria-level", "2");
    const we = document.createElement("button");
    we.type = "button", we.className = "day-name", we.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, X.append(we, Fe), X;
  }
  function Te(X, we, Fe, _e) {
    const Le = Wh(we, Fe);
    X.replaceChildren(...["date", "weekday", "month", "year"].map(($e) => {
      const oe = document.createElement("span");
      return oe.className = $e, oe.textContent = Le[$e], oe;
    })), X.classList.toggle("first", Fe), X.classList.toggle("leads", _e);
  }
  let Xe = /* @__PURE__ */ V(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ V(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ut(X, we) {
    const Fe = e(Ye).find(($e) => $e.t === we), _e = document.createElement("strong");
    _e.textContent = Fe?.title ?? "";
    const Le = document.createElement("span");
    Le.textContent = Fe?.about ?? "", X.replaceChildren(_e, ` ${Fe?.photos.toLocaleString() ?? ""}`, Le), X.title = "";
  }
  function ot(X, { day: we, month: Fe, w: _e, beside: Le, leads: $e, part: oe = 0 }, ye) {
    X.classList.toggle("beside", Le === !0), X.classList.toggle("part", oe > 0);
    const [Be, Ge] = X.children;
    if (Be.disabled = oe > 0, oe) return ut(Be, oe);
    Le ? Te(Be, we, Fe, $e) : Be.replaceChildren(...Kh(we, Fe, _e).flatMap(([kt, ft], it) => {
      const mt = document.createElement("strong");
      return mt.textContent = kt, [it ? " · " : "", mt, ft && " " + ft];
    }));
    const et = we ? lr(we) : "No date";
    Be.title = h() || !we ? "" : `See only ${et}`;
    const tt = h() ? ye.filter((kt) => e(q).has(Ko(kt))).length : 0, st = tt ? tt === ye.length ? "all" : "some" : "none";
    Ge.dataset.state = st, Ge.title = st === "all" ? "Deselect the whole day" : "Select the whole day", Ge.setAttribute("aria-label", `Select the whole day, ${et}`), Ge.setAttribute("aria-pressed", st === "some" ? "mixed" : String(st === "all"));
  }
  hn(() => (S = pb(e(z), e(B), {
    fetchPage: (X) => t.fetchPage(X),
    thumbHash: wi,
    average: Iv,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? re : Ze,
    fill: o() ? ee : at,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(fe)),
    beside: fn(() => e(ge)),
    folded: (X, we) => {
      b(Xe, X, !0), b(Ye, we ?? []);
    },
    makeHead: Ee,
    fillHead: ot,
    head: ({ day: X, at: we, part: Fe }, _e) => {
      !Fe && _e.target.closest(".day-all, .day-name") && p()(X, we);
    },
    laid: ie,
    menu: _() ? (X, we, Fe, _e) => {
      we.preventDefault(), _()(X, Fe, _e, we.clientX, we.clientY);
    } : null,
    onState: (X) => {
      te = X.exhausted ?? te, ie(), P()(X);
    },
    sweepStart: (X, we) => O()(X, we),
    sweepMove: (X) => N()(X),
    sweepEnd: () => A()(),
    activate: async (X, we, Fe, _e) => {
      if (we.target.closest(".dirchip")) {
        M()(X);
        return;
      }
      if (!we.target.closest(".chip")) {
        x()(X, Fe, _e, we.shiftKey);
        return;
      }
      const Le = W[X.o ?? "null"];
      X.o = await k()(X, Le), ee(Fe, X);
    }
  }), C = a(), L = r(), S.setSweeping(h()), S.setActive(c()), o() || xe(), () => S?.destroy())), Pt(() => {
    S?.setSweeping(h());
  }), Pt(() => {
    const X = a(), we = r(), Fe = s(), _e = c(), Le = l(), $e = i(), oe = e(fe), ye = e(ge);
    S && (S.setActive(_e), _e && (K = !0, X !== C ? (C = X, b(Ce, []), S.setLook(Le, $e), S.reset(oe, ye)) : (S.setLook(Le, $e, oe, ye), we !== L && S.regroup()), L = we, Fe !== null && S.setTotal(Fe)));
  });
  function Mt() {
    S?.finishZoom();
  }
  function Ne(X) {
    return S?.walkTo(X);
  }
  function Je() {
    return S?.refresh();
  }
  function ce(X) {
    return S?.at(X);
  }
  function be(X) {
    S?.focus(X);
  }
  async function Re(X) {
    return await S?.indexOf(X) ?? -1;
  }
  function Ue(X) {
    S?.flash(X);
  }
  function lt(X, we) {
    return S?.itemsBetween(X, we) ?? [];
  }
  async function ct(X) {
    return await S?.dayAround(X) ?? { from: X, day: null, items: [] };
  }
  let wt = "";
  Pt(() => {
    const X = g().join(`
`);
    !S || X === wt || (wt = X, S.refill());
  });
  let ne = null, ae = !1;
  Pt(() => {
    const X = m(), we = h();
    !S || X === ne && we === ae || (ne = X, ae = we, S.refill());
  });
  var ze = {
    finishZoom: Mt,
    walkTo: Ne,
    refresh: Je,
    tileAt: ce,
    focusTile: be,
    indexOf: Re,
    flash: Ue,
    itemsBetween: lt,
    dayAround: ct
  }, De = bb();
  zt("resize", ln, () => K = !0);
  var ht = Qe(De);
  {
    var pt = (X) => {
      {
        let we = /* @__PURE__ */ Y(() => !c());
        i_(X, {
          dayAt: Me,
          get months() {
            return e(Ce);
          },
          get hidden() {
            return e(we);
          }
        });
      }
    };
    G(ht, (X) => {
      e(fe) && X(pt);
    });
  }
  var je = v(ht, 2);
  In(je, (X) => b(F, X), () => e(F));
  var Ie = v(je, 2);
  let dt;
  var vt = f(Ie);
  In(vt, (X) => b(B, X), () => e(B)), In(Ie, (X) => b(z, X), () => e(z));
  var yt = v(Ie, 2);
  {
    var gt = (X) => {
      const we = /* @__PURE__ */ Y(() => e(Ye).find((st) => st.t === e(Xe))), Fe = /* @__PURE__ */ Y(() => e(Ye).filter((st) => st.t > e(Xe)));
      var _e = _b(), Le = f(_e), $e = f(Le), oe = v($e), ye = f(oe), Be = v(Le, 2), Ge = f(Be), et = v(Be, 2);
      {
        var tt = (st) => {
          var kt = mb(), ft = f(kt);
          D((it) => j(ft, `Then ${it ?? ""}`), [
            () => e(Fe).map((it) => `${it.photos.toLocaleString()} ${it.title.toLowerCase()}`).join(", ")
          ]), y(st, kt);
        };
        G(et, (st) => {
          e(Fe).length && st(tt);
        });
      }
      D(
        (st, kt) => {
          j($e, `Show ${st ?? ""} more: `), j(ye, kt), j(Ge, e(we)?.about);
        },
        [
          () => e(we)?.photos.toLocaleString(),
          () => e(we)?.title.toLowerCase()
        ]
      ), Z("click", Le, () => S.unfold()), y(X, _e);
    };
    G(yt, (X) => {
      e(Xe) !== null && c() && X(gt);
    });
  }
  return D(() => {
    he(je, "hidden", !c()), dt = Ve(Ie, 1, "canvas", null, dt, { selecting: h() }), he(Ie, "hidden", !c());
  }), y(n, De), Nt(ze);
}
jt(["click"]);
const Ad = "photos.stack", Kc = { on: !0, level: null };
function wb(n) {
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
function yb() {
  return wb(localStorage.getItem(Ad));
}
function Gc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Ad, JSON.stringify(a)), a;
}
function xb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function El(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var kb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Sb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Mb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Eb = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Tb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Ab = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), Rb = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), Pb = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), zb = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Ob(n, t) {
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
      var _ = zb(), p = f(_), k = f(p), M = f(k);
      {
        var P = (F) => {
          var S = kb();
          y(F, S);
        };
        G(M, (F) => {
          e(i) && F(P);
        });
      }
      var O = v(M), N = f(O), A = v(O, 3);
      {
        var z = (F) => {
          var S = Sb(), C = f(S);
          D(() => j(C, t.screen.heading[1])), y(F, S);
        };
        G(A, (F) => {
          t.screen.heading[1] && F(z);
        });
      }
      var B = v(p);
      St(B, 21, a, Ea, (F, S, C) => {
        const L = /* @__PURE__ */ Y(() => e(u).get(e(S).key));
        var q = Pb();
        let W;
        var de = f(q);
        {
          var re = (pe) => {
            const Ae = /* @__PURE__ */ Y(() => l().has(e(S).key));
            var le = Eb(), xe = f(le);
            let Ze;
            var at = f(xe);
            {
              var Ee = (Te) => {
                var Xe = Mb();
                y(Te, Xe);
              };
              G(at, (Te) => {
                e(Ae) && Te(Ee);
              });
            }
            D(
              (Te) => {
                Ze = Ve(xe, 1, "check svelte-1v3p82v", null, Ze, { on: e(Ae) }), he(xe, "aria-checked", e(Ae)), he(xe, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => c(e(S))]
            ), Z("click", xe, (Te) => {
              Te.stopPropagation(), t.oncheck(e(S), C, Te.shiftKey);
            }), y(pe, le);
          };
          G(de, (pe) => {
            e(i) && pe(re);
          });
        }
        var ee = v(de), fe = f(ee), ge = f(fe);
        {
          var U = (pe) => {
            var Ae = Tb(), le = f(Ae);
            D(() => {
              he(Ae, "aria-label", d[e(L)]), he(le, "d", e(L) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(pe, Ae);
          };
          G(ge, (pe) => {
            e(L) && pe(U);
          });
        }
        var K = v(fe, 2);
        {
          var te = (pe) => {
            var Ae = Ab(), le = f(Ae);
            D(
              (xe) => {
                he(Ae, "aria-pressed", o() === e(S).key), j(le, xe);
              },
              [() => c(e(S))]
            ), y(pe, Ae);
          }, J = (pe) => {
            var Ae = un();
            D((le) => j(Ae, le), [() => c(e(S))]), y(pe, Ae);
          };
          G(K, (pe) => {
            t.screen.sheet !== !1 ? pe(te) : pe(J, -1);
          });
        }
        var Me = v(ee), Ce = f(Me), ie = v(Me), ve = f(ie), ke = v(ie);
        {
          var Ke = (pe) => {
            var Ae = Rb(), le = f(Ae);
            D(() => j(le, e(S).detail ?? "")), y(pe, Ae);
          };
          G(ke, (pe) => {
            t.screen.heading[1] && pe(Ke);
          });
        }
        D(
          (pe, Ae) => {
            W = Ve(q, 1, "svelte-1v3p82v", null, W, {
              picked: o() === e(S).key,
              clickable: t.screen.sheet !== !1
            }), Ve(fe, 1, `mark ${e(L) ?? "" ?? ""}`, "svelte-1v3p82v"), he(fe, "title", d[e(L)] ?? ""), j(Ce, pe), j(ve, Ae);
          },
          [() => xt(e(S).paths), () => Bn(e(S).bytes)]
        ), Z("click", q, () => t.onpick(e(S))), y(F, q);
      }), D(() => j(N, t.screen.heading[0] ?? "")), y(x, _);
    };
    G(h, (x) => {
      a().length && x(m);
    });
  }
  y(n, g), Nt();
}
jt(["click"]);
var Cb = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Lb = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), Nb = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Ib = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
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
  var u = Ib();
  let d;
  var g = f(u);
  {
    var h = (P) => {
      var O = Cb();
      y(P, O);
    };
    G(g, (P) => {
      a() && P(h);
    });
  }
  var m = v(g, 2), x = f(m), _ = v(m, 2);
  {
    var p = (P) => {
      var O = Lb(), N = f(O);
      D(() => j(N, r().label)), Z("click", O, () => {
        r().run(), s()();
      }), y(P, O);
    };
    G(_, (P) => {
      r() && P(p);
    });
  }
  var k = v(_, 2);
  {
    var M = (P) => {
      var O = Nb();
      Z("click", O, () => s()()), y(P, O);
    };
    G(k, (P) => {
      a() && P(M);
    });
  }
  bn(u, (P) => wn?.(P)), D(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(x, t.text);
  }), zt("pointerenter", u, i), zt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), za(1, u, () => qo, () => ({ duration: 180 })), za(2, u, () => qo, () => ({ duration: 120 })), y(n, u), Nt();
}
jt(["focusin", "focusout", "click"]);
var Db = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Fb = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), jb = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), Bb = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), Hb = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), qb = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Yb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Ub = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), Wb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Kb = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Gb = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Xb(n, t) {
  Lt(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Set()));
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
  var _ = Gb(), p = v(f(_), 2);
  St(p, 17, () => e(m), (k) => k.key, (k, M) => {
    var P = Kb(), O = Qe(P);
    let N;
    var A = f(O);
    let z;
    var B = v(A, 2);
    {
      var F = (ie) => {
        var ve = Fb(), ke = f(ve);
        {
          var Ke = (Ae) => {
            var le = un("…");
            y(Ae, le);
          }, pe = (Ae) => {
            var le = Db(), xe = f(le);
            D(() => he(xe, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Ae, le);
          };
          G(ke, (Ae) => {
            e(M).loading ? Ae(Ke) : Ae(pe, -1);
          });
        }
        D(() => {
          he(ve, "aria-expanded", e(M).expanded), he(ve, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), he(ve, "title", e(M).expanded ? "Close" : "Open");
        }), Z("click", ve, () => g(e(M).key)), y(ie, ve);
      }, S = (ie) => {
        var ve = jb();
        y(ie, ve);
      };
      G(B, (ie) => {
        e(M).deeper ? ie(F) : ie(S, -1);
      });
    }
    var C = v(B, 2);
    {
      var L = (ie) => {
        var ve = Bb(), ke = f(ve);
        D(() => j(ke, e(M).key)), y(ie, ve);
      }, q = (ie) => {
        var ve = Hb(), ke = f(ve);
        D(() => {
          he(ve, "title", `Show the kept files in ${e(M).key ?? ""}`), j(ke, e(M).name);
        }), Z("click", ve, () => t.onpick(e(M))), y(ie, ve);
      };
      G(C, (ie) => {
        e(M).depth === 0 ? ie(L) : ie(q, -1);
      });
    }
    var W = v(C, 2), de = f(W), re = v(W, 2), ee = f(re), fe = v(re, 2), ge = f(fe);
    {
      var U = (ie) => {
        var ve = qb();
        D(() => {
          ve.disabled = o() || e(M).excluded, he(ve, "aria-label", `Exclude ${e(M).name ?? ""}`), he(ve, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), Z("click", ve, () => t.onexclude(e(M))), y(ie, ve);
      };
      G(ge, (ie) => {
        e(M).depth > 0 && ie(U);
      });
    }
    var K = v(O, 2);
    {
      var te = (ie) => {
        var ve = Yb();
        let ke;
        D((Ke) => ke = qt(ve, "", ke, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(ie, ve);
      }, J = (ie) => {
        var ve = Ub();
        let ke;
        var Ke = f(ve);
        D(
          (pe, Ae, le) => {
            ke = qt(ve, "", ke, pe), j(Ke, `${Ae ?? ""} files directly inside · ${le ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => xt(e(M).here.paths),
            () => Bn(e(M).here.bytes)
          ]
        ), y(ie, ve);
      };
      G(K, (ie) => {
        e(M).expanded && e(M).failed ? ie(te) : e(M).expanded && e(M).here && e(M).here.paths > 0 && ie(J, 1);
      });
    }
    var Me = v(K, 2);
    {
      var Ce = (ie) => {
        var ve = Wb();
        let ke;
        D((Ke) => ke = qt(ve, "", ke, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(ie, ve);
      };
      G(Me, (ie) => {
        e(M).truncated && ie(Ce);
      });
    }
    D(
      (ie, ve, ke) => {
        N = Ve(O, 1, "row svelte-pucy57", null, N, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = qt(A, "", z, ie), j(de, ve), j(ee, ke);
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
var Vb = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), Zb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Jb = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Qb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), $b = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ew = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), tw = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), nw = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function aw(n, t) {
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
  let i = /* @__PURE__ */ V(Ht($h())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Ht(yi())), g = /* @__PURE__ */ V(Ht(window.innerWidth));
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
  var N = nw();
  let A;
  var z = f(N), B = v(f(z), 4), F = f(B), S = v(z, 2);
  {
    var C = (L) => {
      var q = tw();
      {
        const Ze = (Ee, Te = Kt, Xe = Kt, Ye = Kt) => {
          var ut = Vb();
          let ot;
          D(() => {
            ot = Ve(ut, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Xe() }), he(ut, "aria-label", `Reset ${Te() ?? ""}`);
          }), Z("click", ut, function(...Mt) {
            Ye()?.apply(this, Mt);
          }), y(Ee, ut);
        };
        var W = v(f(q), 2);
        St(W, 17, () => r, Ea, (Ee, Te) => {
          var Xe = Jb(), Ye = f(Xe), ut = f(Ye), ot = v(Ye, 2), Mt = f(ot), Ne = v(ot, 2);
          St(Ne, 17, () => e(Te).rows, Ea, (Je, ce) => {
            var be = /* @__PURE__ */ Y(() => Zr(e(ce), 5));
            let Re = () => e(be)[0], Ue = () => e(be)[1], lt = () => e(be)[2], ct = () => e(be)[3], wt = () => e(be)[4];
            const ne = /* @__PURE__ */ Y(() => e(i)[Re()] !== m(Re())[Re()]), ae = /* @__PURE__ */ Y(() => typeof ct() == "function" ? ct()(e(g)) : ct());
            var ze = Zb();
            let De;
            var ht = f(ze), pt = f(ht), je = v(ht, 2), Ie = v(je, 2), dt = v(Ie, 2);
            Ze(dt, Ue, () => e(ne), () => () => M(Re())), D(() => {
              De = Ve(ze, 1, "row svelte-1hh0fwb", null, De, { moved: e(ne) }), j(pt, Ue()), he(je, "min", lt()), he(je, "max", e(ae)), he(je, "step", wt()), he(je, "aria-label", Ue()), rr(je, e(i)[Re()]), he(Ie, "min", lt()), he(Ie, "max", e(ae)), he(Ie, "step", wt()), he(Ie, "aria-label", `${Ue() ?? ""} value`), rr(Ie, e(i)[Re()]);
            }), Z("input", je, (vt) => p({ [Re()]: Number(vt.currentTarget.value) })), Z("input", Ie, (vt) => p({ [Re()]: Number(vt.currentTarget.value) })), y(Je, ze);
          }), D(() => {
            j(ut, e(Te).title), j(Mt, e(Te).note);
          }), y(Ee, Xe);
        });
        var de = v(W, 2), re = f(de), ee = v(de, 2), fe = f(ee), ge = v(ee, 2);
        St(ge, 17, () => Qh, Ea, (Ee, Te) => {
          const Xe = /* @__PURE__ */ Y(() => h(e(Te))), Ye = /* @__PURE__ */ Y(() => e(i)[e(Xe)]), ut = /* @__PURE__ */ Y(() => e(Te).base[e(Xe)]);
          var ot = $b(), Mt = f(ot), Ne = f(Mt), Je = v(Ne), ce = f(Je), be = v(Mt, 2), Re = f(be), Ue = v(be, 2);
          St(Ue, 17, () => o, Ea, (ne, ae) => {
            var ze = /* @__PURE__ */ Y(() => Zr(e(ae), 3));
            let De = () => e(ze)[0], ht = () => e(ze)[1], pt = () => e(ze)[2];
            const je = /* @__PURE__ */ Y(() => e(Ye)[De()] !== e(ut)[De()]);
            var Ie = Qb();
            let dt;
            var vt = f(Ie), yt = f(vt), gt = v(vt, 2), X = v(gt, 2), we = v(X, 2);
            Ze(we, ht, () => e(je), () => () => p({
              [e(Xe)]: { ...e(Ye), [De()]: e(ut)[De()] }
            })), D(() => {
              dt = Ve(Ie, 1, "row svelte-1hh0fwb", null, dt, { moved: e(je) }), j(yt, ht()), he(gt, "max", pt()), he(gt, "step", pt() === 1 ? 0.01 : 1), he(gt, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${ht() ?? ""}`), rr(gt, e(Ye)[De()]), he(X, "max", pt()), he(X, "step", pt() === 1 ? 0.01 : 1), he(X, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${ht() ?? ""} value`), rr(X, e(Ye)[De()]);
            }), Z("input", gt, (Fe) => p({
              [e(Xe)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), Z("input", X, (Fe) => p({
              [e(Xe)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), y(ne, Ie);
          });
          var lt = v(Ue, 2);
          let ct;
          var wt = f(lt);
          D(
            (ne, ae) => {
              j(Ne, `${s[e(Te).dark].title ?? ""} `), j(ce, e(d)), j(Re, s[e(Te).dark].note), ct = qt(lt, "", ct, ne), j(wt, ae);
            },
            [
              () => ({ background: x(e(Ye)) }),
              () => x(e(Ye))
            ]
          ), y(Ee, ot);
        });
        var U = v(ge, 2), K = v(f(U), 4);
        let at;
        var te = f(K), J = f(te), Me = v(te, 2);
        Ze(Me, () => "Blur at the edge", () => e(i).blurEdge !== Kr.blurEdge, () => () => M("blurEdge"));
        var Ce = v(U, 2), ie = v(f(Ce), 4);
        St(ie, 21, () => l, Ea, (Ee, Te) => {
          var Xe = /* @__PURE__ */ Y(() => Zr(e(Te), 2));
          let Ye = () => e(Xe)[0], ut = () => e(Xe)[1];
          var ot = ew(), Mt = f(ot), Ne = f(Mt), Je = v(Mt);
          D(() => {
            j(Ne, Ye()), j(Je, ` — ${ut() ?? ""}`);
          }), y(Ee, ot);
        });
        var ve = v(Ce, 2), ke = v(f(ve), 4), Ke = f(ke), pe = v(Ke, 2), Ae = v(pe, 2), le = f(Ae), xe = v(ke, 2);
        D(() => {
          j(re, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(fe, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), at = Ve(K, 1, "row toggle svelte-1hh0fwb", null, at, { moved: e(i).blurEdge !== Kr.blurEdge }), bh(J, e(i).blurEdge), j(le, e(u) ? "Copied" : "Copy"), rr(xe, e(_));
        }), Z("click", ee, P), Z("change", J, (Ee) => p({ blurEdge: Ee.currentTarget.checked })), Z("click", Ke, () => k(sr)), Z("click", pe, () => k(Kr)), Z("click", Ae, O);
      }
      y(L, q);
    };
    G(S, (L) => {
      e(c) && L(C);
    });
  }
  D(() => {
    A = Ve(N, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), he(B, "title", e(c) ? "Fold away" : "Open"), j(F, e(c) ? "–" : "+");
  }), Ku("innerWidth", (L) => b(g, L, !0)), Z("click", B, () => b(c, !e(c))), y(n, N), Nt();
}
jt(["click", "input", "change"]);
function Tl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var rw = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), sw = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), ow = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), lw = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), iw = /* @__PURE__ */ E("<h2> </h2>"), cw = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), uw = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), dw = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), fw = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), hw = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), vw = /* @__PURE__ */ E("<!> <!> <!>", 1), gw = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), pw = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), mw = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), _w = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), bw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), ww = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), yw = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), xw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), kw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Sw = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), Mw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Ew = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), Tw = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Aw(n, t) {
  Lt(t, !0);
  const a = location.pathname === "/tune", r = new Ug("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? im : w1);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(Ht([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(null), _ = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(!1), M = /* @__PURE__ */ V(!1), P = /* @__PURE__ */ V(!1), O = /* @__PURE__ */ V(!1), N = /* @__PURE__ */ V(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(null), B = /* @__PURE__ */ V(null), F = /* @__PURE__ */ V(0);
  function S() {
    const R = new URLSearchParams(location.search).get("person");
    return !R || !/^[1-9][0-9]*$/.test(R) ? {} : (history.replaceState(null, "", location.pathname), { person: [R] });
  }
  let C = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(Ht(S())), q = /* @__PURE__ */ V("newest");
  const W = /* @__PURE__ */ Y(() => e(q) === "newest" || e(q) === "oldest");
  let de = /* @__PURE__ */ V(Ht(
    dp()
    // how much each style counts in Best photos, remembered too
  ));
  const re = /* @__PURE__ */ Y(() => e(C)?.mix?.sorts.includes(e(q)) ? e(C).mix.groups : null);
  let ee = /* @__PURE__ */ V(Ht(
    Gh()
    // "above" their days, "beside" them, or "off"
  )), fe = /* @__PURE__ */ V(Ht(yb())), ge = /* @__PURE__ */ V(Ht(
    Gp()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ V(null), K = /* @__PURE__ */ V(null), te = /* @__PURE__ */ V(null), J = /* @__PURE__ */ V(null), Me = /* @__PURE__ */ V(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ce = /* @__PURE__ */ Y(() => e(te) ? e(J) : e(K)), ie = /* @__PURE__ */ Y(() => e(te) ? e(Me) : e(N)), ve = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(te) && e(N).total === null ? e(z) : null);
  let ke = /* @__PURE__ */ V(null), Ke = /* @__PURE__ */ V(!1), pe = /* @__PURE__ */ V(Ht([])), Ae = /* @__PURE__ */ V(null), le = null;
  const xe = /* @__PURE__ */ Y(() => rc[e(l)]), Ze = /* @__PURE__ */ Y(() => e(xe).table !== !1), at = /* @__PURE__ */ Y(() => e(Ze) || e(xe).tree === !0), Ee = /* @__PURE__ */ Y(() => e(xe).sheet !== !1 && (e(d) !== null || !e(at))), Te = /* @__PURE__ */ Y(() => ({
    sort: e(q),
    ...e(re) && { mix: ic(lc(e(de), e(re))) },
    ...Object.fromEntries(Object.entries(e(L)).filter(([, R]) => R.length > 0))
  })), Xe = /* @__PURE__ */ Y(() => ({ ...e(Te), ...El(e(fe)) })), Ye = /* @__PURE__ */ Y(() => e(L).kind?.length ? { kind: e(L).kind } : {}), ut = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(te)?.day, ...e(Ye) })), ot = /* @__PURE__ */ Y(() => ({ ...e(ut), ...El(e(fe)) })), Mt = /* @__PURE__ */ Y(() => e(fe).on ? "deck" : "plain"), Ne = /* @__PURE__ */ Y(() => e(pe).map((R) => R.key)), Je = /* @__PURE__ */ Y(() => $0(e(pe))), ce = /* @__PURE__ */ Y(() => Md(e(fe)));
  Pt(() => {
    e(ce), fn(() => {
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
  const be = (R) => e(o) === "grid" ? `grid:${JSON.stringify(R)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ Y(() => be(e(Te))), Ue = /* @__PURE__ */ Y(() => be(e(Xe))), lt = /* @__PURE__ */ Y(() => e(xe).rule === !1 || e(g).size === 0 ? [] : e(c).filter((R) => e(g).has(R.key)).map((R) => e(xe).toRule(R, e(i))).filter((R) => R && ld(e(m)?.rules ?? [], R) !== "exclude")), ct = /* @__PURE__ */ Y(() => (e(m)?.rules ?? []).filter((R) => R.decision === "exclude" && R.term?.column === "dir_under").map((R) => String(R.term.value).replace(/[\\/]+$/, "").toLowerCase())), wt = jh();
  function ne(R, ue = null) {
    const { text: Oe, again: _t, soon: Ct } = Em(R, mn);
    if (mn && ue && _t && e(o) === "grid" && !e(te) && e(N).total === null) {
      const on = String(R).includes("/api/") ? "Your photos did not load" : Oe;
      b(
        z,
        {
          text: on,
          soon: Ct,
          retries: new Set(e(z)?.retries).add(ue)
        },
        !0
      );
      return;
    }
    const sn = new Set(e(A)?.retries);
    ue && _t && sn.add(ue), b(A, { text: Oe, retries: sn }, !0);
  }
  function ae() {
    const { retries: R } = e(A);
    b(A, null);
    for (const ue of R) ue();
  }
  function ze() {
    for (const R of e(z).retries) R();
  }
  Pt(() => {
    if (!e(ve)?.soon) return;
    const R = setInterval(() => document.hidden || ze(), 2e4);
    return () => clearInterval(R);
  });
  async function De(R, ue = null) {
    try {
      return e(A)?.retries.size || b(A, null), await R();
    } catch (Oe) {
      return ne(Oe, ue), null;
    }
  }
  function ht(R, { undo: ue = null } = {}) {
    b(B, { text: R, undo: ue }, !0);
  }
  const pt = () => e(Ce)?.refresh();
  async function je(R) {
    const ue = await R;
    return e(A)?.retries.has(pt) && b(A, null), ue;
  }
  function Ie({ error: R, ...ue }) {
    return R && ne(R, pt), ue;
  }
  const dt = Vu(
    () => {
      b(M, !0), De(async () => {
        const R = e(d), ue = R?.at === "end" || R?.at === void 0 ? void 0 : 0, { stale: Oe, value: _t } = await wt(() => Zt.counts(R, ue));
        Oe || (b(m, _t, !0), b(x, R, !0));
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
    const ue = e(xe).name === "source_folder" && e(i) ? { root: e(i) } : {};
    R && (ue.live = "1");
    const Oe = await De(() => Zt.screen(e(xe).name, ue));
    b(c, Oe?.rows ?? [], !0), b(O, !1);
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
  async function X() {
    await De(
      async () => {
        b(C, await Zt.facets(), !0);
      },
      X
    );
  }
  hn(X), Pt(() => {
    if (!e(C)) return;
    const R = e(C).stacking?.levels ?? [];
    fn(() => {
      const ue = xb(e(fe), R);
      ue !== e(fe) && b(fe, Gc(ue), !0);
    });
  });
  function we(R, ue) {
    b(L, { ...e(L), [R]: ue }, !0);
  }
  function Fe(R) {
    if (e(xe).sheet !== !1) {
      if (e(xe).drill && !e(i)) {
        b(u, R.key, !0), b(
          d,
          {
            ...e(xe).toRule(R, null),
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
          ...e(xe).toRule(R, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), dt();
    }
  }
  function _e(R, ue, Oe) {
    const _t = new Set(e(g)), Ct = !_t.has(R.key), sn = Oe && e(h) !== null ? e(c).findIndex((Jt) => Jt.key === e(h)) : -1, [on, en] = sn < 0 ? [ue, ue] : sn < ue ? [sn, ue] : [ue, sn];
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
  async function ye() {
    b(
      k,
      !0
      // the distinct-content number now says so on its face
    ), si(F), await yt(), dt.now();
  }
  async function Be() {
    if (!e(d)) return;
    b(P, !0);
    const R = e(d).at === "end" ? void 0 : 0, ue = await De(() => Zt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(xe).id} ${e(xe).title}`
      },
      R
    ));
    b(P, !1), ue && (b(d, null), b(u, null), await ye());
  }
  async function Ge() {
    const R = e(lt);
    if (!R.length) {
      Le();
      return;
    }
    b(P, !0);
    for (const ue of R)
      if (!await De(() => Zt.addRule({
        column: ue.column,
        op: ue.op,
        value: ue.value,
        decision: "exclude",
        note: `screen ${e(xe).id} ${e(xe).title}`
      }))) break;
    b(P, !1), Le(), b(d, null), b(u, null), await ye();
  }
  async function et(R) {
    if (!R || ki(e(ct), R)) return;
    b(P, !0);
    const ue = await De(() => Zt.addRule({
      column: "dir_under",
      op: "=",
      value: R,
      decision: "exclude",
      note: `screen ${e(xe).id} ${e(xe).title}`
    }));
    b(P, !1), ue && await ye();
  }
  const tt = (R) => et(od(R.p ?? "")), st = (R) => et(R.key);
  async function kt(R) {
    b(P, !0), await De(() => Zt.deleteRule(R.id)), b(P, !1), await ye();
  }
  async function ft(R, ue) {
    b(P, !0), await De(() => Zt.moveRule(R.id, ue)), b(P, !1), await ye();
  }
  async function it() {
    await De(async () => {
      b(C, await Zt.facets(), !0);
    });
  }
  async function mt(R, ue) {
    const Oe = await De(() => Zt.override(R.s, ue));
    return Oe ? (b(k, !0), dt(), Oe.decision) : R.o ?? null;
  }
  let bt = /* @__PURE__ */ V(null);
  const Et = 15e3;
  let Yt = !1;
  const It = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Qt = mn && xm() && (It || navigator.serviceWorker.controller) ? km({
    onState: (R) => b(bt, R, !0),
    onSaid: At,
    views: $t
  }) : null;
  function $t() {
    const R = El(e(fe)), ue = (Oe) => ({
      sort: Oe,
      ...e(C)?.mix?.sorts.includes(Oe) && { mix: ic(lc(e(de), e(C).mix.groups)) }
    });
    return [
      () => jl("/api/facets"),
      ...[
        { ...ue("newest"), ...R },
        { ...ue("oldest"), ...R },
        { ...ue("best"), ...R },
        ...e(fe).on ? [ue("newest")] : []
      ].map((Oe) => (_t) => jl("/api/photos", kn(Oe, _t)))
    ];
  }
  function At({ signedOut: R, released: ue, changed: Oe }) {
    R ? location.replace("/login") : ue && performance.now() < Et && !e(U) && !e(ke) && !e(Ke) && !e(te) && !window.scrollY ? location.reload() : Oe && (Yt = !0, nn());
  }
  async function nn() {
    !Yt || e(U) || (Yt = !1, e(te) && e(K)?.refresh(), e(Ce)?.refresh(), b(C, await Zt.facets().catch(() => null) ?? e(C), !0));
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
  const kn = (R, ue) => ({ limit: ue ? 1e3 : 200, ...R, ...ue || {} });
  async function Hn(R) {
    if (e(o) !== "grid") return Zt.page(e(d), R);
    const ue = e(Ue), Oe = await je(Zt.photos(kn(e(Xe), R)));
    return e(pe).length && ue === e(Ue) && b(pe, J0(e(pe), Oe.photos.map(hs)), !0), Oe;
  }
  const Oa = (R) => R.m ?? [{ id: R.id, s: R.s, w: R.w, h: R.h }];
  function la(R, ue, Oe, _t = !1) {
    if (e(o) === "grid") {
      if (e(Ke) && !e(te)) {
        if (_t && e(Ae) !== null) {
          const Ct = e(K)?.itemsBetween(e(Ae), Oe) ?? [];
          b(pe, yl(e(pe), Ct.map(hs), !Xn(R)), !0);
        } else
          b(pe, kc(e(pe), hs(R)), !0);
        b(Ae, Oe, !0);
        return;
      }
      Ca(R, ue, Oe);
      return;
    }
    De(() => Zt.revealOrigin(R.id));
  }
  function Ca(R, ue, Oe) {
    b(
      U,
      {
        name: R.k ?? null,
        frames: Oa(R),
        cover: R.id,
        origin: ue && vb(ue),
        prints: ue ? gb(ue) : /* @__PURE__ */ new Map(),
        at: Oe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Xn = (R) => e(pe).some((ue) => ue.key === Ko(R));
  function wa(R, ue) {
    le = {
      from: e(pe),
      adding: R === null || !Xn(R)
    }, ue !== null && b(Ae, ue, !0);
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
  function hr(R, ue) {
    b(Ke, !0), b(pe, kc(e(pe), hs(R)), !0), b(Ae, ue, !0);
  }
  async function vr(R, ue = !1) {
    const Oe = e(Ue), { from: _t, items: Ct } = await e(K)?.dayAround(R) ?? { from: R, items: [] };
    !Ct.length || Oe !== e(Ue) || (b(Ke, !0), b(pe, yl(e(pe), Ct.map(hs), ue || !Ct.every(Xn)), !0), b(Ae, _t, !0));
  }
  function Fn(R, ue) {
    e(Ke) ? vr(ue) : R && Jn({ day: R }, ue);
  }
  const gr = /* @__PURE__ */ Y(() => e(U) !== null && Tl(e(U).at, -1, e(ie).count, e(ie).exhausted) !== null), Cr = /* @__PURE__ */ Y(() => e(U) !== null && Tl(e(U).at, 1, e(ie).count, e(ie).exhausted) !== null), ya = 120;
  let He = !1, xa = 0;
  async function Fs(R, ue = !1) {
    const Oe = performance.now();
    if (!e(U) || He || ue && Oe - xa < ya) return;
    const _t = Tl(e(U).at, R, e(ie).count, e(ie).exhausted);
    if (_t !== null) {
      xa = Oe, He = !0;
      try {
        const Ct = await e(Ce)?.walkTo(_t);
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
    const ue = setTimeout(
      () => {
        for (const Oe of [R + 1, R - 1]) {
          const _t = Oe >= 0 && Oe < e(ie).count ? e(Ce)?.tileAt(Oe)?.item : null;
          _t && !(mn && _t.m) && (new Image().src = jo(_t.s));
        }
      },
      200
    );
    return () => clearTimeout(ue);
  });
  async function Lr() {
    const R = e(U)?.at ?? null;
    b(U, null), await Rr(), R !== null && e(Ce)?.focusTile(R);
  }
  function pr(R) {
    De(() => Zt.revealPhoto(R.id));
  }
  let Vn = /* @__PURE__ */ V(!1);
  const Nr = (R) => rs(() => Zt.fixStack(R));
  async function rs(R) {
    if (e(Vn)) return !1;
    b(Vn, !0);
    try {
      return await De(async () => (await R(), !0)) ? (e(
        te
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(Ce)?.refresh(), !0) : !1;
    } finally {
      b(Vn, !1);
    }
  }
  async function Ka(R, ue) {
    const { frames: Oe, cover: _t, taken: Ct } = e(U), sn = R === "cover" ? Ym(Oe, ue) : R === "remove" ? Um(ue) : Wm(Oe, Ct);
    if (!await Nr(sn)) return;
    ht(R === "reset" && Oe.length === 1 ? "Put back in its stack" : Ir[R]);
    const on = R === "remove" ? Oe.filter((Jt) => Jt.id !== ue.id) : Oe, en = R === "cover" ? ue : on.find((Jt) => Jt.id === _t) ?? on[0];
    await ss(en) && (e(U).taken = R === "remove" ? [...Ct, ue.s] : R === "reset" ? [] : Ct);
  }
  async function ss(R) {
    if (!e(U)) return !1;
    const ue = R ? await e(Ce)?.indexOf(R.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (ue < 0)
      return b(U, null), !1;
    const { item: Oe, tile: _t } = e(Ce).tileAt(ue);
    return Ca(Oe, _t, ue), e(U).still = !0, !0;
  }
  const Ir = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Dr = "out", Ga = /* @__PURE__ */ Y(() => e(L).kind?.includes(Dr) ?? !1);
  async function Fr(R, ue) {
    if (!await rs(() => Zt.takeOut(R, ue))) return !1;
    ht(`${xt(R.length)} ${R.length === 1 ? "photo" : "photos"} ${ue ? "taken out" : "put back"}`, { undo: () => Fr(R, !ue) }), await X();
    const Oe = e(C)?.dimensions.find((_t) => _t.name === "kind")?.options ?? [];
    return e(Ga) && !Oe.some((_t) => _t.value === Dr) && we("kind", []), !0;
  }
  async function js() {
    await Fr(e(pe).flatMap((R) => R.shas), !e(Ga)) && Or();
  }
  async function jr(R) {
    const { frames: ue, cover: Oe } = e(U);
    if (!await Fr([R.s], !e(Ga))) return;
    const _t = ue.filter((Ct) => Ct.id !== R.id);
    await ss(_t.find((Ct) => Ct.id === Oe) ?? _t[0]);
  }
  async function mr() {
    const [R] = e(pe)[0].ids, { photos: ue } = e(Je);
    if (!await Nr(qm(e(pe)))) return;
    Or(), ht(`Stacked ${xt(ue)} photos`);
    const Oe = await e(K)?.indexOf(R) ?? -1;
    Oe >= 0 && e(K).flash(Oe);
  }
  function ka(R, ue, Oe, _t, Ct) {
    b(ke, { item: R, tile: ue, at: Oe, x: _t, y: Ct }, !0);
  }
  function Br() {
    const R = e(ke)?.at ?? null;
    b(ke, null), R !== null && e(Ce)?.focusTile(R);
  }
  function Zn({ item: R, tile: ue, at: Oe }) {
    return [
      {
        label: R.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ca(R, ue, Oe)
      },
      ...e(te) ? [] : [
        {
          label: "Same day",
          run: () => Jn({ photo: R.id }, Oe)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => pr(R) }],
      ...e(te) ? [] : [
        {
          label: Xn(R) ? "Deselect" : "Select",
          run: () => hr(R, Oe)
        }
      ],
      ...e(Ke) && !e(te) && e(W) && e(ee) !== "off" ? [{ label: "Select whole day", run: () => vr(Oe, !0) }] : []
    ];
  }
  const _r = (R) => Zt.day({ photo: R, ...e(Ye) }).catch(() => null), Xa = (R) => location.pathname + (R ? `?day=${R}` : "");
  async function Va(R, ue) {
    const Oe = await De(() => Zt.day({ ...R, ...e(Ye) }), ue);
    return Oe && !Oe.day && ht("That photo has no date, so it is not in any day"), Oe?.day ? Oe : null;
  }
  let Ut = null;
  async function Jn(R, ue) {
    const Oe = await Va(R, () => Jn(R, ue));
    if (!Oe || e(te)) return;
    const _t = R.photo ?? null;
    b(U, null), Ut = ue, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _t, entered: !0 }, "", Xa(Oe.day)), b(te, { ...Oe, photo: _t }, !0);
  }
  async function Cn(R) {
    const ue = await Va({ day: R }, () => Cn(R));
    !ue || !e(te) || (history.replaceState({ ...history.state, photo: null }, "", Xa(ue.day)), b(te, { ...ue, photo: null }, !0));
  }
  function ia() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Xa(null)), Q();
  }
  async function Q() {
    b(U, null), b(ke, null), e(te) && (b(te, null), await Rr(), Ut !== null && e(K)?.flash(Ut), Ut = null);
  }
  async function Pe() {
    const R = new URLSearchParams(location.search).get("day"), ue = R ? await Va({ day: R }, Pe) : null;
    if (!ue) {
      Q();
      return;
    }
    b(U, null), b(ke, null), b(te, { ...ue, photo: history.state?.photo ?? null }, !0);
  }
  hn(Pe), Pt(() => {
    const R = e(te)?.photo, ue = e(J);
    !R || !ue || fn(async () => {
      const Oe = await ue.indexOf(R);
      Oe < 0 || e(te)?.photo !== R || (await ue.walkTo(Oe), ue.flash(Oe));
    });
  });
  const qe = (R) => je(Zt.photos({ limit: 500, ...e(ot), ...R || {} }));
  async function Tt() {
    const { photos: R } = e(Je);
    try {
      await navigator.clipboard.writeText(t_(
        {
          stacking: e(fe),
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
    R.key !== "Escape" || e(o) !== "grid" || e(U) || e(ke) || document.querySelector(".popover") || (e(te) ? ia() : e(pe).length ? qn() : b(Ke, !1));
  }
  Pt(() => {
    document.title = e(te) ? `${lr(e(te).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Bt = Tw();
  zt("popstate", ln, Pe), zt("keydown", ln, Ot, !0);
  var an = Qe(Bt);
  {
    var jn = (R) => {
      var ue = ow(), Oe = f(ue);
      {
        var _t = (on) => {
          var en = rw();
          y(on, en);
        }, Ct = (on) => {
          var en = sw(), Jt = Qe(en), tn = f(Jt), La = v(Jt, 2);
          D(() => j(tn, e(ve).text)), Z("click", La, ze), y(on, en);
        };
        G(Oe, (on) => {
          e(ve).soon ? on(_t) : on(Ct, -1);
        });
      }
      var sn = v(Oe, 2);
      Z("click", sn, Gt), y(R, ue);
    }, Za = (R) => {
      var ue = ta(), Oe = Qe(ue);
      {
        let _t = /* @__PURE__ */ Y(() => e(W) ? e(ee) : null), Ct = /* @__PURE__ */ Y(() => !mn && e(fe).on && e(pe).length > 1 ? mr : null), sn = /* @__PURE__ */ Y(() => Gi ? js : null), on = /* @__PURE__ */ Y(() => mn ? Gt : null);
        lh(Oe, () => e(s), (en, Jt) => {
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
              return e(fe);
            },
            get total() {
              return e(ie).total;
            },
            get tiles() {
              return e(ie).tiles;
            },
            get stacked() {
              return e(ie).stacked;
            },
            get loading() {
              return e(ie).loading;
            },
            get day() {
              return e(te);
            },
            onday: Cn,
            onleaveday: ia,
            get selecting() {
              return e(Ke);
            },
            get selectedTally() {
              return e(Je);
            },
            onfilter: we,
            onsort: (tn) => b(q, tn, !0),
            get mixes() {
              return e(re);
            },
            get mix() {
              return e(de);
            },
            onmix: (tn) => b(de, fp(tn), !0),
            ondates: (tn) => b(ee, Xh(tn), !0),
            onstack: (tn) => b(fe, Gc(tn), !0),
            get size() {
              return e(ge);
            },
            onzoom: (tn) => b(ge, Xp(tn), !0),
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
      y(R, ue);
    };
    G(an, (R) => {
      e(ve) ? R(jn) : e(o) === "grid" && R(Za, 1);
    });
  }
  var br = v(an, 2);
  {
    var Qn = (R) => {
      aw(R, {});
    };
    G(br, (R) => {
      a && R(Qn);
    });
  }
  var rn = v(br, 2);
  let dn;
  var Sn = f(rn);
  {
    var Ja = (R) => {
      var ue = gw(), Oe = f(ue), _t = v(Oe, 4);
      St(_t, 21, () => rc, Ea, (vn, An, Ia) => {
        var cn = lw();
        let $n;
        var Sa = f(cn), Qa = f(Sa), Rn = v(Sa, 1, !0);
        D(() => {
          $n = Ve(cn, 1, "nav svelte-1n46o8q", null, $n, { on: Ia === e(l) }), he(cn, "aria-current", Ia === e(l) ? "page" : void 0), j(Qa, e(An).id), j(Rn, e(An).title);
        }), Z("click", cn, () => b(l, Ia, !0)), y(vn, cn);
      });
      var Ct = v(_t, 2);
      {
        var sn = (vn) => {
          var An = iw(), Ia = f(An);
          D(() => j(Ia, e(xe).picker)), y(vn, An);
        };
        G(Ct, (vn) => {
          e(xe).picker && vn(sn);
        });
      }
      var on = v(Ct, 2);
      {
        var en = (vn) => {
          var An = vw(), Ia = Qe(An);
          {
            var cn = (Rn) => {
              var Yn = fw(), Un = f(Yn);
              {
                var Ma = (Fa) => {
                  var ja = cw(), Wn = Qe(ja), Ba = /* @__PURE__ */ Y(() => oe.bind(null, !0)), Bs = v(Wn, 2), Hs = f(Bs);
                  D(() => j(Hs, `in ${e(i) ?? ""}`)), Z("click", Wn, function(...qs) {
                    e(Ba)?.apply(this, qs);
                  }), y(Fa, ja);
                }, Da = (Fa) => {
                  var ja = dw(), Wn = Qe(ja), Ba = f(Wn), Bs = v(Wn, 2);
                  {
                    var Hs = (qs) => {
                      var zd = uw();
                      y(qs, zd);
                    };
                    G(Bs, (qs) => {
                      e(c)[0]?.scope === "whole inventory" && qs(Hs);
                    });
                  }
                  D(() => j(Ba, e(xe).relive)), Z("click", Wn, () => yt(!0)), y(Fa, ja);
                };
                G(Un, (Fa) => {
                  e(xe).drill && e(i) ? Fa(Ma) : Fa(Da, -1);
                });
              }
              y(Rn, Yn);
            };
            G(Ia, (Rn) => {
              (e(xe).drill && e(i) || e(xe).relive) && Rn(cn);
            });
          }
          var $n = v(Ia, 2);
          {
            var Sa = (Rn) => {
              var Yn = hw();
              y(Rn, Yn);
            };
            G($n, (Rn) => {
              e(O) && Rn(Sa);
            });
          }
          var Qa = v($n, 2);
          {
            let Rn = /* @__PURE__ */ Y(() => e(m)?.rules ?? []);
            Ob(Qa, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(xe);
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
              oncheck: _e
            });
          }
          y(vn, An);
        };
        G(on, (vn) => {
          e(Ze) && vn(en);
        });
      }
      var Jt = v(on, 2);
      {
        var tn = (vn) => {
          Xb(vn, {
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
        G(Jt, (vn) => {
          e(xe).tree && vn(tn);
        });
      }
      var La = v(Jt, 2);
      {
        let vn = /* @__PURE__ */ Y(() => e(m)?.rules ?? []), An = /* @__PURE__ */ Y(() => e(m)?.unmatched ?? null);
        Z0(La, {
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
      H0(Na, { oncomplete: it }), Z("click", Oe, () => b(o, "grid")), y(R, ue);
    };
    G(Sn, (R) => {
      e(o) === "triage" && R(Ja);
    });
  }
  var os = v(Sn, 2), ls = f(os);
  {
    var is = (R) => {
      var ue = yw(), Oe = Qe(ue), _t = f(Oe), Ct = v(Oe, 2), sn = f(Ct), on = v(Ct, 2);
      Vg(on, {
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
          P0(cn, {});
        };
        G(en, (cn) => {
          e(xe).name === "dimensions" && cn(Jt);
        });
      }
      var tn = v(en, 2);
      {
        var La = (cn) => {
          var $n = pw(), Sa = f($n), Qa = f(Sa), Rn = v(Sa, 2), Yn = f(Rn);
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
            G(Yn, (Wn) => {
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
          ), Z("click", Da, Ge), Z("click", ja, Le), y(cn, $n);
        };
        G(tn, (cn) => {
          e(g).size && cn(La);
        });
      }
      var Na = v(tn, 2);
      {
        let cn = /* @__PURE__ */ Y(() => e(x) === e(d) ? e(m) : null);
        W0(Na, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(xe);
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
          var $n = mw(), Sa = f($n), Qa = f(Sa);
          {
            var Rn = (Un) => {
              var Ma = un("No kept files match.");
              y(Un, Ma);
            }, Yn = (Un) => {
              var Ma = un();
              D((Da) => j(Ma, `${Da ?? ""} files${e(N).loading ? " · loading…" : ""}`), [() => xt(e(N).total ?? e(N).count)]), y(Un, Ma);
            };
            G(Qa, (Un) => {
              e(N).exhausted && !e(N).count ? Un(Rn) : Un(Yn, -1);
            });
          }
          y(cn, $n);
        }, Ia = (cn) => {
          var $n = ww(), Sa = f($n);
          {
            var Qa = (Yn) => {
              var Un = _w();
              y(Yn, Un);
            }, Rn = (Yn) => {
              var Un = bw(), Ma = Qe(Un), Da = f(Ma), Fa = v(Ma, 2), ja = f(Fa);
              D(() => {
                j(Da, `${e(xe).prompt ?? ""} on the left`), j(ja, `Its files appear here${e(xe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Yn, Un);
            };
            G(Sa, (Yn) => {
              e(xe).sheet === !1 ? Yn(Qa) : Yn(Rn, -1);
            });
          }
          y(cn, $n);
        };
        G(vn, (cn) => {
          e(Ee) ? cn(An) : cn(Ia, -1);
        });
      }
      D(() => {
        j(_t, e(xe).title), j(sn, e(xe).blurb);
      }), y(R, ue);
    };
    G(ls, (R) => {
      e(o) === "triage" && R(is);
    });
  }
  var ca = v(ls, 2);
  {
    var w = (R) => {
      var ue = ta(), Oe = Qe(ue);
      oo(Oe, () => e(o), (_t) => {
        {
          let Ct = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ce) : ""), sn = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), on = /* @__PURE__ */ Y(() => e(o) === "triage"), en = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Ke)), Jt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(Mt) : "plain"), tn = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ge) : void 0), La = /* @__PURE__ */ Y(() => !e(te)), Na = /* @__PURE__ */ Y(() => e(o) === "grid" && e(W) ? e(q) : null), vn = /* @__PURE__ */ Y(() => e(o) === "grid" ? ka : null);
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
                return e(ee);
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
            (An) => b(K, An, !0),
            () => e(K)
          );
        }
      }), y(R, ue);
    };
    G(ca, (R) => {
      (e(Ee) || e(o) === "grid") && R(w);
    });
  }
  var T = v(ca, 2);
  {
    var I = (R) => {
      var ue = Ew(), Oe = f(ue);
      {
        var _t = (en) => {
          var Jt = xw(), tn = v(Qe(Jt), 2);
          Z("click", tn, ia), y(en, Jt);
        }, Ct = (en) => {
          var Jt = kw(), tn = v(Qe(Jt), 2);
          Z("click", tn, () => b(L, {}, !0)), y(en, Jt);
        }, sn = /* @__PURE__ */ Y(() => Object.values(e(L)).some((en) => en.length)), on = (en) => {
          var Jt = Mw(), tn = v(Qe(Jt), 2);
          {
            var La = (Na) => {
              var vn = Sw();
              Z("click", vn, () => location.assign("/add")), y(Na, vn);
            };
            G(tn, (Na) => {
              mn || Na(La);
            });
          }
          y(en, Jt);
        };
        G(Oe, (en) => {
          e(te) ? en(_t) : e(sn) ? en(Ct, 1) : en(on, -1);
        });
      }
      y(R, ue);
    };
    G(T, (R) => {
      e(o) === "grid" && e(ie).total === 0 && !e(ie).loading && R(I);
    });
  }
  var H = v(T, 2);
  {
    var $ = (R) => {
      {
        let ue = /* @__PURE__ */ Y(() => JSON.stringify(e(ut)));
        In(
          Wc(R, {
            get key() {
              return e(ue);
            },
            get grouped() {
              return e(ce);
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
            onState: (Oe) => b(Me, { ...e(Me), ...Ie(Oe) }, !0)
          }),
          (Oe) => b(J, Oe, !0),
          () => e(J)
        );
      }
    };
    G(H, (R) => {
      e(te) && R($);
    });
  }
  var me = v(rn, 2);
  {
    var Se = (R) => {
      {
        let ue = /* @__PURE__ */ Y(() => mn ? null : e(U).name), Oe = /* @__PURE__ */ Y(() => e(te) ? null : (sn) => Jn({ photo: sn }, e(U).at)), _t = /* @__PURE__ */ Y(() => mn ? null : pr), Ct = /* @__PURE__ */ Y(() => Gi ? jr : null);
        M0(R, {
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
            return e(ue);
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
            return e(Oe);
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
    G(me, (R) => {
      e(U) && R(Se);
    });
  }
  var We = v(me, 2);
  {
    var rt = (R) => {
      {
        let ue = /* @__PURE__ */ Y(() => Zn(e(ke)));
        bi(R, {
          get x() {
            return e(ke).x;
          },
          get y() {
            return e(ke).y;
          },
          get items() {
            return e(ue);
          },
          onclose: Br
        });
      }
    };
    G(We, (R) => {
      e(ke) && R(rt);
    });
  }
  var nt = v(We, 2);
  let Rt;
  var Xt = f(nt);
  {
    var aa = (R) => {
      {
        let ue = /* @__PURE__ */ Y(() => e(A)?.text), Oe = /* @__PURE__ */ Y(() => e(A)?.retries.size ? { label: "Try again", run: ae } : null);
        Xc(R, {
          error: !0,
          get text() {
            return e(ue);
          },
          get action() {
            return e(Oe);
          },
          onclose: () => b(A, null)
        });
      }
    };
    G(Xt, (R) => {
      e(A) && R(aa);
    });
  }
  var ua = v(Xt, 2);
  {
    var Vt = (R) => {
      var ue = ta(), Oe = Qe(ue);
      oo(Oe, () => e(B), (_t) => {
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
      }), y(R, ue);
    };
    G(ua, (R) => {
      e(B) && R(Vt);
    });
  }
  D(() => {
    dn = Ve(rn, 1, "shell", null, dn, { bare: e(o) === "grid" }), Rt = Ve(nt, 1, "status", null, Rt, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(Ke) && !e(te))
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
function Rw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Zc({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Pw(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const zw = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Jc = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Ow = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), Cw = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), Lw = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), Nw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Iw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Dw = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Fw = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), jw = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Bw = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), Hw = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), qw = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), Yw = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), Uw = /* @__PURE__ */ E("<button><!> <!></button>"), Ww = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), Kw = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), Gw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), Xw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Vw = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), Zw = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), Jw = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function Qw(n, t) {
  Lt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const ce = new URLSearchParams(location.search).get("list");
    return So.find((be) => be.list === ce) ?? So[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, g = /* @__PURE__ */ V(null), h = 0, m = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, _ = /* @__PURE__ */ V(!1), p = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V([]), M = /* @__PURE__ */ V(""), P = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ Y(() => e(p) || e(s).list === "rules");
  async function N(ce = !1) {
    if (ce && (e(c) || !e(l))) return;
    const be = ce ? h : ++h;
    b(c, !0), b(u, "");
    try {
      const Re = await Zt.out({ list: e(s).list, ...ce ? e(l) : {} });
      if (be !== h) return;
      b(o, ce ? [...e(o), ...Re.photos] : Re.photos), b(l, Re.next), Re.counts && b(i, Re.counts);
    } catch (Re) {
      be === h && b(u, Re.message, !0);
    } finally {
      be === h && b(c, !1);
    }
  }
  function A(ce) {
    history.replaceState(null, "", ce === So[0] ? "/out" : `/out?list=${ce.list}`), b(s, ce), b(o, []), b(l, null), d = null, b(k, []), L(), scrollTo(0, 0), N();
  }
  async function z(ce, be) {
    L();
    const Re = ce.shiftKey ? d : null;
    if (e(O)) {
      b(k, Rw(e(k), Vc(e(o), be, Re))), d = be;
      return;
    }
    const Ue = Re === null ? !e(o)[be].hidden : e(o)[Re].hidden, lt = Vc(e(o), be, Re);
    d = be;
    try {
      const ct = await Zt.hide(lt, Ue);
      b(o, Pw(e(o), ct.photos, ct.hidden)), b(i, { ...e(i), marked: ct.marked }), b(u, "");
    } catch (ct) {
      b(u, ct.message, !0);
    }
  }
  async function B(ce) {
    try {
      await navigator.clipboard.writeText(ce.join(`
`)), b(M, ce.length === 1 ? "ID copied" : `${xt(ce.length)} IDs copied`, !0), setTimeout(() => b(M, ""), 2e3);
    } catch (be) {
      b(u, be.message, !0);
    }
  }
  function F(ce) {
    b(p, ce, !0), b(k, []), d = null;
  }
  function S() {
    b(_, !1), L();
  }
  function C(ce, be) {
    if (ce.pointerType !== "mouse" || be.hidden && !e(_) || !be.th) return;
    const Re = ce.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Ue = Re.right + 540 < document.documentElement.clientWidth;
        b(m, {
          src: Zc(be, { large: !0, show: e(_) }),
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
    const ce = new IntersectionObserver(([be]) => be.isIntersecting && N(!0), { rootMargin: "1200px" });
    return ce.observe(e(g)), () => ce.disconnect();
  });
  var q = Jw();
  zt("scroll", ln, L), zt("blur", ln, S), zt("visibilitychange", Su, () => document.hidden && S());
  var W = Qe(q);
  rl(W, { title: "Triaged out" });
  var de = v(W, 2), re = f(de), ee = f(re);
  St(ee, 17, () => So, (ce) => ce.list, (ce, be) => {
    var Re = Cw(), Ue = f(Re), lt = v(Ue);
    {
      var ct = (wt) => {
        var ne = Ow(), ae = f(ne);
        D((ze) => j(ae, ze), [() => xt(e(i)[e(be).list])]), y(wt, ne);
      };
      G(lt, (wt) => {
        e(i) && wt(ct);
      });
    }
    D(() => {
      he(Re, "aria-pressed", e(be) === e(s)), j(Ue, e(be).title);
    }), Z("click", Re, () => A(e(be))), y(ce, Re);
  });
  var fe = v(ee, 2), ge = f(fe);
  {
    var U = (ce) => {
      var be = Lw();
      D(() => he(be, "aria-pressed", e(p))), Z("click", be, () => F(!e(p))), y(ce, be);
    };
    G(ge, (ce) => {
      e(s).list !== "rules" && ce(U);
    });
  }
  var K = v(ge, 2), te = f(K), J = v(re, 2), Me = f(J), Ce = v(Me);
  {
    var ie = (ce) => {
      var be = un();
      D((Re) => j(be, `Another ${Re ?? ""} have no preview to show.`), [() => xt(e(i).no_preview)]), y(ce, be);
    };
    G(Ce, (ce) => {
      e(s).list === "rules" && e(i)?.no_preview && ce(ie);
    });
  }
  var ve = v(J, 2);
  {
    var ke = (ce) => {
      var be = Nw();
      y(ce, be);
    }, Ke = (ce) => {
      var be = Iw();
      y(ce, be);
    };
    G(ve, (ce) => {
      e(O) ? ce(ke) : e(s).list === "picked" && ce(Ke, 1);
    });
  }
  var pe = v(ve, 2);
  {
    var Ae = (ce) => {
      var be = Dw();
      y(ce, be);
    };
    G(pe, (ce) => {
      e(_) && ce(Ae);
    });
  }
  var le = v(pe, 2);
  {
    var xe = (ce) => {
      var be = Fw(), Re = f(be);
      D(() => j(Re, `That did not work: ${e(u) ?? ""}`)), y(ce, be);
    };
    G(le, (ce) => {
      e(u) && ce(xe);
    });
  }
  var Ze = v(le, 2);
  St(Ze, 23, () => e(o), (ce) => ce.s, (ce, be, Re) => {
    var Ue = Uw();
    let lt, ct;
    var wt = f(Ue);
    {
      var ne = (je) => {
        var Ie = jw(), dt = v(f(Ie), 2);
        {
          var vt = (yt) => {
            var gt = un("Hidden from Claude");
            y(yt, gt);
          };
          G(dt, (yt) => {
            e(s).list !== "rules" && yt(vt);
          });
        }
        y(je, Ie);
      }, ae = (je) => {
        var Ie = Hw(), dt = Qe(Ie), vt = v(dt, 2);
        {
          var yt = (gt) => {
            var X = Bw();
            y(gt, X);
          };
          G(vt, (gt) => {
            e(be).hidden && e(s).list !== "rules" && gt(yt);
          });
        }
        D((gt) => he(dt, "src", gt), [() => Zc(e(be), { show: e(_) })]), y(je, Ie);
      }, ze = (je) => {
        var Ie = qw(), dt = f(Ie);
        D(() => j(dt, e(be).name ?? "No preview")), y(je, Ie);
      };
      G(wt, (je) => {
        e(be).hidden && !e(_) ? je(ne) : e(be).th ? je(ae, 1) : je(ze, -1);
      });
    }
    var De = v(wt, 2);
    {
      var ht = (je) => {
        var Ie = Yw(), dt = f(Ie);
        D((vt) => j(dt, vt), [() => Jc(e(be))]), y(je, Ie);
      }, pt = /* @__PURE__ */ Y(() => Jc(e(be)));
      G(De, (je) => {
        e(pt) && je(ht);
      });
    }
    D(
      (je, Ie, dt) => {
        lt = Ve(Ue, 1, "photo svelte-g686va", null, lt, je), he(Ue, "aria-pressed", Ie), he(Ue, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), he(Ue, "title", e(be).name), ct = qt(Ue, "", ct, dt);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(k).includes(e(be).s)
        }),
        () => e(O) ? e(k).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": zw(e(be)),
          "background-image": e(be).hidden && !e(_) && e(be).th ? `url(${wi(e(be).th)})` : null
        })
      ]
    ), Z("click", Ue, (je) => z(je, e(Re))), zt("pointerenter", Ue, (je) => C(je, e(be))), zt("pointerleave", Ue, L), Z("contextmenu", Ue, (je) => {
      je.preventDefault(), L(), b(P, { x: je.clientX, y: je.clientY, s: e(be).s });
    }), y(ce, Ue);
  });
  var at = v(Ze, 2);
  {
    var Ee = (ce) => {
      var be = Ww();
      y(ce, be);
    }, Te = (ce) => {
      var be = Kw(), Re = f(be);
      D(() => j(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(ce, be);
    };
    G(at, (ce) => {
      e(c) ? ce(Ee) : !e(o).length && !e(u) && ce(Te, 1);
    });
  }
  var Xe = v(at, 2);
  In(Xe, (ce) => b(g, ce), () => e(g));
  var Ye = v(de, 2);
  {
    var ut = (ce) => {
      var be = ta(), Re = Qe(be);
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
      }), y(ce, be);
    };
    G(Ye, (ce) => {
      e(P) && ce(ut);
    });
  }
  var ot = v(Ye, 2);
  {
    var Mt = (ce) => {
      var be = Vw(), Re = f(be);
      {
        var Ue = (ct) => {
          var wt = Gw(), ne = f(wt);
          D(() => j(ne, e(M))), y(ct, wt);
        }, lt = (ct) => {
          var wt = Xw(), ne = Qe(wt), ae = f(ne), ze = v(ne, 2), De = f(ze), ht = v(ze, 2);
          D(
            (pt) => {
              j(ae, `${pt ?? ""} selected`), j(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => xt(e(k).length)]
          ), Z("click", ze, () => B(e(k))), Z("click", ht, () => b(k, [])), y(ct, wt);
        };
        G(Re, (ct) => {
          e(M) ? ct(Ue) : ct(lt, -1);
        });
      }
      y(ce, be);
    };
    G(ot, (ce) => {
      (e(k).length || e(M)) && ce(Mt);
    });
  }
  var Ne = v(ot, 2);
  {
    var Je = (ce) => {
      var be = Zw();
      let Re;
      D(() => {
        he(be, "src", e(m).src), Re = qt(be, "", Re, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), y(ce, be);
    };
    G(Ne, (ce) => {
      e(m) && ce(Je);
    });
  }
  D(() => {
    he(K, "aria-pressed", e(_)), j(te, e(_) ? "Blur hidden photos" : "Show hidden photos"), j(Me, `${e(s).about ?? ""} `);
  }), Z("click", K, () => e(_) ? S() : b(_, !0)), y(n, q), Nt();
}
jt(["click", "contextmenu"]);
var $w = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), ey = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), ty = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Rd(n, t) {
  Lt(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ V(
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
  var d = ty();
  zt("scroll", ln, u);
  var g = Qe(d);
  St(g, 23, () => t.faces, (x) => x.id, (x, _, p) => {
    var k = $w();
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
    ), Z("click", k, () => r()(e(_))), zt("pointerenter", k, (O) => c(O, e(_))), zt("pointerleave", k, u), y(x, k);
  });
  var h = v(g, 2);
  {
    var m = (x) => {
      var _ = ey();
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
    G(h, (x) => {
      e(l) && x(m);
    });
  }
  y(n, d), Nt();
}
jt(["click"]);
const Qc = 40;
function ny(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Sr = (n) => n.trim().split(/\s+/).join(" ");
function ay(n, t, a, r) {
  return r.size ? { action: "name", name: Sr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Sr(n), grp: t.grp };
}
const ry = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function sy(n) {
  return ry.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Pd(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var oy = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), ly = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), iy = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function $c(n, t) {
  Lt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(Ht(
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
    A.preventDefault(), Sr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(ay(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = iy(), u = f(c);
  St(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var B = oy();
    D(() => he(B, "src", `/f/${z ?? ""}`)), y(A, B);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), m = v(d, 2), x = f(m), _ = f(x), p = v(x, 2), k = f(p), M = v(p, 2), P = f(M), O = v(m, 2);
  {
    var N = (A) => {
      var z = ly(), B = f(z), F = f(B), S = v(B, 2);
      Rd(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (C) => b(o, Pd(e(o), C.id), !0)
      }), D((C) => j(F, C), [
        () => e(o).size ? `${xt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, z);
    };
    G(O, (A) => {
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
  ), zt("submit", d, i), lo(g, () => e(r), (A) => b(r, A)), Z("click", p, l), Z("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Nt();
}
jt(["click"]);
var cy = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), uy = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), dy = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), fy = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), hy = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), vy = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), gy = /* @__PURE__ */ E("<button> </button>"), py = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), my = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), _y = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function by(n, t) {
  Lt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(Ht(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ V(""), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(!1);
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
  const c = /* @__PURE__ */ Y(() => sy(e(r) ?? [])), u = (S) => b(s, Pd(e(s), S.id), !0);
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
  var x = _y(), _ = Qe(x), p = f(_);
  {
    var k = (S) => {
      var C = cy(), L = f(C);
      ti(L);
      var q = v(L, 2), W = v(q, 2);
      D(() => q.disabled = a()), zt("submit", C, g), lo(L, () => e(l), (de) => b(l, de)), Z("click", W, () => b(i, !1)), y(S, C);
    }, M = (S) => {
      var C = uy(), L = Qe(C), q = f(L), W = v(L, 2), de = f(W), re = v(W, 2), ee = v(re, 2);
      D(
        (fe) => {
          j(q, t.person.name), j(de, `See ${fe ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), ee.disabled = a();
        },
        [() => xt(t.person.photos)]
      ), Z("click", W, () => location.assign(`/?person=${t.person.id}`)), Z("click", re, () => (b(l, t.person.name, !0), b(i, !0))), Z("click", ee, h), y(S, C);
    };
    G(p, (S) => {
      e(i) ? S(k) : S(M, -1);
    });
  }
  var P = v(_, 2);
  {
    var O = (S) => {
      var C = dy();
      y(S, C);
    }, N = (S) => {
      var C = fy(), L = f(C);
      D(() => j(L, `No faces are ${t.person.name ?? ""}’s any more.`)), y(S, C);
    }, A = (S) => {
      var C = vy(), L = Qe(C);
      St(L, 21, () => e(c), (de) => de.level, (de, re) => {
        var ee = hy(), fe = f(ee), ge = v(fe), U = f(ge);
        D(
          (K) => {
            j(fe, `${e(re).title ?? ""} `), j(U, K);
          },
          [() => xt(e(re).faces.length)]
        ), Z("click", ee, () => document.getElementById(e(re).level)?.scrollIntoView({ behavior: "smooth" })), y(de, ee);
      });
      var q = v(L, 2), W = f(q);
      D(() => j(W, `Press the ones that are not ${t.person.name ?? ""}.`)), y(S, C);
    };
    G(P, (S) => {
      e(r) === null ? S(O) : e(c).length ? S(A, -1) : S(N, 1);
    });
  }
  var z = v(P, 2);
  St(z, 17, () => e(c), (S) => S.level, (S, C) => {
    const L = /* @__PURE__ */ Y(() => e(C).faces.filter((te) => !e(s).has(te.id)).map((te) => te.id));
    var q = py(), W = f(q), de = f(W), re = f(de), ee = v(de, 2);
    {
      var fe = (te) => {
        var J = gy(), Me = f(J);
        D(() => {
          J.disabled = a() || !e(L).length, j(Me, e(L).length < e(C).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Z("click", J, () => m(e(L))), y(te, J);
      };
      G(ee, (te) => {
        e(C).level !== "said" && te(fe);
      });
    }
    var ge = v(W, 2), U = f(ge), K = v(ge, 2);
    Rd(K, {
      get faces() {
        return e(C).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), D(() => {
      he(q, "id", e(C).level), j(re, e(C).title), j(U, e(C).about);
    }), y(S, q);
  });
  var B = v(z, 2);
  {
    var F = (S) => {
      var C = my(), L = f(C), q = f(L), W = v(L, 2), de = f(W), re = v(W, 2), ee = v(re, 2), fe = v(ee, 2);
      D(
        (ge, U) => {
          j(q, ge), W.disabled = a(), j(de, `Not ${t.person.name ?? ""}`), ee.disabled = U;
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
      }), Z("click", W, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), lo(re, () => e(o), (ge) => b(o, ge)), Z("click", fe, () => b(s, /* @__PURE__ */ new Set(), !0)), y(S, C);
    };
    G(B, (S) => {
      e(s).size && S(F);
    });
  }
  y(n, x), Nt();
}
jt(["click"]);
var wy = /* @__PURE__ */ E("<option></option>"), yy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), xy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), ky = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), Sy = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), My = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Ey = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Ty = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Ay = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Ry = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Py = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), zy = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), Oy = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Cy = /* @__PURE__ */ E("<button>Show more</button>"), Ly = /* @__PURE__ */ E("<button> </button>"), Ny = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Iy = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Dy(n, t) {
  Lt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(Ht(Qc)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const g = /* @__PURE__ */ Y(() => e(r)?.people.find((re) => re.id === e(i)) ?? null), h = /* @__PURE__ */ Y(() => ny(e(r)?.groups ?? [])), m = /* @__PURE__ */ Y(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (re) => b(s, re.message, !0);
  let _ = 0;
  async function p() {
    clearTimeout(_);
    try {
      b(r, await Zt.people()), si(l);
    } catch (re) {
      x(re);
    }
    e(r)?.matching && (_ = setTimeout(p, 1200));
  }
  async function k(re) {
    if (e(o)) return !1;
    b(o, !0), b(s, "");
    try {
      const { person: ee } = await Zt.name(re);
      return await p(), re.action === "rename" && M(ee, !0), !0;
    } catch (ee) {
      return x(ee), !1;
    } finally {
      b(o, !1);
    }
  }
  function M(re, ee = !1) {
    const fe = re ? `/people?who=${re}` : "/people";
    ee ? history.replaceState(null, "", fe) : history.pushState(null, "", fe), b(i, re, !0), scrollTo(0, 0);
  }
  hn(() => (p(), () => clearTimeout(_))), Pt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var P = Iy();
  zt("popstate", ln, () => b(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Qe(P);
  rl(O, { title: "People" });
  var N = v(O, 2);
  St(N, 21, () => e(r)?.people ?? [], (re) => re.id, (re, ee) => {
    var fe = wy(), ge = {};
    D(() => {
      ge !== (ge = e(ee).name) && (fe.value = (fe.__value = e(ee).name) ?? "");
    }), y(re, fe);
  });
  var A = v(N, 2), z = f(A);
  {
    var B = (re) => {
      var ee = yy(), fe = f(ee);
      D(() => j(fe, `That did not work: ${e(s) ?? ""}`)), y(re, ee);
    };
    G(z, (re) => {
      e(s) && re(B);
    });
  }
  var F = v(z, 2);
  {
    var S = (re) => {
      var ee = xy();
      y(re, ee);
    };
    G(F, (re) => {
      e(r)?.failed && re(S);
    });
  }
  var C = v(F, 2);
  {
    var L = (re) => {
      var ee = ta(), fe = Qe(ee);
      {
        var ge = (U) => {
          var K = ky();
          y(U, K);
        };
        G(fe, (U) => {
          e(s) || U(ge);
        });
      }
      y(re, ee);
    }, q = (re) => {
      var ee = Sy();
      y(re, ee);
    }, W = (re) => {
      var ee = My(), fe = Qe(ee), ge = v(fe, 2);
      oo(ge, () => e(g).id, (U) => {
        by(U, {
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
      }), Z("click", fe, () => M(null)), y(re, ee);
    }, de = (re) => {
      var ee = Ny(), fe = Qe(ee);
      {
        var ge = (Ee) => {
          var Te = Py();
          St(Te, 21, () => e(r).people, (Xe) => Xe.id, (Xe, Ye) => {
            var ut = Ry(), ot = f(ut);
            {
              var Mt = (ct) => {
                var wt = Ey();
                D(() => he(wt, "src", `/f/${e(Ye).face ?? ""}`)), y(ct, wt);
              }, Ne = (ct) => {
                var wt = Ty();
                y(ct, wt);
              };
              G(ot, (ct) => {
                e(Ye).face ? ct(Mt) : ct(Ne, -1);
              });
            }
            var Je = v(ot, 2), ce = f(Je), be = v(Je, 2), Re = f(be), Ue = v(be, 2);
            {
              var lt = (ct) => {
                var wt = Ay(), ne = f(wt);
                D((ae) => j(ne, `${ae ?? ""} to check`), [() => xt(e(Ye).unsure)]), y(ct, wt);
              };
              G(Ue, (ct) => {
                e(Ye).unsure && ct(lt);
              });
            }
            D(
              (ct) => {
                j(ce, e(Ye).name), j(Re, `${ct ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => xt(e(Ye).photos)]
            ), Z("click", ut, () => M(e(Ye).id)), y(Xe, ut);
          }), y(Ee, Te);
        };
        G(fe, (Ee) => {
          e(r).people.length && Ee(ge);
        });
      }
      var U = v(fe, 2);
      {
        var K = (Ee) => {
          var Te = Oy(), Xe = v(f(Te), 4);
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
              var Mt = zy(), Ne = f(Mt), Je = f(Ne);
              D((ce) => j(Je, `Show all ${ce ?? ""}`), [() => xt(e(h).pets.length)]), Z("click", Ne, () => b(d, !0)), y(ot, Mt);
            };
            G(Ye, (ot) => {
              e(h).pets.length > a && !e(d) && ot(ut);
            });
          }
          y(Ee, Te);
        };
        G(U, (Ee) => {
          e(h).pets.length && Ee(K);
        });
      }
      var te = v(U, 2), J = f(te), Me = f(J), Ce = v(J, 2), ie = f(Ce);
      {
        var ve = (Ee) => {
          var Te = un("Finding more photos of the people you named…");
          y(Ee, Te);
        }, ke = (Ee) => {
          var Te = un();
          D((Xe) => j(Te, `${Xe ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => xt(e(h).likely.length)]), y(Ee, Te);
        }, Ke = (Ee) => {
          var Te = un("Everybody you seem to know has a name.");
          y(Ee, Te);
        };
        G(ie, (Ee) => {
          e(r).matching ? Ee(ve) : e(h).likely.length ? Ee(ke, 1) : Ee(Ke, -1);
        });
      }
      var pe = v(Ce, 2);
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
        var xe = (Ee) => {
          var Te = Cy();
          Z("click", Te, () => b(c, e(c) + Qc)), y(Ee, Te);
        };
        G(le, (Ee) => {
          e(m).length > e(c) && Ee(xe);
        });
      }
      var Ze = v(le, 2);
      {
        var at = (Ee) => {
          var Te = Ly(), Xe = f(Te);
          D((Ye) => j(Xe, `Include ${Ye ?? ""} who look like strangers`), [() => xt(e(h).others.length)]), Z("click", Te, () => b(u, !0)), y(Ee, Te);
        };
        G(Ze, (Ee) => {
          e(h).others.length && !e(u) && Ee(at);
        });
      }
      D(() => j(Me, e(r).people.length ? "Who else is here" : "Who is here")), y(re, ee);
    };
    G(C, (re) => {
      e(r) === null ? re(L) : e(r).ready ? e(g) ? re(W, 2) : re(de, -1) : re(q, 1);
    });
  }
  y(n, P), Nt();
}
jt(["click"]);
qv();
pi();
const Fy = { "/add": Bg, "/people": Dy, "/out": Qw };
eh(Fy[location.pathname] ?? Aw, { target: document.getElementById("app") });
