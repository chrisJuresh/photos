var Wo = Array.isArray, Td = Array.prototype.indexOf, Ao = Array.prototype.includes, Ko = Array.from, Ad = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, Rd = Object.getOwnPropertyDescriptors, Xc = Object.prototype, Pd = Array.prototype, Gl = Object.getPrototypeOf, Ti = Object.isExtensible;
function fs(t) {
  return typeof t == "function";
}
const Yt = () => {
};
function zd(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function Vc() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function Xl(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function Gr(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const Cn = 2, xs = 4, Go = 8, Jc = 1 << 24, da = 16, ha = 32, cr = 64, Sl = 128, fa = 512, En = 1024, Tn = 2048, Aa = 4096, Un = 8192, ra = 16384, $r = 32768, Ml = 1 << 25, ur = 65536, Ro = 1 << 17, Od = 1 << 18, Rs = 1 << 19, Cd = 1 << 20, Ya = 1 << 25, Zr = 65536, Po = 1 << 21, ps = 1 << 22, Tr = 1 << 23, Ar = Symbol("$state"), Zc = Symbol("legacy props"), Ld = Symbol(""), Qc = Symbol("attributes"), El = Symbol("class"), Tl = Symbol("style"), Al = Symbol("text"), yo = Symbol("form reset"), oo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Nd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function $c(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Id() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Dd(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Fd(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function jd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Bd(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Hd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function qd(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Yd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ud() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Wd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Kd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Gd = 1, Xd = 2, eu = 4, Vd = 8, Jd = 16, Zd = 1, Qd = 4, $d = 8, ef = 16, tf = 1, nf = 2, af = 4, tu = 1, rf = 2, Mn = Symbol("uninitialized"), sf = "http://www.w3.org/1999/xhtml";
function of() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function lf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function cf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function nu(t) {
  return t === this.v;
}
function uf(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function au(t) {
  return !uf(t, this.v);
}
const df = [];
function Ai(t, n = !1, a = !1) {
  return xo(t, /* @__PURE__ */ new Map(), "", df, null, a);
}
function xo(t, n, a, r, s = null, o = !1) {
  if (typeof t == "object" && t !== null) {
    var l = n.get(t);
    if (l !== void 0) return l;
    if (t instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(t)
    );
    if (t instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(t)
    );
    if (Wo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = xo(u, n, a, r, null, o));
      }
      return i;
    }
    if (Gl(t) === Xc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = xo(
          // @ts-expect-error
          t[d],
          n,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (t instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(t)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    t.toJSON == "function" && !o)
      return xo(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        n,
        a,
        r,
        // Associate the instance with the toJSON clone
        t
      );
  }
  if (t instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      t
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(t)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      t
    );
  }
}
let In = null;
function ks(t) {
  In = t;
}
function Ct(t, n = !1, a) {
  In = {
    p: In,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      It
    ),
    l: null
  };
}
function Lt(t) {
  var n = (
    /** @type {ComponentContext} */
    In
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      ku(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, In = n.p, t ?? /** @type {T} */
  {};
}
function ru() {
  return !0;
}
let Wr = [];
function su() {
  var t = Wr;
  Wr = [], zd(t);
}
function Ma(t) {
  if (Wr.length === 0 && !Zs) {
    var n = Wr;
    queueMicrotask(() => {
      n === Wr && su();
    });
  }
  Wr.push(t);
}
function ff() {
  for (; Wr.length > 0; )
    su();
}
function ou(t) {
  var n = It;
  if (n === null)
    return qt.f |= Tr, t;
  if ((n.f & $r) === 0 && (n.f & xs) === 0)
    throw t;
  Sr(t, n);
}
function Sr(t, n) {
  if (!(n !== null && (n.f & ra) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Sl) !== 0) {
        if ((n.f & $r) === 0)
          throw t;
        try {
          n.b.error(t);
          return;
        } catch (a) {
          t = a;
        }
      }
      n = n.parent;
    }
    throw t;
  }
}
const hf = -7169;
function bn(t, n) {
  t.f = t.f & hf | n;
}
function Vl(t) {
  (t.f & fa) !== 0 || t.deps === null ? bn(t, En) : bn(t, Aa);
}
function lu(t) {
  if (t !== null)
    for (const n of t)
      (n.f & Cn) === 0 || (n.f & Zr) === 0 || (n.f ^= Zr, lu(
        /** @type {Derived} */
        n.deps
      ));
}
function iu(t, n, a) {
  (t.f & Tn) !== 0 ? n.add(t) : (t.f & Aa) !== 0 && a.add(t), lu(t.deps), bn(t, En);
}
let ho = !1;
function vf(t) {
  var n = ho;
  try {
    return ho = !1, [t(), ho];
  } finally {
    ho = n;
  }
}
function Jl(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, Ma(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Ri = !1;
function gf() {
  Ri || (Ri = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[yo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function pf(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  co(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function Ka(t) {
  var n = qt, a = It;
  va(null), Wa(null);
  try {
    return t();
  } finally {
    va(n), Wa(a);
  }
}
function mf(t, n, a, r = a) {
  t.addEventListener(n, () => Ka(a));
  const s = (
    /** @type {any} */
    t[yo]
  );
  s ? t[yo] = () => {
    s(), r(!0);
  } : t[yo] = () => r(!0), gf();
}
function cu(t) {
  let n = 0, a = Qr(0), r;
  return () => {
    ti() && (e(a), Xo(() => (n === 0 && (r = hn(() => t(() => Qs(a)))), n += 1, () => {
      Ma(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, Qs(a));
      });
    })));
  };
}
var _f = ur | Rs;
function bf(t, n, a, r) {
  new wf(t, n, a, r);
}
class wf {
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
  #_ = cu(() => (this.#d = Qr(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(n, a, r, s) {
    this.#e = n, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        It
      );
      l.b = this, l.f |= Sl, r(o);
    }, this.parent = /** @type {Effect} */
    It.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = zs(() => {
      this.#h();
    }, _f);
  }
  #m() {
    try {
      this.#o = ca(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(n);
    Ma(s), a && (this.#i = ca(() => {
      a(
        this.#e,
        () => n,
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
  #b(n) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        cf();
        return;
      }
      a = !0, r && Kd(), this.#i !== null && Vr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        Sr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = ca(() => n(this.#e)), Ma(() => {
      var a = this.#s = document.createDocumentFragment(), r = or();
      a.append(r), this.#o = this.#v(() => ca(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Vr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Nt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = ca(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        ai(this.#o, n);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = ca(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Nt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(n) {
    this.is_pending = !1, n.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(n) {
    iu(n, this.#f, this.#p);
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
  #v(n) {
    var a = It, r = qt, s = In;
    Wa(this.#r), va(this.#r), ks(this.#r.ctx);
    try {
      return Rr.ensure(), n();
    } catch (o) {
      return ou(o), null;
    } finally {
      Wa(a), va(r), ks(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(n, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(n, a);
      return;
    }
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && Vr(this.#a, () => {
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
  update_pending_count(n, a) {
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, Ma(() => {
      this.#u = !1, this.#d && Ss(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    Nt?.is_fork ? (this.#o && Nt.skip_effect(this.#o), this.#a && Nt.skip_effect(this.#a), this.#i && Nt.skip_effect(this.#i), Nt.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Qn(this.#o), this.#o = null), this.#a && (Qn(this.#a), this.#a = null), this.#i && (Qn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return ca(() => {
            var i = (
              /** @type {Effect} */
              It
            );
            i.b = this, i.f |= Sl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Sr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ma(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        Sr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Sr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function yf(t, n, a, r) {
  const s = eo;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    It
  ), c = xf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & ra) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (S) {
        Sr(S, i);
      }
      zo();
    }
  }
  var v = uu();
  if (a.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(a.map((g) => /* @__PURE__ */ kf(g))).then(d).catch((g) => Sr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), zo();
  }) : h();
}
function xf() {
  var t = (
    /** @type {Effect} */
    It
  ), n = qt, a = In, r = (
    /** @type {Batch} */
    Nt
  );
  return function(o = !0) {
    Wa(t), va(n), ks(a), o && (t.f & ra) === 0 && (r?.activate(), r?.apply());
  };
}
function zo(t = !0) {
  Wa(null), va(null), ks(null), t && Nt?.deactivate();
}
function uu() {
  var t = (
    /** @type {Effect} */
    It
  ), n = t.b, a = (
    /** @type {Batch} */
    Nt
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function eo(t) {
  var n = Cn | Tn;
  return It !== null && (It.f |= Rs), {
    ctx: In,
    deps: null,
    effects: null,
    equals: nu,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Mn
    ),
    wv: 0,
    parent: It,
    ac: null
  };
}
const Us = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function kf(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    It
  );
  r === null && Id();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Qr(
    /** @type {V} */
    Mn
  ), l = !qt, i = /* @__PURE__ */ new Set();
  return Ff(() => {
    var c = (
      /** @type {Effect} */
      It
    ), u = Vc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== oo && u.reject(g);
      }).finally(zo);
    } catch (g) {
      u.reject(g), zo();
    }
    var d = (
      /** @type {Batch} */
      Nt
    );
    if (l) {
      if ((c.f & $r) !== 0)
        var v = uu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Us);
      else
        for (const g of i.values())
          g.reject(Us);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, S = void 0) => {
      v?.(), i.delete(u), S !== Us && (d.activate(), S ? (o.f |= Tr, Ss(o, S)) : ((o.f & Tr) !== 0 && (o.f ^= Tr), Ss(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), co(() => {
    for (const c of i)
      c.reject(Us);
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
function q(t) {
  const n = /* @__PURE__ */ eo(t);
  return Au(n), n;
}
// @__NO_SIDE_EFFECTS__
function lo(t) {
  const n = /* @__PURE__ */ eo(t);
  return n.equals = au, n;
}
function Sf(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      Qn(
        /** @type {Effect} */
        n[a]
      );
  }
}
function Zl(t) {
  var n, a = It, r = t.parent;
  if (!dr && r !== null && t.v !== Mn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ra | Un)) !== 0)
    return of(), t.v;
  Wa(r);
  try {
    t.f &= ~Zr, Sf(t), n = Ou(t);
  } finally {
    Wa(a);
  }
  return n;
}
function du(t) {
  var n = Zl(t);
  if (!t.equals(n) && (t.wv = Pu(), (!Nt?.is_fork || t.deps === null) && (Nt !== null ? (Nt.capture(t, n, !0), Rl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    bn(t, En);
    return;
  }
  dr || (Ea !== null ? (ti() || Nt?.is_fork) && Ea.set(t, n) : Vl(t));
}
function Mf(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && Ka(() => {
        n.ac.abort(oo), n.ac = null;
      }), n.fn !== null && (n.teardown = Yt), to(n, 0), ni(n));
}
function fu(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Ms(n);
}
let nl = null, ss = null, Nt = null, Rl = null, Ea = null, Pl = null, Zs = !1, al = !1, hs = null, ko = null;
var Pi = 0;
let Ef = 1;
class Rr {
  id = Ef++;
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
    ss === null ? nl = ss = this : (ss.#t = this, this.#n = ss), ss = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var n = r, a = !1; n.parent !== null; ) {
        if (this.#f.has(n)) {
          a = !0;
          break;
        }
        n = n.parent;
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
  skip_effect(n) {
    this.#f.has(n) || this.#f.set(n, { d: [], m: [] }), this.#p.delete(n);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(n, a = (r) => this.schedule(r)) {
    var r = this.#f.get(n);
    if (r) {
      this.#f.delete(n);
      for (var s of r.d)
        bn(s, Tn), a(s);
      for (s of r.m)
        bn(s, Aa), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, Pi++ > 1e3 && (this.#v(), Af());
    for (const c of this.#c)
      this.#u.delete(c), bn(c, Tn), this.schedule(c);
    for (const c of this.#u)
      bn(c, Aa), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = hs = [], r = [], s = ko = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw gu(c), this.#_() || this.discard(), u;
      }
    if (Nt = null, s.length > 0) {
      var o = Rr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (hs = null, ko = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        vu(c, u);
      s.length > 0 && /** @type {unknown} */
      Nt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Rl = this, zi(r), zi(a), Rl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Nt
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
  #y(n, a, r) {
    n.f ^= En;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (ha | cr)) !== 0, i = l && (o & En) !== 0, c = i || (o & Un) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= En : (o & xs) !== 0 ? a.push(s) : uo(s) && ((o & da) !== 0 && this.#u.add(s), Ms(s));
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
    for (var n = this.#n; n !== null; ) {
      if (!n.is_fork) {
        for (const [a, [, r]] of this.current)
          if (n.current.has(a) && !r)
            return n;
      }
      n = n.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(n) {
    for (const [r, s] of n.current)
      !this.previous.has(r) && n.previous.has(r) && this.previous.set(r, n.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of n.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    n.async_deriveds.clear(), this.transfer_effects(n.#c, n.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Cn) !== 0 && (r.f & (Tn | Aa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Cn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ps | da) && !this.async_deriveds.has(l) && (this.#u.delete(l), bn(l, Tn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#v(), Nt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(n) {
    for (var a = 0; a < n.length; a += 1)
      iu(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== Mn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Tr) === 0 && (this.current.set(n, [a, r]), Ea?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    Nt = this;
  }
  deactivate() {
    Nt = null, Ea = null;
  }
  flush() {
    try {
      al = !0, Nt = this, this.#m();
    } finally {
      Pi = 0, Pl = null, hs = null, ko = null, al = !1, Nt = null, Ea = null, Xr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(Us);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let v = nl; v !== null; v = v.#t) {
      var n = v.id < this.id, a = [];
      for (const [h, [g, S]] of this.current) {
        if (v.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (n && g !== r)
            v.current.set(h, [g, S]);
          else
            continue;
        }
        a.push(h);
      }
      if (n)
        for (const [h, g] of this.async_deriveds) {
          const S = v.async_deriveds.get(h);
          S && g.promise.then(S.resolve).catch(S.reject);
        }
      var s = [...v.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        v.current.get(h)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          n && v.discard();
        else if (a.length > 0) {
          if (n)
            for (const h of this.#p)
              v.unskip_effect(h, (g) => {
                (g.f & (da | ps)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            hu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const S = this.current.get(h);
            return S ? S[0] !== g[0] || S[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ra | Un | Ro)) === 0 && Ql(h, u, i) && ((h.f & (ps | da)) !== 0 ? (bn(h, Tn), v.schedule(h)) : v.#c.add(h));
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
  increment(n, a) {
    if (this.#o += 1, n) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(n, a) {
    if (this.#o -= 1, n) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Ma(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(n, a) {
    for (const r of n)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    n.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(n) {
    this.#l.add(n);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(n) {
    this.#r.add(n);
  }
  settled() {
    return (this.#i ??= Vc()).promise;
  }
  static ensure() {
    if (Nt === null) {
      const n = Nt = new Rr();
      !al && !Zs && Ma(() => {
        n.#e || n.flush();
      });
    }
    return Nt;
  }
  apply() {
    {
      Ea = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (Pl = n, n.b?.is_pending && (n.f & (xs | Go | Jc)) !== 0 && (n.f & $r) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (hs !== null && a === It && (qt === null || (qt.f & Cn) === 0))
        return;
      if ((r & (cr | ha)) !== 0) {
        if ((r & En) === 0)
          return;
        a.f ^= En;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? nl = a : n.#t = a, a === null ? ss = n : a.#n = n, this.linked = !1;
    }
  }
}
function Tf(t) {
  var n = Zs;
  Zs = !0;
  try {
    for (var a; ; ) {
      if (ff(), Nt === null)
        return (
          /** @type {T} */
          a
        );
      Nt.flush();
    }
  } finally {
    Zs = n;
  }
}
function Af() {
  try {
    Hd();
  } catch (t) {
    Sr(t, Pl);
  }
}
let er = null;
function zi(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (ra | Un)) === 0 && uo(r) && (er = /* @__PURE__ */ new Set(), Ms(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Mu(r), er?.size > 0)) {
        Xr.clear();
        for (const s of er) {
          if ((s.f & (ra | Un)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            er.has(l) && (er.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ra | Un)) === 0 && Ms(c);
          }
        }
        er.clear();
      }
    }
    er = null;
  }
}
function hu(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Cn) !== 0 ? hu(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (ps | da)) !== 0 && (o & Tn) === 0 && Ql(s, n, r) && (bn(s, Tn), $l(
        /** @type {Effect} */
        s
      ));
    }
}
function Ql(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Ao.call(n, s))
        return !0;
      if ((s.f & Cn) !== 0 && Ql(
        /** @type {Derived} */
        s,
        n,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(t, !1), !1;
}
function $l(t) {
  Nt.schedule(t);
}
function vu(t, n) {
  if (!((t.f & ha) !== 0 && (t.f & En) !== 0)) {
    (t.f & Tn) !== 0 ? n.d.push(t) : (t.f & Aa) !== 0 && n.m.push(t), bn(t, En);
    for (var a = t.first; a !== null; )
      vu(a, n), a = a.next;
  }
}
function gu(t) {
  bn(t, En);
  for (var n = t.first; n !== null; )
    gu(n), n = n.next;
}
let Oo = /* @__PURE__ */ new Set();
const Xr = /* @__PURE__ */ new Map();
let pu = !1;
function Qr(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: nu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(t, n) {
  const a = Qr(t);
  return Au(a), a;
}
// @__NO_SIDE_EFFECTS__
function Rf(t, n = !1, a = !0) {
  const r = Qr(t);
  return n || (r.equals = au), r;
}
function _(t, n, a = !1) {
  qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ta || (qt.f & Ro) !== 0) && ru() && (qt.f & (Cn | da | ps | Ro)) !== 0 && (Ua === null || !Ua.has(t)) && Wd();
  let r = a ? Bt(n) : n;
  return Ss(t, r, ko);
}
function Ss(t, n, a = null) {
  if (!t.equals(n)) {
    Xr.set(t, dr ? n : t.v);
    var r = Rr.ensure();
    if (r.capture(t, n), (t.f & Cn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Tn) !== 0 && Zl(s), Ea === null && Vl(s);
    }
    t.wv = Pu(), mu(t, Tn, a), It !== null && (It.f & En) !== 0 && (It.f & (ha | cr)) === 0 && (la === null ? Hf([t]) : la.push(t)), !r.is_fork && Oo.size > 0 && !pu && Pf();
  }
  return n;
}
function Pf() {
  pu = !1;
  for (const t of Oo) {
    (t.f & En) !== 0 && bn(t, Aa);
    let n;
    try {
      n = uo(t);
    } catch {
      n = !0;
    }
    n && Ms(t);
  }
  Oo.clear();
}
function ei(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return _(t, a), r;
}
function Qs(t) {
  _(t, t.v + 1);
}
function mu(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Tn) === 0;
      if (c && bn(l, n), (i & Ro) !== 0)
        Oo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Cn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ea?.delete(u), (i & Zr) === 0 && (i & fa && (It === null || (It.f & Po) === 0) && (l.f |= Zr), mu(u, Aa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & da) !== 0 && er !== null && er.add(d), a !== null ? a.push(d) : $l(d);
      }
    }
}
function Bt(t) {
  if (typeof t != "object" || t === null || Ar in t)
    return t;
  const n = Gl(t);
  if (n !== Xc && n !== Pd)
    return t;
  var a = /* @__PURE__ */ new Map(), r = Wo(t), s = /* @__PURE__ */ V(0), o = Jr, l = (i) => {
    if (Jr === o)
      return i();
    var c = qt, u = Jr;
    va(null), Li(o);
    var d = i();
    return va(c), Li(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Yd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ V(u.value);
          return a.set(c, v), v;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Mn));
            a.set(c, d), Qs(s);
          }
        } else
          _(u, Mn), Qs(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Ar)
          return t;
        var d = a.get(c), v = c in i;
        if (d === void 0 && (!v || Er(i, c)?.writable) && (d = l(() => {
          var g = Bt(v ? i[c] : Mn), S = /* @__PURE__ */ V(g);
          return S;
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
          var v = a.get(c), h = v?.v;
          if (v !== void 0 && h !== Mn)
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
        if (c === Ar)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Mn || Reflect.has(i, c);
        if (u !== void 0 || It !== null && (!d || Er(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Bt(i[c]) : Mn, g = /* @__PURE__ */ V(h);
            return g;
          }), a.set(c, u));
          var v = e(u);
          if (v === Mn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = a.get(c), h = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var S = a.get(g + "");
            S !== void 0 ? _(S, Mn) : g in i && (S = l(() => /* @__PURE__ */ V(Mn)), a.set(g + "", S));
          }
        if (v === void 0)
          (!h || Er(i, c)?.writable) && (v = l(() => /* @__PURE__ */ V(void 0)), _(v, Bt(u)), a.set(c, v));
        else {
          h = v.v !== Mn;
          var m = l(() => Bt(u));
          _(v, m);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= k.v && _(k, M + 1);
          }
          Qs(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = a.get(v);
          return h === void 0 || h.v !== Mn;
        });
        for (var [u, d] of a)
          d.v !== Mn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Ud();
      }
    }
  );
}
function Oi(t) {
  try {
    if (t !== null && typeof t == "object" && Ar in t)
      return t[Ar];
  } catch {
  }
  return t;
}
function zf(t, n) {
  return Object.is(Oi(t), Oi(n));
}
var on, _u, bu, wu, yu;
function Of() {
  if (on === void 0) {
    on = window, _u = document, bu = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    wu = Er(n, "firstChild").get, yu = Er(n, "nextSibling").get, Ti(t) && (t[El] = void 0, t[Qc] = null, t[Tl] = void 0, t.__e = void 0), Ti(a) && (a[Al] = void 0);
  }
}
function or(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function tr(t) {
  return (
    /** @type {TemplateNode | null} */
    wu.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function io(t) {
  return (
    /** @type {TemplateNode | null} */
    yu.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ tr(t);
}
function Ze(t, n = !1) {
  {
    var a = /* @__PURE__ */ tr(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ io(a) : a;
  }
}
function p(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ io(r);
  return r;
}
function Cf(t) {
  t.textContent = "";
}
function xu() {
  return !1;
}
function Lf(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Nf(t) {
  It === null && (qt === null && Bd(), jd()), dr && Fd();
}
function If(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function fr(t, n) {
  var a = It;
  a !== null && (a.f & Un) !== 0 && (t |= Un);
  var r = {
    ctx: In,
    deps: null,
    nodes: null,
    f: t | Tn | fa,
    first: null,
    fn: n,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Nt?.register_created_effect(r);
  var s = r;
  if ((t & xs) !== 0)
    hs !== null ? hs.push(r) : Rr.ensure().schedule(r);
  else if (n !== null) {
    try {
      Ms(r);
    } catch (l) {
      throw Qn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Rs) === 0 && (s = s.first, (t & da) !== 0 && (t & ur) !== 0 && s !== null && (s.f |= ur));
  }
  if (s !== null && (s.parent = a, a !== null && If(s, a), qt !== null && (qt.f & Cn) !== 0 && (t & cr) === 0)) {
    var o = (
      /** @type {Derived} */
      qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function ti() {
  return qt !== null && !Ta;
}
function co(t) {
  const n = fr(Go, null);
  return bn(n, En), n.teardown = t, n;
}
function At(t) {
  Nf();
  var n = (
    /** @type {Effect} */
    It.f
  ), a = !qt && (n & ha) !== 0 && In !== null && !In.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      In
    );
    (r.e ??= []).push(t);
  } else
    return ku(t);
}
function ku(t) {
  return fr(xs | Cd, t);
}
function Df(t) {
  Rr.ensure();
  const n = fr(cr | Rs, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? Vr(n, () => {
      Qn(n), r(void 0);
    }) : (Qn(n), r(void 0));
  });
}
function Ps(t) {
  return fr(xs, t);
}
function Ff(t) {
  return fr(ps | Rs, t);
}
function Xo(t, n = 0) {
  return fr(Go | n, t);
}
function F(t, n = [], a = [], r = []) {
  yf(r, n, a, (s) => {
    fr(Go, () => {
      t(...s.map(e));
    });
  });
}
function zs(t, n = 0) {
  var a = fr(da | n, t);
  return a;
}
function ca(t) {
  return fr(ha | Rs, t);
}
function Su(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = dr, r = qt;
    Ci(!0), va(null);
    try {
      n.call(null);
    } finally {
      Ci(a), va(r);
    }
  }
}
function ni(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Ka(() => {
      s.abort(oo);
    });
    var r = a.next;
    (a.f & cr) !== 0 ? a.parent = null : Qn(a, n), a = r;
  }
}
function jf(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & ha) === 0 && Qn(n), n = a;
  }
}
function Qn(t, n = !0) {
  var a = !1;
  (n || (t.f & Od) !== 0) && t.nodes !== null && t.nodes.end !== null && (Bf(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= Ml, ni(t, n && !a), to(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Su(t), t.f ^= Ml, t.f |= ra;
  var s = t.parent;
  s !== null && s.first !== null && Mu(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Bf(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ io(t);
    t.remove(), t = a;
  }
}
function Mu(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function Vr(t, n, a = !0) {
  var r = [];
  Eu(t, r, !0);
  var s = () => {
    a && Qn(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Eu(t, n, a) {
  if ((t.f & Un) === 0) {
    t.f ^= Un;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & cr) === 0) {
        var l = (s.f & ur) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & ha) !== 0 && (t.f & da) !== 0;
        Eu(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function Co(t) {
  Tu(t, !0);
}
function Tu(t, n) {
  if ((t.f & Un) !== 0) {
    t.f ^= Un, (t.f & En) === 0 && (bn(t, Tn), Rr.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & ur) !== 0 || (a.f & ha) !== 0;
      Tu(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function ai(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ io(a);
      n.append(a), a = s;
    }
}
let So = !1, dr = !1;
function Ci(t) {
  dr = t;
}
let qt = null, Ta = !1;
function va(t) {
  qt = t;
}
let It = null;
function Wa(t) {
  It = t;
}
let Ua = null;
function Au(t) {
  qt !== null && (Ua ??= /* @__PURE__ */ new Set()).add(t);
}
let Jn = null, aa = 0, la = null;
function Hf(t) {
  la = t;
}
let Ru = 1, Kr = 0, Jr = Kr;
function Li(t) {
  Jr = t;
}
function Pu() {
  return ++Ru;
}
function uo(t) {
  var n = t.f;
  if ((n & Tn) !== 0)
    return !0;
  if (n & Cn && (t.f &= ~Zr), (n & Aa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (uo(
        /** @type {Derived} */
        o
      ) && du(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & fa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ea === null && bn(t, En);
  }
  return !1;
}
function zu(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(Ua !== null && Ua.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Cn) !== 0 ? zu(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? bn(o, Tn) : (o.f & En) !== 0 && bn(o, Aa), $l(
        /** @type {Effect} */
        o
      ));
    }
}
function Ou(t) {
  var n = Jn, a = aa, r = la, s = qt, o = Ua, l = In, i = Ta, c = Jr, u = t.f;
  Jn = /** @type {null | Value[]} */
  null, aa = 0, la = null, qt = (u & (ha | cr)) === 0 ? t : null, Ua = null, ks(t.ctx), Ta = !1, Jr = ++Kr, t.ac !== null && (Ka(() => {
    t.ac.abort(oo);
  }), t.ac = null);
  try {
    t.f |= Po;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= $r;
    var h = t.deps, g = Nt?.is_fork;
    if (Jn !== null) {
      var S;
      if (g || to(t, aa), h !== null && aa > 0)
        for (h.length = aa + Jn.length, S = 0; S < Jn.length; S++)
          h[aa + S] = Jn[S];
      else
        t.deps = h = Jn;
      if (ti() && (t.f & fa) !== 0)
        for (S = aa; S < h.length; S++)
          (h[S].reactions ??= []).push(t);
    } else !g && h !== null && aa < h.length && (to(t, aa), h.length = aa);
    if (ru() && la !== null && !Ta && h !== null && (t.f & (Cn | Aa | Tn)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      la.length; S++)
        zu(
          la[S],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (Kr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = Kr;
      if (n !== null)
        for (const m of n)
          m.rv = Kr;
      la !== null && (r === null ? r = la : r.push(.../** @type {Source[]} */
      la));
    }
    return (t.f & Tr) !== 0 && (t.f ^= Tr), v;
  } catch (m) {
    return ou(m);
  } finally {
    t.f ^= Po, Jn = n, aa = a, la = r, qt = s, Ua = o, ks(l), Ta = i, Jr = c;
  }
}
function qf(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Td.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & Cn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Jn === null || !Ao.call(Jn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & fa) !== 0 && (o.f ^= fa, o.f &= ~Zr), o.v !== Mn && Vl(o), o.ac !== null && Ka(() => {
      o.ac.abort(oo), o.ac = null, bn(o, Tn);
    }), Mf(o), to(o, 0);
  }
}
function to(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      qf(t, a[r]);
}
function Ms(t) {
  var n = t.f;
  if ((n & ra) === 0) {
    bn(t, En);
    var a = It, r = So;
    It = t, So = (n & (ha | cr)) === 0;
    try {
      (n & (da | Jc)) !== 0 ? jf(t) : ni(t), Su(t);
      var s = Ou(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Ru;
      var o;
    } finally {
      So = r, It = a;
    }
  }
}
async function Pr() {
  await Promise.resolve(), Tf();
}
function e(t) {
  var n = t.f, a = (n & Cn) !== 0;
  if (qt !== null && !Ta) {
    var r = It !== null && (It.f & ra) !== 0;
    if (!r && (Ua === null || !Ua.has(t))) {
      var s = qt.deps;
      if ((qt.f & Po) !== 0)
        t.rv < Kr && (t.rv = Kr, Jn === null && s !== null && s[aa] === t ? aa++ : Jn === null ? Jn = [t] : Jn.push(t));
      else {
        qt.deps ??= [], Ao.call(qt.deps, t) || qt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [qt] : Ao.call(o, qt) || o.push(qt);
      }
    }
  }
  if (dr && Xr.has(t))
    return Xr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (dr) {
      var i = l.v;
      return ((l.f & En) === 0 && l.reactions !== null || Lu(l)) && (i = Zl(l)), Xr.set(l, i), i;
    }
    var c = (l.f & fa) === 0 && !Ta && qt !== null && (So || (qt.f & fa) !== 0), u = (l.f & $r) === 0;
    uo(l) && (c && (l.f |= fa), du(l)), c && !u && (fu(l), Cu(l));
  }
  if (Ea?.has(t))
    return Ea.get(t);
  if ((t.f & Tr) !== 0)
    throw t.v;
  return t.v;
}
function Cu(t) {
  if (t.f |= fa, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & Cn) !== 0 && (n.f & fa) === 0 && (fu(
        /** @type {Derived} */
        n
      ), Cu(
        /** @type {Derived} */
        n
      ));
}
function Lu(t) {
  if (t.v === Mn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (Xr.has(n) || (n.f & Cn) !== 0 && Lu(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function hn(t) {
  var n = Ta;
  try {
    return Ta = !0, t();
  } finally {
    Ta = n;
  }
}
const Yf = ["touchstart", "touchmove"];
function Uf(t) {
  return Yf.includes(t);
}
const Ws = Symbol("events"), Nu = /* @__PURE__ */ new Set(), zl = /* @__PURE__ */ new Set();
function Iu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || Ol.call(n, o), !o.cancelBubble)
      return Ka(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Ma(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function Wf(t, n, a, r = {}) {
  var s = Iu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function Rt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = Iu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && co(() => {
    n.removeEventListener(t, l, o);
  });
}
function J(t, n, a) {
  (n[Ws] ??= {})[t] = a;
}
function Ft(t) {
  for (var n = 0; n < t.length; n++)
    Nu.add(t[n]);
  for (var a of zl)
    a(t);
}
let Ni = null;
function Ol(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  Ni = t;
  var l = 0, i = Ni === t && t[Ws];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[Ws] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    Ad(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = qt, v = It;
    va(null), Wa(null);
    try {
      for (var h, g = []; o !== null && o !== n; ) {
        try {
          var S = o[Ws]?.[r];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && S.call(o, t);
        } catch (m) {
          h ? g.push(m) : h = m;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let m of g)
          queueMicrotask(() => {
            throw m;
          });
        throw h;
      }
    } finally {
      t[Ws] = n, delete t.currentTarget, va(d), Wa(v);
    }
  }
}
const Kf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Gf(t) {
  return (
    /** @type {string} */
    Kf?.createHTML(t) ?? t
  );
}
function Du(t) {
  var n = Lf("template");
  return n.innerHTML = Gf(t.replaceAll("<!>", "<!---->")), n.content;
}
function Es(t, n) {
  var a = (
    /** @type {Effect} */
    It
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(t, n) {
  var a = (n & tu) !== 0, r = (n & rf) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Du(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ tr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || bu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ tr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Es(i, c);
    } else
      Es(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Xf(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & tu) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Du(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ tr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ tr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ tr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ tr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ tr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Es(d, v);
    } else
      Es(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Fn(t, n) {
  return /* @__PURE__ */ Xf(t, n, "svg");
}
function un(t = "") {
  {
    var n = or(t + "");
    return Es(n, n), n;
  }
}
function Zn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = or();
  return t.append(n, a), Es(n, a), t;
}
function y(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let Cl = !0;
function B(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[Al] ??= t.nodeValue) && (t[Al] = a, t.nodeValue = `${a}`);
}
function Vf(t, n) {
  return Jf(t, n);
}
const vo = /* @__PURE__ */ new Map();
function Jf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Of();
  var c = void 0, u = Df(() => {
    var d = a ?? n.appendChild(or());
    bf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Ct({});
        var S = (
          /** @type {ComponentContext} */
          In
        );
        o && (S.c = o), s && (r.$$events = s), Cl = l, c = t(g, r) || {}, Cl = !0, Lt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var S = 0; S < g.length; S++) {
        var m = g[S];
        if (!v.has(m)) {
          v.add(m);
          var b = Uf(m);
          for (const R of [n, document]) {
            var k = vo.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), vo.set(R, k));
            var M = k.get(m);
            M === void 0 ? (R.addEventListener(m, Ol, { passive: b }), k.set(m, 1)) : k.set(m, M + 1);
          }
        }
      }
    };
    return h(Ko(Nu)), zl.add(h), () => {
      for (var g of v)
        for (const b of [n, document]) {
          var S = (
            /** @type {Map<string, number>} */
            vo.get(b)
          ), m = (
            /** @type {number} */
            S.get(g)
          );
          --m == 0 ? (b.removeEventListener(g, Ol), S.delete(g), S.size === 0 && vo.delete(b)) : S.set(g, m);
        }
      zl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Zf.set(c, u), c;
}
let Zf = /* @__PURE__ */ new WeakMap();
class Vo {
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
  constructor(n, a = !0) {
    this.anchor = n, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (n) => {
    if (this.#e.has(n)) {
      var a = (
        /** @type {Key} */
        this.#e.get(n)
      ), r = this.#n.get(a);
      if (r)
        Co(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Co(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Qn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            ai(l, u), u.append(or()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Qn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Vr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (n) => {
    this.#e.delete(n);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (Qn(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      Nt
    ), s = xu();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = or();
        o.append(l), this.#t.set(n, {
          effect: ca(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          ca(() => a(this.anchor))
        );
    if (this.#e.set(r, n), s) {
      for (const [i, c] of this.#n)
        i === n ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === n ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function G(t, n, a = !1) {
  var r = new Vo(t), s = a ? ur : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  zs(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Qf = Symbol("NaN");
function no(t, n, a) {
  var r = new Vo(t);
  zs(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Qf), r.ensure(s, a);
  });
}
function Sa(t, n) {
  return n;
}
function $f(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let v = n[i];
    Vr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Ll(t, Ko(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      Cf(d), d.append(u), t.items.clear();
    }
    Ll(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ll(t, n, a = !0) {
  var r;
  if (t.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (r?.has(o)) {
      o.f |= Ya;
      const l = document.createDocumentFragment();
      ai(o, l);
    } else
      Qn(n[s], a);
  }
}
var Ii;
function xt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & eu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(or());
  }
  var d = null, v = /* @__PURE__ */ lo(() => {
    var R = a();
    return (
      /** @type {V[]} */
      Wo(R) ? R : R == null ? [] : Ko(R)
    );
  }), h, g = /* @__PURE__ */ new Map(), S = !0;
  function m(R) {
    (M.effect.f & ra) === 0 && (M.pending.delete(R), M.fallback = d, eh(M, h, l, n, r), d !== null && (h.length === 0 ? (d.f & Ya) === 0 ? Co(d) : (d.f ^= Ya, Ks(d, null, l)) : Vr(d, () => {
      d = null;
    })));
  }
  function b(R) {
    M.pending.delete(R);
  }
  var k = zs(() => {
    h = /** @type {V[]} */
    e(v);
    for (var R = h.length, C = /* @__PURE__ */ new Set(), j = (
      /** @type {Batch} */
      Nt
    ), A = xu(), O = 0; O < R; O += 1) {
      var N = h[O], I = r(N, O), x = S ? null : i.get(I);
      x ? (x.v && Ss(x.v, N), x.i && Ss(x.i, O), A && j.unskip_effect(x.e)) : (x = th(
        i,
        S ? l : Ii ??= or(),
        N,
        I,
        O,
        s,
        n,
        a
      ), S || (x.e.f |= Ya), i.set(I, x)), C.add(I);
    }
    if (R === 0 && o && !d && (S ? d = ca(() => o(l)) : (d = ca(() => o(Ii ??= or())), d.f |= Ya)), R > C.size && Dd(), !S)
      if (g.set(j, C), A) {
        for (const [P, D] of i)
          C.has(P) || j.skip_effect(D.e);
        j.oncommit(m), j.ondiscard(b);
      } else
        m(j);
    e(v);
  }), M = { effect: k, items: i, pending: g, outrogroups: null, fallback: d };
  S = !1;
}
function js(t) {
  for (; t !== null && (t.f & ha) === 0; )
    t = t.next;
  return t;
}
function eh(t, n, a, r, s) {
  var o = (r & Vd) !== 0, l = n.length, i = t.items, c = js(t.effect.first), u, d = null, v, h = [], g = [], S, m, b, k;
  if (o)
    for (k = 0; k < l; k += 1)
      S = n[k], m = s(S, k), b = /** @type {EachItem} */
      i.get(m).e, (b.f & Ya) === 0 && (b.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(b));
  for (k = 0; k < l; k += 1) {
    if (S = n[k], m = s(S, k), b = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const x of t.outrogroups)
        x.pending.delete(b), x.done.delete(b);
    if ((b.f & Un) !== 0 && (Co(b), o && (b.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & Ya) !== 0)
      if (b.f ^= Ya, b === c)
        Ks(b, null, a);
      else {
        var M = d ? d.next : c;
        b === t.effect.last && (t.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), yr(t, d, b), yr(t, b, M), Ks(b, M, a), d = b, h = [], g = [], c = js(d.next);
        continue;
      }
    if (b !== c) {
      if (u !== void 0 && u.has(b)) {
        if (h.length < g.length) {
          var R = g[0], C;
          d = R.prev;
          var j = h[0], A = h[h.length - 1];
          for (C = 0; C < h.length; C += 1)
            Ks(h[C], R, a);
          for (C = 0; C < g.length; C += 1)
            u.delete(g[C]);
          yr(t, j.prev, A.next), yr(t, d, j), yr(t, A, R), c = R, d = A, k -= 1, h = [], g = [];
        } else
          u.delete(b), Ks(b, c, a), yr(t, b.prev, b.next), yr(t, b, d === null ? t.effect.first : d.next), yr(t, d, b), d = b;
        continue;
      }
      for (h = [], g = []; c !== null && c !== b; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = js(c.next);
      if (c === null)
        continue;
    }
    (b.f & Ya) === 0 && h.push(b), d = b, c = js(b.next);
  }
  if (t.outrogroups !== null) {
    for (const x of t.outrogroups)
      x.pending.size === 0 && (Ll(t, Ko(x.done)), t.outrogroups?.delete(x));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var O = [];
    if (u !== void 0)
      for (b of u)
        (b.f & Un) === 0 && O.push(b);
    for (; c !== null; )
      (c.f & Un) === 0 && c !== t.fallback && O.push(c), c = js(c.next);
    var N = O.length;
    if (N > 0) {
      var I = (r & eu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < N; k += 1)
          O[k].nodes?.a?.measure();
        for (k = 0; k < N; k += 1)
          O[k].nodes?.a?.fix();
      }
      $f(t, O, I);
    }
  }
  o && Ma(() => {
    if (v !== void 0)
      for (b of v)
        b.nodes?.a?.apply();
  });
}
function th(t, n, a, r, s, o, l, i) {
  var c = (l & Gd) !== 0 ? (l & Jd) === 0 ? /* @__PURE__ */ Rf(a, !1, !1) : Qr(a) : null, u = (l & Xd) !== 0 ? Qr(s) : null;
  return {
    v: c,
    i: u,
    e: ca(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function Ks(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & Ya) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ io(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function yr(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function fo(t, n, ...a) {
  var r = new Vo(t);
  zs(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, ur);
}
function nh(t, n, a) {
  var r = new Vo(t);
  zs(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, ur);
}
const ah = () => performance.now(), nr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => ah(),
  tasks: /* @__PURE__ */ new Set()
};
function Fu() {
  const t = nr.now();
  nr.tasks.forEach((n) => {
    n.c(t) || (nr.tasks.delete(n), n.f());
  }), nr.tasks.size !== 0 && nr.tick(Fu);
}
function rh(t) {
  let n;
  return nr.tasks.size === 0 && nr.tick(Fu), {
    promise: new Promise((a) => {
      nr.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      nr.tasks.delete(n);
    }
  };
}
function go(t, n) {
  Ka(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function sh(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Di(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = sh(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const oh = (t) => t;
function lh(t, n, a) {
  var r = (
    /** @type {Effect} */
    It
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = n()(this.element, { from: o, to: l }, a?.());
        i = Lo(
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
        var { position: u, width: d, height: v } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = v;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var S = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            h.transform = h.transform ? `${h.transform} ${S}` : S;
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
function Ra(t, n, a, r) {
  var s = (t & tf) !== 0, o = (t & nf) !== 0, l = s && o, i = (t & af) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, v = n.style.overflow, h, g;
  function S() {
    return Ka(() => u ??= a()(n, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = Lo(
        n,
        S(),
        g,
        1,
        () => {
          go(n, "introstart");
        },
        () => {
          go(n, "introend"), h?.abort(), h = u = void 0, n.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      n.inert = !0, g = Lo(
        n,
        S(),
        h,
        0,
        () => {
          go(n, "outrostart");
        },
        () => {
          go(n, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, b = (
    /** @type {Effect & { nodes: EffectNodes }} */
    It
  );
  if ((b.nodes.t ??= []).push(m), s && Cl) {
    var k = i;
    if (!k) {
      for (var M = (
        /** @type {Effect | null} */
        b.parent
      ); M && (M.f & ur) !== 0; )
        for (; (M = M.parent) && (M.f & da) === 0; )
          ;
      k = !M || (M.f & $r) !== 0;
    }
    k && Ps(() => {
      hn(() => m.in());
    });
  }
}
function Lo(t, n, a, r, s, o) {
  var l = r === 1;
  if (fs(n)) {
    var i, c = !1;
    return Ma(() => {
      if (!c) {
        var k = n({ direction: l ? "in" : "out" });
        i = Lo(t, k, a, r, s, o);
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
  if (a?.deactivate(), !n?.duration && !n?.delay)
    return s(), o(), {
      abort: Yt,
      deactivate: Yt,
      reset: Yt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: v, easing: h = oh } = n;
  var g = [];
  if (l && a === void 0 && (v && v(0, 1), d)) {
    var S = Di(d(0, 1));
    g.push(S, S);
  }
  var m = () => 1 - r, b = t.animate(g, { duration: u, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - k, R = (
      /** @type {number} */
      n.duration * Math.abs(M)
    ), C = [];
    if (R > 0) {
      var j = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), O = 0; O <= A; O += 1) {
          var N = k + M * h(O / A), I = Di(d(N, 1 - N));
          C.push(I), j ||= I.overflow === "hidden";
        }
      j && (t.style.overflow = "hidden"), m = () => {
        var x = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return k + M * h(x / R);
      }, v && rh(() => {
        if (b.playState !== "running") return !1;
        var x = m();
        return v(x, 1 - x), !0;
      });
    }
    b = t.animate(C, { duration: R, fill: "forwards" }), b.onfinish = () => {
      m = () => r, v?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = Yt);
    },
    deactivate: () => {
      o = Yt;
    },
    reset: () => {
      r === 0 && v?.(1, 0);
    },
    t: () => m()
  };
}
function wn(t, n, a) {
  Ps(() => {
    var r = hn(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function ju(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = ju(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function ih() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = ju(t)) && (r && (r += " "), r += n);
  return r;
}
function Jo(t) {
  return typeof t == "object" ? ih(t) : t ?? "";
}
const Fi = [...` 	
\r\f \v\uFEFF`];
function ch(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Fi.includes(r[l - 1])) && (i === r.length || Fi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function ji(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function uh(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += ji(r)), s && (a += ji(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Ve(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[El]
  );
  if (l !== a || l === void 0) {
    var i = ch(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[El] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function rl(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Ht(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[Tl]
  );
  if (s !== n) {
    var o = uh(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[Tl] = n;
  } else r && (Array.isArray(r) ? (rl(t, a?.[0], r[0]), rl(t, a?.[1], r[1], "important")) : rl(t, a, r));
  return r;
}
function Gs(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!Wo(n))
      return lf();
    for (var r of t.options)
      r.selected = n.includes(Bi(r));
    return;
  }
  for (r of t.options) {
    var s = Bi(r);
    if (zf(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function po(t) {
  var n = new MutationObserver(() => {
    "__value" in t && Gs(t, t.__value);
  });
  n.observe(t, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), co(() => {
    n.disconnect();
  });
}
function Bi(t) {
  return "__value" in t ? t.__value : t.value;
}
const dh = Symbol("is custom element"), fh = Symbol("is html"), hh = Nd ? "progress" : "PROGRESS";
function ar(t, n) {
  var a = ri(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== hh) || (t.value = n ?? "");
}
function vh(t, n) {
  var a = ri(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function fe(t, n, a, r) {
  var s = ri(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Ld] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && gh(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function ri(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Qc] ??= {
      [dh]: t.nodeName.includes("-"),
      [fh]: t.namespaceURI === sf
    }
  );
}
var Hi = /* @__PURE__ */ new Map();
function gh(t) {
  var n = t.getAttribute("is") || t.nodeName, a = Hi.get(n);
  if (a) return a;
  Hi.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Rd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Gl(s);
  }
  return a;
}
function ao(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  mf(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = sl(t) ? ol(o) : o, a(o), Nt !== null && r.add(Nt), await Pr(), o !== (o = n())) {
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
  hn(n) == null && t.value && (a(sl(t) ? ol(t.value) : t.value), Nt !== null && r.add(Nt)), Xo(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Nt
      );
      if (r.has(o))
        return;
    }
    sl(t) && s === ol(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function sl(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function ol(t) {
  return t === "" ? null : +t;
}
class si {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(n) {
    this.#t = n;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(n, a) {
    var r = this.#e.get(n) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(n, r), this.#l().observe(n, this.#t), () => {
      var s = this.#e.get(n);
      s.delete(a), s.size === 0 && (this.#e.delete(n), this.#n.unobserve(n));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (n) => {
        for (var a of n) {
          si.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var ph = /* @__PURE__ */ new si({
  box: "border-box"
});
function zr(t, n, a) {
  var r = ph.observe(t, () => a(t[n]));
  Ps(() => (hn(() => a(t[n])), r));
}
function ll(t, n) {
  return t === n || t?.[Ar] === n;
}
function Dn(t = {}, n, a, r) {
  var s = (
    /** @type {ComponentContext} */
    In.r
  ), o = (
    /** @type {Effect} */
    It
  );
  return Ps(() => {
    var l, i;
    return Xo(() => {
      l = i, i = [], hn(() => {
        ll(a(...i), t) || (n(t, ...i), l && ll(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ml; )
        c = c.parent;
      const u = () => {
        i && ll(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function mh(t, n, a = n) {
  var r = t === "x", s = () => Ka(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Xo(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ps(s), co(() => {
    removeEventListener("scroll", s);
  });
}
function Bu(t, n) {
  pf(window, ["resize"], () => Ka(() => n(window[t])));
}
const _h = {
  get(t, n) {
    let a = t.props.length;
    for (; a--; ) {
      let r = t.props[a];
      if (fs(r) && (r = r()), typeof r == "object" && r !== null && n in r) return r[n];
    }
  },
  set(t, n, a) {
    let r = t.props.length;
    for (; r--; ) {
      let s = t.props[r];
      fs(s) && (s = s());
      const o = Er(s, n);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(t, n) {
    let a = t.props.length;
    for (; a--; ) {
      let r = t.props[a];
      if (fs(r) && (r = r()), typeof r == "object" && r !== null && n in r) {
        const s = Er(r, n);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(t, n) {
    if (n === Ar || n === Zc) return !1;
    for (let a of t.props)
      if (fs(a) && (a = a()), a != null && n in a) return !0;
    return !1;
  },
  ownKeys(t) {
    const n = [];
    for (let a of t.props)
      if (fs(a) && (a = a()), !!a) {
        for (const r in a)
          n.includes(r) || n.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          n.includes(r) || n.push(r);
      }
    return n;
  }
};
function bh(...t) {
  return new Proxy({ props: t }, _h);
}
function ne(t, n, a, r) {
  var s = !0, o = (a & $d) !== 0, l = (a & ef) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ eo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? hn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let v;
  if (o) {
    var h = Ar in t || Zc in t;
    v = Er(t, n)?.set ?? (h && n in t ? (C) => t[n] = C : void 0);
  }
  var g, S = !1;
  o ? [g, S] = vf(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && r !== void 0 && (g = d(), v && (qd(), v(g)));
  var m;
  if (m = () => {
    var C = (
      /** @type {V} */
      t[n]
    );
    return C === void 0 ? d() : (c = !0, C);
  }, (a & Qd) === 0)
    return m;
  if (v) {
    var b = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, j) {
        return arguments.length > 0 ? ((!j || b || S) && v(j ? m() : C), C) : m();
      })
    );
  }
  var k = !1, M = ((a & Zd) !== 0 ? eo : lo)(() => (k = !1, m()));
  o && e(M);
  var R = (
    /** @type {Effect} */
    It
  );
  return (
    /** @type {() => V} */
    (function(C, j) {
      if (arguments.length > 0) {
        const A = j ? e(M) : o ? Bt(C) : C;
        return _(M, A), k = !0, i !== void 0 && (i = A), C;
      }
      return dr && k || (R.f & ra) !== 0 ? M.v : e(M);
    })
  );
}
function vn(t) {
  In === null && $c(), At(() => {
    const n = hn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function wh(t) {
  In === null && $c(), vn(() => () => hn(t));
}
const yh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(yh);
const xh = "X-Keep", kh = "X-Stay", Zo = 1 / 0, oi = (t) => t === Zo ? "full" : String(t), Sh = (t) => t === "full" ? Zo : Number(t), Mh = (t) => t <= 384 ? 64 : t <= 768 ? 32 : t <= 1536 ? 12 : 4;
function Eh(t, n) {
  const a = [];
  for (let r = 0; r < t.length; r += n) a.push(t.slice(r, r + n));
  return a;
}
function Th(t, n) {
  const a = new Set(t), r = n.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: t.filter((o) => !s.has(o)) };
}
function Ah({ photos: t, bytes: n, full: a }) {
  const r = Object.keys(n).map((o) => ({ edge: Number(o), bytes: n[o], photos: t })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: Zo, bytes: a.bytes, photos: t.filter((o) => !s.has(o)) }];
}
function Rh(t) {
  let n = 0;
  return t.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: n += r })).slice(1);
}
const ms = [768, 1536], Hu = 0.9, _n = globalThis.document?.documentElement.dataset.hosted !== void 0, qi = globalThis.document?.documentElement.dataset.hosted === "out", li = /* @__PURE__ */ new Set();
function Ph(t = []) {
  for (const n of t) li.add(n);
}
const ii = (t, n) => `/${t}/${n}.webp${li.has(n) ? "?hidden" : ""}`, vs = (t, n = _n) => n ? `/p/384/${t}` : ii("t", t), Yi = (t, n = _n) => n ? `/p/160/${t}` : ii("t", t), qr = (t) => ms.find((n) => t * Hu <= n) ?? ms[ms.length - 1], No = (t, n = 1 / 0, a = _n) => a ? `/p/${qr(n)}/${t}` : ii(qr(n) === ms[0] ? "m" : "d", t), qu = ms[ms.length - 1], zh = (t) => t * Hu > qu, Oh = (t, n = _n) => n ? `/p/full/${t}` : `/x/${t}.avif${li.has(t) ? "?hidden" : ""}`;
function Ch(t) {
  const n = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(r, String(o));
      else
        n.set(r, String(s));
  const a = n.toString();
  return a ? "?" + a : "";
}
const Nl = (t, n = {}) => t + Ch(n);
async function na(t, n = {}) {
  const a = await fetch(Nl(t, n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Ph(r.hidden), r;
}
async function qa(t, n) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function Ui(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Vt = {
  // --- reads
  photos: (t) => na("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => na("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => na("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => na("/api/triage/counts", { ...Ui(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => na("/api/triage/files"),
  screen: (t, n = {}) => na("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => na("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => na("/api/triage/page", { ...Ui(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => na("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => qa("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => qa("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => qa("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => qa("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => na("/api/people"),
  faces: (t) => na("/api/people/faces", t),
  name: (t) => qa("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => na("/api/out", t),
  hide: (t, n) => qa("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => qa("/api/stack", t),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (t, n) => qa("/api/take-out", { photos: t, out: n }),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (t) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: t ? { [kh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw n.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => qa("/api/reveal", { id: t }),
  revealOrigin: (t) => qa("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), n = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return n;
  },
  rebuildStatus: () => na("/api/triage/rebuild")
};
function Lh() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function Yu(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const Wi = ["B", "KB", "MB", "GB", "TB"];
function jn(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < Wi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Wi[a]}`;
}
function yt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Nh, Ih] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function lr(t, n = "long") {
  return (n === "long" ? Nh : Ih).format(Qo(t));
}
const Dh = new Intl.DateTimeFormat(void 0, { month: "long" }), ci = new Intl.DateTimeFormat(void 0, { month: "short" }), Fh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Uu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Qo(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function jh(t) {
  return t ? { name: ci.format(Qo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Bh(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Qo(t);
  return {
    month: ci.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Uu.format(a)
  };
}
function Hh(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = Qo(t), s = t.slice(0, 4), o = Fh.format(r), l = Uu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? Dh : ci).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const ui = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Wu = "photos.days";
function qh() {
  const t = localStorage.getItem(Wu);
  return ui.some(({ value: n }) => n === t) ? t : "above";
}
function Yh(t) {
  return localStorage.setItem(Wu, t), t;
}
async function Qa(t, n) {
  let a;
  try {
    a = await fetch(`/api/import${t}`, n === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const Ki = 2e3, ia = {
  status: () => Qa(""),
  drives: () => Qa("/drives"),
  shots: () => Qa("/shots"),
  pick: () => Qa("/pick", {}),
  scan: (t) => Qa("/scan", t === void 0 ? {} : { source: t }),
  add: () => Qa("/add", {}),
  stop: () => Qa("/stop", {}),
  drop: () => Qa("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += Ki)
      await Qa("/choose", { [t]: n.slice(a, a + Ki) });
  }
}, Il = (t) => `/api/import/t/${t.s}.webp`, Uh = (t) => `/api/import/p/${t.s}.webp`, Wh = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Io = (t) => Wh[t.hint], Ku = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Dl = (t) => t ? lr(t) : "No reliable date";
function Kh(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function $o(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Fl = (t, n, a = n + "s") => `${yt(t)} ${t === 1 ? n : a}`, jl = (t, n) => [t && Fl(t, "photo"), n && Fl(n, "video")].filter(Boolean).join(" and "), Bl = "http://www.w3.org/2000/svg", Yr = {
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
}, rr = {
  ...Yr,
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
}, Gh = [
  { dark: "tint", light: "tintLight", base: Yr },
  { dark: "sheet", light: "sheetLight", base: rr },
  { dark: "control", light: "controlLight", base: rr },
  { dark: "ink", light: "inkLight", base: rr },
  { dark: "tally", light: "tallyLight", base: rr },
  { dark: "tallyInk", light: "tallyInkLight", base: rr }
], Hl = /* @__PURE__ */ new Set();
let ua = { ...rr };
function Xh() {
  return ua;
}
function il(t) {
  ua = Zh(t), di();
  for (const n of Hl) n(ua);
  return ua;
}
function Vh(t) {
  return Hl.add(t), () => Hl.delete(t);
}
function Xs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function Jh(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: On(Xs(t.r, n.r), 0, 255),
    g: On(Xs(t.g, n.g), 0, 255),
    b: On(Xs(t.b, n.b), 0, 255),
    a: On(Xs(t.a, n.a), 0, 1)
  };
}
function Zh(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(rr))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = Jh(n[r], s) : a[r] = Xs(n[r], s);
  return a;
}
function oa({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${mn(r, 3)})`;
}
function mn(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function Gi(t, n) {
  const a = 0.4 + On(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - On(n, 0, 100) / 100) };
}
function Xi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? On(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return On(o ** (0.1 + On(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Qh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function $h(t, n, a) {
  const r = On(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const S = g / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / r), l * Math.sin(S) ** (2 / r)]);
  }
  const v = [], h = (g, S, m, b) => {
    let k = Math.atan2(g, -S);
    k < 0 && (k += Math.PI * 2);
    let M = Math.atan2(b, m);
    M < 0 && (M += Math.PI * 2);
    const R = mn(Xi(M, a), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${mn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, S, m] of Qh)
    for (let b = 0; b <= u; b++) {
      const [k, M] = d[m ? u - b : b];
      h(g * (i + k), S * (c + M), g * k ** (r - 1), -S * M ** (r - 1));
    }
  return v.push(`rgba(255, 255, 255, ${mn(Xi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function di() {
  const t = ua, n = document.documentElement.style, a = Gi(t.refFresnelRange, t.refFresnelHardness), r = Gi(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${mn(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${mn(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", oa(t.tint)), n.setProperty("--glass-tint-light", oa(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", oa(t.sheet)), n.setProperty("--glass-tint-sheet-light", oa(t.sheetLight)), n.setProperty("--glass-ctl-dark", oa(t.control)), n.setProperty("--glass-ctl-light", oa(t.controlLight)), n.setProperty("--glass-text-dark", oa(t.ink)), n.setProperty("--glass-text-light", oa(t.inkLight)), n.setProperty("--glass-tint-tally-dark", oa(t.tally)), n.setProperty("--glass-tint-tally-light", oa(t.tallyLight)), n.setProperty("--glass-text-tally-dark", oa(t.tallyInk)), n.setProperty("--glass-text-tally-light", oa(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${mn(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${mn(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${mn(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${mn(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${mn(t.shadowX)}px ${mn(-t.shadowY)}px ${mn(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(mn(On(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${mn(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(mn(Math.log2(On(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${mn(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${mn(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${mn(On(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${mn(r.width)}px`), n.setProperty("--glass-glare-blur", `${mn(r.blur)}px`);
}
function On(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function ev(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const tv = 0.75;
function nv(t, n, a) {
  const r = t / 2, s = n / 2, o = On(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, g) => ev(h - r, g - s, r, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, S = Math.asin(On(g * g, 0, 1)), m = Math.asin(On(Math.sin(S) / c, 0, 1));
    v[h] = Math.tan(S - m) * i;
  }
  return (h, g) => {
    const S = Math.max(-u(h, g), tv);
    if (S >= i) return null;
    const m = v[Math.round(S / i * d)];
    if (m === 0) return null;
    const b = 0.75, k = u(h + b, g) - u(h - b, g), M = u(h, g + b) - u(h, g - b), R = Math.hypot(k, M);
    if (R === 0) return null;
    const C = -m / R;
    return { dx: k * C, dy: M * C };
  };
}
function av(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let b = 0; b < s; b++) {
      const k = r((b + 0.5) / a, (m + 0.5) / a);
      if (!k) continue;
      const M = m * s + b;
      v[M] = k.dx, h[M] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > g && (g = R);
    }
  const S = g > 0 ? 127 / g : 0;
  for (let m = 0; m < d; m++) {
    const b = m * 4;
    u[b] = 128 + On(Math.round(v[m] * S), -127, 127), u[b + 1] = 128 + On(Math.round(h[m] * S), -127, 127), u[b + 2] = 128, u[b + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const cl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ul(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${mn(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const rv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let os = null, sv = 0;
function ov() {
  if (os) return os;
  const t = document.createElementNS(Bl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), os = document.createElementNS(Bl, "defs"), t.appendChild(os), document.body.appendChild(t), os.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${rv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, os;
}
function yn(t) {
  const n = `glass-refract-${++sv}`, a = document.createElementNS(Bl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), ov().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const v = matchMedia("(pointer: coarse)").matches;
  function h() {
    t.style.setProperty("--glass-pre", ua.blurEdge ? "" : d), t.style.setProperty("--glass-post", ua.blurEdge ? d : "");
  }
  function g() {
    const j = getComputedStyle(t), A = j.borderTopLeftRadius, O = Number.parseFloat(j.getPropertyValue("--glass-roundness"));
    return {
      ...ua,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : ua.shapeRadius,
      shapeRoundness: O ? 2 ** O : ua.shapeRoundness
    };
  }
  function S() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", $h(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const j = g(), A = av(r, s, o, nv(r, s, j)), O = j.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + ul(A.scale * (1 + O), cl[0], "r") + ul(A.scale, cl[1], "g") + ul(A.scale * (1 - O), cl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, h();
    const N = getComputedStyle(t).backdropFilter.includes("url(");
    N || (d = "", h()), t.classList.toggle("bends", N), u = c.map((I) => ua[I]).join(" ");
  }
  function b() {
    v || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const k = new ResizeObserver(([j]) => {
    const A = j.borderBoxSize?.[0], O = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(j.contentRect.width), h: Math.round(j.contentRect.height) };
    O.w === r && O.h === s || (r = O.w, s = O.h, S(), b());
  });
  k.observe(t);
  let M = null;
  function R() {
    M?.removeEventListener("change", R), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", R), b();
  }
  R();
  const C = Vh(() => {
    S(), c.map((j) => ua[j]).join(" ") !== u ? b() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), C(), k.disconnect(), M.removeEventListener("change", R), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var lv = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), iv = /* @__PURE__ */ E("<section><!> <!></section>");
function fi(t, n) {
  let a = ne(n, "title", 3, ""), r = ne(n, "middle", 3, !1);
  var s = iv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = lv(), v = f(d);
      F(() => B(v, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  fo(c, () => n.children), wn(s, (u) => yn?.(u)), F(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(t, s);
}
var cv = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), uv = /* @__PURE__ */ Fn('<path d="m15 25 6.5 6.5L34 18"></path>'), dv = /* @__PURE__ */ Fn('<path d="M24 14v13M24 33.5v.1"></path>'), fv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), hv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), vv = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), gv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), pv = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), mv = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), _v = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function bv(t, n) {
  Ct(n, !0);
  const a = (i) => {
    var c = cv(), u = f(c);
    F(
      (d) => {
        fe(c, "title", n.batch.source), B(u, d);
      },
      [() => $o(n.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ q(() => n.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      jl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && jn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && yt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && yt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && yt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && yt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && yt(e(s))
    ]
  ].filter((i) => i[1]));
  fi(t, {
    middle: !0,
    children: (i, c) => {
      var u = _v(), d = Ze(u);
      let v;
      var h = p(f(d));
      {
        var g = (N) => {
          var I = uv();
          y(N, I);
        }, S = (N) => {
          var I = dv();
          y(N, I);
        };
        G(h, (N) => {
          e(r).complete ? N(g) : N(S, -1);
        });
      }
      var m = p(d, 2);
      {
        var b = (N) => {
          var I = fv(), x = p(Ze(I), 2), P = p(f(x));
          a(P), y(N, I);
        }, k = (N) => {
          var I = hv(), x = p(Ze(I), 2), P = f(x);
          a(P), y(N, I);
        }, M = (N) => {
          var I = pv(), x = p(Ze(I), 2), P = f(x), D = p(P);
          a(D);
          var K = p(D), U = p(x, 2), ce = f(U);
          xt(ce, 17, () => e(r).problems, (ie) => ie.name + ie.why, (ie, be) => {
            var Y = vv(), ee = f(Y), ae = f(ee), X = p(ee, 2), Se = f(X);
            F(() => {
              B(ae, e(be).name), B(Se, e(be).why);
            }), y(ie, Y);
          });
          var $ = p(ce, 2);
          {
            var re = (ie) => {
              var be = gv(), Y = f(be);
              F((ee) => B(Y, `and ${ee ?? ""} more`), [
                () => yt(e(r).problem_count - e(r).problems.length)
              ]), y(ie, be);
            };
            G($, (ie) => {
              e(r).problem_count > e(r).problems.length && ie(re);
            });
          }
          F(
            (ie) => {
              B(P, `${ie ?? ""} in `), B(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Fl(e(r).problem_count, "file")]
          ), y(N, I);
        };
        G(m, (N) => {
          e(r).complete ? N(b) : e(r).checked ? N(M, -1) : N(k, 1);
        });
      }
      var R = p(m, 2);
      xt(R, 21, () => e(l), ([N, I]) => N, (N, I) => {
        var x = /* @__PURE__ */ q(() => Gr(e(I), 2));
        let P = () => e(x)[0], D = () => e(x)[1];
        var K = mv(), U = f(K), ce = f(U), $ = p(U), re = f($);
        F(() => {
          B(ce, P()), B(re, D());
        }), y(N, K);
      });
      var C = p(R, 2), j = f(C), A = p(j, 2), O = f(A);
      F(() => {
        v = Ve(d, 0, "mark svelte-7wjaef", null, v, { bad: !e(r).complete }), B(O, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", j, function(...N) {
        n.onread?.apply(this, N);
      }), J("click", A, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Lt();
}
Ft(["click"]);
function ro(t) {
  const { CloseWatcher: n } = (
    /** @type {any} */
    globalThis
  );
  if (!n || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new n();
  return a.onclose = t, () => a.destroy();
}
const wv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function hi(t) {
  const n = (
    /** @type {HTMLElement} */
    t.target
  ), a = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (n instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = Bs(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = wv[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = Bs(d)[Bs(d).indexOf(n) + u];
    else if (d) {
      const v = Bs(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...a.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? Bs(h) : [];
      i = g.find((S) => S.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function Bs(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Do(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Fo(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var yv = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), xv = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function vi(t, n) {
  Ct(n, !0);
  let a = ne(n, "items", 19, () => []), r = ne(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  At(() => {
    _(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), vn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), vn(() => ro(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = xv();
  Rt("pointerdown", on, (d) => e(s) && !e(s).contains(d.target) && r()()), Rt("scroll", on, () => r()()), Rt("blur", on, () => r()()), Rt("keydown", on, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  xt(c, 21, a, (d) => d.label, (d, v) => {
    var h = yv(), g = f(h), S = f(g);
    F(() => B(S, e(v).label)), J("click", h, () => i(e(v))), y(d, h);
  }), Dn(c, (d) => _(s, d), () => e(s)), wn(c, (d) => yn?.(d)), F(() => u = Ht(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    hi?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), Ra(1, c, () => Do, () => ({ duration: 140 })), Ra(2, c, () => Do, () => ({ duration: 90 })), y(t, c), Lt();
}
Ft(["keydown", "contextmenu", "click"]);
var kv = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), Sv = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function dl(t, n) {
  Ct(n, !0);
  let a = ne(n, "no", 3, "Keep reviewing"), r = ne(n, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  At(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Sv(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  fo(u, () => n.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (b) => {
      var k = kv(), M = f(k);
      F(() => B(M, a())), J("click", k, function(...R) {
        n.onno?.apply(this, R);
      }), y(b, k);
    };
    G(v, (b) => {
      a() && b(h);
    });
  }
  var g = p(v, 2);
  let S;
  var m = f(g);
  wn(o, (b) => yn?.(b)), Dn(o, (b) => _(s, b), () => e(s)), F(() => {
    fe(o, "aria-label", n.title), B(c, n.title), S = Ve(g, 1, "menu svelte-boz1c", null, S, { go: !r(), lasting: r() }), B(m, n.yes);
  }), Rt("cancel", o, (b) => {
    b.preventDefault(), n.onno();
  }), J("click", o, (b) => b.target === e(s) && n.onno()), J("keydown", o, (b) => b.stopPropagation()), J("click", g, function(...b) {
    n.onyes?.apply(this, b);
  }), y(t, o), Lt();
}
Ft(["click", "keydown"]);
const Fr = 236, Mv = 300, gs = 6, Mo = 8, ql = 12, Ev = 42, Vi = 58, Gu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function Xu(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: Ku(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Tv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Ji(a, s, r, n)), s = [];
  }, l = Xu(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    a.push({ day: i, top: r, height: Vi, indices: u }), r += Vi;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (jr([v], n) < Fr * 0.8) {
        o();
        const S = [[]];
        for (const b of d.items)
          jr([{ unit: d, items: S.at(-1) }], n) <= Fr && S.push([]), S.at(-1).push(b);
        const m = jr([{ unit: d, items: S[0] }], n);
        S.forEach((b, k) => {
          const M = k === S.length - 1;
          r = Ji(a, [{ unit: d, items: b, first: !k, last: M }], r, n, m);
        });
        continue;
      }
      const h = jr(s, n), g = jr([...s, v], n);
      s.length && g < Fr && Fr / g > h / Fr && o(), s.push(v), jr(s, n) <= Fr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const _s = (t) => t.unit.items.length > 1;
function Vu(t, n) {
  return _s(t) || _s(n) ? ql : gs;
}
function jr(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= gs * (s.items.length - 1) + (_s(s) ? Mo * 2 : 0), o && (a -= Vu(t[o - 1], s));
    for (const l of s.items) r += Gu(l);
  }), r ? a / r : 1 / 0;
}
function Ji(t, n, a, r, s = 0) {
  const o = jr(n, r), l = s ? Math.min(o, s) : o <= Mv ? o : Fr, i = Math.round(l), c = n.some(_s), { first: u, last: d } = n[0], v = c && u ? Ev : 0, h = d ? Mo : gs;
  c && t.at(-1)?.panels?.length === 0 && (a += ql - gs);
  const g = [], S = [];
  let m = 0;
  n.forEach((k, M) => {
    M && (m += Vu(n[M - 1], k));
    const R = Math.round(m);
    if (_s(k) && (m += Mo), k.items.forEach((C, j) => {
      j && (m += gs);
      const A = Math.round(m);
      m += Gu(C) * l, g.push({ index: C.index, twin: C.twin, x: A, y: v, w: Math.round(m) - A, h: i });
    }), _s(k)) {
      m += Mo;
      const { g: C, size: j } = k.unit, A = s ? r : Math.round(m) - R;
      S.push({ g: C, size: j, x: R, w: A, h: v + i + h, label: u, last: d });
    }
  });
  const b = v + i + (c ? h : 0);
  return t.push({ top: a, height: b, tiles: g, panels: S }), a + b + (c ? d ? ql : 0 : gs);
}
function Av(t, n, a) {
  const r = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === n));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === n) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? n;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return n;
  const l = r[s].find((c) => c.index === n), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Rv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function fl(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const Eo = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function Ju(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Pv = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function Zi(t, n, a, r = Ju(n)) {
  const s = n.filter((l) => Eo[t].has(l, r, a)), o = Xu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function zv(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function gi(t) {
  try {
    const n = Uint8Array.from(atob(t), (D) => D.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, v = r >> 15, h = Math.max(3, v ? c ? 5 : 7 : r & 7), g = Math.max(3, v ? r & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, m = 0;
    const b = (D, K, U) => {
      const ce = [];
      for (let $ = 0; $ < K; $++)
        for (let re = $ ? 0 : 1; re * K < D * (K - $); re++) {
          const ie = n[S + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          ce.push((ie / 7.5 - 1) * U);
        }
      return ce;
    }, k = b(h, g, i), M = b(3, 3, u * 1.25), R = b(3, 3, d * 1.25), C = h / g, j = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), A = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), O = document.createElement("canvas");
    O.width = j, O.height = A;
    const N = O.getContext("2d", { willReadFrequently: !0 }), I = N.createImageData(j, A), x = [], P = [];
    for (let D = 0, K = 0; D < A; D++)
      for (let U = 0; U < j; U++, K += 4) {
        let ce = s, $ = o, re = l;
        for (let ee = 0; ee < h; ee++) x[ee] = Math.cos(Math.PI / j * (U + 0.5) * ee);
        for (let ee = 0; ee < g; ee++) P[ee] = Math.cos(Math.PI / A * (D + 0.5) * ee);
        for (let ee = 0, ae = 0; ee < g; ee++)
          for (let X = ee ? 0 : 1; X * g < h * (g - ee); X++, ae++)
            ce += k[ae] * x[X] * P[ee] * 2;
        for (let ee = 0, ae = 0; ee < 3; ee++)
          for (let X = ee ? 0 : 1; X < 3 - ee; X++, ae++) {
            const Se = x[X] * P[ee] * 2;
            $ += M[ae] * Se, re += R[ae] * Se;
          }
        const ie = ce - 2 / 3 * $, be = (3 * ce - ie + re) / 2, Y = be - re;
        I.data[K] = Math.max(0, Math.min(255, Math.round(255 * be))), I.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * Y))), I.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * ie))), I.data[K + 3] = 255;
      }
    return N.putImageData(I, 0, 0), O.toDataURL();
  } catch {
    return null;
  }
}
var Ov = /* @__PURE__ */ E("<span> </span>"), Cv = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Lv = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Nv(t, n) {
  Ct(n, !0);
  const a = /* @__PURE__ */ q(() => [
    n.best && "Best",
    Io(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Lv();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  xt(c, 20, () => e(a), (g) => g, (g, S) => {
    var m = Ov();
    let b;
    var k = f(m);
    F(
      (M) => {
        b = Ve(m, 1, "svelte-1q5l86f", null, b, M), B(k, S);
      },
      [
        () => ({ best: S === "Best", hint: S === Io(n.shot) })
      ]
    ), y(g, m);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var S = un("Discard");
      y(g, S);
    }, h = (g) => {
      var S = Cv(), m = Ze(S), b = f(m);
      F(() => B(b, n.shot.old ? "Turned down before" : "Discarded")), y(g, S);
    };
    G(d, (g) => {
      n.kept ? g(v) : g(h, -1);
    });
  }
  F(
    (g, S) => {
      s = Ve(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), fe(r, "data-shot", n.shot.s), fe(r, "data-at", n.box.index), o = Ht(r, "", o, g), fe(l, "aria-label", n.shot.files[0]), fe(i, "src", S), fe(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${gi(n.shot.th)})` : null
      }),
      () => Il(n.shot)
    ]
  ), J("contextmenu", r, function(...g) {
    n.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), y(t, r), Lt();
}
Ft(["contextmenu", "click"]);
const Zu = "photos.theme", Qu = "dark", Iv = { dark: "#000000", light: "#ffffff" };
function $u(t) {
  return document.documentElement.dataset.theme = t, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Iv[t]), t;
}
function pi() {
  return document.documentElement.dataset.theme === "light" ? "light" : Qu;
}
function Dv() {
  const t = localStorage.getItem(Zu);
  return $u(t === "dark" || t === "light" ? t : Qu);
}
function mi(t) {
  return localStorage.setItem(Zu, t), $u(t);
}
var Fv = /* @__PURE__ */ Fn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), jv = /* @__PURE__ */ Fn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Bv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Yl(t, n) {
  Ct(n, !0);
  let a = /* @__PURE__ */ V(Bt(pi()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Bv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Fv();
      y(u, d);
    }, c = (u) => {
      var d = jv();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    fe(s, "title", e(r)), fe(s, "aria-label", e(r));
  }), J("click", s, () => _(a, mi(e(a) === "dark" ? "light" : "dark"), !0)), y(t, s), Lt();
}
Ft(["click"]);
var Hv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), qv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function el(t, n) {
  Ct(n, !0);
  let a = ne(n, "title", 3, "Add photos"), r = ne(n, "children", 3, void 0), s = ne(n, "wide", 3, !1), o = ne(n, "height", 15, 0);
  var l = qv();
  let i;
  var c = f(l), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  {
    var g = (k) => {
      var M = Zn(), R = Ze(M);
      fo(R, r), y(k, M);
    }, S = (k) => {
      var M = Hv(), R = f(M);
      F(() => B(R, a())), y(k, M);
    };
    G(h, (k) => {
      r() ? k(g) : k(S, -1);
    });
  }
  var m = p(v, 2), b = f(m);
  Yl(b, {}), wn(c, (k) => yn?.(k)), Ps(() => zr(c, "clientHeight", o)), F(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), y(t, l), Lt();
}
Ft(["click"]);
var Yv = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Uv = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Wv = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Kv = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Gv = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Xv = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), Vv = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), Jv = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Zv = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Qv(t, n) {
  Ct(n, !0);
  const a = 15, r = /* @__PURE__ */ q(() => n.members[n.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? n.group.find((se) => se.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const se = n.members.findIndex((Te) => Te.g === e(r).g), _e = n.members.filter((Te) => Te.g === e(r).g).length, Ge = _e > a ? n.index : se + Math.floor((_e - 1) / 2), st = Math.max(0, Math.min(Ge - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(st, st + a).map((Te, Me) => ({ item: Te, at: st + Me }));
  }), l = /* @__PURE__ */ q(() => n.members.map((se, _e) => ({ item: se, at: _e })).filter(({ item: se, at: _e }) => Math.abs(_e - n.index) < 2 || se.g === e(r).g && Math.abs(_e - n.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(se) {
    if (!se.w || !se.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / se.w, e(c) / se.h);
    return { w: Math.round(se.w * _e), h: Math.round(se.h * _e) };
  }
  let d = /* @__PURE__ */ V(null);
  At(() => {
    e(d).showModal(), e(d).focus();
  });
  let v = /* @__PURE__ */ V(null);
  At(() => {
    n.index, e(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Zv(), g = f(h), S = f(g), m = f(S), b = p(S, 2), k = f(b), M = p(b, 2);
  {
    var R = (se) => {
      var _e = Yv(), Ge = f(_e);
      F((st) => B(Ge, st), [() => Io(e(r))]), y(se, _e);
    }, C = /* @__PURE__ */ q(() => Io(e(r)));
    G(M, (se) => {
      e(C) && se(R);
    });
  }
  var j = p(M, 4), A = f(j), O = p(j, 2);
  wn(O, (se) => yn?.(se));
  var N = p(g, 2), I = f(N);
  wn(I, (se) => yn?.(se));
  var x = p(I, 2);
  let P;
  var D = f(x);
  xt(D, 21, () => e(l), ({ item: se, at: _e }) => se.s, (se, _e) => {
    let Ge = () => e(_e).item, st = () => e(_e).at;
    const Te = /* @__PURE__ */ q(() => u(Ge()));
    var Me = Uv();
    let Qe, We;
    F(
      (tt, it) => {
        fe(Me, "src", tt), Qe = Ve(Me, 1, "svelte-nogjv9", null, Qe, { now: st() === n.index }), We = Ht(Me, "", We, it);
      },
      [
        () => Uh(Ge()),
        () => ({
          width: `${e(Te).w ?? ""}px`,
          height: `${e(Te).h ?? ""}px`,
          "background-image": `url(${Il(Ge()) ?? ""})`
        })
      ]
    ), y(se, Me);
  });
  var K = p(D, 2);
  {
    var U = (se) => {
      var _e = Wv();
      y(se, _e);
    };
    G(K, (se) => {
      e(s) && se(U);
    });
  }
  var ce = p(x, 2);
  {
    var $ = (se) => {
      const _e = /* @__PURE__ */ q(() => u(e(s)));
      var Ge = Kv(), st = f(Ge), Te = f(st);
      let Me;
      var Qe = p(st, 2), We = f(Qe);
      F(
        (tt) => {
          fe(Te, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = Ht(Te, "", Me, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), B(We, `Already in your library${tt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Dl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(se, Ge);
    };
    G(ce, (se) => {
      e(s) && se($);
    });
  }
  var re = p(ce, 2);
  wn(re, (se) => yn?.(se));
  var ie = p(N, 2), be = f(ie);
  xt(be, 21, () => e(o), ({ item: se, at: _e }) => se.s, (se, _e) => {
    let Ge = () => e(_e).item, st = () => e(_e).at;
    var Te = Gv();
    let Me;
    var Qe = f(Te);
    F(
      (We) => {
        Me = Ve(Te, 1, "small svelte-nogjv9", null, Me, {
          now: st() === n.index,
          out: !n.kept[Ge().s],
          linked: st() > 0 && n.members[st() - 1].g === Ge().g
        }), fe(Te, "aria-label", Ge().files[0]), fe(Qe, "src", We);
      },
      [() => Il(Ge())]
    ), J("click", Te, () => n.ongo(st() - n.index)), y(se, Te);
  }), Dn(be, (se) => _(v, se), () => e(v));
  var Y = p(be, 2), ee = f(Y);
  {
    var ae = (se) => {
      var _e = Vv(), Ge = f(_e);
      {
        var st = (Me) => {
          var Qe = Xv(), We = p(Ze(Qe));
          F(() => B(We, ` of ${n.group.length ?? ""}`)), y(Me, Qe);
        }, Te = (Me) => {
          var Qe = un();
          F((We) => B(Qe, `${We ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), y(Me, Qe);
        };
        G(Ge, (Me) => {
          n.best ? Me(st) : Me(Te, -1);
        });
      }
      y(se, _e);
    };
    G(ee, (se) => {
      n.group.length > 1 && se(ae);
    });
  }
  var X = p(ee, 2);
  let Se;
  var Pe = f(X), ue = p(X, 2), ve = f(ue), xe = p(ve), qe = f(xe), me = p(ue, 2);
  {
    var Ee = (se) => {
      var _e = Jv();
      J("click", _e, function(...Ge) {
        n.onbest?.apply(this, Ge);
      }), y(se, _e);
    };
    G(me, (se) => {
      n.group.length > 1 && se(Ee);
    });
  }
  wn(Y, (se) => yn?.(se)), Dn(h, (se) => _(d, se), () => e(d)), F(
    (se, _e, Ge, st) => {
      fe(h, "aria-label", e(r).files[0]), B(m, se), B(k, `${_e ?? ""}${Ge ?? ""} · ${st ?? ""}`), B(A, `${n.index + 1} of ${n.members.length ?? ""}`), I.disabled = n.index === 0, P = Ve(x, 1, "svelte-nogjv9", null, P, { out: !n.kept[e(r).s] }), re.disabled = n.index === n.members.length - 1, Se = Ve(X, 1, "state svelte-nogjv9", null, Se, { gone: !n.kept[e(r).s] }), B(Pe, n.kept[e(r).s] ? "Keeping" : "Discarded"), B(ve, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), B(qe, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Dl(Ku(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => jn(e(r).bytes)
    ]
  ), Rt("cancel", h, (se) => {
    se.preventDefault(), n.onclose();
  }), Rt("wheel", h, (se) => se.preventDefault()), J("click", O, function(...se) {
    n.onclose?.apply(this, se);
  }), J("click", I, () => n.ongo(-1)), zr(D, "clientWidth", (se) => _(i, se)), zr(D, "clientHeight", (se) => _(c, se)), J("click", re, () => n.ongo(1)), J("click", ue, function(...se) {
    n.onflip?.apply(this, se);
  }), y(t, h), Lt();
}
Ft(["click"]);
var $v = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), eg = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), tg = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ng = /* @__PURE__ */ E("<div><!></div>"), ag = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), rg = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), sg = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), og = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), lg = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ig = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Qi = /* @__PURE__ */ E("<li> </li>"), cg = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), ug = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), dg = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), fg = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), hg = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), vg = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function gg(t, n) {
  Ct(n, !0);
  let a = ne(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Bt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ V([]), b = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ V(0), M = /* @__PURE__ */ V(0), R = /* @__PURE__ */ V(800), C = /* @__PURE__ */ V(56);
  const j = /* @__PURE__ */ q(() => Ju(e(s))), A = /* @__PURE__ */ q(() => new Set([...e(j).values()].filter((te) => te.length > 1).map((te) => fl(te).s))), O = /* @__PURE__ */ q(() => Tv(e(u), e(k))), N = /* @__PURE__ */ q(() => e(O).rows.filter((te) => te.top + te.height > e(M) - r && te.top < e(M) + e(R) + r)), I = /* @__PURE__ */ q(() => {
    const te = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? (te.keeping += 1, te.bytes += oe.bytes, oe.k === "video" && (te.videos += 1)) : oe.old || (te.discarding += 1);
    return te;
  }), x = /* @__PURE__ */ q(() => jl(e(I).keeping - e(I).videos, e(I).videos)), P = /* @__PURE__ */ q(() => Object.keys(Eo).map((te) => [
    te,
    e(s).reduce((oe, Le) => oe + (Eo[te].has(Le, e(j), e(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      _(s, Pv((await ia.shots()).shots)), _(o, Object.fromEntries(e(s).map((te) => [te.s, te.keep])), !0), e(l) ? _(u, Zi(e(c), e(s), e(o))) : await $(U.view ?? e(c)), _(l, !0);
    } catch (te) {
      _(i, te.message, !0);
    }
  }
  const K = "photos.import.places";
  let U = {};
  const ce = () => {
    e(l) && (U = {
      ...U,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(U)));
  };
  vn(() => {
    const te = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    te.of === n.batch.created_at && (U = te), D();
  });
  async function $(te) {
    ce();
    const oe = te === e(c) && e(l) ? 0 : U[te] ?? 0;
    _(c, te, !0), _(u, Zi(te, e(s), e(o), e(j))), _(d, 0), _(v, h = !1, !0), await Pr(), scrollTo(0, oe);
  }
  let re = Promise.resolve();
  function ie(te) {
    for (const [oe, Le] of te) e(o)[oe] = Le;
    re = re.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Le = te.filter((Ie) => Ie[1] === oe).map((Ie) => Ie[0]);
          Le.length && await ia.choose(oe ? "keep" : "discard", Le);
        }
        _(i, "");
      } catch (oe) {
        await D(), _(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function be(te) {
    const oe = te.filter(([Le, Ie]) => e(o)[Le.s] !== Ie).map(([Le, Ie]) => [Le.s, Ie]);
    return oe.length ? (_(m, [
      ...e(m),
      oe.map(([Le, Ie]) => [Le, !Ie])
    ]), ie(oe), !0) : !1;
  }
  function Y() {
    const te = e(m).at(-1);
    if (!te) return;
    _(m, e(m).slice(0, -1)), ie(te);
    const oe = e(u).findIndex((Le) => Le.s === te[0][0]);
    oe >= 0 && Pe(oe);
  }
  const ee = (te, oe) => be(e(j).get(te).map((Le) => [Le, oe]));
  function ae(te) {
    const oe = fl(e(j).get(te));
    be(e(j).get(te).map((Le) => [Le, Le === oe])), e(g) && e(u).includes(oe) && Pe(e(u).indexOf(oe));
  }
  function X(te) {
    _(d, te, !0), h = _(g, !0);
  }
  function Se(te) {
    const oe = [
      { label: "Open", run: () => X(e(u).indexOf(te)) },
      {
        label: e(o)[te.s] ? "Discard" : "Keep",
        run: () => be([[te, !e(o)[te.s]]])
      }
    ];
    return e(j).get(te.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ae(te.g)
      },
      { label: "Keep all alike", run: () => ee(te.g, !0) },
      { label: "Discard all alike", run: () => ee(te.g, !1) }
    ];
  }
  async function Pe(te) {
    _(d, Math.min(Math.max(te, 0), e(u).length - 1), !0), _(v, h = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Pr();
    const oe = ue(e(d));
    if (!oe) return;
    const Le = e(C) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Le > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Le - innerHeight + 90 });
  }
  const ue = (te) => e(O).rows.find((oe) => oe.tiles?.some((Le) => Le.index === te));
  function ve() {
    const te = ue(e(d)), oe = te && te.top + e(C) + 30 - scrollY;
    return h && te && oe + te.height > e(C) && oe < innerHeight;
  }
  function xe(te) {
    if (!te.movementX && !te.movementY) return;
    const oe = te.target.closest("[data-shot]");
    oe && (_(d, Number(oe.dataset.at), !0), h = !0, _(v, !1));
  }
  function qe(te) {
    if (e(S) || e(b) || !e(u).length || te.altKey || te.metaKey) return;
    const oe = te.key.length === 1 ? te.key.toLowerCase() : te.key, Le = e(u)[e(d)];
    if (te.ctrlKey) {
      if (oe !== "z") return;
      Y();
    } else if (oe === "Escape") _(g, !1);
    else if (oe === "?") _(S, "keys");
    else if (oe === "u") Y();
    else {
      if ((oe === "Enter" || oe === " ") && te.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (me.has(oe)) {
        if (!e(g) && !ve()) Pe(se());
        else if (e(g) && (oe === "ArrowUp" || oe === "ArrowDown"))
          Pe(Rv(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) Pe(Av(e(O).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          _(g, !e(g)), _(v, !0);
        else if (oe === "a") ee(Le.g, !0);
        else if (oe === "b") ae(Le.g);
        else if (oe === "k") be([[Le, !0]]);
        else if ((oe === "x" || oe === "Delete") && te.shiftKey) ee(Le.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Ie = e(o)[Le.s];
          be([[Le, !Ie]]), Ie && e(g) && Pe(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !te.ctrlKey && oe.length === 1 && _(v, h, !0), te.preventDefault();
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
  function Ee(te) {
    const oe = te.filter((Le) => e(u)[Le].k === "video").length;
    return jl(te.length - oe, oe);
  }
  function se() {
    return e(O).rows.find((oe) => oe.tiles?.some((Le) => Le.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function _e(te) {
    const oe = e(j).get(te.g), Le = oe.filter((ot) => e(o)[ot.s]), Ie = te.size < oe.length ? `${te.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Ie : "Like one you have",
      twin: oe.length > 1 && oe.some((ot) => ot.twin) ? "and like one you have" : "",
      keeping: Le.length < oe.length ? `keeping ${Le.length ? yt(Le.length) : "none"}` : "",
      best: Le.length === 1 && Le[0] === fl(oe),
      all: Le.length === oe.length,
      none: !Le.length
    };
  }
  var Ge = vg();
  Rt("keydown", on, qe), Rt("pagehide", on, ce);
  var st = Ze(Ge);
  el(st, {
    wide: !0,
    get height() {
      return e(C);
    },
    set height(te) {
      _(C, te, !0);
    },
    children: (te, oe) => {
      var Le = Zn(), Ie = Ze(Le);
      xt(Ie, 17, () => e(P), ([ot, ft]) => ot, (ot, ft) => {
        var je = /* @__PURE__ */ q(() => Gr(e(ft), 2));
        let W = () => e(je)[0], we = () => e(je)[1];
        var De = Zn(), Ye = Ze(De);
        {
          var $e = (Ue) => {
            var et = $v();
            let gt;
            var Oe = f(et), nt = p(Oe), bt = f(nt);
            F(
              (le) => {
                gt = Ve(et, 1, "menu", null, gt, { on: e(c) === W() }), fe(et, "aria-pressed", e(c) === W()), B(Oe, `${Eo[W()].label ?? ""} `), B(bt, le);
              },
              [() => yt(we())]
            ), J("click", et, () => $(W())), y(Ue, et);
          };
          G(Ye, (Ue) => {
            (we() || W() === "all" || W() === e(c)) && Ue($e);
          });
        }
        y(ot, De);
      }), y(te, Le);
    },
    $$slots: { default: !0 }
  });
  var Te = p(st, 2);
  let Me;
  var Qe = f(Te);
  let We;
  xt(Qe, 21, () => e(N), (te) => te.top, (te, oe) => {
    var Le = Zn(), Ie = Ze(Le);
    {
      var ot = (je) => {
        var W = rg();
        let we;
        var De = f(W);
        xt(De, 17, () => e(oe).panels, ($e) => $e.x, ($e, Ue) => {
          var et = ng();
          let gt, Oe;
          var nt = f(et);
          {
            var bt = (le) => {
              const ke = /* @__PURE__ */ q(() => _e(e(Ue)));
              var Xe = tg(), Je = Ze(Xe), at = f(Je), ht = f(at), St = p(at, 2);
              {
                var Tt = (wt) => {
                  var vt = un();
                  F((pt) => B(vt, pt), [
                    () => [e(ke).twin, e(ke).keeping].filter(Boolean).join(", ")
                  ]), y(wt, vt);
                };
                G(St, (wt) => {
                  e(Ue).w > 480 && wt(Tt);
                });
              }
              var _t = p(Je, 2);
              {
                var dt = (wt) => {
                  var vt = eg(), pt = Ze(vt), jt = p(pt, 2), Wt = p(jt, 2);
                  F(() => {
                    pt.disabled = e(ke).best, jt.disabled = e(ke).all, Wt.disabled = e(ke).none;
                  }), J("click", pt, () => ae(e(Ue).g)), J("click", jt, () => ee(e(Ue).g, !0)), J("click", Wt, () => ee(e(Ue).g, !1)), y(wt, vt);
                };
                G(_t, (wt) => {
                  e(ke).several && wt(dt);
                });
              }
              F(() => B(ht, e(ke).says)), y(le, Xe);
            };
            G(nt, (le) => {
              e(Ue).label && le(bt);
            });
          }
          F(() => {
            gt = Ve(et, 1, "panel svelte-1bn1j5r", null, gt, { first: e(Ue).label, last: e(Ue).last }), Oe = Ht(et, "", Oe, {
              left: `${e(Ue).x ?? ""}px`,
              width: `${e(Ue).w ?? ""}px`,
              height: `${e(Ue).h ?? ""}px`
            });
          }), y($e, et);
        });
        var Ye = p(De, 2);
        xt(Ye, 17, () => e(oe).tiles, ($e) => $e.twin ? `twin ${$e.x}` : e(u)[$e.index].s, ($e, Ue) => {
          var et = Zn(), gt = Ze(et);
          {
            var Oe = (bt) => {
              var le = ag();
              let ke;
              var Xe = f(le);
              F(() => {
                ke = Ht(le, "", ke, {
                  left: `${e(Ue).x ?? ""}px`,
                  top: `${e(Ue).y ?? ""}px`,
                  width: `${e(Ue).w ?? ""}px`,
                  height: `${e(Ue).h ?? ""}px`
                }), fe(Xe, "src", `/t/${e(Ue).twin.s ?? ""}.webp?now`);
              }), y(bt, le);
            }, nt = (bt) => {
              const le = /* @__PURE__ */ q(() => e(u)[e(Ue).index]);
              {
                let ke = /* @__PURE__ */ q(() => e(A).has(e(le).s)), Xe = /* @__PURE__ */ q(() => e(v) && e(d) === e(Ue).index);
                Nv(bt, {
                  get shot() {
                    return e(le);
                  },
                  get box() {
                    return e(Ue);
                  },
                  get kept() {
                    return e(o)[e(le).s];
                  },
                  get best() {
                    return e(ke);
                  },
                  get focused() {
                    return e(Xe);
                  },
                  onopen: () => X(e(Ue).index),
                  onflip: () => be([[e(le), !e(o)[e(le).s]]]),
                  onmenu: (Je) => {
                    Je.preventDefault(), _(d, e(Ue).index, !0), _(b, { x: Je.clientX, y: Je.clientY, shot: e(le) });
                  }
                });
              }
            };
            G(gt, (bt) => {
              e(Ue).twin ? bt(Oe) : bt(nt, -1);
            });
          }
          y($e, et);
        }), F(() => we = Ht(W, "", we, {
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), y(je, W);
      }, ft = (je) => {
        var W = sg();
        let we;
        var De = f(W), Ye = p(De), $e = f(Ye);
        F(
          (Ue, et) => {
            we = Ht(W, "", we, { top: `${e(oe).top ?? ""}px` }), B(De, `${Ue ?? ""} `), B($e, et);
          },
          [
            () => Dl(e(oe).day),
            () => Ee(e(oe).indices)
          ]
        ), y(je, W);
      };
      G(Ie, (je) => {
        e(oe).tiles ? je(ot) : je(ft, -1);
      });
    }
    y(te, Le);
  });
  var tt = p(Qe, 2);
  {
    var it = (te) => {
      var oe = og(), Le = f(oe);
      F(() => B(Le, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(te, oe);
    };
    G(tt, (te) => {
      e(l) && !e(u).length && te(it);
    });
  }
  var kt = p(Te, 2);
  {
    var Ne = (te) => {
      var oe = ig(), Le = f(oe);
      {
        var Ie = (bt) => {
          var le = lg(), ke = f(le);
          F(() => B(ke, e(i) || a())), y(bt, le);
        };
        G(Le, (bt) => {
          (e(i) || a()) && bt(Ie);
        });
      }
      var ot = p(Le, 2), ft = f(ot);
      let je;
      var W = p(f(ft)), we = f(W), De = p(W, 4);
      let Ye;
      var $e = f(De), Ue = p(ft, 2), et = p(Ue, 2), gt = p(et, 2), Oe = p(gt, 2), nt = f(Oe);
      wn(ot, (bt) => yn?.(bt)), F(
        (bt, le, ke) => {
          je = Ht(ft, "", je, bt), B(we, le), Ye = Ve(De, 1, "svelte-1bn1j5r", null, Ye, { some: e(I).discarding }), B($e, ke), gt.disabled = !e(m).length, Oe.disabled = !e(l), B(nt, e(x) ? `Add ${e(x)}` : "Finish");
        },
        [
          () => ({ "--digits": `${yt(e(s).length).length ?? ""}ch` }),
          () => yt(e(I).keeping),
          () => yt(e(I).discarding)
        ]
      ), J("click", Ue, () => _(S, "cancel")), J("click", et, () => _(S, "keys")), J("click", gt, Y), J("click", Oe, () => _(S, "add")), y(te, oe);
    };
    G(kt, (te) => {
      (e(l) || e(i)) && te(Ne);
    });
  }
  var Ke = p(kt, 2);
  {
    var he = (te) => {
      {
        let oe = /* @__PURE__ */ q(() => Se(e(b).shot));
        vi(te, {
          get x() {
            return e(b).x;
          },
          get y() {
            return e(b).y;
          },
          get items() {
            return e(oe);
          },
          onclose: () => _(b, null)
        });
      }
    };
    G(Ke, (te) => {
      e(b) && te(he);
    });
  }
  var pe = p(Ke, 2);
  {
    var Ae = (te) => {
      const oe = /* @__PURE__ */ q(() => e(j).get(e(u)[e(d)].g));
      {
        let Le = /* @__PURE__ */ q(() => e(A).has(e(u)[e(d)].s));
        Qv(te, {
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
            return e(Le);
          },
          get group() {
            return e(oe);
          },
          ongo: (Ie) => Pe(e(d) + Ie),
          onflip: () => be([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ae(e(u)[e(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    G(pe, (te) => {
      e(g) && e(u)[e(d)] && te(Ae);
    });
  }
  var Re = p(pe, 2);
  {
    var ct = (te) => {
      {
        let oe = /* @__PURE__ */ q(() => e(x) ? `Add ${e(x)}?` : "Finish without adding any?"), Le = /* @__PURE__ */ q(() => e(x) ? `Add ${e(x)}` : "Finish");
        dl(te, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(Le);
          },
          onno: () => _(S, ""),
          onyes: async () => {
            _(S, ""), await re, n.onadd();
          },
          children: (Ie, ot) => {
            var ft = cg(), je = f(ft);
            {
              var W = (et) => {
                var gt = Qi(), Oe = f(gt);
                F((nt) => B(Oe, `${nt ?? ""} will be copied into the library.`), [() => jn(e(I).bytes)]), y(et, gt);
              };
              G(je, (et) => {
                e(x) && et(W);
              });
            }
            var we = p(je, 2);
            {
              var De = (et) => {
                var gt = Qi(), Oe = f(gt);
                F((nt) => B(Oe, `The ${nt ?? ""} discarded will be remembered as turned down.`), [() => yt(e(I).discarding)]), y(et, gt);
              };
              G(we, (et) => {
                e(I).discarding && et(De);
              });
            }
            var Ye = p(we, 2), $e = p(f(Ye)), Ue = f($e);
            F(
              (et) => {
                fe($e, "title", n.batch.source), B(Ue, et);
              },
              [() => $o(n.batch.source)]
            ), y(Ie, ft);
          },
          $$slots: { default: !0 }
        });
      }
    }, ut = (te) => {
      dl(te, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(S, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (oe, Le) => {
          var Ie = ug();
          y(oe, Ie);
        },
        $$slots: { default: !0 }
      });
    }, Et = (te) => {
      dl(te, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(S, ""),
        onyes: () => _(S, ""),
        children: (oe, Le) => {
          var Ie = hg(), ot = Ze(Ie);
          xt(
            ot,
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
            ([ft, je]) => ft,
            (ft, je) => {
              var W = /* @__PURE__ */ q(() => Gr(je, 2));
              let we = () => e(W)[0], De = () => e(W)[1];
              var Ye = fg(), $e = Ze(Ye);
              xt($e, 20, () => we().split(" "), (gt) => gt, (gt, Oe) => {
                var nt = dg(), bt = f(nt);
                F(() => B(bt, Oe)), y(gt, nt);
              });
              var Ue = p($e, 2), et = f(Ue);
              F(() => B(et, De())), y(ft, Ye);
            }
          ), y(oe, Ie);
        },
        $$slots: { default: !0 }
      });
    };
    G(Re, (te) => {
      e(S) === "add" ? te(ct) : e(S) === "cancel" ? te(ut, 1) : e(S) === "keys" && te(Et, 2);
    });
  }
  F(() => {
    Me = Ht(Te, "", Me, { "padding-top": `${e(C) + 30}px` }), We = Ht(Qe, "", We, { height: `${e(O).height ?? ""}px` });
  }), mh("y", () => e(M), (te) => _(M, te, !0)), Bu("innerHeight", (te) => _(R, te, !0)), J("pointermove", Qe, xe), zr(Qe, "clientWidth", (te) => _(k, te)), y(t, Ge), Lt();
}
Ft(["click", "pointermove"]);
var pg = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), mg = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), _g = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), bg = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function wg(t, n) {
  Ct(n, !0);
  let a = ne(n, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    _(s, (await ia.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  vn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await ia.pick()).path;
      h && (_(r, h, !0), await Pr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      _(i, h.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function v(h) {
    _(l, h, !0), _(i, ""), await n.onscan(h), _(l, "");
  }
  fi(t, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var S = bg(), m = p(Ze(S), 2);
      xt(
        m,
        17,
        () => e(s) ?? [],
        (x) => x.path,
        (x, P) => {
          var D = pg(), K = p(f(D), 2), U = f(K), ce = f(U), $ = p(U, 2), re = f($), ie = p(K, 2), be = f(ie);
          F(
            (Y, ee) => {
              D.disabled = !!e(l), fe(D, "title", e(P).path), B(ce, e(P).label || "Card"), B(re, `${Y ?? ""} · ${ee ?? ""} on it`), B(be, e(l) === e(P).path ? "Starting…" : "Find new photos");
            },
            [
              () => $o(e(P).path, 40),
              () => jn(e(P).used)
            ]
          ), J("click", D, () => v(e(P).path)), y(x, D);
        },
        (x) => {
          var P = mg(), D = f(P);
          F(() => B(D, e(s) ? "Put a card in and it will show up here." : "")), y(x, P);
        }
      );
      var b = p(m, 2), k = p(f(b), 2), M = f(k);
      Jl(M);
      var R = p(M, 2), C = f(R), j = p(R, 2);
      let A;
      var O = f(j);
      Dn(j, (x) => _(c, x), () => e(c));
      var N = p(b, 2);
      {
        var I = (x) => {
          var P = _g(), D = f(P);
          F(() => B(D, e(i) || a())), y(x, P);
        };
        G(N, (x) => {
          (e(i) || a()) && x(I);
        });
      }
      F(
        (x, P) => {
          fe(M, "title", e(r)), R.disabled = e(o), B(C, e(o) ? "Choosing…" : "Choose…"), A = Ve(j, 1, "menu", null, A, x), j.disabled = P, B(O, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Rt("submit", b, (x) => {
        x.preventDefault(), v(e(r));
      }), ao(M, () => e(r), (x) => _(r, x)), J("click", R, d), y(h, S);
    },
    $$slots: { default: !0 }
  }), Lt();
}
Ft(["click"]);
var yg = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), xg = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), kg = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Sg = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Mg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Eg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Tg = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), Ag = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Rg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Pg = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function zg(t, n) {
  Ct(n, !0);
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
  ], s = /* @__PURE__ */ q(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (S) => e(c) ? jn(S) : yt(S), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), v = /* @__PURE__ */ q(() => e(d) > 0.05 ? Kh(e(l).left) : ""), h = /* @__PURE__ */ q(() => r.filter(([S]) => S === "new" || n.batch?.counts[S])), g = /* @__PURE__ */ q(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ q(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    fi(t, {
      get title() {
        return e(S);
      },
      children: (m, b) => {
        var k = Pg(), M = Ze(k), R = f(M), C = p(M, 2);
        {
          var j = (A) => {
            var O = Rg(), N = Ze(O);
            no(N, () => e(i), (Y) => {
              var ee = yg();
              let ae;
              var X = f(ee);
              let Se;
              F(
                (Pe) => {
                  ae = Ve(ee, 1, "track svelte-1p70u5a", null, ae, { unknown: n.running && !e(d) }), fe(ee, "aria-label", a[e(o)[e(i)]]), fe(ee, "aria-valuenow", Pe), Se = Ht(X, "", Se, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(Y, ee);
            });
            var I = p(N, 2), x = f(I), P = f(x), D = p(x, 2), K = f(D), U = p(I, 2);
            xt(U, 22, () => e(o), (Y) => Y, (Y, ee, ae) => {
              var X = kg();
              let Se;
              var Pe = f(X), ue = f(Pe);
              {
                var ve = (qe) => {
                  var me = xg();
                  y(qe, me);
                };
                G(ue, (qe) => {
                  e(ae) < e(i) && qe(ve);
                });
              }
              var xe = p(Pe);
              F(() => {
                fe(X, "aria-current", e(ae) === e(i) ? "step" : void 0), Se = Ve(X, 1, "svelte-1p70u5a", null, Se, {
                  done: e(ae) < e(i),
                  now: e(ae) === e(i),
                  still: !n.running
                }), B(xe, ` ${a[ee] ?? ""}`);
              }), y(Y, X);
            });
            var ce = p(U, 2);
            {
              var $ = (Y) => {
                var ee = Mg(), ae = f(ee), X = f(ae), Se = f(X), Pe = p(X), ue = f(Pe), ve = p(ae, 2);
                xt(ve, 17, () => e(h), ([xe, qe]) => xe, (xe, qe) => {
                  var me = /* @__PURE__ */ q(() => Gr(e(qe), 2));
                  let Ee = () => e(me)[0], se = () => e(me)[1];
                  var _e = Sg(), Ge = f(_e), st = f(Ge), Te = p(Ge), Me = f(Te);
                  F(
                    (Qe) => {
                      Ve(_e, 1, Jo(Ee()), "svelte-1p70u5a"), B(st, Qe), B(Me, se());
                    },
                    [
                      () => n.batch?.files ? yt(n.batch.counts[Ee()] ?? 0) : "–"
                    ]
                  ), y(xe, _e);
                }), F(
                  (xe, qe) => {
                    B(Se, xe), B(ue, `found${qe ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? yt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${jn(n.batch.bytes)}` : ""
                  ]
                ), y(Y, ee);
              };
              G(ce, (Y) => {
                e(s) || Y($);
              });
            }
            var re = p(ce, 2);
            {
              var ie = (Y) => {
                var ee = Eg(), ae = p(f(ee), 2);
                J("click", ae, function(...X) {
                  n.onstop?.apply(this, X);
                }), y(Y, ee);
              }, be = (Y) => {
                var ee = Ag(), ae = f(ee);
                let X;
                var Se = f(ae), Pe = p(ae, 2);
                {
                  var ue = (xe) => {
                    var qe = Tg();
                    J("click", qe, function(...me) {
                      n.oncancel?.apply(this, me);
                    }), y(xe, qe);
                  };
                  G(Pe, (xe) => {
                    e(s) || xe(ue);
                  });
                }
                var ve = p(Pe, 2);
                F(
                  (xe) => {
                    X = Ve(ae, 1, "svelte-1p70u5a", null, X, xe), B(Se, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), J("click", ve, function(...xe) {
                  n.oncontinue?.apply(this, xe);
                }), y(Y, ee);
              };
              G(re, (Y) => {
                n.running ? Y(ie) : Y(be, -1);
              });
            }
            F(
              (Y) => {
                B(P, `${Y ?? ""} `), B(K, n.running ? e(v) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, O);
          };
          G(C, (A) => {
            n.running !== "drop" && A(j);
          });
        }
        F(
          (A) => {
            fe(M, "title", n.batch?.source), B(R, `${A ?? ""} `);
          },
          [
            () => n.batch ? $o(n.batch.source, 72) : ""
          ]
        ), y(m, k);
      },
      $$slots: { default: !0 }
    });
  }
  Lt();
}
Ft(["click"]);
var Og = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), Cg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Lg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Ng(t, n) {
  Ct(n, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Bt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await ia.status(), !0), _(r, "");
    } catch (m) {
      _(r, m.message, !0);
    }
  }
  async function u(m) {
    try {
      await m(), await c();
    } catch (b) {
      await c(), _(r, b.message, !0);
    }
  }
  At(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], b = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : b ?? "Add photos";
  }), vn(() => {
    let m = 0;
    const b = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(b, e(a)?.running ? 600 : 5e3);
    };
    return b(), () => clearTimeout(m);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var v = Zn(), h = Ze(v);
  {
    var g = (m) => {
      {
        let b = /* @__PURE__ */ q(() => e(a).error || e(r));
        gg(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(ia.add),
          oncancel: () => u(ia.drop),
          get error() {
            return e(b);
          }
        });
      }
    }, S = (m) => {
      var b = Lg(), k = Ze(b);
      el(k, {});
      var M = p(k, 2), R = f(M);
      {
        var C = (I) => {
          var x = Og(), P = f(x);
          F(() => B(P, e(r) || "Loading…")), y(I, x);
        }, j = (I) => {
          var x = Cg();
          y(I, x);
        }, A = (I) => {
          {
            let x = /* @__PURE__ */ q(() => e(r) || e(a).error);
            wg(I, {
              onscan: (P) => u(() => ia.scan(P)),
              get error() {
                return e(x);
              }
            });
          }
        }, O = (I) => {
          bv(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, N = (I) => {
          {
            let x = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), P = /* @__PURE__ */ q(() => e(r) || e(a).error);
            zg(I, {
              get batch() {
                return e(x);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(P);
              },
              onstop: () => u(ia.stop),
              oncontinue: () => u(() => e(i) === "adding" ? ia.add() : ia.scan()),
              oncancel: () => u(ia.drop)
            });
          }
        };
        G(R, (I) => {
          e(a) === null ? I(C) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(O, 3) : I(N, -1) : I(j, 1);
        });
      }
      y(m, b);
    };
    G(h, (m) => {
      e(i) === "review" && !e(a).running ? m(g) : m(S, -1);
    });
  }
  y(t, v), Lt();
}
class Ig {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = cu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Dg = /\(.+\)/, Fg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class jg extends Ig {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Dg.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Fg.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Wf(s, "change", o)
    );
  }
}
const Ts = "G:\\photos", $i = [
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
    toRule: (t, n) => ({
      column: "dir_under",
      op: "=",
      value: n ? `${Ts}\\${n}\\${t.key}` : `${Ts}\\${t.key}`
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
function ed(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = Ts.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function _i(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Bg(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const ec = { width: "wide", height: "tall", long_edge: "on the long side" };
function jo(t) {
  const { column: n, op: a, value: r } = t;
  if (n in ec)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${ec[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Hg(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function td(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && Hg(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const mo = (t, n = Yt, a = Yt, r = Yt, s = Yt) => {
  var o = qg(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  F(
    (g, S) => {
      Ve(l, 1, Jo(n()), "svelte-1vgp6n7"), B(i, a()), B(d, g), B(h, S);
    },
    [
      () => r() === void 0 ? "…" : yt(r()),
      () => r() === void 0 ? "" : jn(s())
    ]
  ), y(t, o);
};
var qg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Yg = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Ug(t, n) {
  Ct(n, !0);
  let a = ne(n, "counts", 3, null), r = ne(n, "files", 3, null), s = ne(n, "filesAt", 3, null), o = ne(n, "stale", 3, !1), l = ne(n, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = Yg(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  mo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(h, 2);
  mo(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var S = p(u, 2), m = p(f(S), 2), b = f(m);
  let k;
  var M = f(b);
  mo(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = p(M, 2);
  mo(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var C = p(b, 2), j = f(C), A = p(m, 2);
  let O;
  var N = f(A);
  {
    var I = (K) => {
      var U = un("This can take half a minute.");
      y(K, U);
    }, x = (K) => {
      var U = un("Rules changed since this count. Recounting can take half a minute.");
      y(K, U);
    }, P = (K) => {
      var U = un();
      F(() => B(U, `Saved rules only, counted at ${s() ?? ""}.`)), y(K, U);
    }, D = (K) => {
      var U = un("Not counted yet.");
      y(K, U);
    };
    G(N, (K) => {
      e(i) ? K(I) : o() ? K(x, 1) : r() ? K(P, 2) : K(D, -1);
    });
  }
  F(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ve(b, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), C.disabled = e(i), B(j, e(i) ? "Counting…" : "Recount"), O = Ve(A, 1, "svelte-1vgp6n7", null, O, { stale: o() });
  }), J("click", C, function(...K) {
    n.onfiles?.apply(this, K);
  }), y(t, c), Lt();
}
Ft(["click"]);
function nd(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Wg(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Kg(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function ad(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let tc = "";
var Gg = /* @__PURE__ */ E('<span class="badge"> </span>'), Xg = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Vg = /* @__PURE__ */ E('<button class="link">Name people</button>'), Jg = /* @__PURE__ */ E('<button class="link">Clear</button>'), Zg = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Qg = /* @__PURE__ */ E('<span class="n"> </span>'), $g = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ep = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), tp = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), np = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function rd(t, n) {
  Ct(n, !0);
  let a = ne(n, "dimensions", 19, () => []), r = ne(n, "filters", 19, () => ({})), s = ne(n, "onfilter", 3, () => {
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
  }, i = (C) => {
    const [j, A] = [
      l[a()[C - 1]?.name],
      l[a()[C].name]
    ];
    return j !== void 0 && A !== void 0 && j !== A;
  };
  let c = /* @__PURE__ */ V(Bt(tc)), u = /* @__PURE__ */ V("");
  const d = (C) => r()[C] ?? [], v = /* @__PURE__ */ q(() => a().find((C) => C.name === e(c)) ?? a().find((C) => d(C.name).length > 0) ?? a().find(({ one: C, options: j }) => !C && j.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ q(() => (e(v)?.options ?? []).filter((C) => e(h).every((j) => C.label.toLowerCase().includes(j))));
  function S(C) {
    _(c, tc = C, !0), _(u, "");
  }
  function m(C) {
    C.key !== "Escape" || !e(u) || (C.preventDefault(), C.stopPropagation(), _(u, ""));
  }
  var b = np(), k = f(b);
  xt(k, 23, a, (C) => C.name, (C, j, A, O) => {
    const N = /* @__PURE__ */ q(() => d(e(j).name).length);
    var I = Xg();
    let x;
    var P = f(I), D = f(P), K = p(P, 2);
    {
      var U = (ce) => {
        var $ = Gg(), re = f($);
        F(() => B(re, e(N))), y(ce, $);
      };
      G(K, (ce) => {
        e(N) && ce(U);
      });
    }
    F(
      (ce) => {
        x = Ve(I, 1, "item kind svelte-19tg5h7", null, x, ce), fe(I, "aria-selected", e(j) === e(v)), fe(I, "data-current", e(j) === e(v)), B(D, e(j).title);
      },
      [
        () => ({
          here: e(j) === e(v),
          starts: i(e(A))
        })
      ]
    ), J("click", I, () => S(e(j).name)), y(C, I);
  });
  var M = p(k, 2);
  {
    var R = (C) => {
      var j = tp(), A = f(j), O = f(A), N = f(O), I = p(O, 2);
      {
        var x = (re) => {
          var ie = Vg();
          J("click", ie, () => location.assign("/people")), y(re, ie);
        };
        G(I, (re) => {
          e(v).name === "person" && !_n && re(x);
        });
      }
      var P = p(I, 2);
      {
        var D = (re) => {
          var ie = Jg();
          J("click", ie, () => s()(e(v).name, [])), y(re, ie);
        }, K = /* @__PURE__ */ q(() => d(e(v).name).length);
        G(P, (re) => {
          e(K) && re(D);
        });
      }
      var U = p(A, 2);
      {
        var ce = (re) => {
          var ie = Zg();
          F(() => fe(ie, "aria-label", `Search ${e(v).title ?? ""}`)), J("keydown", ie, m), ao(ie, () => e(u), (be) => _(u, be)), y(re, ie);
        };
        G(U, (re) => {
          e(v).options.length > o && re(ce);
        });
      }
      var $ = p(U, 2);
      xt(
        $,
        21,
        () => e(g),
        (re) => re.value,
        (re, ie) => {
          const be = /* @__PURE__ */ q(() => Wg(e(v), r(), e(ie).value));
          var Y = $g();
          let ee;
          var ae = f(Y), X = p(ae, 2), Se = f(X), Pe = p(X, 2);
          {
            var ue = (ve) => {
              var xe = Qg(), qe = f(xe);
              F((me) => B(qe, me), [() => yt(e(ie).count)]), y(ve, xe);
            };
            G(Pe, (ve) => {
              e(ie).count !== null && ve(ue);
            });
          }
          F(() => {
            ee = Ve(Y, 1, "item", null, ee, { on: e(be) }), fe(Y, "role", e(v).one ? "radio" : "checkbox"), fe(Y, "aria-checked", e(be)), fe(Y, "title", e(ie).label), Ve(ae, 1, Jo(e(v).one ? "tickmark" : "box")), B(Se, e(ie).label);
          }), J("click", Y, () => s()(e(v).name, Kg(e(v), r(), e(ie).value))), y(re, Y);
        },
        (re) => {
          var ie = ep(), be = f(ie);
          F((Y) => B(be, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(re, ie);
        }
      ), F(() => {
        fe(j, "aria-label", e(v).title), B(N, e(v).title), fe($, "role", e(v).one ? "radiogroup" : null), fe($, "aria-label", e(v).one ? e(v).title : null);
      }), y(C, j);
    };
    G(M, (C) => {
      e(v) && C(R);
    });
  }
  y(t, b), Lt();
}
Ft(["click", "keydown"]);
const sd = "photolib.mix";
function ap(t, n) {
  return t[n.name] ?? n.start;
}
function rp(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function od(t) {
  return Object.keys(t).length > 0;
}
function nc(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function ac(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function sp(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function op() {
  try {
    const t = JSON.parse(localStorage.getItem(sd) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function lp(t) {
  try {
    localStorage.setItem(sd, JSON.stringify(t));
  } catch {
  }
  return t;
}
var ip = /* @__PURE__ */ E('<button class="link">Reset</button>'), cp = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), up = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), dp = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function ld(t, n) {
  Ct(n, !0);
  let a = ne(n, "groups", 19, () => []), r = ne(n, "mix", 19, () => ({})), s = ne(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(Bt({ ...r() }));
  const l = Yu((k) => s()(k), 220);
  wh(() => l.now(Ai(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((k) => k.sliders));
  function c(k, M) {
    _(o, rp(e(o), k, M), !0), l(Ai(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = dp(), v = f(d), h = p(f(v), 2), g = p(h, 2);
  {
    var S = (k) => {
      var M = ip();
      J("click", M, () => u({})), y(k, M);
    }, m = /* @__PURE__ */ q(() => od(e(o)));
    G(g, (k) => {
      e(m) && k(S);
    });
  }
  var b = p(v, 2);
  xt(b, 21, a, (k) => k.title, (k, M) => {
    var R = up(), C = f(R), j = f(C), A = p(C, 2);
    xt(A, 17, () => e(M).sliders, (O) => O.name, (O, N) => {
      const I = /* @__PURE__ */ q(() => ap(e(o), e(N)));
      var x = cp();
      let P;
      var D = f(x), K = f(D), U = p(D, 2);
      let ce;
      var $ = f(U);
      F(
        (re) => {
          fe(x, "title", e(N).about), P = Ve(x, 1, "svelte-1t49skv", null, P, { moved: e(N).name in e(o) }), B(K, e(N).label), ce = Ht(U, "", ce, { "--at": (e(I) + 100) / 200 }), ar($, e(I)), fe($, "aria-label", e(N).label), fe($, "aria-valuetext", re);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), J("input", $, (re) => c(e(N), re.currentTarget.valueAsNumber)), J("dblclick", $, () => c(e(N), e(N).start)), y(O, x);
    }), F(() => B(j, e(M).title)), y(k, R);
  }), J("click", h, () => u(sp(e(i)))), y(t, d), Lt();
}
Ft(["click", "input", "dblclick"]);
var fp = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Hs(t, n) {
  Ct(n, !0);
  let a = ne(n, "left", 3, 0), r = /* @__PURE__ */ V(null);
  vn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = fp();
  let o;
  var l = f(s);
  fo(l, () => n.children), Dn(s, (i) => _(r, i), () => e(r)), wn(s, (i) => yn?.(i)), F(() => {
    fe(s, "aria-label", n.label), o = Ht(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    hi?.apply(this, i);
  }), Ra(1, s, () => Do, () => ({ duration: 180 })), Ra(2, s, () => Do, () => ({ duration: 110 })), y(t, s), Lt();
}
Ft(["keydown"]);
var hp = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), vp = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), gp = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), pp = /* @__PURE__ */ E("<!> <!>", 1), mp = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), _p = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function id(t, n) {
  Ct(n, !0);
  let a = ne(n, "offered", 3, null), r = ne(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ne(n, "none", 3, !1), o = ne(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(R) {
    const C = { ...n.stacking, ...R };
    r().photos > 0 ? _(c, C, !0) : o()(C);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var v = _p(), h = f(v), g = p(f(h), 2);
  let S;
  var m = p(h, 2);
  {
    var b = (R) => {
      var C = pp(), j = Ze(C);
      {
        var A = (I) => {
          var x = vp(), P = p(f(x), 2);
          xt(P, 21, () => e(l), (U) => U.value, (U, ce) => {
            var $ = hp();
            let re;
            var ie = f($);
            F(() => {
              re = Ve($, 1, "segment", null, re, { on: e(ce).value === e(i) }), fe($, "aria-checked", e(ce).value === e(i)), B(ie, e(ce).label);
            }), J("click", $, () => d(e(ce).value)), y(U, $);
          });
          var D = p(P, 2), K = f(D);
          F((U) => B(K, U), [
            () => e(l).find((U) => U.value === e(i))?.hint ?? ""
          ]), y(I, x);
        };
        G(j, (I) => {
          e(l).length && I(A);
        });
      }
      var O = p(j, 2);
      {
        var N = (I) => {
          var x = gp();
          y(I, x);
        };
        G(O, (I) => {
          s() && I(N);
        });
      }
      y(R, C);
    };
    G(m, (R) => {
      n.stacking.on && R(b);
    });
  }
  var k = p(m, 2);
  {
    var M = (R) => {
      var C = mp(), j = f(C), A = f(j), O = p(j, 2), N = f(O), I = p(N, 2);
      F(
        (x) => B(A, `This clears your selection of ${x ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => yt(r().photos)]
      ), J("click", N, () => _(c, null)), J("click", I, () => {
        const x = e(c);
        _(c, null), o()(x);
      }), y(R, C);
    };
    G(k, (R) => {
      e(c) && R(M);
    });
  }
  F(() => {
    fe(h, "aria-checked", n.stacking.on), S = Ve(g, 1, "switch", null, S, { on: n.stacking.on });
  }), J("click", h, () => u({ on: !n.stacking.on })), y(t, v), Lt();
}
Ft(["click"]);
const kn = 4, Os = 220, cd = 380, Bo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, rc = 384, bp = 0.9;
function wp(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= rc ? !1 : Math.max(n, a) * r >= rc * bp;
}
const yp = 3;
function ud(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (Bo[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function tl(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const bi = 28, Ul = 34, xp = 24, Ho = 28, dd = 14, sc = 6, kp = 2, Sp = 0.375, Mp = 0.95, Ep = 2e-3, Tp = 0.01, Ap = 0.12, Rp = 960, Pp = 0.02, zp = 800, Op = 640, Cp = 1.5, Lp = 3, wi = 8;
function sr(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + wi && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const oc = 2 ** 20;
function Np(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? sr(t, n - 1, s) : void 0;
  for (let v = n; v < t.length; v++) {
    const h = Math.round(tl(t[v]) * oc) / oc, g = s ? sr(t, v, s) : u;
    l[v - n + 1] = l[v - n] + h, i[v - n + 1] = i[v - n] + h * ud(r, t[v]), c[v - n + 1] = c[v - n] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, h) => c[h - n] - c[v - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, h) => l[h - n] - l[v - n],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, h) {
      const g = d(v + 1, h), S = o ? (Ho + kn) * d(v, h) + dd * g : (bi - kn) * g;
      return (a - kn * (h - v - 1) - S + i[h - n] - i[v - n]) / (l[h - n] - l[v - n]);
    }
  };
}
function Ip(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let m = t, b; m < n; m = b) {
    for (b = m + 1; b < n && !l(b); ) b++;
    (s || !l(m) || o(m, b) < a * Mp) && u.fill(1, m - t, b - t);
  }
  const d = (m) => m === t || m === n || l(m) || u[m - t] === 1, v = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let m = t + 1; m <= n; m++) {
    if (!d(m)) continue;
    const b = m === n ? r : l(m), k = u[m - 1 - t];
    for (let M = m - 1; M >= t && !(u[M - t] !== k || k && !s && i(M + 1, m)); M--) {
      if (!d(M)) continue;
      const R = o(M, m);
      let C = Math.log(R / a) ** 2;
      if (R < a && C >= v[m - t]) break;
      let j = 0;
      if (R > a) {
        const O = Ep + (b ? Tp : Ap) * (1 - a / R);
        m === n && !r ? C = 0 : !s && O < C && ([C, j] = [O, 1]);
      }
      s && !l(M) && i(M + 1, m) && (C += Pp);
      const A = v[M - t] + C;
      A < v[m - t] && (v[m - t] = A, h[m - t] = M, g[m - t] = j);
    }
  }
  const S = [];
  for (let m = n; m > t; m = S[0].from) {
    const b = h[m - t];
    S.unshift({ from: b, to: m, height: o(b, m), short: g[m - t] === 1 });
  }
  return S;
}
function Dp(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - wi, d = Np(t, n, a, o, l, i), v = a <= Op && c >= cd, h = v ? a * Cp : c / (1 + Sp * c / a), g = v ? a * Lp : zp, S = a <= Rp;
  let m = n, b = n;
  for (; m < u; ) {
    for (; b < u && d.wide(m, b) * h < a * sc; ) b++;
    const k = d.wide(m, b) * h < a * sc;
    if (k && !r) break;
    const M = Ip(m, b, h, k, S, d);
    k || (M.length = Math.max(1, M.length - kp));
    for (const R of M) {
      const C = R.short || R.height > g;
      s(R.from, R.to, Math.round(C ? h : R.height), C), m = R.to;
    }
  }
  return m;
}
function To(t, n, a, r, s, o, l = null, i = !1, c = Os) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + kn : 0;
  return Dp(n, a, r, s, (h, g, S, m = !1) => {
    const b = [];
    for (let M = h; l && M < g; M++) {
      const R = sr(n, M, l), C = M > 0 ? sr(n, M - 1, l) : void 0;
      R !== C && b.push({ at: M, day: R, month: C === void 0 || R?.slice(0, 7) !== C?.slice(0, 7) });
    }
    const k = b.length && !i ? Ul + (h > 0 ? xp : 0) : 0;
    t.push({ top: d + k, height: S, from: h, to: g, lead: k, loose: m, days: b, beside: i }), d += k + S + kn;
  }, o, l, i, c);
}
function ir(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += Ho + kn + (l > t.from ? dd : 0) : l > t.from && (o += bi - kn));
    const i = ud(r, n[l]), c = Math.round(tl(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + kn;
  }
  return s;
}
function hl(t, n, a, r) {
  if (!t.days.length) return [];
  const s = ir(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - kn - Ho;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Ho, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - bi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - Ul, height: Ul };
  });
}
function Fp(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function Vs(t, n) {
  return Bo[t] ? Fp(n, Bo[t].steps.length) : [];
}
function yi(t, n, a, r) {
  const { steps: s, lean: o } = Bo[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, v = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + yp * (u + 1) / n) };
  });
}
function vl(t, n, a, r, s) {
  const o = Nn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of ir(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Nn(t, n, a) {
  if (!t.length) return null;
  let r = 0, s = t.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    t[l].top + t[l].height < n ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = t.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    t[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const As = [95, 125, 165, Os, 290, cd], xi = As.flatMap((t, n) => n ? [Math.round(Math.sqrt(As[n - 1] * t)), t] : [t]);
function bs(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return xi.reduce((a, r) => n(r) < n(a) ? r : a);
}
const so = As[0], ki = As[As.length - 1], fd = "photos.zoom";
function $s(t, n, a = As) {
  const r = bs(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function hd(t) {
  return 100 * Math.log(t / so) / Math.log(ki / so);
}
function vd(t) {
  return Math.round(so * (ki / so) ** (t / 100));
}
function jp() {
  const t = Number(localStorage.getItem(fd));
  return t >= so && t <= ki ? t : Os;
}
function Bp(t) {
  return localStorage.setItem(fd, String(t)), t;
}
var Hp = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), qp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function lc(t, n) {
  Ct(n, !0);
  const a = (v, h = Yt, g = Yt, S = Yt, m = Yt, b = Yt, k = Yt, M = Yt, R = Yt) => {
    const C = /* @__PURE__ */ q(() => $s(n.size, h()));
    var j = Hp(), A = f(j), O = f(A);
    F(() => {
      fe(j, "title", S()), fe(j, "aria-label", g()), fe(j, "aria-disabled", e(C) === null), fe(O, "x", m()), fe(O, "y", b()), fe(O, "width", k()), fe(O, "height", M()), fe(O, "rx", R());
    }), J("click", j, () => e(C) !== null && n.onzoom(e(C))), y(v, j);
  }, r = /* @__PURE__ */ q(() => hd(n.size));
  function s(v) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!h) return;
    v.preventDefault();
    const g = $s(n.size, h, xi);
    g !== null && n.onzoom(g);
  }
  var o = qp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (v) => {
      c = Ht(i, "", c, { "--at": e(r) / 100 }), fe(u, "aria-valuetext", `${v ?? ""} pixels tall`), ar(u, e(r));
    },
    [() => bs(n.size)]
  ), J("keydown", u, s), J("input", u, (v) => n.onzoom(vd(v.currentTarget.valueAsNumber))), y(t, o), Lt();
}
Ft(["click", "keydown", "input"]);
var Yp = /* @__PURE__ */ E('<span class="badge"> </span>'), Up = /* @__PURE__ */ E("Filters<!>", 1), Wp = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Kp = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Gp = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Xp = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Vp = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), Jp = /* @__PURE__ */ E("<div><!> <!></div>"), Zp = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Qp = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), $p = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), e1 = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), t1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), n1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), a1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), r1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), s1 = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), o1 = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), l1 = /* @__PURE__ */ E('<button class="menu go"> </button>'), i1 = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), c1 = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), u1 = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), d1 = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function f1(t, n) {
  Ct(n, !0);
  const a = (Oe, nt = Yt, bt) => {
    let le = /* @__PURE__ */ lo(() => Xl(bt?.(), !1));
    var ke = Wp();
    let Xe;
    var Je = f(ke);
    {
      var at = (_t) => {
        var dt = un();
        F(() => B(dt, e(ve))), y(_t, dt);
      }, ht = (_t) => {
        var dt = un("Style");
        y(_t, dt);
      }, St = (_t) => {
        var dt = Up(), wt = p(Ze(dt));
        {
          var vt = (pt) => {
            var jt = Yp(), Wt = f(jt);
            F(() => B(Wt, e(xe))), y(pt, jt);
          };
          G(wt, (pt) => {
            e(xe) && pt(vt);
          });
        }
        y(_t, dt);
      }, Tt = (_t) => {
        var dt = un();
        F(() => B(dt, i().on ? "Stacks" : "Stacks off")), y(_t, dt);
      };
      G(Je, (_t) => {
        nt() === "sort" ? _t(at) : nt() === "mix" ? _t(ht, 1) : nt() === "filters" ? _t(St, 2) : _t(Tt, -1);
      });
    }
    F(() => {
      Xe = Ve(ke, 1, "menu svelte-zne36e", null, Xe, { open: e(be) === nt(), on: e(le) }), fe(ke, "aria-expanded", e(be) === nt());
    }), J("click", ke, (_t) => Te(nt(), _t)), y(Oe, ke);
  };
  let r = ne(n, "facets", 3, null), s = ne(n, "filters", 19, () => ({})), o = ne(n, "sort", 3, "newest"), l = ne(n, "dates", 3, null), i = ne(n, "stacking", 19, () => ({ on: !1, level: null })), c = ne(n, "total", 3, null), u = ne(n, "tiles", 3, null), d = ne(n, "stacked", 3, null), v = ne(n, "loading", 3, !1), h = ne(n, "day", 3, null), g = ne(n, "selecting", 3, !1), S = ne(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ne(n, "onfilter", 3, () => {
  }), b = ne(n, "onsort", 3, () => {
  }), k = ne(n, "mixes", 3, null), M = ne(n, "mix", 19, () => ({})), R = ne(n, "onmix", 3, () => {
  }), C = ne(n, "ondates", 3, () => {
  }), j = ne(n, "onstack", 3, () => {
  }), A = ne(n, "onzoom", 3, () => {
  }), O = ne(n, "onclear", 3, () => {
  }), N = ne(n, "onday", 3, () => {
  }), I = ne(n, "onleaveday", 3, () => {
  }), x = ne(n, "onselecting", 3, () => {
  }), P = ne(n, "oncopy", 3, () => {
  }), D = ne(n, "ondeselect", 3, () => {
  }), K = ne(n, "onstackthese", 3, null), U = ne(n, "ontakeout", 3, null), ce = ne(n, "seeingOut", 3, !1), $ = ne(n, "fixing", 3, !1), re = ne(n, "ontriage", 3, () => {
  }), ie = ne(n, "onsignout", 3, null), be = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), Y = /* @__PURE__ */ V(null), ee = /* @__PURE__ */ V(0), ae = /* @__PURE__ */ V(null);
  const X = /* @__PURE__ */ q(() => u() ?? c()), Se = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), Pe = /* @__PURE__ */ q(() => nd(r(), s())), ue = /* @__PURE__ */ q(() => r()?.sorts ?? []), ve = /* @__PURE__ */ q(() => e(ue).find((Oe) => Oe.value === o())?.label ?? o()), xe = /* @__PURE__ */ q(() => Object.values(s()).reduce((Oe, nt) => Oe + nt.length, 0)), qe = /* @__PURE__ */ q(() => ad(e(Pe), s()));
  function me(Oe) {
    m()(Oe.dimension, s()[Oe.dimension].filter((nt) => nt !== Oe.value));
  }
  let Ee = /* @__PURE__ */ V(!1);
  const se = /* @__PURE__ */ q(() => e(be) === "filters" ? e(Ee) : e(qe).length > 0), _e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ge = /* @__PURE__ */ q(() => Math.min(_e[e(be)] ?? 0, e(ee))), st = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(ae)?.offsetLeft ?? 0) - 13, e(ee) - e(Ge))));
  function Te(Oe, nt) {
    _(ae, nt.currentTarget, !0), _(Ee, e(qe).length > 0), _(be, e(be) === Oe ? "" : Oe, !0);
  }
  function Me() {
    _(be, ""), e(ae)?.focus({ preventScroll: !0 });
  }
  function Qe(Oe) {
    Oe.key === "Escape" && e(be) && Me();
  }
  function We(Oe) {
    e(be) && !Oe.target.closest(".popover, [aria-haspopup]") && _(be, "");
  }
  function tt(Oe) {
    e(be) && !Oe.target.closest(".popover, [aria-haspopup]") && _(be, "");
  }
  At(() => {
    h()?.day, _(be, "");
  }), vn(() => {
    const Oe = new ResizeObserver(([nt]) => {
      const bt = Math.round(nt.borderBoxSize?.[0]?.blockSize ?? nt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", bt + "px");
    });
    return Oe.observe(e(Y)), () => {
      Oe.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var it = d1();
  Rt("keydown", on, Qe), Rt("pointerdown", on, We), Rt("focusin", on, tt);
  var kt = Ze(it), Ne = f(kt), Ke = f(Ne);
  let he;
  var pe = f(Ke), Ae = f(pe), Re = f(Ae), ct = p(Ae, 2), ut = f(ct), Et = p(ct, 2);
  {
    var te = (Oe) => {
      var nt = Kp(), bt = p(Ze(nt), 2), le = f(bt), ke = p(bt, 2), Xe = f(ke);
      F(
        (Je) => {
          B(le, Je), B(Xe, e(Se) === 1 ? "stack" : "stacks");
        },
        [() => yt(e(Se))]
      ), y(Oe, nt);
    };
    G(Et, (Oe) => {
      e(Se) && Oe(te);
    });
  }
  wn(Ke, (Oe) => yn?.(Oe));
  var oe = p(Ne, 2), Le = f(oe);
  let Ie;
  var ot = f(Le);
  {
    var ft = (Oe) => {
      var nt = Gp(), bt = Ze(nt), le = f(bt), ke = p(bt, 2), Xe = f(ke), Je = p(Xe, 2), at = f(Je), ht = p(Je, 2), St = p(ke, 2), Tt = f(St);
      a(Tt, () => "stacks", () => !i().on);
      var _t = p(Tt, 2);
      lc(_t, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var dt = p(_t, 2);
      Yl(dt, {}), F(
        (wt, vt, pt) => {
          fe(Xe, "title", wt), Xe.disabled = !h().previous, B(at, vt), fe(ht, "title", pt), ht.disabled = !h().next;
        },
        [
          () => h().previous ? lr(h().previous) : "No earlier photos",
          () => lr(h().day),
          () => h().next ? lr(h().next) : "No later photos"
        ]
      ), J("click", le, () => I()()), J("click", Xe, () => N()(h().previous)), J("click", ht, () => N()(h().next)), y(Oe, nt);
    }, je = (Oe) => {
      var nt = Zp(), bt = Ze(nt), le = f(bt);
      a(le, () => "sort");
      var ke = p(le, 2);
      {
        var Xe = (Wt) => {
          {
            let Qt = /* @__PURE__ */ q(() => od(M()));
            a(Wt, () => "mix", () => e(Qt));
          }
        };
        G(ke, (Wt) => {
          k() && Wt(Xe);
        });
      }
      var Je = p(ke, 2);
      a(Je, () => "filters", () => e(xe) > 0);
      var at = p(Je, 2);
      a(at, () => "stacks", () => !i().on);
      var ht = p(at, 2);
      let St;
      var Tt = p(ht, 2);
      {
        var _t = (Wt) => {
          var Qt = Jp();
          let ln;
          var Dt = f(Qt);
          xt(Dt, 17, () => e(qe), (Ut) => Ut.dimension + " " + Ut.value, (Ut, dn) => {
            var Wn = Xp(), Pa = f(Wn), ga = f(Pa);
            F(() => {
              fe(Wn, "title", `${e(dn).title ?? ""}: ${e(dn).label ?? ""}`), fe(Wn, "aria-label", `Remove ${e(dn).title ?? ""}: ${e(dn).label ?? ""}`), B(ga, e(dn).label);
            }), J("click", Wn, () => me(e(dn))), y(Ut, Wn);
          });
          var nn = p(Dt, 2);
          {
            var Bn = (Ut) => {
              var dn = Vp();
              J("click", dn, () => O()()), y(Ut, dn);
            };
            G(nn, (Ut) => {
              e(qe).length > 1 && Ut(Bn);
            });
          }
          F(() => ln = Ve(Qt, 1, "chips svelte-zne36e", null, ln, { waiting: !e(se) })), y(Wt, Qt);
        };
        G(Tt, (Wt) => {
          (e(qe).length || e(se)) && Wt(_t);
        });
      }
      var dt = p(bt, 2), wt = f(dt);
      lc(wt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var vt = p(wt, 2);
      Yl(vt, {});
      var pt = p(vt, 2);
      let jt;
      F(() => {
        St = Ve(ht, 1, "menu svelte-zne36e", null, St, { on: g() }), fe(ht, "aria-checked", g()), jt = Ve(pt, 1, "menu round svelte-zne36e", null, jt, { open: e(be) === "more" }), fe(pt, "aria-expanded", e(be) === "more");
      }), J("click", ht, () => x()(!g())), J("click", pt, (Wt) => Te("more", Wt)), y(Oe, nt);
    };
    G(ot, (Oe) => {
      h() ? Oe(ft) : Oe(je, -1);
    });
  }
  wn(Le, (Oe) => yn?.(Oe));
  var W = p(Le, 2);
  {
    var we = (Oe) => {
      Hs(Oe, {
        label: "Sort",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, bt) => {
          var le = t1(), ke = Ze(le);
          xt(ke, 23, () => e(ue), (at) => at.value, (at, ht, St) => {
            var Tt = Qp();
            let _t;
            var dt = f(Tt), wt = f(dt);
            F(() => {
              _t = Ve(Tt, 1, "item svelte-zne36e", null, _t, {
                pair: e(St) > 0 && e(St) % 2 === 0,
                on: e(ht).value === o()
              }), fe(Tt, "aria-checked", e(ht).value === o()), fe(Tt, "data-current", e(ht).value === o()), B(wt, e(ht).label);
            }), J("click", Tt, () => {
              b()(e(ht).value), Me();
            }), y(at, Tt);
          });
          var Xe = p(ke, 2);
          {
            var Je = (at) => {
              var ht = e1(), St = p(f(ht), 2);
              xt(St, 21, () => ui, (Tt) => Tt.value, (Tt, _t) => {
                var dt = $p();
                let wt;
                var vt = f(dt);
                F(() => {
                  wt = Ve(dt, 1, "segment", null, wt, { on: e(_t).value === l() }), fe(dt, "aria-checked", e(_t).value === l()), B(vt, e(_t).label);
                }), J("click", dt, () => C()(e(_t).value)), y(Tt, dt);
              }), y(at, ht);
            };
            G(Xe, (at) => {
              l() !== null && at(Je);
            });
          }
          y(nt, le);
        },
        $$slots: { default: !0 }
      });
    }, De = (Oe) => {
      Hs(Oe, {
        label: "Style",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, bt) => {
          ld(nt, {
            get groups() {
              return k();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Ye = (Oe) => {
      Hs(Oe, {
        label: "Filters",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, bt) => {
          rd(nt, {
            get dimensions() {
              return e(Pe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, $e = (Oe) => {
      Hs(Oe, {
        label: "Stacks",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, bt) => {
          {
            let le = /* @__PURE__ */ q(() => r()?.stacking), ke = /* @__PURE__ */ q(() => !v() && c() !== null && c() === u());
            id(nt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(le);
              },
              get selected() {
                return S();
              },
              get none() {
                return e(ke);
              },
              get onstack() {
                return j();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ue = (Oe) => {
      Hs(Oe, {
        label: "More",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, bt) => {
          var le = r1(), ke = f(le);
          {
            var Xe = (at) => {
              var ht = n1();
              J("click", ht, () => ie()()), y(at, ht);
            }, Je = (at) => {
              var ht = a1(), St = Ze(ht), Tt = p(St, 2), _t = p(Tt, 2), dt = p(_t, 2);
              J("click", St, () => location.assign("/add")), J("click", Tt, () => location.assign("/people")), J("click", _t, () => re()()), J("click", dt, () => location.assign("/out")), y(at, ht);
            };
            G(ke, (at) => {
              ie() ? at(Xe) : at(Je, -1);
            });
          }
          y(nt, le);
        },
        $$slots: { default: !0 }
      });
    };
    G(W, (Oe) => {
      e(be) === "sort" ? Oe(we) : e(be) === "mix" && k() ? Oe(De, 1) : e(be) === "filters" ? Oe(Ye, 2) : e(be) === "stacks" ? Oe($e, 3) : e(be) === "more" && Oe(Ue, 4);
    });
  }
  Dn(kt, (Oe) => _(Y, Oe), () => e(Y));
  var et = p(kt, 2);
  {
    var gt = (Oe) => {
      var nt = u1(), bt = f(nt);
      {
        var le = (Xe) => {
          var Je = i1(), at = Ze(Je), ht = f(at), St = f(ht), Tt = p(ht, 2), _t = f(Tt), dt = p(Tt, 2);
          {
            var wt = (Dt) => {
              var nn = s1(), Bn = p(Ze(nn), 2), Ut = f(Bn), dn = p(Bn, 2), Wn = f(dn);
              F(
                (Pa) => {
                  B(Ut, Pa), B(Wn, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => yt(S().stacks)]
              ), y(Dt, nn);
            };
            G(dt, (Dt) => {
              S().stacks && Dt(wt);
            });
          }
          var vt = p(at, 2);
          {
            var pt = (Dt) => {
              var nn = o1();
              F(() => nn.disabled = $()), J("click", nn, () => K()()), y(Dt, nn);
            };
            G(vt, (Dt) => {
              K() && Dt(pt);
            });
          }
          var jt = p(vt, 2);
          {
            var Wt = (Dt) => {
              var nn = l1(), Bn = f(nn);
              F(() => {
                nn.disabled = $(), B(Bn, ce() ? "Put back" : "Take out");
              }), J("click", nn, () => U()()), y(Dt, nn);
            };
            G(jt, (Dt) => {
              U() && Dt(Wt);
            });
          }
          var Qt = p(jt, 2), ln = p(Qt, 2);
          F(
            (Dt) => {
              B(St, Dt), B(_t, S().photos === 1 ? "photo" : "photos");
            },
            [() => yt(S().photos)]
          ), J("click", Qt, () => P()()), J("click", ln, () => D()()), y(Xe, Je);
        }, ke = (Xe) => {
          var Je = c1(), at = p(Ze(Je), 2);
          J("click", at, () => x()(!1)), y(Xe, Je);
        };
        G(bt, (Xe) => {
          S().photos ? Xe(le) : Xe(ke, -1);
        });
      }
      wn(nt, (Xe) => yn?.(Xe)), Ra(1, nt, () => Fo, () => ({ duration: 180 })), Ra(2, nt, () => Fo, () => ({ duration: 120 })), y(Oe, nt);
    };
    G(et, (Oe) => {
      g() && !h() && Oe(gt);
    });
  }
  F(
    (Oe) => {
      he = Ve(Ke, 1, "glass lifts tally svelte-zne36e", null, he, { paired: i().on, loading: v() }), fe(Ke, "aria-busy", v()), B(Re, Oe), B(ut, e(X) === 1 ? "photo" : "photos"), Ie = Ve(Le, 1, "glass lifts bar svelte-zne36e", null, Ie, { chipped: e(se) });
    },
    [() => e(X) === null ? "…" : yt(e(X))]
  ), zr(oe, "clientWidth", (Oe) => _(ee, Oe)), y(t, it), Lt();
}
Ft(["click"]);
function h1(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function v1(t, { delay: n = 0, duration: a = 400, easing: r = h1, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), S = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), b = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * v}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * g}px;margin-${u[1]}: ${k * S}px;border-${u[0]}-width: ${k * m}px;border-${u[1]}-width: ${k * b}px;min-${i}: 0`
  };
}
var g1 = /* @__PURE__ */ Fn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function ws(t, n) {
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
  var r = g1(), s = f(r);
  F(() => fe(s, "d", a[n.name])), y(t, r);
}
var p1 = /* @__PURE__ */ E('<span class="n"> </span>'), m1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), _1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), b1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), w1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function y1(t, n) {
  Ct(n, !0), vn(() => n.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [Zo]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(n.keeping.offers ?? []).map((v) => {
      const [h, g] = a[v.edge] ?? [`Up to ${v.edge} pixels`, "To zoom in further"];
      return { ...v, name: h, hint: g };
    })
  ]), s = /* @__PURE__ */ q(() => n.keeping.total ? Math.min(1, n.keeping.done / n.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${jn(n.keeping.done)} of ${jn(n.keeping.total)}`), l = /* @__PURE__ */ q(() => ({
    working: n.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[n.keeping.state] ?? "");
  var i = w1(), c = f(i);
  xt(c, 21, () => e(r), (v) => v.edge, (v, h) => {
    var g = m1();
    let S;
    var m = f(g), b = f(m), k = p(b), M = f(k), R = p(m, 2);
    {
      var C = (j) => {
        var A = p1(), O = f(A);
        F((N) => B(O, N), [() => jn(e(h).bytes)]), y(j, A);
      };
      G(R, (j) => {
        e(h).bytes && j(C);
      });
    }
    F(() => {
      S = Ve(g, 1, "item svelte-1rx2grp", null, S, { on: e(h).edge === n.keeping.level }), fe(g, "aria-checked", e(h).edge === n.keeping.level), B(b, e(h).name), B(M, e(h).hint);
    }), J("click", g, () => e(h).edge !== n.keeping.level && n.onkeep(e(h).edge)), y(v, g);
  });
  var u = p(c, 2);
  {
    var d = (v) => {
      var h = b1(), g = f(h);
      {
        var S = (k) => {
          var M = _1(), R = f(M);
          let C;
          F(() => C = Ht(R, "", C, { width: `${e(s) * 100}%` })), y(k, M);
        };
        G(g, (k) => {
          n.keeping.state !== "kept" && n.keeping.state !== "full" && k(S);
        });
      }
      var m = p(g, 2), b = f(m);
      F(() => B(b, e(l))), y(v, h);
    };
    G(u, (v) => {
      n.keeping.level && e(l) && v(d);
    });
  }
  y(t, i), Lt();
}
Ft(["click"]);
var x1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function ls(t, n) {
  Ct(n, !0);
  let a = ne(n, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  vn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const h = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = x1();
  let l;
  var i = f(o);
  fo(i, () => n.children), Dn(o, (c) => _(r, c), () => e(r)), wn(o, (c) => yn?.(c)), F(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), fe(o, "aria-label", n.label);
  }), J("keydown", o, function(...c) {
    hi?.apply(this, c);
  }), Ra(1, o, () => s, () => ({ duration: 240 })), Ra(2, o, () => s, () => ({ duration: 120 })), y(t, o), Lt();
}
Ft(["keydown"]);
var k1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function S1(t, n) {
  Ct(n, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ q(() => hd(n.size) / 100);
  function s(m) {
    const b = $s(n.size, m);
    b !== null && n.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = k1();
  let i, c;
  var u = f(l), d = f(u);
  ws(d, { name: "smaller" });
  var v = p(u, 2), h = p(f(v), 4), g = p(v, 2), S = f(g);
  ws(S, { name: "larger" }), F(
    (m, b) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Ht(l, "", c, { "--at": e(r) }), u.disabled = m, fe(h, "aria-valuetext", `${n.size ?? ""} pixels tall`), ar(h, e(r) * 100), g.disabled = b;
    },
    [
      () => $s(n.size, -1) === null,
      () => $s(n.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", h, (m) => n.onzoom(vd(m.currentTarget.valueAsNumber))), J("keydown", h, o), J("pointerdown", h, () => _(a, !0)), J("pointerup", h, () => _(a, !1)), Rt("pointercancel", h, () => _(a, !1)), J("change", h, () => _(a, !1)), J("click", g, () => s(1)), y(t, l), Lt();
}
Ft([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const is = (t, n = Yt, a = Yt, r = Yt, s) => {
  let o = /* @__PURE__ */ lo(() => Xl(s?.(), !1));
  var l = T1(), i = f(l);
  ws(i, {
    get name() {
      return n();
    }
  }), F(() => {
    fe(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(t, l);
}, ic = (t, n = Yt, a = Yt, r = Yt, s = Yt) => {
  var o = P1();
  xt(o, 21, a, (l) => l.value, (l, i) => {
    var c = R1();
    let u;
    var d = f(c);
    F(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), fe(c, "aria-checked", e(i).value === r()), B(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => fe(o, "aria-label", n())), y(t, o);
};
var M1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), E1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), T1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), A1 = /* @__PURE__ */ E("<!> <!> <!>", 1), R1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), P1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), z1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), O1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), C1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), L1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), N1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), I1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), D1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), F1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), j1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), B1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), H1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), q1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), Y1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), U1 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), W1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), K1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), G1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), X1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), V1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), J1 = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), Z1 = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), Q1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), $1 = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function em(t, n) {
  Ct(n, !0);
  const a = (le, ke = Yt, Xe = Yt, Je = Yt, at) => {
    let ht = /* @__PURE__ */ lo(() => Xl(at?.(), 0));
    var St = E1();
    let Tt;
    var _t = f(St);
    ws(_t, {
      get name() {
        return Xe();
      }
    });
    var dt = p(_t, 2);
    {
      var wt = (vt) => {
        var pt = M1(), jt = f(pt);
        F(() => B(jt, e(ht))), y(vt, pt);
      };
      G(dt, (vt) => {
        e(ht) && vt(wt);
      });
    }
    F(() => {
      Tt = Ve(St, 1, "tool svelte-cmxzsd", null, Tt, { on: e(ee) === ke() }), fe(St, "aria-label", Je()), fe(St, "aria-expanded", e(ee) === ke());
    }), J("click", St, (vt) => We(ke(), vt)), y(le, St);
  }, r = (le) => {
    var ke = A1(), Xe = Ze(ke);
    a(Xe, () => "stacks", () => "stacks", () => "Stacks");
    var Je = p(Xe, 2);
    a(Je, () => "zoom", () => "zoom", () => "Zoom");
    var at = p(Je, 2);
    is(at, () => e(Pe) === "dark" ? "sun" : "moon", () => e(Pe) === "dark" ? "White background" : "Black background", () => () => _(Pe, mi(e(Pe) === "dark" ? "light" : "dark"), !0)), y(le, ke);
  };
  let s = ne(n, "facets", 3, null), o = ne(n, "filters", 19, () => ({})), l = ne(n, "sort", 3, "newest"), i = ne(n, "dates", 3, null), c = ne(n, "stacking", 19, () => ({ on: !1, level: null })), u = ne(n, "total", 3, null), d = ne(n, "tiles", 3, null), v = ne(n, "stacked", 3, null), h = ne(n, "loading", 3, !1), g = ne(n, "day", 3, null), S = ne(n, "selecting", 3, !1), m = ne(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ne(n, "onfilter", 3, () => {
  }), k = ne(n, "onsort", 3, () => {
  }), M = ne(n, "mixes", 3, null), R = ne(n, "mix", 19, () => ({})), C = ne(n, "onmix", 3, () => {
  }), j = ne(n, "ondates", 3, () => {
  }), A = ne(n, "onstack", 3, () => {
  }), O = ne(n, "onzoom", 3, () => {
  }), N = ne(n, "onclear", 3, () => {
  }), I = ne(n, "onday", 3, () => {
  }), x = ne(n, "onleaveday", 3, () => {
  }), P = ne(n, "onselecting", 3, () => {
  }), D = ne(n, "oncopy", 3, () => {
  }), K = ne(n, "onstackthese", 3, null), U = ne(n, "ontakeout", 3, null), ce = ne(n, "seeingOut", 3, !1), $ = ne(n, "fixing", 3, !1), re = ne(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ie = ne(
    n,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), be = ne(n, "onkeep", 3, () => {
  }), Y = ne(n, "onlookkeep", 3, () => {
  }), ee = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), ae = /* @__PURE__ */ V(0), X = null, Se = /* @__PURE__ */ V(null), Pe = /* @__PURE__ */ V(Bt(pi())), ue = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const ve = /* @__PURE__ */ q(() => d() ?? u()), xe = /* @__PURE__ */ q(() => c().on ? v() ?? 0 : 0), qe = /* @__PURE__ */ q(() => nd(s(), o())), me = /* @__PURE__ */ q(() => ad(e(qe), o())), Ee = /* @__PURE__ */ q(() => S() && !g()), se = (le, ke) => `${yt(le)} ${le === 1 ? ke : ke + "s"}`, _e = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ge = /* @__PURE__ */ q(() => s()?.sorts ?? []), st = /* @__PURE__ */ q(() => e(Ge).flatMap((le, ke) => ke % 2 ? [] : [
    {
      name: _e[le.value] ?? le.label,
      ways: e(Ge).slice(ke, ke + 2)
    }
  ])), Te = /* @__PURE__ */ q(() => e(st).find(({ ways: le }) => le.some((ke) => ke.value === l()))), Me = /* @__PURE__ */ q(() => e(Ge).find((le) => le.value === l())?.label ?? "");
  function Qe(le) {
    b()(le.dimension, o()[le.dimension].filter((ke) => ke !== le.value));
  }
  function We(le, ke) {
    X = ke.currentTarget;
    const { left: Xe, width: Je } = X.getBoundingClientRect();
    _(ae, Xe + Je / 2), _(ee, e(ee) === le ? "" : le, !0);
  }
  At(() => e(ee) ? ro(() => _(ee, "")) : void 0), At(() => e(Ee) && !e(ee) ? ro(() => P()(!1)) : void 0);
  function tt(le) {
    le.key !== "Escape" || !e(ee) || (_(ee, ""), X?.focus({ preventScroll: !0 }));
  }
  function it() {
    e(ue) && re()(), _(ue, !e(ue));
  }
  At(() => {
    if (!e(ue)) return;
    const le = setTimeout(() => _(ue, !1), 5e3);
    return () => clearTimeout(le);
  });
  function kt(le) {
    le.target.closest(".out") || _(ue, !1), !(!e(ee) || le.target.closest(".popover, .pill, .corner")) && (le.preventDefault(), le.stopPropagation(), _(ee, ""));
  }
  At(() => {
    g()?.day, e(Ee), _(ee, "");
  }), At(() => document.documentElement.style.setProperty("--rail", e(ee) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  vn(() => {
    const le = document.documentElement.style, ke = new ResizeObserver(() => le.setProperty("--header-h", `calc(${e(Se).offsetHeight}px - var(--header-top))`));
    ke.observe(e(Se));
    for (const [Xe, Je] of Object.entries(Ne)) le.setProperty(Xe, Je);
    return () => {
      ke.disconnect();
      for (const Xe in Ne) le.removeProperty(Xe);
    };
  });
  var Ke = $1();
  Rt("keydown", on, tt), Rt("click", on, kt, !0);
  var he = Ze(Ke), pe = f(he);
  let Ae;
  var Re = f(pe), ct = p(pe, 2), ut = f(ct), Et = p(ct, 2);
  {
    var te = (le) => {
      var ke = z1();
      let Xe;
      var Je = f(ke);
      ws(Je, { name: "keep" }), F(() => {
        Xe = Ve(ke, 1, "corner svelte-cmxzsd", null, Xe, { away: e(ue) }), fe(ke, "aria-expanded", e(ee) === "keep");
      }), J("click", ke, (at) => We("keep", at)), y(le, ke);
    };
    G(Et, (le) => {
      ie() && !g() && le(te);
    });
  }
  var oe = p(Et, 2);
  {
    var Le = (le) => {
      var ke = O1();
      let Xe;
      var Je = f(ke);
      ws(Je, { name: "out" }), F(() => {
        Xe = Ve(ke, 1, "out svelte-cmxzsd", null, Xe, { open: e(ue) }), fe(ke, "aria-expanded", e(ue));
      }), J("click", ke, it), y(le, ke);
    };
    G(oe, (le) => {
      re() && !g() && le(Le);
    });
  }
  var Ie = p(oe, 2);
  {
    var ot = (le) => {
      var ke = L1();
      xt(ke, 21, () => e(me), (Xe) => Xe.dimension + " " + Xe.value, (Xe, Je) => {
        var at = C1(), ht = f(at), St = f(ht);
        F(() => {
          fe(at, "aria-label", `Remove ${e(Je).title ?? ""}: ${e(Je).label ?? ""}`), B(St, e(Je).label);
        }), J("click", at, () => Qe(e(Je))), y(Xe, at);
      }), y(le, ke);
    };
    G(Ie, (le) => {
      e(me).length && !g() && le(ot);
    });
  }
  Dn(he, (le) => _(Se, le), () => e(Se));
  var ft = p(he, 2);
  let je;
  var W = f(ft);
  {
    var we = (le) => {
      var ke = H1(), Xe = Ze(ke);
      is(Xe, () => "close", () => "Stop selecting", () => () => P()(!1));
      var Je = p(Xe, 2), at = f(Je);
      {
        var ht = (dt) => {
          var wt = I1(), vt = Ze(wt), pt = f(vt), jt = p(vt, 2);
          {
            var Wt = (Qt) => {
              var ln = N1(), Dt = f(ln);
              F((nn) => B(Dt, nn), [() => se(m().stacks, "stack")]), y(Qt, ln);
            };
            G(jt, (Qt) => {
              m().stacks && Qt(Wt);
            });
          }
          F((Qt) => B(pt, Qt), [() => se(m().photos, "photo")]), y(dt, wt);
        }, St = (dt) => {
          var wt = D1();
          y(dt, wt);
        };
        G(at, (dt) => {
          m().photos ? dt(ht) : dt(St, -1);
        });
      }
      var Tt = p(Je, 2);
      {
        var _t = (dt) => {
          var wt = B1(), vt = Ze(wt), pt = p(vt, 2);
          {
            var jt = (ln) => {
              var Dt = F1();
              F(() => Dt.disabled = $()), J("click", Dt, () => K()()), y(ln, Dt);
            };
            G(pt, (ln) => {
              K() && ln(jt);
            });
          }
          var Wt = p(pt, 2);
          {
            var Qt = (ln) => {
              var Dt = j1(), nn = f(Dt);
              F(() => {
                Dt.disabled = $(), B(nn, ce() ? "Put back" : "Take out");
              }), J("click", Dt, () => U()()), y(ln, Dt);
            };
            G(Wt, (ln) => {
              U() && ln(Qt);
            });
          }
          J("click", vt, () => D()()), y(dt, wt);
        };
        G(Tt, (dt) => {
          m().photos && dt(_t);
        });
      }
      y(le, ke);
    }, De = (le) => {
      var ke = q1(), Xe = Ze(ke);
      is(Xe, () => "close", () => "Back to all photos", () => () => x()());
      var Je = p(Xe, 2);
      is(Je, () => "back", () => "Previous day", () => () => I()(g().previous), () => !g().previous);
      var at = p(Je, 2);
      is(at, () => "next", () => "Next day", () => () => I()(g().next), () => !g().next);
      var ht = p(at, 2);
      r(ht), y(le, ke);
    }, Ye = (le) => {
      var ke = Y1(), Xe = Ze(ke);
      a(Xe, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Je = p(Xe, 2);
      a(Je, () => "sort", () => "sort", () => "Sort");
      var at = p(Je, 2);
      {
        var ht = (_t) => {
          a(_t, () => "mix", () => "mix", () => "Style");
        };
        G(at, (_t) => {
          M() && _t(ht);
        });
      }
      var St = p(at, 2);
      r(St);
      var Tt = p(St, 2);
      is(Tt, () => "select", () => "Select", () => () => P()(!0)), y(le, ke);
    };
    G(W, (le) => {
      e(Ee) ? le(we) : g() ? le(De, 1) : le(Ye, -1);
    });
  }
  wn(ft, (le) => yn?.(le));
  var $e = p(ft, 2);
  {
    var Ue = (le) => {
      ls(le, {
        label: "Filters",
        get from() {
          return e(ae);
        },
        children: (ke, Xe) => {
          var Je = W1(), at = Ze(Je), ht = p(f(at), 2);
          {
            var St = (dt) => {
              var wt = U1(), vt = Ze(wt), pt = f(vt), jt = p(vt, 2);
              F((Wt) => B(pt, Wt), [
                () => e(ve) === null ? "" : se(e(ve), "photo")
              ]), J("click", jt, () => N()()), y(dt, wt);
            };
            G(ht, (dt) => {
              e(me).length && dt(St);
            });
          }
          var Tt = p(at, 2), _t = f(Tt);
          rd(_t, {
            get dimensions() {
              return e(qe);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), y(ke, Je);
        },
        $$slots: { default: !0 }
      });
    }, et = (le) => {
      ls(le, {
        label: "Sort",
        get from() {
          return e(ae);
        },
        children: (ke, Xe) => {
          var Je = V1(), at = p(Ze(Je), 2), ht = f(at);
          xt(ht, 21, () => e(st), (wt) => wt.name, (wt, vt) => {
            var pt = K1();
            let jt;
            var Wt = f(pt), Qt = f(Wt);
            F(() => {
              jt = Ve(pt, 1, "item svelte-cmxzsd", null, jt, { on: e(vt) === e(Te) }), fe(pt, "aria-checked", e(vt) === e(Te)), B(Qt, e(vt).name);
            }), J("click", pt, () => e(vt) !== e(Te) && k()(e(vt).ways[0].value)), y(wt, pt);
          });
          var St = p(ht, 2);
          {
            var Tt = (wt) => {
              var vt = G1(), pt = f(vt);
              ic(pt, () => "Order", () => e(Te).ways, l, k), y(wt, vt);
            };
            G(St, (wt) => {
              e(Te) && wt(Tt);
            });
          }
          var _t = p(St, 2);
          {
            var dt = (wt) => {
              var vt = X1(), pt = p(f(vt), 2);
              ic(pt, () => "Dates", () => ui, i, j), Ra(3, vt, () => v1, () => ({ duration: 200 })), y(wt, vt);
            };
            G(_t, (wt) => {
              i() !== null && wt(dt);
            });
          }
          y(ke, Je);
        },
        $$slots: { default: !0 }
      });
    }, gt = (le) => {
      ls(le, {
        label: "Style",
        get from() {
          return e(ae);
        },
        children: (ke, Xe) => {
          var Je = J1(), at = f(Je);
          ld(at, {
            get groups() {
              return M();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return C();
            }
          }), y(ke, Je);
        },
        $$slots: { default: !0 }
      });
    }, Oe = (le) => {
      ls(le, {
        label: "Stacks",
        get from() {
          return e(ae);
        },
        children: (ke, Xe) => {
          var Je = Z1(), at = f(Je);
          {
            let ht = /* @__PURE__ */ q(() => s()?.stacking), St = /* @__PURE__ */ q(() => !h() && u() !== null && u() === d());
            id(at, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(ht);
              },
              get selected() {
                return m();
              },
              get none() {
                return e(St);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(ke, Je);
        },
        $$slots: { default: !0 }
      });
    }, nt = (le) => {
      ls(le, {
        label: "Keep on this phone",
        get from() {
          return e(ae);
        },
        children: (ke, Xe) => {
          var Je = Q1(), at = p(Ze(Je), 2);
          y1(at, {
            get keeping() {
              return ie();
            },
            get onkeep() {
              return be();
            },
            get onlook() {
              return Y();
            }
          }), y(ke, Je);
        },
        $$slots: { default: !0 }
      });
    }, bt = (le) => {
      ls(le, {
        label: "Zoom",
        get from() {
          return e(ae);
        },
        slim: !0,
        children: (ke, Xe) => {
          S1(ke, {
            get size() {
              return n.size;
            },
            get onzoom() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    G($e, (le) => {
      e(ee) === "filters" ? le(Ue) : e(ee) === "sort" ? le(et, 1) : e(ee) === "mix" && M() ? le(gt, 2) : e(ee) === "stacks" ? le(Oe, 3) : e(ee) === "keep" && ie() ? le(nt, 4) : e(ee) === "zoom" && le(bt, 5);
    });
  }
  F(
    (le, ke) => {
      fe(pe, "aria-busy", h()), Ae = Ve(pe, 1, "svelte-cmxzsd", null, Ae, { loading: h() }), B(Re, le), B(ut, ke), je = Ve(ft, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Ee) });
    },
    [
      () => g() ? lr(g().day, "short") : e(ve) === null ? "Photos" : se(e(ve), "photo"),
      () => [
        g() ? e(ve) !== null && se(e(ve), "photo") : e(Me),
        e(xe) > 0 && se(e(xe), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(t, Ke), Lt();
}
Ft(["click"]);
function tm(t) {
  const n = [];
  for (let a = 0; a + 4 <= t.length; ) {
    const r = t[a] * 16777216 + t[a + 1] * 65536 + t[a + 2] * 256 + t[a + 3];
    a += 4, n.push(r && a + r <= t.length ? [a, a + r] : null), a += r;
  }
  return n;
}
const Si = "index.json", nm = /^pictures-(\d+|full)$/, Mi = () => navigator.storage.getDirectory();
async function am() {
  const t = [];
  for await (
    const n of
    /** @type {any} */
    (await Mi()).keys()
  ) {
    const a = nm.exec(n)?.[1];
    a && t.push(Sh(a));
  }
  return t;
}
async function rm(t, { create: n = !1 } = {}) {
  const a = await (await Mi()).getDirectoryHandle(`pictures-${oi(t)}`, { create: n });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Si)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const sm = async (t) => (await Mi()).removeEntry(`pictures-${oi(t)}`, { recursive: !0 });
async function gd(t, n, a) {
  const r = await (await t.getFileHandle(n, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const om = gd, cc = (t, n) => gd(t, Si, JSON.stringify(n));
async function lm(t) {
  const n = /* @__PURE__ */ new Set();
  for await (const a of t.keys()) a !== Si && n.add(a);
  return n;
}
async function im(t, n) {
  for (const a of n) await t.removeEntry(a);
}
const pd = "photos.keep", gl = "photos.keep.views", cm = 4, um = 3e4, dm = 5 * 6e4, fm = 3e3, hm = 3e7, qs = () => Math.max(0, Number(localStorage.getItem(pd)) || 0), vm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Ys extends Error {
}
function gm({ onState: t, onSaid: n, views: a }) {
  const r = { level: qs(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (x) => {
    Object.assign(r, x), t({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), v = () => navigator.serviceWorker.controller, h = () => v()?.postMessage({ kept: !0 });
  function g() {
    return new Promise((x) => {
      const { port1: P, port2: D } = new MessageChannel();
      P.onmessage = ({ data: K }) => x(K), v().postMessage({ ask: "check" }, [D]);
    });
  }
  async function S() {
    if (!v()) return;
    l = Date.now();
    const x = await g();
    if (n(x), !x.signedOut) {
      if (!x.offline) return b(x.mark);
      l = 0, qs() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function m(x) {
    const P = await fetch("/api/pictures", { signal: x });
    if (!P.ok) throw new Error(`/api/pictures ${P.status}`);
    const D = Ah(await P.json());
    return u({ offers: Rh(D) }), D;
  }
  function b(x = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: P } = s;
    c = !1;
    const D = () => navigator.locks.request("keep", { signal: P }, () => k(P, x));
    return o = o.then(D).catch((K) => {
      if (P.aborted) return;
      const U = K?.name === "QuotaExceededError";
      u({ state: U ? "full" : K instanceof Ys ? "wifi" : "offline" }), !U && !(K instanceof Ys) && (i = setTimeout(() => b(x), um));
    }), o;
  }
  async function k(x, P) {
    if (x.aborted) return;
    const D = qs();
    u({ level: D });
    for (const X of await am()) X > D && await sm(X);
    if (h(), !D) return u({ state: "", done: 0, total: 0 });
    const K = await m(x), U = [];
    let ce = 0, $ = 0;
    for (const { edge: X, bytes: Se, photos: Pe } of K) {
      if (X > D || !Pe.length) continue;
      const { folder: ue, packs: ve } = await rm(X, { create: !0 }), xe = await lm(ue), { good: qe, missing: me } = Th(Pe, ve.filter(({ name: _e }) => xe.has(_e)));
      qe.length < ve.length && await cc(ue, qe);
      for (const { name: _e } of qe) xe.delete(_e);
      await im(ue, xe);
      const Ee = { folder: ue, packs: qe }, se = Se / Pe.length;
      $ += Se, ce += se * (Pe.length - me.length);
      for (const _e of Eh(me, Mh(X))) U.push({ size: Ee, edge: X, list: _e, each: se });
    }
    if (h(), x.aborted) return;
    const re = $ - ce, ie = new Set(U.map(({ size: X }) => X));
    let be = performance.now();
    if (u({ done: ce, total: $, state: U.length ? "working" : "kept" }), d()) {
      if (U.length) throw new Ys();
      c = A(P);
      return;
    }
    const { quota: Y = 1 / 0, usage: ee = 0 } = await navigator.storage?.estimate?.() ?? {};
    if (re > Y - ee) return u({ state: "full" });
    const ae = re > hm ? await N() : null;
    try {
      await O(x, P);
      const X = new AbortController(), Se = AbortSignal.any([x, X.signal]), Pe = async () => {
        for (let xe; !Se.aborted && (xe = U.shift()); ) {
          if (d()) throw new Ys();
          if (qs() !== D) return void b();
          await C(xe, Se), ce += xe.each * xe.list.length, Se.aborted || u({ done: ce }), !(performance.now() - be < fm) && (be = performance.now(), await M(xe.size));
        }
      };
      let ue = null;
      const ve = (xe) => {
        ue ??= xe, X.abort();
      };
      await Promise.all(Array.from({ length: cm }, () => Pe().catch(ve)));
      for (const xe of ie) await M(xe).catch(() => {
      });
      if (ue) throw ue;
    } finally {
      ae?.release().catch(() => {
      });
    }
    x.aborted || u({ state: "kept", done: $ });
  }
  async function M({ folder: x, packs: P }) {
    await cc(x, P), h();
  }
  let R = 0;
  async function C({ edge: x, size: P, list: D }, K) {
    const U = await fetch(`/many/${oi(x)}/${D.join(",")}`, { signal: K });
    if (!U.ok) throw new Error(`/many ${U.status}`);
    const ce = new Uint8Array(await U.arrayBuffer()), $ = tm(ce);
    if ($.length !== D.length) throw new Error("/many was cut short");
    const re = $.flatMap((be, Y) => be ? [{ s: D[Y], bytes: ce.subarray(...be) }] : []);
    if (!re.length || K.aborted) return;
    const ie = `${Date.now().toString(36)}-${R++}`;
    await om(P.folder, ie, new Blob(re.map(({ bytes: be }) => be))), P.packs.push({ name: ie, ids: re.map(({ s: be }) => be), sizes: re.map(({ bytes: be }) => be.length) });
  }
  const j = (x) => `${x} ${JSON.stringify(a().map((P) => P(null)))}`, A = (x) => !!x && localStorage.getItem(gl) !== j(x);
  async function O(x, P) {
    if (!A(P)) return;
    const D = j(P);
    for (const K of a())
      for (let U = null; ; ) {
        if (d()) throw new Ys();
        const ce = await fetch(K(U), { signal: x, priority: "low", headers: { [xh]: "1" } });
        if (!ce.ok) throw new Error(`the lists ${ce.status}`);
        if (U = (await ce.json()).next, !U) break;
      }
    localStorage.setItem(gl, D);
  }
  async function N() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > dm) && S();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(x) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: P }) => P.news ? S() : n(P)), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), x && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, v() || await new Promise((P) => navigator.serviceWorker.addEventListener("controllerchange", P, { once: !0 })), await S();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : m().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(x) {
      return localStorage.setItem(pd, String(x)), localStorage.removeItem(gl), x && navigator.storage?.persist?.(), u({ level: x, state: x ? "working" : "" }), v() && x ? S() : b();
    },
    /** After a sign-out that did not go through. */
    resume: S,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), qs() > 0 && !!v();
    }
  };
}
const pm = [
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
], uc = "That photo is no longer in the library.", dc = "The file for that photo is not where it should be.", mm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": uc,
  "/api/reveal 404": uc,
  "/api/reveal 403": dc,
  "/api/reveal 409": dc
};
function _m(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = pm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: mm[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function bm(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function wm(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = bm } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = ym(t), h = t.clientWidth / a.width / v, g = t.clientHeight / a.height / v, S = n.left + n.width * u, m = n.top + n.height * d, b = a.left + a.width * u, k = a.top + a.height * d, M = (S - b) * h, R = (m - k) * g, C = n.width / a.width, j = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + R * R)) : o,
    easing: l,
    css: (A, O) => {
      var N = O * M, I = O * R, x = A + O * C, P = A + O * j;
      return `transform: ${c} translate(${N}px, ${I}px) scale(${x}, ${P});`;
    }
  };
}
function ym(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var n = t, a = 1; n !== null; )
    a *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return a;
}
const xm = 0.92;
async function km(t, n, a) {
  const r = await fetch(t, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, n(s ? Math.min(1, l / s) * xm : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Sm = (t, n, a) => Math.max(t, n) > a ? { state: "full", pixels: t * n } : { state: "failed" }, Mm = (t) => {
  const n = t / 1e6;
  return `${n < 9.95 ? Number(n.toFixed(1)) : Math.round(n)} MP`;
}, Em = (t, n) => !t?.saveData && (t?.type ? ["wifi", "ethernet"].includes(t.type) : n);
var Tm = /* @__PURE__ */ Fn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Am = /* @__PURE__ */ Fn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), Rm = /* @__PURE__ */ Fn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Pm = /* @__PURE__ */ E('<span class="n svelte-90l7ri"> </span>'), zm = /* @__PURE__ */ E('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Om = /* @__PURE__ */ E('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Cm(t, n) {
  Ct(n, !0);
  let a = ne(n, "state", 3, null), r = ne(
    n,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = ne(n, "pixels", 3, 0), o = ne(n, "shown", 3, !1), l = ne(n, "corner", 19, () => ({ x: 0, y: 0 })), i = ne(n, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var v = Om();
  let h;
  var g = f(v);
  let S;
  var m = f(g);
  {
    var b = (k) => {
      var M = zm(), R = Ze(M);
      let C;
      var j = p(f(R));
      {
        var A = (ce) => {
          var $ = Tm();
          fe($, "stroke-dasharray", c);
          let re;
          F(() => re = Ht($, "", re, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(ce, $);
        };
        G(j, (ce) => {
          a() !== "failed" && ce(A);
        });
      }
      var O = p(j);
      {
        var N = (ce) => {
          var $ = Am();
          y(ce, $);
        };
        G(O, (ce) => {
          e(u) && ce(N);
        });
      }
      var I = p(O);
      {
        var x = (ce) => {
          var $ = Rm();
          y(ce, $);
        };
        G(I, (ce) => {
          a() === "failed" && ce(x);
        });
      }
      var P = p(R, 2), D = f(P), K = p(P, 2);
      {
        var U = (ce) => {
          var $ = Pm(), re = f($);
          F((ie) => B(re, ie), [() => Mm(s())]), y(ce, $);
        };
        G(K, (ce) => {
          a() === "full" && ce(U);
        });
      }
      F(() => {
        C = Ve(R, 0, "svelte-90l7ri", null, C, { spins: a() === "loading" && r() === null }), B(D, e(d));
      }), y(k, M);
    };
    G(m, (k) => {
      o() && k(b);
    });
  }
  wn(g, (k) => yn?.(k)), F(() => {
    h = Ht(v, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), S = Ve(g, 1, "glass detail svelte-90l7ri", null, S, { shown: o(), here: e(u) });
  }), y(t, v), Lt();
}
function Lm(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function Nm(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function Im(t) {
  return { action: "remove", photos: [t.s] };
}
function Dm(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function Fm(t) {
  return t?.endsWith("-alone") ?? !1;
}
const jm = 25;
function fc(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = tl(o) * a;
    s + kn + l > n && (r.push([]), s = -kn), r.at(-1).push(l), s += kn + l;
  }
  return r;
}
function hc(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(tl)));
  const o = (d) => {
    const v = fc(t, n, d).length;
    return v * d + kn * (v - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < jm && r < s; d++) {
    const v = (r + s) / 2;
    o(v) ? r = v : s = v;
  }
  const l = fc(t, n, r), i = (d) => d.reduce((v, h) => v + h, 0) + kn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - kn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((g) => {
      const S = {
        x: Math.round(h),
        y: Math.round(u + v * (r + kn)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return h += g + kn, S;
    });
  });
}
function vc(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function Bm(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Br = { scale: 1, x: 0, y: 0 }, Hm = 8, qm = 2, Ym = 2e-3, Um = 0.01, Wm = 33, Km = (t, n, a) => Math.max(Hm, qm * n / (Math.max(t.w, t.h, 1) * a)), Gm = 2.5, Xm = ({ deltaY: t, deltaMode: n, ctrlKey: a }) => Math.exp(-t * (n === 1 ? Wm : 1) * (a && Math.abs(t) < 50 ? Um : Ym));
function gc(t, n, a, r) {
  const s = Math.max(0, (n - a) / 2);
  return Math.min(Math.max(t, Math.min(0, -s - r)), Math.max(0, s - r));
}
function Js(t, n, a, r, s) {
  return t.scale <= 1 ? Br : {
    scale: t.scale,
    x: gc(t.x + n, r.w * t.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: gc(t.y + a, r.h * t.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Vm(t, n, a, r, s, o) {
  const l = Math.min(Math.max(t.scale * n, 1), o), i = l / t.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return Js({ ...t, scale: l }, (c - t.x) * (1 - i), (u - t.y) * (1 - i), r, s);
}
const Jm = 8, Zm = 300, Qm = 40, $m = 60;
function e0({ onpinch: t, onpan: n, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [m, b] = [...s.values()];
    return b ? { x: (m.x + b.x) / 2, y: (m.y + b.y) / 2, gap: Math.max(1, Math.hypot(m.x - b.x, m.y - b.y)) } : m && { ...m, gap: 0 };
  }
  function v({ pointerId: m, clientX: b, clientY: k, timeStamp: M }) {
    s.set(m, { x: b, y: k }), i = s.size > 1, l = { x: b, y: k }, c = { x: 0, y: 0, at: M }, o = d();
  }
  function h({ pointerId: m, clientX: b, clientY: k, timeStamp: M }) {
    if (!s.has(m)) return;
    if (s.set(m, { x: b, y: k }), !i) {
      if (Math.hypot(b - l.x, k - l.y) < Jm) return;
      i = !0, o = d(), c.at = M;
      return;
    }
    const R = d(), [C, j] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) t(R.gap / o.gap, o, C, j);
    else {
      const A = Math.max(1, M - c.at);
      c = { x: c.x * 0.3 + C / A * 0.7, y: c.y * 0.3 + j / A * 0.7, at: M }, n(C, j);
    }
    o = R;
  }
  function g({ pointerId: m, clientX: b, clientY: k, timeStamp: M }) {
    if (!s.delete(m)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - c.at < $m && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && M - u.at < Zm && Math.hypot(b - u.x, k - u.y) < Qm;
    u = R ? null : { x: b, y: k, at: M }, r({ x: b, y: k }, R);
  }
  function S({ pointerId: m }) {
    s.delete(m), i = !0, o = d();
  }
  return { down: v, move: h, up: g, cancel: S, moved: () => i };
}
const pl = (t) => {
  var n = t0();
  y(t, n);
};
var t0 = /* @__PURE__ */ Fn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), n0 = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), a0 = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), r0 = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), s0 = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), o0 = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), l0 = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), i0 = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), c0 = /* @__PURE__ */ E("<div><!> <!></div>"), u0 = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), d0 = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), f0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), h0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), v0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), g0 = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), p0 = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function m0(t, n) {
  Ct(n, !0);
  const a = (Z, ze = Yt, Be = Yt, Mt = Yt) => {
    var Pt = a0(), Kt = Ze(Pt), tn = p(Kt, 2);
    let Ln;
    var wr = p(tn, 2);
    {
      var Ja = (ya) => {
        var an = n0();
        F(() => fe(an, "src", e(Ge))), Rt("load", an, (fn) => {
          const w = (
            /** @type {HTMLImageElement} */
            fn.currentTarget
          );
          w.classList.add("loaded"), _(me, Math.max(w.naturalWidth, w.naturalHeight), !0), _(_e, Sm(w.naturalWidth, w.naturalHeight, qu));
        }), Rt("error", an, gt), y(ya, an);
      };
      G(wr, (ya) => {
        ze().id === e(se) && e(Ge) && e(st) === e(se) && ya(Ja);
      });
    }
    F(
      (ya, an, fn) => {
        fe(Kt, "src", ya), fe(Kt, "decoding", _n && !Mt() ? "async" : "sync"), fe(tn, "src", an), fe(tn, "decoding", e(Y) >= 0 ? "sync" : "async"), Ln = Ve(tn, 1, "svelte-5g1i2z", null, Ln, fn);
      },
      [
        () => vs(ze().s),
        () => No(ze().s, Math.max(Be().w, Be().h) * devicePixelRatio),
        () => ({ loaded: e(ce).has(ze().id) })
      ]
    ), Rt("load", tn, () => _(ce, new Set(e(ce)).add(ze().id), !0)), y(Z, Pt);
  };
  let r = ne(n, "frames", 19, () => []), s = ne(n, "cover", 3, null), o = ne(n, "origin", 3, null), l = ne(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = ne(n, "caption", 3, async () => null), c = ne(n, "onsameday", 3, null), u = ne(n, "name", 3, null), d = ne(n, "onfix", 3, () => {
  }), v = ne(n, "fixing", 3, !1), h = ne(n, "still", 3, !1), g = ne(n, "back", 3, !1), S = ne(n, "forward", 3, !1), m = ne(n, "onstep", 3, () => {
  }), b = ne(n, "onreveal", 3, null), k = ne(n, "ontakeout", 3, null), M = ne(n, "seeingOut", 3, !1), R = ne(n, "onclose", 3, () => {
  }), C = /* @__PURE__ */ V(Bt(document.documentElement.clientWidth)), j = /* @__PURE__ */ V(Bt(document.documentElement.clientHeight));
  const A = 84, O = 44, N = /* @__PURE__ */ q(() => e(C) < 640), I = /* @__PURE__ */ q(() => e(N) ? 64 : 28), x = /* @__PURE__ */ q(() => e(N) ? 12 : 72), P = /* @__PURE__ */ q(() => r().length > 1), D = /* @__PURE__ */ q(() => e(P) ? `${r().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ q(() => r().findIndex((Z) => Z.id === s()));
  let U = /* @__PURE__ */ V(null), ce = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Set()));
  const $ = /* @__PURE__ */ q(() => Math.max(0, e(C) - e(x) * 2)), re = /* @__PURE__ */ q(() => Math.max(0, e(j) - e(I) - A)), ie = /* @__PURE__ */ q(() => hc(r(), e($), e(re)));
  let be = /* @__PURE__ */ V(null);
  const Y = /* @__PURE__ */ q(() => Bm(r(), e(be))), ee = /* @__PURE__ */ q(() => e(ie).map((Z, ze) => ze === e(Y) ? hc([r()[ze]], e($), e(re))[0] : Z)), ae = /* @__PURE__ */ q(() => e(Y) >= 0 ? `${e(Y) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ q(() => r()[e(Y) >= 0 ? e(Y) : Math.max(0, e(K))]), Se = 200, Pe = 500, ue = /* @__PURE__ */ q(() => e(P) ? e(Y) : 0);
  let ve = /* @__PURE__ */ V(Br), xe = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), qe = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), me = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Ee = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), se = /* @__PURE__ */ V(null), _e = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ge = /* @__PURE__ */ V(null), st = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Te = /* @__PURE__ */ q(() => ({ w: e(C), h: e(j) })), Me = (Z) => ({
    ...e(ee)[Z],
    x: e(ee)[Z].x + e(x),
    y: e(ee)[Z].y + e(I)
  });
  function Qe(Z) {
    e(ue) < 0 || e(Ut) || (Z.preventDefault(), !e(Ee) && (dt(), nn(), We(Xm(Z), { x: Z.clientX, y: Z.clientY })));
  }
  function We(Z, ze) {
    const Be = Me(e(ue)), Mt = Km(Be, e(W) === e(se) ? e(me) : 0, devicePixelRatio);
    _(ve, Vm(e(ve), Z, ze, Be, e(Te), Mt)), e(W) === e(se) && e(_e).state === "failed" && performance.now() - et > $e && ei(Ue);
  }
  const tt = 300, it = 300;
  let kt = 1, Ne = null, Ke = !1, he = 0, pe = 0, Ae = 0, Re = !1, ct = !1, ut = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const Et = e0({
    onpinch(Z, ze, Be, Mt) {
      if (e(Ut) || e(xe) > 1.01) return;
      if (e(ue) >= 0) {
        const tn = Me(e(ue)), Ln = Ne && {
          x: tn.x + tn.w / 2 + e(ve).x + Ne.x * tn.w * e(ve).scale,
          y: tn.y + tn.h / 2 + e(ve).y + Ne.y * tn.h * e(ve).scale
        };
        We(Z, Ln ?? ze), _(ve, Js(e(ve), Be, Mt, tn, e(Te)));
        return;
      }
      if (kt *= Z, kt < 1.06) return;
      const Pt = we(ze), Kt = Me(Pt);
      Ne = {
        x: (ze.x - Kt.x) / Kt.w - 0.5,
        y: (ze.y - Kt.y) / Kt.h - 0.5
      }, pt(Pt, !1);
    },
    onpan(Z, ze) {
      e(ue) >= 0 && e(xe) <= 1.01 && _(ve, Js(e(ve), Z, ze, Me(e(ue)), e(Te)));
    },
    onthrow(Z, ze) {
      if (e(ue) < 0 || e(ve).scale <= 1 || at()) return;
      let Be = performance.now();
      const Mt = (Pt) => {
        const Kt = Math.min(Math.max(Pt - Be, 0), 32);
        if (Be = Pt, Ae = 0, e(ue) < 0 || e(Ut)) return;
        const tn = e(ve);
        if (_(ve, Js(e(ve), Z * Kt, ze * Kt, Me(e(ue)), e(Te))), Kt && e(
          ve
          // at its edge
        ).x === tn.x && e(ve).y === tn.y) return;
        const Ln = Math.exp(-Kt / it);
        [Z, ze] = [Z * Ln, ze * Ln], Math.hypot(Z, ze) > 0.03 && (Ae = requestAnimationFrame(Mt));
      };
      Ae = requestAnimationFrame(Mt);
    },
    ontap(Z, ze) {
      if (Ke) return Kn();
      !ze || e(ue) < 0 || e(Ut) || e(xe) > 1.01 || (he = performance.now() + tt, dt(), _(ut, !at()), e(ve).scale > 1 ? _(ve, Br) : We(Gm, Z));
    }
  });
  function te() {
    cancelAnimationFrame(Ae), Ae = 0, clearTimeout(pe);
  }
  function oe(Z) {
    Z.target.closest(".lane, .actions, .tools") || (Re = Ae !== 0, te(), _(ut, !1), kt = 1, Ne = null, Ke = !Z.target.closest(".frame"), Et.down(Z));
  }
  function Le(Z) {
    if (Z.pointerType !== "touch") return je();
    Et.up(Z), (Et.moved() || Re) && (he = performance.now() + tt);
  }
  function Ie(Z, ze) {
    performance.now() < he || (Z !== e(Y) ? pt(Z, ze.detail === 0) : ct && ze.detail !== 0 ? (clearTimeout(pe), pe = setTimeout(() => e(Y) >= 0 && !e(Ut) && jt(), tt)) : jt());
  }
  function ot(Z) {
    e(ve).scale <= 1 || _(Ee, { x: Z.clientX, y: Z.clientY, gone: !1 }, !0);
  }
  function ft(Z) {
    if (!e(Ee)) return;
    const [ze, Be] = [Z.clientX - e(Ee).x, Z.clientY - e(Ee).y];
    !e(Ee).gone && Math.hypot(ze, Be) < 4 || (_(ve, Js(e(ve), ze, Be, Me(e(ue)), e(Te))), _(Ee, { x: Z.clientX, y: Z.clientY, gone: !0 }, !0));
  }
  function je() {
    if (e(Ee)?.gone) {
      const Z = (ze) => ze.stopPropagation();
      window.addEventListener("click", Z, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Z, { capture: !0 }));
    }
    _(Ee, null);
  }
  const W = /* @__PURE__ */ q(() => r()[e(ue)]?.id);
  At(() => {
    e(W), _(ve, Br), _(Ee, null), _(ut, !1), te(), hn(() => e(_e).state) === "loading" && _(se, null);
  });
  function we({ x: Z, y: ze }) {
    const Be = (Mt) => {
      const Pt = Me(Mt);
      return Math.hypot(Pt.x + Pt.w / 2 - Z, Pt.y + Pt.h / 2 - ze);
    };
    return r().reduce((Mt, Pt, Kt) => Be(Kt) < Be(Mt) ? Kt : Mt, 0);
  }
  const De = () => !_n || Em(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Ye = /* @__PURE__ */ q(() => {
    const Z = e(ve).scale * e(xe);
    if (e(Ut) || Z <= 1.01 && (e(ue) < 0 || !De())) return null;
    const { x: ze, y: Be } = e(qe), Mt = window.visualViewport, Pt = e(ue) < 0 ? we({ x: ze + Mt.width / 2, y: Be + Mt.height / 2 }) : e(ue);
    return e(ee)[Pt] && zh(Math.max(e(ee)[Pt].w, e(ee)[Pt].h) * devicePixelRatio * Z) ? r()[Pt].id : null;
  });
  At(() => {
    const Z = e(Ye) ?? (e(ue) >= 0 && !e(Ut) && De() ? e(W) : null);
    if (!Z) return;
    const ze = setTimeout(() => _(se, Z, !0), e(Ye) ? Se : Pe);
    return () => clearTimeout(ze);
  }), At(() => {
    e(Ye) && _(st, e(Ye), !0);
  });
  const $e = 1e3;
  let Ue = /* @__PURE__ */ V(0), et = 0;
  function gt() {
    et = performance.now(), _(_e, { state: "failed" });
  }
  At(() => {
    e(Ue);
    const Z = e(se), ze = hn(() => r().find((Pt) => Pt.id === Z)?.s);
    if (_(me, 0), _(_e, { state: null }), !ze) return;
    const Be = new AbortController();
    let Mt = null;
    return _(_e, { state: "loading", share: null }), km(Oh(ze), (Pt) => !Be.signal.aborted && _(_e, { state: "loading", share: Pt }), Be.signal).then((Pt) => {
      Be.signal.aborted || (Pt ? _(Ge, Mt = URL.createObjectURL(Pt), !0) : _(_e, { state: "most" }));
    }).catch(() => Be.signal.aborted || gt()), () => {
      Be.abort(), _(Ge, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), vn(() => {
    const Z = window.visualViewport, ze = () => {
      e(xe) !== Z.scale && nn(), _(xe, Z.scale, !0), _(qe, { x: Z.offsetLeft, y: Z.offsetTop });
    };
    ze();
    for (const Be of ["resize", "scroll"]) Z.addEventListener(Be, ze);
    return () => {
      for (const Be of ["resize", "scroll"]) Z.removeEventListener(Be, ze);
    };
  });
  function Oe(Z, ze, Be) {
    const Mt = Z.id === s() || Be === e(Y) ? o() : l().get(Z.id);
    return Mt ? vc(
      {
        x: Mt.left - e(x),
        y: Mt.top - e(bt) - e(I),
        w: Mt.width,
        h: Mt.height
      },
      ze
    ) : null;
  }
  let nt = window.scrollY, bt = /* @__PURE__ */ V(0);
  At(() => {
    o(), nt = window.scrollY;
  });
  let le = /* @__PURE__ */ V(null);
  const ke = /* @__PURE__ */ q(() => e(X)?.id);
  At(() => {
    const Z = e(ke);
    let ze = !0;
    const Be = setTimeout(
      async () => {
        const Mt = await i()(Z);
        ze && _(le, Mt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(Be);
    };
  });
  const Xe = 220, Je = 110, at = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ht = /* @__PURE__ */ V(null), St = null, Tt = 0;
  const _t = (Z) => e(U)?.querySelectorAll(".frame")[Z];
  function dt() {
    St?.cancel(), St = null, _(ht, null);
  }
  async function wt(Z, ze) {
    const Be = e(U).querySelector(".frames").getBoundingClientRect(), Mt = _t(Z).getBoundingClientRect();
    if (dt(), _(be, ze, !0), at() || (_(ht, r()[Z].id, !0), await Pr(), !e(
      U
      // closed meanwhile
    ))) return;
    const Pt = {
      x: Mt.left - Be.left,
      y: Mt.top - Be.top,
      w: Mt.width,
      h: Mt.height
    }, Kt = _t(Z)?.animate({ transform: [vc(Pt, e(ee)[Z]) ?? "none", "none"] }, {
      duration: Xe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return dt();
    St = Kt, Kt.onfinish = () => St === Kt && dt();
  }
  let vt = !1;
  function pt(Z, ze) {
    e(Ut) || (vt = ze, wt(Z, { id: r()[Z].id, at: Z }), e(U).focus({ preventScroll: !0 }));
  }
  async function jt() {
    const Z = e(Y);
    _(ve, Br), await wt(Z, null), vt && e(U) && _t(Z)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Wt(Z) {
    const ze = e(Y) + Z;
    ze < 0 || ze >= r().length || (dt(), _(be, { id: r()[ze].id, at: ze }, !0));
  }
  At(() => {
    e(Y), r().length < 2 && _(be, null), Pr().then(() => {
      document.activeElement === document.body && e(U)?.focus({ preventScroll: !0 });
    });
  });
  const Qt = 1600;
  let ln = /* @__PURE__ */ V(!1), Dt = 0;
  function nn() {
    _(ln, !1), clearTimeout(Dt), Dt = setTimeout(() => _(ln, !0), Qt);
  }
  const Bn = 220;
  let Ut = /* @__PURE__ */ V(!1), dn = 0;
  const Wn = 2400, Pa = /* @__PURE__ */ q(() => e(_e).state !== null && e(_e).state !== "loading");
  let ga = /* @__PURE__ */ V(!1);
  At(() => {
    if (!e(Pa)) return;
    _(ga, !0);
    const Z = setTimeout(() => _(ga, !1), Wn);
    return () => {
      clearTimeout(Z), _(ga, !1);
    };
  });
  const hr = /* @__PURE__ */ q(() => e(_e).state !== null && e(ve).scale * e(xe) > 1.01 && !e(Ut) && (e(ue) < 0 || e(W) === e(se)) && (!e(Pa) || e(ga) || !e(ln)));
  function Kn() {
    e(Ut) || (dt(), _(ve, Br), _(bt, window.scrollY - nt), _(Ut, !0), dn = setTimeout(R(), Bn));
  }
  function vr(Z, ze = !1) {
    if (e(Ut)) return;
    if (e(Y) < 0) {
      m()(Z, ze);
      return;
    }
    const Be = performance.now();
    ze && Be - Tt < Je || (Tt = Be, Wt(Z));
  }
  function $n(Z) {
    const ze = [...e(U).querySelectorAll("button:not(:disabled)")].filter((Pt) => Pt.checkVisibility({ visibilityProperty: !0 })), Be = ze.indexOf(document.activeElement), Mt = Be >= 0 || document.activeElement === e(U);
    (Z.shiftKey ? Be > 0 : Mt && Be < ze.length - 1) || (Z.preventDefault(), ze.at(Z.shiftKey ? -1 : 0)?.focus());
  }
  function Or(Z) {
    if (!(Z.altKey || Z.ctrlKey || Z.metaKey)) {
      if (Z.key === "Tab") {
        $n(Z);
        return;
      }
      if (Z.key === "Escape") {
        e(ve).scale > 1 ? _(ve, Br) : e(Y) >= 0 && !e(Ut) ? jt() : Kn();
        return;
      }
      if ((Z.key === "Enter" || Z.key === " ") && Z.target === e(U)) {
        if (Z.preventDefault(), Z.repeat || !e(P)) return;
        e(Y) >= 0 ? jt() : pt(Math.max(0, e(K)), !1);
        return;
      }
      Z.key !== "ArrowLeft" && Z.key !== "ArrowRight" || (Z.preventDefault(), vr(Z.key === "ArrowLeft" ? -1 : 1, Z.repeat));
    }
  }
  function gr(Z) {
    if (!(Z.button !== 0 || !e(U).contains(Z.target))) {
      if (ct = Z.pointerType === "touch", ct) return oe(Z);
      Z.target.closest(".frame.near") && ot(Z), Z.target.closest(".frame, .lane, .actions") || Kn();
    }
  }
  vn(() => ro(Kn)), At(() => e(Y) >= 0 ? ro(() => !e(Ut) && jt()) : void 0), vn(() => (e(U)?.focus(), nn(), () => {
    St?.cancel(), te(), clearTimeout(Dt), clearTimeout(dn);
  }));
  var An = p0();
  Rt("keydown", on, Or), Rt("pointerdown", on, gr), Rt("pointermove", on, (Z) => (nn(), Z.pointerType === "touch" ? Et.move(Z) : ft(Z))), Rt("pointerup", on, Le), Rt("pointercancel", on, (Z) => (Et.cancel(Z), je()));
  let He, pa;
  var pr = f(An);
  let Cr, mr;
  xt(pr, 31, r, (Z) => Z.id, (Z, ze, Be) => {
    var Mt = c0();
    let Pt, Kt;
    var tn = f(Mt);
    {
      var Ln = (an) => {
        var fn = r0(), w = f(fn);
        a(w, () => e(ze), () => e(ee)[e(Be)], () => e(Be) === e(K)), F(() => fe(fn, "aria-label", e(Be) === e(Y) ? "Back to the whole stack" : `Enlarge photo ${e(Be) + 1} of ${r().length}${e(Be) === e(K) ? ", the cover" : ""}`)), J("click", fn, (T) => Ie(e(Be), T)), y(an, fn);
      }, wr = (an) => {
        var fn = s0(), w = f(fn);
        a(w, () => e(ze), () => e(ee)[e(Be)], () => !0), y(an, fn);
      };
      G(tn, (an) => {
        e(P) ? an(Ln) : an(wr, -1);
      });
    }
    var Ja = p(tn, 2);
    {
      var ya = (an) => {
        var fn = i0();
        let w;
        var T = f(fn);
        {
          var L = (ge) => {
            var ye = o0(), Fe = f(ye);
            pl(Fe), y(ge, ye);
          }, H = (ge) => {
            var ye = l0(), Fe = f(ye);
            pl(Fe), J("click", ye, () => d()("cover", e(ze))), y(ge, ye);
          };
          G(T, (ge) => {
            e(Be) === e(K) ? ge(L) : ge(H, -1);
          });
        }
        var Q = p(T, 2);
        F(() => w = Ve(fn, 1, "tools svelte-5g1i2z", null, w, {
          small: e(ee)[e(Be)].w < 264,
          tiny: e(ee)[e(Be)].w < 130
        })), J("click", Q, () => d()("remove", e(ze))), y(an, fn);
      };
      G(Ja, (an) => {
        e(P) && u() && an(ya);
      });
    }
    F(
      (an, fn) => {
        Pt = Ve(Mt, 1, "frame svelte-5g1i2z", null, Pt, an), Kt = Ht(Mt, "", Kt, fn);
      },
      [
        () => ({
          cover: e(Be) === e(K),
          large: e(Be) === e(Y),
          top: e(ze).id === e(ht),
          near: e(Be) === e(ue) && e(ve).scale > 1,
          eased: e(Be) === e(ue) && e(ut),
          held: e(Be) === e(ue) && e(Ee) !== null,
          flies: e(Be) === e(K) || l().has(e(ze).id) || e(Ut) && e(Be) === e(Y)
        }),
        () => ({
          left: `${e(ee)[e(Be)].x ?? ""}px`,
          top: `${e(ee)[e(Be)].y ?? ""}px`,
          width: `${e(ee)[e(Be)].w ?? ""}px`,
          height: `${e(ee)[e(Be)].h ?? ""}px`,
          "--flight": Oe(e(ze), e(ee)[e(Be)], e(Be)),
          scale: e(Be) === e(ue) && e(ve).scale > 1 ? e(ve).scale : null,
          translate: e(Be) === e(ue) && e(ve).scale > 1 ? `${e(ve).x}px ${e(ve).y}px` : null
        })
      ]
    ), lh(Mt, () => wm, () => ({ duration: e(Y) >= 0 || at() ? 0 : 220 })), y(Z, Mt);
  });
  var sa = p(pr, 2);
  let Ga;
  var Lr = f(sa);
  {
    var _r = (Z) => {
      var ze = u0(), Be = f(ze);
      F(() => B(Be, e(ae))), y(Z, ze);
    };
    G(Lr, (Z) => {
      e(P) && Z(_r);
    });
  }
  var es = p(Lr, 2), Nr = f(es), ma = p(es, 2);
  {
    var ts = (Z) => {
      var ze = d0(), Be = Ze(ze);
      let Mt;
      var Pt = f(Be);
      pl(Pt);
      var Kt = p(Pt, 1, !0), tn = p(Be, 2), Ln = f(tn);
      F(() => {
        Mt = Ve(Be, 1, "crown svelte-5g1i2z", null, Mt, { on: e(Y) === e(K) }), fe(Be, "aria-disabled", e(Y) === e(K)), B(Kt, e(Y) === e(K) ? "Cover" : "Make cover"), B(Ln, e(N) ? "Take out" : "Take out of stack");
      }), J("click", Be, () => e(Y) !== e(K) && d()("cover", e(X))), J("click", tn, () => d()("remove", e(X))), y(Z, ze);
    }, ns = (Z) => {
      var ze = f0(), Be = p(f(ze)), Mt = f(Be);
      F(
        (Pt) => {
          ze.disabled = !e(le)?.day, B(Mt, Pt);
        },
        [() => e(le)?.day ? yt(e(le).count) : ""]
      ), J("click", ze, () => c()(s())), y(Z, ze);
    };
    G(ma, (Z) => {
      e(Y) >= 0 && u() ? Z(ts) : c() && Z(ns, 1);
    });
  }
  var as = p(ma, 2);
  {
    var Ir = (Z) => {
      var ze = h0();
      F(() => fe(ze, "title", e(P) && e(Y) < 0 ? "Show the cover in its folder" : null)), J("click", ze, () => b()(e(X))), y(Z, ze);
    };
    G(as, (Z) => {
      b() && !(e(N) && e(Y) >= 0) && Z(Ir);
    });
  }
  var rs = p(as, 2);
  {
    var za = (Z) => {
      var ze = v0(), Be = f(ze);
      F(() => B(Be, M() ? "Put back" : "Take out")), J("click", ze, () => k()(e(X))), y(Z, ze);
    };
    G(rs, (Z) => {
      k() && (!e(P) || e(Y) >= 0) && Z(za);
    });
  }
  var Oa = p(rs, 2);
  {
    var _a = (Z) => {
      var ze = g0(), Be = f(ze);
      F(() => B(Be, e(P) ? "Reset stack" : "Put back in stack")), J("click", ze, () => d()("reset")), y(Z, ze);
    }, Cs = /* @__PURE__ */ q(() => e(Y) < 0 && u() && (e(P) || Fm(u())));
    G(Oa, (Z) => {
      e(Cs) && Z(_a);
    });
  }
  wn(sa, (Z) => yn?.(Z));
  var Dr = p(sa, 2);
  Cm(Dr, bh(() => e(_e), {
    get shown() {
      return e(hr);
    },
    get corner() {
      return e(qe);
    },
    get pinch() {
      return e(xe);
    }
  }));
  var Xa = p(Dr, 2);
  let Zt, ba;
  var Sn = f(Xa);
  wn(Sn, (Z) => yn?.(Z));
  var wa = p(Xa, 2);
  let Ca, br;
  var Gn = f(wa);
  wn(Gn, (Z) => yn?.(Z));
  var La = p(wa, 2);
  let Va;
  var Xn = f(La);
  wn(Xn, (Z) => yn?.(Z)), Dn(An, (Z) => _(U, Z), () => e(U)), F(
    (Z) => {
      He = Ve(An, 1, "glass pane svelte-5g1i2z", null, He, {
        resting: e(ln),
        leaving: e(Ut),
        still: h(),
        fixing: v()
      }), fe(An, "aria-label", e(D)), pa = Ht(An, "", pa, {
        "--leave": "220ms",
        "touch-action": e(xe) > 1.01 ? "auto" : "none"
      }), Cr = Ve(pr, 1, "frames svelte-5g1i2z", null, Cr, { one: e(Y) >= 0, moving: e(ht) !== null }), mr = Ht(pr, "", mr, { inset: `${e(I) ?? ""}px ${e(x) ?? ""}px 84px` }), Ga = Ve(sa, 1, "glass actions svelte-5g1i2z", null, Ga, { narrow: e(N) }), B(Nr, Z), Zt = Ve(Xa, 1, "lane svelte-5g1i2z", null, Zt, { narrow: e(N) }), ba = Ht(Xa, "", ba, {
        width: "44px",
        left: `${(e(N) ? e(x) : (e(x) - O) / 2) ?? ""}px`
      }), fe(Sn, "title", `${e(Y) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(Sn, "aria-label", e(Y) >= 0 ? "Previous in this stack" : "Previous"), Sn.disabled = e(Y) >= 0 ? e(Y) === 0 : !g(), Ca = Ve(wa, 1, "lane svelte-5g1i2z", null, Ca, { narrow: e(N) }), br = Ht(wa, "", br, {
        width: "44px",
        right: `${(e(N) ? e(x) : (e(x) - O) / 2) ?? ""}px`
      }), fe(Gn, "title", `${e(Y) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(Gn, "aria-label", e(Y) >= 0 ? "Next in this stack" : "Next"), Gn.disabled = e(Y) >= 0 ? e(Y) === r().length - 1 : !S(), Va = Ht(La, "", Va, {
        width: "44px",
        right: `${(e(N) ? e(x) : (e(x) - O) / 2) ?? ""}px`
      }), fe(Xn, "title", e(Y) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(le)?.day ? lr(e(le).day, e(N) ? "short" : "long") : ""
    ]
  ), Rt("wheel", An, Qe), J("click", Sn, () => vr(-1)), J("click", Gn, () => vr(1)), J("click", Xn, Kn), zr(An, "clientWidth", (Z) => _(C, Z)), zr(An, "clientHeight", (Z) => _(j, Z)), y(t, An), Lt();
}
Ft(["click"]);
var _0 = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), b0 = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), w0 = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), y0 = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function x0(t, n) {
  Ct(n, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Vt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = y0(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = _0(), S = f(g);
      F(() => B(S, e(s))), y(h, g);
    }, v = (h) => {
      var g = Zn(), S = Ze(g);
      {
        var m = (k) => {
          var M = b0(), R = f(M);
          F(
            (C) => B(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${C ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, M);
        }, b = (k) => {
          var M = w0(), R = f(M), C = f(R), j = p(R, 2), A = f(j);
          F(
            (O) => {
              B(C, O), B(A, e(a).command);
            },
            [() => yt(e(a).worklist)]
          ), y(k, M);
        };
        G(S, (k) => {
          e(a).worklist === 0 ? k(m) : k(b, -1);
        });
      }
      y(h, g);
    };
    G(u, (h) => {
      e(s) ? h(d) : e(a) && h(v, 1);
    });
  }
  F(() => {
    i.disabled = e(r), B(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), y(t, l), Lt();
}
Ft(["click"]);
var k0 = /* @__PURE__ */ E("<button> </button>"), S0 = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), M0 = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), E0 = /* @__PURE__ */ Fn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), T0 = /* @__PURE__ */ Fn('<path d="m4 4 8 8M12 4l-8 8"></path>'), A0 = /* @__PURE__ */ Fn('<circle cx="8" cy="8"></circle>'), R0 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), P0 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), z0 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), O0 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function C0(t, n) {
  Ct(n, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((X) => X.state === "failed"));
  At(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function v() {
    try {
      const X = await Vt.rebuildStatus();
      _(r, X, !0), _(o, null), X.state === "done" && X.started_at !== e(i) && (_(i, X.started_at, !0), n.oncomplete?.());
    } catch (X) {
      _(o, String(X), !0);
    }
  }
  vn(() => {
    v();
  }), At(() => {
    if (!e(c)) return;
    const X = setInterval(v, 700);
    return () => clearInterval(X);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Vt.rebuild(), !0);
    } catch (X) {
      _(o, String(X), !0);
    }
  }
  var g = O0(), S = Ze(g), m = f(S), b = f(m), k = p(m, 2);
  {
    var M = (X) => {
      var Se = k0();
      let Pe;
      var ue = f(Se);
      F(() => {
        Pe = Ve(Se, 1, "link svelte-1xjbga", null, Pe, { bad: e(r).state === "failed" }), B(ue, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", Se, () => _(s, !0)), y(X, Se);
    };
    G(k, (X) => {
      e(r) && e(r).state !== "idle" && X(M);
    });
  }
  var R = p(S, 2), C = f(R), j = f(C), A = f(j), O = p(j, 2);
  {
    var N = (X) => {
      var Se = S0(), Pe = f(Se);
      F(() => B(Pe, e(o))), y(X, Se);
    };
    G(O, (X) => {
      e(o) && X(N);
    });
  }
  var I = p(O, 2), x = f(I);
  {
    var P = (X) => {
      var Se = un();
      F(() => B(Se, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(X, Se);
    }, D = (X) => {
      var Se = un("The grid now matches your rules.");
      y(X, Se);
    }, K = (X) => {
      var Se = un("This can take a few minutes. You can close this and it carries on.");
      y(X, Se);
    };
    G(x, (X) => {
      e(r)?.state === "failed" ? X(P) : e(r)?.state === "done" ? X(D, 1) : e(c) && X(K, 2);
    });
  }
  var U = p(I, 2);
  {
    var ce = (X) => {
      var Se = M0(), Pe = f(Se);
      F(() => B(Pe, e(r).error)), y(X, Se);
    };
    G(U, (X) => {
      e(r)?.state === "failed" && X(ce);
    });
  }
  var $ = p(U, 2);
  xt($, 21, () => e(r)?.steps ?? [], Sa, (X, Se) => {
    var Pe = P0(), ue = f(Pe), ve = f(ue), xe = f(ve);
    {
      var qe = (tt) => {
        var it = E0();
        y(tt, it);
      }, me = (tt) => {
        var it = T0();
        y(tt, it);
      }, Ee = (tt) => {
        var it = A0();
        F(() => fe(it, "r", e(Se).state === "running" ? 4 : 2)), y(tt, it);
      };
      G(xe, (tt) => {
        e(Se).state === "done" ? tt(qe) : e(Se).state === "failed" ? tt(me, 1) : tt(Ee, -1);
      });
    }
    var se = p(ue, 2), _e = f(se), Ge = p(_e), st = f(Ge), Te = p(se, 2), Me = f(Te), Qe = p(Te, 2);
    {
      var We = (tt) => {
        var it = R0(), kt = p(f(it), 2), Ne = f(kt);
        F(
          (Ke) => {
            it.open = e(Se).state === "failed", B(Ne, Ke);
          },
          [() => e(Se).log.join(`
`)]
        ), y(tt, it);
      };
      G(Qe, (tt) => {
        e(Se).log.length && tt(We);
      });
    }
    F(() => {
      Ve(Pe, 1, Jo(e(Se).state), "svelte-1xjbga"), B(_e, a[e(Se).name] ?? e(Se).name), B(st, `, ${e(Se).state ?? ""}`), B(Me, e(Se).seconds === null ? "" : e(Se).seconds + " s");
    }), y(X, Pe);
  });
  var re = p($, 2);
  {
    var ie = (X) => {
      var Se = z0(), Pe = p(f(Se), 6), ue = f(Pe);
      F(() => B(ue, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(X, Se);
    };
    G(re, (X) => {
      e(u) && X(ie);
    });
  }
  var be = p(re, 2), Y = f(be), ee = f(Y), ae = p(Y, 2);
  Jl(ae), Dn(R, (X) => _(l, X), () => e(l)), F(() => {
    m.disabled = e(c), B(b, e(c) ? "Applying…" : "Apply to grid"), B(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(ee, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", m, h), Rt("close", R, () => _(s, !1)), J("click", R, (X) => X.target === e(l) && _(s, !1)), J("click", ae, () => _(s, !1)), y(t, g), Lt();
}
Ft(["click"]);
var L0 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), pc = /* @__PURE__ */ E("<option> </option>"), N0 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), I0 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function D0(t, n) {
  Ct(n, !0);
  let a = ne(n, "candidate", 3, null), r = ne(n, "saving", 3, !1), s = ne(n, "counts", 3, null), o = ne(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const C = s().candidate_excluded_paths - s().excluded_paths, j = jn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!C) return "Changes nothing with your current rules.";
    const A = `${yt(Math.abs(C))} ${Math.abs(C) === 1 ? "file" : "files"} (${j})`;
    return C > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function m(C, j) {
    const A = { ...a(), [C]: j };
    if (C === "column") {
      const O = i[j] ?? ["="];
      O.includes(A.op) || (A.op = O[0]), A.value = d.has(j) ? 0 : "";
    }
    C === "op" && j === "is null" && (A.value = null), C === "value" && d.has(A.column) && (A.value = Number(j) || 0), n.onedit(A);
  }
  var b = Zn(), k = Ze(b);
  {
    var M = (C) => {
      var j = L0(), A = f(j), O = f(A), N = p(A, 2);
      F((I) => B(O, `Showing ${I ?? ""}.`), [() => jo(a()).toLowerCase()]), J("click", N, function(...I) {
        n.onclear?.apply(this, I);
      }), y(C, j);
    }, R = (C) => {
      var j = I0(), A = f(j), O = f(A), N = f(O);
      N.value = N.__value = "exclude";
      var I = p(N);
      I.value = I.__value = "include";
      var x;
      po(O);
      var P = p(O, 2);
      xt(P, 21, () => l, Sa, (me, Ee) => {
        var se = pc(), _e = f(se), Ge = {};
        F(() => {
          B(_e, c[e(Ee)]), Ge !== (Ge = e(Ee)) && (se.value = (se.__value = e(Ee)) ?? "");
        }), y(me, se);
      });
      var D;
      po(P);
      var K = p(P, 2);
      xt(K, 21, () => e(v), Sa, (me, Ee) => {
        var se = pc(), _e = f(se), Ge = {};
        F(() => {
          B(_e, u[e(Ee)]), Ge !== (Ge = e(Ee)) && (se.value = (se.__value = e(Ee)) ?? "");
        }), y(me, se);
      });
      var U;
      po(K);
      var ce = p(K, 2);
      {
        var $ = (me) => {
          var Ee = N0();
          F(() => ar(Ee, a().value ?? "")), J("input", Ee, (se) => m("value", se.currentTarget.value)), y(me, Ee);
        };
        G(ce, (me) => {
          e(h) && me($);
        });
      }
      var re = p(ce, 2), ie = f(re);
      ie.value = ie.__value = "end";
      var be = p(ie);
      be.value = be.__value = "0";
      var Y;
      po(re);
      var ee = p(A, 2), ae = f(ee), X = f(ae), Se = f(X), Pe = p(X, 2), ue = f(Pe), ve = p(ae, 2), xe = f(ve), qe = p(ve, 2);
      F(
        (me, Ee, se) => {
          x !== (x = a().decision ?? "exclude") && (O.value = (O.__value = a().decision ?? "exclude") ?? "", Gs(O, a().decision ?? "exclude")), D !== (D = a().column) && (P.value = (P.__value = a().column) ?? "", Gs(P, a().column)), U !== (U = a().op) && (K.value = (K.__value = a().op) ?? "", Gs(K, a().op)), Y !== (Y = me) && (re.value = (re.__value = me) ?? "", Gs(re, me)), B(Se, e(S)), fe(Pe, "title", Ee), B(ue, se), ve.disabled = r(), B(xe, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Bg(a()),
          () => jo(a())
        ]
      ), J("change", O, (me) => m("decision", me.currentTarget.value)), J("change", P, (me) => m("column", me.currentTarget.value)), J("change", K, (me) => m("op", me.currentTarget.value)), J("change", re, (me) => m("at", me.currentTarget.value)), J("click", ve, function(...me) {
        n.onconfirm?.apply(this, me);
      }), J("click", qe, function(...me) {
        n.onclear?.apply(this, me);
      }), y(C, j);
    };
    G(k, (C) => {
      a() && n.screen.rule === !1 ? C(M) : a() && C(R, 1);
    });
  }
  y(t, b), Lt();
}
Ft(["click", "change", "input"]);
var F0 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), j0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), B0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), H0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function q0(t, n) {
  Ct(n, !0);
  let a = ne(n, "rules", 19, () => []), r = ne(n, "unmatched", 3, null), s = ne(n, "busy", 3, !1);
  var o = H0(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var b = F0(), k = f(b);
      F(() => B(k, a().length)), y(m, b);
    };
    G(i, (m) => {
      a().length && m(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  xt(h, 19, a, (m) => m.id, (m, b, k) => {
    var M = j0(), R = f(M), C = f(R), j = p(R, 2), A = f(j), O = p(j, 2);
    let N;
    var I = f(O), x = p(O, 2), P = f(x), D = p(x, 2), K = f(D), U = p(K, 2), ce = p(U, 2);
    F(
      ($, re, ie) => {
        B(C, e(k) + 1), fe(j, "title", e(b).predicate), B(A, $), N = Ve(O, 1, "dec svelte-aof9c2", null, N, { exclude: e(b).decision === "exclude" }), B(I, e(b).decision === "exclude" ? "Exclude" : "Keep"), B(P, `${re ?? ""} files · ${ie ?? ""}`), K.disabled = s() || e(k) === 0, fe(K, "aria-label", `Move rule ${e(k) + 1} up`), U.disabled = s() || e(k) === a().length - 1, fe(U, "aria-label", `Move rule ${e(k) + 1} down`), ce.disabled = s(), fe(ce, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => jo(e(b).term),
        () => yt(e(b).paths),
        () => jn(e(b).bytes)
      ]
    ), J("click", K, () => n.onmove(e(b), e(k) - 1)), J("click", U, () => n.onmove(e(b), e(k) + 1)), J("click", ce, () => n.ondelete(e(b))), y(m, M);
  });
  var g = p(h, 2);
  {
    var S = (m) => {
      var b = B0(), k = p(f(b), 6), M = f(k);
      F((R, C) => B(M, `${R ?? ""} files · ${C ?? ""}`), [
        () => yt(r().paths),
        () => jn(r().bytes)
      ]), y(m, b);
    };
    G(g, (m) => {
      r() && m(S);
    });
  }
  F(() => B(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(t, o), Lt();
}
Ft(["click"]);
function qo(t) {
  return t.k ?? t.s;
}
function cs(t) {
  const n = t.m ?? [t];
  return {
    key: qo(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function Y0(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || U0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function U0(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function mc(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function ml(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function W0(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function K0(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${md(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function md(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function G0(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return K0(t) + `
` + a;
}
function X0() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, g = !1, S = Os) {
      (!(u === r && d === s && h === o && g === l && S === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = h, l = g, i = S), t = c, !(r <= 0) && (a = To(n, t, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = Nn(n, c, c);
      return u ? sr(t, n[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[_d(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = Nn(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => V0({ rows: n, items: t, width: r, look: s }, c, u, d, v)
  };
}
function _d(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function V0({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = _d(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, b(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, b(t[d].top + l));
  else return null;
  const h = ir(t[d], n, a, r)[s - t[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: g };
  const S = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: ir(t[v], n, a, r).reduce(
    (k, M) => S(M) < S(k) ? M : k
  ).index, goal: g };
  function b(k) {
    return Nn(t, k, k)[0];
  }
}
function J0(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: m, top: b }, k) => {
    if (!m) return;
    const M = m.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: m, top: b, end: Math.max(b, Math.min(n, t[k + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const v = d ? s.find((m) => m.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((m) => {
    const b = { year: m.year, y: g, tall: u + (m === v ? 12 * c : 0), slots: Array(12).fill(null) }, k = m === v ? c : Math.max(0, u - c) / 12;
    for (const M of m.held) {
      const R = Number(M.day.slice(5, 7)) - 1, C = l ? 11 - R : R;
      b.slots[C] = { ...M, y: g + c + C * k, tall: k };
    }
    return g += b.tall, b;
  }), pitch: c, named: d, newest: l };
}
function _l({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Z0 = /* @__PURE__ */ E("<b> </b>"), Q0 = /* @__PURE__ */ E("<div><span> </span> <!></div>"), $0 = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function e_(t, n) {
  Ct(n, !0);
  let a = ne(n, "months", 19, () => []), r = ne(n, "hidden", 3, !1);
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
  const v = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ q(() => J0(a(), e(v), e(l), e(d))), g = /* @__PURE__ */ q(() => e(h).rungs), S = /* @__PURE__ */ q(() => e(i) === null || !e(g).length ? null : _l(e(h), e(i))), m = /* @__PURE__ */ q(() => {
    const P = Array.from({ length: 12 }, (D, K) => jh(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? P.reverse() : P;
  });
  At(() => {
    const P = e(o)?.slice(0, 4);
    if (e(c) || !P) return;
    const D = setTimeout(() => _(d, P, !0), s);
    return () => clearTimeout(D);
  });
  let b = null;
  At(() => {
    r() || !a().length || (b = null, hn(M));
  });
  function k({ day: P, top: D }) {
    window.scrollTo(0, D), b = { day: P, y: window.scrollY }, M();
  }
  function M() {
    b?.y !== window.scrollY && (b = null);
    const P = b ? b.day : n.dayAt(window.scrollY);
    P !== void 0 && P?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, P, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  At(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), vn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const R = (P) => Math.max(0, Math.min(e(l), P.clientY - P.currentTarget.getBoundingClientRect().top));
  function C(P) {
    P.button !== 0 || !e(g).length || (P.preventDefault(), P.currentTarget.setPointerCapture(P.pointerId), _(c, !0), _(i, R(P), !0), k(_l(e(h), e(i))));
  }
  function j(P) {
    const D = e(i);
    _(i, R(P), !0), e(c) && e(i) !== D && k(_l(e(h), e(i)));
  }
  function A(P) {
    _(c, !1), _(i, null), P.pointerType !== "mouse" && _(u, !1);
  }
  function O() {
    e(c) || (_(u, !1), _(i, null));
  }
  var N = $0();
  let I, x;
  xt(N, 21, () => a().length > 1 ? e(g) : [], (P) => P.year, (P, D) => {
    const K = /* @__PURE__ */ q(() => e(o)?.startsWith(e(D).year));
    var U = Q0();
    let ce, $;
    var re = f(U);
    let ie;
    var be = f(re), Y = p(re, 2);
    xt(Y, 17, () => e(D).slots, Sa, (ee, ae, X) => {
      var Se = Z0();
      let Pe;
      Ht(Se, "", {}, { "--slot": X + 1 });
      var ue = f(Se);
      F(
        (ve) => {
          Pe = Ve(Se, 1, "svelte-13u5rpl", null, Pe, ve), B(ue, e(ae) ? e(m)[X] : "");
        },
        [
          () => ({
            none: !e(ae),
            here: e(K) && e(ae)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ae) && e(ae).day === e(S)?.day
          })
        ]
      ), y(ee, Se);
    }), F(
      (ee, ae) => {
        ce = Ve(U, 1, "rung svelte-13u5rpl", null, ce, { open: e(h).named && e(D).year === e(d) }), $ = Ht(U, "", $, { "--y": `${e(D).y ?? ""}px` }), ie = Ve(re, 1, "svelte-13u5rpl", null, ie, ee), B(be, ae);
      },
      [
        () => ({
          here: e(K),
          aim: e(S)?.day.startsWith(e(D).year)
        }),
        () => e(D).year.slice(2)
      ]
    ), y(P, U);
  }), F(() => {
    I = Ve(N, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), fe(N, "hidden", r()), x = Ht(N, "", x, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Rt("pointerenter", N, () => _(u, !0)), J("pointerdown", N, C), J("pointermove", N, j), J("pointerup", N, A), Rt("pointercancel", N, A), Rt("pointerleave", N, O), zr(N, "clientHeight", (P) => _(l, P)), y(t, N), Lt();
}
Ft(["pointerdown", "pointermove", "pointerup"]);
const Ur = 640, t_ = Ur * Ur / 2, $a = 32, _c = 24, bc = 8, n_ = 3, a_ = 15e3, r_ = 2, s_ = 4, o_ = 80;
function l_(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), m = 0, b = 0, k = 0, M = 0, R = !1, C = !1;
  function j(D) {
    if (!C) {
      v = D.slice(0, $a * (R ? s.length : _c)), h = new Set(v);
      for (let K = v.length - 1; K >= 0; K--) {
        const U = o.get(v[K]);
        U !== void 0 && (o.delete(v[K]), o.set(v[K], U));
      }
      A();
    }
  }
  function A() {
    const D = performance.now();
    for (; !C && k < n_ && u.length < bc * 2; ) {
      const K = [];
      for (const U of v)
        if (!(o.has(U) || i.has(U) || D - (c.get(U) ?? -1 / 0) < a_) && K.push(U) === bc)
          break;
      if (!K.length) return;
      for (const U of K) i.add(U);
      O(K);
    }
  }
  async function O(D) {
    k++;
    try {
      const K = await fetch("/g?l=" + D.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const U = new Uint8Array(await K.arrayBuffer());
      let ce = D.length;
      D.forEach(($, re) => {
        if (U[re] !== 1) {
          c.set($, performance.now()), i.delete($);
          return;
        }
        u.push({ hash: $, data: U.subarray(ce, ce += t_) });
      });
    } catch {
      for (const K of D)
        c.set(K, performance.now()), i.delete(K);
    }
    k--, !C && (u.length && !M && (M = requestAnimationFrame(x)), A());
  }
  function N() {
    for (; !R; ) I();
    if (l.length) return l.pop();
    for (const [D, K] of o)
      if (!(h.has(D) || g.has(D)))
        return o.delete(D), K;
    return null;
  }
  function I() {
    const D = t.createTexture();
    if (t.bindTexture(r, D), t.texStorage3D(r, 1, n, Ur, Ur, $a), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(D), R = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const K = s.push(D) * $a - $a;
    for (let U = $a - 1; U >= 0; U--) l.push(K + U);
    R = s.length === _c;
  }
  function x() {
    if (M = 0, C) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < s_ && performance.now() < D; ) {
      for (let K = 0; K < r_ && u.length; ) {
        const { hash: U, data: ce } = u.shift();
        if (i.delete(U), !h.has(U)) continue;
        const $ = N();
        if ($ === null) {
          c.set(U, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor($ / $a)]), t.compressedTexSubImage3D(r, 0, 0, 0, $ % $a, Ur, Ur, 1, n, ce), o.set(U, $), S.add(U), K++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (M = requestAnimationFrame(x)), S.size && !b && (b = setTimeout(P, Math.max(0, m + o_ - performance.now()))), A();
  }
  function P() {
    b = 0, m = performance.now();
    const D = S;
    S = /* @__PURE__ */ new Set(), a(D);
  }
  return {
    SIDE: Ur,
    want: j,
    /** Where a photograph's is, or null. */
    find(D) {
      const K = o.get(D);
      return K === void 0 ? null : { texture: s[Math.floor(K / $a)], layer: K % $a };
    },
    /** These stay where they are until something else is pinned. */
    pin(D) {
      g = D;
    },
    stop() {
      C = !0, cancelAnimationFrame(M), clearTimeout(b), u.length = 0, o.clear();
    }
  };
}
const kr = 256, wc = kr * kr / 2, i_ = 0.9, us = 256, c_ = 128, u_ = 64, yc = 2, d_ = 2, f_ = 5e3, h_ = 8, v_ = 16, g_ = 4, p_ = 5, xc = 1, kc = [4, 4, 4, 4, 3, 2], bl = 21, Ei = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, m_ = 12, __ = `#version 300 es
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
}`, b_ = `#version 300 es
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
function Wl(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Sc(t, n, { x: a, y: r, w: s, h: o }) {
  return yi(t, n, s, o).map(({ rest: l }) => {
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
const Kl = (t) => t > kr * i_;
function w_(t, n, a, r, s) {
  const o = s ? a - n * (1 + xc) : n * xc;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function y_(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, __], [t.FRAGMENT_SHADER, b_]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function x_(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? y_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, S = !1, m = !1;
  r.useProgram(o);
  const b = (Ne) => r.getUniformLocation(o, Ne), k = b("size"), M = b("from"), R = b("to"), C = b("turn"), j = b("spread"), A = b("side"), O = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, O);
  for (const Ne of kc.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const N = l_(r, l, (Ne) => {
    for (const Ke of Ne) xe.has(Ke) && (me = !0);
    me && n.arrived();
  }), I = [];
  let x = 0, P = !1, D = 0, K = 0;
  function U() {
    for (; !m && !S && !P && x < yc && x + I.length < yc + d_; ) {
      const Ne = n.next(u_);
      if (!Ne.length) break;
      for (const Ke of Ne) d.add(Ke);
      $(Ne);
    }
    m || x || I.length || (v.size && !S && !K && D < h_ && (K = setTimeout(ce, f_ * 2 ** Math.min(D++, 4))), n.idle());
  }
  function ce() {
    clearTimeout(K), K = 0, P = !1;
    for (const Ne of v) d.delete(Ne);
    v.clear(), U();
  }
  async function $(Ne) {
    x++;
    try {
      const Ke = await fetch("/g?s=" + Ne.join("."));
      if (!Ke.ok) throw new Error(String(Ke.status));
      const he = new Uint8Array(await Ke.arrayBuffer()), pe = Ne.filter((Ae, Re) => he[Re] === 1);
      pe.length && (I.push({ hashes: pe, data: he.subarray(Ne.length) }), D = 0), Ne.forEach((Ae, Re) => he[Re] === 1 || v.add(Ae));
    } catch {
      for (const Ke of Ne) v.add(Ke);
      P = !0;
    }
    x--, !m && (I.length && be(), U());
  }
  const re = [];
  let ie = 0;
  function be() {
    !ie && !m && (ie = requestAnimationFrame(Y));
  }
  function Y() {
    if (ie = 0, m) return;
    for (; re.length && r.getSyncParameter(re[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(re.shift());
    const Ne = performance.now() + 2;
    let Ke = !1;
    for (; I.length && !S && re.length < g_ && performance.now() < Ne; ) {
      const he = I[0], pe = g % us;
      if (pe === 0 && !ee()) break;
      const Ae = Math.min(v_, he.hashes.length, us - pe);
      r.bindTexture(i, h[Math.floor(g / us)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        pe,
        kr,
        kr,
        Ae,
        l,
        he.data.subarray(0, Ae * wc)
      );
      for (const Re of he.hashes.splice(0, Ae))
        u.set(Re, g++), ve.has(Re) && (me = !0);
      he.data = he.data.subarray(Ae * wc), he.hashes.length || I.shift(), re.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ke = !0;
    }
    S && (I.length = 0), Ke && n.arrived(), I.length && be(), U();
  }
  function ee() {
    if (h.length >= c_)
      return S = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, kr, kr, us), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), S = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let ae = 0, X = 0, Se = 0, Pe = 0, ue = !0;
  const ve = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Set();
  let qe = /* @__PURE__ */ new Set(), me = !1, Ee = "";
  function se() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Ee && !ue) return !1;
    Ee = Ne;
    const { rim: Ke, ink: he, drops: pe, shine: Ae, dim: Re } = Ei[Ee];
    return r.uniform1f(b("px"), Pe), r.uniform4fv(b("rim"), Ke), r.uniform3fv(b("shadow"), he), r.uniform3fv(b("drops"), pe), r.uniform1f(b("shine"), Ae), r.uniform1f(b("dim"), Re), !0;
  }
  function _e(Ne, Ke, he) {
    Ke === X && Ne === Se && he === Pe || (X = Ke, Se = Ne, Pe = he, a.width = Math.round(Ne * he), a.height = Math.round(Ke * he), a.style.width = Ne + "px", a.style.height = Ke + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), ue = !0);
  }
  function Ge({ rows: Ne, items: Ke, width: he, look: pe, top: Ae, upward: Re, vh: ct, whole: ut, between: Et }) {
    if (m || he <= 0) return;
    const te = window.devicePixelRatio || 1, oe = Math.min(ct * p_, Math.ceil(ut), Math.floor(c / te));
    if (a.hidden = oe <= 0, a.hidden) return;
    _e(he, oe, te), se() && (ue = !0);
    const Le = w_(Ae, ct, X, ut, Re), Ie = Ae - ae < ct * (Re ? 2 : 0.25) && ae > 0 || ae + X - Ae - ct < ct * (Re ? 0.25 : 2) && ae + X < ut;
    if (!ue && (!Ie || Le === ae)) return;
    ue = !1, ae = Le, a.style.transform = "translateY(" + ae + "px)";
    const ot = [], ft = Et(ae, ae + X);
    for (let W = ft ? ft[0] : 0; ft && W <= ft[1]; W++) {
      const { top: we, height: De } = Ne[W];
      for (const { index: Ye, x: $e, w: Ue, dy: et } of ir(Ne[W], Ke, he, pe)) {
        const gt = { x: $e, y: we + et, w: Ue, h: De - et };
        ot.push({ index: Ye, a: gt, b: gt, fade: 0 });
      }
    }
    const je = st(ot, Ke, pe, ae, ae);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, O), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Te(je);
  }
  function st(Ne, Ke, he, pe, Ae) {
    const Re = Pe;
    ve.clear(), xe.clear(), qe = /* @__PURE__ */ new Set(), me = !1;
    const ct = [[], []];
    let ut = 0;
    const Et = (Ie, ot, ft, je, W, we, De) => {
      let Ye = u.get(Ie.s);
      Ye === void 0 && (ve.add(Ie.s), Ye = u.get(ot.s), Ie = ot);
      let $e = Ye === void 0 ? null : h[Math.floor(Ye / us)], Ue = Ye === void 0 ? -1 : Ye % us;
      const et = Kl(Math.max(je.w, je.h, W.w, W.h) * Re);
      if (we <= 0 && (et || Ye === void 0)) {
        const Xe = N.find(Ie.s);
        Xe && ({ texture: $e, layer: Ue } = Xe), et && (Xe ? qe : xe).add(Ie.s);
      }
      const [gt, Oe] = Wl(Ie, je.w, je.h), [nt, bt] = je === W ? [gt, Oe] : Wl(Ie, W.w, W.h), le = ct[De ? 0 : 1][Math.max(0, we)] ??= /* @__PURE__ */ new Map();
      let ke = le.get($e);
      ke || le.set($e, ke = []), ke.push(
        je.x * Re,
        (je.y - pe) * Re,
        je.w * Re,
        je.h * Re,
        W.x * Re,
        (W.y - Ae) * Re,
        W.w * Re,
        W.h * Re,
        gt,
        Oe,
        nt,
        bt,
        Ue,
        (we < 0 ? 3 : 5) * Re,
        we,
        De,
        ft[0],
        ft[1],
        ft[2],
        Math.min(je.shown ?? je.h, je.h) * Re,
        Math.min(W.shown ?? W.h, W.h) * Re
      ), ut++;
    };
    for (const { index: Ie, a: ot, b: ft, fade: je } of Ne) {
      const W = Ke[Ie], we = u.has(W.s) ? [0, 0, 0] : n.colour(W);
      if (!we) {
        ve.add(W.s);
        continue;
      }
      const De = Vs(he, W);
      if (Et(W, W, we, ot, ft, De.length ? 0 : -1, je), !De.length) continue;
      const Ye = Sc(he, De.length, ot), $e = ot === ft ? Ye : Sc(he, De.length, ft);
      De.forEach((Ue, et) => Et(Ue, W, we, Ye[et], $e[et], et + 1, je));
    }
    for (const Ie of ct) Ie.reverse();
    const te = new Float32Array(ut * bl);
    let oe = 0;
    for (const Ie of ct.flat())
      for (const ot of Ie?.values() ?? [])
        te.set(ot, oe), oe += ot.length;
    const Le = ct.map(
      (Ie) => Ie.filter(Boolean).map(
        (ot) => [...ot].map(([ft, je]) => ({ texture: ft, floats: je.length }))
      )
    );
    return { data: te, passes: Le };
  }
  function Te({ passes: Ne }) {
    let Ke = 0;
    for (const he of Ne)
      for (const pe of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(j, m_ * Pe), Me(Ke, pe.reduce((Ae, { floats: Re }) => Ae + Re, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(j, 0);
        for (const { texture: Ae, floats: Re } of pe)
          r.bindTexture(i, Ae), r.uniform1f(A, h.includes(Ae) ? kr : N.SIDE), Me(Ke, Re), Ke += Re;
      }
  }
  function Me(Ne, Ke) {
    let he = Ne * 4;
    kc.forEach((pe, Ae) => {
      r.vertexAttribPointer(Ae, pe, r.FLOAT, !1, bl * 4, he), he += pe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ke / bl);
  }
  const Qe = r.createBuffer();
  let We = null;
  function tt(Ne, Ke, he, { width: pe, top: Ae, vh: Re }) {
    if (m) return;
    const ct = window.devicePixelRatio || 1;
    a.hidden = !1, _e(pe, Math.max(X, Re), ct), (Ae < ae || Ae + Re > ae + X) && (ae = Ae < ae ? Ae : Ae + Re - X, a.style.transform = "translateY(" + ae + "px)"), se(), ue = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (We?.near !== Ne.near || me) && (We = { near: Ne.near, set: st(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, We.set.data, r.STATIC_DRAW), N.pin(qe)), r.uniform1f(M, (Ke[0] + Ae - ae) * ct), r.uniform1f(R, (Ke[1] + Ae - ae) * ct), r.uniform1f(C, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ae + X - Ae - Re) * ct), a.width, Math.ceil(Re * ct) + 1), Te(We.set), r.disable(r.SCISSOR_TEST);
  }
  function it() {
    We = null, N.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(C, 0), ue = !0;
  }
  function kt() {
    m = !0, clearTimeout(K), cancelAnimationFrame(ie), I.length = 0, u.clear(), N.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (kt(), n.lost());
  }), t.prepend(a), {
    paint: Ge,
    glide: tt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: it,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: N.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => qe.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, P ? ce() : U();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ue = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return me && (ue = !0), me;
    },
    destroy() {
      kt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const xn = 8, Hr = 18, xr = 5, Yo = 24, k_ = 3, S_ = 380, Mc = 50, M_ = 16, bd = (t, n, a) => t + (n - t) * a;
function wl(t, n, a, r, s = () => 0) {
  return yi(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = bd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const ys = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Ec = /* @__PURE__ */ new Map();
function E_(t, n) {
  const a = `${t} ${n}`;
  let r = Ec.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ei[t];
  r = document.createElement("canvas"), r.width = Math.round((Yo * 2 + 1) * n), r.height = Math.round((xn * 2 + Hr + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect(xn - u, xn - u, Yo * 2 + 1 - (xn - u) * 2, 200, xr + u);
  };
  c(0), i.fillStyle = ys(o);
  for (const [u, d, v] of [l.slice(3), l.slice(0, 3)])
    v && (i.shadowColor = ys(o, v), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = ys(s, s[3]), i.fill(), Ec.set(a, r), r;
}
function T_({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
  let h = 0;
  function g(A) {
    A && u.add(A), h ||= requestAnimationFrame((O) => {
      h = 0;
      for (const x of d) x.draw(O);
      const N = performance.now() + k_, I = [...u].map((x) => ({ one: x, near: a(x.el) }));
      I.sort((x, P) => Number(P.near) - Number(x.near));
      for (const { one: x, near: P } of I) {
        if (!P && performance.now() > N) break;
        u.delete(x), x.draw(O);
      }
      (u.size || d.size) && g();
    });
  }
  function S(A, O) {
    s.set(A, O), s.size > r && s.delete(s.keys().next().value);
  }
  function m(A) {
    const O = o.get(A);
    o.delete(A);
    for (const N of O ?? []) N.came(A);
  }
  function b() {
    if (i || c || !n) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [O, N] of A)
        N ? S(O, N) : o.has(O) && k(O), s.has(O) && m(O);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        k(A), s.has(A) && m(A);
    }, i;
  }
  function k(A) {
    if (l.has(A)) return;
    const O = new Image();
    if (O.fetchPriority = "low", O.src = t(A), O.complete && O.naturalWidth) {
      S(A, O);
      return;
    }
    l.set(A, O);
    const N = (I) => {
      l.get(A) === O && (l.delete(A), I && S(A, O), m(A));
    };
    O.decode().then(() => N(!0), () => N(!1));
  }
  function M(A) {
    const O = s.get(A);
    return O ? (s.delete(A), s.set(A, O), !0) : !1;
  }
  function R(A, O, N = null) {
    let I = A.filter((P) => !M(P));
    const x = I.length && N ? b() : null;
    x || I.forEach(k), I = I.filter((P) => !s.has(P));
    for (const P of I)
      o.has(P) || o.set(P, /* @__PURE__ */ new Set()), o.get(P).add(O);
    return x && x.postMessage({ need: I, list: N() }), I;
  }
  function C(A, O) {
    const N = o.get(A);
    N?.delete(O), !(!N || N.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function j() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const O = A.getContext("2d", { willReadFrequently: !0 }), N = /* @__PURE__ */ new Set();
    let I = null, x = !1, P = 0, D = 0, K = [], U = [];
    const ce = { el: A, came: $, draw: re };
    function $(Y) {
      N.delete(Y), N.size || g(ce);
    }
    function re(Y, ee = !1) {
      if (!I) return;
      const { frames: ae, w: X, h: Se, look: Pe, tint: ue } = I;
      let ve = !1;
      U = ae.map((Me, Qe) => {
        const We = Math.min(1, Math.max(0, (Y - D - Mc - (Qe + 1) * M_) / S_));
        return ve ||= We < 1 && K[Qe] !== P, bd(K[Qe] ?? 0, P, 1 - (1 - We) ** 3);
      }), ve ? d.add(ce) : d.delete(ce);
      const xe = window.devicePixelRatio || 1, qe = wl(Pe, ae.length, X, Se, () => 1), me = Math.ceil(xn - qe[qe.length - 1].y), Ee = Math.round((X + xn * 2) * xe), se = Math.round((me + Hr) * xe);
      (A.width !== Ee || A.height !== se) && (A.width = Ee, A.height = se, A.style.width = X + xn * 2 + "px", A.style.height = me + Hr + "px", A.style.top = -me + "px", A.style.left = -xn + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ge = x ? getComputedStyle(A).getPropertyValue("--accent") : "";
      O.setTransform(1, 0, 0, 1, 0, 0), O.clearRect(0, 0, Ee, se), O.setTransform(xe, 0, 0, xe, xn * xe, me * xe);
      const st = wl(Pe, ae.length, X, Se, (Me) => U[Me]);
      for (let Me = st.length - 1; Me >= 0; Me--)
        ie(st[Me], ae[Me], ue, Me + 1, _e, xe, Ge, ee);
      if (ee) return;
      const Te = O.createLinearGradient(0, xr - 1, 0, Hr);
      Te.addColorStop(0, "rgb(0 0 0 / 0)"), Te.addColorStop(1, "rgb(0 0 0 / 1)"), O.globalCompositeOperation = "destination-out", O.fillStyle = Te, O.fillRect(-xn, xr - 1, X + xn * 2, Hr), O.globalCompositeOperation = "source-over";
    }
    function ie({ x: Y, y: ee, w: ae, h: X }, Se, Pe, ue, ve, xe, qe, me) {
      const { shine: Ee, dim: se, rim: _e } = Ei[ve];
      if (me) {
        const tt = (it, kt) => {
          O.beginPath(), O.roundRect(Y - it, ee - it, ae + it * 2, Hr - ee + xr * 2, xr + it), O.fillStyle = kt, O.fill();
        };
        tt(1, ys(_e, _e[3])), tt(0, ys(Pe.map((it) => it * (1 - se * ue))));
        return;
      }
      const Ge = E_(ve, xe), st = Math.min(Yo, ae / 2 + xn) * xe, Te = Math.min(X, Hr - ee), Me = (tt, it, kt, Ne, Ke) => O.drawImage(Ge, tt, 0, it, Ke * xe, kt, ee - xn, Ne, Ke);
      Me(0, st, Y - xn, st / xe, xn + Te), Me(Yo * xe, xe, Y - xn + st / xe, ae + xn * 2 - st * 2 / xe, xn + 1), Me(Ge.width - st, st, Y + ae + xn - st / xe, st / xe, xn + Te);
      const Qe = (tt = 0) => O.roundRect(Y, ee + tt, ae, Te + xr, [xr, xr, 0, 0]);
      O.save(), O.beginPath(), Qe(), O.fillStyle = ys(Pe), O.fill(), O.clip();
      const We = s.get(Se.s);
      if (We) {
        const [tt, it] = Wl({ w: We.width, h: We.height }, ae, X), [kt, Ne] = [We.width * tt, We.height * it], [Ke, he] = [(We.width - kt) / 2, (We.height - Ne) / 2];
        O.drawImage(We, Ke, he, kt, Ne * Te / X, Y, ee, ae, Te);
      }
      O.globalAlpha = qe ? 0.5 : se * ue, O.fillStyle = qe || "#000", O.fillRect(Y, ee, ae, Te), Ee && (O.beginPath(), Qe(), Qe(1), O.globalAlpha = Ee, O.fillStyle = "#fff", O.fill("evenodd")), O.restore();
    }
    function be() {
      for (const Y of N) C(Y, ce);
      N.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(Y, ee, ae, X, Se, Pe = null) {
        be(), I = { frames: Y, w: ee, h: ae, look: X, tint: Se ?? [0.12, 0.12, 0.14] }, A.hidden = !1, v.add(ce), [P, D, K] = [0, 0, Y.map(() => 0)];
        for (const ue of R(Y.map(({ s: ve }) => ve), ce, Pe)) N.add(ue);
        re(performance.now(), N.size > 0);
      },
      /** The cover is another size. */
      resize(Y, ee) {
        I && (Object.assign(I, { w: Y, h: ee }), re(performance.now()));
      },
      hide() {
        I && (be(), I = null, x = !1, A.hidden = !0, v.delete(ce), u.delete(ce), d.delete(ce));
      },
      /** Pointed at, or not any more. */
      open(Y) {
        !I || P === Number(Y) || ([K, P, D] = [U, Number(Y), performance.now()], Y || (D -= Mc), d.add(ce), g(ce));
      },
      /** Selected, or not any more. */
      wash(Y) {
        x !== Y && (x = Y, I && g(ce));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const Y = wl(I.look, I.frames.length, I.w, I.h, (ee) => U[ee]);
        return new Map(I.frames.map(({ id: ee }, ae) => [ee, Y[ae]]));
      }
    };
  }
  return {
    create: j,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, O = !1) {
      if (!A.length && !i) return;
      const I = A.flatMap((x) => x.close ? x.list : []).slice(0, r / 2).reverse().filter((x) => !M(x)).reverse();
      b()?.postMessage({ lists: A.map(({ list: x }) => x), needs: I, waiting: [...o.keys()], first: O });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((O) => {
        const N = /* @__PURE__ */ new Set(), I = {
          came(x) {
            N.delete(x), N.size || O();
          }
        };
        for (const x of R(A, I)) N.add(x);
        N.size || O();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of v) g(A);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const A_ = 1.35, R_ = 1.55, P_ = 1.1, z_ = 25, O_ = 15;
function C_({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? z_ : O_, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: v };
}
function Tc(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = xi.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? R_ : A_));
  return a ? l.find((i) => s(a(i), a(t)) >= P_) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Ac = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function L_(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function N_({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function I_(t, n, a, r) {
  const s = (m, b) => {
    const k = m.rows[b];
    return ir(k, m.items, m.width, m.look).map(({ index: M, x: R, w: C, dy: j }) => ({
      index: M,
      x: R,
      y: k.top + j,
      w: C,
      h: k.height - j,
      top: k.top
    }));
  }, o = Nn(t.rows, ...a), l = Nn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = F_(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), v = [], h = ({ x: m, w: b }) => m + b <= 0 || m >= t.width, g = (m, [b, k]) => m.top + m.height >= b && m.top <= k;
  for (const [m, b] of u) {
    if (!g(t.rows[m], a) && !g(n.rows[b], r)) continue;
    const k = s(t, m), M = s(n, b), R = Math.max(k[0].index, M[0].index), C = Math.min(k[k.length - 1].index, M[M.length - 1].index), j = (A, O) => A[O - A[0].index];
    for (const A of k) {
      const { index: O } = A, N = O >= R && O <= C, I = O < R ? R : C, x = N ? j(M, O) : Rc(A, j(k, I), j(M, I));
      v.push({ index: O, a: A, b: x, only: N ? 0 : -1, fade: N || h(x) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: O } = A;
      if (O >= R && O <= C) continue;
      const N = O < R ? R : C, I = Rc(A, j(M, N), j(k, N));
      v.push({ index: O, a: I, b: A, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const S = (m, b, k, M, R) => {
    const [C, j] = Uo(m.rows, i, c);
    for (let A = C; A <= j; A++) {
      if (M.has(A) || !g(m.rows[A], k)) continue;
      const O = j_(m, b, M, A);
      for (const N of s(m, A)) {
        const I = O(N);
        v.push({ index: N.index, a: R < 0 ? N : I, b: R < 0 ? I : N, only: R, fade: R });
      }
    }
  };
  return S(t, n, a, u, -1), S(n, t, r, d, 1), v;
}
function Uo(t, n, a) {
  const r = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(n), r(a - 1)];
}
function D_(t, n, a) {
  let [r] = Uo(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function F_(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Uo(t, a, r), [c, u] = Uo(n, a, r), d = [];
  for (let g = l, S = c; g <= i && S <= u; ) {
    const m = Math.min(t[g].to, n[S].to) - Math.max(t[g].from, n[S].from), b = Math.abs(t[g].top + t[g].height / 2 - s);
    m > 0 && d.push({ i: g, j: S, worth: m / (1 + 2 * b / o) }), t[g].to < n[S].to ? g++ : S++;
  }
  d.sort((g, S) => S.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: S } of d)
    v.has(g) || h.has(S) || (v.set(g, S), h.set(S, g));
  return { ofA: v, ofB: h };
}
function Rc(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function j_(t, n, a, r) {
  const s = n.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = r + h; t.rows[g] && Math.abs(g - r) < 12; g += h)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(n.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - i, top: h.top + v - i });
}
const Pc = 2500, B_ = 6e4, H_ = 1500, zc = 2, q_ = 200, Oc = 0.5, Y_ = 2, U_ = 2, W_ = 3e3, K_ = 4, Cc = 1, yl = 2, Lc = 4, G_ = 3e7, _o = 1.2, bo = 110, X_ = 40, V_ = 2200, Nc = 120, J_ = 450, Z_ = 4, Q_ = 80, Ic = 150, $_ = 900, eb = 4, tb = 400, ds = 8, nb = 12, ab = 4, rb = 48, Dc = 4, Fc = 1, sb = 200, pn = /* @__PURE__ */ new WeakMap();
function ob(t) {
  return pn.get(t).photo.getBoundingClientRect();
}
function lb(t) {
  const { cards: n, photo: a, deck: r } = pn.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function ib(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const v = T_({
    address: Yi,
    online: _n,
    seen: (w) => et.has(Number(w.parentElement?.dataset.index)),
    most: _n ? 1200 : 400
  });
  let h = 0, g = a.look ?? "plain", S = g, m = a.order ?? null, b = a.beside ?? !1, k = a.tall ?? Os, M = bs(k), R = 0, C = null, j = null, A = null, O = null, N = !1, I = !1, x = 0, P = 0, D = 0, K = a.onState || (() => {
  }), U = !0, ce = 0, $ = !1, re = !1, ie = null, be = !1;
  function Y(w) {
    if (x <= 0) return;
    const T = s.length, L = He ? He.began : M;
    if (h = To(s, r, h, x, w, g, m, b, L), s.length > T) {
      const H = s[s.length - 1];
      R = H.top + H.height + kn;
      for (const Q of s.slice(T)) o.push(...hl(Q, r, x, g));
    }
    ae();
  }
  function ee() {
    if (j === null || N || x <= 0 || h >= j) return 0;
    const w = s.length ? h / s.length : Math.max(1, x / M), T = s.length ? R / s.length : M + kn, L = Math.round((j - h) / w * T);
    return Math.max(0, Math.min(L, G_ - R));
  }
  function ae() {
    t.style.height = R + ee() + "px", n.style.top = Math.max(0, R - 1) + "px";
  }
  function X() {
    return window.scrollY - t.offsetTop;
  }
  function Se(w) {
    for (const Q of [c, i])
      for (let ge = Q.length - 1; ge >= 0; ge--)
        if (Q[ge].classList.contains("stacked") === w) return Q.splice(ge, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      pn.get(T).thumbed = !0, We(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), L.appendChild(H), T.appendChild(L), pn.set(T, { img: H, photo: L, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function Pe(w, T, L = !1) {
    const H = pn.get(T);
    for (const Q of [H.img, ...H.cards.map((ge) => ge.firstChild)])
      Q.complete || Q.removeAttribute("src");
    if (Qe(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(w), Ue.delete(w), H.kept = L && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function ue(w) {
    const T = pn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && w.classList.add("dealt");
  }
  function ve(w, T) {
    const L = pn.get(w);
    for (!d && !L.deck && (L.deck = v.create(), w.insertBefore(L.deck.el, L.photo)); d && L.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const Q = document.createElement("img");
      Q.decoding = "async", Q.draggable = !1, Q.fetchPriority = "low", Q.addEventListener("load", () => {
        H.classList.add("in"), ue(w);
      }), Q.addEventListener("error", () => ue(w)), H.appendChild(Q), w.insertBefore(H, w.firstChild), H.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(H);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function xe(w, T, L, H, Q, ge) {
    const ye = pn.get(w);
    L.length && ve(w, L.length), w.classList.remove("dealt"), ye.frames = d ? L : [], ye.w = H, ye.h = Q, !d && L.length && ye.deck.show(L, H, Q, g, oe(T), ge && !Re ? null : () => at(Number(w.dataset.index)));
    for (const Fe of ye.cards)
      Fe.hidden || (Fe.hidden = !0, Fe.className = "print");
    ye.tally && (ye.tally.firstChild.data = String(T.n));
  }
  function qe(w, T) {
    const L = yi(g, w.frames.length, w.w, w.h);
    w.frames.forEach((H, Q) => {
      const ge = w.cards[Q];
      ge.dataset.id = String(H.id), ge.className = T ? "print" : "print prompt", ge.style.setProperty("--rest", Ne(L[Q].rest)), ge.style.setProperty("--open", Ne(L[Q].open)), ge.hidden = !1, ge.firstChild.src = Yi(H.s);
    });
  }
  const me = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let se = 0;
  const _e = (w, T) => a.sharp && !me.has(w.s) && wp(w, T.w, T.h, devicePixelRatio);
  function Ge(w = X(), T = window.innerHeight) {
    if (!a.sharp || !U || He || d && Re >= _o) return;
    const L = d ? 0 : Math.min(T, Re * Ic) * ($ ? -1 : 1), H = [];
    for (const [Q, ge] of l) {
      const ye = pn.get(ge), Fe = r[Q];
      if (!ye.edge && !_e(Fe, ye)) continue;
      const lt = ye.y + ye.h / 2 - w - T / 2, rt = Math.abs(lt - L) - ye.h / 2, zt = Math.max(ye.w, ye.h) * devicePixelRatio;
      ye.edge && rt > T * 2 ? (Qe(ye), We(ge)) : qr(zt) > ye.edge && rt < T && H.push({ el: ge, item: Fe, away: rt, long: zt });
    }
    H.sort((Q, ge) => Q.away - ge.away);
    for (const { el: Q, item: ge, long: ye } of H.slice(0, Z_ - se)) st(Q, ge.s, ye);
  }
  async function st(w, T, L) {
    const H = pn.get(w), Q = new Image();
    Me(H), H.coming = Q;
    const ge = new Promise((ye, Fe) => H.halt = Fe);
    H.edge = qr(L), Q.alt = "", Q.draggable = !1, Q.src = No(T, L), se++;
    try {
      const ye = Q.decode().catch((Fe) => {
        if (H.coming !== Q || _n || H.edge === qr(1 / 0)) throw Fe;
        return H.edge = qr(1 / 0), Q.src = No(T), Q.decode();
      });
      await Promise.race([ye, ge]), H.coming === Q && Te(H, T, Q);
    } catch {
      H.coming === Q && (H.coming = null, H.sharp || (H.edge = 0, me.add(T)));
    }
    We(w), se--, Ge(ct.top, ct.vh);
  }
  function Te(w, T, L) {
    w.sharp?.remove(), w.sharp = L, w.coming = null, w.img.after(L), Ee.delete(T), Ee.set(T, { img: L, edge: w.edge }), Ee.size > Q_ && Ee.delete(Ee.keys().next().value);
  }
  function Me(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Qe(w) {
    w.sharp?.remove(), Me(w), w.sharp = null, w.edge = 0;
  }
  function We(w) {
    const T = pn.get(w), L = r[Number(w.dataset.index)];
    if (!L || !T.thumbed) return;
    const H = !T.sharp && w.classList.contains("backed") && d?.clear(L.s) && _e(L, T);
    w.classList.toggle("loaded", !H);
  }
  let tt = null, it = 0;
  function kt(w, T) {
    if (!d) return;
    const L = Re === 0;
    if (clearTimeout(it), L || (it = setTimeout(() => {
      !U || He || (Re = 0, kt(X(), window.innerHeight));
    }, bo)), tt && tt.tall === M && tt.still === L && tt.count === s.length && Math.abs(tt.top - w) < T / 4) return;
    tt = { top: w, tall: M, still: L, count: s.length };
    const Q = $ ? -1 : 1, ge = w + T / 2 + Re * Ic * Q, [ye, Fe] = $ ? [Dc, Fc] : [Fc, Dc], lt = Nn(s, ge - T * (0.5 + ye), ge + T * (0.5 + Fe));
    if (!lt) return d.want([]);
    const rt = [];
    for (let Gt = lt[0]; Gt <= lt[1]; Gt++) {
      const ea = s[Gt], ta = (ea.top + ea.height / 2 - ge) * Q;
      rt.push({ row: ea, away: ta < 0 ? -ta * 2 : ta });
    }
    rt.sort((Gt, ea) => Gt.away - ea.away);
    const zt = [];
    for (const { row: Gt } of rt)
      for (const { index: ea, w: ta } of ir(Gt, r, x, g))
        (Kl(Math.max(ta, Gt.height) * devicePixelRatio) || L && zt.length < sb) && zt.push(r[ea].s);
    d.want(zt);
  }
  const Ne = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ke = 0;
  function he(w = X()) {
    if (clearTimeout(Ke), Ke = 0, g === "plain" || !U || !d) return;
    const T = window.innerHeight, L = w - T / 2, H = Nn(s, L, L + T * 2);
    if (H)
      for (let Q = s[H[0]].from; Q < s[H[1]].to; Q++) {
        const ge = pn.get(l.get(Q));
        if (!ge || ge.asked || (ge.asked = !0, !ge.frames.length)) continue;
        const ye = l.get(Q).classList.contains("backed");
        qe(ge, Re === 0 && !ge.kept && !ye && et.has(Q));
      }
  }
  let pe = 0, Ae = 0, Re = 0, ct = { top: 0, vh: window.innerHeight };
  function ut({ top: w, vh: T }) {
    Re < _o ? (he(w), Ge(w, T)) : (d || Ge(w, T), clearTimeout(Ke), Ke = setTimeout(() => {
      Re = 0, he(), Ge();
    }, bo));
  }
  function Et(w, T, L, H, Q, ge) {
    let ye = l.get(w);
    const Fe = r[w];
    if (Ue.delete(w)) {
      const lt = pn.get(ye);
      lt.w = H, lt.h = Q, lt.deck?.resize(H, Q), ye.classList.contains("loaded") || u.push(w);
    }
    if (!ye) {
      const lt = Vs(g, Fe);
      ye = Se(lt.length > 0), ye.dataset.index = String(w);
      const rt = pn.get(ye).img;
      xe(ye, Fe, lt, H, Q, ge), rt.fetchPriority = ge ? "high" : "low", ye.classList.remove("loaded", "missing"), rt.src = vs(Fe.s), rt.complete && rt.naturalWidth && (pn.get(ye).thumbed = !0, ye.classList.add("loaded"));
      const zt = d?.has(Fe.s) ?? !1;
      ye.classList.toggle("backed", zt);
      const Gt = _e(Fe, pn.get(ye)) ? Ee.get(Fe.s) : null;
      Gt && !Gt.img.isConnected && Gt.edge >= qr(Math.max(H, Q) * devicePixelRatio) && (pn.get(ye).edge = Gt.edge, Te(pn.get(ye), Fe.s, Gt.img)), zt || u.push(w), a.fill && a.fill(ye, Fe), te(ye), ye.isConnected || t.appendChild(ye), l.set(w, ye);
    }
    pn.get(ye).y = L, ye.style.width = H + "px", ye.style.height = Q + "px", ye.style.transform = "translate(" + T + "px," + L + "px)";
  }
  function te(w) {
    pn.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function oe(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Le(w, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (pn.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ie() {
    D = 0;
    const w = performance.now() + K_, T = [];
    for (const H of u) {
      const Q = l.get(H);
      Q && !Q.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, Q) => Number(et.has(Q)) - Number(et.has(H)));
    let L = 0;
    for (; L < T.length && performance.now() < w; ) {
      const H = T[L++];
      Le(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(L)) u.push(H);
    u.length && (D = requestAnimationFrame(Ie));
  }
  const ot = /* @__PURE__ */ new Map(), ft = [];
  let je = "";
  function W(w, T) {
    const L = o.length ? Nn(o, w - T, w + T * 2) : null, H = L ? L.join() : "";
    if (H !== je) {
      je = H;
      for (const [Q, ge] of ot)
        L && Q >= L[0] && Q <= L[1] || (ot.delete(Q), ge.remove(), ft.push(ge));
      for (let Q = L?.[0] ?? 0; L && Q <= L[1]; Q++) {
        if (ot.has(Q)) continue;
        const ge = o[Q], ye = ft.pop() ?? a.makeHead();
        ye.dataset.head = String(Q), we(ye, ge), t.appendChild(ye), ot.set(Q, ye);
      }
    }
  }
  function we(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, Ye(T.at));
  }
  function De() {
    for (const w of ot.values())
      w.remove(), ft.push(w);
    ot.clear(), o.length = 0, je = "";
  }
  function Ye(w) {
    const T = sr(r, w, m);
    let L = w + 1;
    for (; L < r.length && sr(r, L, m) === T; ) L++;
    return r.slice(w, L);
  }
  let $e = 0;
  const Ue = /* @__PURE__ */ new Set(), et = /* @__PURE__ */ new Set();
  let gt = 0, Oe = 0;
  function nt(w, T, L) {
    cancelAnimationFrame(gt), gt = 0;
    const H = L ? 1 / 0 : performance.now() + U_, Q = s[w[0]].from, ge = s[w[1]].to, ye = [];
    for (const Xt of l.keys()) (Xt < Q || Xt >= ge) && ye.push(Xt);
    const Fe = [];
    for (let Xt = w[0]; Xt <= w[1]; Xt++) Fe.push(Xt);
    const lt = window.innerHeight, rt = (Xt) => Xt.top < T + lt && Xt.top + Xt.height > T, zt = (Xt) => rt(Xt) ? 0 : Xt.top < T === $ ? 1 : 2;
    Fe.sort((Xt, Rn) => zt(s[Xt]) - zt(s[Rn]) || ($ ? Rn - Xt : Xt - Rn)), et.clear();
    for (const Xt of Fe) {
      if (!rt(s[Xt])) break;
      for (let Rn = s[Xt].from; Rn < s[Xt].to; Rn++) et.add(Rn);
    }
    let Gt = !1, ea = 0;
    const ta = !St(T, lt);
    for (const Xt of Fe) {
      const Rn = s[Xt];
      if (!(!Ue.size && l.has(Rn.from) && l.has(Rn.to - 1))) {
        if (!(ta && rt(Rn)) && H < 1 / 0 && (Gt = ea++ >= Y_ || performance.now() > H))
          break;
        for (let Ls = Rn.from; Ls < Rn.to && ye.length; Ls++) {
          const Ns = ye.pop();
          Pe(Ns, l.get(Ns), !0);
        }
        bt(Rn, rt(Rn));
      }
    }
    for (const Xt of c) Xt.remove();
    for (i.push(...c.splice(0)); ye.length && !(Gt ||= performance.now() > H); ) {
      const Xt = ye.pop();
      Pe(Xt, l.get(Xt));
    }
    Gt && (gt = requestAnimationFrame(() => le())), u.length && !D && (D = requestAnimationFrame(Ie));
  }
  function bt(w, T) {
    for (const L of ir(w, r, x, g))
      Et(L.index, L.x, w.top + L.dy, L.w, w.height - L.dy, T);
  }
  function le(w = !1) {
    if (!U || He) return;
    const T = window.innerHeight, L = window.scrollY, H = L - t.offsetTop, Q = performance.now();
    if (ct = { top: H, vh: T }, L !== pe) {
      $ = L > 0 && L < pe;
      const rt = Math.max(1, Q - Ae);
      Re += (Math.abs(L - pe) / rt - Re) * (1 - Math.exp(-rt / X_)), pe = ce = L, Ae = Q;
    } else Q - Ae >= bo && (Re = 0);
    d?.paint({
      rows: s,
      items: r,
      width: x,
      look: g,
      top: H,
      upward: $,
      vh: T,
      whole: R,
      between: (rt, zt) => Nn(s, rt, zt)
    }), kt(H, T), W(H, T);
    const ge = St(H, T), ye = ge ? Oc : $ ? yl : Cc, Fe = ge ? Oc : $ ? Cc : yl, lt = Nn(s, H - T * ye, H + T * (1 + Fe));
    if (lt) {
      if (L !== $e && ($e = L, dn = $ ? Math.max(0, s[lt[0]].from - q_) : s[lt[0]].from), clearTimeout(Oe), !w && Re >= _o && ge) {
        clearTimeout(Ke), Oe = setTimeout(le, bo);
        return;
      }
      Re && ht(lt, T), nt(lt, H, w), Xe(lt, T), Re || ht(lt, T), ut(ct);
    }
  }
  const ke = /* @__PURE__ */ new Map();
  function Xe(w, T) {
    if (d || !a.readAhead || Re < _o) return;
    const L = $ ? -1 : 1, H = Math.min(Re * $_, T * eb), Q = s[$ ? w[0] : w[1]];
    for (let ge = ($ ? w[0] : w[1]) + L; s[ge] && !(Math.abs(s[ge].top - Q.top) > H); ge += L)
      for (let ye = s[ge].from; ye < s[ge].to; ye++) {
        const { s: Fe } = r[ye];
        if (ke.has(Fe)) continue;
        const lt = new Image();
        lt.fetchPriority = "low", lt.src = vs(Fe), ke.set(Fe, lt);
      }
    for (const [ge, ye] of ke) {
      if (ke.size <= tb) break;
      ye.complete || ye.removeAttribute("src"), ke.delete(ge);
    }
  }
  let Je = -1;
  function at(w) {
    const T = w - w % ds;
    return r.slice(T, T + ds).flatMap((L) => Vs(g, L).map(({ s: H }) => H));
  }
  function ht(w, T) {
    if (d || !a.readAhead || g === "plain") return;
    const L = $ ? w[0] : w[1];
    if (L === Je) return;
    Je = L;
    const H = (rt) => {
      const [zt, Gt] = Nn(s, ct.top - T * rt, ct.top + T * (1 + rt)) ?? w;
      return [Math.floor(s[zt].from / ds), Math.ceil(s[Gt].to / ds)];
    }, [Q, ge] = H(nb), ye = H(ab), Fe = Math.floor(s[L].from / ds), lt = [];
    for (let rt = Q; rt < ge; rt++) {
      const zt = (rt - Fe) * ($ ? -1 : 1);
      lt.push({ k: rt, away: zt < 0 ? -zt * 2 : zt, close: rt >= ye[0] && rt < ye[1] });
    }
    lt.sort((rt, zt) => rt.away - zt.away), lt.length = Math.min(lt.length, rb), v.ahead(lt.map(({ k: rt, close: zt }) => ({ list: at(rt * ds), close: zt })), Re > 0);
  }
  function St(w, T) {
    const L = d && Nn(s, w, w + T);
    if (!L) return !1;
    const H = s[L[0]].from, Q = s[L[1]].to;
    let ge = 0;
    for (let ye = H; ye < Q; ye++) d.has(r[ye].s) || ge++;
    return ge <= (Q - H) * 0.1;
  }
  function Tt(w = X()) {
    return x <= 0 || !U ? !1 : R - (w + window.innerHeight) < Pc;
  }
  function _t() {
    return a.readAhead && U && x > 0 && !N && r.length < B_;
  }
  function dt() {
    _t() ? pt(!0) : d ? d.load() : wt();
  }
  function wt() {
    for (let w = 0; w < zc; w++) hr();
  }
  let vt = Promise.resolve();
  function pt(w = !1) {
    return I || N || be || (I = !0, vt = nn(w)), vt;
  }
  function jt(w) {
    typeof w.stacks == "number" ? (j = w.stacks, A = typeof w.total == "number" ? w.total : null, O = w.stacked ?? null) : typeof w.total == "number" && (j = w.total);
  }
  function Wt(w, T) {
    for (const L of w.photos) r.push(L);
    C = w.next, N = C === null, jt(w), Y(N), d?.spoil(), le(), d?.load(), K({ loading: !T, count: r.length, exhausted: N, total: j, tiles: A, stacked: O });
  }
  async function Qt() {
    const w = P, T = ie;
    let L = !1;
    K({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (w !== P) return;
      const Q = [];
      To(Q, H.photos, 0, x, H.next === null, g, T.order, T.beside, M);
      const ge = Q.findIndex((Fe) => Fe.top > window.innerHeight - t.offsetTop), ye = H.photos.slice(0, Q[ge < 0 ? Q.length - 1 : ge]?.to ?? 0);
      if (await ln(ye, T.pictures), w !== P) return;
      Dt(T.order, T.beside), Wt(H, !1);
    } catch (H) {
      if (L = !0, w !== P) return;
      Dt(T.order, T.beside), K({ error: String(H) });
    } finally {
      w === P && (I = !1, K({ loading: !1, count: r.length, exhausted: N, total: j, tiles: A, stacked: O }), !L && !N && Tt() ? pt() : L || dt());
    }
  }
  function ln(w, T) {
    const L = w.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const Q = new Image();
      return T.push(Q), Q.fetchPriority = "high", Q.src = vs(H), Q.decode().catch(() => {
      });
    });
    return d || L.push(v.ready(w.flatMap((H) => Vs(g, H).map(({ s: Q }) => Q)))), Promise.race([Promise.all(L), new Promise((H) => setTimeout(H, H_))]);
  }
  function Dt(w, T) {
    ie = null, za(), m = w, b = T;
    for (const [L, H] of Array.from(l)) Pe(L, H);
    v.ahead([]), Je = -1, r.length = 0, s.length = 0, De(), u.length = 0, h = 0, R = 0, $n = pa = null, C = null, j = null, A = null, O = null, N = !1, t.style.height = "0px", d?.spoil(), ce = 0, U && window.scrollTo(0, 0);
  }
  async function nn(w) {
    const T = P;
    let L = !1;
    K({ loading: !w, count: r.length, exhausted: N, total: j, tiles: A, stacked: O });
    try {
      do {
        const H = await a.fetchPage(C);
        if (T !== P) return;
        Wt(H, w);
      } while (!N && Tt());
    } catch (H) {
      L = !0, T === P && K({ error: String(H) });
    } finally {
      T === P && (I = !1, K({ loading: !1, count: r.length, exhausted: N, total: j, tiles: A, stacked: O }), L || dt());
    }
  }
  const Bn = /* @__PURE__ */ new Set();
  let Ut = 0, dn = 0;
  function Wn(w) {
    for (let T = 0; T < r.length; T++) {
      dn >= r.length && (dn = 0);
      const L = w(r[dn]);
      if (L) return L;
      dn++;
    }
    return null;
  }
  const Pa = () => Wn(({ s: w }) => Bn.has(w) || d?.has(w) ? null : w);
  function ga(w) {
    const T = /* @__PURE__ */ new Set(), L = ({ s: ge }) => !T.has(ge) && !d.asked(ge), H = (ge) => L(ge) ? ge.s : null, Q = (ge) => Vs(g, ge).find(L)?.s;
    for (const ge of [H, Q])
      for (let ye; T.size < w && (ye = Wn(ge)); ) T.add(ye);
    return [...T];
  }
  async function hr() {
    if (!a.readAhead || a.sparing || Ut >= zc) return;
    Ut++;
    let w = 0;
    for (let T; U && !I && w < 3 && (T = Pa()) !== null; ) {
      Bn.add(T);
      try {
        await (await fetch(vs(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Bn.delete(T), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    Ut--;
  }
  let Kn = 0;
  function vr() {
    U && (ce = window.scrollY, !Kn && (Kn = requestAnimationFrame(() => {
      Kn = 0;
      const w = X();
      le(), Zt && Gn(), Tt(w) && pt();
    })));
  }
  let $n = null;
  function Or() {
    const w = Nn(s, X(), X() + window.innerHeight), T = [];
    if (w)
      for (const L of s.slice(w[0], w[1] + 1))
        for (let H = L.from; H < L.to; H++)
          T.push({ id: r[H].id, at: H, offset: L.top - X() });
    return T;
  }
  function gr() {
    if ($n?.y === window.scrollY) return [$n.anchor];
    const w = Or(), T = w.filter((L) => L.offset >= t.offsetTop);
    return T.length ? T : w;
  }
  function An(w, T = null) {
    za(), pa = tt = null;
    const L = T ?? Or(), H = !d && !w && g === S;
    S = g;
    for (const [Fe, lt] of Array.from(l))
      H && !lt.classList.contains("backed") ? Ue.add(Fe) : Pe(Fe, lt);
    s.length = 0, De(), u.length = 0, h = 0, R = 0, d?.spoil();
    const Q = L.find((Fe) => Fe.offset >= t.offsetTop) ?? L[0];
    let ge = $n && $n.y === window.scrollY ? $n.anchor : Q;
    if (w) {
      w();
      const Fe = new Map(r.flatMap((rt, zt) => (rt.m ?? [rt]).map((Gt) => [Gt.id, zt]))), lt = L.filter((rt) => Fe.has(rt.id)).map((rt) => ({ ...rt, at: Fe.get(rt.id), by: Math.abs(Fe.get(rt.id) - rt.at) }));
      ge = lt.reduce((rt, zt) => zt.by < rt.by ? zt : rt, lt[0]);
    }
    Y(N);
    const ye = ge && s.find((Fe) => Fe.to > ge.at);
    ye && window.scrollY > 0 ? (window.scrollTo(0, ye.top + t.offsetTop - ge.offset), $n = { anchor: ge, y: window.scrollY }) : $n = null, le(!0);
    for (const Fe of Ue) Pe(Fe, l.get(Fe));
    a.laid?.(), Tt() && pt();
  }
  let He = null, pa = null;
  const pr = () => U && d !== null && St(X(), window.innerHeight);
  function Cr(w, T) {
    const L = w.rows.find((H) => H.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : L.top + L.height / 2, w;
  }
  function mr(w) {
    const T = -_r(w), L = Nn(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = w.rows[L[0]], { to: Q } = w.rows[L[1]];
    return (ge) => D_(sa(ge).rows, H, Q);
  }
  function sa(w) {
    let T = He.views.get(w);
    if (T) return T;
    T = w === He.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= To(T.rows, r, 0, x, N, g, m, b, w);
    const L = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: x, look: g, whole: L.top + L.height + kn }), He.views.set(w, Cr(T, He.anchor)), T;
  }
  function Ga() {
    const w = window.scrollY;
    if (!He && pa?.y === w) return pa.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [L] = Nn(s, X() + T, X() + T), H = (ge) => Math.abs(ge.x + ge.w / 2 - x / 2), { index: Q } = ir(s[L], r, x, g).reduce((ge, ye) => H(ye) < H(ge) ? ye : ge);
    return { at: Q, y: s[L].top + s[L].height / 2 - X() };
  }
  function Lr(w) {
    const T = performance.now();
    if (!He) {
      const L = Ga(), H = t.offsetTop;
      He = {
        began: M,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: L,
        size: M,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: H,
        foot: document.documentElement.scrollHeight - H - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Nr)
      }, He.a = sa(M), clearTimeout(Oe), clearTimeout(Ke), cancelAnimationFrame(gt);
    }
    He.dragged = T - He.since < Nc, He.since = T, k = w, M = bs(w);
  }
  const _r = (w) => N_({
    middle: w.middle,
    y: He.anchor.y,
    whole: w.whole,
    head: He.head,
    foot: N ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function es(w) {
    const T = He.dragged && w - He.since < Nc;
    let L = T ? k : M;
    if (He.b && !T) {
      const { a: { size: H }, b: { size: Q } } = He;
      if (L > Math.min(H, Q) && L < Math.max(H, Q)) {
        const ge = mr(He.a);
        L = Ac(ge(M), ge(H), ge(Q)) < 0.5 ? H : Q;
      }
    }
    for (Object.assign(He, C_(He, L, Math.min(40, w - He.then), T), { then: w }); ; ) {
      if (!He.b) {
        const { size: Q, a: ge } = He;
        if (Q === ge.size) return 0;
        const ye = Q > ge.size ? Math.max(Q, L) : Math.min(Q, L), Fe = Tc(ge.size, ye, T ? mr(ge) : null);
        if (Fe === null) return 0;
        He.b = sa(Fe);
      }
      const H = Ac(He.size, He.a.size, He.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function Nr() {
    const w = performance.now(), T = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - He.y) > T) {
      He.anchor = Ga();
      for (const zt of He.views.values()) Cr(zt, He.anchor);
      He.near = He.ahead = null;
    } else L !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (L - He.y) });
    He.y = L;
    const H = es(w), { a: Q } = He, ge = He.b ?? Q, ye = [Q, ge].map(_r), Fe = (zt) => zt?.a === Q && zt.b === ge && zt.spans.every(([Gt, ea], ta) => -ye[ta] >= Gt && T - ye[ta] <= ea);
    Fe(He.near) ? He.b && ns(T) : (He.near = Fe(He.ahead) ? He.ahead : ma(Q, ge, T), He.ahead = null, ts(He.near, T), as());
    const { near: lt } = He, rt = L - He.head;
    t.classList.add("zooming"), d.glide(lt, ye.map((zt, Gt) => zt + lt.down[Gt]), H, { width: x, top: rt, vh: T }), rs(ye, H, rt), !He.b && He.size === M && w - He.since > J_ ? Oa() : He.frame = requestAnimationFrame(Nr);
  }
  function ma(w, T, L) {
    const H = L * 0.4, Q = [w, T].map(_r).map((Fe) => [-Fe - H, L - Fe + H]), ge = I_(w, T, Q[0], Q[1]), ye = Ir(T, 1, ge);
    return w !== T && ye.push(...Ir(w, 0, ge)), { a: w, b: T, near: ge, items: r, look: g, down: Q.map(([Fe]) => Fe), spans: Q, signs: ye };
  }
  function ts(w, T) {
    const [{ down: L }, H] = [w, T / 2 + T * 0.4], Q = [];
    for (const { index: ge, a: ye, b: Fe } of w.near)
      Kl(Math.max(ye.w, ye.h, Fe.w, Fe.h) * devicePixelRatio) && Q.push({ s: r[ge].s, away: Math.abs(Fe.y + Fe.h / 2 - L[1] - H) });
    tt = null, d.want(Q.sort((ge, ye) => ge.away - ye.away).map(({ s: ge }) => ge));
  }
  function ns(w) {
    if (He.ahead) return;
    const { a: T, b: L } = He, H = L.size > T.size ? 1 / 0 : 0;
    let Q = !1;
    const ge = mr(L), ye = Tc(L.size, H, (Fe) => He.views.has(Fe) ? ge(Fe) : Q ? H : (Q = !0, ge(Fe)));
    ye !== null && !Q && (He.ahead = ma(L, sa(ye), w));
  }
  function as() {
    for (const { el: w } of He.signs) w.remove();
    He.signs = He.near.signs, t.append(...He.signs.map(({ el: w }) => w));
  }
  function Ir(w, T, L) {
    const H = /* @__PURE__ */ new Map();
    for (const lt of L)
      (T ? lt.only >= 0 : lt.only < 0) && H.set(lt.index, lt);
    const Q = [];
    if (!H.size) return Q;
    const ge = Math.max(...H.keys()), ye = Math.min(...H.keys()), Fe = w.rows.filter((lt) => lt.to > ye && lt.from <= ge);
    for (const lt of Fe.flatMap((rt) => hl(rt, r, x, g))) {
      const rt = H.get(lt.at);
      if (!rt) continue;
      const zt = a.makeHead();
      zt.classList.add("adrift"), we(zt, lt);
      const Gt = T ? rt.b : rt.a;
      Q.push({ el: zt, box: rt, right: lt.x - Gt.x, down: lt.top - Gt.top });
    }
    return Q;
  }
  function rs(w, T, L) {
    for (const { el: H, box: Q, right: ge, down: ye } of He.signs) {
      const Fe = Q.a.top + w[0], lt = Q.a.x + (Q.b.x - Q.a.x) * T + ge, rt = Fe + (Q.b.top + w[1] - Fe) * T + ye + L;
      H.style.transform = "translate(" + lt.toFixed(2) + "px," + rt.toFixed(2) + "px)", Q.only && (H.style.opacity = L_(Q.only, T).toFixed(3));
    }
  }
  function za() {
    if (He) {
      cancelAnimationFrame(He.frame);
      for (const { el: w } of He.signs) w.remove();
      He = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Oa() {
    const { a: w, anchor: T } = He, L = Math.round(He.head - _r(w));
    if (za(), w.rows !== s) {
      for (const [H, Q] of Array.from(l)) Pe(H, Q);
      De(), u.length = 0, s.length = 0;
      for (const H of w.rows) {
        s.push(H);
        for (const Q of hl(H, r, x, g)) o.push(Q);
      }
      h = w.packed, R = w.whole, Y(N);
    }
    if ($n = null, !U) {
      ce = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), pe = ce = window.scrollY, Ae = performance.now(), Re = 0, pa = { anchor: T, y: window.scrollY }, le(), a.laid?.(), Tt() && pt();
  }
  function _a() {
    He && (He.a = sa(M), Oa());
  }
  async function Cs() {
    const w = ++P;
    I = !0, K({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const Fe = Nn(s, X(), X() + window.innerHeight * (1 + yl));
      return Fe ? s[Fe[1]].to : 0;
    }, L = [], H = /* @__PURE__ */ new Map(), Q = () => {
      if (!be || window.scrollY <= 0) return L.length >= T();
      const Fe = gr(), lt = Fe.filter((rt) => H.has(rt.id)).map((rt) => H.get(rt.id));
      return lt.length * 2 > Fe.length && L.length >= Math.max(...lt) + 2 * Or().length;
    };
    let ge = null, ye = !1;
    try {
      do {
        const lt = await a.fetchPage(ge);
        if (w !== P) return;
        for (const rt of lt.photos) {
          if (be) for (const zt of rt.m ?? [rt]) H.set(zt.id, L.length);
          L.push(rt);
        }
        ge = lt.next, jt(lt);
      } while (ge !== null && !Q());
      const Fe = be ? gr() : null;
      be = !1, I = !1, C = ge, N = ge === null, An(() => {
        r.length = 0;
        for (const lt of L) r.push(lt);
      }, Fe);
    } catch (Fe) {
      ye = !0, w === P && K({ error: String(Fe) });
    } finally {
      w === P && (ye && (I = !1), K({ loading: !1, count: r.length, exhausted: N, total: j, tiles: A, stacked: O }), ye || dt());
    }
  }
  function Dr() {
    if (!U) return;
    const w = t.clientWidth;
    w === x || w <= 0 || (x = w, An());
  }
  let Xa = !1, Zt = null, ba = 0, Sn = null, wa = !1;
  function Ca(w, T) {
    const L = t.getBoundingClientRect();
    return { x: w - L.left, y: T - L.top };
  }
  function br(w) {
    Sn || (Sn = document.createElement("div"), Sn.className = "marquee", t.appendChild(Sn)), Sn.hidden = !1, Sn.style.width = w.right - w.left + "px", Sn.style.height = w.bottom - w.top + "px", Sn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function Gn() {
    if (!Zt) return;
    const { x: w, y: T } = Ca(Zt.cx, Zt.cy);
    if (!Zt.live) {
      if (Math.abs(w - Zt.ax) < Lc && Math.abs(T - Zt.ay) < Lc) return;
      Zt.live = !0, a.sweepStart(Zt.index === null ? null : r[Zt.index], Zt.index);
    }
    const L = {
      left: Math.min(Zt.ax, w),
      right: Math.max(Zt.ax, w),
      top: Math.min(Zt.ay, T),
      bottom: Math.max(Zt.ay, T)
    };
    br(L), a.sweepMove(vl(s, r, x, L, g).map((H) => r[H]));
  }
  function La(w) {
    if (_a(), wa = !1, !Xa || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: L } = Ca(w.clientX, w.clientY), Q = vl(s, r, x, { left: T, top: L, right: T, bottom: L }, g);
    Zt = {
      ax: T,
      ay: L,
      cx: w.clientX,
      cy: w.clientY,
      index: Q.length ? Q[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Va), window.addEventListener("pointerup", Xn), window.addEventListener("pointercancel", Xn);
  }
  function Va(w) {
    Zt && (Zt.cx = w.clientX, Zt.cy = w.clientY, !ba && (ba = requestAnimationFrame(() => {
      ba = 0, Gn();
    })));
  }
  function Xn(w) {
    if (!Zt) return;
    window.removeEventListener("pointermove", Va), window.removeEventListener("pointerup", Xn), window.removeEventListener("pointercancel", Xn), cancelAnimationFrame(ba), ba = 0, Zt.cx = w.clientX, Zt.cy = w.clientY, Gn();
    const T = Zt.live;
    Zt = null, Sn && (Sn.hidden = !0), T && (wa = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", La);
  function Z(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: L, y: H } = Ca(w.clientX, w.clientY), [Q] = vl(s, r, x, { left: L, top: H, right: L, bottom: H }, g);
    return Q === void 0 ? null : (le(!0), l.get(Q) ?? null);
  }
  function ze(w) {
    if (wa) {
      wa = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], w);
      return;
    }
    const L = Z(w);
    if (!L || !t.contains(L)) return;
    const H = Number(L.dataset.index), Q = r[H];
    Q && a.activate && a.activate(Q, w, L, H);
  }
  t.addEventListener("click", ze);
  let Be = null;
  const Mt = matchMedia("(prefers-reduced-motion: reduce)");
  function Pt(w) {
    const T = pn.get(w.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const L = w.type === "pointerover" && w.pointerType === "mouse" && !Mt.matches ? T?.deck : null;
    L !== Be && (Be?.open(!1), L?.open(!0), Be = L);
  }
  t.addEventListener("pointerover", Pt), t.addEventListener("pointerleave", Pt);
  const Kt = new MutationObserver(v.redraw);
  Kt.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function tn(w) {
    const T = a.menu && Z(w);
    if (!T) return;
    const L = Number(T.dataset.index);
    r[L] && a.menu(r[L], w, T, L);
  }
  t.addEventListener("contextmenu", tn), window.addEventListener("scroll", vr, { passive: !0 });
  let Ln = 0;
  const wr = new ResizeObserver(() => {
    clearTimeout(Ln), Ln = setTimeout(Dr, 100);
  });
  wr.observe(t);
  const Ja = new IntersectionObserver(
    (w) => {
      U && w.some((T) => T.isIntersecting) && pt();
    },
    { rootMargin: "0px 0px " + Pc + "px 0px" }
  );
  Ja.observe(n);
  let ya = 3, an = 0;
  function fn() {
    !a.readAhead || a.sparing || ya-- <= 0 || (tt = null, d = x_(t, {
      next: (w) => U ? ga(w) : [],
      colour: oe,
      arrived: () => {
        d.freshen() && le();
      },
      idle: wt,
      lost: () => {
        d = null, za(), An(), dt(), an = setTimeout(() => {
          fn(), dt();
        }, W_);
      }
    }));
  }
  return x = t.clientWidth, pt(), fn(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      P++, be = !1;
      for (const L of ie?.pictures ?? []) L.complete || L.removeAttribute("src");
      if (a.readAhead && r.length) {
        ie = { order: w, beside: T, pictures: [] }, I = !0, vt = Qt();
        return;
      }
      I = !1, Dt(w, T), le(), pt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== j && (j = T, ae(), K({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of ot) a.fillHead(T, o[w], Ye(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), te(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = k, L = m, H = b) {
      ie && (Object.assign(ie, { order: L, beside: H }), [L, H] = [m, b]);
      const Q = w === g && L === m && H === b;
      if (!(Q && T === k)) {
        if (Q && (He || pr())) {
          Lr(T);
          return;
        }
        g = w, k = T, M = bs(T), m = L, b = H, x = t.clientWidth, An(), dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== U && (U = w, _a(), clearTimeout(Ke), w && (window.scrollTo(0, ce), Dr(), le(!0), re ? this.refresh() : Tt() ? pt() : dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return re = !U, re ? Promise.resolve() : (ie ? this.reset(ie.order, ie.beside) : vt = Cs(), vt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return be = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (H) => H.id === w || H.m?.some((Q) => Q.id === w);
      let L = 0;
      for (; ; ) {
        for (; L < r.length; L++) if (T(r[L])) return L;
        if (N) return -1;
        const H = r.length;
        if (await pt(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      He && (_a(), le(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), V_));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (_a(); w >= h && !N; ) {
        const Q = h;
        if (await pt(), h === Q) break;
      }
      const T = s.find((Q) => Q.to > w);
      if (!T) return null;
      const L = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - L)), le(!0);
      const H = l.get(w);
      return H ? { item: r[w], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: _a,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Xa = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = P, L = sr(r, w, m);
      let H = w;
      for (; H > 0 && sr(r, H - 1, m) === L; ) H--;
      for (; ; ) {
        const Q = Ye(H), ge = r.length;
        if (N || H + Q.length < ge - wi) return { from: H, day: L, items: Q };
        if (await pt(), T !== P || r.length === ge) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      P++, U = !1, t.removeEventListener("click", ze), t.removeEventListener("pointerover", Pt), t.removeEventListener("pointerleave", Pt), Kt.disconnect(), v.destroy(), t.removeEventListener("contextmenu", tn), clearTimeout(Ke), t.removeEventListener("pointerdown", La), window.removeEventListener("pointermove", Va), window.removeEventListener("pointerup", Xn), window.removeEventListener("pointercancel", Xn), window.removeEventListener("scroll", vr), wr.disconnect(), Ja.disconnect(), clearTimeout(Ln), clearTimeout(Oe), clearTimeout(an), cancelAnimationFrame(gt), cancelAnimationFrame(D), za(), d?.destroy(), cancelAnimationFrame(ba), Sn?.remove();
    }
  };
}
var cb = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function jc(t, n) {
  Ct(n, !0);
  let a = ne(n, "key", 3, ""), r = ne(n, "grouped", 3, ""), s = ne(n, "total", 3, null), o = ne(n, "triage", 3, !1), l = ne(n, "look", 3, "plain"), i = ne(n, "tall", 3, Os), c = ne(n, "active", 3, !0), u = ne(n, "dated", 3, null), d = ne(n, "dates", 3, "above"), v = ne(n, "excludedDirs", 19, () => []), h = ne(n, "selecting", 3, !1), g = ne(n, "selectedKeys", 19, () => []), S = ne(n, "onActivate", 3, () => {
  }), m = ne(n, "onMenu", 3, null), b = ne(n, "onDay", 3, () => {
  }), k = ne(n, "onOverride", 3, async () => null), M = ne(n, "onExcludeFolder", 3, () => {
  }), R = ne(n, "onState", 3, () => {
  }), C = ne(n, "onSweepStart", 3, () => {
  }), j = ne(n, "onSweepMove", 3, () => {
  }), A = ne(n, "onSweepEnd", 3, () => {
  }), O = /* @__PURE__ */ V(null), N = /* @__PURE__ */ V(null), I = /* @__PURE__ */ V(null), x = null, P = "", D = "";
  const K = /* @__PURE__ */ q(() => new Set(g())), U = { null: "exclude", exclude: "include", include: "clear" };
  function ce(W) {
    const we = W.toLowerCase().startsWith(Ts.toLowerCase()) ? W.slice(Ts.length + 1) : W;
    return we.length > 64 ? "…" + we.slice(-64) : we;
  }
  function $(W) {
    const we = document.createElement("div");
    we.className = "tile-path", W.appendChild(we);
    const De = document.createElement("button");
    De.className = "chip", De.type = "button", W.appendChild(De);
    const Ye = document.createElement("button");
    Ye.className = "dirchip", Ye.type = "button", Ye.textContent = "Exclude folder", W.appendChild(Ye);
  }
  function re(W, we) {
    const De = W.querySelector(".tile-path");
    De && (De.textContent = we.p ? ce(we.p) : "");
    const Ye = W.querySelector(".dirchip");
    if (Ye) {
      const Ue = ed(we.p ?? ""), et = Ue !== "" && _i(v(), Ue);
      Ye.hidden = Ue === "", Ye.disabled = et, Ye.dataset.state = et ? "exclude" : "none", Ye.title = et ? `Already excluded: ${Ue}` : `Exclude everything in ${Ue}, subfolders too`;
    }
    const $e = W.querySelector(".chip");
    $e && ($e.dataset.state = we.o || "none", $e.textContent = we.o === "exclude" ? "Excluded" : we.o === "include" ? "Kept" : "Exclude this file", $e.title = we.o === "exclude" ? "You excluded this file. Click to keep it" : we.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ie = /* @__PURE__ */ q(() => d() === "off" ? null : u()), be = /* @__PURE__ */ q(() => d() === "beside"), Y = X0();
  let ee = !0, ae = !1;
  function X() {
    if (ee && e(O).clientWidth > 0) {
      const W = bs(i());
      Y.update(x.itemsBetween(0, 1 / 0), e(O).clientWidth, l(), ae, e(ie), e(be), W), ee = !1;
    }
    return Y;
  }
  const Se = (W) => c() ? X().dayAt(W) : void 0;
  let Pe = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ue() {
    ee = !0, e(ie) && requestIdleCallback(() => {
      e(O) && e(ie) && _(Pe, X() && ae ? Y.months() : []);
    });
  }
  let ve = null;
  function xe(W) {
    const we = W.target.closest(".tile");
    if (!we || W.ctrlKey || W.altKey || W.metaKey) return;
    const De = Number(we.dataset.index);
    if (W.key === "Tab" && W.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (W.key === "Enter" || W.key === " " && h()) {
      W.preventDefault(), W.repeat || S()(x.at(De).item, we, De, W.shiftKey);
      return;
    }
    const Ye = X().step(De, W.key, window.innerHeight - e(O).offsetTop, ve);
    Ye && (W.preventDefault(), ve = Ye.goal, Ye.at !== De && qe(Ye.at));
  }
  async function qe(W) {
    me(W), x.at(W).tile || await x.walkTo(W), x.focus(W);
  }
  function me(W) {
    const { top: we, height: De, lead: Ye } = Y.rowOf(W), $e = we - Ye, Ue = De + Ye, et = h() ? 78 : 14, gt = $e + Ue + e(O).offsetTop + et - window.innerHeight;
    window.scrollY > $e ? window.scrollTo(0, $e) : window.scrollY < gt && window.scrollTo(0, gt);
  }
  function Ee() {
    x.finishZoom();
    const W = X().firstBelow(window.scrollY);
    W >= 0 && qe(W);
  }
  function se(W) {
    const we = W.target.closest(".tile"), De = we && x.at(Number(we.dataset.index)).item;
    if (!De) return;
    const Ye = De.d ? lr(De.d) : "No date";
    we.setAttribute("role", "button"), we.setAttribute("aria-label", De.n > 1 ? `${Ye}, stack of ${De.n}` : Ye);
  }
  function _e() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Ee), e(O).addEventListener("keydown", xe), e(O).addEventListener("pointerdown", () => ve = null), e(O).addEventListener("focusin", se);
  }
  function Ge(W) {
    const we = document.createElement("span");
    we.className = "tick", W.appendChild(we);
  }
  function st(W, we) {
    W.dataset.selected = e(K).has(qo(we)) ? "on" : "off";
  }
  function Te() {
    const W = document.createElement("div");
    W.className = "day", W.setAttribute("role", "heading"), W.setAttribute("aria-level", "2");
    const we = document.createElement("button");
    we.type = "button", we.className = "day-name", we.tabIndex = -1;
    const De = document.createElement("button");
    return De.type = "button", De.className = "day-all", De.tabIndex = -1, W.append(we, De), W;
  }
  function Me(W, we, De, Ye) {
    const $e = Bh(we, De);
    W.replaceChildren(...["date", "weekday", "month", "year"].map((Ue) => {
      const et = document.createElement("span");
      return et.className = Ue, et.textContent = $e[Ue], et;
    })), W.classList.toggle("first", De), W.classList.toggle("leads", Ye);
  }
  function Qe(W, { day: we, month: De, w: Ye, beside: $e, leads: Ue }, et) {
    W.classList.toggle("beside", $e === !0);
    const [gt, Oe] = W.children;
    $e ? Me(gt, we, De, Ue) : gt.replaceChildren(...Hh(we, De, Ye).flatMap(([ke, Xe], Je) => {
      const at = document.createElement("strong");
      return at.textContent = ke, [Je ? " · " : "", at, Xe && " " + Xe];
    }));
    const nt = we ? lr(we) : "No date";
    gt.title = h() || !we ? "" : `See only ${nt}`;
    const bt = h() ? et.filter((ke) => e(K).has(qo(ke))).length : 0, le = bt ? bt === et.length ? "all" : "some" : "none";
    Oe.dataset.state = le, Oe.title = le === "all" ? "Deselect the whole day" : "Select the whole day", Oe.setAttribute("aria-label", `Select the whole day, ${nt}`), Oe.setAttribute("aria-pressed", le === "some" ? "mixed" : String(le === "all"));
  }
  vn(() => (x = ib(e(O), e(N), {
    fetchPage: (W) => n.fetchPage(W),
    thumbHash: gi,
    average: zv,
    readAhead: !o(),
    sparing: _n,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? $ : Ge,
    fill: o() ? re : st,
    look: hn(() => l()),
    tall: hn(() => i()),
    order: hn(() => e(ie)),
    beside: hn(() => e(be)),
    makeHead: Te,
    fillHead: Qe,
    head: ({ day: W, at: we }, De) => {
      De.target.closest(".day-all, .day-name") && b()(W, we);
    },
    laid: ue,
    menu: m() ? (W, we, De, Ye) => {
      we.preventDefault(), m()(W, De, Ye, we.clientX, we.clientY);
    } : null,
    onState: (W) => {
      ae = W.exhausted ?? ae, ue(), R()(W);
    },
    sweepStart: (W, we) => C()(W, we),
    sweepMove: (W) => j()(W),
    sweepEnd: () => A()(),
    activate: async (W, we, De, Ye) => {
      if (we.target.closest(".dirchip")) {
        M()(W);
        return;
      }
      if (!we.target.closest(".chip")) {
        S()(W, De, Ye, we.shiftKey);
        return;
      }
      const $e = U[W.o ?? "null"];
      W.o = await k()(W, $e), re(De, W);
    }
  }), P = a(), D = r(), x.setSweeping(h()), x.setActive(c()), o() || _e(), () => x?.destroy())), At(() => {
    x?.setSweeping(h());
  }), At(() => {
    const W = a(), we = r(), De = s(), Ye = c(), $e = l(), Ue = i(), et = e(ie), gt = e(be);
    x && (x.setActive(Ye), Ye && (ee = !0, W !== P ? (P = W, _(Pe, []), x.setLook($e, Ue), x.reset(et, gt)) : (x.setLook($e, Ue, et, gt), we !== D && x.regroup()), D = we, De !== null && x.setTotal(De)));
  });
  function We() {
    x?.finishZoom();
  }
  function tt(W) {
    return x?.walkTo(W);
  }
  function it() {
    return x?.refresh();
  }
  function kt(W) {
    return x?.at(W);
  }
  function Ne(W) {
    x?.focus(W);
  }
  async function Ke(W) {
    return await x?.indexOf(W) ?? -1;
  }
  function he(W) {
    x?.flash(W);
  }
  function pe(W, we) {
    return x?.itemsBetween(W, we) ?? [];
  }
  async function Ae(W) {
    return await x?.dayAround(W) ?? { from: W, day: null, items: [] };
  }
  let Re = "";
  At(() => {
    const W = v().join(`
`);
    !x || W === Re || (Re = W, x.refill());
  });
  let ct = null, ut = !1;
  At(() => {
    const W = g(), we = h();
    !x || W === ct && we === ut || (ct = W, ut = we, x.refill());
  });
  var Et = {
    finishZoom: We,
    walkTo: tt,
    refresh: it,
    tileAt: kt,
    focusTile: Ne,
    indexOf: Ke,
    flash: he,
    itemsBetween: pe,
    dayAround: Ae
  }, te = cb();
  Rt("resize", on, () => ee = !0);
  var oe = Ze(te);
  {
    var Le = (W) => {
      {
        let we = /* @__PURE__ */ q(() => !c());
        e_(W, {
          dayAt: Se,
          get months() {
            return e(Pe);
          },
          get hidden() {
            return e(we);
          }
        });
      }
    };
    G(oe, (W) => {
      e(ie) && W(Le);
    });
  }
  var Ie = p(oe, 2);
  Dn(Ie, (W) => _(I, W), () => e(I));
  var ot = p(Ie, 2);
  let ft;
  var je = f(ot);
  return Dn(je, (W) => _(N, W), () => e(N)), Dn(ot, (W) => _(O, W), () => e(O)), F(() => {
    fe(Ie, "hidden", !c()), ft = Ve(ot, 1, "canvas", null, ft, { selecting: h() }), fe(ot, "hidden", !c());
  }), y(t, te), Lt(Et);
}
const wd = "photos.stack", Bc = { on: !0, level: null };
function ub(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...Bc };
  }
  return n === null || typeof n != "object" ? { ...Bc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function db() {
  return ub(localStorage.getItem(wd));
}
function Hc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(wd, JSON.stringify(a)), a;
}
function fb(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function xl(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var hb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), vb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), gb = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), pb = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), mb = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), _b = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), bb = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), wb = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), yb = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function xb(t, n) {
  Ct(n, !0);
  let a = ne(n, "rows", 19, () => []), r = ne(n, "rules", 19, () => []), s = ne(n, "root", 3, null), o = ne(n, "picked", 3, null), l = ne(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => n.screen.rule !== !1);
  function c(S) {
    const m = n.screen.id === 0 && r().find((b) => b.predicate === S.key)?.term;
    return m ? jo(m) : n.screen.label ? n.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((S) => [
    S.key,
    n.screen.rule === !1 ? null : td(r(), n.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Zn(), h = Ze(v);
  {
    var g = (S) => {
      var m = yb(), b = f(m), k = f(b), M = f(k);
      {
        var R = (I) => {
          var x = hb();
          y(I, x);
        };
        G(M, (I) => {
          e(i) && I(R);
        });
      }
      var C = p(M), j = f(C), A = p(C, 3);
      {
        var O = (I) => {
          var x = vb(), P = f(x);
          F(() => B(P, n.screen.heading[1])), y(I, x);
        };
        G(A, (I) => {
          n.screen.heading[1] && I(O);
        });
      }
      var N = p(b);
      xt(N, 21, a, Sa, (I, x, P) => {
        const D = /* @__PURE__ */ q(() => e(u).get(e(x).key));
        var K = wb();
        let U;
        var ce = f(K);
        {
          var $ = (me) => {
            const Ee = /* @__PURE__ */ q(() => l().has(e(x).key));
            var se = pb(), _e = f(se);
            let Ge;
            var st = f(_e);
            {
              var Te = (Me) => {
                var Qe = gb();
                y(Me, Qe);
              };
              G(st, (Me) => {
                e(Ee) && Me(Te);
              });
            }
            F(
              (Me) => {
                Ge = Ve(_e, 1, "check svelte-1v3p82v", null, Ge, { on: e(Ee) }), fe(_e, "aria-checked", e(Ee)), fe(_e, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => c(e(x))]
            ), J("click", _e, (Me) => {
              Me.stopPropagation(), n.oncheck(e(x), P, Me.shiftKey);
            }), y(me, se);
          };
          G(ce, (me) => {
            e(i) && me($);
          });
        }
        var re = p(ce), ie = f(re), be = f(ie);
        {
          var Y = (me) => {
            var Ee = mb(), se = f(Ee);
            F(() => {
              fe(Ee, "aria-label", d[e(D)]), fe(se, "d", e(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(me, Ee);
          };
          G(be, (me) => {
            e(D) && me(Y);
          });
        }
        var ee = p(ie, 2);
        {
          var ae = (me) => {
            var Ee = _b(), se = f(Ee);
            F(
              (_e) => {
                fe(Ee, "aria-pressed", o() === e(x).key), B(se, _e);
              },
              [() => c(e(x))]
            ), y(me, Ee);
          }, X = (me) => {
            var Ee = un();
            F((se) => B(Ee, se), [() => c(e(x))]), y(me, Ee);
          };
          G(ee, (me) => {
            n.screen.sheet !== !1 ? me(ae) : me(X, -1);
          });
        }
        var Se = p(re), Pe = f(Se), ue = p(Se), ve = f(ue), xe = p(ue);
        {
          var qe = (me) => {
            var Ee = bb(), se = f(Ee);
            F(() => B(se, e(x).detail ?? "")), y(me, Ee);
          };
          G(xe, (me) => {
            n.screen.heading[1] && me(qe);
          });
        }
        F(
          (me, Ee) => {
            U = Ve(K, 1, "svelte-1v3p82v", null, U, {
              picked: o() === e(x).key,
              clickable: n.screen.sheet !== !1
            }), Ve(ie, 1, `mark ${e(D) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(ie, "title", d[e(D)] ?? ""), B(Pe, me), B(ve, Ee);
          },
          [() => yt(e(x).paths), () => jn(e(x).bytes)]
        ), J("click", K, () => n.onpick(e(x))), y(I, K);
      }), F(() => B(j, n.screen.heading[0] ?? "")), y(S, m);
    };
    G(h, (S) => {
      a().length && S(g);
    });
  }
  y(t, v), Lt();
}
Ft(["click"]);
var kb = /* @__PURE__ */ Fn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Sb = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), Mb = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Eb = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function qc(t, n) {
  Ct(n, !0);
  let a = ne(n, "error", 3, !1), r = ne(n, "action", 3, null), s = ne(n, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  vn(() => (c(), i));
  var u = Eb();
  let d;
  var v = f(u);
  {
    var h = (R) => {
      var C = kb();
      y(R, C);
    };
    G(v, (R) => {
      a() && R(h);
    });
  }
  var g = p(v, 2), S = f(g), m = p(g, 2);
  {
    var b = (R) => {
      var C = Sb(), j = f(C);
      F(() => B(j, r().label)), J("click", C, () => {
        r().run(), s()();
      }), y(R, C);
    };
    G(m, (R) => {
      r() && R(b);
    });
  }
  var k = p(m, 2);
  {
    var M = (R) => {
      var C = Mb();
      J("click", C, () => s()()), y(R, C);
    };
    G(k, (R) => {
      a() && R(M);
    });
  }
  wn(u, (R) => yn?.(R)), F(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), B(S, n.text);
  }), Rt("pointerenter", u, i), Rt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Ra(1, u, () => Fo, () => ({ duration: 180 })), Ra(2, u, () => Fo, () => ({ duration: 120 })), y(t, u), Lt();
}
Ft(["focusin", "focusout", "click"]);
var Tb = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Ab = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), Rb = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), Pb = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), zb = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), Ob = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Cb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Lb = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), Nb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Ib = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Db = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Fb(t, n) {
  Ct(n, !0);
  let a = ne(n, "version", 3, 0), r = ne(n, "excludedDirs", 19, () => []), s = ne(n, "picked", 3, null), o = ne(n, "busy", 3, !1), l = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const M = await n.onload(k), R = new Map(e(l)), C = new Set(e(u));
    M ? (R.set(k, M), C.delete(k)) : C.add(k), _(l, R, !0), _(u, C, !0), _(c, new Set([...e(c)].filter((j) => j !== k)), !0);
  }
  function v(k) {
    if (e(i).has(k)) {
      _(i, new Set([...e(i)].filter((M) => M !== k)), !0);
      return;
    }
    _(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  At(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(n.root) || _(i, new Set(e(i)).add(n.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const g = /* @__PURE__ */ q(() => {
    const k = [], M = (A, O, N, I, x, P) => {
      const D = e(l).get(A), K = e(i).has(A);
      if (k.push({
        key: A,
        name: O,
        depth: N,
        paths: I,
        bytes: x,
        deeper: P,
        expanded: K,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: _i(r(), A)
      }), !(!K || !D))
        for (const U of D.children)
          M(U.path, U.name, N + 1, U.paths, U.bytes, U.deeper);
    }, R = e(l).get(n.root), C = R ? R.children.reduce((A, O) => A + O.paths, 0) + R.here.paths : 0, j = R ? R.children.reduce((A, O) => A + O.bytes, 0) + R.here.bytes : 0;
    return M(n.root, n.root, 0, C, j, !0), k;
  }), S = 8;
  var m = Db(), b = p(f(m), 2);
  xt(b, 17, () => e(g), (k) => k.key, (k, M) => {
    var R = Ib(), C = Ze(R);
    let j;
    var A = f(C);
    let O;
    var N = p(A, 2);
    {
      var I = (ue) => {
        var ve = Ab(), xe = f(ve);
        {
          var qe = (Ee) => {
            var se = un("…");
            y(Ee, se);
          }, me = (Ee) => {
            var se = Tb(), _e = f(se);
            F(() => fe(_e, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Ee, se);
          };
          G(xe, (Ee) => {
            e(M).loading ? Ee(qe) : Ee(me, -1);
          });
        }
        F(() => {
          fe(ve, "aria-expanded", e(M).expanded), fe(ve, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), fe(ve, "title", e(M).expanded ? "Close" : "Open");
        }), J("click", ve, () => v(e(M).key)), y(ue, ve);
      }, x = (ue) => {
        var ve = Rb();
        y(ue, ve);
      };
      G(N, (ue) => {
        e(M).deeper ? ue(I) : ue(x, -1);
      });
    }
    var P = p(N, 2);
    {
      var D = (ue) => {
        var ve = Pb(), xe = f(ve);
        F(() => B(xe, e(M).key)), y(ue, ve);
      }, K = (ue) => {
        var ve = zb(), xe = f(ve);
        F(() => {
          fe(ve, "title", `Show the kept files in ${e(M).key ?? ""}`), B(xe, e(M).name);
        }), J("click", ve, () => n.onpick(e(M))), y(ue, ve);
      };
      G(P, (ue) => {
        e(M).depth === 0 ? ue(D) : ue(K, -1);
      });
    }
    var U = p(P, 2), ce = f(U), $ = p(U, 2), re = f($), ie = p($, 2), be = f(ie);
    {
      var Y = (ue) => {
        var ve = Ob();
        F(() => {
          ve.disabled = o() || e(M).excluded, fe(ve, "aria-label", `Exclude ${e(M).name ?? ""}`), fe(ve, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), J("click", ve, () => n.onexclude(e(M))), y(ue, ve);
      };
      G(be, (ue) => {
        e(M).depth > 0 && ue(Y);
      });
    }
    var ee = p(C, 2);
    {
      var ae = (ue) => {
        var ve = Cb();
        let xe;
        F((qe) => xe = Ht(ve, "", xe, qe), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, S) * 11 + 24}px`
          })
        ]), y(ue, ve);
      }, X = (ue) => {
        var ve = Lb();
        let xe;
        var qe = f(ve);
        F(
          (me, Ee, se) => {
            xe = Ht(ve, "", xe, me), B(qe, `${Ee ?? ""} files directly inside · ${se ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, S) * 11 + 24}px`
            }),
            () => yt(e(M).here.paths),
            () => jn(e(M).here.bytes)
          ]
        ), y(ue, ve);
      };
      G(ee, (ue) => {
        e(M).expanded && e(M).failed ? ue(ae) : e(M).expanded && e(M).here && e(M).here.paths > 0 && ue(X, 1);
      });
    }
    var Se = p(ee, 2);
    {
      var Pe = (ue) => {
        var ve = Nb();
        let xe;
        F((qe) => xe = Ht(ve, "", xe, qe), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, S) * 11 + 24}px`
          })
        ]), y(ue, ve);
      };
      G(Se, (ue) => {
        e(M).truncated && ue(Pe);
      });
    }
    F(
      (ue, ve, xe) => {
        j = Ve(C, 1, "row svelte-pucy57", null, j, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), O = Ht(A, "", O, ue), B(ce, ve), B(re, xe);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, S) * 11}px` }),
        () => yt(e(M).paths),
        () => jn(e(M).bytes)
      ]
    ), y(k, R);
  }), y(t, m), Lt();
}
Ft(["click"]);
var jb = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), Bb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Hb = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), qb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Yb = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Ub = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), Wb = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Kb = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Gb(t, n) {
  Ct(n, !0);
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
  let i = /* @__PURE__ */ V(Bt(Xh())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Bt(pi())), v = /* @__PURE__ */ V(Bt(window.innerWidth));
  const h = (D) => e(d) === "light" ? D.light : D.dark, g = (D) => D in Yr ? Yr : rr, S = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, m = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  vn(() => {
    const D = localStorage.getItem(a);
    if (D)
      try {
        _(i, il(JSON.parse(D)), !0);
        return;
      } catch {
      }
    di();
  });
  function b(D) {
    _(i, il({ ...e(i), ...D }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(D) {
    _(i, il(D), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function M(D) {
    b({ [D]: g(D)[D] });
  }
  function R() {
    _(d, mi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(e(m)), _(u, !0);
  }
  var j = Kb();
  let A;
  var O = f(j), N = p(f(O), 4), I = f(N), x = p(O, 2);
  {
    var P = (D) => {
      var K = Wb();
      {
        const Ge = (Te, Me = Yt, Qe = Yt, We = Yt) => {
          var tt = jb();
          let it;
          F(() => {
            it = Ve(tt, 1, "undo svelte-1hh0fwb", null, it, { idle: !Qe() }), fe(tt, "aria-label", `Reset ${Me() ?? ""}`);
          }), J("click", tt, function(...kt) {
            We()?.apply(this, kt);
          }), y(Te, tt);
        };
        var U = p(f(K), 2);
        xt(U, 17, () => r, Sa, (Te, Me) => {
          var Qe = Hb(), We = f(Qe), tt = f(We), it = p(We, 2), kt = f(it), Ne = p(it, 2);
          xt(Ne, 17, () => e(Me).rows, Sa, (Ke, he) => {
            var pe = /* @__PURE__ */ q(() => Gr(e(he), 5));
            let Ae = () => e(pe)[0], Re = () => e(pe)[1], ct = () => e(pe)[2], ut = () => e(pe)[3], Et = () => e(pe)[4];
            const te = /* @__PURE__ */ q(() => e(i)[Ae()] !== g(Ae())[Ae()]), oe = /* @__PURE__ */ q(() => typeof ut() == "function" ? ut()(e(v)) : ut());
            var Le = Bb();
            let Ie;
            var ot = f(Le), ft = f(ot), je = p(ot, 2), W = p(je, 2), we = p(W, 2);
            Ge(we, Re, () => e(te), () => () => M(Ae())), F(() => {
              Ie = Ve(Le, 1, "row svelte-1hh0fwb", null, Ie, { moved: e(te) }), B(ft, Re()), fe(je, "min", ct()), fe(je, "max", e(oe)), fe(je, "step", Et()), fe(je, "aria-label", Re()), ar(je, e(i)[Ae()]), fe(W, "min", ct()), fe(W, "max", e(oe)), fe(W, "step", Et()), fe(W, "aria-label", `${Re() ?? ""} value`), ar(W, e(i)[Ae()]);
            }), J("input", je, (De) => b({ [Ae()]: Number(De.currentTarget.value) })), J("input", W, (De) => b({ [Ae()]: Number(De.currentTarget.value) })), y(Ke, Le);
          }), F(() => {
            B(tt, e(Me).title), B(kt, e(Me).note);
          }), y(Te, Qe);
        });
        var ce = p(U, 2), $ = f(ce), re = p(ce, 2), ie = f(re), be = p(re, 2);
        xt(be, 17, () => Gh, Sa, (Te, Me) => {
          const Qe = /* @__PURE__ */ q(() => h(e(Me))), We = /* @__PURE__ */ q(() => e(i)[e(Qe)]), tt = /* @__PURE__ */ q(() => e(Me).base[e(Qe)]);
          var it = Yb(), kt = f(it), Ne = f(kt), Ke = p(Ne), he = f(Ke), pe = p(kt, 2), Ae = f(pe), Re = p(pe, 2);
          xt(Re, 17, () => o, Sa, (te, oe) => {
            var Le = /* @__PURE__ */ q(() => Gr(e(oe), 3));
            let Ie = () => e(Le)[0], ot = () => e(Le)[1], ft = () => e(Le)[2];
            const je = /* @__PURE__ */ q(() => e(We)[Ie()] !== e(tt)[Ie()]);
            var W = qb();
            let we;
            var De = f(W), Ye = f(De), $e = p(De, 2), Ue = p($e, 2), et = p(Ue, 2);
            Ge(et, ot, () => e(je), () => () => b({
              [e(Qe)]: { ...e(We), [Ie()]: e(tt)[Ie()] }
            })), F(() => {
              we = Ve(W, 1, "row svelte-1hh0fwb", null, we, { moved: e(je) }), B(Ye, ot()), fe($e, "max", ft()), fe($e, "step", ft() === 1 ? 0.01 : 1), fe($e, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${ot() ?? ""}`), ar($e, e(We)[Ie()]), fe(Ue, "max", ft()), fe(Ue, "step", ft() === 1 ? 0.01 : 1), fe(Ue, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${ot() ?? ""} value`), ar(Ue, e(We)[Ie()]);
            }), J("input", $e, (gt) => b({
              [e(Qe)]: {
                ...e(We),
                [Ie()]: Number(gt.currentTarget.value)
              }
            })), J("input", Ue, (gt) => b({
              [e(Qe)]: {
                ...e(We),
                [Ie()]: Number(gt.currentTarget.value)
              }
            })), y(te, W);
          });
          var ct = p(Re, 2);
          let ut;
          var Et = f(ct);
          F(
            (te, oe) => {
              B(Ne, `${s[e(Me).dark].title ?? ""} `), B(he, e(d)), B(Ae, s[e(Me).dark].note), ut = Ht(ct, "", ut, te), B(Et, oe);
            },
            [
              () => ({ background: S(e(We)) }),
              () => S(e(We))
            ]
          ), y(Te, it);
        });
        var Y = p(be, 2), ee = p(f(Y), 4);
        let st;
        var ae = f(ee), X = f(ae), Se = p(ae, 2);
        Ge(Se, () => "Blur at the edge", () => e(i).blurEdge !== Yr.blurEdge, () => () => M("blurEdge"));
        var Pe = p(Y, 2), ue = p(f(Pe), 4);
        xt(ue, 21, () => l, Sa, (Te, Me) => {
          var Qe = /* @__PURE__ */ q(() => Gr(e(Me), 2));
          let We = () => e(Qe)[0], tt = () => e(Qe)[1];
          var it = Ub(), kt = f(it), Ne = f(kt), Ke = p(kt);
          F(() => {
            B(Ne, We()), B(Ke, ` — ${tt() ?? ""}`);
          }), y(Te, it);
        });
        var ve = p(Pe, 2), xe = p(f(ve), 4), qe = f(xe), me = p(qe, 2), Ee = p(me, 2), se = f(Ee), _e = p(xe, 2);
        F(() => {
          B($, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(ie, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), st = Ve(ee, 1, "row toggle svelte-1hh0fwb", null, st, { moved: e(i).blurEdge !== Yr.blurEdge }), vh(X, e(i).blurEdge), B(se, e(u) ? "Copied" : "Copy"), ar(_e, e(m));
        }), J("click", re, R), J("change", X, (Te) => b({ blurEdge: Te.currentTarget.checked })), J("click", qe, () => k(rr)), J("click", me, () => k(Yr)), J("click", Ee, C);
      }
      y(D, K);
    };
    G(x, (D) => {
      e(c) && D(P);
    });
  }
  F(() => {
    A = Ve(j, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), fe(N, "title", e(c) ? "Fold away" : "Open"), B(I, e(c) ? "–" : "+");
  }), Bu("innerWidth", (D) => _(v, D, !0)), J("click", N, () => _(c, !e(c))), y(t, j), Lt();
}
Ft(["click", "input", "change"]);
function kl(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var Xb = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Vb = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Jb = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Zb = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), Qb = /* @__PURE__ */ E("<h2> </h2>"), $b = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), ew = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), tw = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), nw = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), aw = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), rw = /* @__PURE__ */ E("<!> <!> <!>", 1), sw = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), ow = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), lw = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), iw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), cw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), uw = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), dw = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), fw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), hw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), vw = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), gw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), pw = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), mw = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function _w(t, n) {
  Ct(n, !0);
  const a = location.pathname === "/tune", r = new jg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? em : f1);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(Bt([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), v = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), S = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), b = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(!1), M = /* @__PURE__ */ V(!1), R = /* @__PURE__ */ V(!1), C = /* @__PURE__ */ V(!1), j = /* @__PURE__ */ V(Bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ V(null), O = /* @__PURE__ */ V(null), N = /* @__PURE__ */ V(null), I = /* @__PURE__ */ V(0);
  function x() {
    const z = new URLSearchParams(location.search).get("person");
    return !z || !/^[1-9][0-9]*$/.test(z) ? {} : (history.replaceState(null, "", location.pathname), { person: [z] });
  }
  let P = /* @__PURE__ */ V(null), D = /* @__PURE__ */ V(Bt(x())), K = /* @__PURE__ */ V("newest");
  const U = /* @__PURE__ */ q(() => e(K) === "newest" || e(K) === "oldest");
  let ce = /* @__PURE__ */ V(Bt(
    op()
    // how much each style counts in Best photos, remembered too
  ));
  const $ = /* @__PURE__ */ q(() => e(P)?.mix?.sorts.includes(e(K)) ? e(P).mix.groups : null);
  let re = /* @__PURE__ */ V(Bt(
    qh()
    // "above" their days, "beside" them, or "off"
  )), ie = /* @__PURE__ */ V(Bt(db())), be = /* @__PURE__ */ V(Bt(
    jp()
    // how large the photographs are drawn, remembered too
  )), Y = /* @__PURE__ */ V(null), ee = /* @__PURE__ */ V(null), ae = /* @__PURE__ */ V(null), X = /* @__PURE__ */ V(null), Se = /* @__PURE__ */ V(Bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Pe = /* @__PURE__ */ q(() => e(ae) ? e(X) : e(ee)), ue = /* @__PURE__ */ q(() => e(ae) ? e(Se) : e(j)), ve = /* @__PURE__ */ q(() => e(o) === "grid" && !e(ae) && e(j).total === null ? e(O) : null);
  let xe = /* @__PURE__ */ V(null), qe = /* @__PURE__ */ V(!1), me = /* @__PURE__ */ V(Bt([])), Ee = /* @__PURE__ */ V(null), se = null;
  const _e = /* @__PURE__ */ q(() => $i[e(l)]), Ge = /* @__PURE__ */ q(() => e(_e).table !== !1), st = /* @__PURE__ */ q(() => e(Ge) || e(_e).tree === !0), Te = /* @__PURE__ */ q(() => e(_e).sheet !== !1 && (e(d) !== null || !e(st))), Me = /* @__PURE__ */ q(() => ({
    sort: e(K),
    ...e($) && { mix: ac(nc(e(ce), e($))) },
    ...Object.fromEntries(Object.entries(e(D)).filter(([, z]) => z.length > 0))
  })), Qe = /* @__PURE__ */ q(() => ({ ...e(Me), ...xl(e(ie)) })), We = /* @__PURE__ */ q(() => e(D).kind?.length ? { kind: e(D).kind } : {}), tt = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(ae)?.day, ...e(We) })), it = /* @__PURE__ */ q(() => ({ ...e(tt), ...xl(e(ie)) })), kt = /* @__PURE__ */ q(() => e(ie).on ? "deck" : "plain"), Ne = /* @__PURE__ */ q(() => e(me).map((z) => z.key)), Ke = /* @__PURE__ */ q(() => W0(e(me))), he = /* @__PURE__ */ q(() => md(e(ie)));
  At(() => {
    e(he), hn(() => {
      _(me, [], !0), e(
        N
        // it would bring back stacks that are gone
      )?.undo && _(N, null);
    });
  }), At(() => {
    e(Qe), hn(() => {
      _(Ee, null);
    });
  });
  const pe = (z) => e(o) === "grid" ? `grid:${JSON.stringify(z)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ q(() => pe(e(Me))), Re = /* @__PURE__ */ q(() => pe(e(Qe))), ct = /* @__PURE__ */ q(() => e(_e).rule === !1 || e(v).size === 0 ? [] : e(c).filter((z) => e(v).has(z.key)).map((z) => e(_e).toRule(z, e(i))).filter((z) => z && td(e(g)?.rules ?? [], z) !== "exclude")), ut = /* @__PURE__ */ q(() => (e(g)?.rules ?? []).filter((z) => z.decision === "exclude" && z.term?.column === "dir_under").map((z) => String(z.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Lh();
  function te(z, de = null) {
    const { text: Ce, again: mt, soon: Ot } = _m(z, _n);
    if (_n && de && mt && e(o) === "grid" && !e(ae) && e(j).total === null) {
      const sn = String(z).includes("/api/") ? "Your photos did not load" : Ce;
      _(
        O,
        {
          text: sn,
          soon: Ot,
          retries: new Set(e(O)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const rn = new Set(e(A)?.retries);
    de && mt && rn.add(de), _(A, { text: Ce, retries: rn }, !0);
  }
  function oe() {
    const { retries: z } = e(A);
    _(A, null);
    for (const de of z) de();
  }
  function Le() {
    for (const z of e(O).retries) z();
  }
  At(() => {
    if (!e(ve)?.soon) return;
    const z = setInterval(() => document.hidden || Le(), 2e4);
    return () => clearInterval(z);
  });
  async function Ie(z, de = null) {
    try {
      return e(A)?.retries.size || _(A, null), await z();
    } catch (Ce) {
      return te(Ce, de), null;
    }
  }
  function ot(z, { undo: de = null } = {}) {
    _(N, { text: z, undo: de }, !0);
  }
  const ft = () => e(Pe)?.refresh();
  async function je(z) {
    const de = await z;
    return e(A)?.retries.has(ft) && _(A, null), de;
  }
  function W({ error: z, ...de }) {
    return z && te(z, ft), de;
  }
  const we = Yu(
    () => {
      _(M, !0), Ie(async () => {
        const z = e(d), de = z?.at === "end" || z?.at === void 0 ? void 0 : 0, { stale: Ce, value: mt } = await Et(() => Vt.counts(z, de));
        Ce || (_(g, mt, !0), _(S, z, !0));
      }).finally(() => {
        _(M, !1);
      });
    },
    220
  );
  async function De() {
    _(m, "loading");
    const z = await Ie(() => Vt.files());
    _(m, z, !0), _(k, !1), _(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ye(z = !1) {
    if (e(o) !== "triage" || !e(Ge)) {
      _(c, [], !0);
      return;
    }
    _(C, !0);
    const de = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    z && (de.live = "1");
    const Ce = await Ie(() => Vt.screen(e(_e).name, de));
    _(c, Ce?.rows ?? [], !0), _(C, !1);
  }
  let $e = !1;
  At(() => {
    e(l), e(o), hn(() => {
      _(u, null), _(d, null), _(i, null), nt(), e(o) === "triage" && (Ye(), we.now(), $e || ($e = !0, De()));
    });
  }), At(() => {
    e(i), hn(() => {
      e(o) === "triage" && (nt(), Ye());
    });
  });
  async function Ue() {
    await Ie(
      async () => {
        _(P, await Vt.facets(), !0);
      },
      Ue
    );
  }
  vn(Ue), At(() => {
    if (!e(P)) return;
    const z = e(P).stacking?.levels ?? [];
    hn(() => {
      const de = fb(e(ie), z);
      de !== e(ie) && _(ie, Hc(de), !0);
    });
  });
  function et(z, de) {
    _(D, { ...e(D), [z]: de }, !0);
  }
  function gt(z) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        _(u, z.key, !0), _(
          d,
          {
            ...e(_e).toRule(z, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, z.key, !0), we();
        return;
      }
      _(u, z.key, !0), _(
        d,
        {
          ...e(_e).toRule(z, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), we();
    }
  }
  function Oe(z, de, Ce) {
    const mt = new Set(e(v)), Ot = !mt.has(z.key), rn = Ce && e(h) !== null ? e(c).findIndex((Jt) => Jt.key === e(h)) : -1, [sn, $t] = rn < 0 ? [de, de] : rn < de ? [rn, de] : [de, rn];
    for (let Jt = sn; Jt <= $t; Jt++)
      Ot ? mt.add(e(c)[Jt].key) : mt.delete(e(c)[Jt].key);
    _(v, mt, !0), _(h, z.key, !0);
  }
  function nt() {
    _(v, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function bt(z) {
    _(d, z, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), we();
  }
  function le(z = !1) {
    _(d, null), _(u, null), z && _(i, null), we.now();
  }
  async function ke() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), ei(I), await Ye(), we.now();
  }
  async function Xe() {
    if (!e(d)) return;
    _(R, !0);
    const z = e(d).at === "end" ? void 0 : 0, de = await Ie(() => Vt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      z
    ));
    _(R, !1), de && (_(d, null), _(u, null), await ke());
  }
  async function Je() {
    const z = e(ct);
    if (!z.length) {
      nt();
      return;
    }
    _(R, !0);
    for (const de of z)
      if (!await Ie(() => Vt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    _(R, !1), nt(), _(d, null), _(u, null), await ke();
  }
  async function at(z) {
    if (!z || _i(e(ut), z)) return;
    _(R, !0);
    const de = await Ie(() => Vt.addRule({
      column: "dir_under",
      op: "=",
      value: z,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    _(R, !1), de && await ke();
  }
  const ht = (z) => at(ed(z.p ?? "")), St = (z) => at(z.key);
  async function Tt(z) {
    _(R, !0), await Ie(() => Vt.deleteRule(z.id)), _(R, !1), await ke();
  }
  async function _t(z, de) {
    _(R, !0), await Ie(() => Vt.moveRule(z.id, de)), _(R, !1), await ke();
  }
  async function dt() {
    await Ie(async () => {
      _(P, await Vt.facets(), !0);
    });
  }
  async function wt(z, de) {
    const Ce = await Ie(() => Vt.override(z.s, de));
    return Ce ? (_(k, !0), we(), Ce.decision) : z.o ?? null;
  }
  let vt = /* @__PURE__ */ V(null);
  const pt = 15e3;
  let jt = !1;
  const Wt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Qt = _n && vm() && (Wt || navigator.serviceWorker.controller) ? gm({
    onState: (z) => _(vt, z, !0),
    onSaid: Dt,
    views: ln
  }) : null;
  function ln() {
    const z = xl(e(ie)), de = (Ce) => ({
      sort: Ce,
      ...e(P)?.mix?.sorts.includes(Ce) && { mix: ac(nc(e(ce), e(P).mix.groups)) }
    });
    return [
      () => Nl("/api/facets"),
      ...[
        { ...de("newest"), ...z },
        { ...de("oldest"), ...z },
        { ...de("best"), ...z },
        ...e(ie).on ? [de("newest")] : []
      ].map((Ce) => (mt) => Nl("/api/photos", dn(Ce, mt)))
    ];
  }
  function Dt({ signedOut: z, released: de, changed: Ce }) {
    z ? location.replace("/login") : de && performance.now() < pt && !e(Y) && !e(xe) && !e(qe) && !e(ae) && !window.scrollY ? location.reload() : Ce && (jt = !0, nn());
  }
  async function nn() {
    !jt || e(Y) || (jt = !1, e(ae) && e(ee)?.refresh(), e(Pe)?.refresh(), _(P, await Vt.facets().catch(() => null) ?? e(P), !0));
  }
  At(() => {
    e(Y) || hn(nn);
  });
  let Bn = !1;
  At(() => {
    Bn || !Qt || !e(P) || e(j).total === null || (Bn = !0, Qt.start(Wt).catch(() => {
    }));
  });
  async function Ut() {
    const z = !!Qt?.halt();
    await Ie(() => Vt.signOut(z)) === null && Qt?.resume();
  }
  const dn = (z, de) => ({ limit: de ? 1e3 : 200, ...z, ...de || {} });
  async function Wn(z) {
    if (e(o) !== "grid") return Vt.page(e(d), z);
    const de = e(Re), Ce = await je(Vt.photos(dn(e(Qe), z)));
    return e(me).length && de === e(Re) && _(me, Y0(e(me), Ce.photos.map(cs)), !0), Ce;
  }
  const Pa = (z) => z.m ?? [{ id: z.id, s: z.s, w: z.w, h: z.h }];
  function ga(z, de, Ce, mt = !1) {
    if (e(o) === "grid") {
      if (e(qe) && !e(ae)) {
        if (mt && e(Ee) !== null) {
          const Ot = e(ee)?.itemsBetween(e(Ee), Ce) ?? [];
          _(me, ml(e(me), Ot.map(cs), !Kn(z)), !0);
        } else
          _(me, mc(e(me), cs(z)), !0);
        _(Ee, Ce, !0);
        return;
      }
      hr(z, de, Ce);
      return;
    }
    Ie(() => Vt.revealOrigin(z.id));
  }
  function hr(z, de, Ce) {
    _(
      Y,
      {
        name: z.k ?? null,
        frames: Pa(z),
        cover: z.id,
        origin: de && ob(de),
        prints: de ? lb(de) : /* @__PURE__ */ new Map(),
        at: Ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Kn = (z) => e(me).some((de) => de.key === qo(z));
  function vr(z, de) {
    se = {
      from: e(me),
      adding: z === null || !Kn(z)
    }, de !== null && _(Ee, de, !0);
  }
  function $n(z) {
    _(me, ml(se.from, z.map(cs), se.adding), !0);
  }
  function Or() {
    se = null;
  }
  function gr() {
    _(me, [], !0), _(Ee, null);
  }
  function An() {
    const z = e(me);
    gr(), !(z.length < 2) && ot("Selection cleared", {
      undo: () => {
        _(qe, !0), _(me, z, !0);
      }
    });
  }
  function He(z, de) {
    _(qe, !0), _(me, mc(e(me), cs(z)), !0), _(Ee, de, !0);
  }
  async function pa(z, de = !1) {
    const Ce = e(Re), { from: mt, items: Ot } = await e(ee)?.dayAround(z) ?? { from: z, items: [] };
    !Ot.length || Ce !== e(Re) || (_(qe, !0), _(me, ml(e(me), Ot.map(cs), de || !Ot.every(Kn)), !0), _(Ee, mt, !0));
  }
  function pr(z, de) {
    e(qe) ? pa(de) : z && La({ day: z }, de);
  }
  const Cr = /* @__PURE__ */ q(() => e(Y) !== null && kl(e(Y).at, -1, e(ue).count, e(ue).exhausted) !== null), mr = /* @__PURE__ */ q(() => e(Y) !== null && kl(e(Y).at, 1, e(ue).count, e(ue).exhausted) !== null), sa = 120;
  let Ga = !1, Lr = 0;
  async function _r(z, de = !1) {
    const Ce = performance.now();
    if (!e(Y) || Ga || de && Ce - Lr < sa) return;
    const mt = kl(e(Y).at, z, e(ue).count, e(ue).exhausted);
    if (mt !== null) {
      Lr = Ce, Ga = !0;
      try {
        const Ot = await e(Pe)?.walkTo(mt);
        if (!Ot || !e(Y)) return;
        hr(Ot.item, Ot.tile, mt), e(Y).still = !0;
      } finally {
        Ga = !1;
      }
    }
  }
  At(() => {
    const z = e(Y)?.at;
    if (z === void 0 || _n && !e(Y).still) return;
    const de = setTimeout(
      () => {
        for (const Ce of [z + 1, z - 1]) {
          const mt = Ce >= 0 && Ce < e(ue).count ? e(Pe)?.tileAt(Ce)?.item : null;
          mt && !(_n && mt.m) && (new Image().src = No(mt.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function es() {
    const z = e(Y)?.at ?? null;
    _(Y, null), await Pr(), z !== null && e(Pe)?.focusTile(z);
  }
  function Nr(z) {
    Ie(() => Vt.revealPhoto(z.id));
  }
  let ma = /* @__PURE__ */ V(!1);
  const ts = (z) => ns(() => Vt.fixStack(z));
  async function ns(z) {
    if (e(ma)) return !1;
    _(ma, !0);
    try {
      return await Ie(async () => (await z(), !0)) ? (e(
        ae
        // hidden, so it waits until it is shown
      ) && e(ee)?.refresh(), await e(Pe)?.refresh(), !0) : !1;
    } finally {
      _(ma, !1);
    }
  }
  async function as(z, de) {
    const { frames: Ce, cover: mt, taken: Ot } = e(Y), rn = z === "cover" ? Nm(Ce, de) : z === "remove" ? Im(de) : Dm(Ce, Ot);
    if (!await ts(rn)) return;
    ot(z === "reset" && Ce.length === 1 ? "Put back in its stack" : rs[z]);
    const sn = z === "remove" ? Ce.filter((Jt) => Jt.id !== de.id) : Ce, $t = z === "cover" ? de : sn.find((Jt) => Jt.id === mt) ?? sn[0];
    await Ir($t) && (e(Y).taken = z === "remove" ? [...Ot, de.s] : z === "reset" ? [] : Ot);
  }
  async function Ir(z) {
    if (!e(Y)) return !1;
    const de = z ? await e(Pe)?.indexOf(z.id) ?? -1 : -1;
    if (!e(Y)) return !1;
    if (de < 0)
      return _(Y, null), !1;
    const { item: Ce, tile: mt } = e(Pe).tileAt(de);
    return hr(Ce, mt, de), e(Y).still = !0, !0;
  }
  const rs = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, za = "out", Oa = /* @__PURE__ */ q(() => e(D).kind?.includes(za) ?? !1);
  async function _a(z, de) {
    if (!await ns(() => Vt.takeOut(z, de))) return !1;
    ot(`${yt(z.length)} ${z.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => _a(z, !de) }), await Ue();
    const Ce = e(P)?.dimensions.find((mt) => mt.name === "kind")?.options ?? [];
    return e(Oa) && !Ce.some((mt) => mt.value === za) && et("kind", []), !0;
  }
  async function Cs() {
    await _a(e(me).flatMap((z) => z.shas), !e(Oa)) && gr();
  }
  async function Dr(z) {
    const { frames: de, cover: Ce } = e(Y);
    if (!await _a([z.s], !e(Oa))) return;
    const mt = de.filter((Ot) => Ot.id !== z.id);
    await Ir(mt.find((Ot) => Ot.id === Ce) ?? mt[0]);
  }
  async function Xa() {
    const [z] = e(me)[0].ids, { photos: de } = e(Ke);
    if (!await ts(Lm(e(me)))) return;
    gr(), ot(`Stacked ${yt(de)} photos`);
    const Ce = await e(ee)?.indexOf(z) ?? -1;
    Ce >= 0 && e(ee).flash(Ce);
  }
  function Zt(z, de, Ce, mt, Ot) {
    _(xe, { item: z, tile: de, at: Ce, x: mt, y: Ot }, !0);
  }
  function ba() {
    const z = e(xe)?.at ?? null;
    _(xe, null), z !== null && e(Pe)?.focusTile(z);
  }
  function Sn({ item: z, tile: de, at: Ce }) {
    return [
      {
        label: z.m?.length > 1 ? "Open stack" : "Open",
        run: () => hr(z, de, Ce)
      },
      ...e(ae) ? [] : [
        {
          label: "Same day",
          run: () => La({ photo: z.id }, Ce)
        }
      ],
      ..._n ? [] : [{ label: "Show in folder", run: () => Nr(z) }],
      ...e(ae) ? [] : [
        {
          label: Kn(z) ? "Deselect" : "Select",
          run: () => He(z, Ce)
        }
      ],
      ...e(qe) && !e(ae) && e(U) && e(re) !== "off" ? [{ label: "Select whole day", run: () => pa(Ce, !0) }] : []
    ];
  }
  const wa = (z) => Vt.day({ photo: z, ...e(We) }).catch(() => null), Ca = (z) => location.pathname + (z ? `?day=${z}` : "");
  async function br(z, de) {
    const Ce = await Ie(() => Vt.day({ ...z, ...e(We) }), de);
    return Ce && !Ce.day && ot("That photo has no date, so it is not in any day"), Ce?.day ? Ce : null;
  }
  let Gn = null;
  async function La(z, de) {
    const Ce = await br(z, () => La(z, de));
    if (!Ce || e(ae)) return;
    const mt = z.photo ?? null;
    _(Y, null), Gn = de, e(
      ee
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: mt, entered: !0 }, "", Ca(Ce.day)), _(ae, { ...Ce, photo: mt }, !0);
  }
  async function Va(z) {
    const de = await br({ day: z }, () => Va(z));
    !de || !e(ae) || (history.replaceState({ ...history.state, photo: null }, "", Ca(de.day)), _(ae, { ...de, photo: null }, !0));
  }
  function Xn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ca(null)), Z();
  }
  async function Z() {
    _(Y, null), _(xe, null), e(ae) && (_(ae, null), await Pr(), Gn !== null && e(ee)?.flash(Gn), Gn = null);
  }
  async function ze() {
    const z = new URLSearchParams(location.search).get("day"), de = z ? await br({ day: z }, ze) : null;
    if (!de) {
      Z();
      return;
    }
    _(Y, null), _(xe, null), _(ae, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  vn(ze), At(() => {
    const z = e(ae)?.photo, de = e(X);
    !z || !de || hn(async () => {
      const Ce = await de.indexOf(z);
      Ce < 0 || e(ae)?.photo !== z || (await de.walkTo(Ce), de.flash(Ce));
    });
  });
  const Be = (z) => je(Vt.photos({ limit: 500, ...e(it), ...z || {} }));
  async function Mt() {
    const { photos: z } = e(Ke);
    try {
      await navigator.clipboard.writeText(G0(
        {
          stacking: e(ie),
          sort: e(K),
          filters: e(D)
        },
        e(me)
      )), ot(`Copied the ${z === 1 ? "id" : "ids"} of ${yt(z)} ${z === 1 ? "photo" : "photos"}`);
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
  function Pt(z) {
    z.key !== "Escape" || e(o) !== "grid" || e(Y) || e(xe) || document.querySelector(".popover") || (e(ae) ? Xn() : e(me).length ? An() : _(qe, !1));
  }
  At(() => {
    document.title = e(ae) ? `${lr(e(ae).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Kt = mw();
  Rt("popstate", on, ze), Rt("keydown", on, Pt, !0);
  var tn = Ze(Kt);
  {
    var Ln = (z) => {
      var de = Jb(), Ce = f(de);
      {
        var mt = (sn) => {
          var $t = Xb();
          y(sn, $t);
        }, Ot = (sn) => {
          var $t = Vb(), Jt = Ze($t), en = f(Jt), Na = p(Jt, 2);
          F(() => B(en, e(ve).text)), J("click", Na, Le), y(sn, $t);
        };
        G(Ce, (sn) => {
          e(ve).soon ? sn(mt) : sn(Ot, -1);
        });
      }
      var rn = p(Ce, 2);
      J("click", rn, Ut), y(z, de);
    }, wr = (z) => {
      var de = Zn(), Ce = Ze(de);
      {
        let mt = /* @__PURE__ */ q(() => e(U) ? e(re) : null), Ot = /* @__PURE__ */ q(() => !_n && e(ie).on && e(me).length > 1 ? Xa : null), rn = /* @__PURE__ */ q(() => qi ? Cs : null), sn = /* @__PURE__ */ q(() => _n ? Ut : null);
        nh(Ce, () => e(s), ($t, Jt) => {
          Jt($t, {
            get facets() {
              return e(P);
            },
            get filters() {
              return e(D);
            },
            get sort() {
              return e(K);
            },
            get dates() {
              return e(mt);
            },
            get stacking() {
              return e(ie);
            },
            get total() {
              return e(ue).total;
            },
            get tiles() {
              return e(ue).tiles;
            },
            get stacked() {
              return e(ue).stacked;
            },
            get loading() {
              return e(ue).loading;
            },
            get day() {
              return e(ae);
            },
            onday: Va,
            onleaveday: Xn,
            get selecting() {
              return e(qe);
            },
            get selectedTally() {
              return e(Ke);
            },
            onfilter: et,
            onsort: (en) => _(K, en, !0),
            get mixes() {
              return e($);
            },
            get mix() {
              return e(ce);
            },
            onmix: (en) => _(ce, lp(en), !0),
            ondates: (en) => _(re, Yh(en), !0),
            onstack: (en) => _(ie, Hc(en), !0),
            get size() {
              return e(be);
            },
            onzoom: (en) => _(be, Bp(en), !0),
            onclear: () => _(D, {}, !0),
            onselecting: (en) => {
              _(qe, en, !0), en || An();
            },
            oncopy: Mt,
            get onstackthese() {
              return e(Ot);
            },
            get ontakeout() {
              return e(rn);
            },
            get seeingOut() {
              return e(Oa);
            },
            get fixing() {
              return e(ma);
            },
            ondeselect: An,
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e(sn);
            },
            get keeping() {
              return e(vt);
            },
            onkeep: (en) => Qt.keep(en),
            onlookkeep: () => Qt.look()
          });
        });
      }
      y(z, de);
    };
    G(tn, (z) => {
      e(ve) ? z(Ln) : e(o) === "grid" && z(wr, 1);
    });
  }
  var Ja = p(tn, 2);
  {
    var ya = (z) => {
      Gb(z, {});
    };
    G(Ja, (z) => {
      a && z(ya);
    });
  }
  var an = p(Ja, 2);
  let fn;
  var w = f(an);
  {
    var T = (z) => {
      var de = sw(), Ce = f(de), mt = p(Ce, 4);
      xt(mt, 21, () => $i, Sa, (gn, Pn, Da) => {
        var cn = Zb();
        let Vn;
        var xa = f(cn), Za = f(xa), zn = p(xa, 1, !0);
        F(() => {
          Vn = Ve(cn, 1, "nav svelte-1n46o8q", null, Vn, { on: Da === e(l) }), fe(cn, "aria-current", Da === e(l) ? "page" : void 0), B(Za, e(Pn).id), B(zn, e(Pn).title);
        }), J("click", cn, () => _(l, Da, !0)), y(gn, cn);
      });
      var Ot = p(mt, 2);
      {
        var rn = (gn) => {
          var Pn = Qb(), Da = f(Pn);
          F(() => B(Da, e(_e).picker)), y(gn, Pn);
        };
        G(Ot, (gn) => {
          e(_e).picker && gn(rn);
        });
      }
      var sn = p(Ot, 2);
      {
        var $t = (gn) => {
          var Pn = rw(), Da = Ze(Pn);
          {
            var cn = (zn) => {
              var Hn = nw(), qn = f(Hn);
              {
                var ka = (ja) => {
                  var Ba = $b(), Yn = Ze(Ba), Ha = /* @__PURE__ */ q(() => le.bind(null, !0)), Is = p(Yn, 2), Ds = f(Is);
                  F(() => B(Ds, `in ${e(i) ?? ""}`)), J("click", Yn, function(...Fs) {
                    e(Ha)?.apply(this, Fs);
                  }), y(ja, Ba);
                }, Fa = (ja) => {
                  var Ba = tw(), Yn = Ze(Ba), Ha = f(Yn), Is = p(Yn, 2);
                  {
                    var Ds = (Fs) => {
                      var Ed = ew();
                      y(Fs, Ed);
                    };
                    G(Is, (Fs) => {
                      e(c)[0]?.scope === "whole inventory" && Fs(Ds);
                    });
                  }
                  F(() => B(Ha, e(_e).relive)), J("click", Yn, () => Ye(!0)), y(ja, Ba);
                };
                G(qn, (ja) => {
                  e(_e).drill && e(i) ? ja(ka) : ja(Fa, -1);
                });
              }
              y(zn, Hn);
            };
            G(Da, (zn) => {
              (e(_e).drill && e(i) || e(_e).relive) && zn(cn);
            });
          }
          var Vn = p(Da, 2);
          {
            var xa = (zn) => {
              var Hn = aw();
              y(zn, Hn);
            };
            G(Vn, (zn) => {
              e(C) && zn(xa);
            });
          }
          var Za = p(Vn, 2);
          {
            let zn = /* @__PURE__ */ q(() => e(g)?.rules ?? []);
            xb(Za, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(_e);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(v);
              },
              get rules() {
                return e(zn);
              },
              get picked() {
                return e(u);
              },
              onpick: gt,
              oncheck: Oe
            });
          }
          y(gn, Pn);
        };
        G(sn, (gn) => {
          e(Ge) && gn($t);
        });
      }
      var Jt = p(sn, 2);
      {
        var en = (gn) => {
          Fb(gn, {
            get root() {
              return Ts;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(ut);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(R);
            },
            onload: (Pn) => Ie(() => Vt.tree(Pn)),
            onpick: gt,
            onexclude: St
          });
        };
        G(Jt, (gn) => {
          e(_e).tree && gn(en);
        });
      }
      var Na = p(Jt, 2);
      {
        let gn = /* @__PURE__ */ q(() => e(g)?.rules ?? []), Pn = /* @__PURE__ */ q(() => e(g)?.unmatched ?? null);
        q0(Na, {
          get rules() {
            return e(gn);
          },
          get unmatched() {
            return e(Pn);
          },
          get busy() {
            return e(R);
          },
          ondelete: Tt,
          onmove: _t
        });
      }
      var Ia = p(Na, 2);
      C0(Ia, { oncomplete: dt }), J("click", Ce, () => _(o, "grid")), y(z, de);
    };
    G(w, (z) => {
      e(o) === "triage" && z(T);
    });
  }
  var L = p(w, 2), H = f(L);
  {
    var Q = (z) => {
      var de = dw(), Ce = Ze(de), mt = f(Ce), Ot = p(Ce, 2), rn = f(Ot), sn = p(Ot, 2);
      Ug(sn, {
        get counts() {
          return e(g);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(b);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(M);
        },
        onfiles: De
      });
      var $t = p(sn, 2);
      {
        var Jt = (cn) => {
          x0(cn, {});
        };
        G($t, (cn) => {
          e(_e).name === "dimensions" && cn(Jt);
        });
      }
      var en = p($t, 2);
      {
        var Na = (cn) => {
          var Vn = ow(), xa = f(Vn), Za = f(xa), zn = p(xa, 2), Hn = f(zn);
          {
            var qn = (Yn) => {
              var Ha = un("Already excluded.");
              y(Yn, Ha);
            }, ka = (Yn) => {
              var Ha = un();
              F(
                (Is, Ds) => B(Ha, `Saves ${Is ?? ""} exclude ${e(ct).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ds ?? ""}`),
                [
                  () => yt(e(ct).length),
                  () => e(ct).length < e(v).size ? ` ${yt(e(v).size - e(ct).length)} already excluded.` : ""
                ]
              ), y(Yn, Ha);
            };
            G(Hn, (Yn) => {
              e(ct).length ? Yn(ka, -1) : Yn(qn);
            });
          }
          var Fa = p(zn, 2), ja = f(Fa), Ba = p(Fa, 2);
          F(
            (Yn, Ha) => {
              B(Za, `${Yn ?? ""} ticked`), Fa.disabled = e(R) || !e(ct).length, B(ja, Ha), Ba.disabled = e(R);
            },
            [
              () => yt(e(v).size),
              () => e(R) ? "Saving…" : `Exclude ${yt(e(ct).length)}`
            ]
          ), J("click", Fa, Je), J("click", Ba, nt), y(cn, Vn);
        };
        G(en, (cn) => {
          e(v).size && cn(Na);
        });
      }
      var Ia = p(en, 2);
      {
        let cn = /* @__PURE__ */ q(() => e(S) === e(d) ? e(g) : null);
        D0(Ia, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(cn);
          },
          get busy() {
            return e(M);
          },
          onedit: bt,
          onconfirm: Xe,
          onclear: le
        });
      }
      var gn = p(Ia, 2);
      {
        var Pn = (cn) => {
          var Vn = lw(), xa = f(Vn), Za = f(xa);
          {
            var zn = (qn) => {
              var ka = un("No kept files match.");
              y(qn, ka);
            }, Hn = (qn) => {
              var ka = un();
              F((Fa) => B(ka, `${Fa ?? ""} files${e(j).loading ? " · loading…" : ""}`), [() => yt(e(j).total ?? e(j).count)]), y(qn, ka);
            };
            G(Za, (qn) => {
              e(j).exhausted && !e(j).count ? qn(zn) : qn(Hn, -1);
            });
          }
          y(cn, Vn);
        }, Da = (cn) => {
          var Vn = uw(), xa = f(Vn);
          {
            var Za = (Hn) => {
              var qn = iw();
              y(Hn, qn);
            }, zn = (Hn) => {
              var qn = cw(), ka = Ze(qn), Fa = f(ka), ja = p(ka, 2), Ba = f(ja);
              F(() => {
                B(Fa, `${e(_e).prompt ?? ""} on the left`), B(Ba, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Hn, qn);
            };
            G(xa, (Hn) => {
              e(_e).sheet === !1 ? Hn(Za) : Hn(zn, -1);
            });
          }
          y(cn, Vn);
        };
        G(gn, (cn) => {
          e(Te) ? cn(Pn) : cn(Da, -1);
        });
      }
      F(() => {
        B(mt, e(_e).title), B(rn, e(_e).blurb);
      }), y(z, de);
    };
    G(H, (z) => {
      e(o) === "triage" && z(Q);
    });
  }
  var ge = p(H, 2);
  {
    var ye = (z) => {
      var de = Zn(), Ce = Ze(de);
      no(Ce, () => e(o), (mt) => {
        {
          let Ot = /* @__PURE__ */ q(() => e(o) === "grid" ? e(he) : ""), rn = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), sn = /* @__PURE__ */ q(() => e(o) === "triage"), $t = /* @__PURE__ */ q(() => e(o) === "grid" && e(qe)), Jt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(kt) : "plain"), en = /* @__PURE__ */ q(() => e(o) === "grid" ? e(be) : void 0), Na = /* @__PURE__ */ q(() => !e(ae)), Ia = /* @__PURE__ */ q(() => e(o) === "grid" && e(U) ? e(K) : null), gn = /* @__PURE__ */ q(() => e(o) === "grid" ? Zt : null);
          Dn(
            jc(mt, {
              get key() {
                return e(Ae);
              },
              get grouped() {
                return e(Ot);
              },
              fetchPage: Wn,
              get total() {
                return e(rn);
              },
              get triage() {
                return e(sn);
              },
              get excludedDirs() {
                return e(ut);
              },
              get selecting() {
                return e($t);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(Jt);
              },
              get tall() {
                return e(en);
              },
              get active() {
                return e(Na);
              },
              get dated() {
                return e(Ia);
              },
              get dates() {
                return e(re);
              },
              onDay: pr,
              get onMenu() {
                return e(gn);
              },
              onActivate: ga,
              onOverride: wt,
              onExcludeFolder: ht,
              onSweepStart: vr,
              onSweepMove: $n,
              onSweepEnd: Or,
              onState: (Pn) => _(j, { ...e(j), ...W(Pn) }, !0)
            }),
            (Pn) => _(ee, Pn, !0),
            () => e(ee)
          );
        }
      }), y(z, de);
    };
    G(ge, (z) => {
      (e(Te) || e(o) === "grid") && z(ye);
    });
  }
  var Fe = p(ge, 2);
  {
    var lt = (z) => {
      var de = pw(), Ce = f(de);
      {
        var mt = ($t) => {
          var Jt = fw(), en = p(Ze(Jt), 2);
          J("click", en, Xn), y($t, Jt);
        }, Ot = ($t) => {
          var Jt = hw(), en = p(Ze(Jt), 2);
          J("click", en, () => _(D, {}, !0)), y($t, Jt);
        }, rn = /* @__PURE__ */ q(() => Object.values(e(D)).some(($t) => $t.length)), sn = ($t) => {
          var Jt = gw(), en = p(Ze(Jt), 2);
          {
            var Na = (Ia) => {
              var gn = vw();
              J("click", gn, () => location.assign("/add")), y(Ia, gn);
            };
            G(en, (Ia) => {
              _n || Ia(Na);
            });
          }
          y($t, Jt);
        };
        G(Ce, ($t) => {
          e(ae) ? $t(mt) : e(rn) ? $t(Ot, 1) : $t(sn, -1);
        });
      }
      y(z, de);
    };
    G(Fe, (z) => {
      e(o) === "grid" && e(ue).total === 0 && !e(ue).loading && z(lt);
    });
  }
  var rt = p(Fe, 2);
  {
    var zt = (z) => {
      {
        let de = /* @__PURE__ */ q(() => JSON.stringify(e(tt)));
        Dn(
          jc(z, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: Be,
            get look() {
              return e(kt);
            },
            get tall() {
              return e(be);
            },
            onMenu: Zt,
            onActivate: ga,
            onState: (Ce) => _(Se, { ...e(Se), ...W(Ce) }, !0)
          }),
          (Ce) => _(X, Ce, !0),
          () => e(X)
        );
      }
    };
    G(rt, (z) => {
      e(ae) && z(zt);
    });
  }
  var Gt = p(an, 2);
  {
    var ea = (z) => {
      {
        let de = /* @__PURE__ */ q(() => _n ? null : e(Y).name), Ce = /* @__PURE__ */ q(() => e(ae) ? null : (rn) => La({ photo: rn }, e(Y).at)), mt = /* @__PURE__ */ q(() => _n ? null : Nr), Ot = /* @__PURE__ */ q(() => qi ? Dr : null);
        m0(z, {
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
            return e(de);
          },
          get still() {
            return e(Y).still;
          },
          get fixing() {
            return e(ma);
          },
          onfix: as,
          caption: wa,
          get onsameday() {
            return e(Ce);
          },
          get back() {
            return e(Cr);
          },
          get forward() {
            return e(mr);
          },
          onstep: _r,
          get onreveal() {
            return e(mt);
          },
          get ontakeout() {
            return e(Ot);
          },
          get seeingOut() {
            return e(Oa);
          },
          onclose: es
        });
      }
    };
    G(Gt, (z) => {
      e(Y) && z(ea);
    });
  }
  var ta = p(Gt, 2);
  {
    var Xt = (z) => {
      {
        let de = /* @__PURE__ */ q(() => Sn(e(xe)));
        vi(z, {
          get x() {
            return e(xe).x;
          },
          get y() {
            return e(xe).y;
          },
          get items() {
            return e(de);
          },
          onclose: ba
        });
      }
    };
    G(ta, (z) => {
      e(xe) && z(Xt);
    });
  }
  var Rn = p(ta, 2);
  let Ls;
  var Ns = f(Rn);
  {
    var kd = (z) => {
      {
        let de = /* @__PURE__ */ q(() => e(A)?.text), Ce = /* @__PURE__ */ q(() => e(A)?.retries.size ? { label: "Try again", run: oe } : null);
        qc(z, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Ce);
          },
          onclose: () => _(A, null)
        });
      }
    };
    G(Ns, (z) => {
      e(A) && z(kd);
    });
  }
  var Sd = p(Ns, 2);
  {
    var Md = (z) => {
      var de = Zn(), Ce = Ze(de);
      no(Ce, () => e(N), (mt) => {
        {
          let Ot = /* @__PURE__ */ q(() => e(N)?.text), rn = /* @__PURE__ */ q(() => e(N)?.undo ? { label: "Undo", run: e(N).undo } : null);
          qc(mt, {
            get text() {
              return e(Ot);
            },
            get action() {
              return e(rn);
            },
            onclose: () => _(N, null)
          });
        }
      }), y(z, de);
    };
    G(Sd, (z) => {
      e(N) && z(Md);
    });
  }
  F(() => {
    fn = Ve(an, 1, "shell", null, fn, { bare: e(o) === "grid" }), Ls = Ve(Rn, 1, "status", null, Ls, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(Y) || e(qe) && !e(ae))
    });
  }), y(t, Kt), Lt();
}
Ft(["click"]);
const wo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Yc(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function bw(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function Uc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function ww(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const yw = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, Wc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var xw = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), kw = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), Sw = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), Mw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Ew = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Tw = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Aw = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), Rw = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Pw = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), zw = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Ow = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), Cw = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), Lw = /* @__PURE__ */ E("<button><!> <!></button>"), Nw = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), Iw = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), Dw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), Fw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), jw = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), Bw = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), Hw = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function qw(t, n) {
  Ct(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const he = new URLSearchParams(location.search).get("list");
    return wo.find((pe) => pe.list === he) ?? wo[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, v = /* @__PURE__ */ V(null), h = 0, g = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), S = 0, m = /* @__PURE__ */ V(!1), b = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V([]), M = /* @__PURE__ */ V(""), R = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const C = /* @__PURE__ */ q(() => e(b) || e(s).list === "rules");
  async function j(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const pe = he ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Ae = await Vt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (pe !== h) return;
      _(o, he ? [...e(o), ...Ae.photos] : Ae.photos), _(l, Ae.next), Ae.counts && _(i, Ae.counts);
    } catch (Ae) {
      pe === h && _(u, Ae.message, !0);
    } finally {
      pe === h && _(c, !1);
    }
  }
  function A(he) {
    history.replaceState(null, "", he === wo[0] ? "/out" : `/out?list=${he.list}`), _(s, he), _(o, []), _(l, null), d = null, _(k, []), D(), scrollTo(0, 0), j();
  }
  async function O(he, pe) {
    D();
    const Ae = he.shiftKey ? d : null;
    if (e(C)) {
      _(k, bw(e(k), Yc(e(o), pe, Ae))), d = pe;
      return;
    }
    const Re = Ae === null ? !e(o)[pe].hidden : e(o)[Ae].hidden, ct = Yc(e(o), pe, Ae);
    d = pe;
    try {
      const ut = await Vt.hide(ct, Re);
      _(o, ww(e(o), ut.photos, ut.hidden)), _(i, { ...e(i), marked: ut.marked }), _(u, "");
    } catch (ut) {
      _(u, ut.message, !0);
    }
  }
  async function N(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), _(M, he.length === 1 ? "ID copied" : `${yt(he.length)} IDs copied`, !0), setTimeout(() => _(M, ""), 2e3);
    } catch (pe) {
      _(u, pe.message, !0);
    }
  }
  function I(he) {
    _(b, he, !0), _(k, []), d = null;
  }
  function x() {
    _(m, !1), D();
  }
  function P(he, pe) {
    if (he.pointerType !== "mouse" || pe.hidden && !e(m) || !pe.th) return;
    const Ae = he.currentTarget.getBoundingClientRect();
    clearTimeout(S), S = setTimeout(
      () => {
        const Re = Ae.right + 540 < document.documentElement.clientWidth;
        _(g, {
          src: Uc(pe, { large: !0, show: e(m) }),
          x: Re ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function D() {
    clearTimeout(S), _(g, null);
  }
  vn(() => (document.title = "Triaged out", j(), D)), At(() => {
    if (e(o), !e(v) || !e(l)) return;
    const he = new IntersectionObserver(([pe]) => pe.isIntersecting && j(!0), { rootMargin: "1200px" });
    return he.observe(e(v)), () => he.disconnect();
  });
  var K = Hw();
  Rt("scroll", on, D), Rt("blur", on, x), Rt("visibilitychange", _u, () => document.hidden && x());
  var U = Ze(K);
  el(U, { title: "Triaged out" });
  var ce = p(U, 2), $ = f(ce), re = f($);
  xt(re, 17, () => wo, (he) => he.list, (he, pe) => {
    var Ae = kw(), Re = f(Ae), ct = p(Re);
    {
      var ut = (Et) => {
        var te = xw(), oe = f(te);
        F((Le) => B(oe, Le), [() => yt(e(i)[e(pe).list])]), y(Et, te);
      };
      G(ct, (Et) => {
        e(i) && Et(ut);
      });
    }
    F(() => {
      fe(Ae, "aria-pressed", e(pe) === e(s)), B(Re, e(pe).title);
    }), J("click", Ae, () => A(e(pe))), y(he, Ae);
  });
  var ie = p(re, 2), be = f(ie);
  {
    var Y = (he) => {
      var pe = Sw();
      F(() => fe(pe, "aria-pressed", e(b))), J("click", pe, () => I(!e(b))), y(he, pe);
    };
    G(be, (he) => {
      e(s).list !== "rules" && he(Y);
    });
  }
  var ee = p(be, 2), ae = f(ee), X = p($, 2), Se = f(X), Pe = p(Se);
  {
    var ue = (he) => {
      var pe = un();
      F((Ae) => B(pe, `Another ${Ae ?? ""} have no preview to show.`), [() => yt(e(i).no_preview)]), y(he, pe);
    };
    G(Pe, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(ue);
    });
  }
  var ve = p(X, 2);
  {
    var xe = (he) => {
      var pe = Mw();
      y(he, pe);
    }, qe = (he) => {
      var pe = Ew();
      y(he, pe);
    };
    G(ve, (he) => {
      e(C) ? he(xe) : e(s).list === "picked" && he(qe, 1);
    });
  }
  var me = p(ve, 2);
  {
    var Ee = (he) => {
      var pe = Tw();
      y(he, pe);
    };
    G(me, (he) => {
      e(m) && he(Ee);
    });
  }
  var se = p(me, 2);
  {
    var _e = (he) => {
      var pe = Aw(), Ae = f(pe);
      F(() => B(Ae, `That did not work: ${e(u) ?? ""}`)), y(he, pe);
    };
    G(se, (he) => {
      e(u) && he(_e);
    });
  }
  var Ge = p(se, 2);
  xt(Ge, 23, () => e(o), (he) => he.s, (he, pe, Ae) => {
    var Re = Lw();
    let ct, ut;
    var Et = f(Re);
    {
      var te = (je) => {
        var W = Rw(), we = p(f(W), 2);
        {
          var De = (Ye) => {
            var $e = un("Hidden from Claude");
            y(Ye, $e);
          };
          G(we, (Ye) => {
            e(s).list !== "rules" && Ye(De);
          });
        }
        y(je, W);
      }, oe = (je) => {
        var W = zw(), we = Ze(W), De = p(we, 2);
        {
          var Ye = ($e) => {
            var Ue = Pw();
            y($e, Ue);
          };
          G(De, ($e) => {
            e(pe).hidden && e(s).list !== "rules" && $e(Ye);
          });
        }
        F(($e) => fe(we, "src", $e), [() => Uc(e(pe), { show: e(m) })]), y(je, W);
      }, Le = (je) => {
        var W = Ow(), we = f(W);
        F(() => B(we, e(pe).name ?? "No preview")), y(je, W);
      };
      G(Et, (je) => {
        e(pe).hidden && !e(m) ? je(te) : e(pe).th ? je(oe, 1) : je(Le, -1);
      });
    }
    var Ie = p(Et, 2);
    {
      var ot = (je) => {
        var W = Cw(), we = f(W);
        F((De) => B(we, De), [() => Wc(e(pe))]), y(je, W);
      }, ft = /* @__PURE__ */ q(() => Wc(e(pe)));
      G(Ie, (je) => {
        e(ft) && je(ot);
      });
    }
    F(
      (je, W, we) => {
        ct = Ve(Re, 1, "photo svelte-g686va", null, ct, je), fe(Re, "aria-pressed", W), fe(Re, "aria-label", `${e(pe).name ?? "Unnamed" ?? ""}${e(pe).hidden ? ", hidden from Claude" : ""}`), fe(Re, "title", e(pe).name), ut = Ht(Re, "", ut, we);
      },
      [
        () => ({
          hidden: e(pe).hidden,
          selected: e(k).includes(e(pe).s)
        }),
        () => e(C) ? e(k).includes(e(pe).s) : e(pe).hidden,
        () => ({
          "--shape": yw(e(pe)),
          "background-image": e(pe).hidden && !e(m) && e(pe).th ? `url(${gi(e(pe).th)})` : null
        })
      ]
    ), J("click", Re, (je) => O(je, e(Ae))), Rt("pointerenter", Re, (je) => P(je, e(pe))), Rt("pointerleave", Re, D), J("contextmenu", Re, (je) => {
      je.preventDefault(), D(), _(R, { x: je.clientX, y: je.clientY, s: e(pe).s });
    }), y(he, Re);
  });
  var st = p(Ge, 2);
  {
    var Te = (he) => {
      var pe = Nw();
      y(he, pe);
    }, Me = (he) => {
      var pe = Iw(), Ae = f(pe);
      F(() => B(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(he, pe);
    };
    G(st, (he) => {
      e(c) ? he(Te) : !e(o).length && !e(u) && he(Me, 1);
    });
  }
  var Qe = p(st, 2);
  Dn(Qe, (he) => _(v, he), () => e(v));
  var We = p(ce, 2);
  {
    var tt = (he) => {
      var pe = Zn(), Ae = Ze(pe);
      no(Ae, () => e(R), (Re) => {
        {
          let ct = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ut) => () => N([ut]))(e(R).s)
            }
          ]);
          vi(Re, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(ct);
            },
            onclose: () => _(R, null)
          });
        }
      }), y(he, pe);
    };
    G(We, (he) => {
      e(R) && he(tt);
    });
  }
  var it = p(We, 2);
  {
    var kt = (he) => {
      var pe = jw(), Ae = f(pe);
      {
        var Re = (ut) => {
          var Et = Dw(), te = f(Et);
          F(() => B(te, e(M))), y(ut, Et);
        }, ct = (ut) => {
          var Et = Fw(), te = Ze(Et), oe = f(te), Le = p(te, 2), Ie = f(Le), ot = p(Le, 2);
          F(
            (ft) => {
              B(oe, `${ft ?? ""} selected`), B(Ie, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => yt(e(k).length)]
          ), J("click", Le, () => N(e(k))), J("click", ot, () => _(k, [])), y(ut, Et);
        };
        G(Ae, (ut) => {
          e(M) ? ut(Re) : ut(ct, -1);
        });
      }
      y(he, pe);
    };
    G(it, (he) => {
      (e(k).length || e(M)) && he(kt);
    });
  }
  var Ne = p(it, 2);
  {
    var Ke = (he) => {
      var pe = Bw();
      let Ae;
      F(() => {
        fe(pe, "src", e(g).src), Ae = Ht(pe, "", Ae, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), y(he, pe);
    };
    G(Ne, (he) => {
      e(g) && he(Ke);
    });
  }
  F(() => {
    fe(ee, "aria-pressed", e(m)), B(ae, e(m) ? "Blur hidden photos" : "Show hidden photos"), B(Se, `${e(s).about ?? ""} `);
  }), J("click", ee, () => e(m) ? x() : _(m, !0)), y(t, K), Lt();
}
Ft(["click", "contextmenu"]);
var Yw = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), Uw = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), Ww = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function yd(t, n) {
  Ct(n, !0);
  let a = ne(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = ne(n, "onpress", 3, () => {
  }), s = ne(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(S, m) {
    if (S.pointerType !== "mouse") return;
    const b = S.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = b.right + 340 < document.documentElement.clientWidth;
        _(
          l,
          {
            s: m.s,
            x: k ? b.right + 10 : b.left - 330,
            y: Math.max(10, Math.min(b.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), _(l, null);
  }
  At(() => () => clearTimeout(i));
  var d = Ww();
  Rt("scroll", on, u);
  var v = Ze(d);
  xt(v, 23, () => n.faces, (S) => S.id, (S, m, b) => {
    var k = Yw();
    let M;
    var R = f(k);
    F(
      (C, j, A) => {
        fe(k, "aria-pressed", C), fe(k, "aria-label", `Face ${e(b) + 1}${j ?? ""}`), M = Ve(k, 1, "svelte-1v0n1ex", null, M, A), fe(R, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), J("click", k, () => r()(e(m))), Rt("pointerenter", k, (C) => c(C, e(m))), Rt("pointerleave", k, u), y(S, k);
  });
  var h = p(v, 2);
  {
    var g = (S) => {
      var m = Uw();
      let b;
      F(
        (k) => {
          fe(m, "src", k), b = Ht(m, "", b, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => vs(e(l).s)]
      ), y(S, m);
    };
    G(h, (S) => {
      e(l) && S(g);
    });
  }
  y(t, d), Lt();
}
Ft(["click"]);
const Kc = 40;
function Kw(t) {
  return {
    likely: t.filter((n) => n.friend && !n.animal),
    pets: t.filter((n) => n.friend && n.animal),
    others: t.filter((n) => !n.friend)
  };
}
const Mr = (t) => t.trim().split(/\s+/).join(" ");
function Gw(t, n, a, r) {
  return r.size ? { action: "name", name: Mr(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Mr(t), grp: n.grp };
}
const Xw = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Vw(t) {
  return Xw.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function xd(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Jw = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Zw = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Qw = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Gc(t, n) {
  Ct(n, !0);
  let a = ne(n, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(Bt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Vt.faces({ grp: n.group.grp })).faces, !0);
    } catch (A) {
      n.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Mr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Gw(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = Qw(), u = f(c);
  xt(u, 20, () => n.group.faces.slice(0, 8), (A) => A, (A, O) => {
    var N = Jw();
    F(() => fe(N, "src", `/f/${O ?? ""}`)), y(A, N);
  });
  var d = p(u, 2), v = f(d), h = p(v, 2), g = p(d, 2), S = f(g), m = f(S), b = p(S, 2), k = f(b), M = p(b, 2), R = f(M), C = p(g, 2);
  {
    var j = (A) => {
      var O = Zw(), N = f(O), I = f(N), x = p(N, 2);
      yd(x, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (P) => _(o, xd(e(o), P.id), !0)
      }), F((P) => B(I, P), [
        () => e(o).size ? `${yt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, O);
    };
    G(C, (A) => {
      e(s) && A(j);
    });
  }
  F(
    (A, O) => {
      fe(v, "placeholder", n.group.animal ? `Which ${n.group.animal} is this?` : "Who is this?"), fe(v, "aria-label", `Name of this ${n.group.animal ?? "person" ?? ""}, in ${n.group.photos ?? ""} photos`), h.disabled = A, B(m, `${O ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), fe(b, "aria-expanded", e(s) !== null), B(k, e(s) ? "Hide them" : "See them all"), M.disabled = a(), B(R, n.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Mr(e(r)),
      () => yt(n.group.photos)
    ]
  ), Rt("submit", d, i), ao(v, () => e(r), (A) => _(r, A)), J("click", b, l), J("click", M, () => n.onanswer({ action: "nobody", grp: n.group.grp })), y(t, c), Lt();
}
Ft(["click"]);
var $w = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), ey = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), ty = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), ny = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), ay = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), ry = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), sy = /* @__PURE__ */ E("<button> </button>"), oy = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), ly = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), iy = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function cy(t, n) {
  Ct(n, !0);
  let a = ne(n, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(Bt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ V(""), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(!1);
  At(() => {
    n.version;
    const x = n.person.id;
    let P = !0;
    return Vt.faces({ person: x }).then(
      (D) => {
        if (!P) return;
        _(r, D.faces);
        const K = new Set(e(r).map((U) => U.id));
        _(s, new Set([...e(s)].filter((U) => K.has(U))), !0);
      },
      (D) => P && n.onfail(D)
    ), () => P = !1;
  });
  const c = /* @__PURE__ */ q(() => Vw(e(r) ?? [])), u = (x) => _(s, xd(e(s), x.id), !0);
  async function d(x) {
    await n.onanswer(x) && (_(s, /* @__PURE__ */ new Set(), !0), _(o, ""));
  }
  async function v(x) {
    x.preventDefault();
    const P = Mr(e(l));
    if (!P || P === n.person.name) return _(i, !1);
    const D = n.people.find((K) => K.id !== n.person.id && K.name.toLowerCase() === P.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${n.person.name} and ${D.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: P }) && _(i, !1);
  }
  function h() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const g = (x) => n.onanswer({ action: "yes", person: n.person.id, faces: x });
  var S = iy(), m = Ze(S), b = f(m);
  {
    var k = (x) => {
      var P = $w(), D = f(P);
      Jl(D);
      var K = p(D, 2), U = p(K, 2);
      F(() => K.disabled = a()), Rt("submit", P, v), ao(D, () => e(l), (ce) => _(l, ce)), J("click", U, () => _(i, !1)), y(x, P);
    }, M = (x) => {
      var P = ey(), D = Ze(P), K = f(D), U = p(D, 2), ce = f(U), $ = p(U, 2), re = p($, 2);
      F(
        (ie) => {
          B(K, n.person.name), B(ce, `See ${ie ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), re.disabled = a();
        },
        [() => yt(n.person.photos)]
      ), J("click", U, () => location.assign(`/?person=${n.person.id}`)), J("click", $, () => (_(l, n.person.name, !0), _(i, !0))), J("click", re, h), y(x, P);
    };
    G(b, (x) => {
      e(i) ? x(k) : x(M, -1);
    });
  }
  var R = p(m, 2);
  {
    var C = (x) => {
      var P = ty();
      y(x, P);
    }, j = (x) => {
      var P = ny(), D = f(P);
      F(() => B(D, `No faces are ${n.person.name ?? ""}’s any more.`)), y(x, P);
    }, A = (x) => {
      var P = ry(), D = Ze(P);
      xt(D, 21, () => e(c), (ce) => ce.level, (ce, $) => {
        var re = ay(), ie = f(re), be = p(ie), Y = f(be);
        F(
          (ee) => {
            B(ie, `${e($).title ?? ""} `), B(Y, ee);
          },
          [() => yt(e($).faces.length)]
        ), J("click", re, () => document.getElementById(e($).level)?.scrollIntoView({ behavior: "smooth" })), y(ce, re);
      });
      var K = p(D, 2), U = f(K);
      F(() => B(U, `Press the ones that are not ${n.person.name ?? ""}.`)), y(x, P);
    };
    G(R, (x) => {
      e(r) === null ? x(C) : e(c).length ? x(A, -1) : x(j, 1);
    });
  }
  var O = p(R, 2);
  xt(O, 17, () => e(c), (x) => x.level, (x, P) => {
    const D = /* @__PURE__ */ q(() => e(P).faces.filter((ae) => !e(s).has(ae.id)).map((ae) => ae.id));
    var K = oy(), U = f(K), ce = f(U), $ = f(ce), re = p(ce, 2);
    {
      var ie = (ae) => {
        var X = sy(), Se = f(X);
        F(() => {
          X.disabled = a() || !e(D).length, B(Se, e(D).length < e(P).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", X, () => g(e(D))), y(ae, X);
      };
      G(re, (ae) => {
        e(P).level !== "said" && ae(ie);
      });
    }
    var be = p(U, 2), Y = f(be), ee = p(be, 2);
    yd(ee, {
      get faces() {
        return e(P).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      fe(K, "id", e(P).level), B($, e(P).title), B(Y, e(P).about);
    }), y(x, K);
  });
  var N = p(O, 2);
  {
    var I = (x) => {
      var P = ly(), D = f(P), K = f(D), U = p(D, 2), ce = f(U), $ = p(U, 2), re = p($, 2), ie = p(re, 2);
      F(
        (be, Y) => {
          B(K, be), U.disabled = a(), B(ce, `Not ${n.person.name ?? ""}`), re.disabled = Y;
        },
        [
          () => yt(e(s).size),
          () => a() || !Mr(e(o))
        ]
      ), Rt("submit", P, (be) => {
        be.preventDefault(), Mr(e(o)) && d({
          action: "name",
          name: Mr(e(o)),
          faces: [...e(s)]
        });
      }), J("click", U, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), ao($, () => e(o), (be) => _(o, be)), J("click", ie, () => _(s, /* @__PURE__ */ new Set(), !0)), y(x, P);
    };
    G(N, (x) => {
      e(s).size && x(I);
    });
  }
  y(t, S), Lt();
}
Ft(["click"]);
var uy = /* @__PURE__ */ E("<option></option>"), dy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), fy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), hy = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), vy = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), gy = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), py = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), my = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), _y = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), by = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), wy = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), yy = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), xy = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), ky = /* @__PURE__ */ E("<button>Show more</button>"), Sy = /* @__PURE__ */ E("<button> </button>"), My = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Ey = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Ty(t, n) {
  Ct(n, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(Bt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(Bt(Kc)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const v = /* @__PURE__ */ q(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), h = /* @__PURE__ */ q(() => Kw(e(r)?.groups ?? [])), g = /* @__PURE__ */ q(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), S = ($) => _(s, $.message, !0);
  let m = 0;
  async function b() {
    clearTimeout(m);
    try {
      _(r, await Vt.people()), ei(l);
    } catch ($) {
      S($);
    }
    e(r)?.matching && (m = setTimeout(b, 1200));
  }
  async function k($) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: re } = await Vt.name($);
      return await b(), $.action === "rename" && M(re, !0), !0;
    } catch (re) {
      return S(re), !1;
    } finally {
      _(o, !1);
    }
  }
  function M($, re = !1) {
    const ie = $ ? `/people?who=${$}` : "/people";
    re ? history.replaceState(null, "", ie) : history.pushState(null, "", ie), _(i, $, !0), scrollTo(0, 0);
  }
  vn(() => (b(), () => clearTimeout(m))), At(() => {
    document.title = e(v) ? `${e(v).name} · People` : "People";
  });
  var R = Ey();
  Rt("popstate", on, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var C = Ze(R);
  el(C, { title: "People" });
  var j = p(C, 2);
  xt(j, 21, () => e(r)?.people ?? [], ($) => $.id, ($, re) => {
    var ie = uy(), be = {};
    F(() => {
      be !== (be = e(re).name) && (ie.value = (ie.__value = e(re).name) ?? "");
    }), y($, ie);
  });
  var A = p(j, 2), O = f(A);
  {
    var N = ($) => {
      var re = dy(), ie = f(re);
      F(() => B(ie, `That did not work: ${e(s) ?? ""}`)), y($, re);
    };
    G(O, ($) => {
      e(s) && $(N);
    });
  }
  var I = p(O, 2);
  {
    var x = ($) => {
      var re = fy();
      y($, re);
    };
    G(I, ($) => {
      e(r)?.failed && $(x);
    });
  }
  var P = p(I, 2);
  {
    var D = ($) => {
      var re = Zn(), ie = Ze(re);
      {
        var be = (Y) => {
          var ee = hy();
          y(Y, ee);
        };
        G(ie, (Y) => {
          e(s) || Y(be);
        });
      }
      y($, re);
    }, K = ($) => {
      var re = vy();
      y($, re);
    }, U = ($) => {
      var re = gy(), ie = Ze(re), be = p(ie, 2);
      no(be, () => e(v).id, (Y) => {
        cy(Y, {
          get person() {
            return e(v);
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
          onfail: S
        });
      }), J("click", ie, () => M(null)), y($, re);
    }, ce = ($) => {
      var re = My(), ie = Ze(re);
      {
        var be = (Te) => {
          var Me = wy();
          xt(Me, 21, () => e(r).people, (Qe) => Qe.id, (Qe, We) => {
            var tt = by(), it = f(tt);
            {
              var kt = (ut) => {
                var Et = py();
                F(() => fe(Et, "src", `/f/${e(We).face ?? ""}`)), y(ut, Et);
              }, Ne = (ut) => {
                var Et = my();
                y(ut, Et);
              };
              G(it, (ut) => {
                e(We).face ? ut(kt) : ut(Ne, -1);
              });
            }
            var Ke = p(it, 2), he = f(Ke), pe = p(Ke, 2), Ae = f(pe), Re = p(pe, 2);
            {
              var ct = (ut) => {
                var Et = _y(), te = f(Et);
                F((oe) => B(te, `${oe ?? ""} to check`), [() => yt(e(We).unsure)]), y(ut, Et);
              };
              G(Re, (ut) => {
                e(We).unsure && ut(ct);
              });
            }
            F(
              (ut) => {
                B(he, e(We).name), B(Ae, `${ut ?? ""} ${e(We).photos === 1 ? "photo" : "photos"}`);
              },
              [() => yt(e(We).photos)]
            ), J("click", tt, () => M(e(We).id)), y(Qe, tt);
          }), y(Te, Me);
        };
        G(ie, (Te) => {
          e(r).people.length && Te(be);
        });
      }
      var Y = p(ie, 2);
      {
        var ee = (Te) => {
          var Me = xy(), Qe = p(f(Me), 4);
          xt(Qe, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (it) => it.grp, (it, kt) => {
            Gc(it, {
              get group() {
                return e(kt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: S
            });
          });
          var We = p(Qe, 2);
          {
            var tt = (it) => {
              var kt = yy(), Ne = f(kt), Ke = f(Ne);
              F((he) => B(Ke, `Show all ${he ?? ""}`), [() => yt(e(h).pets.length)]), J("click", Ne, () => _(d, !0)), y(it, kt);
            };
            G(We, (it) => {
              e(h).pets.length > a && !e(d) && it(tt);
            });
          }
          y(Te, Me);
        };
        G(Y, (Te) => {
          e(h).pets.length && Te(ee);
        });
      }
      var ae = p(Y, 2), X = f(ae), Se = f(X), Pe = p(X, 2), ue = f(Pe);
      {
        var ve = (Te) => {
          var Me = un("Finding more photos of the people you named…");
          y(Te, Me);
        }, xe = (Te) => {
          var Me = un();
          F((Qe) => B(Me, `${Qe ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => yt(e(h).likely.length)]), y(Te, Me);
        }, qe = (Te) => {
          var Me = un("Everybody you seem to know has a name.");
          y(Te, Me);
        };
        G(ue, (Te) => {
          e(r).matching ? Te(ve) : e(h).likely.length ? Te(xe, 1) : Te(qe, -1);
        });
      }
      var me = p(Pe, 2);
      xt(me, 17, () => e(g).slice(0, e(c)), (Te) => Te.grp, (Te, Me) => {
        Gc(Te, {
          get group() {
            return e(Me);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: S
        });
      });
      var Ee = p(me, 2), se = f(Ee);
      {
        var _e = (Te) => {
          var Me = ky();
          J("click", Me, () => _(c, e(c) + Kc)), y(Te, Me);
        };
        G(se, (Te) => {
          e(g).length > e(c) && Te(_e);
        });
      }
      var Ge = p(se, 2);
      {
        var st = (Te) => {
          var Me = Sy(), Qe = f(Me);
          F((We) => B(Qe, `Include ${We ?? ""} who look like strangers`), [() => yt(e(h).others.length)]), J("click", Me, () => _(u, !0)), y(Te, Me);
        };
        G(Ge, (Te) => {
          e(h).others.length && !e(u) && Te(st);
        });
      }
      F(() => B(Se, e(r).people.length ? "Who else is here" : "Who is here")), y($, re);
    };
    G(P, ($) => {
      e(r) === null ? $(D) : e(r).ready ? e(v) ? $(U, 2) : $(ce, -1) : $(K, 1);
    });
  }
  y(t, R), Lt();
}
Ft(["click"]);
Dv();
di();
const Ay = { "/add": Ng, "/people": Ty, "/out": qw };
Vf(Ay[location.pathname] ?? _w, { target: document.getElementById("app") });
