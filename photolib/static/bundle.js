var Vo = Array.isArray, Ld = Array.prototype.indexOf, Oo = Array.prototype.includes, Zo = Array.from, Nd = Object.defineProperty, Mr = Object.getOwnPropertyDescriptor, Id = Object.getOwnPropertyDescriptors, su = Object.prototype, Dd = Array.prototype, ei = Object.getPrototypeOf, Li = Object.isExtensible;
function ps(n) {
  return typeof n == "function";
}
const Kt = () => {
};
function Fd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function ou() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ti(n, t, a = !1) {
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
const On = 2, Es = 4, Jo = 8, lu = 1 << 24, pa = 16, _a = 32, cr = 64, Al = 128, ma = 512, En = 1024, Tn = 2048, Pa = 4096, Kn = 8192, oa = 16384, ns = 32768, Rl = 1 << 25, ur = 65536, Co = 1 << 17, jd = 1 << 18, Cs = 1 << 19, Bd = 1 << 20, qa = 1 << 25, es = 65536, Lo = 1 << 21, ws = 1 << 22, Er = 1 << 23, Tr = Symbol("$state"), iu = Symbol("legacy props"), Hd = Symbol(""), cu = Symbol("attributes"), Pl = Symbol("class"), zl = Symbol("style"), Ol = Symbol("text"), Mo = Symbol("form reset"), uo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), qd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function uu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Yd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Ud(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Wd(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Kd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Gd(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Xd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Vd(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Zd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Jd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Qd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function $d() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ef = 1, tf = 2, du = 4, nf = 8, af = 16, rf = 1, sf = 4, of = 8, lf = 16, cf = 1, uf = 2, df = 4, fu = 1, ff = 2, Mn = Symbol("uninitialized"), hf = "http://www.w3.org/1999/xhtml";
function vf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function gf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function pf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function hu(n) {
  return n === this.v;
}
function mf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function vu(n) {
  return !mf(n, this.v);
}
const _f = [];
function Ni(n, t = !1, a = !1) {
  return Eo(n, /* @__PURE__ */ new Map(), "", _f, null, a);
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
    if (ei(n) === su) {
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
      Lu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Nn = t.p, n ?? /** @type {T} */
  {};
}
function gu() {
  return !0;
}
let Xr = [];
function pu() {
  var n = Xr;
  Xr = [], Fd(n);
}
function Ta(n) {
  if (Xr.length === 0 && !to) {
    var t = Xr;
    queueMicrotask(() => {
      t === Xr && pu();
    });
  }
  Xr.push(n);
}
function bf() {
  for (; Xr.length > 0; )
    pu();
}
function mu(n) {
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
const wf = -7169;
function _n(n, t) {
  n.f = n.f & wf | t;
}
function ni(n) {
  (n.f & ma) !== 0 || n.deps === null ? _n(n, En) : _n(n, Pa);
}
function _u(n) {
  if (n !== null)
    for (const t of n)
      (t.f & On) === 0 || (t.f & es) === 0 || (t.f ^= es, _u(
        /** @type {Derived} */
        t.deps
      ));
}
function bu(n, t, a) {
  (n.f & Tn) !== 0 ? t.add(n) : (n.f & Pa) !== 0 && a.add(n), _u(n.deps), _n(n, En);
}
let mo = !1;
function yf(n) {
  var t = mo;
  try {
    return mo = !1, [n(), mo];
  } finally {
    mo = t;
  }
}
function ai(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Ta(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Ii = !1;
function xf() {
  Ii || (Ii = !0, document.addEventListener(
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
function kf(n, t, a, r = !0) {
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
function Sf(n, t, a, r = a) {
  n.addEventListener(t, () => Wa(a));
  const s = (
    /** @type {any} */
    n[Mo]
  );
  s ? n[Mo] = () => {
    s(), r(!0);
  } : n[Mo] = () => r(!0), xf();
}
function wu(n) {
  let t = 0, a = ts(0), r;
  return () => {
    ii() && (e(a), Qo(() => (t === 0 && (r = fn(() => n(() => no(a)))), t += 1, () => {
      Ta(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, no(a));
      });
    })));
  };
}
var Mf = ur | Cs;
function Ef(n, t, a, r) {
  new Tf(n, t, a, r);
}
class Tf {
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
  #_ = wu(() => (this.#d = ts(this.#g), () => {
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
    }, Mf);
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
        pf();
        return;
      }
      a = !0, r && $d(), this.#i !== null && Qr(this.#i, () => {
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
        ui(this.#o, t);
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
    bu(t, this.#f, this.#p);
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
      return mu(o), null;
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
function Af(n, t, a, r) {
  const s = ro;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ft
  ), c = Rf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & oa) === 0) {
      c();
      try {
        r([...l, ...m]);
      } catch (k) {
        kr(k, i);
      }
      No();
    }
  }
  var g = yu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ Pf(m))).then(d).catch((m) => kr(m, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), No();
  }) : h();
}
function Rf() {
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
function yu() {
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
    equals: hu,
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
function Pf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ft
  );
  r === null && Yd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ts(
    /** @type {V} */
    Mn
  ), l = !Wt, i = /* @__PURE__ */ new Set();
  return Wf(() => {
    var c = (
      /** @type {Effect} */
      Ft
    ), u = ou();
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
        var g = yu();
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
    const h = (m, k = void 0) => {
      g?.(), i.delete(u), k !== Xs && (d.activate(), k ? (o.f |= Er, As(o, k)) : ((o.f & Er) !== 0 && (o.f ^= Er), As(o, m)), d.deactivate());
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
function q(n) {
  const t = /* @__PURE__ */ ro(n);
  return ju(t), t;
}
// @__NO_SIDE_EFFECTS__
function fo(n) {
  const t = /* @__PURE__ */ ro(n);
  return t.equals = vu, t;
}
function zf(n) {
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
function ri(n) {
  var t, a = Ft, r = n.parent;
  if (!dr && r !== null && n.v !== Mn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (oa | Kn)) !== 0)
    return vf(), n.v;
  Ua(r);
  try {
    n.f &= ~es, zf(n), t = Yu(n);
  } finally {
    Ua(a);
  }
  return t;
}
function xu(n) {
  var t = ri(n);
  if (!n.equals(t) && (n.wv = Hu(), (!Dt?.is_fork || n.deps === null) && (Dt !== null ? (Dt.capture(n, t, !0), Cl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    _n(n, En);
    return;
  }
  dr || (Aa !== null ? (ii() || Dt?.is_fork) && Aa.set(n, t) : ni(n));
}
function Of(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Wa(() => {
        t.ac.abort(uo), t.ac = null;
      }), t.fn !== null && (t.teardown = Kt), so(t, 0), ci(t));
}
function ku(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Rs(t);
}
let ol = null, cs = null, Dt = null, Cl = null, Aa = null, Ll = null, to = !1, ll = !1, ms = null, To = null;
var Di = 0;
let Cf = 1;
class Ar {
  id = Cf++;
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
    this.#e = !0, Di++ > 1e3 && (this.#v(), Nf());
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
        throw Eu(c), this.#_() || this.discard(), u;
      }
    if (Dt = null, s.length > 0) {
      var o = Ar.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ms = null, To = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Mu(c, u);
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
    this.#l.clear(), Cl = this, Fi(r), Fi(a), Cl = null, this.#i?.resolve();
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
      bu(t[a], this.#c, this.#u);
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
      Di = 0, Ll = null, ms = null, To = null, ll = !1, Dt = null, Aa = null, Jr.clear();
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
      for (const [h, [m, k]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && m !== r)
            g.current.set(h, [m, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const k = g.async_deriveds.get(h);
          k && m.promise.then(k.resolve).catch(k.reject);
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
            Su(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, m]) => {
            const k = this.current.get(h);
            return k ? k[0] !== m[0] || k[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (oa | Kn | Co)) === 0 && si(h, u, i) && ((h.f & (ws | pa)) !== 0 ? (_n(h, Tn), g.schedule(h)) : g.#c.add(h));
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
    return (this.#i ??= ou()).promise;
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
    if (Ll = t, t.b?.is_pending && (t.f & (Es | Jo | lu)) !== 0 && (t.f & ns) === 0) {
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
function Lf(n) {
  var t = to;
  to = !0;
  try {
    for (var a; ; ) {
      if (bf(), Dt === null)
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
function Nf() {
  try {
    Xd();
  } catch (n) {
    kr(n, Ll);
  }
}
let tr = null;
function Fi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (oa | Kn)) === 0 && go(r) && (tr = /* @__PURE__ */ new Set(), Rs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Iu(r), tr?.size > 0)) {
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
function Su(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & On) !== 0 ? Su(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (ws | pa)) !== 0 && (o & Tn) === 0 && si(s, t, r) && (_n(s, Tn), oi(
        /** @type {Effect} */
        s
      ));
    }
}
function si(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Oo.call(t, s))
        return !0;
      if ((s.f & On) !== 0 && si(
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
function oi(n) {
  Dt.schedule(n);
}
function Mu(n, t) {
  if (!((n.f & _a) !== 0 && (n.f & En) !== 0)) {
    (n.f & Tn) !== 0 ? t.d.push(n) : (n.f & Pa) !== 0 && t.m.push(n), _n(n, En);
    for (var a = n.first; a !== null; )
      Mu(a, t), a = a.next;
  }
}
function Eu(n) {
  _n(n, En);
  for (var t = n.first; t !== null; )
    Eu(t), t = t.next;
}
let Io = /* @__PURE__ */ new Set();
const Jr = /* @__PURE__ */ new Map();
let Tu = !1;
function ts(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: hu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Q(n, t) {
  const a = ts(n);
  return ju(a), a;
}
// @__NO_SIDE_EFFECTS__
function If(n, t = !1, a = !0) {
  const r = ts(n);
  return t || (r.equals = vu), r;
}
function _(n, t, a = !1) {
  Wt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ra || (Wt.f & Co) !== 0) && gu() && (Wt.f & (On | pa | ws | Co)) !== 0 && (Ya === null || !Ya.has(n)) && Qd();
  let r = a ? Bt(t) : t;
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
      (n.f & Tn) !== 0 && ri(s), Aa === null && ni(s);
    }
    n.wv = Hu(), Au(n, Tn, a), Ft !== null && (Ft.f & En) !== 0 && (Ft.f & (_a | cr)) === 0 && (fa === null ? Xf([n]) : fa.push(n)), !r.is_fork && Io.size > 0 && !Tu && Df();
  }
  return t;
}
function Df() {
  Tu = !1;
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
function li(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function no(n) {
  _(n, n.v + 1);
}
function Au(n, t, a) {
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
        Aa?.delete(u), (i & es) === 0 && (i & ma && (Ft === null || (Ft.f & Lo) === 0) && (l.f |= es), Au(u, Pa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & pa) !== 0 && tr !== null && tr.add(d), a !== null ? a.push(d) : oi(d);
      }
    }
}
function Bt(n) {
  if (typeof n != "object" || n === null || Tr in n)
    return n;
  const t = ei(n);
  if (t !== su && t !== Dd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Vo(n), s = /* @__PURE__ */ Q(0), o = $r, l = (i) => {
    if ($r === o)
      return i();
    var c = Wt, u = $r;
    ba(null), Hi(o);
    var d = i();
    return ba(c), Hi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Q(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Zd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ Q(u.value);
          return a.set(c, g), g;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Q(Mn));
            a.set(c, d), no(s);
          }
        } else
          _(u, Mn), no(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Tr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Mr(i, c)?.writable) && (d = l(() => {
          var m = Bt(g ? i[c] : Mn), k = /* @__PURE__ */ Q(m);
          return k;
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
            var h = d ? Bt(i[c]) : Mn, m = /* @__PURE__ */ Q(h);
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
            var k = a.get(m + "");
            k !== void 0 ? _(k, Mn) : m in i && (k = l(() => /* @__PURE__ */ Q(Mn)), a.set(m + "", k));
          }
        if (g === void 0)
          (!h || Mr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ Q(void 0)), _(g, Bt(u)), a.set(c, g));
        else {
          h = g.v !== Mn;
          var b = l(() => Bt(u));
          _(g, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= x.v && _(x, S + 1);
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
        Jd();
      }
    }
  );
}
function ji(n) {
  try {
    if (n !== null && typeof n == "object" && Tr in n)
      return n[Tr];
  } catch {
  }
  return n;
}
function Ff(n, t) {
  return Object.is(ji(n), ji(t));
}
var ln, Ru, Pu, zu, Ou;
function jf() {
  if (ln === void 0) {
    ln = window, Ru = document, Pu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    zu = Mr(t, "firstChild").get, Ou = Mr(t, "nextSibling").get, Li(n) && (n[Pl] = void 0, n[cu] = null, n[zl] = void 0, n.__e = void 0), Li(a) && (a[Ol] = void 0);
  }
}
function or(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function nr(n) {
  return (
    /** @type {TemplateNode | null} */
    zu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function ho(n) {
  return (
    /** @type {TemplateNode | null} */
    Ou.call(n)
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
function Bf(n) {
  n.textContent = "";
}
function Cu() {
  return !1;
}
function Hf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function qf(n) {
  Ft === null && (Wt === null && Gd(), Kd()), dr && Wd();
}
function Yf(n, t) {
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
  if (s !== null && (s.parent = a, a !== null && Yf(s, a), Wt !== null && (Wt.f & On) !== 0 && (n & cr) === 0)) {
    var o = (
      /** @type {Derived} */
      Wt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function ii() {
  return Wt !== null && !Ra;
}
function vo(n) {
  const t = fr(Jo, null);
  return _n(t, En), t.teardown = n, t;
}
function Pt(n) {
  qf();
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
    return Lu(n);
}
function Lu(n) {
  return fr(Es | Bd, n);
}
function Uf(n) {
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
function Wf(n) {
  return fr(ws | Cs, n);
}
function Qo(n, t = 0) {
  return fr(Jo | t, n);
}
function C(n, t = [], a = [], r = []) {
  Af(r, t, a, (s) => {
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
function Nu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = dr, r = Wt;
    Bi(!0), ba(null);
    try {
      t.call(null);
    } finally {
      Bi(a), ba(r);
    }
  }
}
function ci(n, t = !1) {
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
function Kf(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & _a) === 0 && na(t), t = a;
  }
}
function na(n, t = !0) {
  var a = !1;
  (t || (n.f & jd) !== 0) && n.nodes !== null && n.nodes.end !== null && (Gf(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Rl, ci(n, t && !a), so(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Nu(n), n.f ^= Rl, n.f |= oa;
  var s = n.parent;
  s !== null && s.first !== null && Iu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Gf(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ ho(n);
    n.remove(), n = a;
  }
}
function Iu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function Qr(n, t, a = !0) {
  var r = [];
  Du(n, r, !0);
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
function Du(n, t, a) {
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
        Du(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Do(n) {
  Fu(n, !0);
}
function Fu(n, t) {
  if ((n.f & Kn) !== 0) {
    n.f ^= Kn, (n.f & En) === 0 && (_n(n, Tn), Ar.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & ur) !== 0 || (a.f & _a) !== 0;
      Fu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function ui(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ ho(a);
      t.append(a), a = s;
    }
}
let Ao = !1, dr = !1;
function Bi(n) {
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
function ju(n) {
  Wt !== null && (Ya ??= /* @__PURE__ */ new Set()).add(n);
}
let ea = null, sa = 0, fa = null;
function Xf(n) {
  fa = n;
}
let Bu = 1, Vr = 0, $r = Vr;
function Hi(n) {
  $r = n;
}
function Hu() {
  return ++Bu;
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
      ) && xu(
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
function qu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ya !== null && Ya.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & On) !== 0 ? qu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? _n(o, Tn) : (o.f & En) !== 0 && _n(o, Pa), oi(
        /** @type {Effect} */
        o
      ));
    }
}
function Yu(n) {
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
      var k;
      if (m || so(n, sa), h !== null && sa > 0)
        for (h.length = sa + ea.length, k = 0; k < ea.length; k++)
          h[sa + k] = ea[k];
      else
        n.deps = h = ea;
      if (ii() && (n.f & ma) !== 0)
        for (k = sa; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !m && h !== null && sa < h.length && (so(n, sa), h.length = sa);
    if (gu() && fa !== null && !Ra && h !== null && (n.f & (On | Pa | Tn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      fa.length; k++)
        qu(
          fa[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (Vr++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = Vr;
      if (t !== null)
        for (const b of t)
          b.rv = Vr;
      fa !== null && (r === null ? r = fa : r.push(.../** @type {Source[]} */
      fa));
    }
    return (n.f & Er) !== 0 && (n.f ^= Er), g;
  } catch (b) {
    return mu(b);
  } finally {
    n.f ^= Lo, ea = t, sa = a, fa = r, Wt = s, Ya = o, Ts(l), Ra = i, $r = c;
  }
}
function Vf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Ld.call(a, n);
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
    (o.f & ma) !== 0 && (o.f ^= ma, o.f &= ~es), o.v !== Mn && ni(o), o.ac !== null && Wa(() => {
      o.ac.abort(uo), o.ac = null, _n(o, Tn);
    }), Of(o), so(o, 0);
  }
}
function so(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Vf(n, a[r]);
}
function Rs(n) {
  var t = n.f;
  if ((t & oa) === 0) {
    _n(n, En);
    var a = Ft, r = Ao;
    Ft = n, Ao = (t & (_a | cr)) === 0;
    try {
      (t & (pa | lu)) !== 0 ? Kf(n) : ci(n), Nu(n);
      var s = Yu(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Bu;
      var o;
    } finally {
      Ao = r, Ft = a;
    }
  }
}
async function Rr() {
  await Promise.resolve(), Lf();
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
      return ((l.f & En) === 0 && l.reactions !== null || Wu(l)) && (i = ri(l)), Jr.set(l, i), i;
    }
    var c = (l.f & ma) === 0 && !Ra && Wt !== null && (Ao || (Wt.f & ma) !== 0), u = (l.f & ns) === 0;
    go(l) && (c && (l.f |= ma), xu(l)), c && !u && (ku(l), Uu(l));
  }
  if (Aa?.has(n))
    return Aa.get(n);
  if ((n.f & Er) !== 0)
    throw n.v;
  return n.v;
}
function Uu(n) {
  if (n.f |= ma, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & On) !== 0 && (t.f & ma) === 0 && (ku(
        /** @type {Derived} */
        t
      ), Uu(
        /** @type {Derived} */
        t
      ));
}
function Wu(n) {
  if (n.v === Mn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (Jr.has(t) || (t.f & On) !== 0 && Wu(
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
const Zf = ["touchstart", "touchmove"];
function Jf(n) {
  return Zf.includes(n);
}
const Vs = Symbol("events"), Ku = /* @__PURE__ */ new Set(), Nl = /* @__PURE__ */ new Set();
function Gu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Il.call(t, o), !o.cancelBubble)
      return Wa(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ta(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Qf(n, t, a, r = {}) {
  var s = Gu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function zt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = Gu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && vo(() => {
    t.removeEventListener(n, l, o);
  });
}
function $(n, t, a) {
  (t[Vs] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    Ku.add(n[t]);
  for (var a of Nl)
    a(n);
}
let qi = null;
function Il(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  qi = n;
  var l = 0, i = qi === n && n[Vs];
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
    Nd(n, "currentTarget", {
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
          var k = o[Vs]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (b) {
          h ? m.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of m)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[Vs] = t, delete n.currentTarget, ba(d), Ua(g);
    }
  }
}
const $f = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function eh(n) {
  return (
    /** @type {string} */
    $f?.createHTML(n) ?? n
  );
}
function Xu(n) {
  var t = Hf("template");
  return t.innerHTML = eh(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ps(n, t) {
  var a = (
    /** @type {Effect} */
    Ft
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & fu) !== 0, r = (t & ff) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = Xu(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ nr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Pu ? document.importNode(s, !0) : s.cloneNode(!0)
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
function th(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & fu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Xu(o)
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
  return /* @__PURE__ */ th(n, t, "svg");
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
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Ol] ??= n.nodeValue) && (n[Ol] = a, n.nodeValue = `${a}`);
}
function nh(n, t) {
  return ah(n, t);
}
const _o = /* @__PURE__ */ new Map();
function ah(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  jf();
  var c = void 0, u = Uf(() => {
    var d = a ?? t.appendChild(or());
    Ef(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        Lt({});
        var k = (
          /** @type {ComponentContext} */
          Nn
        );
        o && (k.c = o), s && (r.$$events = s), Dl = l, c = n(m, r) || {}, Dl = !0, Nt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (m) => {
      for (var k = 0; k < m.length; k++) {
        var b = m[k];
        if (!g.has(b)) {
          g.add(b);
          var p = Jf(b);
          for (const P of [t, document]) {
            var x = _o.get(P);
            x === void 0 && (x = /* @__PURE__ */ new Map(), _o.set(P, x));
            var S = x.get(b);
            S === void 0 ? (P.addEventListener(b, Il, { passive: p }), x.set(b, 1)) : x.set(b, S + 1);
          }
        }
      }
    };
    return h(Zo(Ku)), Nl.add(h), () => {
      for (var m of g)
        for (const p of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            _o.get(p)
          ), b = (
            /** @type {number} */
            k.get(m)
          );
          --b == 0 ? (p.removeEventListener(m, Il), k.delete(m), k.size === 0 && _o.delete(p)) : k.set(m, b);
        }
      Nl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return rh.set(c, u), c;
}
let rh = /* @__PURE__ */ new WeakMap();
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
            ui(l, u), u.append(or()), this.#t.set(o, { effect: l, fragment: u });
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
    ), s = Cu();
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
const sh = Symbol("NaN");
function oo(n, t, a) {
  var r = new $o(n);
  Ns(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    sh), r.ensure(s, a);
  });
}
function Ea(n, t) {
  return t;
}
function oh(n, t, a) {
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
      Bf(d), d.append(u), n.items.clear();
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
      ui(o, l);
    } else
      na(t[s], a);
  }
}
var Yi;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & du) !== 0;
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
  }), h, m = /* @__PURE__ */ new Map(), k = !0;
  function b(P) {
    (S.effect.f & oa) === 0 && (S.pending.delete(P), S.fallback = d, lh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & qa) === 0 ? Do(d) : (d.f ^= qa, Zs(d, null, l)) : Qr(d, () => {
      d = null;
    })));
  }
  function p(P) {
    S.pending.delete(P);
  }
  var x = Ns(() => {
    h = /** @type {V[]} */
    e(g);
    for (var P = h.length, O = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      Dt
    ), A = Cu(), z = 0; z < P; z += 1) {
      var F = h[z], I = r(F, z), E = k ? null : i.get(I);
      E ? (E.v && As(E.v, F), E.i && As(E.i, z), A && N.unskip_effect(E.e)) : (E = ih(
        i,
        k ? l : Yi ??= or(),
        F,
        I,
        z,
        s,
        t,
        a
      ), k || (E.e.f |= qa), i.set(I, E)), O.add(I);
    }
    if (P === 0 && o && !d && (k ? d = va(() => o(l)) : (d = va(() => o(Yi ??= or())), d.f |= qa)), P > O.size && Ud(), !k)
      if (m.set(N, O), A) {
        for (const [B, U] of i)
          O.has(B) || N.skip_effect(U.e);
        N.oncommit(b), N.ondiscard(p);
      } else
        b(N);
    e(g);
  }), S = { effect: x, items: i, pending: m, outrogroups: null, fallback: d };
  k = !1;
}
function Ys(n) {
  for (; n !== null && (n.f & _a) === 0; )
    n = n.next;
  return n;
}
function lh(n, t, a, r, s) {
  var o = (r & nf) !== 0, l = t.length, i = n.items, c = Ys(n.effect.first), u, d = null, g, h = [], m = [], k, b, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], b = s(k, x), p = /** @type {EachItem} */
      i.get(b).e, (p.f & qa) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], b = s(k, x), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & Kn) !== 0 && (Do(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & qa) !== 0)
      if (p.f ^= qa, p === c)
        Zs(p, null, a);
      else {
        var S = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), wr(n, d, p), wr(n, p, S), Zs(p, S, a), d = p, h = [], m = [], c = Ys(d.next);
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
          wr(n, N.prev, A.next), wr(n, d, N), wr(n, A, P), c = P, d = A, x -= 1, h = [], m = [];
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
    for (const E of n.outrogroups)
      E.pending.size === 0 && (Fl(n, Zo(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Kn) === 0 && z.push(p);
    for (; c !== null; )
      (c.f & Kn) === 0 && c !== n.fallback && z.push(c), c = Ys(c.next);
    var F = z.length;
    if (F > 0) {
      var I = (r & du) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.fix();
      }
      oh(n, z, I);
    }
  }
  o && Ta(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function ih(n, t, a, r, s, o, l, i) {
  var c = (l & ef) !== 0 ? (l & af) === 0 ? /* @__PURE__ */ If(a, !1, !1) : ts(a) : null, u = (l & tf) !== 0 ? ts(s) : null;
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
function ch(n, t, a) {
  var r = new $o(n);
  Ns(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, ur);
}
const uh = () => performance.now(), ar = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => uh(),
  tasks: /* @__PURE__ */ new Set()
};
function Vu() {
  const n = ar.now();
  ar.tasks.forEach((t) => {
    t.c(n) || (ar.tasks.delete(t), t.f());
  }), ar.tasks.size !== 0 && ar.tick(Vu);
}
function dh(n) {
  let t;
  return ar.tasks.size === 0 && ar.tick(Vu), {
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
function fh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ui(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = fh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const hh = (n) => n;
function vh(n, t, a) {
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
            var k = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            h.transform = h.transform ? `${h.transform} ${k}` : k;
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
  var s = (n & cf) !== 0, o = (n & uf) !== 0, l = s && o, i = (n & df) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, m;
  function k() {
    return Wa(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || h?.abort(), h = Fo(
        t,
        k(),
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
        k(),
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
  if ((p.nodes.t ??= []).push(b), s && Dl) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & ur) !== 0; )
        for (; (S = S.parent) && (S.f & pa) === 0; )
          ;
      x = !S || (S.f & ns) !== 0;
    }
    x && Ls(() => {
      fn(() => b.in());
    });
  }
}
function Fo(n, t, a, r, s, o) {
  var l = r === 1;
  if (ps(t)) {
    var i, c = !1;
    return Ta(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Fo(n, x, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: g, easing: h = hh } = t;
  var m = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var k = Ui(d(0, 1));
    m.push(k, k);
  }
  var b = () => 1 - r, p = n.animate(m, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - x, P = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), O = [];
    if (P > 0) {
      var N = !1;
      if (d)
        for (var A = Math.ceil(P / 16.666666666666668), z = 0; z <= A; z += 1) {
          var F = x + S * h(z / A), I = Ui(d(F, 1 - F));
          O.push(I), N ||= I.overflow === "hidden";
        }
      N && (n.style.overflow = "hidden"), b = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * h(E / P);
      }, g && dh(() => {
        if (p.playState !== "running") return !1;
        var E = b();
        return g(E, 1 - E), !0;
      });
    }
    p = n.animate(O, { duration: P, fill: "forwards" }), p.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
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
    t: () => b()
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
function Zu(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = Zu(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function gh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = Zu(n)) && (r && (r += " "), r += t);
  return r;
}
function el(n) {
  return typeof n == "object" ? gh(n) : n ?? "";
}
const Wi = [...` 	
\r\f \v\uFEFF`];
function ph(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Wi.includes(r[l - 1])) && (i === r.length || Wi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Ki(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function mh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Ki(r)), s && (a += Ki(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Pl]
  );
  if (l !== a || l === void 0) {
    var i = ph(a, r, o);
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
    var o = mh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[zl] = t;
  } else r && (Array.isArray(r) ? (il(n, a?.[0], r[0]), il(n, a?.[1], r[1], "important")) : il(n, a, r));
  return r;
}
function Js(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Vo(t))
      return gf();
    for (var r of n.options)
      r.selected = t.includes(Gi(r));
    return;
  }
  for (r of n.options) {
    var s = Gi(r);
    if (Ff(s, t)) {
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
function Gi(n) {
  return "__value" in n ? n.__value : n.value;
}
const _h = Symbol("is custom element"), bh = Symbol("is html"), wh = qd ? "progress" : "PROGRESS";
function rr(n, t) {
  var a = di(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== wh) || (n.value = t ?? "");
}
function yh(n, t) {
  var a = di(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = di(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Hd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && xh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function di(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[cu] ??= {
      [_h]: n.nodeName.includes("-"),
      [bh]: n.namespaceURI === hf
    }
  );
}
var Xi = /* @__PURE__ */ new Map();
function xh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Xi.get(t);
  if (a) return a;
  Xi.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Id(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ei(s);
  }
  return a;
}
function lo(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Sf(n, "input", async (s) => {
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
class fi {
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
          fi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var kh = /* @__PURE__ */ new fi({
  box: "border-box"
});
function Pr(n, t, a) {
  var r = kh.observe(n, () => a(n[t]));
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
function Sh(n, t, a = t) {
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
function Ju(n, t) {
  kf(window, ["resize"], () => Wa(() => t(window[n])));
}
const Mh = {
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
    if (t === Tr || t === iu) return !1;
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
function Eh(...n) {
  return new Proxy({ props: n }, Mh);
}
function oe(n, t, a, r) {
  var s = !0, o = (a & of) !== 0, l = (a & lf) !== 0, i = (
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
    var h = Tr in n || iu in n;
    g = Mr(n, t)?.set ?? (h && t in n ? (O) => n[t] = O : void 0);
  }
  var m, k = !1;
  o ? [m, k] = yf(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), g && (Vd(), g(m)));
  var b;
  if (b = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & sf) === 0)
    return b;
  if (g) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, N) {
        return arguments.length > 0 ? ((!N || p || k) && g(N ? b() : O), O) : b();
      })
    );
  }
  var x = !1, S = ((a & rf) !== 0 ? ro : fo)(() => (x = !1, b()));
  o && e(S);
  var P = (
    /** @type {Effect} */
    Ft
  );
  return (
    /** @type {() => V} */
    (function(O, N) {
      if (arguments.length > 0) {
        const A = N ? e(S) : o ? Bt(O) : O;
        return _(S, A), x = !0, i !== void 0 && (i = A), O;
      }
      return dr && x || (P.f & oa) !== 0 ? S.v : e(S);
    })
  );
}
function hn(n) {
  Nn === null && uu(), Pt(() => {
    const t = fn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Th(n) {
  Nn === null && uu(), hn(() => () => fn(n));
}
const Ah = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ah);
const Rh = "X-Keep", Ph = "X-Stay", tl = 1 / 0, hi = (n) => n === tl ? "full" : String(n), zh = (n) => n === "full" ? tl : Number(n), Oh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Ch(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Lh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Nh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: tl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Ih(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const ys = [768, 1536], Qu = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, Vi = globalThis.document?.documentElement.dataset.hosted === "out", vi = /* @__PURE__ */ new Set();
function Dh(n = []) {
  for (const t of n) vi.add(t);
}
const gi = (n, t) => `/${n}/${t}.webp${vi.has(t) ? "?hidden" : ""}`, _s = (n, t = mn) => t ? `/p/384/${n}` : gi("t", n), Zi = (n, t = mn) => t ? `/p/160/${n}` : gi("t", n), Wr = (n) => ys.find((t) => n * Qu <= t) ?? ys[ys.length - 1], jo = (n, t = 1 / 0, a = mn) => a ? `/p/${Wr(t)}/${n}` : gi(Wr(t) === ys[0] ? "m" : "d", n), $u = ys[ys.length - 1], Fh = (n) => n * Qu > $u, jh = (n, t = mn) => t ? `/p/full/${n}` : `/x/${n}.avif${vi.has(n) ? "?hidden" : ""}`;
function Bh(n) {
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
const jl = (n, t = {}) => n + Bh(t);
async function ra(n, t = {}) {
  const a = await fetch(jl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Dh(r.hidden), r;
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
function Ji(n) {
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
  counts: (n, t) => ra("/api/triage/counts", { ...Ji(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ra("/api/triage/files"),
  screen: (n, t = {}) => ra("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ra("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ra("/api/triage/page", { ...Ji(n), limit: a, ...t || {} }),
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
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Ph]: "1" } : {} });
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
function Hh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function ed(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const Qi = ["B", "KB", "MB", "GB", "TB"];
function Bn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < Qi.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Qi[a]}`;
}
function bt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [qh, Yh] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function lr(n, t = "long") {
  return (t === "long" ? qh : Yh).format(nl(n));
}
const Uh = new Intl.DateTimeFormat(void 0, { month: "long" }), pi = new Intl.DateTimeFormat(void 0, { month: "short" }), Wh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), td = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function nl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Kh(n) {
  return n ? { name: pi.format(nl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Gh(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = nl(n);
  return {
    month: pi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: td.format(a)
  };
}
function Xh(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = nl(n), s = n.slice(0, 4), o = Wh.format(r), l = td.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Uh : pi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const mi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], nd = "photos.days";
function Vh() {
  const n = localStorage.getItem(nd);
  return mi.some(({ value: t }) => t === n) ? n : "above";
}
function Zh(n) {
  return localStorage.setItem(nd, n), n;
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
const $i = 2e3, ha = {
  status: () => $a(""),
  drives: () => $a("/drives"),
  shots: () => $a("/shots"),
  pick: () => $a("/pick", {}),
  scan: (n) => $a("/scan", n === void 0 ? {} : { source: n }),
  add: () => $a("/add", {}),
  stop: () => $a("/stop", {}),
  drop: () => $a("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += $i)
      await $a("/choose", { [n]: t.slice(a, a + $i) });
  }
}, Bl = (n) => `/api/import/t/${n.s}.webp`, Jh = (n) => `/api/import/p/${n.s}.webp`, Qh = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Bo = (n) => Qh[n.hint], ad = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Hl = (n) => n ? lr(n) : "No reliable date";
function $h(n) {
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
const ql = (n, t, a = t + "s") => `${bt(n)} ${n === 1 ? t : a}`, Yl = (n, t) => [n && ql(n, "photo"), t && ql(t, "video")].filter(Boolean).join(" and "), Ul = "http://www.w3.org/2000/svg", Kr = {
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
}, ev = [
  { dark: "tint", light: "tintLight", base: Kr },
  { dark: "sheet", light: "sheetLight", base: sr },
  { dark: "control", light: "controlLight", base: sr },
  { dark: "ink", light: "inkLight", base: sr },
  { dark: "tally", light: "tallyLight", base: sr },
  { dark: "tallyInk", light: "tallyInkLight", base: sr }
], Wl = /* @__PURE__ */ new Set();
let ga = { ...sr };
function tv() {
  return ga;
}
function fl(n) {
  ga = rv(n), _i();
  for (const t of Wl) t(ga);
  return ga;
}
function nv(n) {
  return Wl.add(n), () => Wl.delete(n);
}
function Qs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function av(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Pn(Qs(n.r, t.r), 0, 255),
    g: Pn(Qs(n.g, t.g), 0, 255),
    b: Pn(Qs(n.b, t.b), 0, 255),
    a: Pn(Qs(n.a, t.a), 0, 1)
  };
}
function rv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(sr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = av(t[r], s) : a[r] = Qs(t[r], s);
  return a;
}
function da({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${pn(r, 3)})`;
}
function pn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function ec(n, t) {
  const a = 0.4 + Pn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Pn(t, 0, 100) / 100) };
}
function tc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Pn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Pn(o ** (0.1 + Pn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const sv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ov(n, t, a) {
  const r = Pn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let m = 0; m <= u; m++) {
    const k = m / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const g = [], h = (m, k, b, p) => {
    let x = Math.atan2(m, -k);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const P = pn(tc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${P}) ${pn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, k, b] of sv)
    for (let p = 0; p <= u; p++) {
      const [x, S] = d[b ? u - p : p];
      h(m * (i + x), k * (c + S), m * x ** (r - 1), -k * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${pn(tc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function _i() {
  const n = ga, t = document.documentElement.style, a = ec(n.refFresnelRange, n.refFresnelHardness), r = ec(n.glareRange, n.glareHardness);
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
function lv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const iv = 0.75;
function cv(n, t, a) {
  const r = n / 2, s = t / 2, o = Pn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, m) => lv(h - r, m - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, k = Math.asin(Pn(m * m, 0, 1)), b = Math.asin(Pn(Math.sin(k) / c, 0, 1));
    g[h] = Math.tan(k - b) * i;
  }
  return (h, m) => {
    const k = Math.max(-u(h, m), iv);
    if (k >= i) return null;
    const b = g[Math.round(k / i * d)];
    if (b === 0) return null;
    const p = 0.75, x = u(h + p, m) - u(h - p, m), S = u(h, m + p) - u(h, m - p), P = Math.hypot(x, S);
    if (P === 0) return null;
    const O = -b / P;
    return { dx: x * O, dy: S * O };
  };
}
function uv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const x = r((p + 0.5) / a, (b + 0.5) / a);
      if (!x) continue;
      const S = b * s + p;
      g[S] = x.dx, h[S] = x.dy;
      const P = Math.hypot(x.dx, x.dy);
      P > m && (m = P);
    }
  const k = m > 0 ? 127 / m : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + Pn(Math.round(g[b] * k), -127, 127), u[p + 1] = 128 + Pn(Math.round(h[b] * k), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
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
const dv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let us = null, fv = 0;
function hv() {
  if (us) return us;
  const n = document.createElementNS(Ul, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), us = document.createElementNS(Ul, "defs"), n.appendChild(us), document.body.appendChild(n), us.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${dv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, us;
}
function wn(n) {
  const t = `glass-refract-${++fv}`, a = document.createElementNS(Ul, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), hv().appendChild(a);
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
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", ov(r, s, m()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const N = m(), A = uv(r, s, o, cv(r, s, N)), z = N.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + vl(A.scale * (1 + z), hl[0], "r") + vl(A.scale, hl[1], "g") + vl(A.scale * (1 - z), hl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", h()), n.classList.toggle("bends", F), u = c.map((I) => ga[I]).join(" ");
  }
  function p() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const x = new ResizeObserver(([N]) => {
    const A = N.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(N.contentRect.width), h: Math.round(N.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), p());
  });
  x.observe(n);
  let S = null;
  function P() {
    S?.removeEventListener("change", P), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", P), p();
  }
  P();
  const O = nv(() => {
    k(), c.map((N) => ga[N]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), x.disconnect(), S.removeEventListener("change", P), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var vv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), gv = /* @__PURE__ */ M("<section><!> <!></section>");
function bi(n, t) {
  let a = oe(t, "title", 3, ""), r = oe(t, "middle", 3, !1);
  var s = gv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = vv(), g = f(d);
      C(() => L(g, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  po(c, () => t.children), bn(s, (u) => wn?.(u)), C(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var pv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), mv = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), _v = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), bv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), wv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), yv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), xv = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), kv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Sv = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Mv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Ev(n, t) {
  Lt(t, !0);
  const a = (i) => {
    var c = pv(), u = f(c);
    C(
      (d) => {
        ve(c, "title", t.batch.source), L(u, d);
      },
      [() => al(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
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
      e(r).discarded && bt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && bt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && bt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && bt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && bt(e(s))
    ]
  ].filter((i) => i[1]));
  bi(n, {
    middle: !0,
    children: (i, c) => {
      var u = Mv(), d = Qe(u);
      let g;
      var h = v(f(d));
      {
        var m = (F) => {
          var I = mv();
          y(F, I);
        }, k = (F) => {
          var I = _v();
          y(F, I);
        };
        G(h, (F) => {
          e(r).complete ? F(m) : F(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var p = (F) => {
          var I = bv(), E = v(Qe(I), 2), B = v(f(E));
          a(B), y(F, I);
        }, x = (F) => {
          var I = wv(), E = v(Qe(I), 2), B = f(E);
          a(B), y(F, I);
        }, S = (F) => {
          var I = kv(), E = v(Qe(I), 2), B = f(E), U = v(B);
          a(U);
          var W = v(U), j = v(E, 2), ae = f(j);
          St(ae, 17, () => e(r).problems, (ue) => ue.name + ue.why, (ue, ge) => {
            var Y = yv(), V = f(Y), te = f(V), K = v(V, 2), ke = f(K);
            C(() => {
              L(te, e(ge).name), L(ke, e(ge).why);
            }), y(ue, Y);
          });
          var X = v(ae, 2);
          {
            var J = (ue) => {
              var ge = xv(), Y = f(ge);
              C((V) => L(Y, `and ${V ?? ""} more`), [
                () => bt(e(r).problem_count - e(r).problems.length)
              ]), y(ue, ge);
            };
            G(X, (ue) => {
              e(r).problem_count > e(r).problems.length && ue(J);
            });
          }
          C(
            (ue) => {
              L(B, `${ue ?? ""} in `), L(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ql(e(r).problem_count, "file")]
          ), y(F, I);
        };
        G(b, (F) => {
          e(r).complete ? F(p) : e(r).checked ? F(S, -1) : F(x, 1);
        });
      }
      var P = v(b, 2);
      St(P, 21, () => e(l), ([F, I]) => F, (F, I) => {
        var E = /* @__PURE__ */ q(() => Zr(e(I), 2));
        let B = () => e(E)[0], U = () => e(E)[1];
        var W = Sv(), j = f(W), ae = f(j), X = v(j), J = f(X);
        C(() => {
          L(ae, B()), L(J, U());
        }), y(F, W);
      });
      var O = v(P, 2), N = f(O), A = v(N, 2), z = f(A);
      C(() => {
        g = Xe(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), $("click", N, function(...F) {
        t.onread?.apply(this, F);
      }), $("click", A, () => {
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
const Tv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function wi(n) {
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
    const [c, u] = Tv[n.key] ?? [];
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
      i = m.find((k) => k.dataset.current === "true") ?? m[0];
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
var Av = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Rv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function yi(n, t) {
  Lt(t, !0);
  let a = oe(t, "items", 19, () => []), r = oe(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Q(null), o = /* @__PURE__ */ Q(0), l = /* @__PURE__ */ Q(0);
  Pt(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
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
  var c = Rv();
  zt("pointerdown", ln, (d) => e(s) && !e(s).contains(d.target) && r()()), zt("scroll", ln, () => r()()), zt("blur", ln, () => r()()), zt("keydown", ln, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, g) => {
    var h = Av(), m = f(h), k = f(m);
    C(() => L(k, e(g).label)), $("click", h, () => i(e(g))), y(d, h);
  }), In(c, (d) => _(s, d), () => e(s)), bn(c, (d) => wn?.(d)), C(() => u = qt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), $("keydown", c, function(...d) {
    wi?.apply(this, d);
  }), $("contextmenu", c, (d) => d.preventDefault()), za(1, c, () => Ho, () => ({ duration: 140 })), za(2, c, () => Ho, () => ({ duration: 90 })), y(n, c), Nt();
}
jt(["keydown", "contextmenu", "click"]);
var Pv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), zv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function gl(n, t) {
  Lt(t, !0);
  let a = oe(t, "no", 3, "Keep reviewing"), r = oe(t, "lasting", 3, !1), s = /* @__PURE__ */ Q(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = zv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  po(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var x = Pv(), S = f(x);
      C(() => L(S, a())), $("click", x, function(...P) {
        t.onno?.apply(this, P);
      }), y(p, x);
    };
    G(g, (p) => {
      a() && p(h);
    });
  }
  var m = v(g, 2);
  let k;
  var b = f(m);
  bn(o, (p) => wn?.(p)), In(o, (p) => _(s, p), () => e(s)), C(() => {
    ve(o, "aria-label", t.title), L(c, t.title), k = Xe(m, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(b, t.yes);
  }), zt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), $("click", o, (p) => p.target === e(s) && t.onno()), $("keydown", o, (p) => p.stopPropagation()), $("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), y(n, o), Nt();
}
jt(["click", "keydown"]);
const Hr = 236, Ov = 300, bs = 6, Ro = 8, Kl = 12, Cv = 42, nc = 58, rd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function sd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: ad(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Lv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = ac(a, s, r, t)), s = [];
  }, l = sd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: nc, indices: u }), r += nc;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (qr([g], t) < Hr * 0.8) {
        o();
        const k = [[]];
        for (const p of d.items)
          qr([{ unit: d, items: k.at(-1) }], t) <= Hr && k.push([]), k.at(-1).push(p);
        const b = qr([{ unit: d, items: k[0] }], t);
        k.forEach((p, x) => {
          const S = x === k.length - 1;
          r = ac(a, [{ unit: d, items: p, first: !x, last: S }], r, t, b);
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
function od(n, t) {
  return xs(n) || xs(t) ? Kl : bs;
}
function qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= bs * (s.items.length - 1) + (xs(s) ? Ro * 2 : 0), o && (a -= od(n[o - 1], s));
    for (const l of s.items) r += rd(l);
  }), r ? a / r : 1 / 0;
}
function ac(n, t, a, r, s = 0) {
  const o = qr(t, r), l = s ? Math.min(o, s) : o <= Ov ? o : Hr, i = Math.round(l), c = t.some(xs), { first: u, last: d } = t[0], g = c && u ? Cv : 0, h = d ? Ro : bs;
  c && n.at(-1)?.panels?.length === 0 && (a += Kl - bs);
  const m = [], k = [];
  let b = 0;
  t.forEach((x, S) => {
    S && (b += od(t[S - 1], x));
    const P = Math.round(b);
    if (xs(x) && (b += Ro), x.items.forEach((O, N) => {
      N && (b += bs);
      const A = Math.round(b);
      b += rd(O) * l, m.push({ index: O.index, twin: O.twin, x: A, y: g, w: Math.round(b) - A, h: i });
    }), xs(x)) {
      b += Ro;
      const { g: O, size: N } = x.unit, A = s ? r : Math.round(b) - P;
      k.push({ g: O, size: N, x: P, w: A, h: g + i + h, label: u, last: d });
    }
  });
  const p = g + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: m, panels: k }), a + p + (c ? d ? Kl : 0 : bs);
}
function Nv(n, t, a) {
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
function Iv(n, t, a) {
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
function ld(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Dv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function rc(n, t, a, r = ld(t)) {
  const s = t.filter((l) => Po[n].has(l, r, a)), o = sd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Fv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function xi(n) {
  try {
    const t = Uint8Array.from(atob(n), (U) => U.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), m = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const p = (U, W, j) => {
      const ae = [];
      for (let X = 0; X < W; X++)
        for (let J = X ? 0 : 1; J * W < U * (W - X); J++) {
          const ue = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ae.push((ue / 7.5 - 1) * j);
        }
      return ae;
    }, x = p(h, m, i), S = p(3, 3, u * 1.25), P = p(3, 3, d * 1.25), O = h / m, N = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = N, z.height = A;
    const F = z.getContext("2d", { willReadFrequently: !0 }), I = F.createImageData(N, A), E = [], B = [];
    for (let U = 0, W = 0; U < A; U++)
      for (let j = 0; j < N; j++, W += 4) {
        let ae = s, X = o, J = l;
        for (let V = 0; V < h; V++) E[V] = Math.cos(Math.PI / N * (j + 0.5) * V);
        for (let V = 0; V < m; V++) B[V] = Math.cos(Math.PI / A * (U + 0.5) * V);
        for (let V = 0, te = 0; V < m; V++)
          for (let K = V ? 0 : 1; K * m < h * (m - V); K++, te++)
            ae += x[te] * E[K] * B[V] * 2;
        for (let V = 0, te = 0; V < 3; V++)
          for (let K = V ? 0 : 1; K < 3 - V; K++, te++) {
            const ke = E[K] * B[V] * 2;
            X += S[te] * ke, J += P[te] * ke;
          }
        const ue = ae - 2 / 3 * X, ge = (3 * ae - ue + J) / 2, Y = ge - J;
        I.data[W] = Math.max(0, Math.min(255, Math.round(255 * ge))), I.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * Y))), I.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ue))), I.data[W + 3] = 255;
      }
    return F.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var jv = /* @__PURE__ */ M("<span> </span>"), Bv = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Hv = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function qv(n, t) {
  Lt(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    Bo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Hv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  St(c, 20, () => e(a), (m) => m, (m, k) => {
    var b = jv();
    let p;
    var x = f(b);
    C(
      (S) => {
        p = Xe(b, 1, "svelte-1q5l86f", null, p, S), L(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Bo(t.shot) })
      ]
    ), y(m, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (m) => {
      var k = un("Discard");
      y(m, k);
    }, h = (m) => {
      var k = Bv(), b = Qe(k), p = f(b);
      C(() => L(p, t.shot.old ? "Turned down before" : "Discarded")), y(m, k);
    };
    G(d, (m) => {
      t.kept ? m(g) : m(h, -1);
    });
  }
  C(
    (m, k) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = qt(r, "", o, m), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", k), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${xi(t.shot.th)})` : null
      }),
      () => Bl(t.shot)
    ]
  ), $("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), $("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), $("click", u, function(...m) {
    t.onflip?.apply(this, m);
  }), y(n, r), Nt();
}
jt(["contextmenu", "click"]);
const id = "photos.theme", cd = "dark", Yv = { dark: "#000000", light: "#ffffff" };
function ud(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Yv[n]), n;
}
function ki() {
  return document.documentElement.dataset.theme === "light" ? "light" : cd;
}
function Uv() {
  const n = localStorage.getItem(id);
  return ud(n === "dark" || n === "light" ? n : cd);
}
function Si(n) {
  return localStorage.setItem(id, n), ud(n);
}
var Wv = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Kv = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Gv = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gl(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Q(Bt(ki()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Gv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Wv();
      y(u, d);
    }, c = (u) => {
      var d = Kv();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  C(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), $("click", s, () => _(a, Si(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Nt();
}
jt(["click"]);
var Xv = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), Vv = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function rl(n, t) {
  Lt(t, !0);
  let a = oe(t, "title", 3, "Add photos"), r = oe(t, "children", 3, void 0), s = oe(t, "wide", 3, !1), o = oe(t, "height", 15, 0);
  var l = Vv();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var m = (x) => {
      var S = ta(), P = Qe(S);
      po(P, r), y(x, S);
    }, k = (x) => {
      var S = Xv(), P = f(S);
      C(() => L(P, a())), y(x, S);
    };
    G(h, (x) => {
      r() ? x(m) : x(k, -1);
    });
  }
  var b = v(g, 2), p = f(b);
  Gl(p, {}), bn(c, (x) => wn?.(x)), Ls(() => Pr(c, "clientHeight", o)), C(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), $("click", d, () => location.assign("/")), y(n, l), Nt();
}
jt(["click"]);
var Zv = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), Jv = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), Qv = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), $v = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), eg = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), tg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), ng = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), ag = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), rg = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function sg(n, t) {
  Lt(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const ce = t.members.findIndex((Te) => Te.g === e(r).g), ye = t.members.filter((Te) => Te.g === e(r).g).length, Ze = ye > a ? t.index : ce + Math.floor((ye - 1) / 2), at = Math.max(0, Math.min(Ze - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(at, at + a).map((Te, Ae) => ({ item: Te, at: at + Ae }));
  }), l = /* @__PURE__ */ q(() => t.members.map((ce, ye) => ({ item: ce, at: ye })).filter(({ item: ce, at: ye }) => Math.abs(ye - t.index) < 2 || ce.g === e(r).g && Math.abs(ye - t.index) < 12));
  let i = /* @__PURE__ */ Q(0), c = /* @__PURE__ */ Q(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const ye = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * ye), h: Math.round(ce.h * ye) };
  }
  let d = /* @__PURE__ */ Q(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ Q(null);
  Pt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = rg(), m = f(h), k = f(m), b = f(k), p = v(k, 2), x = f(p), S = v(p, 2);
  {
    var P = (ce) => {
      var ye = Zv(), Ze = f(ye);
      C((at) => L(Ze, at), [() => Bo(e(r))]), y(ce, ye);
    }, O = /* @__PURE__ */ q(() => Bo(e(r)));
    G(S, (ce) => {
      e(O) && ce(P);
    });
  }
  var N = v(S, 4), A = f(N), z = v(N, 2);
  bn(z, (ce) => wn?.(ce));
  var F = v(m, 2), I = f(F);
  bn(I, (ce) => wn?.(ce));
  var E = v(I, 2);
  let B;
  var U = f(E);
  St(U, 21, () => e(l), ({ item: ce, at: ye }) => ce.s, (ce, ye) => {
    let Ze = () => e(ye).item, at = () => e(ye).at;
    const Te = /* @__PURE__ */ q(() => u(Ze()));
    var Ae = Jv();
    let Ve, Ye;
    C(
      (ut, ot) => {
        ve(Ae, "src", ut), Ve = Xe(Ae, 1, "svelte-nogjv9", null, Ve, { now: at() === t.index }), Ye = qt(Ae, "", Ye, ot);
      },
      [
        () => Jh(Ze()),
        () => ({
          width: `${e(Te).w ?? ""}px`,
          height: `${e(Te).h ?? ""}px`,
          "background-image": `url(${Bl(Ze()) ?? ""})`
        })
      ]
    ), y(ce, Ae);
  });
  var W = v(U, 2);
  {
    var j = (ce) => {
      var ye = Qv();
      y(ce, ye);
    };
    G(W, (ce) => {
      e(s) && ce(j);
    });
  }
  var ae = v(E, 2);
  {
    var X = (ce) => {
      const ye = /* @__PURE__ */ q(() => u(e(s)));
      var Ze = $v(), at = f(Ze), Te = f(at);
      let Ae;
      var Ve = v(at, 2), Ye = f(Ve);
      C(
        (ut) => {
          ve(Te, "src", `/d/${e(s).s ?? ""}.webp?now`), Ae = qt(Te, "", Ae, {
            width: `${e(ye).w ?? ""}px`,
            height: `${e(ye).h ?? ""}px`
          }), L(Ye, `Already in your library${ut ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Hl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(ce, Ze);
    };
    G(ae, (ce) => {
      e(s) && ce(X);
    });
  }
  var J = v(ae, 2);
  bn(J, (ce) => wn?.(ce));
  var ue = v(F, 2), ge = f(ue);
  St(ge, 21, () => e(o), ({ item: ce, at: ye }) => ce.s, (ce, ye) => {
    let Ze = () => e(ye).item, at = () => e(ye).at;
    var Te = eg();
    let Ae;
    var Ve = f(Te);
    C(
      (Ye) => {
        Ae = Xe(Te, 1, "small svelte-nogjv9", null, Ae, {
          now: at() === t.index,
          out: !t.kept[Ze().s],
          linked: at() > 0 && t.members[at() - 1].g === Ze().g
        }), ve(Te, "aria-label", Ze().files[0]), ve(Ve, "src", Ye);
      },
      [() => Bl(Ze())]
    ), $("click", Te, () => t.ongo(at() - t.index)), y(ce, Te);
  }), In(ge, (ce) => _(g, ce), () => e(g));
  var Y = v(ge, 2), V = f(Y);
  {
    var te = (ce) => {
      var ye = ng(), Ze = f(ye);
      {
        var at = (Ae) => {
          var Ve = tg(), Ye = v(Qe(Ve));
          C(() => L(Ye, ` of ${t.group.length ?? ""}`)), y(Ae, Ve);
        }, Te = (Ae) => {
          var Ve = un();
          C((Ye) => L(Ve, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Ae, Ve);
        };
        G(Ze, (Ae) => {
          t.best ? Ae(at) : Ae(Te, -1);
        });
      }
      y(ce, ye);
    };
    G(V, (ce) => {
      t.group.length > 1 && ce(te);
    });
  }
  var K = v(V, 2);
  let ke;
  var Ee = f(K), ie = v(K, 2), de = f(ie), pe = v(de), Ke = f(pe), me = v(ie, 2);
  {
    var Re = (ce) => {
      var ye = ag();
      $("click", ye, function(...Ze) {
        t.onbest?.apply(this, Ze);
      }), y(ce, ye);
    };
    G(me, (ce) => {
      t.group.length > 1 && ce(Re);
    });
  }
  bn(Y, (ce) => wn?.(ce)), In(h, (ce) => _(d, ce), () => e(d)), C(
    (ce, ye, Ze, at) => {
      ve(h, "aria-label", e(r).files[0]), L(b, ce), L(x, `${ye ?? ""}${Ze ?? ""} · ${at ?? ""}`), L(A, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, B = Xe(E, 1, "svelte-nogjv9", null, B, { out: !t.kept[e(r).s] }), J.disabled = t.index === t.members.length - 1, ke = Xe(K, 1, "state svelte-nogjv9", null, ke, { gone: !t.kept[e(r).s] }), L(Ee, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(de, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Ke, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Hl(ad(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Bn(e(r).bytes)
    ]
  ), zt("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), zt("wheel", h, (ce) => ce.preventDefault()), $("click", z, function(...ce) {
    t.onclose?.apply(this, ce);
  }), $("click", I, () => t.ongo(-1)), Pr(U, "clientWidth", (ce) => _(i, ce)), Pr(U, "clientHeight", (ce) => _(c, ce)), $("click", J, () => t.ongo(1)), $("click", ie, function(...ce) {
    t.onflip?.apply(this, ce);
  }), y(n, h), Nt();
}
jt(["click"]);
var og = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), lg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), ig = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), cg = /* @__PURE__ */ M("<div><!></div>"), ug = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), dg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), fg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), hg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), vg = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), gg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), sc = /* @__PURE__ */ M("<li> </li>"), pg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), mg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), _g = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), bg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), wg = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), yg = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function xg(n, t) {
  Lt(t, !0);
  let a = oe(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Q([]), o = /* @__PURE__ */ Q(Bt({})), l = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q("all"), u = /* @__PURE__ */ Q([]), d = /* @__PURE__ */ Q(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ Q(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ Q(!1), k = /* @__PURE__ */ Q(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Q([]), p = /* @__PURE__ */ Q(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ Q(0), S = /* @__PURE__ */ Q(0), P = /* @__PURE__ */ Q(800), O = /* @__PURE__ */ Q(56);
  const N = /* @__PURE__ */ q(() => ld(e(s))), A = /* @__PURE__ */ q(() => new Set([...e(N).values()].filter((re) => re.length > 1).map((re) => pl(re).s))), z = /* @__PURE__ */ q(() => Lv(e(u), e(x))), F = /* @__PURE__ */ q(() => e(z).rows.filter((re) => re.top + re.height > e(S) - r && re.top < e(S) + e(P) + r)), I = /* @__PURE__ */ q(() => {
    const re = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const se of e(s))
      e(o)[se.s] ? (re.keeping += 1, re.bytes += se.bytes, se.k === "video" && (re.videos += 1)) : se.old || (re.discarding += 1);
    return re;
  }), E = /* @__PURE__ */ q(() => Yl(e(I).keeping - e(I).videos, e(I).videos)), B = /* @__PURE__ */ q(() => Object.keys(Po).map((re) => [
    re,
    e(s).reduce((se, Oe) => se + (Po[re].has(Oe, e(N), e(o)) ? 1 : 0), 0)
  ]));
  async function U() {
    try {
      _(s, Dv((await ha.shots()).shots)), _(o, Object.fromEntries(e(s).map((re) => [re.s, re.keep])), !0), e(l) ? _(u, rc(e(c), e(s), e(o))) : await X(j.view ?? e(c)), _(l, !0);
    } catch (re) {
      _(i, re.message, !0);
    }
  }
  const W = "photos.import.places";
  let j = {};
  const ae = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(j)));
  };
  hn(() => {
    const re = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    re.of === t.batch.created_at && (j = re), U();
  });
  async function X(re) {
    ae();
    const se = re === e(c) && e(l) ? 0 : j[re] ?? 0;
    _(c, re, !0), _(u, rc(re, e(s), e(o), e(N))), _(d, 0), _(g, h = !1, !0), await Rr(), scrollTo(0, se);
  }
  let J = Promise.resolve();
  function ue(re) {
    for (const [se, Oe] of re) e(o)[se] = Oe;
    J = J.then(async () => {
      try {
        for (const se of [!0, !1]) {
          const Oe = re.filter((De) => De[1] === se).map((De) => De[0]);
          Oe.length && await ha.choose(se ? "keep" : "discard", Oe);
        }
        _(i, "");
      } catch (se) {
        await U(), _(i, `That was not saved. ${se.message}`);
      }
    });
  }
  function ge(re) {
    const se = re.filter(([Oe, De]) => e(o)[Oe.s] !== De).map(([Oe, De]) => [Oe.s, De]);
    return se.length ? (_(b, [
      ...e(b),
      se.map(([Oe, De]) => [Oe, !De])
    ]), ue(se), !0) : !1;
  }
  function Y() {
    const re = e(b).at(-1);
    if (!re) return;
    _(b, e(b).slice(0, -1)), ue(re);
    const se = e(u).findIndex((Oe) => Oe.s === re[0][0]);
    se >= 0 && Ee(se);
  }
  const V = (re, se) => ge(e(N).get(re).map((Oe) => [Oe, se]));
  function te(re) {
    const se = pl(e(N).get(re));
    ge(e(N).get(re).map((Oe) => [Oe, Oe === se])), e(m) && e(u).includes(se) && Ee(e(u).indexOf(se));
  }
  function K(re) {
    _(d, re, !0), h = _(m, !0);
  }
  function ke(re) {
    const se = [
      { label: "Open", run: () => K(e(u).indexOf(re)) },
      {
        label: e(o)[re.s] ? "Discard" : "Keep",
        run: () => ge([[re, !e(o)[re.s]]])
      }
    ];
    return e(N).get(re.g).length < 2 ? se : [
      ...se,
      {
        label: "Keep only the best alike",
        run: () => te(re.g)
      },
      { label: "Keep all alike", run: () => V(re.g, !0) },
      { label: "Discard all alike", run: () => V(re.g, !1) }
    ];
  }
  async function Ee(re) {
    _(d, Math.min(Math.max(re, 0), e(u).length - 1), !0), _(g, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Rr();
    const se = ie(e(d));
    if (!se) return;
    const Oe = e(O) + 30;
    se.top < scrollY ? scrollTo({ top: se.top - 12 }) : se.top + se.height + Oe > scrollY + innerHeight - 90 && scrollTo({ top: se.top + se.height + Oe - innerHeight + 90 });
  }
  const ie = (re) => e(z).rows.find((se) => se.tiles?.some((Oe) => Oe.index === re));
  function de() {
    const re = ie(e(d)), se = re && re.top + e(O) + 30 - scrollY;
    return h && re && se + re.height > e(O) && se < innerHeight;
  }
  function pe(re) {
    if (!re.movementX && !re.movementY) return;
    const se = re.target.closest("[data-shot]");
    se && (_(d, Number(se.dataset.at), !0), h = !0, _(g, !1));
  }
  function Ke(re) {
    if (e(k) || e(p) || !e(u).length || re.altKey || re.metaKey) return;
    const se = re.key.length === 1 ? re.key.toLowerCase() : re.key, Oe = e(u)[e(d)];
    if (re.ctrlKey) {
      if (se !== "z") return;
      Y();
    } else if (se === "Escape") _(m, !1);
    else if (se === "?") _(k, "keys");
    else if (se === "u") Y();
    else {
      if ((se === "Enter" || se === " ") && re.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (me.has(se)) {
        if (!e(m) && !de()) Ee(ce());
        else if (e(m) && (se === "ArrowUp" || se === "ArrowDown"))
          Ee(Iv(e(u), e(d), se === "ArrowDown" ? 1 : -1));
        else if (se.startsWith("Arrow")) Ee(Nv(e(z).rows, e(d), se));
        else if (se === "Enter" || se === " ")
          _(m, !e(m)), _(g, !0);
        else if (se === "a") V(Oe.g, !0);
        else if (se === "b") te(Oe.g);
        else if (se === "k") ge([[Oe, !0]]);
        else if ((se === "x" || se === "Delete") && re.shiftKey) V(Oe.g, !1);
        else if (se === "x" || se === "Delete") {
          const De = e(o)[Oe.s];
          ge([[Oe, !De]]), De && e(m) && Ee(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !re.ctrlKey && se.length === 1 && _(g, h, !0), re.preventDefault();
  }
  const me = /* @__PURE__ */ new Set([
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
  function Re(re) {
    const se = re.filter((Oe) => e(u)[Oe].k === "video").length;
    return Yl(re.length - se, se);
  }
  function ce() {
    return e(z).rows.find((se) => se.tiles?.some((Oe) => Oe.index !== void 0) && se.top >= scrollY)?.tiles.find((se) => se.index !== void 0).index ?? 0;
  }
  function ye(re) {
    const se = e(N).get(re.g), Oe = se.filter((ht) => e(o)[ht.s]), De = re.size < se.length ? `${re.size} of ${se.length} alike` : `${se.length} alike`;
    return {
      several: se.length > 1,
      says: se.length > 1 ? De : "Like one you have",
      twin: se.length > 1 && se.some((ht) => ht.twin) ? "and like one you have" : "",
      keeping: Oe.length < se.length ? `keeping ${Oe.length ? bt(Oe.length) : "none"}` : "",
      best: Oe.length === 1 && Oe[0] === pl(se),
      all: Oe.length === se.length,
      none: !Oe.length
    };
  }
  var Ze = yg();
  zt("keydown", ln, Ke), zt("pagehide", ln, ae);
  var at = Qe(Ze);
  rl(at, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(re) {
      _(O, re, !0);
    },
    children: (re, se) => {
      var Oe = ta(), De = Qe(Oe);
      St(De, 17, () => e(B), ([ht, pt]) => ht, (ht, pt) => {
        var je = /* @__PURE__ */ q(() => Zr(e(pt), 2));
        let Ie = () => e(je)[0], dt = () => e(je)[1];
        var vt = ta(), xt = Qe(vt);
        {
          var gt = (Z) => {
            var xe = og();
            let Fe;
            var be = f(xe), Le = v(be), $e = f(Le);
            C(
              (le) => {
                Fe = Xe(xe, 1, "menu", null, Fe, { on: e(c) === Ie() }), ve(xe, "aria-pressed", e(c) === Ie()), L(be, `${Po[Ie()].label ?? ""} `), L($e, le);
              },
              [() => bt(dt())]
            ), $("click", xe, () => X(Ie())), y(Z, xe);
          };
          G(xt, (Z) => {
            (dt() || Ie() === "all" || Ie() === e(c)) && Z(gt);
          });
        }
        y(ht, vt);
      }), y(re, Oe);
    },
    $$slots: { default: !0 }
  });
  var Te = v(at, 2);
  let Ae;
  var Ve = f(Te);
  let Ye;
  St(Ve, 21, () => e(F), (re) => re.top, (re, se) => {
    var Oe = ta(), De = Qe(Oe);
    {
      var ht = (je) => {
        var Ie = dg();
        let dt;
        var vt = f(Ie);
        St(vt, 17, () => e(se).panels, (gt) => gt.x, (gt, Z) => {
          var xe = cg();
          let Fe, be;
          var Le = f(xe);
          {
            var $e = (le) => {
              const Se = /* @__PURE__ */ q(() => ye(e(Z)));
              var Be = ig(), Ge = Qe(Be), et = f(Ge), tt = f(et), st = v(et, 2);
              {
                var kt = (mt) => {
                  var wt = un();
                  C((Et) => L(wt, Et), [
                    () => [e(Se).twin, e(Se).keeping].filter(Boolean).join(", ")
                  ]), y(mt, wt);
                };
                G(st, (mt) => {
                  e(Z).w > 480 && mt(kt);
                });
              }
              var ft = v(Ge, 2);
              {
                var it = (mt) => {
                  var wt = lg(), Et = Qe(wt), Yt = v(Et, 2), It = v(Yt, 2);
                  C(() => {
                    Et.disabled = e(Se).best, Yt.disabled = e(Se).all, It.disabled = e(Se).none;
                  }), $("click", Et, () => te(e(Z).g)), $("click", Yt, () => V(e(Z).g, !0)), $("click", It, () => V(e(Z).g, !1)), y(mt, wt);
                };
                G(ft, (mt) => {
                  e(Se).several && mt(it);
                });
              }
              C(() => L(tt, e(Se).says)), y(le, Be);
            };
            G(Le, (le) => {
              e(Z).label && le($e);
            });
          }
          C(() => {
            Fe = Xe(xe, 1, "panel svelte-1bn1j5r", null, Fe, { first: e(Z).label, last: e(Z).last }), be = qt(xe, "", be, {
              left: `${e(Z).x ?? ""}px`,
              width: `${e(Z).w ?? ""}px`,
              height: `${e(Z).h ?? ""}px`
            });
          }), y(gt, xe);
        });
        var xt = v(vt, 2);
        St(xt, 17, () => e(se).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, Z) => {
          var xe = ta(), Fe = Qe(xe);
          {
            var be = ($e) => {
              var le = ug();
              let Se;
              var Be = f(le);
              C(() => {
                Se = qt(le, "", Se, {
                  left: `${e(Z).x ?? ""}px`,
                  top: `${e(Z).y ?? ""}px`,
                  width: `${e(Z).w ?? ""}px`,
                  height: `${e(Z).h ?? ""}px`
                }), ve(Be, "src", `/t/${e(Z).twin.s ?? ""}.webp?now`);
              }), y($e, le);
            }, Le = ($e) => {
              const le = /* @__PURE__ */ q(() => e(u)[e(Z).index]);
              {
                let Se = /* @__PURE__ */ q(() => e(A).has(e(le).s)), Be = /* @__PURE__ */ q(() => e(g) && e(d) === e(Z).index);
                qv($e, {
                  get shot() {
                    return e(le);
                  },
                  get box() {
                    return e(Z);
                  },
                  get kept() {
                    return e(o)[e(le).s];
                  },
                  get best() {
                    return e(Se);
                  },
                  get focused() {
                    return e(Be);
                  },
                  onopen: () => K(e(Z).index),
                  onflip: () => ge([[e(le), !e(o)[e(le).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), _(d, e(Z).index, !0), _(p, { x: Ge.clientX, y: Ge.clientY, shot: e(le) });
                  }
                });
              }
            };
            G(Fe, ($e) => {
              e(Z).twin ? $e(be) : $e(Le, -1);
            });
          }
          y(gt, xe);
        }), C(() => dt = qt(Ie, "", dt, {
          top: `${e(se).top ?? ""}px`,
          height: `${e(se).height ?? ""}px`
        })), y(je, Ie);
      }, pt = (je) => {
        var Ie = fg();
        let dt;
        var vt = f(Ie), xt = v(vt), gt = f(xt);
        C(
          (Z, xe) => {
            dt = qt(Ie, "", dt, { top: `${e(se).top ?? ""}px` }), L(vt, `${Z ?? ""} `), L(gt, xe);
          },
          [
            () => Hl(e(se).day),
            () => Re(e(se).indices)
          ]
        ), y(je, Ie);
      };
      G(De, (je) => {
        e(se).tiles ? je(ht) : je(pt, -1);
      });
    }
    y(re, Oe);
  });
  var ut = v(Ve, 2);
  {
    var ot = (re) => {
      var se = hg(), Oe = f(se);
      C(() => L(Oe, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(re, se);
    };
    G(ut, (re) => {
      e(l) && !e(u).length && re(ot);
    });
  }
  var Mt = v(Te, 2);
  {
    var Ne = (re) => {
      var se = gg(), Oe = f(se);
      {
        var De = ($e) => {
          var le = vg(), Se = f(le);
          C(() => L(Se, e(i) || a())), y($e, le);
        };
        G(Oe, ($e) => {
          (e(i) || a()) && $e(De);
        });
      }
      var ht = v(Oe, 2), pt = f(ht);
      let je;
      var Ie = v(f(pt)), dt = f(Ie), vt = v(Ie, 4);
      let xt;
      var gt = f(vt), Z = v(pt, 2), xe = v(Z, 2), Fe = v(xe, 2), be = v(Fe, 2), Le = f(be);
      bn(ht, ($e) => wn?.($e)), C(
        ($e, le, Se) => {
          je = qt(pt, "", je, $e), L(dt, le), xt = Xe(vt, 1, "svelte-1bn1j5r", null, xt, { some: e(I).discarding }), L(gt, Se), Fe.disabled = !e(b).length, be.disabled = !e(l), L(Le, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${bt(e(s).length).length ?? ""}ch` }),
          () => bt(e(I).keeping),
          () => bt(e(I).discarding)
        ]
      ), $("click", Z, () => _(k, "cancel")), $("click", xe, () => _(k, "keys")), $("click", Fe, Y), $("click", be, () => _(k, "add")), y(re, se);
    };
    G(Mt, (re) => {
      (e(l) || e(i)) && re(Ne);
    });
  }
  var Je = v(Mt, 2);
  {
    var fe = (re) => {
      {
        let se = /* @__PURE__ */ q(() => ke(e(p).shot));
        yi(re, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(se);
          },
          onclose: () => _(p, null)
        });
      }
    };
    G(Je, (re) => {
      e(p) && re(fe);
    });
  }
  var we = v(Je, 2);
  {
    var Pe = (re) => {
      const se = /* @__PURE__ */ q(() => e(N).get(e(u)[e(d)].g));
      {
        let Oe = /* @__PURE__ */ q(() => e(A).has(e(u)[e(d)].s));
        sg(re, {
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
            return e(se);
          },
          ongo: (De) => Ee(e(d) + De),
          onflip: () => ge([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => te(e(u)[e(d)].g),
          onclose: () => _(m, !1)
        });
      }
    };
    G(we, (re) => {
      e(m) && e(u)[e(d)] && re(Pe);
    });
  }
  var Ue = v(we, 2);
  {
    var lt = (re) => {
      {
        let se = /* @__PURE__ */ q(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Oe = /* @__PURE__ */ q(() => e(E) ? `Add ${e(E)}` : "Finish");
        gl(re, {
          get title() {
            return e(se);
          },
          get yes() {
            return e(Oe);
          },
          onno: () => _(k, ""),
          onyes: async () => {
            _(k, ""), await J, t.onadd();
          },
          children: (De, ht) => {
            var pt = pg(), je = f(pt);
            {
              var Ie = (xe) => {
                var Fe = sc(), be = f(Fe);
                C((Le) => L(be, `${Le ?? ""} will be copied into the library.`), [() => Bn(e(I).bytes)]), y(xe, Fe);
              };
              G(je, (xe) => {
                e(E) && xe(Ie);
              });
            }
            var dt = v(je, 2);
            {
              var vt = (xe) => {
                var Fe = sc(), be = f(Fe);
                C((Le) => L(be, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => bt(e(I).discarding)]), y(xe, Fe);
              };
              G(dt, (xe) => {
                e(I).discarding && xe(vt);
              });
            }
            var xt = v(dt, 2), gt = v(f(xt)), Z = f(gt);
            C(
              (xe) => {
                ve(gt, "title", t.batch.source), L(Z, xe);
              },
              [() => al(t.batch.source)]
            ), y(De, pt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (re) => {
      gl(re, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (se, Oe) => {
          var De = mg();
          y(se, De);
        },
        $$slots: { default: !0 }
      });
    }, yt = (re) => {
      gl(re, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(k, ""),
        onyes: () => _(k, ""),
        children: (se, Oe) => {
          var De = wg(), ht = Qe(De);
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
              var Ie = /* @__PURE__ */ q(() => Zr(je, 2));
              let dt = () => e(Ie)[0], vt = () => e(Ie)[1];
              var xt = bg(), gt = Qe(xt);
              St(gt, 20, () => dt().split(" "), (Fe) => Fe, (Fe, be) => {
                var Le = _g(), $e = f(Le);
                C(() => L($e, be)), y(Fe, Le);
              });
              var Z = v(gt, 2), xe = f(Z);
              C(() => L(xe, vt())), y(pt, xt);
            }
          ), y(se, De);
        },
        $$slots: { default: !0 }
      });
    };
    G(Ue, (re) => {
      e(k) === "add" ? re(lt) : e(k) === "cancel" ? re(ct, 1) : e(k) === "keys" && re(yt, 2);
    });
  }
  C(() => {
    Ae = qt(Te, "", Ae, { "padding-top": `${e(O) + 30}px` }), Ye = qt(Ve, "", Ye, { height: `${e(z).height ?? ""}px` });
  }), Sh("y", () => e(S), (re) => _(S, re, !0)), Ju("innerHeight", (re) => _(P, re, !0)), $("pointermove", Ve, pe), Pr(Ve, "clientWidth", (re) => _(x, re)), y(n, Ze), Nt();
}
jt(["click", "pointermove"]);
var kg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Sg = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Mg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Eg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Tg(n, t) {
  Lt(t, !0);
  let a = oe(t, "error", 3, ""), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(void 0);
  async function u() {
    _(s, (await ha.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  hn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await ha.pick()).path;
      h && (_(r, h, !0), await Rr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      _(i, h.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function g(h) {
    _(l, h, !0), _(i, ""), await t.onscan(h), _(l, "");
  }
  bi(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var k = Eg(), b = v(Qe(k), 2);
      St(
        b,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, B) => {
          var U = kg(), W = v(f(U), 2), j = f(W), ae = f(j), X = v(j, 2), J = f(X), ue = v(W, 2), ge = f(ue);
          C(
            (Y, V) => {
              U.disabled = !!e(l), ve(U, "title", e(B).path), L(ae, e(B).label || "Card"), L(J, `${Y ?? ""} · ${V ?? ""} on it`), L(ge, e(l) === e(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => al(e(B).path, 40),
              () => Bn(e(B).used)
            ]
          ), $("click", U, () => g(e(B).path)), y(E, U);
        },
        (E) => {
          var B = Sg(), U = f(B);
          C(() => L(U, e(s) ? "Put a card in and it will show up here." : "")), y(E, B);
        }
      );
      var p = v(b, 2), x = v(f(p), 2), S = f(x);
      ai(S);
      var P = v(S, 2), O = f(P), N = v(P, 2);
      let A;
      var z = f(N);
      In(N, (E) => _(c, E), () => e(c));
      var F = v(p, 2);
      {
        var I = (E) => {
          var B = Mg(), U = f(B);
          C(() => L(U, e(i) || a())), y(E, B);
        };
        G(F, (E) => {
          (e(i) || a()) && E(I);
        });
      }
      C(
        (E, B) => {
          ve(S, "title", e(r)), P.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), A = Xe(N, 1, "menu", null, A, E), N.disabled = B, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), zt("submit", p, (E) => {
        E.preventDefault(), g(e(r));
      }), lo(S, () => e(r), (E) => _(r, E)), $("click", P, d), y(h, k);
    },
    $$slots: { default: !0 }
  }), Nt();
}
jt(["click"]);
var Ag = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Rg = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Pg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), zg = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Og = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Cg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Lg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Ng = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Ig = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Dg = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Fg(n, t) {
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? Bn(k) : bt(k), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ q(() => e(d) > 0.05 ? $h(e(l).left) : ""), h = /* @__PURE__ */ q(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), m = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    bi(n, {
      get title() {
        return e(k);
      },
      children: (b, p) => {
        var x = Dg(), S = Qe(x), P = f(S), O = v(S, 2);
        {
          var N = (A) => {
            var z = Ig(), F = Qe(z);
            oo(F, () => e(i), (Y) => {
              var V = Ag();
              let te;
              var K = f(V);
              let ke;
              C(
                (Ee) => {
                  te = Xe(V, 1, "track svelte-1p70u5a", null, te, { unknown: t.running && !e(d) }), ve(V, "aria-label", a[e(o)[e(i)]]), ve(V, "aria-valuenow", Ee), ke = qt(K, "", ke, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(Y, V);
            });
            var I = v(F, 2), E = f(I), B = f(E), U = v(E, 2), W = f(U), j = v(I, 2);
            St(j, 22, () => e(o), (Y) => Y, (Y, V, te) => {
              var K = Pg();
              let ke;
              var Ee = f(K), ie = f(Ee);
              {
                var de = (Ke) => {
                  var me = Rg();
                  y(Ke, me);
                };
                G(ie, (Ke) => {
                  e(te) < e(i) && Ke(de);
                });
              }
              var pe = v(Ee);
              C(() => {
                ve(K, "aria-current", e(te) === e(i) ? "step" : void 0), ke = Xe(K, 1, "svelte-1p70u5a", null, ke, {
                  done: e(te) < e(i),
                  now: e(te) === e(i),
                  still: !t.running
                }), L(pe, ` ${a[V] ?? ""}`);
              }), y(Y, K);
            });
            var ae = v(j, 2);
            {
              var X = (Y) => {
                var V = Og(), te = f(V), K = f(te), ke = f(K), Ee = v(K), ie = f(Ee), de = v(te, 2);
                St(de, 17, () => e(h), ([pe, Ke]) => pe, (pe, Ke) => {
                  var me = /* @__PURE__ */ q(() => Zr(e(Ke), 2));
                  let Re = () => e(me)[0], ce = () => e(me)[1];
                  var ye = zg(), Ze = f(ye), at = f(Ze), Te = v(Ze), Ae = f(Te);
                  C(
                    (Ve) => {
                      Xe(ye, 1, el(Re()), "svelte-1p70u5a"), L(at, Ve), L(Ae, ce());
                    },
                    [
                      () => t.batch?.files ? bt(t.batch.counts[Re()] ?? 0) : "–"
                    ]
                  ), y(pe, ye);
                }), C(
                  (pe, Ke) => {
                    L(ke, pe), L(ie, `found${Ke ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? bt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Bn(t.batch.bytes)}` : ""
                  ]
                ), y(Y, V);
              };
              G(ae, (Y) => {
                e(s) || Y(X);
              });
            }
            var J = v(ae, 2);
            {
              var ue = (Y) => {
                var V = Cg(), te = v(f(V), 2);
                $("click", te, function(...K) {
                  t.onstop?.apply(this, K);
                }), y(Y, V);
              }, ge = (Y) => {
                var V = Ng(), te = f(V);
                let K;
                var ke = f(te), Ee = v(te, 2);
                {
                  var ie = (pe) => {
                    var Ke = Lg();
                    $("click", Ke, function(...me) {
                      t.oncancel?.apply(this, me);
                    }), y(pe, Ke);
                  };
                  G(Ee, (pe) => {
                    e(s) || pe(ie);
                  });
                }
                var de = v(Ee, 2);
                C(
                  (pe) => {
                    K = Xe(te, 1, "svelte-1p70u5a", null, K, pe), L(ke, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), $("click", de, function(...pe) {
                  t.oncontinue?.apply(this, pe);
                }), y(Y, V);
              };
              G(J, (Y) => {
                t.running ? Y(ue) : Y(ge, -1);
              });
            }
            C(
              (Y) => {
                L(B, `${Y ?? ""} `), L(W, t.running ? e(g) : "");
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
        C(
          (A) => {
            ve(S, "title", t.batch?.source), L(P, `${A ?? ""} `);
          },
          [
            () => t.batch ? al(t.batch.source, 72) : ""
          ]
        ), y(b, x);
      },
      $$slots: { default: !0 }
    });
  }
  Nt();
}
jt(["click"]);
var jg = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Bg = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Hg = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function qg(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Q(Bt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await ha.status(), !0), _(r, "");
    } catch (b) {
      _(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (p) {
      await c(), _(r, p.message, !0);
    }
  }
  Pt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], p = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : p ?? "Add photos";
  }), hn(() => {
    let b = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = ta(), h = Qe(g);
  {
    var m = (b) => {
      {
        let p = /* @__PURE__ */ q(() => e(a).error || e(r));
        xg(b, {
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
    }, k = (b) => {
      var p = Hg(), x = Qe(p);
      rl(x, {});
      var S = v(x, 2), P = f(S);
      {
        var O = (I) => {
          var E = jg(), B = f(E);
          C(() => L(B, e(r) || "Loading…")), y(I, E);
        }, N = (I) => {
          var E = Bg();
          y(I, E);
        }, A = (I) => {
          {
            let E = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Tg(I, {
              onscan: (B) => u(() => ha.scan(B)),
              get error() {
                return e(E);
              }
            });
          }
        }, z = (I) => {
          Ev(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (I) => {
          {
            let E = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), B = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Fg(I, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(B);
              },
              onstop: () => u(ha.stop),
              oncontinue: () => u(() => e(i) === "adding" ? ha.add() : ha.scan()),
              oncancel: () => u(ha.drop)
            });
          }
        };
        G(P, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(z, 3) : I(F, -1) : I(N, 1);
        });
      }
      y(b, p);
    };
    G(h, (b) => {
      e(i) === "review" && !e(a).running ? b(m) : b(k, -1);
    });
  }
  y(n, g), Nt();
}
class Yg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = wu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Ug = /\(.+\)/, Wg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Kg extends Yg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Ug.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Wg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Qf(s, "change", o)
    );
  }
}
const zs = "G:\\photos", oc = [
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
function dd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = zs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Mi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Gg(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const lc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Yo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in lc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${lc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Xg(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function fd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Xg(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const yo = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = Vg(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  C(
    (m, k) => {
      Xe(l, 1, el(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(h, k);
    },
    [
      () => r() === void 0 ? "…" : bt(r()),
      () => r() === void 0 ? "" : Bn(s())
    ]
  ), y(n, o);
};
var Vg = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Zg = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Jg(n, t) {
  Lt(t, !0);
  let a = oe(t, "counts", 3, null), r = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), o = oe(t, "stale", 3, !1), l = oe(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = Zg(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  yo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  yo(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), b = v(f(k), 2), p = f(b);
  let x;
  var S = f(p);
  yo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var P = v(S, 2);
  yo(P, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(p, 2), N = f(O), A = v(b, 2);
  let z;
  var F = f(A);
  {
    var I = (W) => {
      var j = un("This can take half a minute.");
      y(W, j);
    }, E = (W) => {
      var j = un("Rules changed since this count. Recounting can take half a minute.");
      y(W, j);
    }, B = (W) => {
      var j = un();
      C(() => L(j, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, j);
    }, U = (W) => {
      var j = un("Not counted yet.");
      y(W, j);
    };
    G(F, (W) => {
      e(i) ? W(I) : o() ? W(E, 1) : r() ? W(B, 2) : W(U, -1);
    });
  }
  C(() => {
    d = Xe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Xe(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), O.disabled = e(i), L(N, e(i) ? "Counting…" : "Recount"), z = Xe(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), $("click", O, function(...W) {
    t.onfiles?.apply(this, W);
  }), y(n, c), Nt();
}
jt(["click"]);
function hd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Qg(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function $g(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function vd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let ic = "";
var ep = /* @__PURE__ */ M('<span class="badge"> </span>'), tp = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), np = /* @__PURE__ */ M('<button class="link">Name people</button>'), ap = /* @__PURE__ */ M('<button class="link">Clear</button>'), rp = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), sp = /* @__PURE__ */ M('<span class="n"> </span>'), op = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), lp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), ip = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), cp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function gd(n, t) {
  Lt(t, !0);
  let a = oe(t, "dimensions", 19, () => []), r = oe(t, "filters", 19, () => ({})), s = oe(t, "onfilter", 3, () => {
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
  let c = /* @__PURE__ */ Q(Bt(ic)), u = /* @__PURE__ */ Q("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ q(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: N }) => !O && N.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ q(() => (e(g)?.options ?? []).filter((O) => e(h).every((N) => O.label.toLowerCase().includes(N))));
  function k(O) {
    _(c, ic = O, !0), _(u, "");
  }
  function b(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), _(u, ""));
  }
  var p = cp(), x = f(p);
  St(x, 23, a, (O) => O.name, (O, N, A, z) => {
    const F = /* @__PURE__ */ q(() => d(e(N).name).length);
    var I = tp();
    let E;
    var B = f(I), U = f(B), W = v(B, 2);
    {
      var j = (ae) => {
        var X = ep(), J = f(X);
        C(() => L(J, e(F))), y(ae, X);
      };
      G(W, (ae) => {
        e(F) && ae(j);
      });
    }
    C(
      (ae) => {
        E = Xe(I, 1, "item kind svelte-19tg5h7", null, E, ae), ve(I, "aria-selected", e(N) === e(g)), ve(I, "data-current", e(N) === e(g)), L(U, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(g),
          starts: i(e(A))
        })
      ]
    ), $("click", I, () => k(e(N).name)), y(O, I);
  });
  var S = v(x, 2);
  {
    var P = (O) => {
      var N = ip(), A = f(N), z = f(A), F = f(z), I = v(z, 2);
      {
        var E = (J) => {
          var ue = np();
          $("click", ue, () => location.assign("/people")), y(J, ue);
        };
        G(I, (J) => {
          e(g).name === "person" && !mn && J(E);
        });
      }
      var B = v(I, 2);
      {
        var U = (J) => {
          var ue = ap();
          $("click", ue, () => s()(e(g).name, [])), y(J, ue);
        }, W = /* @__PURE__ */ q(() => d(e(g).name).length);
        G(B, (J) => {
          e(W) && J(U);
        });
      }
      var j = v(A, 2);
      {
        var ae = (J) => {
          var ue = rp();
          C(() => ve(ue, "aria-label", `Search ${e(g).title ?? ""}`)), $("keydown", ue, b), lo(ue, () => e(u), (ge) => _(u, ge)), y(J, ue);
        };
        G(j, (J) => {
          e(g).options.length > o && J(ae);
        });
      }
      var X = v(j, 2);
      St(
        X,
        21,
        () => e(m),
        (J) => J.value,
        (J, ue) => {
          const ge = /* @__PURE__ */ q(() => Qg(e(g), r(), e(ue).value));
          var Y = op();
          let V;
          var te = f(Y), K = v(te, 2), ke = f(K), Ee = v(K, 2);
          {
            var ie = (de) => {
              var pe = sp(), Ke = f(pe);
              C((me) => L(Ke, me), [() => bt(e(ue).count)]), y(de, pe);
            };
            G(Ee, (de) => {
              e(ue).count !== null && de(ie);
            });
          }
          C(() => {
            V = Xe(Y, 1, "item", null, V, { on: e(ge) }), ve(Y, "role", e(g).one ? "radio" : "checkbox"), ve(Y, "aria-checked", e(ge)), ve(Y, "title", e(ue).label), Xe(te, 1, el(e(g).one ? "tickmark" : "box")), L(ke, e(ue).label);
          }), $("click", Y, () => s()(e(g).name, $g(e(g), r(), e(ue).value))), y(J, Y);
        },
        (J) => {
          var ue = lp(), ge = f(ue);
          C((Y) => L(ge, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(J, ue);
        }
      ), C(() => {
        ve(N, "aria-label", e(g).title), L(F, e(g).title), ve(X, "role", e(g).one ? "radiogroup" : null), ve(X, "aria-label", e(g).one ? e(g).title : null);
      }), y(O, N);
    };
    G(S, (O) => {
      e(g) && O(P);
    });
  }
  y(n, p), Nt();
}
jt(["click", "keydown"]);
const pd = "photolib.mix";
function up(n, t) {
  return n[t.name] ?? t.start;
}
function dp(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function md(n) {
  return Object.keys(n).length > 0;
}
function cc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function uc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function fp(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function hp() {
  try {
    const n = JSON.parse(localStorage.getItem(pd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function vp(n) {
  try {
    localStorage.setItem(pd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var gp = /* @__PURE__ */ M('<button class="link">Reset</button>'), pp = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), mp = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), _p = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function _d(n, t) {
  Lt(t, !0);
  let a = oe(t, "groups", 19, () => []), r = oe(t, "mix", 19, () => ({})), s = oe(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Q(Bt({ ...r() }));
  const l = ed((x) => s()(x), 220);
  Th(() => l.now(Ni(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((x) => x.sliders));
  function c(x, S) {
    _(o, dp(e(o), x, S), !0), l(Ni(e(o)));
  }
  function u(x) {
    _(o, x, !0), l.now(x);
  }
  var d = _p(), g = f(d), h = v(f(g), 2), m = v(h, 2);
  {
    var k = (x) => {
      var S = gp();
      $("click", S, () => u({})), y(x, S);
    }, b = /* @__PURE__ */ q(() => md(e(o)));
    G(m, (x) => {
      e(b) && x(k);
    });
  }
  var p = v(g, 2);
  St(p, 21, a, (x) => x.title, (x, S) => {
    var P = mp(), O = f(P), N = f(O), A = v(O, 2);
    St(A, 17, () => e(S).sliders, (z) => z.name, (z, F) => {
      const I = /* @__PURE__ */ q(() => up(e(o), e(F)));
      var E = pp();
      let B;
      var U = f(E), W = f(U), j = v(U, 2);
      let ae;
      var X = f(j);
      C(
        (J) => {
          ve(E, "title", e(F).about), B = Xe(E, 1, "svelte-1t49skv", null, B, { moved: e(F).name in e(o) }), L(W, e(F).label), ae = qt(j, "", ae, { "--at": (e(I) + 100) / 200 }), rr(X, e(I)), ve(X, "aria-label", e(F).label), ve(X, "aria-valuetext", J);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), $("input", X, (J) => c(e(F), J.currentTarget.valueAsNumber)), $("dblclick", X, () => c(e(F), e(F).start)), y(z, E);
    }), C(() => L(N, e(S).title)), y(x, P);
  }), $("click", h, () => u(fp(e(i)))), y(n, d), Nt();
}
jt(["click", "input", "dblclick"]);
var bp = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ws(n, t) {
  Lt(t, !0);
  let a = oe(t, "left", 3, 0), r = /* @__PURE__ */ Q(null);
  hn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = bp();
  let o;
  var l = f(s);
  po(l, () => t.children), In(s, (i) => _(r, i), () => e(r)), bn(s, (i) => wn?.(i)), C(() => {
    ve(s, "aria-label", t.label), o = qt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), $("keydown", s, function(...i) {
    wi?.apply(this, i);
  }), za(1, s, () => Ho, () => ({ duration: 180 })), za(2, s, () => Ho, () => ({ duration: 110 })), y(n, s), Nt();
}
jt(["keydown"]);
var wp = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), yp = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), xp = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), kp = /* @__PURE__ */ M("<!> <!>", 1), Sp = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Mp = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function bd(n, t) {
  Lt(t, !0);
  let a = oe(t, "offered", 3, null), r = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), o = oe(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Q(null);
  function u(P) {
    const O = { ...t.stacking, ...P };
    r().photos > 0 ? _(c, O, !0) : o()(O);
  }
  function d(P) {
    P !== e(i) && u({ level: P === a().default ? null : P });
  }
  var g = Mp(), h = f(g), m = v(f(h), 2);
  let k;
  var b = v(h, 2);
  {
    var p = (P) => {
      var O = kp(), N = Qe(O);
      {
        var A = (I) => {
          var E = yp(), B = v(f(E), 2);
          St(B, 21, () => e(l), (j) => j.value, (j, ae) => {
            var X = wp();
            let J;
            var ue = f(X);
            C(() => {
              J = Xe(X, 1, "segment", null, J, { on: e(ae).value === e(i) }), ve(X, "aria-checked", e(ae).value === e(i)), L(ue, e(ae).label);
            }), $("click", X, () => d(e(ae).value)), y(j, X);
          });
          var U = v(B, 2), W = f(U);
          C((j) => L(W, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), y(I, E);
        };
        G(N, (I) => {
          e(l).length && I(A);
        });
      }
      var z = v(N, 2);
      {
        var F = (I) => {
          var E = xp();
          y(I, E);
        };
        G(z, (I) => {
          s() && I(F);
        });
      }
      y(P, O);
    };
    G(b, (P) => {
      t.stacking.on && P(p);
    });
  }
  var x = v(b, 2);
  {
    var S = (P) => {
      var O = Sp(), N = f(O), A = f(N), z = v(N, 2), F = f(z), I = v(F, 2);
      C(
        (E) => L(A, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => bt(r().photos)]
      ), $("click", F, () => _(c, null)), $("click", I, () => {
        const E = e(c);
        _(c, null), o()(E);
      }), y(P, O);
    };
    G(x, (P) => {
      e(c) && P(S);
    });
  }
  C(() => {
    ve(h, "aria-checked", t.stacking.on), k = Xe(m, 1, "switch", null, k, { on: t.stacking.on });
  }), $("click", h, () => u({ on: !t.stacking.on })), y(n, g), Nt();
}
jt(["click"]);
const xn = 4, Is = 220, wd = 380, Uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, dc = 384, Ep = 0.9;
function Tp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= dc ? !1 : Math.max(t, a) * r >= dc * Ep;
}
const Ap = 3;
function yd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Uo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function sl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Ei = 28, Xl = 34, Rp = 24, Wo = 28, xd = 14, fc = 6, Pp = 2, zp = 0.375, Op = 0.95, Cp = 2e-3, Lp = 0.01, Np = 0.12, Ip = 960, Dp = 0.02, Fp = 800, jp = 640, Bp = 1.5, Hp = 3, qp = [1, 0.9, 0.8, 0.7], kd = 76, hc = 48, zn = (n) => n.t ?? 0;
function Vl(n, t, a) {
  return t === 0 || zn(n[t]) !== zn(n[t - 1]) ? !0 : zr(n, t, a) !== zr(n, t - 1, a);
}
const Ti = 8;
function zr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ti && s < n.length && zn(n[s]) === zn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const vc = 2 ** 20;
function Yp(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && zn(n[t]) !== zn(n[t - 1]);
  let d = s && t > 0 && !u ? zr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const m = Math.round(sl(n[h]) * vc) / vc, k = s ? zr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + m, i[h - t + 1] = i[h - t] + m * yd(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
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
      const k = g(h + 1, m), b = o ? (Wo + xn) * g(h, m) + xd * k : (Ei - xn) * k;
      return (a - xn * (m - h - 1) - b + i[m - t] - i[h - t]) / (l[m - t] - l[h - t]);
    }
  };
}
function Up(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * Op) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), m = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), x = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== x || x && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const P = o(S, b);
      let O = Math.log(P / a) ** 2;
      if (P < a && O >= g[b - n]) break;
      let N = 0;
      if (P > a) {
        const z = Cp + (p ? Lp : Np) * (1 - a / P);
        b === t && !r ? O = 0 : !s && z < O && ([O, N] = [z, 1]);
      }
      s && !l(S) && i(S + 1, b) && (O += Dp);
      const A = g[S - n] + O;
      A < g[b - n] && (g[b - n] = A, h[b - n] = S, m[b - n] = N);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const p = h[b - n];
    k.unshift({ from: p, to: b, height: o(p, b), short: m[b - n] === 1 });
  }
  return k;
}
function Wp(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ti, d = Yp(n, t, a, o, l, i), g = a <= jp && c >= wd, h = g ? a * Bp : c / (1 + zp * c / a), m = g ? a * Hp : Fp, k = a <= Ip;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * h < a * fc; ) p++;
    const x = d.wide(b, p) * h < a * fc;
    if (x && !r) break;
    const S = Up(b, p, h, x, k, d);
    x || (S.length = Math.max(1, S.length - Pp));
    for (const P of S) {
      const O = P.short || P.height > m;
      s(P.from, P.to, Math.round(O ? h : P.height), O), b = P.to;
    }
  }
  return b;
}
function zo(n, t, a, r, s, o, l = null, i = !1, c = Is) {
  for (; ; ) {
    const u = a < t.length ? zn(t[a]) : 0;
    let d = a;
    for (; d < t.length && zn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = Kp(n, h, a, r, g || s, o, l, i, c * qp[u]), !g) return a;
  }
}
function Kp(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + xn : 0;
  return Wp(t, a, r, s, (h, m, k, b = !1) => {
    const p = [];
    for (let O = h; l && O < m; O++) {
      if (!Vl(t, O, l)) continue;
      const N = zr(t, O, l), z = O === 0 || zn(t[O]) !== zn(t[O - 1]) ? void 0 : zr(t, O - 1, l);
      p.push({ at: O, day: N, month: z === void 0 || N?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const x = zn(t[h]), S = x > 0 && (h === 0 || zn(t[h - 1]) !== x), P = (p.length && !i ? Xl + (h > 0 && !S ? Rp : 0) : 0) + (S ? kd : 0);
    n.push({ top: d + P, height: k, from: h, to: m, lead: P, loose: b, days: p, beside: i, part: S ? x : 0 }), d += P + k + xn;
  }, o, l, i, c);
}
function ir(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Wo + xn + (l > n.from ? xd : 0) : l > n.from && (o += Ei - xn));
    const i = yd(r, t[l]), c = Math.round(sl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + xn;
  }
  return s;
}
function ml(n, t, a, r) {
  const s = Gp(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + kd - hc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: hc }, ...s];
}
function Gp(n, t, a, r) {
  if (!n.days.length) return [];
  const s = ir(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - xn - Wo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Wo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Ei / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - Xl, height: Xl };
  });
}
function Xp(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function $s(n, t) {
  return Uo[n] ? Xp(t, Uo[n].steps.length) : [];
}
function Ai(n, t, a, r) {
  const { steps: s, lean: o } = Uo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + Ap * (u + 1) / t) };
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
const Os = [95, 125, 165, Is, 290, wd], Ri = Os.flatMap((n, t) => t ? [Math.round(Math.sqrt(Os[t - 1] * n)), n] : [n]);
function ks(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ri.reduce((a, r) => t(r) < t(a) ? r : a);
}
const co = Os[0], Pi = Os[Os.length - 1], Sd = "photos.zoom";
function ao(n, t, a = Os) {
  const r = ks(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Md(n) {
  return 100 * Math.log(n / co) / Math.log(Pi / co);
}
function Ed(n) {
  return Math.round(co * (Pi / co) ** (n / 100));
}
function Vp() {
  const n = Number(localStorage.getItem(Sd));
  return n >= co && n <= Pi ? n : Is;
}
function Zp(n) {
  return localStorage.setItem(Sd, String(n)), n;
}
var Jp = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Qp = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function gc(n, t) {
  Lt(t, !0);
  const a = (g, h = Kt, m = Kt, k = Kt, b = Kt, p = Kt, x = Kt, S = Kt, P = Kt) => {
    const O = /* @__PURE__ */ q(() => ao(t.size, h()));
    var N = Jp(), A = f(N), z = f(A);
    C(() => {
      ve(N, "title", k()), ve(N, "aria-label", m()), ve(N, "aria-disabled", e(O) === null), ve(z, "x", b()), ve(z, "y", p()), ve(z, "width", x()), ve(z, "height", S()), ve(z, "rx", P());
    }), $("click", N, () => e(O) !== null && t.onzoom(e(O))), y(g, N);
  }, r = /* @__PURE__ */ q(() => Md(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const m = ao(t.size, h, Ri);
    m !== null && t.onzoom(m);
  }
  var o = Qp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), C(
    (g) => {
      c = qt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${g ?? ""} pixels tall`), rr(u, e(r));
    },
    [() => ks(t.size)]
  ), $("keydown", u, s), $("input", u, (g) => t.onzoom(Ed(g.currentTarget.valueAsNumber))), y(n, o), Nt();
}
jt(["click", "keydown", "input"]);
var $p = /* @__PURE__ */ M('<span class="badge"> </span>'), e1 = /* @__PURE__ */ M("Filters<!>", 1), t1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), n1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), a1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), r1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), s1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), o1 = /* @__PURE__ */ M("<div><!> <!></div>"), l1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), i1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), c1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), u1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), d1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), f1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Sign out</span></button>'), h1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), v1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), g1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), p1 = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), m1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), _1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), b1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), w1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), y1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function x1(n, t) {
  Lt(t, !0);
  const a = (be, Le = Kt, $e) => {
    let le = /* @__PURE__ */ fo(() => ti($e?.(), !1));
    var Se = t1();
    let Be;
    var Ge = f(Se);
    {
      var et = (ft) => {
        var it = un();
        C(() => L(it, e(de))), y(ft, it);
      }, tt = (ft) => {
        var it = un("Style");
        y(ft, it);
      }, st = (ft) => {
        var it = e1(), mt = v(Qe(it));
        {
          var wt = (Et) => {
            var Yt = $p(), It = f(Yt);
            C(() => L(It, e(pe))), y(Et, Yt);
          };
          G(mt, (Et) => {
            e(pe) && Et(wt);
          });
        }
        y(ft, it);
      }, kt = (ft) => {
        var it = un();
        C(() => L(it, i().on ? "Stacks" : "Stacks off")), y(ft, it);
      };
      G(Ge, (ft) => {
        Le() === "sort" ? ft(et) : Le() === "mix" ? ft(tt, 1) : Le() === "filters" ? ft(st, 2) : ft(kt, -1);
      });
    }
    C(() => {
      Be = Xe(Se, 1, "menu svelte-zne36e", null, Be, { open: e(ge) === Le(), on: e(le) }), ve(Se, "aria-expanded", e(ge) === Le());
    }), $("click", Se, (ft) => Te(Le(), ft)), y(be, Se);
  };
  let r = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), o = oe(t, "sort", 3, "newest"), l = oe(t, "dates", 3, null), i = oe(t, "stacking", 19, () => ({ on: !1, level: null })), c = oe(t, "total", 3, null), u = oe(t, "tiles", 3, null), d = oe(t, "stacked", 3, null), g = oe(t, "loading", 3, !1), h = oe(t, "day", 3, null), m = oe(t, "selecting", 3, !1), k = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(t, "onfilter", 3, () => {
  }), p = oe(t, "onsort", 3, () => {
  }), x = oe(t, "mixes", 3, null), S = oe(t, "mix", 19, () => ({})), P = oe(t, "onmix", 3, () => {
  }), O = oe(t, "ondates", 3, () => {
  }), N = oe(t, "onstack", 3, () => {
  }), A = oe(t, "onzoom", 3, () => {
  }), z = oe(t, "onclear", 3, () => {
  }), F = oe(t, "onday", 3, () => {
  }), I = oe(t, "onleaveday", 3, () => {
  }), E = oe(t, "onselecting", 3, () => {
  }), B = oe(t, "oncopy", 3, () => {
  }), U = oe(t, "ondeselect", 3, () => {
  }), W = oe(t, "onstackthese", 3, null), j = oe(t, "ontakeout", 3, null), ae = oe(t, "seeingOut", 3, !1), X = oe(t, "fixing", 3, !1), J = oe(t, "ontriage", 3, () => {
  }), ue = oe(t, "onsignout", 3, null), ge = /* @__PURE__ */ Q(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), Y = /* @__PURE__ */ Q(null), V = /* @__PURE__ */ Q(0), te = /* @__PURE__ */ Q(null);
  const K = /* @__PURE__ */ q(() => u() ?? c()), ke = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), Ee = /* @__PURE__ */ q(() => hd(r(), s())), ie = /* @__PURE__ */ q(() => r()?.sorts ?? []), de = /* @__PURE__ */ q(() => e(ie).find((be) => be.value === o())?.label ?? o()), pe = /* @__PURE__ */ q(() => Object.values(s()).reduce((be, Le) => be + Le.length, 0)), Ke = /* @__PURE__ */ q(() => vd(e(Ee), s()));
  function me(be) {
    b()(be.dimension, s()[be.dimension].filter((Le) => Le !== be.value));
  }
  let Re = /* @__PURE__ */ Q(!1);
  const ce = /* @__PURE__ */ q(() => e(ge) === "filters" ? e(Re) : e(Ke).length > 0), ye = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ze = /* @__PURE__ */ q(() => Math.min(ye[e(ge)] ?? 0, e(V))), at = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(te)?.offsetLeft ?? 0) - 13, e(V) - e(Ze))));
  function Te(be, Le) {
    _(te, Le.currentTarget, !0), _(Re, e(Ke).length > 0), _(ge, e(ge) === be ? "" : be, !0);
  }
  function Ae() {
    _(ge, ""), e(te)?.focus({ preventScroll: !0 });
  }
  function Ve(be) {
    be.key === "Escape" && e(ge) && Ae();
  }
  function Ye(be) {
    e(ge) && !be.target.closest(".popover, [aria-haspopup]") && _(ge, "");
  }
  function ut(be) {
    e(ge) && !be.target.closest(".popover, [aria-haspopup]") && _(ge, "");
  }
  Pt(() => {
    h()?.day, _(ge, "");
  }), hn(() => {
    const be = new ResizeObserver(([Le]) => {
      const $e = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", $e + "px");
    });
    return be.observe(e(Y)), () => {
      be.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = y1();
  zt("keydown", ln, Ve), zt("pointerdown", ln, Ye), zt("focusin", ln, ut);
  var Mt = Qe(ot), Ne = f(Mt), Je = f(Ne);
  let fe;
  var we = f(Je), Pe = f(we), Ue = f(Pe), lt = v(Pe, 2), ct = f(lt), yt = v(lt, 2);
  {
    var re = (be) => {
      var Le = n1(), $e = v(Qe(Le), 2), le = f($e), Se = v($e, 2), Be = f(Se);
      C(
        (Ge) => {
          L(le, Ge), L(Be, e(ke) === 1 ? "stack" : "stacks");
        },
        [() => bt(e(ke))]
      ), y(be, Le);
    };
    G(yt, (be) => {
      e(ke) && be(re);
    });
  }
  bn(Je, (be) => wn?.(be));
  var se = v(Ne, 2), Oe = f(se);
  let De;
  var ht = f(Oe);
  {
    var pt = (be) => {
      var Le = a1(), $e = Qe(Le), le = f($e), Se = v($e, 2), Be = f(Se), Ge = v(Be, 2), et = f(Ge), tt = v(Ge, 2), st = v(Se, 2), kt = f(st);
      a(kt, () => "stacks", () => !i().on);
      var ft = v(kt, 2);
      gc(ft, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var it = v(ft, 2);
      Gl(it, {}), C(
        (mt, wt, Et) => {
          ve(Be, "title", mt), Be.disabled = !h().previous, L(et, wt), ve(tt, "title", Et), tt.disabled = !h().next;
        },
        [
          () => h().previous ? lr(h().previous) : "No earlier photos",
          () => lr(h().day),
          () => h().next ? lr(h().next) : "No later photos"
        ]
      ), $("click", le, () => I()()), $("click", Be, () => F()(h().previous)), $("click", tt, () => F()(h().next)), y(be, Le);
    }, je = (be) => {
      var Le = l1(), $e = Qe(Le), le = f($e);
      a(le, () => "sort");
      var Se = v(le, 2);
      {
        var Be = (It) => {
          {
            let Qt = /* @__PURE__ */ q(() => md(S()));
            a(It, () => "mix", () => e(Qt));
          }
        };
        G(Se, (It) => {
          x() && It(Be);
        });
      }
      var Ge = v(Se, 2);
      a(Ge, () => "filters", () => e(pe) > 0);
      var et = v(Ge, 2);
      a(et, () => "stacks", () => !i().on);
      var tt = v(et, 2);
      let st;
      var kt = v(tt, 2);
      {
        var ft = (It) => {
          var Qt = o1();
          let $t;
          var At = f(Qt);
          St(At, 17, () => e(Ke), (Gt) => Gt.dimension + " " + Gt.value, (Gt, kn) => {
            var Hn = r1(), Oa = f(Hn), la = f(Oa);
            C(() => {
              ve(Hn, "title", `${e(kn).title ?? ""}: ${e(kn).label ?? ""}`), ve(Hn, "aria-label", `Remove ${e(kn).title ?? ""}: ${e(kn).label ?? ""}`), L(la, e(kn).label);
            }), $("click", Hn, () => me(e(kn))), y(Gt, Hn);
          });
          var nn = v(At, 2);
          {
            var Gn = (Gt) => {
              var kn = s1();
              $("click", kn, () => z()()), y(Gt, kn);
            };
            G(nn, (Gt) => {
              e(Ke).length > 1 && Gt(Gn);
            });
          }
          C(() => $t = Xe(Qt, 1, "chips svelte-zne36e", null, $t, { waiting: !e(ce) })), y(It, Qt);
        };
        G(kt, (It) => {
          (e(Ke).length || e(ce)) && It(ft);
        });
      }
      var it = v($e, 2), mt = f(it);
      gc(mt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var wt = v(mt, 2);
      Gl(wt, {});
      var Et = v(wt, 2);
      let Yt;
      C(() => {
        st = Xe(tt, 1, "menu svelte-zne36e", null, st, { on: m() }), ve(tt, "aria-checked", m()), Yt = Xe(Et, 1, "menu round svelte-zne36e", null, Yt, { open: e(ge) === "more" }), ve(Et, "aria-expanded", e(ge) === "more");
      }), $("click", tt, () => E()(!m())), $("click", Et, (It) => Te("more", It)), y(be, Le);
    };
    G(ht, (be) => {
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
          var le = d1(), Se = Qe(le);
          St(Se, 23, () => e(ie), (et) => et.value, (et, tt, st) => {
            var kt = i1();
            let ft;
            var it = f(kt), mt = f(it);
            C(() => {
              ft = Xe(kt, 1, "item svelte-zne36e", null, ft, {
                pair: e(st) > 0 && e(st) % 2 === 0,
                on: e(tt).value === o()
              }), ve(kt, "aria-checked", e(tt).value === o()), ve(kt, "data-current", e(tt).value === o()), L(mt, e(tt).label);
            }), $("click", kt, () => {
              p()(e(tt).value), Ae();
            }), y(et, kt);
          });
          var Be = v(Se, 2);
          {
            var Ge = (et) => {
              var tt = u1(), st = v(f(tt), 2);
              St(st, 21, () => mi, (kt) => kt.value, (kt, ft) => {
                var it = c1();
                let mt;
                var wt = f(it);
                C(() => {
                  mt = Xe(it, 1, "segment", null, mt, { on: e(ft).value === l() }), ve(it, "aria-checked", e(ft).value === l()), L(wt, e(ft).label);
                }), $("click", it, () => O()(e(ft).value)), y(kt, it);
              }), y(et, tt);
            };
            G(Be, (et) => {
              l() !== null && et(Ge);
            });
          }
          y(Le, le);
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
          _d(Le, {
            get groups() {
              return x();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, xt = (be) => {
      Ws(be, {
        label: "Filters",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          gd(Le, {
            get dimensions() {
              return e(Ee);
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
            let le = /* @__PURE__ */ q(() => r()?.stacking), Se = /* @__PURE__ */ q(() => !g() && c() !== null && c() === u());
            bd(Le, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(le);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(Se);
              },
              get onstack() {
                return N();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Z = (be) => {
      Ws(be, {
        label: "More",
        get left() {
          return e(at);
        },
        get width() {
          return e(Ze);
        },
        children: (Le, $e) => {
          var le = v1(), Se = f(le);
          {
            var Be = (et) => {
              var tt = f1();
              $("click", tt, () => ue()()), y(et, tt);
            }, Ge = (et) => {
              var tt = h1(), st = Qe(tt), kt = v(st, 2), ft = v(kt, 2), it = v(ft, 2);
              $("click", st, () => location.assign("/add")), $("click", kt, () => location.assign("/people")), $("click", ft, () => J()()), $("click", it, () => location.assign("/out")), y(et, tt);
            };
            G(Se, (et) => {
              ue() ? et(Be) : et(Ge, -1);
            });
          }
          y(Le, le);
        },
        $$slots: { default: !0 }
      });
    };
    G(Ie, (be) => {
      e(ge) === "sort" ? be(dt) : e(ge) === "mix" && x() ? be(vt, 1) : e(ge) === "filters" ? be(xt, 2) : e(ge) === "stacks" ? be(gt, 3) : e(ge) === "more" && be(Z, 4);
    });
  }
  In(Mt, (be) => _(Y, be), () => e(Y));
  var xe = v(Mt, 2);
  {
    var Fe = (be) => {
      var Le = w1(), $e = f(Le);
      {
        var le = (Be) => {
          var Ge = _1(), et = Qe(Ge), tt = f(et), st = f(tt), kt = v(tt, 2), ft = f(kt), it = v(kt, 2);
          {
            var mt = (At) => {
              var nn = g1(), Gn = v(Qe(nn), 2), Gt = f(Gn), kn = v(Gn, 2), Hn = f(kn);
              C(
                (Oa) => {
                  L(Gt, Oa), L(Hn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => bt(k().stacks)]
              ), y(At, nn);
            };
            G(it, (At) => {
              k().stacks && At(mt);
            });
          }
          var wt = v(et, 2);
          {
            var Et = (At) => {
              var nn = p1();
              C(() => nn.disabled = X()), $("click", nn, () => W()()), y(At, nn);
            };
            G(wt, (At) => {
              W() && At(Et);
            });
          }
          var Yt = v(wt, 2);
          {
            var It = (At) => {
              var nn = m1(), Gn = f(nn);
              C(() => {
                nn.disabled = X(), L(Gn, ae() ? "Put back" : "Take out");
              }), $("click", nn, () => j()()), y(At, nn);
            };
            G(Yt, (At) => {
              j() && At(It);
            });
          }
          var Qt = v(Yt, 2), $t = v(Qt, 2);
          C(
            (At) => {
              L(st, At), L(ft, k().photos === 1 ? "photo" : "photos");
            },
            [() => bt(k().photos)]
          ), $("click", Qt, () => B()()), $("click", $t, () => U()()), y(Be, Ge);
        }, Se = (Be) => {
          var Ge = b1(), et = v(Qe(Ge), 2);
          $("click", et, () => E()(!1)), y(Be, Ge);
        };
        G($e, (Be) => {
          k().photos ? Be(le) : Be(Se, -1);
        });
      }
      bn(Le, (Be) => wn?.(Be)), za(1, Le, () => qo, () => ({ duration: 180 })), za(2, Le, () => qo, () => ({ duration: 120 })), y(be, Le);
    };
    G(xe, (be) => {
      m() && !h() && be(Fe);
    });
  }
  C(
    (be) => {
      fe = Xe(Je, 1, "glass lifts tally svelte-zne36e", null, fe, { paired: i().on, loading: g() }), ve(Je, "aria-busy", g()), L(Ue, be), L(ct, e(K) === 1 ? "photo" : "photos"), De = Xe(Oe, 1, "glass lifts bar svelte-zne36e", null, De, { chipped: e(ce) });
    },
    [() => e(K) === null ? "…" : bt(e(K))]
  ), Pr(se, "clientWidth", (be) => _(V, be)), y(n, ot), Nt();
}
jt(["click"]);
function k1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function S1(n, { delay: t = 0, duration: a = 400, easing: r = k1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * g}px;padding-${u[1]}: ${x * h}px;margin-${u[0]}: ${x * m}px;margin-${u[1]}: ${x * k}px;border-${u[0]}-width: ${x * b}px;border-${u[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var M1 = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var r = M1(), s = f(r);
  C(() => ve(s, "d", a[t.name])), y(n, r);
}
var E1 = /* @__PURE__ */ M('<span class="n"> </span>'), T1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), A1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), R1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), P1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function z1(n, t) {
  Lt(t, !0), hn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [tl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((g) => {
      const [h, m] = a[g.edge] ?? [`Up to ${g.edge} pixels`, "To zoom in further"];
      return { ...g, name: h, hint: m };
    })
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${Bn(t.keeping.done)} of ${Bn(t.keeping.total)}`), l = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = P1(), c = f(i);
  St(c, 21, () => e(r), (g) => g.edge, (g, h) => {
    var m = T1();
    let k;
    var b = f(m), p = f(b), x = v(p), S = f(x), P = v(b, 2);
    {
      var O = (N) => {
        var A = E1(), z = f(A);
        C((F) => L(z, F), [() => Bn(e(h).bytes)]), y(N, A);
      };
      G(P, (N) => {
        e(h).bytes && N(O);
      });
    }
    C(() => {
      k = Xe(m, 1, "item svelte-1rx2grp", null, k, { on: e(h).edge === t.keeping.level }), ve(m, "aria-checked", e(h).edge === t.keeping.level), L(p, e(h).name), L(S, e(h).hint);
    }), $("click", m, () => e(h).edge !== t.keeping.level && t.onkeep(e(h).edge)), y(g, m);
  });
  var u = v(c, 2);
  {
    var d = (g) => {
      var h = R1(), m = f(h);
      {
        var k = (x) => {
          var S = A1(), P = f(S);
          let O;
          C(() => O = qt(P, "", O, { width: `${e(s) * 100}%` })), y(x, S);
        };
        G(m, (x) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && x(k);
        });
      }
      var b = v(m, 2), p = f(b);
      C(() => L(p, e(l))), y(g, h);
    };
    G(u, (g) => {
      t.keeping.level && e(l) && g(d);
    });
  }
  y(n, i), Nt();
}
jt(["click"]);
var O1 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function ds(n, t) {
  Lt(t, !0);
  let a = oe(t, "slim", 3, !1), r = /* @__PURE__ */ Q(null);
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
  var o = O1();
  let l;
  var i = f(o);
  po(i, () => t.children), In(o, (c) => _(r, c), () => e(r)), bn(o, (c) => wn?.(c)), C(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), $("keydown", o, function(...c) {
    wi?.apply(this, c);
  }), za(1, o, () => s, () => ({ duration: 240 })), za(2, o, () => s, () => ({ duration: 120 })), y(n, o), Nt();
}
jt(["keydown"]);
var C1 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function L1(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Q(!1);
  const r = /* @__PURE__ */ q(() => Md(t.size) / 100);
  function s(b) {
    const p = ao(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = C1();
  let i, c;
  var u = f(l), d = f(u);
  Ss(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), m = v(g, 2), k = f(m);
  Ss(k, { name: "larger" }), C(
    (b, p) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = qt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), rr(h, e(r) * 100), m.disabled = p;
    },
    [
      () => ao(t.size, -1) === null,
      () => ao(t.size, 1) === null
    ]
  ), $("click", u, () => s(-1)), $("input", h, (b) => t.onzoom(Ed(b.currentTarget.valueAsNumber))), $("keydown", h, o), $("pointerdown", h, () => _(a, !0)), $("pointerup", h, () => _(a, !1)), zt("pointercancel", h, () => _(a, !1)), $("change", h, () => _(a, !1)), $("click", m, () => s(1)), y(n, l), Nt();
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
  let o = /* @__PURE__ */ fo(() => ti(s?.(), !1));
  var l = D1(), i = f(l);
  Ss(i, {
    get name() {
      return t();
    }
  }), C(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), $("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, pc = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = B1();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = j1();
    let u;
    var d = f(c);
    C(() => {
      u = Xe(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), $("click", c, () => s()(e(i).value)), y(l, c);
  }), C(() => ve(o, "aria-label", t())), y(n, o);
};
var N1 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), I1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), D1 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), F1 = /* @__PURE__ */ M("<!> <!> <!>", 1), j1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), B1 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), H1 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), q1 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Y1 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), U1 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), W1 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), K1 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), G1 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), X1 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), V1 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), Z1 = /* @__PURE__ */ M('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), J1 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Q1 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), $1 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), em = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), tm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), nm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), am = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), rm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), sm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), om = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), lm = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), im = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), cm = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function um(n, t) {
  Lt(t, !0);
  const a = (le, Se = Kt, Be = Kt, Ge = Kt, et) => {
    let tt = /* @__PURE__ */ fo(() => ti(et?.(), 0));
    var st = I1();
    let kt;
    var ft = f(st);
    Ss(ft, {
      get name() {
        return Be();
      }
    });
    var it = v(ft, 2);
    {
      var mt = (wt) => {
        var Et = N1(), Yt = f(Et);
        C(() => L(Yt, e(tt))), y(wt, Et);
      };
      G(it, (wt) => {
        e(tt) && wt(mt);
      });
    }
    C(() => {
      kt = Xe(st, 1, "tool svelte-cmxzsd", null, kt, { on: e(V) === Se() }), ve(st, "aria-label", Ge()), ve(st, "aria-expanded", e(V) === Se());
    }), $("click", st, (wt) => Ye(Se(), wt)), y(le, st);
  }, r = (le) => {
    var Se = F1(), Be = Qe(Se);
    a(Be, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = v(Be, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var et = v(Ge, 2);
    fs(et, () => e(Ee) === "dark" ? "sun" : "moon", () => e(Ee) === "dark" ? "White background" : "Black background", () => () => _(Ee, Si(e(Ee) === "dark" ? "light" : "dark"), !0)), y(le, Se);
  };
  let s = oe(t, "facets", 3, null), o = oe(t, "filters", 19, () => ({})), l = oe(t, "sort", 3, "newest"), i = oe(t, "dates", 3, null), c = oe(t, "stacking", 19, () => ({ on: !1, level: null })), u = oe(t, "total", 3, null), d = oe(t, "tiles", 3, null), g = oe(t, "stacked", 3, null), h = oe(t, "loading", 3, !1), m = oe(t, "day", 3, null), k = oe(t, "selecting", 3, !1), b = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = oe(t, "onfilter", 3, () => {
  }), x = oe(t, "onsort", 3, () => {
  }), S = oe(t, "mixes", 3, null), P = oe(t, "mix", 19, () => ({})), O = oe(t, "onmix", 3, () => {
  }), N = oe(t, "ondates", 3, () => {
  }), A = oe(t, "onstack", 3, () => {
  }), z = oe(t, "onzoom", 3, () => {
  }), F = oe(t, "onclear", 3, () => {
  }), I = oe(t, "onday", 3, () => {
  }), E = oe(t, "onleaveday", 3, () => {
  }), B = oe(t, "onselecting", 3, () => {
  }), U = oe(t, "oncopy", 3, () => {
  }), W = oe(t, "onstackthese", 3, null), j = oe(t, "ontakeout", 3, null), ae = oe(t, "seeingOut", 3, !1), X = oe(t, "fixing", 3, !1), J = oe(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ue = oe(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ge = oe(t, "onkeep", 3, () => {
  }), Y = oe(t, "onlookkeep", 3, () => {
  }), V = /* @__PURE__ */ Q(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), te = /* @__PURE__ */ Q(0), K = null, ke = /* @__PURE__ */ Q(null), Ee = /* @__PURE__ */ Q(Bt(ki())), ie = /* @__PURE__ */ Q(
    !1
    // the corner's icon has opened into its words
  );
  const de = /* @__PURE__ */ q(() => d() ?? u()), pe = /* @__PURE__ */ q(() => c().on ? g() ?? 0 : 0), Ke = /* @__PURE__ */ q(() => hd(s(), o())), me = /* @__PURE__ */ q(() => vd(e(Ke), o())), Re = /* @__PURE__ */ q(() => k() && !m()), ce = (le, Se) => `${bt(le)} ${le === 1 ? Se : Se + "s"}`, ye = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ze = /* @__PURE__ */ q(() => s()?.sorts ?? []), at = /* @__PURE__ */ q(() => e(Ze).flatMap((le, Se) => Se % 2 ? [] : [
    {
      name: ye[le.value] ?? le.label,
      ways: e(Ze).slice(Se, Se + 2)
    }
  ])), Te = /* @__PURE__ */ q(() => e(at).find(({ ways: le }) => le.some((Se) => Se.value === l()))), Ae = /* @__PURE__ */ q(() => e(Ze).find((le) => le.value === l())?.label ?? "");
  function Ve(le) {
    p()(le.dimension, o()[le.dimension].filter((Se) => Se !== le.value));
  }
  function Ye(le, Se) {
    K = Se.currentTarget;
    const { left: Be, width: Ge } = K.getBoundingClientRect();
    _(te, Be + Ge / 2), _(V, e(V) === le ? "" : le, !0);
  }
  Pt(() => e(V) ? io(() => _(V, "")) : void 0), Pt(() => e(Re) && !e(V) ? io(() => B()(!1)) : void 0);
  function ut(le) {
    le.key !== "Escape" || !e(V) || (_(V, ""), K?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(ie) && J()(), _(ie, !e(ie));
  }
  Pt(() => {
    if (!e(ie)) return;
    const le = setTimeout(() => _(ie, !1), 5e3);
    return () => clearTimeout(le);
  });
  function Mt(le) {
    le.target.closest(".out") || _(ie, !1), !(!e(V) || le.target.closest(".popover, .pill, .corner")) && (le.preventDefault(), le.stopPropagation(), _(V, ""));
  }
  Pt(() => {
    m()?.day, e(Re), _(V, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(V) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  hn(() => {
    const le = document.documentElement.style, Se = new ResizeObserver(() => le.setProperty("--header-h", `calc(${e(ke).offsetHeight}px - var(--header-top))`));
    Se.observe(e(ke));
    for (const [Be, Ge] of Object.entries(Ne)) le.setProperty(Be, Ge);
    return () => {
      Se.disconnect();
      for (const Be in Ne) le.removeProperty(Be);
    };
  });
  var Je = cm();
  zt("keydown", ln, ut), zt("click", ln, Mt, !0);
  var fe = Qe(Je), we = f(fe);
  let Pe;
  var Ue = f(we), lt = v(we, 2), ct = f(lt), yt = v(lt, 2);
  {
    var re = (le) => {
      var Se = H1();
      let Be;
      var Ge = f(Se);
      Ss(Ge, { name: "keep" }), C(() => {
        Be = Xe(Se, 1, "corner svelte-cmxzsd", null, Be, { away: e(ie) }), ve(Se, "aria-expanded", e(V) === "keep");
      }), $("click", Se, (et) => Ye("keep", et)), y(le, Se);
    };
    G(yt, (le) => {
      ue() && !m() && le(re);
    });
  }
  var se = v(yt, 2);
  {
    var Oe = (le) => {
      var Se = q1();
      let Be;
      var Ge = f(Se);
      Ss(Ge, { name: "out" }), C(() => {
        Be = Xe(Se, 1, "out svelte-cmxzsd", null, Be, { open: e(ie) }), ve(Se, "aria-expanded", e(ie));
      }), $("click", Se, ot), y(le, Se);
    };
    G(se, (le) => {
      J() && !m() && le(Oe);
    });
  }
  var De = v(se, 2);
  {
    var ht = (le) => {
      var Se = U1();
      St(Se, 21, () => e(me), (Be) => Be.dimension + " " + Be.value, (Be, Ge) => {
        var et = Y1(), tt = f(et), st = f(tt);
        C(() => {
          ve(et, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), L(st, e(Ge).label);
        }), $("click", et, () => Ve(e(Ge))), y(Be, et);
      }), y(le, Se);
    };
    G(De, (le) => {
      e(me).length && !m() && le(ht);
    });
  }
  In(fe, (le) => _(ke, le), () => e(ke));
  var pt = v(fe, 2);
  let je;
  var Ie = f(pt);
  {
    var dt = (le) => {
      var Se = J1(), Be = Qe(Se);
      fs(Be, () => "close", () => "Stop selecting", () => () => B()(!1));
      var Ge = v(Be, 2), et = f(Ge);
      {
        var tt = (it) => {
          var mt = K1(), wt = Qe(mt), Et = f(wt), Yt = v(wt, 2);
          {
            var It = (Qt) => {
              var $t = W1(), At = f($t);
              C((nn) => L(At, nn), [() => ce(b().stacks, "stack")]), y(Qt, $t);
            };
            G(Yt, (Qt) => {
              b().stacks && Qt(It);
            });
          }
          C((Qt) => L(Et, Qt), [() => ce(b().photos, "photo")]), y(it, mt);
        }, st = (it) => {
          var mt = G1();
          y(it, mt);
        };
        G(et, (it) => {
          b().photos ? it(tt) : it(st, -1);
        });
      }
      var kt = v(Ge, 2);
      {
        var ft = (it) => {
          var mt = Z1(), wt = Qe(mt), Et = v(wt, 2);
          {
            var Yt = ($t) => {
              var At = X1();
              C(() => At.disabled = X()), $("click", At, () => W()()), y($t, At);
            };
            G(Et, ($t) => {
              W() && $t(Yt);
            });
          }
          var It = v(Et, 2);
          {
            var Qt = ($t) => {
              var At = V1(), nn = f(At);
              C(() => {
                At.disabled = X(), L(nn, ae() ? "Put back" : "Take out");
              }), $("click", At, () => j()()), y($t, At);
            };
            G(It, ($t) => {
              j() && $t(Qt);
            });
          }
          $("click", wt, () => U()()), y(it, mt);
        };
        G(kt, (it) => {
          b().photos && it(ft);
        });
      }
      y(le, Se);
    }, vt = (le) => {
      var Se = Q1(), Be = Qe(Se);
      fs(Be, () => "close", () => "Back to all photos", () => () => E()());
      var Ge = v(Be, 2);
      fs(Ge, () => "back", () => "Previous day", () => () => I()(m().previous), () => !m().previous);
      var et = v(Ge, 2);
      fs(et, () => "next", () => "Next day", () => () => I()(m().next), () => !m().next);
      var tt = v(et, 2);
      r(tt), y(le, Se);
    }, xt = (le) => {
      var Se = $1(), Be = Qe(Se);
      a(Be, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Ge = v(Be, 2);
      a(Ge, () => "sort", () => "sort", () => "Sort");
      var et = v(Ge, 2);
      {
        var tt = (ft) => {
          a(ft, () => "mix", () => "mix", () => "Style");
        };
        G(et, (ft) => {
          S() && ft(tt);
        });
      }
      var st = v(et, 2);
      r(st);
      var kt = v(st, 2);
      fs(kt, () => "select", () => "Select", () => () => B()(!0)), y(le, Se);
    };
    G(Ie, (le) => {
      e(Re) ? le(dt) : m() ? le(vt, 1) : le(xt, -1);
    });
  }
  bn(pt, (le) => wn?.(le));
  var gt = v(pt, 2);
  {
    var Z = (le) => {
      ds(le, {
        label: "Filters",
        get from() {
          return e(te);
        },
        children: (Se, Be) => {
          var Ge = tm(), et = Qe(Ge), tt = v(f(et), 2);
          {
            var st = (it) => {
              var mt = em(), wt = Qe(mt), Et = f(wt), Yt = v(wt, 2);
              C((It) => L(Et, It), [
                () => e(de) === null ? "" : ce(e(de), "photo")
              ]), $("click", Yt, () => F()()), y(it, mt);
            };
            G(tt, (it) => {
              e(me).length && it(st);
            });
          }
          var kt = v(et, 2), ft = f(kt);
          gd(ft, {
            get dimensions() {
              return e(Ke);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), y(Se, Ge);
        },
        $$slots: { default: !0 }
      });
    }, xe = (le) => {
      ds(le, {
        label: "Sort",
        get from() {
          return e(te);
        },
        children: (Se, Be) => {
          var Ge = sm(), et = v(Qe(Ge), 2), tt = f(et);
          St(tt, 21, () => e(at), (mt) => mt.name, (mt, wt) => {
            var Et = nm();
            let Yt;
            var It = f(Et), Qt = f(It);
            C(() => {
              Yt = Xe(Et, 1, "item svelte-cmxzsd", null, Yt, { on: e(wt) === e(Te) }), ve(Et, "aria-checked", e(wt) === e(Te)), L(Qt, e(wt).name);
            }), $("click", Et, () => e(wt) !== e(Te) && x()(e(wt).ways[0].value)), y(mt, Et);
          });
          var st = v(tt, 2);
          {
            var kt = (mt) => {
              var wt = am(), Et = f(wt);
              pc(Et, () => "Order", () => e(Te).ways, l, x), y(mt, wt);
            };
            G(st, (mt) => {
              e(Te) && mt(kt);
            });
          }
          var ft = v(st, 2);
          {
            var it = (mt) => {
              var wt = rm(), Et = v(f(wt), 2);
              pc(Et, () => "Dates", () => mi, i, N), za(3, wt, () => S1, () => ({ duration: 200 })), y(mt, wt);
            };
            G(ft, (mt) => {
              i() !== null && mt(it);
            });
          }
          y(Se, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (le) => {
      ds(le, {
        label: "Style",
        get from() {
          return e(te);
        },
        children: (Se, Be) => {
          var Ge = om(), et = f(Ge);
          _d(et, {
            get groups() {
              return S();
            },
            get mix() {
              return P();
            },
            get onmix() {
              return O();
            }
          }), y(Se, Ge);
        },
        $$slots: { default: !0 }
      });
    }, be = (le) => {
      ds(le, {
        label: "Stacks",
        get from() {
          return e(te);
        },
        children: (Se, Be) => {
          var Ge = lm(), et = f(Ge);
          {
            let tt = /* @__PURE__ */ q(() => s()?.stacking), st = /* @__PURE__ */ q(() => !h() && u() !== null && u() === d());
            bd(et, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(tt);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(st);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(Se, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Le = (le) => {
      ds(le, {
        label: "Keep on this phone",
        get from() {
          return e(te);
        },
        children: (Se, Be) => {
          var Ge = im(), et = v(Qe(Ge), 2);
          z1(et, {
            get keeping() {
              return ue();
            },
            get onkeep() {
              return ge();
            },
            get onlook() {
              return Y();
            }
          }), y(Se, Ge);
        },
        $$slots: { default: !0 }
      });
    }, $e = (le) => {
      ds(le, {
        label: "Zoom",
        get from() {
          return e(te);
        },
        slim: !0,
        children: (Se, Be) => {
          L1(Se, {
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
    G(gt, (le) => {
      e(V) === "filters" ? le(Z) : e(V) === "sort" ? le(xe, 1) : e(V) === "mix" && S() ? le(Fe, 2) : e(V) === "stacks" ? le(be, 3) : e(V) === "keep" && ue() ? le(Le, 4) : e(V) === "zoom" && le($e, 5);
    });
  }
  C(
    (le, Se) => {
      ve(we, "aria-busy", h()), Pe = Xe(we, 1, "svelte-cmxzsd", null, Pe, { loading: h() }), L(Ue, le), L(ct, Se), je = Xe(pt, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Re) });
    },
    [
      () => m() ? lr(m().day, "short") : e(de) === null ? "Photos" : ce(e(de), "photo"),
      () => [
        m() ? e(de) !== null && ce(e(de), "photo") : e(Ae),
        e(pe) > 0 && ce(e(pe), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, Je), Nt();
}
jt(["click"]);
function dm(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const zi = "index.json", fm = /^pictures-(\d+|full)$/, Oi = () => navigator.storage.getDirectory();
async function hm() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Oi()).keys()
  ) {
    const a = fm.exec(t)?.[1];
    a && n.push(zh(a));
  }
  return n;
}
async function vm(n, { create: t = !1 } = {}) {
  const a = await (await Oi()).getDirectoryHandle(`pictures-${hi(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(zi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const gm = async (n) => (await Oi()).removeEntry(`pictures-${hi(n)}`, { recursive: !0 });
async function Td(n, t, a) {
  const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const pm = Td, mc = (n, t) => Td(n, zi, JSON.stringify(t));
async function mm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== zi && t.add(a);
  return t;
}
async function _m(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Ad = "photos.keep", bl = "photos.keep.views", bm = 4, wm = 3e4, ym = 5 * 6e4, xm = 3e3, km = 3e7, Ks = () => Math.max(0, Number(localStorage.getItem(Ad)) || 0), Sm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Gs extends Error {
}
function Mm({ onState: n, onSaid: t, views: a }) {
  const r = { level: Ks(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (E) => {
    Object.assign(r, E), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), g = () => navigator.serviceWorker.controller, h = () => g()?.postMessage({ kept: !0 });
  function m() {
    return new Promise((E) => {
      const { port1: B, port2: U } = new MessageChannel();
      B.onmessage = ({ data: W }) => E(W), g().postMessage({ ask: "check" }, [U]);
    });
  }
  async function k() {
    if (!g()) return;
    l = Date.now();
    const E = await m();
    if (t(E), !E.signedOut) {
      if (!E.offline) return p(E.mark);
      l = 0, Ks() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function b(E) {
    const B = await fetch("/api/pictures", { signal: E });
    if (!B.ok) throw new Error(`/api/pictures ${B.status}`);
    const U = Nh(await B.json());
    return u({ offers: Ih(U) }), U;
  }
  function p(E = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: B } = s;
    c = !1;
    const U = () => navigator.locks.request("keep", { signal: B }, () => x(B, E));
    return o = o.then(U).catch((W) => {
      if (B.aborted) return;
      const j = W?.name === "QuotaExceededError";
      u({ state: j ? "full" : W instanceof Gs ? "wifi" : "offline" }), !j && !(W instanceof Gs) && (i = setTimeout(() => p(E), wm));
    }), o;
  }
  async function x(E, B) {
    if (E.aborted) return;
    const U = Ks();
    u({ level: U });
    for (const K of await hm()) K > U && await gm(K);
    if (h(), !U) return u({ state: "", done: 0, total: 0 });
    const W = await b(E), j = [];
    let ae = 0, X = 0;
    for (const { edge: K, bytes: ke, photos: Ee } of W) {
      if (K > U || !Ee.length) continue;
      const { folder: ie, packs: de } = await vm(K, { create: !0 }), pe = await mm(ie), { good: Ke, missing: me } = Lh(Ee, de.filter(({ name: ye }) => pe.has(ye)));
      Ke.length < de.length && await mc(ie, Ke);
      for (const { name: ye } of Ke) pe.delete(ye);
      await _m(ie, pe);
      const Re = { folder: ie, packs: Ke }, ce = ke / Ee.length;
      X += ke, ae += ce * (Ee.length - me.length);
      for (const ye of Ch(me, Oh(K))) j.push({ size: Re, edge: K, list: ye, each: ce });
    }
    if (h(), E.aborted) return;
    const J = X - ae, ue = new Set(j.map(({ size: K }) => K));
    let ge = performance.now();
    if (u({ done: ae, total: X, state: j.length ? "working" : "kept" }), d()) {
      if (j.length) throw new Gs();
      c = A(B);
      return;
    }
    const { quota: Y = 1 / 0, usage: V = 0 } = await navigator.storage?.estimate?.() ?? {};
    if (J > Y - V) return u({ state: "full" });
    const te = J > km ? await F() : null;
    try {
      await z(E, B);
      const K = new AbortController(), ke = AbortSignal.any([E, K.signal]), Ee = async () => {
        for (let pe; !ke.aborted && (pe = j.shift()); ) {
          if (d()) throw new Gs();
          if (Ks() !== U) return void p();
          await O(pe, ke), ae += pe.each * pe.list.length, ke.aborted || u({ done: ae }), !(performance.now() - ge < xm) && (ge = performance.now(), await S(pe.size));
        }
      };
      let ie = null;
      const de = (pe) => {
        ie ??= pe, K.abort();
      };
      await Promise.all(Array.from({ length: bm }, () => Ee().catch(de)));
      for (const pe of ue) await S(pe).catch(() => {
      });
      if (ie) throw ie;
    } finally {
      te?.release().catch(() => {
      });
    }
    E.aborted || u({ state: "kept", done: X });
  }
  async function S({ folder: E, packs: B }) {
    await mc(E, B), h();
  }
  let P = 0;
  async function O({ edge: E, size: B, list: U }, W) {
    const j = await fetch(`/many/${hi(E)}/${U.join(",")}`, { signal: W });
    if (!j.ok) throw new Error(`/many ${j.status}`);
    const ae = new Uint8Array(await j.arrayBuffer()), X = dm(ae);
    if (X.length !== U.length) throw new Error("/many was cut short");
    const J = X.flatMap((ge, Y) => ge ? [{ s: U[Y], bytes: ae.subarray(...ge) }] : []);
    if (!J.length || W.aborted) return;
    const ue = `${Date.now().toString(36)}-${P++}`;
    await pm(B.folder, ue, new Blob(J.map(({ bytes: ge }) => ge))), B.packs.push({ name: ue, ids: J.map(({ s: ge }) => ge), sizes: J.map(({ bytes: ge }) => ge.length) });
  }
  const N = (E) => `${E} ${JSON.stringify(a().map((B) => B(null)))}`, A = (E) => !!E && localStorage.getItem(bl) !== N(E);
  async function z(E, B) {
    if (!A(B)) return;
    const U = N(B);
    for (const W of a())
      for (let j = null; ; ) {
        if (d()) throw new Gs();
        const ae = await fetch(W(j), { signal: E, priority: "low", headers: { [Rh]: "1" } });
        if (!ae.ok) throw new Error(`the lists ${ae.status}`);
        if (j = (await ae.json()).next, !j) break;
      }
    localStorage.setItem(bl, U);
  }
  async function F() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > ym) && k();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(E) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: B }) => B.news ? k() : t(B)), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), E && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, g() || await new Promise((B) => navigator.serviceWorker.addEventListener("controllerchange", B, { once: !0 })), await k();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(E) {
      return localStorage.setItem(Ad, String(E)), localStorage.removeItem(bl), E && navigator.storage?.persist?.(), u({ level: E, state: E ? "working" : "" }), g() && E ? k() : p();
    },
    /** After a sign-out that did not go through. */
    resume: k,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), Ks() > 0 && !!g();
    }
  };
}
const Em = [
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
], _c = "That photo is no longer in the library.", bc = "The file for that photo is not where it should be.", Tm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": _c,
  "/api/reveal 404": _c,
  "/api/reveal 403": bc,
  "/api/reveal 409": bc
};
function Am(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Em.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Tm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Rm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Pm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Rm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = zm(n), h = n.clientWidth / a.width / g, m = n.clientHeight / a.height / g, k = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, x = a.top + a.height * d, S = (k - p) * h, P = (b - x) * m, O = t.width / a.width, N = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + P * P)) : o,
    easing: l,
    css: (A, z) => {
      var F = z * S, I = z * P, E = A + z * O, B = A + z * N;
      return `transform: ${c} translate(${F}px, ${I}px) scale(${E}, ${B});`;
    }
  };
}
function zm(n) {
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
const Om = 0.92;
async function Cm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Om : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Lm = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, Nm = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Im = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Dm = /* @__PURE__ */ Dn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Fm = /* @__PURE__ */ Dn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), jm = /* @__PURE__ */ Dn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Bm = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), Hm = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), qm = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Ym(n, t) {
  Lt(t, !0);
  let a = oe(t, "state", 3, null), r = oe(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = oe(t, "pixels", 3, 0), o = oe(t, "shown", 3, !1), l = oe(t, "corner", 19, () => ({ x: 0, y: 0 })), i = oe(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = qm();
  let h;
  var m = f(g);
  let k;
  var b = f(m);
  {
    var p = (x) => {
      var S = Hm(), P = Qe(S);
      let O;
      var N = v(f(P));
      {
        var A = (ae) => {
          var X = Dm();
          ve(X, "stroke-dasharray", c);
          let J;
          C(() => J = qt(X, "", J, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(ae, X);
        };
        G(N, (ae) => {
          a() !== "failed" && ae(A);
        });
      }
      var z = v(N);
      {
        var F = (ae) => {
          var X = Fm();
          y(ae, X);
        };
        G(z, (ae) => {
          e(u) && ae(F);
        });
      }
      var I = v(z);
      {
        var E = (ae) => {
          var X = jm();
          y(ae, X);
        };
        G(I, (ae) => {
          a() === "failed" && ae(E);
        });
      }
      var B = v(P, 2), U = f(B), W = v(B, 2);
      {
        var j = (ae) => {
          var X = Bm(), J = f(X);
          C((ue) => L(J, ue), [() => Nm(s())]), y(ae, X);
        };
        G(W, (ae) => {
          a() === "full" && ae(j);
        });
      }
      C(() => {
        O = Xe(P, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(U, e(d));
      }), y(x, S);
    };
    G(b, (x) => {
      o() && x(p);
    });
  }
  bn(m, (x) => wn?.(x)), C(() => {
    h = qt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Xe(m, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), y(n, g), Nt();
}
function Um(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Wm(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Km(n) {
  return { action: "remove", photos: [n.s] };
}
function Gm(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Xm(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Vm = 25;
function wc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = sl(o) * a;
    s + xn + l > t && (r.push([]), s = -xn), r.at(-1).push(l), s += xn + l;
  }
  return r;
}
function yc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(sl)));
  const o = (d) => {
    const g = wc(n, t, d).length;
    return g * d + xn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Vm && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = wc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + xn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - xn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((m) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + g * (r + xn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + xn, k;
    });
  });
}
function xc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Zm(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Yr = { scale: 1, x: 0, y: 0 }, Jm = 8, Qm = 2, $m = 2e-3, e0 = 0.01, t0 = 33, n0 = (n, t, a) => Math.max(Jm, Qm * t / (Math.max(n.w, n.h, 1) * a)), a0 = 2.5, r0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? t0 : 1) * (a && Math.abs(n) < 50 ? e0 : $m));
function kc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function eo(n, t, a, r, s) {
  return n.scale <= 1 ? Yr : {
    scale: n.scale,
    x: kc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: kc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function s0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return eo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const o0 = 8, l0 = 300, i0 = 40, c0 = 60;
function u0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, p] = [...s.values()];
    return p ? { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, gap: Math.max(1, Math.hypot(b.x - p.x, b.y - p.y)) } : b && { ...b, gap: 0 };
  }
  function g({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    s.set(b, { x: p, y: x }), i = s.size > 1, l = { x: p, y: x }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: p, y: x }), !i) {
      if (Math.hypot(p - l.x, x - l.y) < o0) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const P = d(), [O, N] = [P.x - o.x, P.y - o.y];
    if (s.size > 1) n(P.gap / o.gap, o, O, N);
    else {
      const A = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + O / A * 0.7, y: c.y * 0.3 + N / A * 0.7, at: S }, t(O, N);
    }
    o = P;
  }
  function m({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < c0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const P = u !== null && S - u.at < l0 && Math.hypot(p - u.x, x - u.y) < i0;
    u = P ? null : { x: p, y: x, at: S }, r({ x: p, y: x }, P);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: m, cancel: k, moved: () => i };
}
const wl = (n) => {
  var t = d0();
  y(n, t);
};
var d0 = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), f0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), h0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), v0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), g0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), p0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), m0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), _0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), b0 = /* @__PURE__ */ M("<div><!> <!></div>"), w0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), y0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), x0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), k0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), S0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), M0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), E0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function T0(n, t) {
  Lt(t, !0);
  const a = (ee, ze = Kt, qe = Kt, Tt = Kt) => {
    var Ot = h0(), Ht = Qe(Ot), an = v(Ht, 2);
    let jn;
    var Za = v(an, 2);
    {
      var br = (Qn) => {
        var rn = f0();
        C(() => ve(rn, "src", e(Ze))), zt("load", rn, (dn) => {
          const Sn = (
            /** @type {HTMLImageElement} */
            dn.currentTarget
          );
          Sn.classList.add("loaded"), _(me, Math.max(Sn.naturalWidth, Sn.naturalHeight), !0), _(ye, Lm(Sn.naturalWidth, Sn.naturalHeight, $u));
        }), zt("error", rn, Fe), y(Qn, rn);
      };
      G(Za, (Qn) => {
        ze().id === e(ce) && e(Ze) && e(at) === e(ce) && Qn(br);
      });
    }
    C(
      (Qn, rn, dn) => {
        ve(Ht, "src", Qn), ve(Ht, "decoding", mn && !Tt() ? "async" : "sync"), ve(an, "src", rn), ve(an, "decoding", e(Y) >= 0 ? "sync" : "async"), jn = Xe(an, 1, "svelte-5g1i2z", null, jn, dn);
      },
      [
        () => _s(ze().s),
        () => jo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ae).has(ze().id) })
      ]
    ), zt("load", an, () => _(ae, new Set(e(ae)).add(ze().id), !0)), y(ee, Ot);
  };
  let r = oe(t, "frames", 19, () => []), s = oe(t, "cover", 3, null), o = oe(t, "origin", 3, null), l = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(t, "caption", 3, async () => null), c = oe(t, "onsameday", 3, null), u = oe(t, "name", 3, null), d = oe(t, "onfix", 3, () => {
  }), g = oe(t, "fixing", 3, !1), h = oe(t, "still", 3, !1), m = oe(t, "back", 3, !1), k = oe(t, "forward", 3, !1), b = oe(t, "onstep", 3, () => {
  }), p = oe(t, "onreveal", 3, null), x = oe(t, "ontakeout", 3, null), S = oe(t, "seeingOut", 3, !1), P = oe(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ Q(Bt(document.documentElement.clientWidth)), N = /* @__PURE__ */ Q(Bt(document.documentElement.clientHeight));
  const A = 84, z = 44, F = /* @__PURE__ */ q(() => e(O) < 640), I = /* @__PURE__ */ q(() => e(F) ? 64 : 28), E = /* @__PURE__ */ q(() => e(F) ? 12 : 72), B = /* @__PURE__ */ q(() => r().length > 1), U = /* @__PURE__ */ q(() => e(B) ? `${r().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ q(() => r().findIndex((ee) => ee.id === s()));
  let j = /* @__PURE__ */ Q(null), ae = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Set()));
  const X = /* @__PURE__ */ q(() => Math.max(0, e(O) - e(E) * 2)), J = /* @__PURE__ */ q(() => Math.max(0, e(N) - e(I) - A)), ue = /* @__PURE__ */ q(() => yc(r(), e(X), e(J)));
  let ge = /* @__PURE__ */ Q(null);
  const Y = /* @__PURE__ */ q(() => Zm(r(), e(ge))), V = /* @__PURE__ */ q(() => e(ue).map((ee, ze) => ze === e(Y) ? yc([r()[ze]], e(X), e(J))[0] : ee)), te = /* @__PURE__ */ q(() => e(Y) >= 0 ? `${e(Y) + 1} of ${r().length}` : `${r().length} photos`), K = /* @__PURE__ */ q(() => r()[e(Y) >= 0 ? e(Y) : Math.max(0, e(W))]), ke = 200, Ee = 500, ie = /* @__PURE__ */ q(() => e(B) ? e(Y) : 0);
  let de = /* @__PURE__ */ Q(Yr), pe = /* @__PURE__ */ Q(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ke = /* @__PURE__ */ Q(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), me = /* @__PURE__ */ Q(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Re = /* @__PURE__ */ Q(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ Q(null), ye = /* @__PURE__ */ Q(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ze = /* @__PURE__ */ Q(null), at = /* @__PURE__ */ Q(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Te = /* @__PURE__ */ q(() => ({ w: e(O), h: e(N) })), Ae = (ee) => ({
    ...e(V)[ee],
    x: e(V)[ee].x + e(E),
    y: e(V)[ee].y + e(I)
  });
  function Ve(ee) {
    e(ie) < 0 || e(Gt) || (ee.preventDefault(), !e(Re) && (it(), nn(), Ye(r0(ee), { x: ee.clientX, y: ee.clientY })));
  }
  function Ye(ee, ze) {
    const qe = Ae(e(ie)), Tt = n0(qe, e(Ie) === e(ce) ? e(me) : 0, devicePixelRatio);
    _(de, s0(e(de), ee, ze, qe, e(Te), Tt)), e(Ie) === e(ce) && e(ye).state === "failed" && performance.now() - xe > gt && li(Z);
  }
  const ut = 300, ot = 300;
  let Mt = 1, Ne = null, Je = !1, fe = 0, we = 0, Pe = 0, Ue = !1, lt = !1, ct = /* @__PURE__ */ Q(
    !1
    // a double tap's change of size is seen to happen
  );
  const yt = u0({
    onpinch(ee, ze, qe, Tt) {
      if (e(Gt) || e(pe) > 1.01) return;
      if (e(ie) >= 0) {
        const an = Ae(e(ie)), jn = Ne && {
          x: an.x + an.w / 2 + e(de).x + Ne.x * an.w * e(de).scale,
          y: an.y + an.h / 2 + e(de).y + Ne.y * an.h * e(de).scale
        };
        Ye(ee, jn ?? ze), _(de, eo(e(de), qe, Tt, an, e(Te)));
        return;
      }
      if (Mt *= ee, Mt < 1.06) return;
      const Ot = dt(ze), Ht = Ae(Ot);
      Ne = {
        x: (ze.x - Ht.x) / Ht.w - 0.5,
        y: (ze.y - Ht.y) / Ht.h - 0.5
      }, Et(Ot, !1);
    },
    onpan(ee, ze) {
      e(ie) >= 0 && e(pe) <= 1.01 && _(de, eo(e(de), ee, ze, Ae(e(ie)), e(Te)));
    },
    onthrow(ee, ze) {
      if (e(ie) < 0 || e(de).scale <= 1 || et()) return;
      let qe = performance.now();
      const Tt = (Ot) => {
        const Ht = Math.min(Math.max(Ot - qe, 0), 32);
        if (qe = Ot, Pe = 0, e(ie) < 0 || e(Gt)) return;
        const an = e(de);
        if (_(de, eo(e(de), ee * Ht, ze * Ht, Ae(e(ie)), e(Te))), Ht && e(
          de
          // at its edge
        ).x === an.x && e(de).y === an.y) return;
        const jn = Math.exp(-Ht / ot);
        [ee, ze] = [ee * jn, ze * jn], Math.hypot(ee, ze) > 0.03 && (Pe = requestAnimationFrame(Tt));
      };
      Pe = requestAnimationFrame(Tt);
    },
    ontap(ee, ze) {
      if (Je) return Xn();
      !ze || e(ie) < 0 || e(Gt) || e(pe) > 1.01 || (fe = performance.now() + ut, it(), _(ct, !et()), e(de).scale > 1 ? _(de, Yr) : Ye(a0, ee));
    }
  });
  function re() {
    cancelAnimationFrame(Pe), Pe = 0, clearTimeout(we);
  }
  function se(ee) {
    ee.target.closest(".lane, .actions, .tools") || (Ue = Pe !== 0, re(), _(ct, !1), Mt = 1, Ne = null, Je = !ee.target.closest(".frame"), yt.down(ee));
  }
  function Oe(ee) {
    if (ee.pointerType !== "touch") return je();
    yt.up(ee), (yt.moved() || Ue) && (fe = performance.now() + ut);
  }
  function De(ee, ze) {
    performance.now() < fe || (ee !== e(Y) ? Et(ee, ze.detail === 0) : lt && ze.detail !== 0 ? (clearTimeout(we), we = setTimeout(() => e(Y) >= 0 && !e(Gt) && Yt(), ut)) : Yt());
  }
  function ht(ee) {
    e(de).scale <= 1 || _(Re, { x: ee.clientX, y: ee.clientY, gone: !1 }, !0);
  }
  function pt(ee) {
    if (!e(Re)) return;
    const [ze, qe] = [ee.clientX - e(Re).x, ee.clientY - e(Re).y];
    !e(Re).gone && Math.hypot(ze, qe) < 4 || (_(de, eo(e(de), ze, qe, Ae(e(ie)), e(Te))), _(Re, { x: ee.clientX, y: ee.clientY, gone: !0 }, !0));
  }
  function je() {
    if (e(Re)?.gone) {
      const ee = (ze) => ze.stopPropagation();
      window.addEventListener("click", ee, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ee, { capture: !0 }));
    }
    _(Re, null);
  }
  const Ie = /* @__PURE__ */ q(() => r()[e(ie)]?.id);
  Pt(() => {
    e(Ie), _(de, Yr), _(Re, null), _(ct, !1), re(), fn(() => e(ye).state) === "loading" && _(ce, null);
  });
  function dt({ x: ee, y: ze }) {
    const qe = (Tt) => {
      const Ot = Ae(Tt);
      return Math.hypot(Ot.x + Ot.w / 2 - ee, Ot.y + Ot.h / 2 - ze);
    };
    return r().reduce((Tt, Ot, Ht) => qe(Ht) < qe(Tt) ? Ht : Tt, 0);
  }
  const vt = () => !mn || Im(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), xt = /* @__PURE__ */ q(() => {
    const ee = e(de).scale * e(pe);
    if (e(Gt) || ee <= 1.01 && (e(ie) < 0 || !vt())) return null;
    const { x: ze, y: qe } = e(Ke), Tt = window.visualViewport, Ot = e(ie) < 0 ? dt({ x: ze + Tt.width / 2, y: qe + Tt.height / 2 }) : e(ie);
    return e(V)[Ot] && Fh(Math.max(e(V)[Ot].w, e(V)[Ot].h) * devicePixelRatio * ee) ? r()[Ot].id : null;
  });
  Pt(() => {
    const ee = e(xt) ?? (e(ie) >= 0 && !e(Gt) && vt() ? e(Ie) : null);
    if (!ee) return;
    const ze = setTimeout(() => _(ce, ee, !0), e(xt) ? ke : Ee);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(xt) && _(at, e(xt), !0);
  });
  const gt = 1e3;
  let Z = /* @__PURE__ */ Q(0), xe = 0;
  function Fe() {
    xe = performance.now(), _(ye, { state: "failed" });
  }
  Pt(() => {
    e(Z);
    const ee = e(ce), ze = fn(() => r().find((Ot) => Ot.id === ee)?.s);
    if (_(me, 0), _(ye, { state: null }), !ze) return;
    const qe = new AbortController();
    let Tt = null;
    return _(ye, { state: "loading", share: null }), Cm(jh(ze), (Ot) => !qe.signal.aborted && _(ye, { state: "loading", share: Ot }), qe.signal).then((Ot) => {
      qe.signal.aborted || (Ot ? _(Ze, Tt = URL.createObjectURL(Ot), !0) : _(ye, { state: "most" }));
    }).catch(() => qe.signal.aborted || Fe()), () => {
      qe.abort(), _(Ze, null), Tt && URL.revokeObjectURL(Tt);
    };
  }), hn(() => {
    const ee = window.visualViewport, ze = () => {
      e(pe) !== ee.scale && nn(), _(pe, ee.scale, !0), _(Ke, { x: ee.offsetLeft, y: ee.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ee.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ee.removeEventListener(qe, ze);
    };
  });
  function be(ee, ze, qe) {
    const Tt = ee.id === s() || qe === e(Y) ? o() : l().get(ee.id);
    return Tt ? xc(
      {
        x: Tt.left - e(E),
        y: Tt.top - e($e) - e(I),
        w: Tt.width,
        h: Tt.height
      },
      ze
    ) : null;
  }
  let Le = window.scrollY, $e = /* @__PURE__ */ Q(0);
  Pt(() => {
    o(), Le = window.scrollY;
  });
  let le = /* @__PURE__ */ Q(null);
  const Se = /* @__PURE__ */ q(() => e(K)?.id);
  Pt(() => {
    const ee = e(Se);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Tt = await i()(ee);
        ze && _(le, Tt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Be = 220, Ge = 110, et = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tt = /* @__PURE__ */ Q(null), st = null, kt = 0;
  const ft = (ee) => e(j)?.querySelectorAll(".frame")[ee];
  function it() {
    st?.cancel(), st = null, _(tt, null);
  }
  async function mt(ee, ze) {
    const qe = e(j).querySelector(".frames").getBoundingClientRect(), Tt = ft(ee).getBoundingClientRect();
    if (it(), _(ge, ze, !0), et() || (_(tt, r()[ee].id, !0), await Rr(), !e(
      j
      // closed meanwhile
    ))) return;
    const Ot = {
      x: Tt.left - qe.left,
      y: Tt.top - qe.top,
      w: Tt.width,
      h: Tt.height
    }, Ht = ft(ee)?.animate({ transform: [xc(Ot, e(V)[ee]) ?? "none", "none"] }, {
      duration: Be,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ht) return it();
    st = Ht, Ht.onfinish = () => st === Ht && it();
  }
  let wt = !1;
  function Et(ee, ze) {
    e(Gt) || (wt = ze, mt(ee, { id: r()[ee].id, at: ee }), e(j).focus({ preventScroll: !0 }));
  }
  async function Yt() {
    const ee = e(Y);
    _(de, Yr), await mt(ee, null), wt && e(j) && ft(ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function It(ee) {
    const ze = e(Y) + ee;
    ze < 0 || ze >= r().length || (it(), _(ge, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(Y), r().length < 2 && _(ge, null), Rr().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const Qt = 1600;
  let $t = /* @__PURE__ */ Q(!1), At = 0;
  function nn() {
    _($t, !1), clearTimeout(At), At = setTimeout(() => _($t, !0), Qt);
  }
  const Gn = 220;
  let Gt = /* @__PURE__ */ Q(!1), kn = 0;
  const Hn = 2400, Oa = /* @__PURE__ */ q(() => e(ye).state !== null && e(ye).state !== "loading");
  let la = /* @__PURE__ */ Q(!1);
  Pt(() => {
    if (!e(Oa)) return;
    _(la, !0);
    const ee = setTimeout(() => _(la, !1), Hn);
    return () => {
      clearTimeout(ee), _(la, !1);
    };
  });
  const Ca = /* @__PURE__ */ q(() => e(ye).state !== null && e(de).scale * e(pe) > 1.01 && !e(Gt) && (e(ie) < 0 || e(Ie) === e(ce)) && (!e(Oa) || e(la) || !e($t)));
  function Xn() {
    e(Gt) || (it(), _(de, Yr), _($e, window.scrollY - Le), _(Gt, !0), kn = setTimeout(P(), Gn));
  }
  function wa(ee, ze = !1) {
    if (e(Gt)) return;
    if (e(Y) < 0) {
      b()(ee, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - kt < Ge || (kt = qe, It(ee));
  }
  function as(ee) {
    const ze = [...e(j).querySelectorAll("button:not(:disabled)")].filter((Ot) => Ot.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Tt = qe >= 0 || document.activeElement === e(j);
    (ee.shiftKey ? qe > 0 : Tt && qe < ze.length - 1) || (ee.preventDefault(), ze.at(ee.shiftKey ? -1 : 0)?.focus());
  }
  function Ds(ee) {
    if (!(ee.altKey || ee.ctrlKey || ee.metaKey)) {
      if (ee.key === "Tab") {
        as(ee);
        return;
      }
      if (ee.key === "Escape") {
        e(de).scale > 1 ? _(de, Yr) : e(Y) >= 0 && !e(Gt) ? Yt() : Xn();
        return;
      }
      if ((ee.key === "Enter" || ee.key === " ") && ee.target === e(j)) {
        if (ee.preventDefault(), ee.repeat || !e(B)) return;
        e(Y) >= 0 ? Yt() : Et(Math.max(0, e(W)), !1);
        return;
      }
      ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), wa(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
    }
  }
  function Or(ee) {
    if (!(ee.button !== 0 || !e(j).contains(ee.target))) {
      if (lt = ee.pointerType === "touch", lt) return se(ee);
      ee.target.closest(".frame.near") && ht(ee), ee.target.closest(".frame, .lane, .actions") || Xn();
    }
  }
  hn(() => io(Xn)), Pt(() => e(Y) >= 0 ? io(() => !e(Gt) && Yt()) : void 0), hn(() => (e(j)?.focus(), nn(), () => {
    st?.cancel(), re(), clearTimeout(At), clearTimeout(kn);
  }));
  var qn = E0();
  zt("keydown", ln, Ds), zt("pointerdown", ln, Or), zt("pointermove", ln, (ee) => (nn(), ee.pointerType === "touch" ? yt.move(ee) : pt(ee))), zt("pointerup", ln, Oe), zt("pointercancel", ln, (ee) => (yt.cancel(ee), je()));
  let hr, vr;
  var Fn = f(qn);
  let gr, Cr;
  St(Fn, 31, r, (ee) => ee.id, (ee, ze, qe) => {
    var Tt = b0();
    let Ot, Ht;
    var an = f(Tt);
    {
      var jn = (rn) => {
        var dn = v0(), Sn = f(dn);
        a(Sn, () => e(ze), () => e(V)[e(qe)], () => e(qe) === e(W)), C(() => ve(dn, "aria-label", e(qe) === e(Y) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(W) ? ", the cover" : ""}`)), $("click", dn, (Ja) => De(e(qe), Ja)), y(rn, dn);
      }, Za = (rn) => {
        var dn = g0(), Sn = f(dn);
        a(Sn, () => e(ze), () => e(V)[e(qe)], () => !0), y(rn, dn);
      };
      G(an, (rn) => {
        e(B) ? rn(jn) : rn(Za, -1);
      });
    }
    var br = v(an, 2);
    {
      var Qn = (rn) => {
        var dn = _0();
        let Sn;
        var Ja = f(dn);
        {
          var os = (ca) => {
            var w = p0(), T = f(w);
            wl(T), y(ca, w);
          }, ls = (ca) => {
            var w = m0(), T = f(w);
            wl(T), $("click", w, () => d()("cover", e(ze))), y(ca, w);
          };
          G(Ja, (ca) => {
            e(qe) === e(W) ? ca(os) : ca(ls, -1);
          });
        }
        var is = v(Ja, 2);
        C(() => Sn = Xe(dn, 1, "tools svelte-5g1i2z", null, Sn, {
          small: e(V)[e(qe)].w < 264,
          tiny: e(V)[e(qe)].w < 130
        })), $("click", is, () => d()("remove", e(ze))), y(rn, dn);
      };
      G(br, (rn) => {
        e(B) && u() && rn(Qn);
      });
    }
    C(
      (rn, dn) => {
        Ot = Xe(Tt, 1, "frame svelte-5g1i2z", null, Ot, rn), Ht = qt(Tt, "", Ht, dn);
      },
      [
        () => ({
          cover: e(qe) === e(W),
          large: e(qe) === e(Y),
          top: e(ze).id === e(tt),
          near: e(qe) === e(ie) && e(de).scale > 1,
          eased: e(qe) === e(ie) && e(ct),
          held: e(qe) === e(ie) && e(Re) !== null,
          flies: e(qe) === e(W) || l().has(e(ze).id) || e(Gt) && e(qe) === e(Y)
        }),
        () => ({
          left: `${e(V)[e(qe)].x ?? ""}px`,
          top: `${e(V)[e(qe)].y ?? ""}px`,
          width: `${e(V)[e(qe)].w ?? ""}px`,
          height: `${e(V)[e(qe)].h ?? ""}px`,
          "--flight": be(e(ze), e(V)[e(qe)], e(qe)),
          scale: e(qe) === e(ie) && e(de).scale > 1 ? e(de).scale : null,
          translate: e(qe) === e(ie) && e(de).scale > 1 ? `${e(de).x}px ${e(de).y}px` : null
        })
      ]
    ), vh(Tt, () => Pm, () => ({ duration: e(Y) >= 0 || et() ? 0 : 220 })), y(ee, Tt);
  });
  var ya = v(Fn, 2);
  let He;
  var xa = f(ya);
  {
    var Fs = (ee) => {
      var ze = w0(), qe = f(ze);
      C(() => L(qe, e(te))), y(ee, ze);
    };
    G(xa, (ee) => {
      e(B) && ee(Fs);
    });
  }
  var Lr = v(xa, 2), pr = f(Lr), Vn = v(Lr, 2);
  {
    var Nr = (ee) => {
      var ze = y0(), qe = Qe(ze);
      let Tt;
      var Ot = f(qe);
      wl(Ot);
      var Ht = v(Ot, 1, !0), an = v(qe, 2), jn = f(an);
      C(() => {
        Tt = Xe(qe, 1, "crown svelte-5g1i2z", null, Tt, { on: e(Y) === e(W) }), ve(qe, "aria-disabled", e(Y) === e(W)), L(Ht, e(Y) === e(W) ? "Cover" : "Make cover"), L(jn, e(F) ? "Take out" : "Take out of stack");
      }), $("click", qe, () => e(Y) !== e(W) && d()("cover", e(K))), $("click", an, () => d()("remove", e(K))), y(ee, ze);
    }, rs = (ee) => {
      var ze = x0(), qe = v(f(ze)), Tt = f(qe);
      C(
        (Ot) => {
          ze.disabled = !e(le)?.day, L(Tt, Ot);
        },
        [() => e(le)?.day ? bt(e(le).count) : ""]
      ), $("click", ze, () => c()(s())), y(ee, ze);
    };
    G(Vn, (ee) => {
      e(Y) >= 0 && u() ? ee(Nr) : c() && ee(rs, 1);
    });
  }
  var Ka = v(Vn, 2);
  {
    var ss = (ee) => {
      var ze = k0();
      C(() => ve(ze, "title", e(B) && e(Y) < 0 ? "Show the cover in its folder" : null)), $("click", ze, () => p()(e(K))), y(ee, ze);
    };
    G(Ka, (ee) => {
      p() && !(e(F) && e(Y) >= 0) && ee(ss);
    });
  }
  var Ir = v(Ka, 2);
  {
    var Dr = (ee) => {
      var ze = S0(), qe = f(ze);
      C(() => L(qe, S() ? "Put back" : "Take out")), $("click", ze, () => x()(e(K))), y(ee, ze);
    };
    G(Ir, (ee) => {
      x() && (!e(B) || e(Y) >= 0) && ee(Dr);
    });
  }
  var Ga = v(Ir, 2);
  {
    var Fr = (ee) => {
      var ze = M0(), qe = f(ze);
      C(() => L(qe, e(B) ? "Reset stack" : "Put back in stack")), $("click", ze, () => d()("reset")), y(ee, ze);
    }, js = /* @__PURE__ */ q(() => e(Y) < 0 && u() && (e(B) || Xm(u())));
    G(Ga, (ee) => {
      e(js) && ee(Fr);
    });
  }
  bn(ya, (ee) => wn?.(ee));
  var jr = v(ya, 2);
  Ym(jr, Eh(() => e(ye), {
    get shown() {
      return e(Ca);
    },
    get corner() {
      return e(Ke);
    },
    get pinch() {
      return e(pe);
    }
  }));
  var mr = v(jr, 2);
  let ka, Br;
  var Zn = f(mr);
  bn(Zn, (ee) => wn?.(ee));
  var _r = v(mr, 2);
  let Xa, Va;
  var Ut = f(_r);
  bn(Ut, (ee) => wn?.(ee));
  var Jn = v(_r, 2);
  let Cn;
  var ia = f(Jn);
  bn(ia, (ee) => wn?.(ee)), In(qn, (ee) => _(j, ee), () => e(j)), C(
    (ee) => {
      hr = Xe(qn, 1, "glass pane svelte-5g1i2z", null, hr, {
        resting: e($t),
        leaving: e(Gt),
        still: h(),
        fixing: g()
      }), ve(qn, "aria-label", e(U)), vr = qt(qn, "", vr, {
        "--leave": "220ms",
        "touch-action": e(pe) > 1.01 ? "auto" : "none"
      }), gr = Xe(Fn, 1, "frames svelte-5g1i2z", null, gr, { one: e(Y) >= 0, moving: e(tt) !== null }), Cr = qt(Fn, "", Cr, { inset: `${e(I) ?? ""}px ${e(E) ?? ""}px 84px` }), He = Xe(ya, 1, "glass actions svelte-5g1i2z", null, He, { narrow: e(F) }), L(pr, ee), ka = Xe(mr, 1, "lane svelte-5g1i2z", null, ka, { narrow: e(F) }), Br = qt(mr, "", Br, {
        width: "44px",
        left: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ve(Zn, "title", `${e(Y) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(Zn, "aria-label", e(Y) >= 0 ? "Previous in this stack" : "Previous"), Zn.disabled = e(Y) >= 0 ? e(Y) === 0 : !m(), Xa = Xe(_r, 1, "lane svelte-5g1i2z", null, Xa, { narrow: e(F) }), Va = qt(_r, "", Va, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ve(Ut, "title", `${e(Y) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(Ut, "aria-label", e(Y) >= 0 ? "Next in this stack" : "Next"), Ut.disabled = e(Y) >= 0 ? e(Y) === r().length - 1 : !k(), Cn = qt(Jn, "", Cn, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ve(ia, "title", e(Y) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(le)?.day ? lr(e(le).day, e(F) ? "short" : "long") : ""
    ]
  ), zt("wheel", qn, Ve), $("click", Zn, () => wa(-1)), $("click", Ut, () => wa(1)), $("click", ia, Xn), Pr(qn, "clientWidth", (ee) => _(O, ee)), Pr(qn, "clientHeight", (ee) => _(N, ee)), y(n, qn), Nt();
}
jt(["click"]);
var A0 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), R0 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), P0 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), z0 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function O0(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Zt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = z0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var m = A0(), k = f(m);
      C(() => L(k, e(s))), y(h, m);
    }, g = (h) => {
      var m = ta(), k = Qe(m);
      {
        var b = (x) => {
          var S = R0(), P = f(S);
          C(
            (O) => L(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(x, S);
        }, p = (x) => {
          var S = P0(), P = f(S), O = f(P), N = v(P, 2), A = f(N);
          C(
            (z) => {
              L(O, z), L(A, e(a).command);
            },
            [() => bt(e(a).worklist)]
          ), y(x, S);
        };
        G(k, (x) => {
          e(a).worklist === 0 ? x(b) : x(p, -1);
        });
      }
      y(h, m);
    };
    G(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  C(() => {
    i.disabled = e(r), L(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), $("click", i, o), y(n, l), Nt();
}
jt(["click"]);
var C0 = /* @__PURE__ */ M("<button> </button>"), L0 = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), N0 = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), I0 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), D0 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), F0 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), j0 = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), B0 = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), H0 = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), q0 = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Y0(n, t) {
  Lt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(!1), o = /* @__PURE__ */ Q(null), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((K) => K.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const K = await Zt.rebuildStatus();
      _(r, K, !0), _(o, null), K.state === "done" && K.started_at !== e(i) && (_(i, K.started_at, !0), t.oncomplete?.());
    } catch (K) {
      _(o, String(K), !0);
    }
  }
  hn(() => {
    g();
  }), Pt(() => {
    if (!e(c)) return;
    const K = setInterval(g, 700);
    return () => clearInterval(K);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Zt.rebuild(), !0);
    } catch (K) {
      _(o, String(K), !0);
    }
  }
  var m = q0(), k = Qe(m), b = f(k), p = f(b), x = v(b, 2);
  {
    var S = (K) => {
      var ke = C0();
      let Ee;
      var ie = f(ke);
      C(() => {
        Ee = Xe(ke, 1, "link svelte-1xjbga", null, Ee, { bad: e(r).state === "failed" }), L(ie, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), $("click", ke, () => _(s, !0)), y(K, ke);
    };
    G(x, (K) => {
      e(r) && e(r).state !== "idle" && K(S);
    });
  }
  var P = v(k, 2), O = f(P), N = f(O), A = f(N), z = v(N, 2);
  {
    var F = (K) => {
      var ke = L0(), Ee = f(ke);
      C(() => L(Ee, e(o))), y(K, ke);
    };
    G(z, (K) => {
      e(o) && K(F);
    });
  }
  var I = v(z, 2), E = f(I);
  {
    var B = (K) => {
      var ke = un();
      C(() => L(ke, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(K, ke);
    }, U = (K) => {
      var ke = un("The grid now matches your rules.");
      y(K, ke);
    }, W = (K) => {
      var ke = un("This can take a few minutes. You can close this and it carries on.");
      y(K, ke);
    };
    G(E, (K) => {
      e(r)?.state === "failed" ? K(B) : e(r)?.state === "done" ? K(U, 1) : e(c) && K(W, 2);
    });
  }
  var j = v(I, 2);
  {
    var ae = (K) => {
      var ke = N0(), Ee = f(ke);
      C(() => L(Ee, e(r).error)), y(K, ke);
    };
    G(j, (K) => {
      e(r)?.state === "failed" && K(ae);
    });
  }
  var X = v(j, 2);
  St(X, 21, () => e(r)?.steps ?? [], Ea, (K, ke) => {
    var Ee = B0(), ie = f(Ee), de = f(ie), pe = f(de);
    {
      var Ke = (ut) => {
        var ot = I0();
        y(ut, ot);
      }, me = (ut) => {
        var ot = D0();
        y(ut, ot);
      }, Re = (ut) => {
        var ot = F0();
        C(() => ve(ot, "r", e(ke).state === "running" ? 4 : 2)), y(ut, ot);
      };
      G(pe, (ut) => {
        e(ke).state === "done" ? ut(Ke) : e(ke).state === "failed" ? ut(me, 1) : ut(Re, -1);
      });
    }
    var ce = v(ie, 2), ye = f(ce), Ze = v(ye), at = f(Ze), Te = v(ce, 2), Ae = f(Te), Ve = v(Te, 2);
    {
      var Ye = (ut) => {
        var ot = j0(), Mt = v(f(ot), 2), Ne = f(Mt);
        C(
          (Je) => {
            ot.open = e(ke).state === "failed", L(Ne, Je);
          },
          [() => e(ke).log.join(`
`)]
        ), y(ut, ot);
      };
      G(Ve, (ut) => {
        e(ke).log.length && ut(Ye);
      });
    }
    C(() => {
      Xe(Ee, 1, el(e(ke).state), "svelte-1xjbga"), L(ye, a[e(ke).name] ?? e(ke).name), L(at, `, ${e(ke).state ?? ""}`), L(Ae, e(ke).seconds === null ? "" : e(ke).seconds + " s");
    }), y(K, Ee);
  });
  var J = v(X, 2);
  {
    var ue = (K) => {
      var ke = H0(), Ee = v(f(ke), 6), ie = f(Ee);
      C(() => L(ie, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(K, ke);
    };
    G(J, (K) => {
      e(u) && K(ue);
    });
  }
  var ge = v(J, 2), Y = f(ge), V = f(Y), te = v(Y, 2);
  ai(te), In(P, (K) => _(l, K), () => e(l)), C(() => {
    b.disabled = e(c), L(p, e(c) ? "Applying…" : "Apply to grid"), L(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(V, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), $("click", b, h), zt("close", P, () => _(s, !1)), $("click", P, (K) => K.target === e(l) && _(s, !1)), $("click", te, () => _(s, !1)), y(n, m), Nt();
}
jt(["click"]);
var U0 = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Sc = /* @__PURE__ */ M("<option> </option>"), W0 = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), K0 = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function G0(n, t) {
  Lt(t, !0);
  let a = oe(t, "candidate", 3, null), r = oe(t, "saving", 3, !1), s = oe(t, "counts", 3, null), o = oe(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, N = Bn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const A = `${bt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${N})`;
    return O > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function b(O, N) {
    const A = { ...a(), [O]: N };
    if (O === "column") {
      const z = i[N] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(N) ? 0 : "";
    }
    O === "op" && N === "is null" && (A.value = null), O === "value" && d.has(A.column) && (A.value = Number(N) || 0), t.onedit(A);
  }
  var p = ta(), x = Qe(p);
  {
    var S = (O) => {
      var N = U0(), A = f(N), z = f(A), F = v(A, 2);
      C((I) => L(z, `Showing ${I ?? ""}.`), [() => Yo(a()).toLowerCase()]), $("click", F, function(...I) {
        t.onclear?.apply(this, I);
      }), y(O, N);
    }, P = (O) => {
      var N = K0(), A = f(N), z = f(A), F = f(z);
      F.value = F.__value = "exclude";
      var I = v(F);
      I.value = I.__value = "include";
      var E;
      wo(z);
      var B = v(z, 2);
      St(B, 21, () => l, Ea, (me, Re) => {
        var ce = Sc(), ye = f(ce), Ze = {};
        C(() => {
          L(ye, c[e(Re)]), Ze !== (Ze = e(Re)) && (ce.value = (ce.__value = e(Re)) ?? "");
        }), y(me, ce);
      });
      var U;
      wo(B);
      var W = v(B, 2);
      St(W, 21, () => e(g), Ea, (me, Re) => {
        var ce = Sc(), ye = f(ce), Ze = {};
        C(() => {
          L(ye, u[e(Re)]), Ze !== (Ze = e(Re)) && (ce.value = (ce.__value = e(Re)) ?? "");
        }), y(me, ce);
      });
      var j;
      wo(W);
      var ae = v(W, 2);
      {
        var X = (me) => {
          var Re = W0();
          C(() => rr(Re, a().value ?? "")), $("input", Re, (ce) => b("value", ce.currentTarget.value)), y(me, Re);
        };
        G(ae, (me) => {
          e(h) && me(X);
        });
      }
      var J = v(ae, 2), ue = f(J);
      ue.value = ue.__value = "end";
      var ge = v(ue);
      ge.value = ge.__value = "0";
      var Y;
      wo(J);
      var V = v(A, 2), te = f(V), K = f(te), ke = f(K), Ee = v(K, 2), ie = f(Ee), de = v(te, 2), pe = f(de), Ke = v(de, 2);
      C(
        (me, Re, ce) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", Js(z, a().decision ?? "exclude")), U !== (U = a().column) && (B.value = (B.__value = a().column) ?? "", Js(B, a().column)), j !== (j = a().op) && (W.value = (W.__value = a().op) ?? "", Js(W, a().op)), Y !== (Y = me) && (J.value = (J.__value = me) ?? "", Js(J, me)), L(ke, e(k)), ve(Ee, "title", Re), L(ie, ce), de.disabled = r(), L(pe, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Gg(a()),
          () => Yo(a())
        ]
      ), $("change", z, (me) => b("decision", me.currentTarget.value)), $("change", B, (me) => b("column", me.currentTarget.value)), $("change", W, (me) => b("op", me.currentTarget.value)), $("change", J, (me) => b("at", me.currentTarget.value)), $("click", de, function(...me) {
        t.onconfirm?.apply(this, me);
      }), $("click", Ke, function(...me) {
        t.onclear?.apply(this, me);
      }), y(O, N);
    };
    G(x, (O) => {
      a() && t.screen.rule === !1 ? O(S) : a() && O(P, 1);
    });
  }
  y(n, p), Nt();
}
jt(["click", "change", "input"]);
var X0 = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), V0 = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Z0 = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), J0 = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Q0(n, t) {
  Lt(t, !0);
  let a = oe(t, "rules", 19, () => []), r = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var o = J0(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var p = X0(), x = f(p);
      C(() => L(x, a().length)), y(b, p);
    };
    G(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  St(h, 19, a, (b) => b.id, (b, p, x) => {
    var S = V0(), P = f(S), O = f(P), N = v(P, 2), A = f(N), z = v(N, 2);
    let F;
    var I = f(z), E = v(z, 2), B = f(E), U = v(E, 2), W = f(U), j = v(W, 2), ae = v(j, 2);
    C(
      (X, J, ue) => {
        L(O, e(x) + 1), ve(N, "title", e(p).predicate), L(A, X), F = Xe(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(p).decision === "exclude" }), L(I, e(p).decision === "exclude" ? "Exclude" : "Keep"), L(B, `${J ?? ""} files · ${ue ?? ""}`), W.disabled = s() || e(x) === 0, ve(W, "aria-label", `Move rule ${e(x) + 1} up`), j.disabled = s() || e(x) === a().length - 1, ve(j, "aria-label", `Move rule ${e(x) + 1} down`), ae.disabled = s(), ve(ae, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => Yo(e(p).term),
        () => bt(e(p).paths),
        () => Bn(e(p).bytes)
      ]
    ), $("click", W, () => t.onmove(e(p), e(x) - 1)), $("click", j, () => t.onmove(e(p), e(x) + 1)), $("click", ae, () => t.ondelete(e(p))), y(b, S);
  });
  var m = v(h, 2);
  {
    var k = (b) => {
      var p = Z0(), x = v(f(p), 6), S = f(x);
      C((P, O) => L(S, `${P ?? ""} files · ${O ?? ""}`), [
        () => bt(r().paths),
        () => Bn(r().bytes)
      ]), y(b, p);
    };
    G(m, (b) => {
      r() && b(k);
    });
  }
  C(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Nt();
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
function $0(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || e_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function e_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Mc(n, t) {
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
function t_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function n_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Rd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Rd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function a_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return n_(n) + `
` + a;
}
function r_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => zn(n[u.from]) !== zn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, m = null, k = !1, b = Is) {
      (!(d === r && g === s && m === o && k === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = m, l = k, i = b), n = u, !(r <= 0) && (a = zo(t, n, a, r, h, s, o, l, i));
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
    rowOf: (u) => t[Pd(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Ln(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => s_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function Pd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function s_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Pd(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = ir(n[d], t, a, r)[s - n[d].from], m = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: m };
  const k = (x) => Math.max(x.x - m, m - x.x - x.w, 0);
  return { at: ir(n[g], t, a, r).reduce(
    (x, S) => k(S) < k(x) ? S : x
  ).index, goal: m };
  function p(x) {
    return Ln(n, x, x)[0];
  }
}
function o_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: p }, x) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: p, end: Math.max(p, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: m, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, x = b === g ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const P = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - P : P;
      p.slots[O] = { ...S, y: m + c + O * x, tall: x };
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
var l_ = /* @__PURE__ */ M("<b> </b>"), i_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), c_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function u_(n, t) {
  Lt(t, !0);
  let a = oe(t, "months", 19, () => []), r = oe(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Q(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Q(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ Q(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Q(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ q(() => o_(a(), e(g), e(l), e(d))), m = /* @__PURE__ */ q(() => e(h).rungs), k = /* @__PURE__ */ q(() => e(i) === null || !e(m).length ? null : xl(e(h), e(i))), b = /* @__PURE__ */ q(() => {
    const B = Array.from({ length: 12 }, (U, W) => Kh(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? B.reverse() : B;
  });
  Pt(() => {
    const B = e(o)?.slice(0, 4);
    if (e(c) || !B) return;
    const U = setTimeout(() => _(d, B, !0), s);
    return () => clearTimeout(U);
  });
  let p = null;
  Pt(() => {
    r() || !a().length || (p = null, fn(S));
  });
  function x({ day: B, top: U }) {
    window.scrollTo(0, U), p = { day: B, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const B = p ? p.day : t.dayAt(window.scrollY);
    B !== void 0 && B?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, B, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), hn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const P = (B) => Math.max(0, Math.min(e(l), B.clientY - B.currentTarget.getBoundingClientRect().top));
  function O(B) {
    B.button !== 0 || !e(m).length || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), _(c, !0), _(i, P(B), !0), x(xl(e(h), e(i))));
  }
  function N(B) {
    const U = e(i);
    _(i, P(B), !0), e(c) && e(i) !== U && x(xl(e(h), e(i)));
  }
  function A(B) {
    _(c, !1), _(i, null), B.pointerType !== "mouse" && _(u, !1);
  }
  function z() {
    e(c) || (_(u, !1), _(i, null));
  }
  var F = c_();
  let I, E;
  St(F, 21, () => a().length > 1 ? e(m) : [], (B) => B.year, (B, U) => {
    const W = /* @__PURE__ */ q(() => e(o)?.startsWith(e(U).year));
    var j = i_();
    let ae, X;
    var J = f(j);
    let ue;
    var ge = f(J), Y = v(J, 2);
    St(Y, 17, () => e(U).slots, Ea, (V, te, K) => {
      var ke = l_();
      let Ee;
      qt(ke, "", {}, { "--slot": K + 1 });
      var ie = f(ke);
      C(
        (de) => {
          Ee = Xe(ke, 1, "svelte-13u5rpl", null, Ee, de), L(ie, e(te) ? e(b)[K] : "");
        },
        [
          () => ({
            none: !e(te),
            here: e(W) && e(te)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(te) && e(te).day === e(k)?.day
          })
        ]
      ), y(V, ke);
    }), C(
      (V, te) => {
        ae = Xe(j, 1, "rung svelte-13u5rpl", null, ae, { open: e(h).named && e(U).year === e(d) }), X = qt(j, "", X, { "--y": `${e(U).y ?? ""}px` }), ue = Xe(J, 1, "svelte-13u5rpl", null, ue, V), L(ge, te);
      },
      [
        () => ({
          here: e(W),
          aim: e(k)?.day.startsWith(e(U).year)
        }),
        () => e(U).year.slice(2)
      ]
    ), y(B, j);
  }), C(() => {
    I = Xe(F, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ve(F, "hidden", r()), E = qt(F, "", E, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), zt("pointerenter", F, () => _(u, !0)), $("pointerdown", F, O), $("pointermove", F, N), $("pointerup", F, A), zt("pointercancel", F, A), zt("pointerleave", F, z), Pr(F, "clientHeight", (B) => _(l, B)), y(n, F), Nt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const Gr = 640, d_ = Gr * Gr / 2, er = 32, Ec = 24, Tc = 8, f_ = 3, h_ = 15e3, v_ = 2, g_ = 4, p_ = 80;
function m_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, p = 0, x = 0, S = 0, P = !1, O = !1;
  function N(U) {
    if (!O) {
      g = U.slice(0, er * (P ? s.length : Ec)), h = new Set(g);
      for (let W = g.length - 1; W >= 0; W--) {
        const j = o.get(g[W]);
        j !== void 0 && (o.delete(g[W]), o.set(g[W], j));
      }
      A();
    }
  }
  function A() {
    const U = performance.now();
    for (; !O && x < f_ && u.length < Tc * 2; ) {
      const W = [];
      for (const j of g)
        if (!(o.has(j) || i.has(j) || U - (c.get(j) ?? -1 / 0) < h_) && W.push(j) === Tc)
          break;
      if (!W.length) return;
      for (const j of W) i.add(j);
      z(W);
    }
  }
  async function z(U) {
    x++;
    try {
      const W = await fetch("/g?l=" + U.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const j = new Uint8Array(await W.arrayBuffer());
      let ae = U.length;
      U.forEach((X, J) => {
        if (j[J] !== 1) {
          c.set(X, performance.now()), i.delete(X);
          return;
        }
        u.push({ hash: X, data: j.subarray(ae, ae += d_) });
      });
    } catch {
      for (const W of U)
        c.set(W, performance.now()), i.delete(W);
    }
    x--, !O && (u.length && !S && (S = requestAnimationFrame(E)), A());
  }
  function F() {
    for (; !P; ) I();
    if (l.length) return l.pop();
    for (const [U, W] of o)
      if (!(h.has(U) || m.has(U)))
        return o.delete(U), W;
    return null;
  }
  function I() {
    const U = n.createTexture();
    if (n.bindTexture(r, U), n.texStorage3D(r, 1, t, Gr, Gr, er), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(U), P = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const W = s.push(U) * er - er;
    for (let j = er - 1; j >= 0; j--) l.push(W + j);
    P = s.length === Ec;
  }
  function E() {
    if (S = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const U = performance.now() + 2;
    for (; u.length && d.length < g_ && performance.now() < U; ) {
      for (let W = 0; W < v_ && u.length; ) {
        const { hash: j, data: ae } = u.shift();
        if (i.delete(j), !h.has(j)) continue;
        const X = F();
        if (X === null) {
          c.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(X / er)]), n.compressedTexSubImage3D(r, 0, 0, 0, X % er, Gr, Gr, 1, t, ae), o.set(j, X), k.add(j), W++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(E)), k.size && !p && (p = setTimeout(B, Math.max(0, b + p_ - performance.now()))), A();
  }
  function B() {
    p = 0, b = performance.now();
    const U = k;
    k = /* @__PURE__ */ new Set(), a(U);
  }
  return {
    SIDE: Gr,
    want: N,
    /** Where a photograph's is, or null. */
    find(U) {
      const W = o.get(U);
      return W === void 0 ? null : { texture: s[Math.floor(W / er)], layer: W % er };
    },
    /** These stay where they are until something else is pinned. */
    pin(U) {
      m = U;
    },
    stop() {
      O = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const xr = 256, Ac = xr * xr / 2, __ = 0.9, vs = 256, b_ = 128, w_ = 64, Rc = 2, y_ = 2, x_ = 5e3, k_ = 8, S_ = 16, M_ = 4, E_ = 5, Pc = 1, zc = [4, 4, 4, 4, 3, 2], kl = 21, Ci = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, T_ = 12, A_ = `#version 300 es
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
}`, R_ = `#version 300 es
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
function Oc(n, t, { x: a, y: r, w: s, h: o }) {
  return Ai(n, t, s, o).map(({ rest: l }) => {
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
const Jl = (n) => n > xr * __;
function P_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Pc) : t * Pc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function z_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, A_], [n.FRAGMENT_SHADER, R_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function O_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? z_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let m = 0, k = !1, b = !1;
  r.useProgram(o);
  const p = (Ne) => r.getUniformLocation(o, Ne), x = p("size"), S = p("from"), P = p("to"), O = p("turn"), N = p("spread"), A = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ne of zc.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const F = m_(r, l, (Ne) => {
    for (const Je of Ne) pe.has(Je) && (me = !0);
    me && t.arrived();
  }), I = [];
  let E = 0, B = !1, U = 0, W = 0;
  function j() {
    for (; !b && !k && !B && E < Rc && E + I.length < Rc + y_; ) {
      const Ne = t.next(w_);
      if (!Ne.length) break;
      for (const Je of Ne) d.add(Je);
      X(Ne);
    }
    b || E || I.length || (g.size && !k && !W && U < k_ && (W = setTimeout(ae, x_ * 2 ** Math.min(U++, 4))), t.idle());
  }
  function ae() {
    clearTimeout(W), W = 0, B = !1;
    for (const Ne of g) d.delete(Ne);
    g.clear(), j();
  }
  async function X(Ne) {
    E++;
    try {
      const Je = await fetch("/g?s=" + Ne.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const fe = new Uint8Array(await Je.arrayBuffer()), we = Ne.filter((Pe, Ue) => fe[Ue] === 1);
      we.length && (I.push({ hashes: we, data: fe.subarray(Ne.length) }), U = 0), Ne.forEach((Pe, Ue) => fe[Ue] === 1 || g.add(Pe));
    } catch {
      for (const Je of Ne) g.add(Je);
      B = !0;
    }
    E--, !b && (I.length && ge(), j());
  }
  const J = [];
  let ue = 0;
  function ge() {
    !ue && !b && (ue = requestAnimationFrame(Y));
  }
  function Y() {
    if (ue = 0, b) return;
    for (; J.length && r.getSyncParameter(J[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(J.shift());
    const Ne = performance.now() + 2;
    let Je = !1;
    for (; I.length && !k && J.length < M_ && performance.now() < Ne; ) {
      const fe = I[0], we = m % vs;
      if (we === 0 && !V()) break;
      const Pe = Math.min(S_, fe.hashes.length, vs - we);
      r.bindTexture(i, h[Math.floor(m / vs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        we,
        xr,
        xr,
        Pe,
        l,
        fe.data.subarray(0, Pe * Ac)
      );
      for (const Ue of fe.hashes.splice(0, Pe))
        u.set(Ue, m++), de.has(Ue) && (me = !0);
      fe.data = fe.data.subarray(Pe * Ac), fe.hashes.length || I.shift(), J.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Je = !0;
    }
    k && (I.length = 0), Je && t.arrived(), I.length && ge(), j();
  }
  function V() {
    if (h.length >= b_)
      return k = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, xr, xr, vs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let te = 0, K = 0, ke = 0, Ee = 0, ie = !0;
  const de = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set();
  let Ke = /* @__PURE__ */ new Set(), me = !1, Re = "";
  function ce() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Re && !ie) return !1;
    Re = Ne;
    const { rim: Je, ink: fe, drops: we, shine: Pe, dim: Ue } = Ci[Re];
    return r.uniform1f(p("px"), Ee), r.uniform4fv(p("rim"), Je), r.uniform3fv(p("shadow"), fe), r.uniform3fv(p("drops"), we), r.uniform1f(p("shine"), Pe), r.uniform1f(p("dim"), Ue), !0;
  }
  function ye(Ne, Je, fe) {
    Je === K && Ne === ke && fe === Ee || (K = Je, ke = Ne, Ee = fe, a.width = Math.round(Ne * fe), a.height = Math.round(Je * fe), a.style.width = Ne + "px", a.style.height = Je + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), ie = !0);
  }
  function Ze({ rows: Ne, items: Je, width: fe, look: we, top: Pe, upward: Ue, vh: lt, whole: ct, between: yt }) {
    if (b || fe <= 0) return;
    const re = window.devicePixelRatio || 1, se = Math.min(lt * E_, Math.ceil(ct), Math.floor(c / re));
    if (a.hidden = se <= 0, a.hidden) return;
    ye(fe, se, re), ce() && (ie = !0);
    const Oe = P_(Pe, lt, K, ct, Ue), De = Pe - te < lt * (Ue ? 2 : 0.25) && te > 0 || te + K - Pe - lt < lt * (Ue ? 0.25 : 2) && te + K < ct;
    if (!ie && (!De || Oe === te)) return;
    ie = !1, te = Oe, a.style.transform = "translateY(" + te + "px)";
    const ht = [], pt = yt(te, te + K);
    for (let Ie = pt ? pt[0] : 0; pt && Ie <= pt[1]; Ie++) {
      const { top: dt, height: vt } = Ne[Ie];
      for (const { index: xt, x: gt, w: Z, dy: xe } of ir(Ne[Ie], Je, fe, we)) {
        const Fe = { x: gt, y: dt + xe, w: Z, h: vt - xe };
        ht.push({ index: xt, a: Fe, b: Fe, fade: 0 });
      }
    }
    const je = at(ht, Je, we, te, te);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Te(je);
  }
  function at(Ne, Je, fe, we, Pe) {
    const Ue = Ee;
    de.clear(), pe.clear(), Ke = /* @__PURE__ */ new Set(), me = !1;
    const lt = [[], []];
    let ct = 0;
    const yt = (De, ht, pt, je, Ie, dt, vt) => {
      let xt = u.get(De.s);
      xt === void 0 && (de.add(De.s), xt = u.get(ht.s), De = ht);
      let gt = xt === void 0 ? null : h[Math.floor(xt / vs)], Z = xt === void 0 ? -1 : xt % vs;
      const xe = Jl(Math.max(je.w, je.h, Ie.w, Ie.h) * Ue);
      if (dt <= 0 && (xe || xt === void 0)) {
        const Be = F.find(De.s);
        Be && ({ texture: gt, layer: Z } = Be), xe && (Be ? Ke : pe).add(De.s);
      }
      const [Fe, be] = Zl(De, je.w, je.h), [Le, $e] = je === Ie ? [Fe, be] : Zl(De, Ie.w, Ie.h), le = lt[vt ? 0 : 1][Math.max(0, dt)] ??= /* @__PURE__ */ new Map();
      let Se = le.get(gt);
      Se || le.set(gt, Se = []), Se.push(
        je.x * Ue,
        (je.y - we) * Ue,
        je.w * Ue,
        je.h * Ue,
        Ie.x * Ue,
        (Ie.y - Pe) * Ue,
        Ie.w * Ue,
        Ie.h * Ue,
        Fe,
        be,
        Le,
        $e,
        Z,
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
        de.add(Ie.s);
        continue;
      }
      const vt = $s(fe, Ie);
      if (yt(Ie, Ie, dt, ht, pt, vt.length ? 0 : -1, je), !vt.length) continue;
      const xt = Oc(fe, vt.length, ht), gt = ht === pt ? xt : Oc(fe, vt.length, pt);
      vt.forEach((Z, xe) => yt(Z, Ie, dt, xt[xe], gt[xe], xe + 1, je));
    }
    for (const De of lt) De.reverse();
    const re = new Float32Array(ct * kl);
    let se = 0;
    for (const De of lt.flat())
      for (const ht of De?.values() ?? [])
        re.set(ht, se), se += ht.length;
    const Oe = lt.map(
      (De) => De.filter(Boolean).map(
        (ht) => [...ht].map(([pt, je]) => ({ texture: pt, floats: je.length }))
      )
    );
    return { data: re, passes: Oe };
  }
  function Te({ passes: Ne }) {
    let Je = 0;
    for (const fe of Ne)
      for (const we of fe) {
        fe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, T_ * Ee), Ae(Je, we.reduce((Pe, { floats: Ue }) => Pe + Ue, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, 0);
        for (const { texture: Pe, floats: Ue } of we)
          r.bindTexture(i, Pe), r.uniform1f(A, h.includes(Pe) ? xr : F.SIDE), Ae(Je, Ue), Je += Ue;
      }
  }
  function Ae(Ne, Je) {
    let fe = Ne * 4;
    zc.forEach((we, Pe) => {
      r.vertexAttribPointer(Pe, we, r.FLOAT, !1, kl * 4, fe), fe += we * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Je / kl);
  }
  const Ve = r.createBuffer();
  let Ye = null;
  function ut(Ne, Je, fe, { width: we, top: Pe, vh: Ue }) {
    if (b) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, ye(we, Math.max(K, Ue), lt), (Pe < te || Pe + Ue > te + K) && (te = Pe < te ? Pe : Pe + Ue - K, a.style.transform = "translateY(" + te + "px)"), ce(), ie = !0, r.bindBuffer(r.ARRAY_BUFFER, Ve), (Ye?.near !== Ne.near || me) && (Ye = { near: Ne.near, set: at(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), F.pin(Ke)), r.uniform1f(S, (Je[0] + Pe - te) * lt), r.uniform1f(P, (Je[1] + Pe - te) * lt), r.uniform1f(O, fe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((te + K - Pe - Ue) * lt), a.width, Math.ceil(Ue * lt) + 1), Te(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ye = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(O, 0), ie = !0;
  }
  function Mt() {
    b = !0, clearTimeout(W), cancelAnimationFrame(ue), I.length = 0, u.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (Mt(), t.lost());
  }), n.prepend(a), {
    paint: Ze,
    glide: ut,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Ke.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      U = 0, B ? ae() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ie = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return me && (ie = !0), me;
    },
    destroy() {
      Mt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const yn = 8, Ur = 18, yr = 5, Go = 24, C_ = 3, L_ = 380, Cc = 50, N_ = 16, zd = (n, t, a) => n + (t - n) * a;
function Sl(n, t, a, r, s = () => 0) {
  return Ai(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = zd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ms = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Lc = /* @__PURE__ */ new Map();
function I_(n, t) {
  const a = `${n} ${t}`;
  let r = Lc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ci[n];
  r = document.createElement("canvas"), r.width = Math.round((Go * 2 + 1) * t), r.height = Math.round((yn * 2 + Ur + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(yn - u, yn - u, Go * 2 + 1 - (yn - u) * 2, 200, yr + u);
  };
  c(0), i.fillStyle = Ms(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ms(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ms(s, s[3]), i.fill(), Lc.set(a, r), r;
}
function D_({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function m(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const E of d) E.draw(z);
      const F = performance.now() + C_, I = [...u].map((E) => ({ one: E, near: a(E.el) }));
      I.sort((E, B) => Number(B.near) - Number(E.near));
      for (const { one: E, near: B } of I) {
        if (!B && performance.now() > F) break;
        u.delete(E), E.draw(z);
      }
      (u.size || d.size) && m();
    });
  }
  function k(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function b(A) {
    const z = o.get(A);
    o.delete(A);
    for (const F of z ?? []) F.came(A);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, F] of A)
        F ? k(z, F) : o.has(z) && x(z), s.has(z) && b(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        x(A), s.has(A) && b(A);
    }, i;
  }
  function x(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(A), z.complete && z.naturalWidth) {
      k(A, z);
      return;
    }
    l.set(A, z);
    const F = (I) => {
      l.get(A) === z && (l.delete(A), I && k(A, z), b(A));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function S(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function P(A, z, F = null) {
    let I = A.filter((B) => !S(B));
    const E = I.length && F ? p() : null;
    E || I.forEach(x), I = I.filter((B) => !s.has(B));
    for (const B of I)
      o.has(B) || o.set(B, /* @__PURE__ */ new Set()), o.get(B).add(z);
    return E && E.postMessage({ need: I, list: F() }), I;
  }
  function O(A, z) {
    const F = o.get(A);
    F?.delete(z), !(!F || F.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function N() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let I = null, E = !1, B = 0, U = 0, W = [], j = [];
    const ae = { el: A, came: X, draw: J };
    function X(Y) {
      F.delete(Y), F.size || m(ae);
    }
    function J(Y, V = !1) {
      if (!I) return;
      const { frames: te, w: K, h: ke, look: Ee, tint: ie } = I;
      let de = !1;
      j = te.map((Ae, Ve) => {
        const Ye = Math.min(1, Math.max(0, (Y - U - Cc - (Ve + 1) * N_) / L_));
        return de ||= Ye < 1 && W[Ve] !== B, zd(W[Ve] ?? 0, B, 1 - (1 - Ye) ** 3);
      }), de ? d.add(ae) : d.delete(ae);
      const pe = window.devicePixelRatio || 1, Ke = Sl(Ee, te.length, K, ke, () => 1), me = Math.ceil(yn - Ke[Ke.length - 1].y), Re = Math.round((K + yn * 2) * pe), ce = Math.round((me + Ur) * pe);
      (A.width !== Re || A.height !== ce) && (A.width = Re, A.height = ce, A.style.width = K + yn * 2 + "px", A.style.height = me + Ur + "px", A.style.top = -me + "px", A.style.left = -yn + "px");
      const ye = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ze = E ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Re, ce), z.setTransform(pe, 0, 0, pe, yn * pe, me * pe);
      const at = Sl(Ee, te.length, K, ke, (Ae) => j[Ae]);
      for (let Ae = at.length - 1; Ae >= 0; Ae--)
        ue(at[Ae], te[Ae], ie, Ae + 1, ye, pe, Ze, V);
      if (V) return;
      const Te = z.createLinearGradient(0, yr - 1, 0, Ur);
      Te.addColorStop(0, "rgb(0 0 0 / 0)"), Te.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Te, z.fillRect(-yn, yr - 1, K + yn * 2, Ur), z.globalCompositeOperation = "source-over";
    }
    function ue({ x: Y, y: V, w: te, h: K }, ke, Ee, ie, de, pe, Ke, me) {
      const { shine: Re, dim: ce, rim: ye } = Ci[de];
      if (me) {
        const ut = (ot, Mt) => {
          z.beginPath(), z.roundRect(Y - ot, V - ot, te + ot * 2, Ur - V + yr * 2, yr + ot), z.fillStyle = Mt, z.fill();
        };
        ut(1, Ms(ye, ye[3])), ut(0, Ms(Ee.map((ot) => ot * (1 - ce * ie))));
        return;
      }
      const Ze = I_(de, pe), at = Math.min(Go, te / 2 + yn) * pe, Te = Math.min(K, Ur - V), Ae = (ut, ot, Mt, Ne, Je) => z.drawImage(Ze, ut, 0, ot, Je * pe, Mt, V - yn, Ne, Je);
      Ae(0, at, Y - yn, at / pe, yn + Te), Ae(Go * pe, pe, Y - yn + at / pe, te + yn * 2 - at * 2 / pe, yn + 1), Ae(Ze.width - at, at, Y + te + yn - at / pe, at / pe, yn + Te);
      const Ve = (ut = 0) => z.roundRect(Y, V + ut, te, Te + yr, [yr, yr, 0, 0]);
      z.save(), z.beginPath(), Ve(), z.fillStyle = Ms(Ee), z.fill(), z.clip();
      const Ye = s.get(ke.s);
      if (Ye) {
        const [ut, ot] = Zl({ w: Ye.width, h: Ye.height }, te, K), [Mt, Ne] = [Ye.width * ut, Ye.height * ot], [Je, fe] = [(Ye.width - Mt) / 2, (Ye.height - Ne) / 2];
        z.drawImage(Ye, Je, fe, Mt, Ne * Te / K, Y, V, te, Te);
      }
      z.globalAlpha = Ke ? 0.5 : ce * ie, z.fillStyle = Ke || "#000", z.fillRect(Y, V, te, Te), Re && (z.beginPath(), Ve(), Ve(1), z.globalAlpha = Re, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ge() {
      for (const Y of F) O(Y, ae);
      F.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(Y, V, te, K, ke, Ee = null) {
        ge(), I = { frames: Y, w: V, h: te, look: K, tint: ke ?? [0.12, 0.12, 0.14] }, A.hidden = !1, g.add(ae), [B, U, W] = [0, 0, Y.map(() => 0)];
        for (const ie of P(Y.map(({ s: de }) => de), ae, Ee)) F.add(ie);
        J(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(Y, V) {
        I && (Object.assign(I, { w: Y, h: V }), J(performance.now()));
      },
      hide() {
        I && (ge(), I = null, E = !1, A.hidden = !0, g.delete(ae), u.delete(ae), d.delete(ae));
      },
      /** Pointed at, or not any more. */
      open(Y) {
        !I || B === Number(Y) || ([W, B, U] = [j, Number(Y), performance.now()], Y || (U -= Cc), d.add(ae), m(ae));
      },
      /** Selected, or not any more. */
      wash(Y) {
        E !== Y && (E = Y, I && m(ae));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const Y = Sl(I.look, I.frames.length, I.w, I.h, (V) => j[V]);
        return new Map(I.frames.map(({ id: V }, te) => [V, Y[te]]));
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
      const I = A.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !S(E)).reverse();
      p()?.postMessage({ lists: A.map(({ list: E }) => E), needs: I, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const F = /* @__PURE__ */ new Set(), I = {
          came(E) {
            F.delete(E), F.size || z();
          }
        };
        for (const E of P(A, I)) F.add(E);
        F.size || z();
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
const F_ = 1.35, j_ = 1.55, B_ = 1.1, H_ = 25, q_ = 15;
function Y_({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? H_ : q_, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function Nc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Ri.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? j_ : F_));
  return a ? l.find((i) => s(a(i), a(n)) >= B_) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Ic = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function U_(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function W_({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function K_(n, t, a, r) {
  const s = (b, p) => {
    const x = b.rows[p];
    return ir(x, b.items, b.width, b.look).map(({ index: S, x: P, w: O, dy: N }) => ({
      index: S,
      x: P,
      y: x.top + N,
      w: O,
      h: x.height - N,
      top: x.top
    }));
  }, o = Ln(n.rows, ...a), l = Ln(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = X_(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, m = (b, [p, x]) => b.top + b.height >= p && b.top <= x;
  for (const [b, p] of u) {
    if (!m(n.rows[b], a) && !m(t.rows[p], r)) continue;
    const x = s(n, b), S = s(t, p), P = Math.max(x[0].index, S[0].index), O = Math.min(x[x.length - 1].index, S[S.length - 1].index), N = (A, z) => A[z - A[0].index];
    for (const A of x) {
      const { index: z } = A, F = z >= P && z <= O, I = z < P ? P : O, E = F ? N(S, z) : Dc(A, N(x, I), N(S, I));
      g.push({ index: z, a: A, b: E, only: F ? 0 : -1, fade: F || h(E) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: z } = A;
      if (z >= P && z <= O) continue;
      const F = z < P ? P : O, I = Dc(A, N(S, F), N(x, F));
      g.push({ index: z, a: I, b: A, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const k = (b, p, x, S, P) => {
    const [O, N] = Xo(b.rows, i, c);
    for (let A = O; A <= N; A++) {
      if (S.has(A) || !m(b.rows[A], x)) continue;
      const z = V_(b, p, S, A);
      for (const F of s(b, A)) {
        const I = z(F);
        g.push({ index: F.index, a: P < 0 ? F : I, b: P < 0 ? I : F, only: P, fade: P });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), g;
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
function G_(n, t, a) {
  let [r] = Xo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function X_(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Xo(n, a, r), [c, u] = Xo(t, a, r), d = [];
  for (let m = l, k = c; m <= i && k <= u; ) {
    const b = Math.min(n[m].to, t[k].to) - Math.max(n[m].from, t[k].from), p = Math.abs(n[m].top + n[m].height / 2 - s);
    b > 0 && d.push({ i: m, j: k, worth: b / (1 + 2 * p / o) }), n[m].to < t[k].to ? m++ : k++;
  }
  d.sort((m, k) => k.worth - m.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: k } of d)
    g.has(m) || h.has(k) || (g.set(m, k), h.set(k, m));
  return { ofA: g, ofB: h };
}
function Dc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function V_(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const Fc = 2500, Z_ = 6e4, J_ = 1500, jc = 2, Q_ = 200, Bc = 0.5, $_ = 2, eb = 2, tb = 3e3, nb = 4, Hc = 1, Ml = 2, qc = 4, ab = 3e7, xo = 1.2, ko = 110, rb = 40, sb = 2200, Yc = 120, ob = 450, lb = 4, ib = 80, Uc = 150, cb = 900, ub = 4, db = 400, gs = 8, fb = 12, hb = 4, vb = 48, Wc = 4, Kc = 1, gb = 200, gn = /* @__PURE__ */ new WeakMap();
function pb(n) {
  return gn.get(n).photo.getBoundingClientRect();
}
function mb(n) {
  const { cards: t, photo: a, deck: r } = gn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function _b(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = D_({
    address: Zi,
    online: mn,
    seen: (w) => le.has(Number(w.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let k = 0, b = null, p = a.look ?? "plain", x = p, S = a.order ?? null, P = a.beside ?? !1, O = a.tall ?? Is, N = ks(O), A = 0, z = null, F = null, I = null, E = null, B = !1, U = !1, W = 0, j = 0, ae = 0, X = a.onState || (() => {
  }), J = !0, ue = 0, ge = !1, Y = !1, V = null, te = !1;
  const K = () => B || m.length > 0;
  function ke(w) {
    w.length && !r.length && (k = Math.max(k, zn(w[0])));
    for (const T of w) (zn(T) <= k ? r : m).push(T);
    a.folded?.(m.length ? zn(m[0]) : null, b);
  }
  function Ee(w) {
    if (W <= 0) return;
    const T = s.length, D = He ? He.began : N;
    if (h = zo(s, r, h, W, w, p, S, P, D), s.length > T) {
      const H = s[s.length - 1];
      A = H.top + H.height + xn;
      for (const ne of s.slice(T)) o.push(...ml(ne, r, W, p));
    }
    de();
  }
  function ie() {
    const w = b ? b.reduce((ne, _e) => ne + (_e.t <= k ? _e.tiles : 0), 0) : F;
    if (w === null || K() || W <= 0 || h >= w) return 0;
    const T = s.length ? h / s.length : Math.max(1, W / N), D = s.length ? A / s.length : N + xn, H = Math.round((w - h) / T * D);
    return Math.max(0, Math.min(H, ab - A));
  }
  function de() {
    n.style.height = A + ie() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function pe() {
    return window.scrollY - n.offsetTop;
  }
  function Ke(w) {
    for (const ne of [c, i])
      for (let _e = ne.length - 1; _e >= 0; _e--)
        if (ne[_e].classList.contains("stacked") === w) return ne.splice(_e, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const D = document.createElement("div");
    D.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      gn.get(T).thumbed = !0, Je(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), D.appendChild(H), T.appendChild(D), gn.set(T, { img: H, photo: D, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function me(w, T, D = !1) {
    const H = gn.get(T);
    for (const ne of [H.img, ...H.cards.map((_e) => _e.firstChild)])
      ne.complete || ne.removeAttribute("src");
    if (Ne(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(w), $e.delete(w), H.kept = D && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function Re(w) {
    const T = gn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && w.classList.add("dealt");
  }
  function ce(w, T) {
    const D = gn.get(w);
    for (!d && !D.deck && (D.deck = g.create(), w.insertBefore(D.deck.el, D.photo)); d && D.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const ne = document.createElement("img");
      ne.decoding = "async", ne.draggable = !1, ne.fetchPriority = "low", ne.addEventListener("load", () => {
        H.classList.add("in"), Re(w);
      }), ne.addEventListener("error", () => Re(w)), H.appendChild(ne), w.insertBefore(H, w.firstChild), H.style.setProperty("--deep", String(D.cards.length + 1)), D.cards.push(H);
    }
    D.tally || (D.tally = document.createElement("span"), D.tally.className = "tally-chip", D.tally.textContent = "0", D.photo.appendChild(D.tally));
  }
  function ye(w, T, D, H, ne, _e) {
    const Me = gn.get(w);
    D.length && ce(w, D.length), w.classList.remove("dealt"), Me.frames = d ? D : [], Me.w = H, Me.h = ne, !d && D.length && Me.deck.show(D, H, ne, p, je(T), _e && !se ? null : () => it(Number(w.dataset.index)));
    for (const We of Me.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(T.n));
  }
  function Ze(w, T) {
    const D = Ai(p, w.frames.length, w.w, w.h);
    w.frames.forEach((H, ne) => {
      const _e = w.cards[ne];
      _e.dataset.id = String(H.id), _e.className = T ? "print" : "print prompt", _e.style.setProperty("--rest", Ue(D[ne].rest)), _e.style.setProperty("--open", Ue(D[ne].open)), _e.hidden = !1, _e.firstChild.src = Zi(H.s);
    });
  }
  const at = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Map();
  let Ae = 0;
  const Ve = (w, T) => a.sharp && !at.has(w.s) && Tp(w, T.w, T.h, devicePixelRatio);
  function Ye(w = pe(), T = window.innerHeight) {
    if (!a.sharp || !J || He || d && se >= xo) return;
    const D = d ? 0 : Math.min(T, se * Uc) * (ge ? -1 : 1), H = [];
    for (const [ne, _e] of l) {
      const Me = gn.get(_e), We = r[ne];
      if (!Me.edge && !Ve(We, Me)) continue;
      const rt = Me.y + Me.h / 2 - w - T / 2, nt = Math.abs(rt - D) - Me.h / 2, Rt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > T * 2 ? (Ne(Me), Je(_e)) : Wr(Rt) > Me.edge && nt < T && H.push({ el: _e, item: We, away: nt, long: Rt });
    }
    H.sort((ne, _e) => ne.away - _e.away);
    for (const { el: ne, item: _e, long: Me } of H.slice(0, lb - Ae)) ut(ne, _e.s, Me);
  }
  async function ut(w, T, D) {
    const H = gn.get(w), ne = new Image();
    Mt(H), H.coming = ne;
    const _e = new Promise((Me, We) => H.halt = We);
    H.edge = Wr(D), ne.alt = "", ne.draggable = !1, ne.src = jo(T, D), Ae++;
    try {
      const Me = ne.decode().catch((We) => {
        if (H.coming !== ne || mn || H.edge === Wr(1 / 0)) throw We;
        return H.edge = Wr(1 / 0), ne.src = jo(T), ne.decode();
      });
      await Promise.race([Me, _e]), H.coming === ne && ot(H, T, ne);
    } catch {
      H.coming === ne && (H.coming = null, H.sharp || (H.edge = 0, at.add(T)));
    }
    Je(w), Ae--, Ye(Oe.top, Oe.vh);
  }
  function ot(w, T, D) {
    w.sharp?.remove(), w.sharp = D, w.coming = null, w.img.after(D), Te.delete(T), Te.set(T, { img: D, edge: w.edge }), Te.size > ib && Te.delete(Te.keys().next().value);
  }
  function Mt(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ne(w) {
    w.sharp?.remove(), Mt(w), w.sharp = null, w.edge = 0;
  }
  function Je(w) {
    const T = gn.get(w), D = r[Number(w.dataset.index)];
    if (!D || !T.thumbed) return;
    const H = !T.sharp && w.classList.contains("backed") && d?.clear(D.s) && Ve(D, T);
    w.classList.toggle("loaded", !H);
  }
  let fe = null, we = 0;
  function Pe(w, T) {
    if (!d) return;
    const D = se === 0;
    if (clearTimeout(we), D || (we = setTimeout(() => {
      !J || He || (se = 0, Pe(pe(), window.innerHeight));
    }, ko)), fe && fe.tall === N && fe.still === D && fe.count === s.length && Math.abs(fe.top - w) < T / 4) return;
    fe = { top: w, tall: N, still: D, count: s.length };
    const ne = ge ? -1 : 1, _e = w + T / 2 + se * Uc * ne, [Me, We] = ge ? [Wc, Kc] : [Kc, Wc], rt = Ln(s, _e - T * (0.5 + Me), _e + T * (0.5 + We));
    if (!rt) return d.want([]);
    const nt = [];
    for (let Xt = rt[0]; Xt <= rt[1]; Xt++) {
      const aa = s[Xt], ua = (aa.top + aa.height / 2 - _e) * ne;
      nt.push({ row: aa, away: ua < 0 ? -ua * 2 : ua });
    }
    nt.sort((Xt, aa) => Xt.away - aa.away);
    const Rt = [];
    for (const { row: Xt } of nt)
      for (const { index: aa, w: ua } of ir(Xt, r, W, p))
        (Jl(Math.max(ua, Xt.height) * devicePixelRatio) || D && Rt.length < gb) && Rt.push(r[aa].s);
    d.want(Rt);
  }
  const Ue = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let lt = 0;
  function ct(w = pe()) {
    if (clearTimeout(lt), lt = 0, p === "plain" || !J || !d) return;
    const T = window.innerHeight, D = w - T / 2, H = Ln(s, D, D + T * 2);
    if (H)
      for (let ne = s[H[0]].from; ne < s[H[1]].to; ne++) {
        const _e = gn.get(l.get(ne));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(ne).classList.contains("backed");
        Ze(_e, se === 0 && !_e.kept && !Me && le.has(ne));
      }
  }
  let yt = 0, re = 0, se = 0, Oe = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: T }) {
    se < xo ? (ct(w), Ye(w, T)) : (d || Ye(w, T), clearTimeout(lt), lt = setTimeout(() => {
      se = 0, ct(), Ye();
    }, ko));
  }
  function ht(w, T, D, H, ne, _e) {
    let Me = l.get(w);
    const We = r[w];
    if ($e.delete(w)) {
      const rt = gn.get(Me);
      rt.w = H, rt.h = ne, rt.deck?.resize(H, ne), Me.classList.contains("loaded") || u.push(w);
    }
    if (!Me) {
      const rt = $s(p, We);
      Me = Ke(rt.length > 0), Me.dataset.index = String(w);
      const nt = gn.get(Me).img;
      ye(Me, We, rt, H, ne, _e), nt.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = _s(We.s), nt.complete && nt.naturalWidth && (gn.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Rt = d?.has(We.s) ?? !1;
      Me.classList.toggle("backed", Rt);
      const Xt = Ve(We, gn.get(Me)) ? Te.get(We.s) : null;
      Xt && !Xt.img.isConnected && Xt.edge >= Wr(Math.max(H, ne) * devicePixelRatio) && (gn.get(Me).edge = Xt.edge, ot(gn.get(Me), We.s, Xt.img)), Rt || u.push(w), a.fill && a.fill(Me, We), pt(Me), Me.isConnected || n.appendChild(Me), l.set(w, Me);
    }
    gn.get(Me).y = D, Me.style.width = H + "px", Me.style.height = ne + "px", Me.style.transform = "translate(" + T + "px," + D + "px)";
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
    ae = 0;
    const w = performance.now() + nb, T = [];
    for (const H of u) {
      const ne = l.get(H);
      ne && !ne.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, ne) => Number(le.has(ne)) - Number(le.has(H)));
    let D = 0;
    for (; D < T.length && performance.now() < w; ) {
      const H = T[D++];
      Ie(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(D)) u.push(H);
    u.length && (ae = requestAnimationFrame(dt));
  }
  const vt = /* @__PURE__ */ new Map(), xt = [];
  let gt = "";
  function Z(w, T) {
    const D = o.length ? Ln(o, w - T, w + T * 2) : null, H = D ? D.join() : "";
    if (H !== gt) {
      gt = H;
      for (const [ne, _e] of vt)
        D && ne >= D[0] && ne <= D[1] || (vt.delete(ne), _e.remove(), xt.push(_e));
      for (let ne = D?.[0] ?? 0; D && ne <= D[1]; ne++) {
        if (vt.has(ne)) continue;
        const _e = o[ne], Me = xt.pop() ?? a.makeHead();
        Me.dataset.head = String(ne), xe(Me, _e), n.appendChild(Me), vt.set(ne, Me);
      }
    }
  }
  function xe(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, T.part ? [] : be(T.at));
  }
  function Fe() {
    for (const w of vt.values())
      w.remove(), xt.push(w);
    vt.clear(), o.length = 0, gt = "";
  }
  function be(w) {
    let T = w + 1;
    for (; T < r.length && !Vl(r, T, S); ) T++;
    return r.slice(w, T);
  }
  let Le = 0;
  const $e = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Set();
  let Se = 0, Be = 0;
  function Ge(w, T, D) {
    cancelAnimationFrame(Se), Se = 0;
    const H = D ? 1 / 0 : performance.now() + eb, ne = s[w[0]].from, _e = s[w[1]].to, Me = [];
    for (const Vt of l.keys()) (Vt < ne || Vt >= _e) && Me.push(Vt);
    const We = [];
    for (let Vt = w[0]; Vt <= w[1]; Vt++) We.push(Vt);
    const rt = window.innerHeight, nt = (Vt) => Vt.top < T + rt && Vt.top + Vt.height > T, Rt = (Vt) => nt(Vt) ? 0 : Vt.top < T === ge ? 1 : 2;
    We.sort((Vt, R) => Rt(s[Vt]) - Rt(s[R]) || (ge ? R - Vt : Vt - R)), le.clear();
    for (const Vt of We) {
      if (!nt(s[Vt])) break;
      for (let R = s[Vt].from; R < s[Vt].to; R++) le.add(R);
    }
    let Xt = !1, aa = 0;
    const ua = !wt(T, rt);
    for (const Vt of We) {
      const R = s[Vt];
      if (!(!$e.size && l.has(R.from) && l.has(R.to - 1))) {
        if (!(ua && nt(R)) && H < 1 / 0 && (Xt = aa++ >= $_ || performance.now() > H))
          break;
        for (let he = R.from; he < R.to && Me.length; he++) {
          const Ce = Me.pop();
          me(Ce, l.get(Ce), !0);
        }
        et(R, nt(R));
      }
    }
    for (const Vt of c) Vt.remove();
    for (i.push(...c.splice(0)); Me.length && !(Xt ||= performance.now() > H); ) {
      const Vt = Me.pop();
      me(Vt, l.get(Vt));
    }
    Xt && (Se = requestAnimationFrame(() => tt())), u.length && !ae && (ae = requestAnimationFrame(dt));
  }
  function et(w, T) {
    for (const D of ir(w, r, W, p))
      ht(D.index, D.x, w.top + D.dy, D.w, w.height - D.dy, T);
  }
  function tt(w = !1) {
    if (!J || He) return;
    const T = window.innerHeight, D = window.scrollY, H = D - n.offsetTop, ne = performance.now();
    if (Oe = { top: H, vh: T }, D !== yt) {
      ge = D > 0 && D < yt;
      const nt = Math.max(1, ne - re);
      se += (Math.abs(D - yt) / nt - se) * (1 - Math.exp(-nt / rb)), yt = ue = D, re = ne;
    } else ne - re >= ko && (se = 0);
    d?.paint({
      rows: s,
      items: r,
      width: W,
      look: p,
      top: H,
      upward: ge,
      vh: T,
      whole: A,
      between: (nt, Rt) => Ln(s, nt, Rt)
    }), Pe(H, T), Z(H, T);
    const _e = wt(H, T), Me = _e ? Bc : ge ? Ml : Hc, We = _e ? Bc : ge ? Hc : Ml, rt = Ln(s, H - T * Me, H + T * (1 + We));
    if (rt) {
      if (D !== Le && (Le = D, wa = ge ? Math.max(0, s[rt[0]].from - Q_) : s[rt[0]].from), clearTimeout(Be), !w && se >= xo && _e) {
        clearTimeout(lt), Be = setTimeout(tt, ko);
        return;
      }
      se && mt(rt, T), Ge(rt, H, w), kt(rt, T), se || mt(rt, T), De(Oe);
    }
  }
  const st = /* @__PURE__ */ new Map();
  function kt(w, T) {
    if (d || !a.readAhead || se < xo) return;
    const D = ge ? -1 : 1, H = Math.min(se * cb, T * ub), ne = s[ge ? w[0] : w[1]];
    for (let _e = (ge ? w[0] : w[1]) + D; s[_e] && !(Math.abs(s[_e].top - ne.top) > H); _e += D)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: We } = r[Me];
        if (st.has(We)) continue;
        const rt = new Image();
        rt.fetchPriority = "low", rt.src = _s(We), st.set(We, rt);
      }
    for (const [_e, Me] of st) {
      if (st.size <= db) break;
      Me.complete || Me.removeAttribute("src"), st.delete(_e);
    }
  }
  let ft = -1;
  function it(w) {
    const T = w - w % gs;
    return r.slice(T, T + gs).flatMap((D) => $s(p, D).map(({ s: H }) => H));
  }
  function mt(w, T) {
    if (d || !a.readAhead || p === "plain") return;
    const D = ge ? w[0] : w[1];
    if (D === ft) return;
    ft = D;
    const H = (nt) => {
      const [Rt, Xt] = Ln(s, Oe.top - T * nt, Oe.top + T * (1 + nt)) ?? w;
      return [Math.floor(s[Rt].from / gs), Math.ceil(s[Xt].to / gs)];
    }, [ne, _e] = H(fb), Me = H(hb), We = Math.floor(s[D].from / gs), rt = [];
    for (let nt = ne; nt < _e; nt++) {
      const Rt = (nt - We) * (ge ? -1 : 1);
      rt.push({ k: nt, away: Rt < 0 ? -Rt * 2 : Rt, close: nt >= Me[0] && nt < Me[1] });
    }
    rt.sort((nt, Rt) => nt.away - Rt.away), rt.length = Math.min(rt.length, vb), g.ahead(rt.map(({ k: nt, close: Rt }) => ({ list: it(nt * gs), close: Rt })), se > 0);
  }
  function wt(w, T) {
    const D = d && Ln(s, w, w + T);
    if (!D) return !1;
    const H = s[D[0]].from, ne = s[D[1]].to;
    let _e = 0;
    for (let Me = H; Me < ne; Me++) d.has(r[Me].s) || _e++;
    return _e <= (ne - H) * 0.1;
  }
  function Et(w = pe()) {
    return W <= 0 || !J ? !1 : A - (w + window.innerHeight) < Fc;
  }
  function Yt() {
    return a.readAhead && J && W > 0 && !K() && r.length < Z_;
  }
  function It() {
    Yt() ? At(!0) : d ? d.load() : Qt();
  }
  function Qt() {
    for (let w = 0; w < jc; w++) qn();
  }
  let $t = Promise.resolve();
  function At(w = !1) {
    return U || K() || te || (U = !0, $t = Oa(w)), $t;
  }
  function nn(w) {
    typeof w.stacks == "number" ? (F = w.stacks, I = typeof w.total == "number" ? w.total : null, E = w.stacked ?? null) : typeof w.total == "number" && (F = w.total);
  }
  function Gn(w, T) {
    z === null && (b = w.parts ?? null), ke(w.photos), z = w.next, B = z === null, nn(w), Ee(K()), d?.spoil(), tt(), d?.load(), X({ loading: !T, count: r.length, exhausted: K(), total: F, tiles: I, stacked: E });
  }
  async function Gt() {
    const w = j, T = V;
    let D = !1;
    X({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (w !== j) return;
      const ne = [];
      zo(ne, H.photos, 0, W, H.next === null, p, T.order, T.beside, N);
      const _e = ne.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Me = H.photos.slice(0, ne[_e < 0 ? ne.length - 1 : _e]?.to ?? 0);
      if (await kn(Me, T.pictures), w !== j) return;
      Hn(T.order, T.beside), Gn(H, !1);
    } catch (H) {
      if (D = !0, w !== j) return;
      Hn(T.order, T.beside), X({ error: String(H) });
    } finally {
      w === j && (U = !1, X({ loading: !1, count: r.length, exhausted: K(), total: F, tiles: I, stacked: E }), !D && !K() && Et() ? At() : D || It());
    }
  }
  function kn(w, T) {
    const D = w.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const ne = new Image();
      return T.push(ne), ne.fetchPriority = "high", ne.src = _s(H), ne.decode().catch(() => {
      });
    });
    return d || D.push(g.ready(w.flatMap((H) => $s(p, H).map(({ s: ne }) => ne)))), Promise.race([Promise.all(D), new Promise((H) => setTimeout(H, J_))]);
  }
  function Hn(w, T) {
    V = null, ka(), S = w, P = T;
    for (const [D, H] of Array.from(l)) me(D, H);
    g.ahead([]), ft = -1, r.length = 0, m.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, Fe(), u.length = 0, h = 0, A = 0, Fn = xa = null, z = null, F = null, I = null, E = null, B = !1, n.style.height = "0px", d?.spoil(), ue = 0, J && window.scrollTo(0, 0);
  }
  async function Oa(w) {
    const T = j;
    let D = !1;
    X({ loading: !w, count: r.length, exhausted: K(), total: F, tiles: I, stacked: E });
    try {
      do {
        const H = await a.fetchPage(z);
        if (T !== j) return;
        Gn(H, w);
      } while (!K() && Et());
    } catch (H) {
      D = !0, T === j && X({ error: String(H) });
    } finally {
      T === j && (U = !1, X({ loading: !1, count: r.length, exhausted: K(), total: F, tiles: I, stacked: E }), D || It());
    }
  }
  function la() {
    m.length && (Zn(), k = zn(m[0]), ke(m.splice(0)), Ee(K()), d?.spoil(), tt(), X({ count: r.length, exhausted: K() }), Et() ? At() : It());
  }
  const Ca = /* @__PURE__ */ new Set();
  let Xn = 0, wa = 0;
  function as(w) {
    for (let T = 0; T < r.length; T++) {
      wa >= r.length && (wa = 0);
      const D = w(r[wa]);
      if (D) return D;
      wa++;
    }
    return null;
  }
  const Ds = () => as(({ s: w }) => Ca.has(w) || d?.has(w) ? null : w);
  function Or(w) {
    const T = /* @__PURE__ */ new Set(), D = ({ s: _e }) => !T.has(_e) && !d.asked(_e), H = (_e) => D(_e) ? _e.s : null, ne = (_e) => $s(p, _e).find(D)?.s;
    for (const _e of [H, ne])
      for (let Me; T.size < w && (Me = as(_e)); ) T.add(Me);
    return [...T];
  }
  async function qn() {
    if (!a.readAhead || a.sparing || Xn >= jc) return;
    Xn++;
    let w = 0;
    for (let T; J && !U && w < 3 && (T = Ds()) !== null; ) {
      Ca.add(T);
      try {
        await (await fetch(_s(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Ca.delete(T), await new Promise((D) => setTimeout(D, 1e3));
      }
    }
    Xn--;
  }
  let hr = 0;
  function vr() {
    J && (ue = window.scrollY, !hr && (hr = requestAnimationFrame(() => {
      hr = 0;
      const w = pe();
      tt(), Ut && qe(), Et(w) && At();
    })));
  }
  let Fn = null;
  function gr() {
    const w = Ln(s, pe(), pe() + window.innerHeight), T = [];
    if (w)
      for (const D of s.slice(w[0], w[1] + 1))
        for (let H = D.from; H < D.to; H++)
          T.push({ id: r[H].id, at: H, offset: D.top - pe() });
    return T;
  }
  function Cr() {
    if (Fn?.y === window.scrollY) return [Fn.anchor];
    const w = gr(), T = w.filter((D) => D.offset >= n.offsetTop);
    return T.length ? T : w;
  }
  function ya(w, T = null) {
    ka(), xa = fe = null;
    const D = T ?? gr(), H = !d && !w && p === x;
    x = p;
    for (const [We, rt] of Array.from(l))
      H && !rt.classList.contains("backed") ? $e.add(We) : me(We, rt);
    s.length = 0, Fe(), u.length = 0, h = 0, A = 0, d?.spoil();
    const ne = D.find((We) => We.offset >= n.offsetTop) ?? D[0];
    let _e = Fn && Fn.y === window.scrollY ? Fn.anchor : ne;
    if (w) {
      w();
      const We = new Map(r.flatMap((nt, Rt) => (nt.m ?? [nt]).map((Xt) => [Xt.id, Rt]))), rt = D.filter((nt) => We.has(nt.id)).map((nt) => ({ ...nt, at: We.get(nt.id), by: Math.abs(We.get(nt.id) - nt.at) }));
      _e = rt.reduce((nt, Rt) => Rt.by < nt.by ? Rt : nt, rt[0]);
    }
    Ee(K());
    const Me = _e && s.find((We) => We.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), Fn = { anchor: _e, y: window.scrollY }) : Fn = null, tt(!0);
    for (const We of $e) me(We, l.get(We));
    a.laid?.(), Et() && At();
  }
  let He = null, xa = null;
  const Fs = () => J && d !== null && wt(pe(), window.innerHeight);
  function Lr(w, T) {
    const D = w.rows.find((H) => H.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : D.top + D.height / 2, w;
  }
  function pr(w) {
    const T = -Ka(w), D = Ln(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = w.rows[D[0]], { to: ne } = w.rows[D[1]];
    return (_e) => G_(Vn(_e).rows, H, ne);
  }
  function Vn(w) {
    let T = He.views.get(w);
    if (T) return T;
    T = w === He.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= zo(T.rows, r, 0, W, K(), p, S, P, w);
    const D = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: W, look: p, whole: D.top + D.height + xn }), He.views.set(w, Lr(T, He.anchor)), T;
  }
  function Nr() {
    const w = window.scrollY;
    if (!He && xa?.y === w) return xa.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [D] = Ln(s, pe() + T, pe() + T), H = (_e) => Math.abs(_e.x + _e.w / 2 - W / 2), { index: ne } = ir(s[D], r, W, p).reduce((_e, Me) => H(Me) < H(_e) ? Me : _e);
    return { at: ne, y: s[D].top + s[D].height / 2 - pe() };
  }
  function rs(w) {
    const T = performance.now();
    if (!He) {
      const D = Nr(), H = n.offsetTop;
      He = {
        began: N,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: D,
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
      }, He.a = Vn(N), clearTimeout(Be), clearTimeout(lt), cancelAnimationFrame(Se);
    }
    He.dragged = T - He.since < Yc, He.since = T, O = w, N = ks(w);
  }
  const Ka = (w) => W_({
    middle: w.middle,
    y: He.anchor.y,
    whole: w.whole,
    head: He.head,
    foot: K() ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ss(w) {
    const T = He.dragged && w - He.since < Yc;
    let D = T ? O : N;
    if (He.b && !T) {
      const { a: { size: H }, b: { size: ne } } = He;
      if (D > Math.min(H, ne) && D < Math.max(H, ne)) {
        const _e = pr(He.a);
        D = Ic(_e(N), _e(H), _e(ne)) < 0.5 ? H : ne;
      }
    }
    for (Object.assign(He, Y_(He, D, Math.min(40, w - He.then), T), { then: w }); ; ) {
      if (!He.b) {
        const { size: ne, a: _e } = He;
        if (ne === _e.size) return 0;
        const Me = ne > _e.size ? Math.max(ne, D) : Math.min(ne, D), We = Nc(_e.size, Me, T ? pr(_e) : null);
        if (We === null) return 0;
        He.b = Vn(We);
      }
      const H = Ic(He.size, He.a.size, He.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function Ir() {
    const w = performance.now(), T = window.innerHeight, D = window.scrollY;
    if (Math.abs(D - He.y) > T) {
      He.anchor = Nr();
      for (const Rt of He.views.values()) Lr(Rt, He.anchor);
      He.near = He.ahead = null;
    } else D !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (D - He.y) });
    He.y = D;
    const H = ss(w), { a: ne } = He, _e = He.b ?? ne, Me = [ne, _e].map(Ka), We = (Rt) => Rt?.a === ne && Rt.b === _e && Rt.spans.every(([Xt, aa], ua) => -Me[ua] >= Xt && T - Me[ua] <= aa);
    We(He.near) ? He.b && Fr(T) : (He.near = We(He.ahead) ? He.ahead : Dr(ne, _e, T), He.ahead = null, Ga(He.near, T), js());
    const { near: rt } = He, nt = D - He.head;
    n.classList.add("zooming"), d.glide(rt, Me.map((Rt, Xt) => Rt + rt.down[Xt]), H, { width: W, top: nt, vh: T }), mr(Me, H, nt), !He.b && He.size === N && w - He.since > ob ? Br() : He.frame = requestAnimationFrame(Ir);
  }
  function Dr(w, T, D) {
    const H = D * 0.4, ne = [w, T].map(Ka).map((We) => [-We - H, D - We + H]), _e = K_(w, T, ne[0], ne[1]), Me = jr(T, 1, _e);
    return w !== T && Me.push(...jr(w, 0, _e)), { a: w, b: T, near: _e, items: r, look: p, down: ne.map(([We]) => We), spans: ne, signs: Me };
  }
  function Ga(w, T) {
    const [{ down: D }, H] = [w, T / 2 + T * 0.4], ne = [];
    for (const { index: _e, a: Me, b: We } of w.near)
      Jl(Math.max(Me.w, Me.h, We.w, We.h) * devicePixelRatio) && ne.push({ s: r[_e].s, away: Math.abs(We.y + We.h / 2 - D[1] - H) });
    fe = null, d.want(ne.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function Fr(w) {
    if (He.ahead) return;
    const { a: T, b: D } = He, H = D.size > T.size ? 1 / 0 : 0;
    let ne = !1;
    const _e = pr(D), Me = Nc(D.size, H, (We) => He.views.has(We) ? _e(We) : ne ? H : (ne = !0, _e(We)));
    Me !== null && !ne && (He.ahead = Dr(D, Vn(Me), w));
  }
  function js() {
    for (const { el: w } of He.signs) w.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: w }) => w));
  }
  function jr(w, T, D) {
    const H = /* @__PURE__ */ new Map();
    for (const rt of D)
      (T ? rt.only >= 0 : rt.only < 0) && H.set(rt.index, rt);
    const ne = [];
    if (!H.size) return ne;
    const _e = Math.max(...H.keys()), Me = Math.min(...H.keys()), We = w.rows.filter((rt) => rt.to > Me && rt.from <= _e);
    for (const rt of We.flatMap((nt) => ml(nt, r, W, p))) {
      const nt = H.get(rt.at);
      if (!nt) continue;
      const Rt = a.makeHead();
      Rt.classList.add("adrift"), xe(Rt, rt);
      const Xt = T ? nt.b : nt.a;
      rt.part && (Rt.style.width = rt.w + "px"), ne.push({ el: Rt, box: nt, right: rt.x - Xt.x, down: rt.top - Xt.top });
    }
    return ne;
  }
  function mr(w, T, D) {
    for (const { el: H, box: ne, right: _e, down: Me } of He.signs) {
      const We = ne.a.top + w[0], rt = ne.a.x + (ne.b.x - ne.a.x) * T + _e, nt = We + (ne.b.top + w[1] - We) * T + Me + D;
      H.style.transform = "translate(" + rt.toFixed(2) + "px," + nt.toFixed(2) + "px)", ne.only && (H.style.opacity = U_(ne.only, T).toFixed(3));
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
    const { a: w, anchor: T } = He, D = Math.round(He.head - Ka(w));
    if (ka(), w.rows !== s) {
      for (const [H, ne] of Array.from(l)) me(H, ne);
      Fe(), u.length = 0, s.length = 0;
      for (const H of w.rows) {
        s.push(H);
        for (const ne of ml(H, r, W, p)) o.push(ne);
      }
      h = w.packed, A = w.whole, Ee(K());
    }
    if (Fn = null, !J) {
      ue = D;
      return;
    }
    window.scrollY !== D && window.scrollTo(0, D), yt = ue = window.scrollY, re = performance.now(), se = 0, xa = { anchor: T, y: window.scrollY }, tt(), a.laid?.(), Et() && At();
  }
  function Zn() {
    He && (He.a = Vn(N), Br());
  }
  async function _r() {
    const w = ++j;
    U = !0, X({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const We = Ln(s, pe(), pe() + window.innerHeight * (1 + Ml));
      return We ? s[We[1]].to : 0;
    }, D = [], H = /* @__PURE__ */ new Map(), ne = () => {
      if (!te || window.scrollY <= 0) return D.length >= T();
      const We = Cr(), rt = We.filter((nt) => H.has(nt.id)).map((nt) => H.get(nt.id));
      return rt.length * 2 > We.length && D.length >= Math.max(...rt) + 2 * gr().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const rt = await a.fetchPage(_e);
        if (w !== j) return;
        _e === null && (b = rt.parts ?? null);
        for (const nt of rt.photos) {
          if (te) for (const Rt of nt.m ?? [nt]) H.set(Rt.id, D.length);
          D.push(nt);
        }
        _e = rt.next, nn(rt);
      } while (_e !== null && !ne());
      const We = te ? Cr() : null;
      te = !1, U = !1, z = _e, B = _e === null, ya(() => {
        r.length = 0, m.length = 0, ke(D);
      }, We);
    } catch (We) {
      Me = !0, w === j && X({ error: String(We) });
    } finally {
      w === j && (Me && (U = !1), X({ loading: !1, count: r.length, exhausted: K(), total: F, tiles: I, stacked: E }), Me || It());
    }
  }
  function Xa() {
    if (!J) return;
    const w = n.clientWidth;
    w === W || w <= 0 || (W = w, ya());
  }
  let Va = !1, Ut = null, Jn = 0, Cn = null, ia = !1;
  function ee(w, T) {
    const D = n.getBoundingClientRect();
    return { x: w - D.left, y: T - D.top };
  }
  function ze(w) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", n.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = w.right - w.left + "px", Cn.style.height = w.bottom - w.top + "px", Cn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function qe() {
    if (!Ut) return;
    const { x: w, y: T } = ee(Ut.cx, Ut.cy);
    if (!Ut.live) {
      if (Math.abs(w - Ut.ax) < qc && Math.abs(T - Ut.ay) < qc) return;
      Ut.live = !0, a.sweepStart(Ut.index === null ? null : r[Ut.index], Ut.index);
    }
    const D = {
      left: Math.min(Ut.ax, w),
      right: Math.max(Ut.ax, w),
      top: Math.min(Ut.ay, T),
      bottom: Math.max(Ut.ay, T)
    };
    ze(D), a.sweepMove(_l(s, r, W, D, p).map((H) => r[H]));
  }
  function Tt(w) {
    if (Zn(), ia = !1, !Va || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: D } = ee(w.clientX, w.clientY), ne = _l(s, r, W, { left: T, top: D, right: T, bottom: D }, p);
    Ut = {
      ax: T,
      ay: D,
      cx: w.clientX,
      cy: w.clientY,
      index: ne.length ? ne[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ot), window.addEventListener("pointerup", Ht), window.addEventListener("pointercancel", Ht);
  }
  function Ot(w) {
    Ut && (Ut.cx = w.clientX, Ut.cy = w.clientY, !Jn && (Jn = requestAnimationFrame(() => {
      Jn = 0, qe();
    })));
  }
  function Ht(w) {
    if (!Ut) return;
    window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Ht), window.removeEventListener("pointercancel", Ht), cancelAnimationFrame(Jn), Jn = 0, Ut.cx = w.clientX, Ut.cy = w.clientY, qe();
    const T = Ut.live;
    Ut = null, Cn && (Cn.hidden = !0), T && (ia = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Tt);
  function an(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: D, y: H } = ee(w.clientX, w.clientY), [ne] = _l(s, r, W, { left: D, top: H, right: D, bottom: H }, p);
    return ne === void 0 ? null : (tt(!0), l.get(ne) ?? null);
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
    const D = an(w);
    if (!D || !n.contains(D)) return;
    const H = Number(D.dataset.index), ne = r[H];
    ne && a.activate && a.activate(ne, w, D, H);
  }
  n.addEventListener("click", jn);
  let Za = null;
  const br = matchMedia("(prefers-reduced-motion: reduce)");
  function Qn(w) {
    const T = gn.get(w.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const D = w.type === "pointerover" && w.pointerType === "mouse" && !br.matches ? T?.deck : null;
    D !== Za && (Za?.open(!1), D?.open(!0), Za = D);
  }
  n.addEventListener("pointerover", Qn), n.addEventListener("pointerleave", Qn);
  const rn = new MutationObserver(g.redraw);
  rn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function dn(w) {
    const T = a.menu && an(w);
    if (!T) return;
    const D = Number(T.dataset.index);
    r[D] && a.menu(r[D], w, T, D);
  }
  n.addEventListener("contextmenu", dn), window.addEventListener("scroll", vr, { passive: !0 });
  let Sn = 0;
  const Ja = new ResizeObserver(() => {
    clearTimeout(Sn), Sn = setTimeout(Xa, 100);
  });
  Ja.observe(n);
  const os = new IntersectionObserver(
    (w) => {
      J && w.some((T) => T.isIntersecting) && At();
    },
    { rootMargin: "0px 0px " + Fc + "px 0px" }
  );
  os.observe(t);
  let ls = 3, is = 0;
  function ca() {
    !a.readAhead || a.sparing || ls-- <= 0 || (fe = null, d = O_(n, {
      next: (w) => J ? Or(w) : [],
      colour: je,
      arrived: () => {
        d.freshen() && tt();
      },
      idle: Qt,
      lost: () => {
        d = null, ka(), ya(), It(), is = setTimeout(() => {
          ca(), It();
        }, tb);
      }
    }));
  }
  return W = n.clientWidth, At(), ca(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      j++, te = !1;
      for (const D of V?.pictures ?? []) D.complete || D.removeAttribute("src");
      if (a.readAhead && r.length) {
        V = { order: w, beside: T, pictures: [] }, U = !0, $t = Gt();
        return;
      }
      U = !1, Hn(w, T), tt(), At();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== F && (F = T, de(), X({ total: F }));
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
    setLook(w, T = O, D = S, H = P) {
      V && (Object.assign(V, { order: D, beside: H }), [D, H] = [S, P]);
      const ne = w === p && D === S && H === P;
      if (!(ne && T === O)) {
        if (ne && (He || Fs())) {
          rs(T);
          return;
        }
        p = w, O = T, N = ks(T), S = D, P = H, W = n.clientWidth, ya(), It();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== J && (J = w, Zn(), clearTimeout(lt), w && (window.scrollTo(0, ue), Xa(), tt(!0), Y ? this.refresh() : Et() ? At() : It()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Y = !J, Y ? Promise.resolve() : (V ? this.reset(V.order, V.beside) : $t = _r(), $t);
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
      const T = (H) => H.id === w || H.m?.some((ne) => ne.id === w);
      let D = 0;
      for (; ; ) {
        for (; D < r.length; D++) if (T(r[D])) return D;
        if (m.length) {
          la();
          continue;
        }
        if (B) return -1;
        const H = r.length;
        if (await At(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      He && (Zn(), tt(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), sb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Zn(); w >= h && !K(); ) {
        const ne = h;
        if (await At(), h === ne) break;
      }
      const T = s.find((ne) => ne.to > w);
      if (!T) return null;
      const D = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - D)), tt(!0);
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
      const T = j, D = zr(r, w, S);
      let H = w;
      for (; !Vl(r, H, S); ) H--;
      for (; ; ) {
        const ne = be(H), _e = r.length;
        if (K() || H + ne.length < _e - Ti) return { from: H, day: D, items: ne };
        if (await At(), T !== j || r.length === _e) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      j++, J = !1, n.removeEventListener("click", jn), n.removeEventListener("pointerover", Qn), n.removeEventListener("pointerleave", Qn), rn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", dn), clearTimeout(lt), n.removeEventListener("pointerdown", Tt), window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Ht), window.removeEventListener("pointercancel", Ht), window.removeEventListener("scroll", vr), Ja.disconnect(), os.disconnect(), clearTimeout(Sn), clearTimeout(Be), clearTimeout(is), cancelAnimationFrame(Se), cancelAnimationFrame(ae), ka(), d?.destroy(), cancelAnimationFrame(Jn), Cn?.remove();
    }
  };
}
var bb = /* @__PURE__ */ M("<small> </small>"), wb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), yb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Gc(n, t) {
  Lt(t, !0);
  let a = oe(t, "key", 3, ""), r = oe(t, "grouped", 3, ""), s = oe(t, "total", 3, null), o = oe(t, "triage", 3, !1), l = oe(t, "look", 3, "plain"), i = oe(t, "tall", 3, Is), c = oe(t, "active", 3, !0), u = oe(t, "dated", 3, null), d = oe(t, "dates", 3, "above"), g = oe(t, "excludedDirs", 19, () => []), h = oe(t, "selecting", 3, !1), m = oe(t, "selectedKeys", 19, () => []), k = oe(t, "onActivate", 3, () => {
  }), b = oe(t, "onMenu", 3, null), p = oe(t, "onDay", 3, () => {
  }), x = oe(t, "onOverride", 3, async () => null), S = oe(t, "onExcludeFolder", 3, () => {
  }), P = oe(t, "onState", 3, () => {
  }), O = oe(t, "onSweepStart", 3, () => {
  }), N = oe(t, "onSweepMove", 3, () => {
  }), A = oe(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(null), I = /* @__PURE__ */ Q(null), E = null, B = "", U = "";
  const W = /* @__PURE__ */ q(() => new Set(m())), j = { null: "exclude", exclude: "include", include: "clear" };
  function ae(Z) {
    const xe = Z.toLowerCase().startsWith(zs.toLowerCase()) ? Z.slice(zs.length + 1) : Z;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function X(Z) {
    const xe = document.createElement("div");
    xe.className = "tile-path", Z.appendChild(xe);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", Z.appendChild(Fe);
    const be = document.createElement("button");
    be.className = "dirchip", be.type = "button", be.textContent = "Exclude folder", Z.appendChild(be);
  }
  function J(Z, xe) {
    const Fe = Z.querySelector(".tile-path");
    Fe && (Fe.textContent = xe.p ? ae(xe.p) : "");
    const be = Z.querySelector(".dirchip");
    if (be) {
      const $e = dd(xe.p ?? ""), le = $e !== "" && Mi(g(), $e);
      be.hidden = $e === "", be.disabled = le, be.dataset.state = le ? "exclude" : "none", be.title = le ? `Already excluded: ${$e}` : `Exclude everything in ${$e}, subfolders too`;
    }
    const Le = Z.querySelector(".chip");
    Le && (Le.dataset.state = xe.o || "none", Le.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", Le.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ue = /* @__PURE__ */ q(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ q(() => d() === "beside"), Y = r_();
  let V = !0, te = !1;
  function K() {
    if (V && e(z).clientWidth > 0) {
      const Z = ks(i());
      Y.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), te, e(ue), e(ge), Z), V = !1;
    }
    return Y;
  }
  const ke = (Z) => c() ? K().dayAt(Z) : void 0;
  let Ee = /* @__PURE__ */ Q(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ie() {
    V = !0, e(ue) && requestIdleCallback(() => {
      e(z) && e(ue) && _(Ee, K() && te ? Y.months() : []);
    });
  }
  let de = null;
  function pe(Z) {
    const xe = Z.target.closest(".tile");
    if (!xe || Z.ctrlKey || Z.altKey || Z.metaKey) return;
    const Fe = Number(xe.dataset.index);
    if (Z.key === "Tab" && Z.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (Z.key === "Enter" || Z.key === " " && h()) {
      Z.preventDefault(), Z.repeat || k()(E.at(Fe).item, xe, Fe, Z.shiftKey);
      return;
    }
    const be = K().step(Fe, Z.key, window.innerHeight - e(z).offsetTop, de);
    be && (Z.preventDefault(), de = be.goal, be.at !== Fe && Ke(be.at));
  }
  async function Ke(Z) {
    me(Z), E.at(Z).tile || await E.walkTo(Z), E.focus(Z);
  }
  function me(Z) {
    const { top: xe, height: Fe, lead: be } = Y.rowOf(Z), Le = xe - be, $e = Fe + be, le = h() ? 78 : 14, Se = Le + $e + e(z).offsetTop + le - window.innerHeight;
    window.scrollY > Le ? window.scrollTo(0, Le) : window.scrollY < Se && window.scrollTo(0, Se);
  }
  function Re() {
    E.finishZoom();
    const Z = K().firstBelow(window.scrollY);
    Z >= 0 && Ke(Z);
  }
  function ce(Z) {
    const xe = Z.target.closest(".tile"), Fe = xe && E.at(Number(xe.dataset.index)).item;
    if (!Fe) return;
    const be = Fe.d ? lr(Fe.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Fe.n > 1 ? `${be}, stack of ${Fe.n}` : be);
  }
  function ye() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Re), e(z).addEventListener("keydown", pe), e(z).addEventListener("pointerdown", () => de = null), e(z).addEventListener("focusin", ce);
  }
  function Ze(Z) {
    const xe = document.createElement("span");
    xe.className = "tick", Z.appendChild(xe);
  }
  function at(Z, xe) {
    Z.dataset.selected = e(W).has(Ko(xe)) ? "on" : "off";
  }
  function Te() {
    const Z = document.createElement("div");
    Z.className = "day", Z.setAttribute("role", "heading"), Z.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, Z.append(xe, Fe), Z;
  }
  function Ae(Z, xe, Fe, be) {
    const Le = Gh(xe, Fe);
    Z.replaceChildren(...["date", "weekday", "month", "year"].map(($e) => {
      const le = document.createElement("span");
      return le.className = $e, le.textContent = Le[$e], le;
    })), Z.classList.toggle("first", Fe), Z.classList.toggle("leads", be);
  }
  let Ve = /* @__PURE__ */ Q(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ Q(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ut(Z, xe) {
    const Fe = e(Ye).find(($e) => $e.t === xe), be = document.createElement("strong");
    be.textContent = Fe?.title ?? "";
    const Le = document.createElement("span");
    Le.textContent = Fe?.about ?? "", Z.replaceChildren(be, ` ${Fe?.photos.toLocaleString() ?? ""}`, Le), Z.title = "";
  }
  function ot(Z, { day: xe, month: Fe, w: be, beside: Le, leads: $e, part: le = 0 }, Se) {
    Z.classList.toggle("beside", Le === !0), Z.classList.toggle("part", le > 0);
    const [Be, Ge] = Z.children;
    if (Be.disabled = le > 0, le) return ut(Be, le);
    Le ? Ae(Be, xe, Fe, $e) : Be.replaceChildren(...Xh(xe, Fe, be).flatMap(([kt, ft], it) => {
      const mt = document.createElement("strong");
      return mt.textContent = kt, [it ? " · " : "", mt, ft && " " + ft];
    }));
    const et = xe ? lr(xe) : "No date";
    Be.title = h() || !xe ? "" : `See only ${et}`;
    const tt = h() ? Se.filter((kt) => e(W).has(Ko(kt))).length : 0, st = tt ? tt === Se.length ? "all" : "some" : "none";
    Ge.dataset.state = st, Ge.title = st === "all" ? "Deselect the whole day" : "Select the whole day", Ge.setAttribute("aria-label", `Select the whole day, ${et}`), Ge.setAttribute("aria-pressed", st === "some" ? "mixed" : String(st === "all"));
  }
  hn(() => (E = _b(e(z), e(F), {
    fetchPage: (Z) => t.fetchPage(Z),
    thumbHash: xi,
    average: Fv,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? X : Ze,
    fill: o() ? J : at,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(ue)),
    beside: fn(() => e(ge)),
    folded: (Z, xe) => {
      _(Ve, Z, !0), _(Ye, xe ?? []);
    },
    makeHead: Te,
    fillHead: ot,
    head: ({ day: Z, at: xe, part: Fe }, be) => {
      !Fe && be.target.closest(".day-all, .day-name") && p()(Z, xe);
    },
    laid: ie,
    menu: b() ? (Z, xe, Fe, be) => {
      xe.preventDefault(), b()(Z, Fe, be, xe.clientX, xe.clientY);
    } : null,
    onState: (Z) => {
      te = Z.exhausted ?? te, ie(), P()(Z);
    },
    sweepStart: (Z, xe) => O()(Z, xe),
    sweepMove: (Z) => N()(Z),
    sweepEnd: () => A()(),
    activate: async (Z, xe, Fe, be) => {
      if (xe.target.closest(".dirchip")) {
        S()(Z);
        return;
      }
      if (!xe.target.closest(".chip")) {
        k()(Z, Fe, be, xe.shiftKey);
        return;
      }
      const Le = j[Z.o ?? "null"];
      Z.o = await x()(Z, Le), J(Fe, Z);
    }
  }), B = a(), U = r(), E.setSweeping(h()), E.setActive(c()), o() || ye(), () => E?.destroy())), Pt(() => {
    E?.setSweeping(h());
  }), Pt(() => {
    const Z = a(), xe = r(), Fe = s(), be = c(), Le = l(), $e = i(), le = e(ue), Se = e(ge);
    E && (E.setActive(be), be && (V = !0, Z !== B ? (B = Z, _(Ee, []), E.setLook(Le, $e), E.reset(le, Se)) : (E.setLook(Le, $e, le, Se), xe !== U && E.regroup()), U = xe, Fe !== null && E.setTotal(Fe)));
  });
  function Mt() {
    E?.finishZoom();
  }
  function Ne(Z) {
    return E?.walkTo(Z);
  }
  function Je() {
    return E?.refresh();
  }
  function fe(Z) {
    return E?.at(Z);
  }
  function we(Z) {
    E?.focus(Z);
  }
  async function Pe(Z) {
    return await E?.indexOf(Z) ?? -1;
  }
  function Ue(Z) {
    E?.flash(Z);
  }
  function lt(Z, xe) {
    return E?.itemsBetween(Z, xe) ?? [];
  }
  async function ct(Z) {
    return await E?.dayAround(Z) ?? { from: Z, day: null, items: [] };
  }
  let yt = "";
  Pt(() => {
    const Z = g().join(`
`);
    !E || Z === yt || (yt = Z, E.refill());
  });
  let re = null, se = !1;
  Pt(() => {
    const Z = m(), xe = h();
    !E || Z === re && xe === se || (re = Z, se = xe, E.refill());
  });
  var Oe = {
    finishZoom: Mt,
    walkTo: Ne,
    refresh: Je,
    tileAt: fe,
    focusTile: we,
    indexOf: Pe,
    flash: Ue,
    itemsBetween: lt,
    dayAround: ct
  }, De = yb();
  zt("resize", ln, () => V = !0);
  var ht = Qe(De);
  {
    var pt = (Z) => {
      {
        let xe = /* @__PURE__ */ q(() => !c());
        u_(Z, {
          dayAt: ke,
          get months() {
            return e(Ee);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    G(ht, (Z) => {
      e(ue) && Z(pt);
    });
  }
  var je = v(ht, 2);
  In(je, (Z) => _(I, Z), () => e(I));
  var Ie = v(je, 2);
  let dt;
  var vt = f(Ie);
  In(vt, (Z) => _(F, Z), () => e(F)), In(Ie, (Z) => _(z, Z), () => e(z));
  var xt = v(Ie, 2);
  {
    var gt = (Z) => {
      const xe = /* @__PURE__ */ q(() => e(Ye).find((st) => st.t === e(Ve))), Fe = /* @__PURE__ */ q(() => e(Ye).filter((st) => st.t > e(Ve)));
      var be = wb(), Le = f(be), $e = f(Le), le = v($e), Se = f(le), Be = v(Le, 2), Ge = f(Be), et = v(Be, 2);
      {
        var tt = (st) => {
          var kt = bb(), ft = f(kt);
          C((it) => L(ft, `Then ${it ?? ""}`), [
            () => e(Fe).map((it) => `${it.photos.toLocaleString()} ${it.title.toLowerCase()}`).join(", ")
          ]), y(st, kt);
        };
        G(et, (st) => {
          e(Fe).length && st(tt);
        });
      }
      C(
        (st, kt) => {
          L($e, `Show ${st ?? ""} more: `), L(Se, kt), L(Ge, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), $("click", Le, () => E.unfold()), y(Z, be);
    };
    G(xt, (Z) => {
      e(Ve) !== null && c() && Z(gt);
    });
  }
  return C(() => {
    ve(je, "hidden", !c()), dt = Xe(Ie, 1, "canvas", null, dt, { selecting: h() }), ve(Ie, "hidden", !c());
  }), y(n, De), Nt(Oe);
}
jt(["click"]);
const Od = "photos.stack", Xc = { on: !0, level: null };
function xb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...Xc };
  }
  return t === null || typeof t != "object" ? { ...Xc } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function kb() {
  return xb(localStorage.getItem(Od));
}
function Vc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Od, JSON.stringify(a)), a;
}
function Sb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function El(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Mb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Eb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Tb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ab = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Rb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Pb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), zb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Ob = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Cb = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Lb(n, t) {
  Lt(t, !0);
  let a = oe(t, "rows", 19, () => []), r = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), o = oe(t, "picked", 3, null), l = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(k) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === k.key)?.term;
    return b ? Yo(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : fd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = ta(), h = Qe(g);
  {
    var m = (k) => {
      var b = Cb(), p = f(b), x = f(p), S = f(x);
      {
        var P = (I) => {
          var E = Mb();
          y(I, E);
        };
        G(S, (I) => {
          e(i) && I(P);
        });
      }
      var O = v(S), N = f(O), A = v(O, 3);
      {
        var z = (I) => {
          var E = Eb(), B = f(E);
          C(() => L(B, t.screen.heading[1])), y(I, E);
        };
        G(A, (I) => {
          t.screen.heading[1] && I(z);
        });
      }
      var F = v(p);
      St(F, 21, a, Ea, (I, E, B) => {
        const U = /* @__PURE__ */ q(() => e(u).get(e(E).key));
        var W = Ob();
        let j;
        var ae = f(W);
        {
          var X = (me) => {
            const Re = /* @__PURE__ */ q(() => l().has(e(E).key));
            var ce = Ab(), ye = f(ce);
            let Ze;
            var at = f(ye);
            {
              var Te = (Ae) => {
                var Ve = Tb();
                y(Ae, Ve);
              };
              G(at, (Ae) => {
                e(Re) && Ae(Te);
              });
            }
            C(
              (Ae) => {
                Ze = Xe(ye, 1, "check svelte-1v3p82v", null, Ze, { on: e(Re) }), ve(ye, "aria-checked", e(Re)), ve(ye, "aria-label", `Tick ${Ae ?? ""}`);
              },
              [() => c(e(E))]
            ), $("click", ye, (Ae) => {
              Ae.stopPropagation(), t.oncheck(e(E), B, Ae.shiftKey);
            }), y(me, ce);
          };
          G(ae, (me) => {
            e(i) && me(X);
          });
        }
        var J = v(ae), ue = f(J), ge = f(ue);
        {
          var Y = (me) => {
            var Re = Rb(), ce = f(Re);
            C(() => {
              ve(Re, "aria-label", d[e(U)]), ve(ce, "d", e(U) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(me, Re);
          };
          G(ge, (me) => {
            e(U) && me(Y);
          });
        }
        var V = v(ue, 2);
        {
          var te = (me) => {
            var Re = Pb(), ce = f(Re);
            C(
              (ye) => {
                ve(Re, "aria-pressed", o() === e(E).key), L(ce, ye);
              },
              [() => c(e(E))]
            ), y(me, Re);
          }, K = (me) => {
            var Re = un();
            C((ce) => L(Re, ce), [() => c(e(E))]), y(me, Re);
          };
          G(V, (me) => {
            t.screen.sheet !== !1 ? me(te) : me(K, -1);
          });
        }
        var ke = v(J), Ee = f(ke), ie = v(ke), de = f(ie), pe = v(ie);
        {
          var Ke = (me) => {
            var Re = zb(), ce = f(Re);
            C(() => L(ce, e(E).detail ?? "")), y(me, Re);
          };
          G(pe, (me) => {
            t.screen.heading[1] && me(Ke);
          });
        }
        C(
          (me, Re) => {
            j = Xe(W, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Xe(ue, 1, `mark ${e(U) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ue, "title", d[e(U)] ?? ""), L(Ee, me), L(de, Re);
          },
          [() => bt(e(E).paths), () => Bn(e(E).bytes)]
        ), $("click", W, () => t.onpick(e(E))), y(I, W);
      }), C(() => L(N, t.screen.heading[0] ?? "")), y(k, b);
    };
    G(h, (k) => {
      a().length && k(m);
    });
  }
  y(n, g), Nt();
}
jt(["click"]);
var Nb = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ib = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), Db = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Fb = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Zc(n, t) {
  Lt(t, !0);
  let a = oe(t, "error", 3, !1), r = oe(t, "action", 3, null), s = oe(t, "onclose", 3, () => {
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
  var u = Fb();
  let d;
  var g = f(u);
  {
    var h = (P) => {
      var O = Nb();
      y(P, O);
    };
    G(g, (P) => {
      a() && P(h);
    });
  }
  var m = v(g, 2), k = f(m), b = v(m, 2);
  {
    var p = (P) => {
      var O = Ib(), N = f(O);
      C(() => L(N, r().label)), $("click", O, () => {
        r().run(), s()();
      }), y(P, O);
    };
    G(b, (P) => {
      r() && P(p);
    });
  }
  var x = v(b, 2);
  {
    var S = (P) => {
      var O = Db();
      $("click", O, () => s()()), y(P, O);
    };
    G(x, (P) => {
      a() && P(S);
    });
  }
  bn(u, (P) => wn?.(P)), C(() => {
    d = Xe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), zt("pointerenter", u, i), zt("pointerleave", u, c), $("focusin", u, i), $("focusout", u, c), za(1, u, () => qo, () => ({ duration: 180 })), za(2, u, () => qo, () => ({ duration: 120 })), y(n, u), Nt();
}
jt(["focusin", "focusout", "click"]);
var jb = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Bb = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), Hb = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), qb = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Yb = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Ub = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Wb = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Kb = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Gb = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Xb = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Vb = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Zb(n, t) {
  Lt(t, !0);
  let a = oe(t, "version", 3, 0), r = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), o = oe(t, "busy", 3, !1), l = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Set()));
  async function d(x) {
    _(c, new Set(e(c)).add(x), !0);
    const S = await t.onload(x), P = new Map(e(l)), O = new Set(e(u));
    S ? (P.set(x, S), O.delete(x)) : O.add(x), _(l, P, !0), _(u, O, !0), _(c, new Set([...e(c)].filter((N) => N !== x)), !0);
  }
  function g(x) {
    if (e(i).has(x)) {
      _(i, new Set([...e(i)].filter((S) => S !== x)), !0);
      return;
    }
    _(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let h = -1;
  Pt(() => {
    const x = a();
    if (x !== h) {
      h = x, e(i).has(t.root) || _(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const m = /* @__PURE__ */ q(() => {
    const x = [], S = (A, z, F, I, E, B) => {
      const U = e(l).get(A), W = e(i).has(A);
      if (x.push({
        key: A,
        name: z,
        depth: F,
        paths: I,
        bytes: E,
        deeper: B,
        expanded: W,
        here: U?.here ?? null,
        truncated: !!U?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Mi(r(), A)
      }), !(!W || !U))
        for (const j of U.children)
          S(j.path, j.name, F + 1, j.paths, j.bytes, j.deeper);
    }, P = e(l).get(t.root), O = P ? P.children.reduce((A, z) => A + z.paths, 0) + P.here.paths : 0, N = P ? P.children.reduce((A, z) => A + z.bytes, 0) + P.here.bytes : 0;
    return S(t.root, t.root, 0, O, N, !0), x;
  }), k = 8;
  var b = Vb(), p = v(f(b), 2);
  St(p, 17, () => e(m), (x) => x.key, (x, S) => {
    var P = Xb(), O = Qe(P);
    let N;
    var A = f(O);
    let z;
    var F = v(A, 2);
    {
      var I = (ie) => {
        var de = Bb(), pe = f(de);
        {
          var Ke = (Re) => {
            var ce = un("…");
            y(Re, ce);
          }, me = (Re) => {
            var ce = jb(), ye = f(ce);
            C(() => ve(ye, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Re, ce);
          };
          G(pe, (Re) => {
            e(S).loading ? Re(Ke) : Re(me, -1);
          });
        }
        C(() => {
          ve(de, "aria-expanded", e(S).expanded), ve(de, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(de, "title", e(S).expanded ? "Close" : "Open");
        }), $("click", de, () => g(e(S).key)), y(ie, de);
      }, E = (ie) => {
        var de = Hb();
        y(ie, de);
      };
      G(F, (ie) => {
        e(S).deeper ? ie(I) : ie(E, -1);
      });
    }
    var B = v(F, 2);
    {
      var U = (ie) => {
        var de = qb(), pe = f(de);
        C(() => L(pe, e(S).key)), y(ie, de);
      }, W = (ie) => {
        var de = Yb(), pe = f(de);
        C(() => {
          ve(de, "title", `Show the kept files in ${e(S).key ?? ""}`), L(pe, e(S).name);
        }), $("click", de, () => t.onpick(e(S))), y(ie, de);
      };
      G(B, (ie) => {
        e(S).depth === 0 ? ie(U) : ie(W, -1);
      });
    }
    var j = v(B, 2), ae = f(j), X = v(j, 2), J = f(X), ue = v(X, 2), ge = f(ue);
    {
      var Y = (ie) => {
        var de = Ub();
        C(() => {
          de.disabled = o() || e(S).excluded, ve(de, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(de, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), $("click", de, () => t.onexclude(e(S))), y(ie, de);
      };
      G(ge, (ie) => {
        e(S).depth > 0 && ie(Y);
      });
    }
    var V = v(O, 2);
    {
      var te = (ie) => {
        var de = Wb();
        let pe;
        C((Ke) => pe = qt(de, "", pe, Ke), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), y(ie, de);
      }, K = (ie) => {
        var de = Kb();
        let pe;
        var Ke = f(de);
        C(
          (me, Re, ce) => {
            pe = qt(de, "", pe, me), L(Ke, `${Re ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => bt(e(S).here.paths),
            () => Bn(e(S).here.bytes)
          ]
        ), y(ie, de);
      };
      G(V, (ie) => {
        e(S).expanded && e(S).failed ? ie(te) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ie(K, 1);
      });
    }
    var ke = v(V, 2);
    {
      var Ee = (ie) => {
        var de = Gb();
        let pe;
        C((Ke) => pe = qt(de, "", pe, Ke), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), y(ie, de);
      };
      G(ke, (ie) => {
        e(S).truncated && ie(Ee);
      });
    }
    C(
      (ie, de, pe) => {
        N = Xe(O, 1, "row svelte-pucy57", null, N, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = qt(A, "", z, ie), L(ae, de), L(J, pe);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => bt(e(S).paths),
        () => Bn(e(S).bytes)
      ]
    ), y(x, P);
  }), y(n, b), Nt();
}
jt(["click"]);
var Jb = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Qb = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), $b = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), ew = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), tw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), nw = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), aw = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), rw = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function sw(n, t) {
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
  let i = /* @__PURE__ */ Q(Bt(tv())), c = /* @__PURE__ */ Q(!0), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(Bt(ki())), g = /* @__PURE__ */ Q(Bt(window.innerWidth));
  const h = (U) => e(d) === "light" ? U.light : U.dark, m = (U) => U in Kr ? Kr : sr, k = (U) => `rgba(${U.r}, ${U.g}, ${U.b}, ${U.a})`, b = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  hn(() => {
    const U = localStorage.getItem(a);
    if (U)
      try {
        _(i, fl(JSON.parse(U)), !0);
        return;
      } catch {
      }
    _i();
  });
  function p(U) {
    _(i, fl({ ...e(i), ...U }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function x(U) {
    _(i, fl(U), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(U) {
    p({ [U]: m(U)[U] });
  }
  function P() {
    _(d, Si(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var N = rw();
  let A;
  var z = f(N), F = v(f(z), 4), I = f(F), E = v(z, 2);
  {
    var B = (U) => {
      var W = aw();
      {
        const Ze = (Te, Ae = Kt, Ve = Kt, Ye = Kt) => {
          var ut = Jb();
          let ot;
          C(() => {
            ot = Xe(ut, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Ve() }), ve(ut, "aria-label", `Reset ${Ae() ?? ""}`);
          }), $("click", ut, function(...Mt) {
            Ye()?.apply(this, Mt);
          }), y(Te, ut);
        };
        var j = v(f(W), 2);
        St(j, 17, () => r, Ea, (Te, Ae) => {
          var Ve = $b(), Ye = f(Ve), ut = f(Ye), ot = v(Ye, 2), Mt = f(ot), Ne = v(ot, 2);
          St(Ne, 17, () => e(Ae).rows, Ea, (Je, fe) => {
            var we = /* @__PURE__ */ q(() => Zr(e(fe), 5));
            let Pe = () => e(we)[0], Ue = () => e(we)[1], lt = () => e(we)[2], ct = () => e(we)[3], yt = () => e(we)[4];
            const re = /* @__PURE__ */ q(() => e(i)[Pe()] !== m(Pe())[Pe()]), se = /* @__PURE__ */ q(() => typeof ct() == "function" ? ct()(e(g)) : ct());
            var Oe = Qb();
            let De;
            var ht = f(Oe), pt = f(ht), je = v(ht, 2), Ie = v(je, 2), dt = v(Ie, 2);
            Ze(dt, Ue, () => e(re), () => () => S(Pe())), C(() => {
              De = Xe(Oe, 1, "row svelte-1hh0fwb", null, De, { moved: e(re) }), L(pt, Ue()), ve(je, "min", lt()), ve(je, "max", e(se)), ve(je, "step", yt()), ve(je, "aria-label", Ue()), rr(je, e(i)[Pe()]), ve(Ie, "min", lt()), ve(Ie, "max", e(se)), ve(Ie, "step", yt()), ve(Ie, "aria-label", `${Ue() ?? ""} value`), rr(Ie, e(i)[Pe()]);
            }), $("input", je, (vt) => p({ [Pe()]: Number(vt.currentTarget.value) })), $("input", Ie, (vt) => p({ [Pe()]: Number(vt.currentTarget.value) })), y(Je, Oe);
          }), C(() => {
            L(ut, e(Ae).title), L(Mt, e(Ae).note);
          }), y(Te, Ve);
        });
        var ae = v(j, 2), X = f(ae), J = v(ae, 2), ue = f(J), ge = v(J, 2);
        St(ge, 17, () => ev, Ea, (Te, Ae) => {
          const Ve = /* @__PURE__ */ q(() => h(e(Ae))), Ye = /* @__PURE__ */ q(() => e(i)[e(Ve)]), ut = /* @__PURE__ */ q(() => e(Ae).base[e(Ve)]);
          var ot = tw(), Mt = f(ot), Ne = f(Mt), Je = v(Ne), fe = f(Je), we = v(Mt, 2), Pe = f(we), Ue = v(we, 2);
          St(Ue, 17, () => o, Ea, (re, se) => {
            var Oe = /* @__PURE__ */ q(() => Zr(e(se), 3));
            let De = () => e(Oe)[0], ht = () => e(Oe)[1], pt = () => e(Oe)[2];
            const je = /* @__PURE__ */ q(() => e(Ye)[De()] !== e(ut)[De()]);
            var Ie = ew();
            let dt;
            var vt = f(Ie), xt = f(vt), gt = v(vt, 2), Z = v(gt, 2), xe = v(Z, 2);
            Ze(xe, ht, () => e(je), () => () => p({
              [e(Ve)]: { ...e(Ye), [De()]: e(ut)[De()] }
            })), C(() => {
              dt = Xe(Ie, 1, "row svelte-1hh0fwb", null, dt, { moved: e(je) }), L(xt, ht()), ve(gt, "max", pt()), ve(gt, "step", pt() === 1 ? 0.01 : 1), ve(gt, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${ht() ?? ""}`), rr(gt, e(Ye)[De()]), ve(Z, "max", pt()), ve(Z, "step", pt() === 1 ? 0.01 : 1), ve(Z, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${ht() ?? ""} value`), rr(Z, e(Ye)[De()]);
            }), $("input", gt, (Fe) => p({
              [e(Ve)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), $("input", Z, (Fe) => p({
              [e(Ve)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), y(re, Ie);
          });
          var lt = v(Ue, 2);
          let ct;
          var yt = f(lt);
          C(
            (re, se) => {
              L(Ne, `${s[e(Ae).dark].title ?? ""} `), L(fe, e(d)), L(Pe, s[e(Ae).dark].note), ct = qt(lt, "", ct, re), L(yt, se);
            },
            [
              () => ({ background: k(e(Ye)) }),
              () => k(e(Ye))
            ]
          ), y(Te, ot);
        });
        var Y = v(ge, 2), V = v(f(Y), 4);
        let at;
        var te = f(V), K = f(te), ke = v(te, 2);
        Ze(ke, () => "Blur at the edge", () => e(i).blurEdge !== Kr.blurEdge, () => () => S("blurEdge"));
        var Ee = v(Y, 2), ie = v(f(Ee), 4);
        St(ie, 21, () => l, Ea, (Te, Ae) => {
          var Ve = /* @__PURE__ */ q(() => Zr(e(Ae), 2));
          let Ye = () => e(Ve)[0], ut = () => e(Ve)[1];
          var ot = nw(), Mt = f(ot), Ne = f(Mt), Je = v(Mt);
          C(() => {
            L(Ne, Ye()), L(Je, ` — ${ut() ?? ""}`);
          }), y(Te, ot);
        });
        var de = v(Ee, 2), pe = v(f(de), 4), Ke = f(pe), me = v(Ke, 2), Re = v(me, 2), ce = f(Re), ye = v(pe, 2);
        C(() => {
          L(X, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ue, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), at = Xe(V, 1, "row toggle svelte-1hh0fwb", null, at, { moved: e(i).blurEdge !== Kr.blurEdge }), yh(K, e(i).blurEdge), L(ce, e(u) ? "Copied" : "Copy"), rr(ye, e(b));
        }), $("click", J, P), $("change", K, (Te) => p({ blurEdge: Te.currentTarget.checked })), $("click", Ke, () => x(sr)), $("click", me, () => x(Kr)), $("click", Re, O);
      }
      y(U, W);
    };
    G(E, (U) => {
      e(c) && U(B);
    });
  }
  C(() => {
    A = Xe(N, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), ve(F, "title", e(c) ? "Fold away" : "Open"), L(I, e(c) ? "–" : "+");
  }), Ju("innerWidth", (U) => _(g, U, !0)), $("click", F, () => _(c, !e(c))), y(n, N), Nt();
}
jt(["click", "input", "change"]);
function Tl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var ow = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), lw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), iw = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), cw = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), uw = /* @__PURE__ */ M("<h2> </h2>"), dw = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), fw = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), hw = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), vw = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), gw = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), pw = /* @__PURE__ */ M("<!> <!> <!>", 1), mw = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), _w = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), bw = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ww = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), yw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), xw = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), kw = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Sw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Mw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Ew = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Tw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Aw = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Rw = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Pw(n, t) {
  Lt(t, !0);
  const a = location.pathname === "/tune", r = new Kg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? um : x1);
  let o = /* @__PURE__ */ Q("grid"), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Q(Bt([])), u = /* @__PURE__ */ Q(null), d = /* @__PURE__ */ Q(null), g = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Q(null), m = /* @__PURE__ */ Q(null), k = /* @__PURE__ */ Q(null), b = /* @__PURE__ */ Q(null), p = /* @__PURE__ */ Q(null), x = /* @__PURE__ */ Q(!1), S = /* @__PURE__ */ Q(!1), P = /* @__PURE__ */ Q(!1), O = /* @__PURE__ */ Q(!1), N = /* @__PURE__ */ Q(Bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ Q(null), z = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(null), I = /* @__PURE__ */ Q(0);
  function E() {
    const R = new URLSearchParams(location.search).get("person");
    return !R || !/^[1-9][0-9]*$/.test(R) ? {} : (history.replaceState(null, "", location.pathname), { person: [R] });
  }
  let B = /* @__PURE__ */ Q(null), U = /* @__PURE__ */ Q(Bt(E())), W = /* @__PURE__ */ Q("newest");
  const j = /* @__PURE__ */ q(() => e(W) === "newest" || e(W) === "oldest");
  let ae = /* @__PURE__ */ Q(Bt(
    hp()
    // how much each style counts in Best photos, remembered too
  ));
  const X = /* @__PURE__ */ q(() => e(B)?.mix?.sorts.includes(e(W)) ? e(B).mix.groups : null);
  let J = /* @__PURE__ */ Q(Bt(
    Vh()
    // "above" their days, "beside" them, or "off"
  )), ue = /* @__PURE__ */ Q(Bt(kb())), ge = /* @__PURE__ */ Q(Bt(
    Vp()
    // how large the photographs are drawn, remembered too
  )), Y = /* @__PURE__ */ Q(null), V = /* @__PURE__ */ Q(null), te = /* @__PURE__ */ Q(null), K = /* @__PURE__ */ Q(null), ke = /* @__PURE__ */ Q(Bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ q(() => e(te) ? e(K) : e(V)), ie = /* @__PURE__ */ q(() => e(te) ? e(ke) : e(N)), de = /* @__PURE__ */ q(() => e(o) === "grid" && !e(te) && e(N).total === null ? e(z) : null);
  let pe = /* @__PURE__ */ Q(null), Ke = /* @__PURE__ */ Q(!1), me = /* @__PURE__ */ Q(Bt([])), Re = /* @__PURE__ */ Q(null), ce = null;
  const ye = /* @__PURE__ */ q(() => oc[e(l)]), Ze = /* @__PURE__ */ q(() => e(ye).table !== !1), at = /* @__PURE__ */ q(() => e(Ze) || e(ye).tree === !0), Te = /* @__PURE__ */ q(() => e(ye).sheet !== !1 && (e(d) !== null || !e(at))), Ae = /* @__PURE__ */ q(() => ({
    sort: e(W),
    ...e(X) && { mix: uc(cc(e(ae), e(X))) },
    ...Object.fromEntries(Object.entries(e(U)).filter(([, R]) => R.length > 0))
  })), Ve = /* @__PURE__ */ q(() => ({ ...e(Ae), ...El(e(ue)) })), Ye = /* @__PURE__ */ q(() => e(U).kind?.length ? { kind: e(U).kind } : {}), ut = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(te)?.day, ...e(Ye) })), ot = /* @__PURE__ */ q(() => ({ ...e(ut), ...El(e(ue)) })), Mt = /* @__PURE__ */ q(() => e(ue).on ? "deck" : "plain"), Ne = /* @__PURE__ */ q(() => e(me).map((R) => R.key)), Je = /* @__PURE__ */ q(() => t_(e(me))), fe = /* @__PURE__ */ q(() => Rd(e(ue)));
  Pt(() => {
    e(fe), fn(() => {
      _(me, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && _(F, null);
    });
  }), Pt(() => {
    e(Ve), fn(() => {
      _(Re, null);
    });
  });
  const we = (R) => e(o) === "grid" ? `grid:${JSON.stringify(R)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Pe = /* @__PURE__ */ q(() => we(e(Ae))), Ue = /* @__PURE__ */ q(() => we(e(Ve))), lt = /* @__PURE__ */ q(() => e(ye).rule === !1 || e(g).size === 0 ? [] : e(c).filter((R) => e(g).has(R.key)).map((R) => e(ye).toRule(R, e(i))).filter((R) => R && fd(e(m)?.rules ?? [], R) !== "exclude")), ct = /* @__PURE__ */ q(() => (e(m)?.rules ?? []).filter((R) => R.decision === "exclude" && R.term?.column === "dir_under").map((R) => String(R.term.value).replace(/[\\/]+$/, "").toLowerCase())), yt = Hh();
  function re(R, he = null) {
    const { text: Ce, again: _t, soon: Ct } = Am(R, mn);
    if (mn && he && _t && e(o) === "grid" && !e(te) && e(N).total === null) {
      const on = String(R).includes("/api/") ? "Your photos did not load" : Ce;
      _(
        z,
        {
          text: on,
          soon: Ct,
          retries: new Set(e(z)?.retries).add(he)
        },
        !0
      );
      return;
    }
    const sn = new Set(e(A)?.retries);
    he && _t && sn.add(he), _(A, { text: Ce, retries: sn }, !0);
  }
  function se() {
    const { retries: R } = e(A);
    _(A, null);
    for (const he of R) he();
  }
  function Oe() {
    for (const R of e(z).retries) R();
  }
  Pt(() => {
    if (!e(de)?.soon) return;
    const R = setInterval(() => document.hidden || Oe(), 2e4);
    return () => clearInterval(R);
  });
  async function De(R, he = null) {
    try {
      return e(A)?.retries.size || _(A, null), await R();
    } catch (Ce) {
      return re(Ce, he), null;
    }
  }
  function ht(R, { undo: he = null } = {}) {
    _(F, { text: R, undo: he }, !0);
  }
  const pt = () => e(Ee)?.refresh();
  async function je(R) {
    const he = await R;
    return e(A)?.retries.has(pt) && _(A, null), he;
  }
  function Ie({ error: R, ...he }) {
    return R && re(R, pt), he;
  }
  const dt = ed(
    () => {
      _(S, !0), De(async () => {
        const R = e(d), he = R?.at === "end" || R?.at === void 0 ? void 0 : 0, { stale: Ce, value: _t } = await yt(() => Zt.counts(R, he));
        Ce || (_(m, _t, !0), _(k, R, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function vt() {
    _(b, "loading");
    const R = await De(() => Zt.files());
    _(b, R, !0), _(x, !1), _(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function xt(R = !1) {
    if (e(o) !== "triage" || !e(Ze)) {
      _(c, [], !0);
      return;
    }
    _(O, !0);
    const he = e(ye).name === "source_folder" && e(i) ? { root: e(i) } : {};
    R && (he.live = "1");
    const Ce = await De(() => Zt.screen(e(ye).name, he));
    _(c, Ce?.rows ?? [], !0), _(O, !1);
  }
  let gt = !1;
  Pt(() => {
    e(l), e(o), fn(() => {
      _(u, null), _(d, null), _(i, null), Le(), e(o) === "triage" && (xt(), dt.now(), gt || (gt = !0, vt()));
    });
  }), Pt(() => {
    e(i), fn(() => {
      e(o) === "triage" && (Le(), xt());
    });
  });
  async function Z() {
    await De(
      async () => {
        _(B, await Zt.facets(), !0);
      },
      Z
    );
  }
  hn(Z), Pt(() => {
    if (!e(B)) return;
    const R = e(B).stacking?.levels ?? [];
    fn(() => {
      const he = Sb(e(ue), R);
      he !== e(ue) && _(ue, Vc(he), !0);
    });
  });
  function xe(R, he) {
    _(U, { ...e(U), [R]: he }, !0);
  }
  function Fe(R) {
    if (e(ye).sheet !== !1) {
      if (e(ye).drill && !e(i)) {
        _(u, R.key, !0), _(
          d,
          {
            ...e(ye).toRule(R, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, R.key, !0), dt();
        return;
      }
      _(u, R.key, !0), _(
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
  function be(R, he, Ce) {
    const _t = new Set(e(g)), Ct = !_t.has(R.key), sn = Ce && e(h) !== null ? e(c).findIndex((Jt) => Jt.key === e(h)) : -1, [on, en] = sn < 0 ? [he, he] : sn < he ? [sn, he] : [he, sn];
    for (let Jt = on; Jt <= en; Jt++)
      Ct ? _t.add(e(c)[Jt].key) : _t.delete(e(c)[Jt].key);
    _(g, _t, !0), _(h, R.key, !0);
  }
  function Le() {
    _(g, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function $e(R) {
    _(d, R, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), dt();
  }
  function le(R = !1) {
    _(d, null), _(u, null), R && _(i, null), dt.now();
  }
  async function Se() {
    _(
      x,
      !0
      // the distinct-content number now says so on its face
    ), li(I), await xt(), dt.now();
  }
  async function Be() {
    if (!e(d)) return;
    _(P, !0);
    const R = e(d).at === "end" ? void 0 : 0, he = await De(() => Zt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      },
      R
    ));
    _(P, !1), he && (_(d, null), _(u, null), await Se());
  }
  async function Ge() {
    const R = e(lt);
    if (!R.length) {
      Le();
      return;
    }
    _(P, !0);
    for (const he of R)
      if (!await De(() => Zt.addRule({
        column: he.column,
        op: he.op,
        value: he.value,
        decision: "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      }))) break;
    _(P, !1), Le(), _(d, null), _(u, null), await Se();
  }
  async function et(R) {
    if (!R || Mi(e(ct), R)) return;
    _(P, !0);
    const he = await De(() => Zt.addRule({
      column: "dir_under",
      op: "=",
      value: R,
      decision: "exclude",
      note: `screen ${e(ye).id} ${e(ye).title}`
    }));
    _(P, !1), he && await Se();
  }
  const tt = (R) => et(dd(R.p ?? "")), st = (R) => et(R.key);
  async function kt(R) {
    _(P, !0), await De(() => Zt.deleteRule(R.id)), _(P, !1), await Se();
  }
  async function ft(R, he) {
    _(P, !0), await De(() => Zt.moveRule(R.id, he)), _(P, !1), await Se();
  }
  async function it() {
    await De(async () => {
      _(B, await Zt.facets(), !0);
    });
  }
  async function mt(R, he) {
    const Ce = await De(() => Zt.override(R.s, he));
    return Ce ? (_(x, !0), dt(), Ce.decision) : R.o ?? null;
  }
  let wt = /* @__PURE__ */ Q(null);
  const Et = 15e3;
  let Yt = !1;
  const It = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Qt = mn && Sm() && (It || navigator.serviceWorker.controller) ? Mm({
    onState: (R) => _(wt, R, !0),
    onSaid: At,
    views: $t
  }) : null;
  function $t() {
    const R = El(e(ue)), he = (Ce) => ({
      sort: Ce,
      ...e(B)?.mix?.sorts.includes(Ce) && { mix: uc(cc(e(ae), e(B).mix.groups)) }
    });
    return [
      () => jl("/api/facets"),
      ...[
        { ...he("newest"), ...R },
        { ...he("oldest"), ...R },
        { ...he("best"), ...R },
        ...e(ue).on ? [he("newest")] : []
      ].map((Ce) => (_t) => jl("/api/photos", kn(Ce, _t)))
    ];
  }
  function At({ signedOut: R, released: he, changed: Ce }) {
    R ? location.replace("/login") : he && performance.now() < Et && !e(Y) && !e(pe) && !e(Ke) && !e(te) && !window.scrollY ? location.reload() : Ce && (Yt = !0, nn());
  }
  async function nn() {
    !Yt || e(Y) || (Yt = !1, e(te) && e(V)?.refresh(), e(Ee)?.refresh(), _(B, await Zt.facets().catch(() => null) ?? e(B), !0));
  }
  Pt(() => {
    e(Y) || fn(nn);
  });
  let Gn = !1;
  Pt(() => {
    Gn || !Qt || !e(B) || e(N).total === null || (Gn = !0, Qt.start(It).catch(() => {
    }));
  });
  async function Gt() {
    const R = !!Qt?.halt();
    await De(() => Zt.signOut(R)) === null && Qt?.resume();
  }
  const kn = (R, he) => ({ limit: he ? 1e3 : 200, ...R, ...he || {} });
  async function Hn(R) {
    if (e(o) !== "grid") return Zt.page(e(d), R);
    const he = e(Ue), Ce = await je(Zt.photos(kn(e(Ve), R)));
    return e(me).length && he === e(Ue) && _(me, $0(e(me), Ce.photos.map(hs)), !0), Ce;
  }
  const Oa = (R) => R.m ?? [{ id: R.id, s: R.s, w: R.w, h: R.h }];
  function la(R, he, Ce, _t = !1) {
    if (e(o) === "grid") {
      if (e(Ke) && !e(te)) {
        if (_t && e(Re) !== null) {
          const Ct = e(V)?.itemsBetween(e(Re), Ce) ?? [];
          _(me, yl(e(me), Ct.map(hs), !Xn(R)), !0);
        } else
          _(me, Mc(e(me), hs(R)), !0);
        _(Re, Ce, !0);
        return;
      }
      Ca(R, he, Ce);
      return;
    }
    De(() => Zt.revealOrigin(R.id));
  }
  function Ca(R, he, Ce) {
    _(
      Y,
      {
        name: R.k ?? null,
        frames: Oa(R),
        cover: R.id,
        origin: he && pb(he),
        prints: he ? mb(he) : /* @__PURE__ */ new Map(),
        at: Ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Xn = (R) => e(me).some((he) => he.key === Ko(R));
  function wa(R, he) {
    ce = {
      from: e(me),
      adding: R === null || !Xn(R)
    }, he !== null && _(Re, he, !0);
  }
  function as(R) {
    _(me, yl(ce.from, R.map(hs), ce.adding), !0);
  }
  function Ds() {
    ce = null;
  }
  function Or() {
    _(me, [], !0), _(Re, null);
  }
  function qn() {
    const R = e(me);
    Or(), !(R.length < 2) && ht("Selection cleared", {
      undo: () => {
        _(Ke, !0), _(me, R, !0);
      }
    });
  }
  function hr(R, he) {
    _(Ke, !0), _(me, Mc(e(me), hs(R)), !0), _(Re, he, !0);
  }
  async function vr(R, he = !1) {
    const Ce = e(Ue), { from: _t, items: Ct } = await e(V)?.dayAround(R) ?? { from: R, items: [] };
    !Ct.length || Ce !== e(Ue) || (_(Ke, !0), _(me, yl(e(me), Ct.map(hs), he || !Ct.every(Xn)), !0), _(Re, _t, !0));
  }
  function Fn(R, he) {
    e(Ke) ? vr(he) : R && Jn({ day: R }, he);
  }
  const gr = /* @__PURE__ */ q(() => e(Y) !== null && Tl(e(Y).at, -1, e(ie).count, e(ie).exhausted) !== null), Cr = /* @__PURE__ */ q(() => e(Y) !== null && Tl(e(Y).at, 1, e(ie).count, e(ie).exhausted) !== null), ya = 120;
  let He = !1, xa = 0;
  async function Fs(R, he = !1) {
    const Ce = performance.now();
    if (!e(Y) || He || he && Ce - xa < ya) return;
    const _t = Tl(e(Y).at, R, e(ie).count, e(ie).exhausted);
    if (_t !== null) {
      xa = Ce, He = !0;
      try {
        const Ct = await e(Ee)?.walkTo(_t);
        if (!Ct || !e(Y)) return;
        Ca(Ct.item, Ct.tile, _t), e(Y).still = !0;
      } finally {
        He = !1;
      }
    }
  }
  Pt(() => {
    const R = e(Y)?.at;
    if (R === void 0 || mn && !e(Y).still) return;
    const he = setTimeout(
      () => {
        for (const Ce of [R + 1, R - 1]) {
          const _t = Ce >= 0 && Ce < e(ie).count ? e(Ee)?.tileAt(Ce)?.item : null;
          _t && !(mn && _t.m) && (new Image().src = jo(_t.s));
        }
      },
      200
    );
    return () => clearTimeout(he);
  });
  async function Lr() {
    const R = e(Y)?.at ?? null;
    _(Y, null), await Rr(), R !== null && e(Ee)?.focusTile(R);
  }
  function pr(R) {
    De(() => Zt.revealPhoto(R.id));
  }
  let Vn = /* @__PURE__ */ Q(!1);
  const Nr = (R) => rs(() => Zt.fixStack(R));
  async function rs(R) {
    if (e(Vn)) return !1;
    _(Vn, !0);
    try {
      return await De(async () => (await R(), !0)) ? (e(
        te
        // hidden, so it waits until it is shown
      ) && e(V)?.refresh(), await e(Ee)?.refresh(), !0) : !1;
    } finally {
      _(Vn, !1);
    }
  }
  async function Ka(R, he) {
    const { frames: Ce, cover: _t, taken: Ct } = e(Y), sn = R === "cover" ? Wm(Ce, he) : R === "remove" ? Km(he) : Gm(Ce, Ct);
    if (!await Nr(sn)) return;
    ht(R === "reset" && Ce.length === 1 ? "Put back in its stack" : Ir[R]);
    const on = R === "remove" ? Ce.filter((Jt) => Jt.id !== he.id) : Ce, en = R === "cover" ? he : on.find((Jt) => Jt.id === _t) ?? on[0];
    await ss(en) && (e(Y).taken = R === "remove" ? [...Ct, he.s] : R === "reset" ? [] : Ct);
  }
  async function ss(R) {
    if (!e(Y)) return !1;
    const he = R ? await e(Ee)?.indexOf(R.id) ?? -1 : -1;
    if (!e(Y)) return !1;
    if (he < 0)
      return _(Y, null), !1;
    const { item: Ce, tile: _t } = e(Ee).tileAt(he);
    return Ca(Ce, _t, he), e(Y).still = !0, !0;
  }
  const Ir = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Dr = "out", Ga = /* @__PURE__ */ q(() => e(U).kind?.includes(Dr) ?? !1);
  async function Fr(R, he) {
    if (!await rs(() => Zt.takeOut(R, he))) return !1;
    ht(`${bt(R.length)} ${R.length === 1 ? "photo" : "photos"} ${he ? "taken out" : "put back"}`, { undo: () => Fr(R, !he) }), await Z();
    const Ce = e(B)?.dimensions.find((_t) => _t.name === "kind")?.options ?? [];
    return e(Ga) && !Ce.some((_t) => _t.value === Dr) && xe("kind", []), !0;
  }
  async function js() {
    await Fr(e(me).flatMap((R) => R.shas), !e(Ga)) && Or();
  }
  async function jr(R) {
    const { frames: he, cover: Ce } = e(Y);
    if (!await Fr([R.s], !e(Ga))) return;
    const _t = he.filter((Ct) => Ct.id !== R.id);
    await ss(_t.find((Ct) => Ct.id === Ce) ?? _t[0]);
  }
  async function mr() {
    const [R] = e(me)[0].ids, { photos: he } = e(Je);
    if (!await Nr(Um(e(me)))) return;
    Or(), ht(`Stacked ${bt(he)} photos`);
    const Ce = await e(V)?.indexOf(R) ?? -1;
    Ce >= 0 && e(V).flash(Ce);
  }
  function ka(R, he, Ce, _t, Ct) {
    _(pe, { item: R, tile: he, at: Ce, x: _t, y: Ct }, !0);
  }
  function Br() {
    const R = e(pe)?.at ?? null;
    _(pe, null), R !== null && e(Ee)?.focusTile(R);
  }
  function Zn({ item: R, tile: he, at: Ce }) {
    return [
      {
        label: R.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ca(R, he, Ce)
      },
      ...e(te) ? [] : [
        {
          label: "Same day",
          run: () => Jn({ photo: R.id }, Ce)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => pr(R) }],
      ...e(te) ? [] : [
        {
          label: Xn(R) ? "Deselect" : "Select",
          run: () => hr(R, Ce)
        }
      ],
      ...e(Ke) && !e(te) && e(j) && e(J) !== "off" ? [{ label: "Select whole day", run: () => vr(Ce, !0) }] : []
    ];
  }
  const _r = (R) => Zt.day({ photo: R, ...e(Ye) }).catch(() => null), Xa = (R) => location.pathname + (R ? `?day=${R}` : "");
  async function Va(R, he) {
    const Ce = await De(() => Zt.day({ ...R, ...e(Ye) }), he);
    return Ce && !Ce.day && ht("That photo has no date, so it is not in any day"), Ce?.day ? Ce : null;
  }
  let Ut = null;
  async function Jn(R, he) {
    const Ce = await Va(R, () => Jn(R, he));
    if (!Ce || e(te)) return;
    const _t = R.photo ?? null;
    _(Y, null), Ut = he, e(
      V
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _t, entered: !0 }, "", Xa(Ce.day)), _(te, { ...Ce, photo: _t }, !0);
  }
  async function Cn(R) {
    const he = await Va({ day: R }, () => Cn(R));
    !he || !e(te) || (history.replaceState({ ...history.state, photo: null }, "", Xa(he.day)), _(te, { ...he, photo: null }, !0));
  }
  function ia() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Xa(null)), ee();
  }
  async function ee() {
    _(Y, null), _(pe, null), e(te) && (_(te, null), await Rr(), Ut !== null && e(V)?.flash(Ut), Ut = null);
  }
  async function ze() {
    const R = new URLSearchParams(location.search).get("day"), he = R ? await Va({ day: R }, ze) : null;
    if (!he) {
      ee();
      return;
    }
    _(Y, null), _(pe, null), _(te, { ...he, photo: history.state?.photo ?? null }, !0);
  }
  hn(ze), Pt(() => {
    const R = e(te)?.photo, he = e(K);
    !R || !he || fn(async () => {
      const Ce = await he.indexOf(R);
      Ce < 0 || e(te)?.photo !== R || (await he.walkTo(Ce), he.flash(Ce));
    });
  });
  const qe = (R) => je(Zt.photos({ limit: 500, ...e(ot), ...R || {} }));
  async function Tt() {
    const { photos: R } = e(Je);
    try {
      await navigator.clipboard.writeText(a_(
        {
          stacking: e(ue),
          sort: e(W),
          filters: e(U)
        },
        e(me)
      )), ht(`Copied the ${R === 1 ? "id" : "ids"} of ${bt(R)} ${R === 1 ? "photo" : "photos"}`);
    } catch {
      _(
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
    R.key !== "Escape" || e(o) !== "grid" || e(Y) || e(pe) || document.querySelector(".popover") || (e(te) ? ia() : e(me).length ? qn() : _(Ke, !1));
  }
  Pt(() => {
    document.title = e(te) ? `${lr(e(te).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ht = Rw();
  zt("popstate", ln, ze), zt("keydown", ln, Ot, !0);
  var an = Qe(Ht);
  {
    var jn = (R) => {
      var he = iw(), Ce = f(he);
      {
        var _t = (on) => {
          var en = ow();
          y(on, en);
        }, Ct = (on) => {
          var en = lw(), Jt = Qe(en), tn = f(Jt), La = v(Jt, 2);
          C(() => L(tn, e(de).text)), $("click", La, Oe), y(on, en);
        };
        G(Ce, (on) => {
          e(de).soon ? on(_t) : on(Ct, -1);
        });
      }
      var sn = v(Ce, 2);
      $("click", sn, Gt), y(R, he);
    }, Za = (R) => {
      var he = ta(), Ce = Qe(he);
      {
        let _t = /* @__PURE__ */ q(() => e(j) ? e(J) : null), Ct = /* @__PURE__ */ q(() => !mn && e(ue).on && e(me).length > 1 ? mr : null), sn = /* @__PURE__ */ q(() => Vi ? js : null), on = /* @__PURE__ */ q(() => mn ? Gt : null);
        ch(Ce, () => e(s), (en, Jt) => {
          Jt(en, {
            get facets() {
              return e(B);
            },
            get filters() {
              return e(U);
            },
            get sort() {
              return e(W);
            },
            get dates() {
              return e(_t);
            },
            get stacking() {
              return e(ue);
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
            onfilter: xe,
            onsort: (tn) => _(W, tn, !0),
            get mixes() {
              return e(X);
            },
            get mix() {
              return e(ae);
            },
            onmix: (tn) => _(ae, vp(tn), !0),
            ondates: (tn) => _(J, Zh(tn), !0),
            onstack: (tn) => _(ue, Vc(tn), !0),
            get size() {
              return e(ge);
            },
            onzoom: (tn) => _(ge, Zp(tn), !0),
            onclear: () => _(U, {}, !0),
            onselecting: (tn) => {
              _(Ke, tn, !0), tn || qn();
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
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e(on);
            },
            get keeping() {
              return e(wt);
            },
            onkeep: (tn) => Qt.keep(tn),
            onlookkeep: () => Qt.look()
          });
        });
      }
      y(R, he);
    };
    G(an, (R) => {
      e(de) ? R(jn) : e(o) === "grid" && R(Za, 1);
    });
  }
  var br = v(an, 2);
  {
    var Qn = (R) => {
      sw(R, {});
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
      var he = mw(), Ce = f(he), _t = v(Ce, 4);
      St(_t, 21, () => oc, Ea, (vn, An, Ia) => {
        var cn = cw();
        let $n;
        var Sa = f(cn), Qa = f(Sa), Rn = v(Sa, 1, !0);
        C(() => {
          $n = Xe(cn, 1, "nav svelte-1n46o8q", null, $n, { on: Ia === e(l) }), ve(cn, "aria-current", Ia === e(l) ? "page" : void 0), L(Qa, e(An).id), L(Rn, e(An).title);
        }), $("click", cn, () => _(l, Ia, !0)), y(vn, cn);
      });
      var Ct = v(_t, 2);
      {
        var sn = (vn) => {
          var An = uw(), Ia = f(An);
          C(() => L(Ia, e(ye).picker)), y(vn, An);
        };
        G(Ct, (vn) => {
          e(ye).picker && vn(sn);
        });
      }
      var on = v(Ct, 2);
      {
        var en = (vn) => {
          var An = pw(), Ia = Qe(An);
          {
            var cn = (Rn) => {
              var Yn = vw(), Un = f(Yn);
              {
                var Ma = (Fa) => {
                  var ja = dw(), Wn = Qe(ja), Ba = /* @__PURE__ */ q(() => le.bind(null, !0)), Bs = v(Wn, 2), Hs = f(Bs);
                  C(() => L(Hs, `in ${e(i) ?? ""}`)), $("click", Wn, function(...qs) {
                    e(Ba)?.apply(this, qs);
                  }), y(Fa, ja);
                }, Da = (Fa) => {
                  var ja = hw(), Wn = Qe(ja), Ba = f(Wn), Bs = v(Wn, 2);
                  {
                    var Hs = (qs) => {
                      var Cd = fw();
                      y(qs, Cd);
                    };
                    G(Bs, (qs) => {
                      e(c)[0]?.scope === "whole inventory" && qs(Hs);
                    });
                  }
                  C(() => L(Ba, e(ye).relive)), $("click", Wn, () => xt(!0)), y(Fa, ja);
                };
                G(Un, (Fa) => {
                  e(ye).drill && e(i) ? Fa(Ma) : Fa(Da, -1);
                });
              }
              y(Rn, Yn);
            };
            G(Ia, (Rn) => {
              (e(ye).drill && e(i) || e(ye).relive) && Rn(cn);
            });
          }
          var $n = v(Ia, 2);
          {
            var Sa = (Rn) => {
              var Yn = gw();
              y(Rn, Yn);
            };
            G($n, (Rn) => {
              e(O) && Rn(Sa);
            });
          }
          var Qa = v($n, 2);
          {
            let Rn = /* @__PURE__ */ q(() => e(m)?.rules ?? []);
            Lb(Qa, {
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
        G(on, (vn) => {
          e(Ze) && vn(en);
        });
      }
      var Jt = v(on, 2);
      {
        var tn = (vn) => {
          Zb(vn, {
            get root() {
              return zs;
            },
            get version() {
              return e(I);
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
          e(ye).tree && vn(tn);
        });
      }
      var La = v(Jt, 2);
      {
        let vn = /* @__PURE__ */ q(() => e(m)?.rules ?? []), An = /* @__PURE__ */ q(() => e(m)?.unmatched ?? null);
        Q0(La, {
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
      Y0(Na, { oncomplete: it }), $("click", Ce, () => _(o, "grid")), y(R, he);
    };
    G(Sn, (R) => {
      e(o) === "triage" && R(Ja);
    });
  }
  var os = v(Sn, 2), ls = f(os);
  {
    var is = (R) => {
      var he = kw(), Ce = Qe(he), _t = f(Ce), Ct = v(Ce, 2), sn = f(Ct), on = v(Ct, 2);
      Jg(on, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(p);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(S);
        },
        onfiles: vt
      });
      var en = v(on, 2);
      {
        var Jt = (cn) => {
          O0(cn, {});
        };
        G(en, (cn) => {
          e(ye).name === "dimensions" && cn(Jt);
        });
      }
      var tn = v(en, 2);
      {
        var La = (cn) => {
          var $n = _w(), Sa = f($n), Qa = f(Sa), Rn = v(Sa, 2), Yn = f(Rn);
          {
            var Un = (Wn) => {
              var Ba = un("Already excluded.");
              y(Wn, Ba);
            }, Ma = (Wn) => {
              var Ba = un();
              C(
                (Bs, Hs) => L(Ba, `Saves ${Bs ?? ""} exclude ${e(lt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Hs ?? ""}`),
                [
                  () => bt(e(lt).length),
                  () => e(lt).length < e(g).size ? ` ${bt(e(g).size - e(lt).length)} already excluded.` : ""
                ]
              ), y(Wn, Ba);
            };
            G(Yn, (Wn) => {
              e(lt).length ? Wn(Ma, -1) : Wn(Un);
            });
          }
          var Da = v(Rn, 2), Fa = f(Da), ja = v(Da, 2);
          C(
            (Wn, Ba) => {
              L(Qa, `${Wn ?? ""} ticked`), Da.disabled = e(P) || !e(lt).length, L(Fa, Ba), ja.disabled = e(P);
            },
            [
              () => bt(e(g).size),
              () => e(P) ? "Saving…" : `Exclude ${bt(e(lt).length)}`
            ]
          ), $("click", Da, Ge), $("click", ja, Le), y(cn, $n);
        };
        G(tn, (cn) => {
          e(g).size && cn(La);
        });
      }
      var Na = v(tn, 2);
      {
        let cn = /* @__PURE__ */ q(() => e(k) === e(d) ? e(m) : null);
        G0(Na, {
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
            return e(S);
          },
          onedit: $e,
          onconfirm: Be,
          onclear: le
        });
      }
      var vn = v(Na, 2);
      {
        var An = (cn) => {
          var $n = bw(), Sa = f($n), Qa = f(Sa);
          {
            var Rn = (Un) => {
              var Ma = un("No kept files match.");
              y(Un, Ma);
            }, Yn = (Un) => {
              var Ma = un();
              C((Da) => L(Ma, `${Da ?? ""} files${e(N).loading ? " · loading…" : ""}`), [() => bt(e(N).total ?? e(N).count)]), y(Un, Ma);
            };
            G(Qa, (Un) => {
              e(N).exhausted && !e(N).count ? Un(Rn) : Un(Yn, -1);
            });
          }
          y(cn, $n);
        }, Ia = (cn) => {
          var $n = xw(), Sa = f($n);
          {
            var Qa = (Yn) => {
              var Un = ww();
              y(Yn, Un);
            }, Rn = (Yn) => {
              var Un = yw(), Ma = Qe(Un), Da = f(Ma), Fa = v(Ma, 2), ja = f(Fa);
              C(() => {
                L(Da, `${e(ye).prompt ?? ""} on the left`), L(ja, `Its files appear here${e(ye).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Yn, Un);
            };
            G(Sa, (Yn) => {
              e(ye).sheet === !1 ? Yn(Qa) : Yn(Rn, -1);
            });
          }
          y(cn, $n);
        };
        G(vn, (cn) => {
          e(Te) ? cn(An) : cn(Ia, -1);
        });
      }
      C(() => {
        L(_t, e(ye).title), L(sn, e(ye).blurb);
      }), y(R, he);
    };
    G(ls, (R) => {
      e(o) === "triage" && R(is);
    });
  }
  var ca = v(ls, 2);
  {
    var w = (R) => {
      var he = ta(), Ce = Qe(he);
      oo(Ce, () => e(o), (_t) => {
        {
          let Ct = /* @__PURE__ */ q(() => e(o) === "grid" ? e(fe) : ""), sn = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), on = /* @__PURE__ */ q(() => e(o) === "triage"), en = /* @__PURE__ */ q(() => e(o) === "grid" && e(Ke)), Jt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(Mt) : "plain"), tn = /* @__PURE__ */ q(() => e(o) === "grid" ? e(ge) : void 0), La = /* @__PURE__ */ q(() => !e(te)), Na = /* @__PURE__ */ q(() => e(o) === "grid" && e(j) ? e(W) : null), vn = /* @__PURE__ */ q(() => e(o) === "grid" ? ka : null);
          In(
            Gc(_t, {
              get key() {
                return e(Pe);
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
                return e(J);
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
              onState: (An) => _(N, { ...e(N), ...Ie(An) }, !0)
            }),
            (An) => _(V, An, !0),
            () => e(V)
          );
        }
      }), y(R, he);
    };
    G(ca, (R) => {
      (e(Te) || e(o) === "grid") && R(w);
    });
  }
  var T = v(ca, 2);
  {
    var D = (R) => {
      var he = Aw(), Ce = f(he);
      {
        var _t = (en) => {
          var Jt = Sw(), tn = v(Qe(Jt), 2);
          $("click", tn, ia), y(en, Jt);
        }, Ct = (en) => {
          var Jt = Mw(), tn = v(Qe(Jt), 2);
          $("click", tn, () => _(U, {}, !0)), y(en, Jt);
        }, sn = /* @__PURE__ */ q(() => Object.values(e(U)).some((en) => en.length)), on = (en) => {
          var Jt = Tw(), tn = v(Qe(Jt), 2);
          {
            var La = (Na) => {
              var vn = Ew();
              $("click", vn, () => location.assign("/add")), y(Na, vn);
            };
            G(tn, (Na) => {
              mn || Na(La);
            });
          }
          y(en, Jt);
        };
        G(Ce, (en) => {
          e(te) ? en(_t) : e(sn) ? en(Ct, 1) : en(on, -1);
        });
      }
      y(R, he);
    };
    G(T, (R) => {
      e(o) === "grid" && e(ie).total === 0 && !e(ie).loading && R(D);
    });
  }
  var H = v(T, 2);
  {
    var ne = (R) => {
      {
        let he = /* @__PURE__ */ q(() => JSON.stringify(e(ut)));
        In(
          Gc(R, {
            get key() {
              return e(he);
            },
            get grouped() {
              return e(fe);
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
            onState: (Ce) => _(ke, { ...e(ke), ...Ie(Ce) }, !0)
          }),
          (Ce) => _(K, Ce, !0),
          () => e(K)
        );
      }
    };
    G(H, (R) => {
      e(te) && R(ne);
    });
  }
  var _e = v(rn, 2);
  {
    var Me = (R) => {
      {
        let he = /* @__PURE__ */ q(() => mn ? null : e(Y).name), Ce = /* @__PURE__ */ q(() => e(te) ? null : (sn) => Jn({ photo: sn }, e(Y).at)), _t = /* @__PURE__ */ q(() => mn ? null : pr), Ct = /* @__PURE__ */ q(() => Vi ? jr : null);
        T0(R, {
          get frames() {
            return e(Y).frames;
          },
          get cover() {
            return e(Y).cover;
          },
          get origin() {
            return e(Y).origin;
          },
          get prints() {
            return e(Y).prints;
          },
          get name() {
            return e(he);
          },
          get still() {
            return e(Y).still;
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
    G(_e, (R) => {
      e(Y) && R(Me);
    });
  }
  var We = v(_e, 2);
  {
    var rt = (R) => {
      {
        let he = /* @__PURE__ */ q(() => Zn(e(pe)));
        yi(R, {
          get x() {
            return e(pe).x;
          },
          get y() {
            return e(pe).y;
          },
          get items() {
            return e(he);
          },
          onclose: Br
        });
      }
    };
    G(We, (R) => {
      e(pe) && R(rt);
    });
  }
  var nt = v(We, 2);
  let Rt;
  var Xt = f(nt);
  {
    var aa = (R) => {
      {
        let he = /* @__PURE__ */ q(() => e(A)?.text), Ce = /* @__PURE__ */ q(() => e(A)?.retries.size ? { label: "Try again", run: se } : null);
        Zc(R, {
          error: !0,
          get text() {
            return e(he);
          },
          get action() {
            return e(Ce);
          },
          onclose: () => _(A, null)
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
      var he = ta(), Ce = Qe(he);
      oo(Ce, () => e(F), (_t) => {
        {
          let Ct = /* @__PURE__ */ q(() => e(F)?.text), sn = /* @__PURE__ */ q(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          Zc(_t, {
            get text() {
              return e(Ct);
            },
            get action() {
              return e(sn);
            },
            onclose: () => _(F, null)
          });
        }
      }), y(R, he);
    };
    G(ua, (R) => {
      e(F) && R(Vt);
    });
  }
  C(() => {
    dn = Xe(rn, 1, "shell", null, dn, { bare: e(o) === "grid" }), Rt = Xe(nt, 1, "status", null, Rt, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(Y) || e(Ke) && !e(te))
    });
  }), y(n, Ht), Nt();
}
jt(["click"]);
const So = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Jc(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function zw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Qc({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Ow(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Cw = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, $c = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Lw = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), Nw = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), Iw = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), Dw = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Fw = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), jw = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Bw = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), Hw = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), qw = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), Yw = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Uw = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), Ww = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), Kw = /* @__PURE__ */ M("<button><!> <!></button>"), Gw = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), Xw = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), Vw = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), Zw = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Jw = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), Qw = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), $w = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function ey(n, t) {
  Lt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Q((() => {
    const fe = new URLSearchParams(location.search).get("list");
    return So.find((we) => we.list === fe) ?? So[0];
  })()), o = /* @__PURE__ */ Q([]), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(""), d = null, g = /* @__PURE__ */ Q(null), h = 0, m = /* @__PURE__ */ Q(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ Q(!1), p = /* @__PURE__ */ Q(!1), x = /* @__PURE__ */ Q([]), S = /* @__PURE__ */ Q(""), P = /* @__PURE__ */ Q(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ q(() => e(p) || e(s).list === "rules");
  async function N(fe = !1) {
    if (fe && (e(c) || !e(l))) return;
    const we = fe ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Pe = await Zt.out({ list: e(s).list, ...fe ? e(l) : {} });
      if (we !== h) return;
      _(o, fe ? [...e(o), ...Pe.photos] : Pe.photos), _(l, Pe.next), Pe.counts && _(i, Pe.counts);
    } catch (Pe) {
      we === h && _(u, Pe.message, !0);
    } finally {
      we === h && _(c, !1);
    }
  }
  function A(fe) {
    history.replaceState(null, "", fe === So[0] ? "/out" : `/out?list=${fe.list}`), _(s, fe), _(o, []), _(l, null), d = null, _(x, []), U(), scrollTo(0, 0), N();
  }
  async function z(fe, we) {
    U();
    const Pe = fe.shiftKey ? d : null;
    if (e(O)) {
      _(x, zw(e(x), Jc(e(o), we, Pe))), d = we;
      return;
    }
    const Ue = Pe === null ? !e(o)[we].hidden : e(o)[Pe].hidden, lt = Jc(e(o), we, Pe);
    d = we;
    try {
      const ct = await Zt.hide(lt, Ue);
      _(o, Ow(e(o), ct.photos, ct.hidden)), _(i, { ...e(i), marked: ct.marked }), _(u, "");
    } catch (ct) {
      _(u, ct.message, !0);
    }
  }
  async function F(fe) {
    try {
      await navigator.clipboard.writeText(fe.join(`
`)), _(S, fe.length === 1 ? "ID copied" : `${bt(fe.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (we) {
      _(u, we.message, !0);
    }
  }
  function I(fe) {
    _(p, fe, !0), _(x, []), d = null;
  }
  function E() {
    _(b, !1), U();
  }
  function B(fe, we) {
    if (fe.pointerType !== "mouse" || we.hidden && !e(b) || !we.th) return;
    const Pe = fe.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Ue = Pe.right + 540 < document.documentElement.clientWidth;
        _(m, {
          src: Qc(we, { large: !0, show: e(b) }),
          x: Ue ? Pe.right + 10 : Math.max(10, Pe.left - 530),
          y: Math.max(10, Math.min(Pe.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function U() {
    clearTimeout(k), _(m, null);
  }
  hn(() => (document.title = "Triaged out", N(), U)), Pt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const fe = new IntersectionObserver(([we]) => we.isIntersecting && N(!0), { rootMargin: "1200px" });
    return fe.observe(e(g)), () => fe.disconnect();
  });
  var W = $w();
  zt("scroll", ln, U), zt("blur", ln, E), zt("visibilitychange", Ru, () => document.hidden && E());
  var j = Qe(W);
  rl(j, { title: "Triaged out" });
  var ae = v(j, 2), X = f(ae), J = f(X);
  St(J, 17, () => So, (fe) => fe.list, (fe, we) => {
    var Pe = Nw(), Ue = f(Pe), lt = v(Ue);
    {
      var ct = (yt) => {
        var re = Lw(), se = f(re);
        C((Oe) => L(se, Oe), [() => bt(e(i)[e(we).list])]), y(yt, re);
      };
      G(lt, (yt) => {
        e(i) && yt(ct);
      });
    }
    C(() => {
      ve(Pe, "aria-pressed", e(we) === e(s)), L(Ue, e(we).title);
    }), $("click", Pe, () => A(e(we))), y(fe, Pe);
  });
  var ue = v(J, 2), ge = f(ue);
  {
    var Y = (fe) => {
      var we = Iw();
      C(() => ve(we, "aria-pressed", e(p))), $("click", we, () => I(!e(p))), y(fe, we);
    };
    G(ge, (fe) => {
      e(s).list !== "rules" && fe(Y);
    });
  }
  var V = v(ge, 2), te = f(V), K = v(X, 2), ke = f(K), Ee = v(ke);
  {
    var ie = (fe) => {
      var we = un();
      C((Pe) => L(we, `Another ${Pe ?? ""} have no preview to show.`), [() => bt(e(i).no_preview)]), y(fe, we);
    };
    G(Ee, (fe) => {
      e(s).list === "rules" && e(i)?.no_preview && fe(ie);
    });
  }
  var de = v(K, 2);
  {
    var pe = (fe) => {
      var we = Dw();
      y(fe, we);
    }, Ke = (fe) => {
      var we = Fw();
      y(fe, we);
    };
    G(de, (fe) => {
      e(O) ? fe(pe) : e(s).list === "picked" && fe(Ke, 1);
    });
  }
  var me = v(de, 2);
  {
    var Re = (fe) => {
      var we = jw();
      y(fe, we);
    };
    G(me, (fe) => {
      e(b) && fe(Re);
    });
  }
  var ce = v(me, 2);
  {
    var ye = (fe) => {
      var we = Bw(), Pe = f(we);
      C(() => L(Pe, `That did not work: ${e(u) ?? ""}`)), y(fe, we);
    };
    G(ce, (fe) => {
      e(u) && fe(ye);
    });
  }
  var Ze = v(ce, 2);
  St(Ze, 23, () => e(o), (fe) => fe.s, (fe, we, Pe) => {
    var Ue = Kw();
    let lt, ct;
    var yt = f(Ue);
    {
      var re = (je) => {
        var Ie = Hw(), dt = v(f(Ie), 2);
        {
          var vt = (xt) => {
            var gt = un("Hidden from Claude");
            y(xt, gt);
          };
          G(dt, (xt) => {
            e(s).list !== "rules" && xt(vt);
          });
        }
        y(je, Ie);
      }, se = (je) => {
        var Ie = Yw(), dt = Qe(Ie), vt = v(dt, 2);
        {
          var xt = (gt) => {
            var Z = qw();
            y(gt, Z);
          };
          G(vt, (gt) => {
            e(we).hidden && e(s).list !== "rules" && gt(xt);
          });
        }
        C((gt) => ve(dt, "src", gt), [() => Qc(e(we), { show: e(b) })]), y(je, Ie);
      }, Oe = (je) => {
        var Ie = Uw(), dt = f(Ie);
        C(() => L(dt, e(we).name ?? "No preview")), y(je, Ie);
      };
      G(yt, (je) => {
        e(we).hidden && !e(b) ? je(re) : e(we).th ? je(se, 1) : je(Oe, -1);
      });
    }
    var De = v(yt, 2);
    {
      var ht = (je) => {
        var Ie = Ww(), dt = f(Ie);
        C((vt) => L(dt, vt), [() => $c(e(we))]), y(je, Ie);
      }, pt = /* @__PURE__ */ q(() => $c(e(we)));
      G(De, (je) => {
        e(pt) && je(ht);
      });
    }
    C(
      (je, Ie, dt) => {
        lt = Xe(Ue, 1, "photo svelte-g686va", null, lt, je), ve(Ue, "aria-pressed", Ie), ve(Ue, "aria-label", `${e(we).name ?? "Unnamed" ?? ""}${e(we).hidden ? ", hidden from Claude" : ""}`), ve(Ue, "title", e(we).name), ct = qt(Ue, "", ct, dt);
      },
      [
        () => ({
          hidden: e(we).hidden,
          selected: e(x).includes(e(we).s)
        }),
        () => e(O) ? e(x).includes(e(we).s) : e(we).hidden,
        () => ({
          "--shape": Cw(e(we)),
          "background-image": e(we).hidden && !e(b) && e(we).th ? `url(${xi(e(we).th)})` : null
        })
      ]
    ), $("click", Ue, (je) => z(je, e(Pe))), zt("pointerenter", Ue, (je) => B(je, e(we))), zt("pointerleave", Ue, U), $("contextmenu", Ue, (je) => {
      je.preventDefault(), U(), _(P, { x: je.clientX, y: je.clientY, s: e(we).s });
    }), y(fe, Ue);
  });
  var at = v(Ze, 2);
  {
    var Te = (fe) => {
      var we = Gw();
      y(fe, we);
    }, Ae = (fe) => {
      var we = Xw(), Pe = f(we);
      C(() => L(Pe, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(fe, we);
    };
    G(at, (fe) => {
      e(c) ? fe(Te) : !e(o).length && !e(u) && fe(Ae, 1);
    });
  }
  var Ve = v(at, 2);
  In(Ve, (fe) => _(g, fe), () => e(g));
  var Ye = v(ae, 2);
  {
    var ut = (fe) => {
      var we = ta(), Pe = Qe(we);
      oo(Pe, () => e(P), (Ue) => {
        {
          let lt = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ct) => () => F([ct]))(e(P).s)
            }
          ]);
          yi(Ue, {
            get x() {
              return e(P).x;
            },
            get y() {
              return e(P).y;
            },
            get items() {
              return e(lt);
            },
            onclose: () => _(P, null)
          });
        }
      }), y(fe, we);
    };
    G(Ye, (fe) => {
      e(P) && fe(ut);
    });
  }
  var ot = v(Ye, 2);
  {
    var Mt = (fe) => {
      var we = Jw(), Pe = f(we);
      {
        var Ue = (ct) => {
          var yt = Vw(), re = f(yt);
          C(() => L(re, e(S))), y(ct, yt);
        }, lt = (ct) => {
          var yt = Zw(), re = Qe(yt), se = f(re), Oe = v(re, 2), De = f(Oe), ht = v(Oe, 2);
          C(
            (pt) => {
              L(se, `${pt ?? ""} selected`), L(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => bt(e(x).length)]
          ), $("click", Oe, () => F(e(x))), $("click", ht, () => _(x, [])), y(ct, yt);
        };
        G(Pe, (ct) => {
          e(S) ? ct(Ue) : ct(lt, -1);
        });
      }
      y(fe, we);
    };
    G(ot, (fe) => {
      (e(x).length || e(S)) && fe(Mt);
    });
  }
  var Ne = v(ot, 2);
  {
    var Je = (fe) => {
      var we = Qw();
      let Pe;
      C(() => {
        ve(we, "src", e(m).src), Pe = qt(we, "", Pe, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), y(fe, we);
    };
    G(Ne, (fe) => {
      e(m) && fe(Je);
    });
  }
  C(() => {
    ve(V, "aria-pressed", e(b)), L(te, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(ke, `${e(s).about ?? ""} `);
  }), $("click", V, () => e(b) ? E() : _(b, !0)), y(n, W), Nt();
}
jt(["click", "contextmenu"]);
var ty = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), ny = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), ay = /* @__PURE__ */ M("<div></div> <!>", 1);
function Ql(n, t) {
  Lt(t, !0);
  let a = oe(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = oe(t, "onpress", 3, () => {
  }), s = oe(t, "word", 3, "marked"), o = oe(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Q(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(p, x) {
    if (p.pointerType !== "mouse") return;
    const S = p.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const P = S.right + 340 < document.documentElement.clientWidth;
        _(
          i,
          {
            s: x.s,
            x: P ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), _(i, null);
  }
  Pt(() => () => clearTimeout(c));
  var g = ay();
  zt("scroll", ln, d);
  var h = Qe(g);
  let m;
  St(h, 23, () => t.faces, (p) => p.id, (p, x, S) => {
    var P = ty();
    let O;
    var N = f(P);
    C(
      (A, z, F) => {
        ve(P, "aria-pressed", A), ve(P, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), O = Xe(P, 1, "svelte-1v0n1ex", null, O, F), ve(N, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), $("click", P, () => r()(e(x))), zt("pointerenter", P, (A) => u(A, e(x))), zt("pointerleave", P, d), y(p, P);
  });
  var k = v(h, 2);
  {
    var b = (p) => {
      var x = ny();
      let S;
      C(
        (P) => {
          ve(x, "src", P), S = qt(x, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => _s(e(i).s)]
      ), y(p, x);
    };
    G(k, (p) => {
      e(i) && p(b);
    });
  }
  C(() => m = Xe(h, 1, "faces svelte-1v0n1ex", null, m, { good: o() })), y(n, g), Nt();
}
jt(["click"]);
const eu = 40;
function ry(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Sr = (n) => n.trim().split(/\s+/).join(" ");
function sy(n, t, a, r) {
  return r.size ? { action: "name", name: Sr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Sr(n), grp: t.grp };
}
const oy = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function ly(n) {
  return oy.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function tu(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function $l(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var iy = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), cy = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), uy = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function nu(n, t) {
  Lt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Q(Bt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Zt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Sr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(sy(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = uy(), u = f(c);
  St(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var F = iy();
    C(() => ve(F, "src", `/f/${z ?? ""}`)), y(A, F);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), m = v(d, 2), k = f(m), b = f(k), p = v(k, 2), x = f(p), S = v(p, 2), P = f(S), O = v(m, 2);
  {
    var N = (A) => {
      var z = cy(), F = f(z), I = f(F), E = v(F, 2);
      Ql(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (B) => _(o, $l(e(o), B.id), !0)
      }), C((B) => L(I, B), [
        () => e(o).size ? `${bt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, z);
    };
    G(O, (A) => {
      e(s) && A(N);
    });
  }
  C(
    (A, z) => {
      ve(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = A, L(b, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(p, "aria-expanded", e(s) !== null), L(x, e(s) ? "Hide them" : "See them all"), S.disabled = a(), L(P, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Sr(e(r)),
      () => bt(t.group.photos)
    ]
  ), zt("submit", d, i), lo(g, () => e(r), (A) => _(r, A)), $("click", p, l), $("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Nt();
}
jt(["click"]);
var dy = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), fy = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), hy = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), vy = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), au = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), gy = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), ru = /* @__PURE__ */ M("<button> </button>"), py = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), my = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), _y = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), by = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function wy(n, t) {
  Lt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Q(Bt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Q(Bt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(""), u = /* @__PURE__ */ Q(!1);
  Pt(() => {
    t.version;
    const j = t.person.id;
    let ae = !0;
    return Zt.faces({ person: j }).then(
      (X) => {
        ae && (_(r, X.faces), _(s, X.wrong), _(o, tu(e(o), e(r)), !0), _(l, tu(e(l), e(s)), !0));
      },
      (X) => ae && t.onfail(X)
    ), () => ae = !1;
  });
  const d = /* @__PURE__ */ q(() => ly(e(r) ?? [])), g = (j) => _(o, $l(e(o), j.id), !0);
  async function h(j) {
    await t.onanswer(j) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function m(j) {
    j.preventDefault();
    const ae = Sr(e(c));
    if (!ae || ae === t.person.name) return _(u, !1);
    const X = t.people.find((J) => J.id !== t.person.id && J.name.toLowerCase() === ae.toLowerCase());
    X && !confirm(`${X.name} is already here. Make ${t.person.name} and ${X.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ae }) && _(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (j) => t.onanswer({ action: "yes", person: t.person.id, faces: j });
  var p = by(), x = Qe(p), S = f(x);
  {
    var P = (j) => {
      var ae = dy(), X = f(ae);
      ai(X);
      var J = v(X, 2), ue = v(J, 2);
      C(() => J.disabled = a()), zt("submit", ae, m), lo(X, () => e(c), (ge) => _(c, ge)), $("click", ue, () => _(u, !1)), y(j, ae);
    }, O = (j) => {
      var ae = fy(), X = Qe(ae), J = f(X), ue = v(X, 2), ge = f(ue), Y = v(ue, 2), V = v(Y, 2);
      C(
        (te) => {
          L(J, t.person.name), L(ge, `See ${te ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), V.disabled = a();
        },
        [() => bt(t.person.photos)]
      ), $("click", ue, () => location.assign(`/?person=${t.person.id}`)), $("click", Y, () => (_(c, t.person.name, !0), _(u, !0))), $("click", V, k), y(j, ae);
    };
    G(S, (j) => {
      e(u) ? j(P) : j(O, -1);
    });
  }
  var N = v(x, 2);
  {
    var A = (j) => {
      var ae = hy();
      y(j, ae);
    }, z = (j) => {
      var ae = vy(), X = f(ae);
      C(() => L(X, `No faces are ${t.person.name ?? ""}’s any more.`)), y(j, ae);
    }, F = (j) => {
      var ae = gy(), X = Qe(ae), J = f(X);
      St(J, 17, () => e(d), (te) => te.level, (te, K) => {
        var ke = au(), Ee = f(ke), ie = v(Ee), de = f(ie);
        C(
          (pe) => {
            L(Ee, `${e(K).title ?? ""} `), L(de, pe);
          },
          [() => bt(e(K).faces.length)]
        ), $("click", ke, () => document.getElementById(e(K).level)?.scrollIntoView({ behavior: "smooth" })), y(te, ke);
      });
      var ue = v(J, 2);
      {
        var ge = (te) => {
          var K = au(), ke = f(K), Ee = v(ke), ie = f(Ee);
          C(
            (de) => {
              L(ke, `Not ${t.person.name ?? ""} `), L(ie, de);
            },
            [() => bt(e(s).length)]
          ), $("click", K, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), y(te, K);
        };
        G(ue, (te) => {
          e(s).length && te(ge);
        });
      }
      var Y = v(X, 2), V = f(Y);
      C(() => L(V, `Press the ones that are not ${t.person.name ?? ""}.`)), y(j, ae);
    };
    G(N, (j) => {
      e(r) === null ? j(A) : e(d).length ? j(F, -1) : j(z, 1);
    });
  }
  var I = v(N, 2);
  St(I, 17, () => e(d), (j) => j.level, (j, ae) => {
    const X = /* @__PURE__ */ q(() => e(ae).faces.filter((ie) => !e(o).has(ie.id)).map((ie) => ie.id));
    var J = py(), ue = f(J), ge = f(ue), Y = f(ge), V = v(ge, 2);
    {
      var te = (ie) => {
        var de = ru(), pe = f(de);
        C(() => {
          de.disabled = a() || !e(X).length, L(pe, e(X).length < e(ae).faces.length ? "The unmarked ones are right" : "These are all right");
        }), $("click", de, () => b(e(X))), y(ie, de);
      };
      G(V, (ie) => {
        e(ae).level !== "said" && ie(te);
      });
    }
    var K = v(ue, 2), ke = f(K), Ee = v(K, 2);
    Ql(Ee, {
      get faces() {
        return e(ae).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), C(() => {
      ve(J, "id", e(ae).level), L(Y, e(ae).title), L(ke, e(ae).about);
    }), y(j, J);
  });
  var E = v(I, 2);
  {
    var B = (j) => {
      var ae = my(), X = f(ae), J = f(X), ue = f(J), ge = v(J, 2);
      {
        var Y = (ke) => {
          var Ee = ru(), ie = f(Ee);
          C(
            (de) => {
              Ee.disabled = a(), L(ie, `${de ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${bt(e(l).size)} are`
            ]
          ), $("click", Ee, () => b([...e(l)])), y(ke, Ee);
        };
        G(ge, (ke) => {
          e(l).size && ke(Y);
        });
      }
      var V = v(X, 2), te = f(V), K = v(V, 2);
      Ql(K, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (ke) => _(l, $l(e(l), ke.id), !0)
      }), C(() => {
        L(ue, `Not ${t.person.name ?? ""}`), L(te, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), y(j, ae);
    };
    G(E, (j) => {
      e(s).length && j(B);
    });
  }
  var U = v(E, 2);
  {
    var W = (j) => {
      var ae = _y(), X = f(ae), J = f(X), ue = v(X, 2), ge = f(ue), Y = v(ue, 2), V = v(Y, 2), te = v(V, 2);
      C(
        (K, ke) => {
          L(J, K), ue.disabled = a(), L(ge, `Not ${t.person.name ?? ""}`), V.disabled = ke;
        },
        [
          () => bt(e(o).size),
          () => a() || !Sr(e(i))
        ]
      ), zt("submit", ae, (K) => {
        K.preventDefault(), Sr(e(i)) && h({
          action: "name",
          name: Sr(e(i)),
          faces: [...e(o)]
        });
      }), $("click", ue, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), lo(Y, () => e(i), (K) => _(i, K)), $("click", te, () => _(o, /* @__PURE__ */ new Set(), !0)), y(j, ae);
    };
    G(U, (j) => {
      e(o).size && j(W);
    });
  }
  y(n, p), Nt();
}
jt(["click"]);
var yy = /* @__PURE__ */ M("<option></option>"), xy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), ky = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Sy = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), My = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Ey = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Ty = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Ay = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), Ry = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), Py = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), zy = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Oy = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), Cy = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Ly = /* @__PURE__ */ M("<button>Show more</button>"), Ny = /* @__PURE__ */ M("<button> </button>"), Iy = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Dy = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Fy(n, t) {
  Lt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(Bt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Q(Bt(eu)), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(!1);
  const g = /* @__PURE__ */ q(() => e(r)?.people.find((X) => X.id === e(i)) ?? null), h = /* @__PURE__ */ q(() => ry(e(r)?.groups ?? [])), m = /* @__PURE__ */ q(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = (X) => _(s, X.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      _(r, await Zt.people()), li(l);
    } catch (X) {
      k(X);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function x(X) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: J } = await Zt.name(X);
      return await p(), X.action === "rename" && S(J, !0), !0;
    } catch (J) {
      return k(J), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(X, J = !1) {
    const ue = X ? `/people?who=${X}` : "/people";
    J ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), _(i, X, !0), scrollTo(0, 0);
  }
  hn(() => (p(), () => clearTimeout(b))), Pt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var P = Dy();
  zt("popstate", ln, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Qe(P);
  rl(O, { title: "People" });
  var N = v(O, 2);
  St(N, 21, () => e(r)?.people ?? [], (X) => X.id, (X, J) => {
    var ue = yy(), ge = {};
    C(() => {
      ge !== (ge = e(J).name) && (ue.value = (ue.__value = e(J).name) ?? "");
    }), y(X, ue);
  });
  var A = v(N, 2), z = f(A);
  {
    var F = (X) => {
      var J = xy(), ue = f(J);
      C(() => L(ue, `That did not work: ${e(s) ?? ""}`)), y(X, J);
    };
    G(z, (X) => {
      e(s) && X(F);
    });
  }
  var I = v(z, 2);
  {
    var E = (X) => {
      var J = ky();
      y(X, J);
    };
    G(I, (X) => {
      e(r)?.failed && X(E);
    });
  }
  var B = v(I, 2);
  {
    var U = (X) => {
      var J = ta(), ue = Qe(J);
      {
        var ge = (Y) => {
          var V = Sy();
          y(Y, V);
        };
        G(ue, (Y) => {
          e(s) || Y(ge);
        });
      }
      y(X, J);
    }, W = (X) => {
      var J = My();
      y(X, J);
    }, j = (X) => {
      var J = Ey(), ue = Qe(J), ge = v(ue, 2);
      oo(ge, () => e(g).id, (Y) => {
        wy(Y, {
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
          onanswer: x,
          onfail: k
        });
      }), $("click", ue, () => S(null)), y(X, J);
    }, ae = (X) => {
      var J = Iy(), ue = Qe(J);
      {
        var ge = (Te) => {
          var Ae = zy();
          St(Ae, 21, () => e(r).people, (Ve) => Ve.id, (Ve, Ye) => {
            var ut = Py(), ot = f(ut);
            {
              var Mt = (ct) => {
                var yt = Ty();
                C(() => ve(yt, "src", `/f/${e(Ye).face ?? ""}`)), y(ct, yt);
              }, Ne = (ct) => {
                var yt = Ay();
                y(ct, yt);
              };
              G(ot, (ct) => {
                e(Ye).face ? ct(Mt) : ct(Ne, -1);
              });
            }
            var Je = v(ot, 2), fe = f(Je), we = v(Je, 2), Pe = f(we), Ue = v(we, 2);
            {
              var lt = (ct) => {
                var yt = Ry(), re = f(yt);
                C((se) => L(re, `${se ?? ""} to check`), [() => bt(e(Ye).unsure)]), y(ct, yt);
              };
              G(Ue, (ct) => {
                e(Ye).unsure && ct(lt);
              });
            }
            C(
              (ct) => {
                L(fe, e(Ye).name), L(Pe, `${ct ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => bt(e(Ye).photos)]
            ), $("click", ut, () => S(e(Ye).id)), y(Ve, ut);
          }), y(Te, Ae);
        };
        G(ue, (Te) => {
          e(r).people.length && Te(ge);
        });
      }
      var Y = v(ue, 2);
      {
        var V = (Te) => {
          var Ae = Cy(), Ve = v(f(Ae), 4);
          St(Ve, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (ot) => ot.grp, (ot, Mt) => {
            nu(ot, {
              get group() {
                return e(Mt);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var Ye = v(Ve, 2);
          {
            var ut = (ot) => {
              var Mt = Oy(), Ne = f(Mt), Je = f(Ne);
              C((fe) => L(Je, `Show all ${fe ?? ""}`), [() => bt(e(h).pets.length)]), $("click", Ne, () => _(d, !0)), y(ot, Mt);
            };
            G(Ye, (ot) => {
              e(h).pets.length > a && !e(d) && ot(ut);
            });
          }
          y(Te, Ae);
        };
        G(Y, (Te) => {
          e(h).pets.length && Te(V);
        });
      }
      var te = v(Y, 2), K = f(te), ke = f(K), Ee = v(K, 2), ie = f(Ee);
      {
        var de = (Te) => {
          var Ae = un("Finding more photos of the people you named…");
          y(Te, Ae);
        }, pe = (Te) => {
          var Ae = un();
          C((Ve) => L(Ae, `${Ve ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => bt(e(h).likely.length)]), y(Te, Ae);
        }, Ke = (Te) => {
          var Ae = un("Everybody you seem to know has a name.");
          y(Te, Ae);
        };
        G(ie, (Te) => {
          e(r).matching ? Te(de) : e(h).likely.length ? Te(pe, 1) : Te(Ke, -1);
        });
      }
      var me = v(Ee, 2);
      St(me, 17, () => e(m).slice(0, e(c)), (Te) => Te.grp, (Te, Ae) => {
        nu(Te, {
          get group() {
            return e(Ae);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var Re = v(me, 2), ce = f(Re);
      {
        var ye = (Te) => {
          var Ae = Ly();
          $("click", Ae, () => _(c, e(c) + eu)), y(Te, Ae);
        };
        G(ce, (Te) => {
          e(m).length > e(c) && Te(ye);
        });
      }
      var Ze = v(ce, 2);
      {
        var at = (Te) => {
          var Ae = Ny(), Ve = f(Ae);
          C((Ye) => L(Ve, `Include ${Ye ?? ""} who look like strangers`), [() => bt(e(h).others.length)]), $("click", Ae, () => _(u, !0)), y(Te, Ae);
        };
        G(Ze, (Te) => {
          e(h).others.length && !e(u) && Te(at);
        });
      }
      C(() => L(ke, e(r).people.length ? "Who else is here" : "Who is here")), y(X, J);
    };
    G(B, (X) => {
      e(r) === null ? X(U) : e(r).ready ? e(g) ? X(j, 2) : X(ae, -1) : X(W, 1);
    });
  }
  y(n, P), Nt();
}
jt(["click"]);
Uv();
_i();
const jy = { "/add": qg, "/people": Fy, "/out": ey };
nh(jy[location.pathname] ?? Pw, { target: document.getElementById("app") });
