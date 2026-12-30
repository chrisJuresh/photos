var Qo = Array.isArray, Hd = Array.prototype.indexOf, Lo = Array.prototype.includes, $o = Array.from, qd = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, Yd = Object.getOwnPropertyDescriptors, uu = Object.prototype, Ud = Array.prototype, ai = Object.getPrototypeOf, Ii = Object.isExtensible;
function ws(n) {
  return typeof n == "function";
}
const Kt = () => {
};
function Wd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function du() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ri(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function Qr(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Cn = 2, Ps = 4, el = 8, fu = 1 << 24, ma = 16, ba = 32, ur = 64, zl = 128, _a = 512, Tn = 1024, An = 2048, za = 4096, Gn = 8192, la = 16384, rs = 32768, Ol = 1 << 25, dr = 65536, No = 1 << 17, Kd = 1 << 18, Ds = 1 << 19, Gd = 1 << 20, Ya = 1 << 25, ns = 65536, Io = 1 << 21, Ss = 1 << 22, Tr = 1 << 23, Ar = Symbol("$state"), hu = Symbol("legacy props"), Xd = Symbol(""), vu = Symbol("attributes"), Cl = Symbol("class"), Ll = Symbol("style"), Nl = Symbol("text"), To = Symbol("form reset"), ho = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Vd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function gu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Jd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Zd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Qd(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function $d() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ef(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function tf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function nf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function af() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function rf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function sf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function of() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const lf = 1, cf = 2, pu = 4, uf = 8, df = 16, ff = 1, hf = 4, vf = 8, gf = 16, pf = 1, mf = 2, _f = 4, mu = 1, bf = 2, En = Symbol("uninitialized"), wf = "http://www.w3.org/1999/xhtml";
function yf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function xf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function kf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function _u(n) {
  return n === this.v;
}
function Sf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function bu(n) {
  return !Sf(n, this.v);
}
const Mf = [];
function Di(n, t = !1, a = !1) {
  return Ao(n, /* @__PURE__ */ new Map(), "", Mf, null, a);
}
function Ao(n, t, a, r, s = null, o = !1) {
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
    if (Qo(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Ao(u, t, a, r, null, o));
      }
      return i;
    }
    if (ai(n) === uu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Ao(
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
      return Ao(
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
let In = null;
function zs(n) {
  In = n;
}
function Lt(n, t = !1, a) {
  In = {
    p: In,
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
    In
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      ju(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, In = t.p, n ?? /** @type {T} */
  {};
}
function wu() {
  return !0;
}
let Jr = [];
function yu() {
  var n = Jr;
  Jr = [], Wd(n);
}
function Aa(n) {
  if (Jr.length === 0 && !ao) {
    var t = Jr;
    queueMicrotask(() => {
      t === Jr && yu();
    });
  }
  Jr.push(n);
}
function Ef() {
  for (; Jr.length > 0; )
    yu();
}
function xu(n) {
  var t = Ft;
  if (t === null)
    return Wt.f |= Tr, n;
  if ((t.f & rs) === 0 && (t.f & Ps) === 0)
    throw n;
  Sr(n, t);
}
function Sr(n, t) {
  if (!(t !== null && (t.f & la) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & zl) !== 0) {
        if ((t.f & rs) === 0)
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
const Tf = -7169;
function _n(n, t) {
  n.f = n.f & Tf | t;
}
function si(n) {
  (n.f & _a) !== 0 || n.deps === null ? _n(n, Tn) : _n(n, za);
}
function ku(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Cn) === 0 || (t.f & ns) === 0 || (t.f ^= ns, ku(
        /** @type {Derived} */
        t.deps
      ));
}
function Su(n, t, a) {
  (n.f & An) !== 0 ? t.add(n) : (n.f & za) !== 0 && a.add(n), ku(n.deps), _n(n, Tn);
}
let bo = !1;
function Af(n) {
  var t = bo;
  try {
    return bo = !1, [n(), bo];
  } finally {
    bo = t;
  }
}
function oi(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Aa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Fi = !1;
function Rf() {
  Fi || (Fi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[To]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Pf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  po(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function Ka(n) {
  var t = Wt, a = Ft;
  wa(null), Wa(null);
  try {
    return n();
  } finally {
    wa(t), Wa(a);
  }
}
function zf(n, t, a, r = a) {
  n.addEventListener(t, () => Ka(a));
  const s = (
    /** @type {any} */
    n[To]
  );
  s ? n[To] = () => {
    s(), r(!0);
  } : n[To] = () => r(!0), Rf();
}
function Mu(n) {
  let t = 0, a = as(0), r;
  return () => {
    di() && (e(a), tl(() => (t === 0 && (r = fn(() => n(() => ro(a)))), t += 1, () => {
      Aa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ro(a));
      });
    })));
  };
}
var Of = dr | Ds;
function Cf(n, t, a, r) {
  new Lf(n, t, a, r);
}
class Lf {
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
  #_ = Mu(() => (this.#d = as(this.#g), () => {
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
      l.b = this, l.f |= zl, r(o);
    }, this.parent = /** @type {Effect} */
    Ft.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = js(() => {
      this.#h();
    }, Of);
  }
  #m() {
    try {
      this.#o = ga(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Aa(s), a && (this.#i = ga(() => {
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
        kf();
        return;
      }
      a = !0, r && of(), this.#i !== null && es(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Sr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = ga(() => t(this.#e)), Aa(() => {
      var a = this.#s = document.createDocumentFragment(), r = lr();
      a.append(r), this.#o = this.#v(() => ga(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, es(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = ga(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        hi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = ga(() => a(this.#e));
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
    Su(t, this.#f, this.#p);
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
    var a = Ft, r = Wt, s = In;
    Wa(this.#r), wa(this.#r), zs(this.#r.ctx);
    try {
      return Rr.ensure(), t();
    } catch (o) {
      return xu(o), null;
    } finally {
      Wa(a), wa(r), zs(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && es(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Aa(() => {
      this.#u = !1, this.#d && Os(this.#d, this.#g);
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
    this.#o && (aa(this.#o), this.#o = null), this.#a && (aa(this.#a), this.#a = null), this.#i && (aa(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return ga(() => {
            var i = (
              /** @type {Effect} */
              Ft
            );
            i.b = this, i.f |= zl, a(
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
    Aa(() => {
      var s;
      try {
        s = this.transform_error(t);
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
function Nf(n, t, a, r) {
  const s = oo;
  var o = n.filter((p) => !p.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ft
  ), c = If(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & la) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        Sr(x, i);
      }
      Do();
    }
  }
  var m = Eu();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function h() {
    Promise.all(a.map((p) => /* @__PURE__ */ Df(p))).then(d).catch((p) => Sr(p, i)).finally(m);
  }
  u ? u.then(() => {
    c(), h(), Do();
  }) : h();
}
function If() {
  var n = (
    /** @type {Effect} */
    Ft
  ), t = Wt, a = In, r = (
    /** @type {Batch} */
    Dt
  );
  return function(o = !0) {
    Wa(n), wa(t), zs(a), o && (n.f & la) === 0 && (r?.activate(), r?.apply());
  };
}
function Do(n = !0) {
  Wa(null), wa(null), zs(null), n && Dt?.deactivate();
}
function Eu() {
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
function oo(n) {
  var t = Cn | An;
  return Ft !== null && (Ft.f |= Ds), {
    ctx: In,
    deps: null,
    effects: null,
    equals: _u,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      En
    ),
    wv: 0,
    parent: Ft,
    ac: null
  };
}
const Js = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Df(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ft
  );
  r === null && Jd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = as(
    /** @type {V} */
    En
  ), l = !Wt, i = /* @__PURE__ */ new Set();
  return Qf(() => {
    var c = (
      /** @type {Effect} */
      Ft
    ), u = du();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (p) => {
        p !== ho && u.reject(p);
      }).finally(Do);
    } catch (p) {
      u.reject(p), Do();
    }
    var d = (
      /** @type {Batch} */
      Dt
    );
    if (l) {
      if ((c.f & rs) !== 0)
        var m = Eu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Js);
      else
        for (const p of i.values())
          p.reject(Js);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (p, x = void 0) => {
      m?.(), i.delete(u), x !== Js && (d.activate(), x ? (o.f |= Tr, Os(o, x)) : ((o.f & Tr) !== 0 && (o.f ^= Tr), Os(o, p)), d.deactivate());
    };
    u.promise.then(h, (p) => h(null, p || "unknown"));
  }), po(() => {
    for (const c of i)
      c.reject(Js);
  }), new Promise((c) => {
    function u(d) {
      function m() {
        d === s ? c(o) : u(s);
      }
      d.then(m, m);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function U(n) {
  const t = /* @__PURE__ */ oo(n);
  return Uu(t), t;
}
// @__NO_SIDE_EFFECTS__
function vo(n) {
  const t = /* @__PURE__ */ oo(n);
  return t.equals = bu, t;
}
function Ff(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      aa(
        /** @type {Effect} */
        t[a]
      );
  }
}
function li(n) {
  var t, a = Ft, r = n.parent;
  if (!fr && r !== null && n.v !== En && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (la | Gn)) !== 0)
    return yf(), n.v;
  Wa(r);
  try {
    n.f &= ~ns, Ff(n), t = Xu(n);
  } finally {
    Wa(a);
  }
  return t;
}
function Tu(n) {
  var t = li(n);
  if (!n.equals(t) && (n.wv = Ku(), (!Dt?.is_fork || n.deps === null) && (Dt !== null ? (Dt.capture(n, t, !0), Il?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    _n(n, Tn);
    return;
  }
  fr || (Ra !== null ? (di() || Dt?.is_fork) && Ra.set(n, t) : si(n));
}
function jf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Ka(() => {
        t.ac.abort(ho), t.ac = null;
      }), t.fn !== null && (t.teardown = Kt), lo(t, 0), fi(t));
}
function Au(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Cs(t);
}
let cl = null, ds = null, Dt = null, Il = null, Ra = null, Dl = null, ao = !1, ul = !1, ys = null, Ro = null;
var ji = 0;
let Bf = 1;
class Rr {
  id = Bf++;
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
    ds === null ? cl = ds = this : (ds.#t = this, this.#n = ds), ds = this;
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
        _n(s, An), a(s);
      for (s of r.m)
        _n(s, za), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, ji++ > 1e3 && (this.#v(), qf());
    for (const c of this.#c)
      this.#u.delete(c), _n(c, An), this.schedule(c);
    for (const c of this.#u)
      _n(c, za), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ys = [], r = [], s = Ro = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw zu(c), this.#_() || this.discard(), u;
      }
    if (Dt = null, s.length > 0) {
      var o = Rr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ys = null, Ro = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Pu(c, u);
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
    this.#l.clear(), Il = this, Bi(r), Bi(a), Il = null, this.#i?.resolve();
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
    t.f ^= Tn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (ba | ur)) !== 0, i = l && (o & Tn) !== 0, c = i || (o & Gn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Tn : (o & Ps) !== 0 ? a.push(s) : mo(s) && ((o & ma) !== 0 && this.#u.add(s), Cs(s));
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
      if (s !== null && !((r.f & Cn) !== 0 && (r.f & (An | za)) === 0))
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
            o & (Ss | ma) && !this.async_deriveds.has(l) && (this.#u.delete(l), _n(l, An), this.schedule(l));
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
      Su(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== En && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Tr) === 0 && (this.current.set(t, [a, r]), Ra?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Dt = this;
  }
  deactivate() {
    Dt = null, Ra = null;
  }
  flush() {
    try {
      ul = !0, Dt = this, this.#m();
    } finally {
      ji = 0, Dl = null, ys = null, Ro = null, ul = !1, Dt = null, Ra = null, $r.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Js);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let m = cl; m !== null; m = m.#t) {
      var t = m.id < this.id, a = [];
      for (const [h, [p, x]] of this.current) {
        if (m.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(h)[0]
          );
          if (t && p !== r)
            m.current.set(h, [p, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const x = m.async_deriveds.get(h);
          x && p.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...m.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        m.current.get(h)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && m.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              m.unskip_effect(h, (p) => {
                (p.f & (ma | Ss)) !== 0 ? m.schedule(p) : m.#h([p]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ru(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([h, p]) => {
            const x = this.current.get(h);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (la | Gn | No)) === 0 && ii(h, u, i) && ((h.f & (Ss | ma)) !== 0 ? (_n(h, An), m.schedule(h)) : m.#c.add(h));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var d of m.#s)
              m.#y(d, [], []);
            m.#s = [];
          }
          m.deactivate();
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
    this.#d || (this.#d = !0, Aa(() => {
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
    return (this.#i ??= du()).promise;
  }
  static ensure() {
    if (Dt === null) {
      const t = Dt = new Rr();
      !ul && !ao && Aa(() => {
        t.#e || t.flush();
      });
    }
    return Dt;
  }
  apply() {
    {
      Ra = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Dl = t, t.b?.is_pending && (t.f & (Ps | el | fu)) !== 0 && (t.f & rs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ys !== null && a === Ft && (Wt === null || (Wt.f & Cn) === 0))
        return;
      if ((r & (ur | ba)) !== 0) {
        if ((r & Tn) === 0)
          return;
        a.f ^= Tn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? cl = a : t.#t = a, a === null ? ds = t : a.#n = t, this.linked = !1;
    }
  }
}
function Hf(n) {
  var t = ao;
  ao = !0;
  try {
    for (var a; ; ) {
      if (Ef(), Dt === null)
        return (
          /** @type {T} */
          a
        );
      Dt.flush();
    }
  } finally {
    ao = t;
  }
}
function qf() {
  try {
    tf();
  } catch (n) {
    Sr(n, Dl);
  }
}
let nr = null;
function Bi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (la | Gn)) === 0 && mo(r) && (nr = /* @__PURE__ */ new Set(), Cs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Hu(r), nr?.size > 0)) {
        $r.clear();
        for (const s of nr) {
          if ((s.f & (la | Gn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            nr.has(l) && (nr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (la | Gn)) === 0 && Cs(c);
          }
        }
        nr.clear();
      }
    }
    nr = null;
  }
}
function Ru(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Cn) !== 0 ? Ru(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Ss | ma)) !== 0 && (o & An) === 0 && ii(s, t, r) && (_n(s, An), ci(
        /** @type {Effect} */
        s
      ));
    }
}
function ii(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Lo.call(t, s))
        return !0;
      if ((s.f & Cn) !== 0 && ii(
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
function ci(n) {
  Dt.schedule(n);
}
function Pu(n, t) {
  if (!((n.f & ba) !== 0 && (n.f & Tn) !== 0)) {
    (n.f & An) !== 0 ? t.d.push(n) : (n.f & za) !== 0 && t.m.push(n), _n(n, Tn);
    for (var a = n.first; a !== null; )
      Pu(a, t), a = a.next;
  }
}
function zu(n) {
  _n(n, Tn);
  for (var t = n.first; t !== null; )
    zu(t), t = t.next;
}
let Fo = /* @__PURE__ */ new Set();
const $r = /* @__PURE__ */ new Map();
let Ou = !1;
function as(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: _u,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function $(n, t) {
  const a = as(n);
  return Uu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Yf(n, t = !1, a = !0) {
  const r = as(n);
  return t || (r.equals = bu), r;
}
function _(n, t, a = !1) {
  Wt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Pa || (Wt.f & No) !== 0) && wu() && (Wt.f & (Cn | ma | Ss | No)) !== 0 && (Ua === null || !Ua.has(n)) && sf();
  let r = a ? Bt(t) : t;
  return Os(n, r, Ro);
}
function Os(n, t, a = null) {
  if (!n.equals(t)) {
    $r.set(n, fr ? t : n.v);
    var r = Rr.ensure();
    if (r.capture(n, t), (n.f & Cn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & An) !== 0 && li(s), Ra === null && si(s);
    }
    n.wv = Ku(), Cu(n, An, a), Ft !== null && (Ft.f & Tn) !== 0 && (Ft.f & (ba | ur)) === 0 && (ha === null ? th([n]) : ha.push(n)), !r.is_fork && Fo.size > 0 && !Ou && Uf();
  }
  return t;
}
function Uf() {
  Ou = !1;
  for (const n of Fo) {
    (n.f & Tn) !== 0 && _n(n, za);
    let t;
    try {
      t = mo(n);
    } catch {
      t = !0;
    }
    t && Cs(n);
  }
  Fo.clear();
}
function ui(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function ro(n) {
  _(n, n.v + 1);
}
function Cu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & An) === 0;
      if (c && _n(l, t), (i & No) !== 0)
        Fo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Cn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ra?.delete(u), (i & ns) === 0 && (i & _a && (Ft === null || (Ft.f & Io) === 0) && (l.f |= ns), Cu(u, za, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & ma) !== 0 && nr !== null && nr.add(d), a !== null ? a.push(d) : ci(d);
      }
    }
}
function Bt(n) {
  if (typeof n != "object" || n === null || Ar in n)
    return n;
  const t = ai(n);
  if (t !== uu && t !== Ud)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Qo(n), s = /* @__PURE__ */ $(0), o = ts, l = (i) => {
    if (ts === o)
      return i();
    var c = Wt, u = ts;
    wa(null), Yi(o);
    var d = i();
    return wa(c), Yi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && af();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var m = /* @__PURE__ */ $(u.value);
          return a.set(c, m), m;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ $(En));
            a.set(c, d), ro(s);
          }
        } else
          _(u, En), ro(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Ar)
          return n;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || Er(i, c)?.writable) && (d = l(() => {
          var p = Bt(m ? i[c] : En), x = /* @__PURE__ */ $(p);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === En ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var m = a.get(c), h = m?.v;
          if (m !== void 0 && h !== En)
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
        var u = a.get(c), d = u !== void 0 && u.v !== En || Reflect.has(i, c);
        if (u !== void 0 || Ft !== null && (!d || Er(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Bt(i[c]) : En, p = /* @__PURE__ */ $(h);
            return p;
          }), a.set(c, u));
          var m = e(u);
          if (m === En)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), h = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          m.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? _(x, En) : p in i && (x = l(() => /* @__PURE__ */ $(En)), a.set(p + "", x));
          }
        if (m === void 0)
          (!h || Er(i, c)?.writable) && (m = l(() => /* @__PURE__ */ $(void 0)), _(m, Bt(u)), a.set(c, m));
        else {
          h = m.v !== En;
          var b = l(() => Bt(u));
          _(m, b);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && _(k, S + 1);
          }
          ro(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var h = a.get(m);
          return h === void 0 || h.v !== En;
        });
        for (var [u, d] of a)
          d.v !== En && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        rf();
      }
    }
  );
}
function Hi(n) {
  try {
    if (n !== null && typeof n == "object" && Ar in n)
      return n[Ar];
  } catch {
  }
  return n;
}
function Wf(n, t) {
  return Object.is(Hi(n), Hi(t));
}
var ln, Lu, Nu, Iu, Du;
function Kf() {
  if (ln === void 0) {
    ln = window, Lu = document, Nu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Iu = Er(t, "firstChild").get, Du = Er(t, "nextSibling").get, Ii(n) && (n[Cl] = void 0, n[vu] = null, n[Ll] = void 0, n.__e = void 0), Ii(a) && (a[Nl] = void 0);
  }
}
function lr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function ar(n) {
  return (
    /** @type {TemplateNode | null} */
    Iu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function go(n) {
  return (
    /** @type {TemplateNode | null} */
    Du.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ ar(n);
}
function Qe(n, t = !1) {
  {
    var a = /* @__PURE__ */ ar(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ go(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ go(r);
  return r;
}
function Gf(n) {
  n.textContent = "";
}
function Fu() {
  return !1;
}
function Xf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Vf(n) {
  Ft === null && (Wt === null && ef(), $d()), fr && Qd();
}
function Jf(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function hr(n, t) {
  var a = Ft;
  a !== null && (a.f & Gn) !== 0 && (n |= Gn);
  var r = {
    ctx: In,
    deps: null,
    nodes: null,
    f: n | An | _a,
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
  if ((n & Ps) !== 0)
    ys !== null ? ys.push(r) : Rr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Cs(r);
    } catch (l) {
      throw aa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ds) === 0 && (s = s.first, (n & ma) !== 0 && (n & dr) !== 0 && s !== null && (s.f |= dr));
  }
  if (s !== null && (s.parent = a, a !== null && Jf(s, a), Wt !== null && (Wt.f & Cn) !== 0 && (n & ur) === 0)) {
    var o = (
      /** @type {Derived} */
      Wt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function di() {
  return Wt !== null && !Pa;
}
function po(n) {
  const t = hr(el, null);
  return _n(t, Tn), t.teardown = n, t;
}
function Pt(n) {
  Vf();
  var t = (
    /** @type {Effect} */
    Ft.f
  ), a = !Wt && (t & ba) !== 0 && In !== null && !In.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      In
    );
    (r.e ??= []).push(n);
  } else
    return ju(n);
}
function ju(n) {
  return hr(Ps | Gd, n);
}
function Zf(n) {
  Rr.ensure();
  const t = hr(ur | Ds, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? es(t, () => {
      aa(t), r(void 0);
    }) : (aa(t), r(void 0));
  });
}
function Fs(n) {
  return hr(Ps, n);
}
function Qf(n) {
  return hr(Ss | Ds, n);
}
function tl(n, t = 0) {
  return hr(el | t, n);
}
function L(n, t = [], a = [], r = []) {
  Nf(r, t, a, (s) => {
    hr(el, () => {
      n(...s.map(e));
    });
  });
}
function js(n, t = 0) {
  var a = hr(ma | t, n);
  return a;
}
function ga(n) {
  return hr(ba | Ds, n);
}
function Bu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = fr, r = Wt;
    qi(!0), wa(null);
    try {
      t.call(null);
    } finally {
      qi(a), wa(r);
    }
  }
}
function fi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Ka(() => {
      s.abort(ho);
    });
    var r = a.next;
    (a.f & ur) !== 0 ? a.parent = null : aa(a, t), a = r;
  }
}
function $f(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & ba) === 0 && aa(t), t = a;
  }
}
function aa(n, t = !0) {
  var a = !1;
  (t || (n.f & Kd) !== 0) && n.nodes !== null && n.nodes.end !== null && (eh(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Ol, fi(n, t && !a), lo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Bu(n), n.f ^= Ol, n.f |= la;
  var s = n.parent;
  s !== null && s.first !== null && Hu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function eh(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ go(n);
    n.remove(), n = a;
  }
}
function Hu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function es(n, t, a = !0) {
  var r = [];
  qu(n, r, !0);
  var s = () => {
    a && aa(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function qu(n, t, a) {
  if ((n.f & Gn) === 0) {
    n.f ^= Gn;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & ur) === 0) {
        var l = (s.f & dr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & ba) !== 0 && (n.f & ma) !== 0;
        qu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function jo(n) {
  Yu(n, !0);
}
function Yu(n, t) {
  if ((n.f & Gn) !== 0) {
    n.f ^= Gn, (n.f & Tn) === 0 && (_n(n, An), Rr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & dr) !== 0 || (a.f & ba) !== 0;
      Yu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function hi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ go(a);
      t.append(a), a = s;
    }
}
let Po = !1, fr = !1;
function qi(n) {
  fr = n;
}
let Wt = null, Pa = !1;
function wa(n) {
  Wt = n;
}
let Ft = null;
function Wa(n) {
  Ft = n;
}
let Ua = null;
function Uu(n) {
  Wt !== null && (Ua ??= /* @__PURE__ */ new Set()).add(n);
}
let ta = null, oa = 0, ha = null;
function th(n) {
  ha = n;
}
let Wu = 1, Zr = 0, ts = Zr;
function Yi(n) {
  ts = n;
}
function Ku() {
  return ++Wu;
}
function mo(n) {
  var t = n.f;
  if ((t & An) !== 0)
    return !0;
  if (t & Cn && (n.f &= ~ns), (t & za) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (mo(
        /** @type {Derived} */
        o
      ) && Tu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & _a) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ra === null && _n(n, Tn);
  }
  return !1;
}
function Gu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ua !== null && Ua.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Cn) !== 0 ? Gu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? _n(o, An) : (o.f & Tn) !== 0 && _n(o, za), ci(
        /** @type {Effect} */
        o
      ));
    }
}
function Xu(n) {
  var t = ta, a = oa, r = ha, s = Wt, o = Ua, l = In, i = Pa, c = ts, u = n.f;
  ta = /** @type {null | Value[]} */
  null, oa = 0, ha = null, Wt = (u & (ba | ur)) === 0 ? n : null, Ua = null, zs(n.ctx), Pa = !1, ts = ++Zr, n.ac !== null && (Ka(() => {
    n.ac.abort(ho);
  }), n.ac = null);
  try {
    n.f |= Io;
    var d = (
      /** @type {Function} */
      n.fn
    ), m = d();
    n.f |= rs;
    var h = n.deps, p = Dt?.is_fork;
    if (ta !== null) {
      var x;
      if (p || lo(n, oa), h !== null && oa > 0)
        for (h.length = oa + ta.length, x = 0; x < ta.length; x++)
          h[oa + x] = ta[x];
      else
        n.deps = h = ta;
      if (di() && (n.f & _a) !== 0)
        for (x = oa; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !p && h !== null && oa < h.length && (lo(n, oa), h.length = oa);
    if (wu() && ha !== null && !Pa && h !== null && (n.f & (Cn | za | An)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      ha.length; x++)
        Gu(
          ha[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (Zr++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = Zr;
      if (t !== null)
        for (const b of t)
          b.rv = Zr;
      ha !== null && (r === null ? r = ha : r.push(.../** @type {Source[]} */
      ha));
    }
    return (n.f & Tr) !== 0 && (n.f ^= Tr), m;
  } catch (b) {
    return xu(b);
  } finally {
    n.f ^= Io, ta = t, oa = a, ha = r, Wt = s, Ua = o, zs(l), Pa = i, ts = c;
  }
}
function nh(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Hd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Cn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ta === null || !Lo.call(ta, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & _a) !== 0 && (o.f ^= _a, o.f &= ~ns), o.v !== En && si(o), o.ac !== null && Ka(() => {
      o.ac.abort(ho), o.ac = null, _n(o, An);
    }), jf(o), lo(o, 0);
  }
}
function lo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      nh(n, a[r]);
}
function Cs(n) {
  var t = n.f;
  if ((t & la) === 0) {
    _n(n, Tn);
    var a = Ft, r = Po;
    Ft = n, Po = (t & (ba | ur)) === 0;
    try {
      (t & (ma | fu)) !== 0 ? $f(n) : fi(n), Bu(n);
      var s = Xu(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Wu;
      var o;
    } finally {
      Po = r, Ft = a;
    }
  }
}
async function Pr() {
  await Promise.resolve(), Hf();
}
function e(n) {
  var t = n.f, a = (t & Cn) !== 0;
  if (Wt !== null && !Pa) {
    var r = Ft !== null && (Ft.f & la) !== 0;
    if (!r && (Ua === null || !Ua.has(n))) {
      var s = Wt.deps;
      if ((Wt.f & Io) !== 0)
        n.rv < Zr && (n.rv = Zr, ta === null && s !== null && s[oa] === n ? oa++ : ta === null ? ta = [n] : ta.push(n));
      else {
        Wt.deps ??= [], Lo.call(Wt.deps, n) || Wt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Wt] : Lo.call(o, Wt) || o.push(Wt);
      }
    }
  }
  if (fr && $r.has(n))
    return $r.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (fr) {
      var i = l.v;
      return ((l.f & Tn) === 0 && l.reactions !== null || Ju(l)) && (i = li(l)), $r.set(l, i), i;
    }
    var c = (l.f & _a) === 0 && !Pa && Wt !== null && (Po || (Wt.f & _a) !== 0), u = (l.f & rs) === 0;
    mo(l) && (c && (l.f |= _a), Tu(l)), c && !u && (Au(l), Vu(l));
  }
  if (Ra?.has(n))
    return Ra.get(n);
  if ((n.f & Tr) !== 0)
    throw n.v;
  return n.v;
}
function Vu(n) {
  if (n.f |= _a, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Cn) !== 0 && (t.f & _a) === 0 && (Au(
        /** @type {Derived} */
        t
      ), Vu(
        /** @type {Derived} */
        t
      ));
}
function Ju(n) {
  if (n.v === En) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if ($r.has(t) || (t.f & Cn) !== 0 && Ju(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function fn(n) {
  var t = Pa;
  try {
    return Pa = !0, n();
  } finally {
    Pa = t;
  }
}
const ah = ["touchstart", "touchmove"];
function rh(n) {
  return ah.includes(n);
}
const Zs = Symbol("events"), Zu = /* @__PURE__ */ new Set(), Fl = /* @__PURE__ */ new Set();
function Qu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || jl.call(t, o), !o.cancelBubble)
      return Ka(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Aa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function sh(n, t, a, r = {}) {
  var s = Qu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function zt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = Qu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && po(() => {
    t.removeEventListener(n, l, o);
  });
}
function ee(n, t, a) {
  (t[Zs] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    Zu.add(n[t]);
  for (var a of Fl)
    a(n);
}
let Ui = null;
function jl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ui = n;
  var l = 0, i = Ui === n && n[Zs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[Zs] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    qd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Wt, m = Ft;
    wa(null), Wa(null);
    try {
      for (var h, p = []; o !== null && o !== t; ) {
        try {
          var x = o[Zs]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (b) {
          h ? p.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of p)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[Zs] = t, delete n.currentTarget, wa(d), Wa(m);
    }
  }
}
const oh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function lh(n) {
  return (
    /** @type {string} */
    oh?.createHTML(n) ?? n
  );
}
function $u(n) {
  var t = Xf("template");
  return t.innerHTML = lh(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ls(n, t) {
  var a = (
    /** @type {Effect} */
    Ft
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & mu) !== 0, r = (t & bf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = $u(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ar(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Nu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ar(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ls(i, c);
    } else
      Ls(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function ih(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & mu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        $u(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ ar(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ ar(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ar(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ ar(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ar(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ls(d, m);
    } else
      Ls(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Fn(n, t) {
  return /* @__PURE__ */ ih(n, t, "svg");
}
function un(n = "") {
  {
    var t = lr(n + "");
    return Ls(t, t), t;
  }
}
function na() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = lr();
  return n.append(t, a), Ls(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Bl = !0;
function N(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Nl] ??= n.nodeValue) && (n[Nl] = a, n.nodeValue = `${a}`);
}
function ch(n, t) {
  return uh(n, t);
}
const wo = /* @__PURE__ */ new Map();
function uh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Kf();
  var c = void 0, u = Zf(() => {
    var d = a ?? t.appendChild(lr());
    Cf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        Lt({});
        var x = (
          /** @type {ComponentContext} */
          In
        );
        o && (x.c = o), s && (r.$$events = s), Bl = l, c = n(p, r) || {}, Bl = !0, Nt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), h = (p) => {
      for (var x = 0; x < p.length; x++) {
        var b = p[x];
        if (!m.has(b)) {
          m.add(b);
          var g = rh(b);
          for (const R of [t, document]) {
            var k = wo.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), wo.set(R, k));
            var S = k.get(b);
            S === void 0 ? (R.addEventListener(b, jl, { passive: g }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return h($o(Zu)), Fl.add(h), () => {
      for (var p of m)
        for (const g of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            wo.get(g)
          ), b = (
            /** @type {number} */
            x.get(p)
          );
          --b == 0 ? (g.removeEventListener(p, jl), x.delete(p), x.size === 0 && wo.delete(g)) : x.set(p, b);
        }
      Fl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return dh.set(c, u), c;
}
let dh = /* @__PURE__ */ new WeakMap();
class nl {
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
        jo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (jo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (aa(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            hi(l, u), u.append(lr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            aa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), es(l, i, !1)) : i();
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
      a.includes(r) || (aa(s.effect), this.#t.delete(r));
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
    ), s = Fu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = lr();
        o.append(l), this.#t.set(t, {
          effect: ga(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          ga(() => a(this.anchor))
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
  var r = new nl(n), s = a ? dr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  js(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const fh = Symbol("NaN");
function io(n, t, a) {
  var r = new nl(n);
  js(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    fh), r.ensure(s, a);
  });
}
function Ta(n, t) {
  return t;
}
function hh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let m = t[i];
    es(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Hl(n, $o(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      Gf(d), d.append(u), n.items.clear();
    }
    Hl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Hl(n, t, a = !0) {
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
      o.f |= Ya;
      const l = document.createDocumentFragment();
      hi(o, l);
    } else
      aa(t[s], a);
  }
}
var Wi;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & pu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(lr());
  }
  var d = null, m = /* @__PURE__ */ vo(() => {
    var R = a();
    return (
      /** @type {V[]} */
      Qo(R) ? R : R == null ? [] : $o(R)
    );
  }), h, p = /* @__PURE__ */ new Map(), x = !0;
  function b(R) {
    (S.effect.f & la) === 0 && (S.pending.delete(R), S.fallback = d, vh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Ya) === 0 ? jo(d) : (d.f ^= Ya, Qs(d, null, l)) : es(d, () => {
      d = null;
    })));
  }
  function g(R) {
    S.pending.delete(R);
  }
  var k = js(() => {
    h = /** @type {V[]} */
    e(m);
    for (var R = h.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Dt
    ), T = Fu(), P = 0; P < R; P += 1) {
      var j = h[P], D = r(j, P), O = x ? null : i.get(D);
      O ? (O.v && Os(O.v, j), O.i && Os(O.i, P), T && I.unskip_effect(O.e)) : (O = gh(
        i,
        x ? l : Wi ??= lr(),
        j,
        D,
        P,
        s,
        t,
        a
      ), x || (O.e.f |= Ya), i.set(D, O)), z.add(D);
    }
    if (R === 0 && o && !d && (x ? d = ga(() => o(l)) : (d = ga(() => o(Wi ??= lr())), d.f |= Ya)), R > z.size && Zd(), !x)
      if (p.set(I, z), T) {
        for (const [C, B] of i)
          z.has(C) || I.skip_effect(B.e);
        I.oncommit(b), I.ondiscard(g);
      } else
        b(I);
    e(m);
  }), S = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function Gs(n) {
  for (; n !== null && (n.f & ba) === 0; )
    n = n.next;
  return n;
}
function vh(n, t, a, r, s) {
  var o = (r & uf) !== 0, l = t.length, i = n.items, c = Gs(n.effect.first), u, d = null, m, h = [], p = [], x, b, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], b = s(x, k), g = /** @type {EachItem} */
      i.get(b).e, (g.f & Ya) === 0 && (g.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], b = s(x, k), g = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const O of n.outrogroups)
        O.pending.delete(g), O.done.delete(g);
    if ((g.f & Gn) !== 0 && (jo(g), o && (g.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Ya) !== 0)
      if (g.f ^= Ya, g === c)
        Qs(g, null, a);
      else {
        var S = d ? d.next : c;
        g === n.effect.last && (n.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), yr(n, d, g), yr(n, g, S), Qs(g, S, a), d = g, h = [], p = [], c = Gs(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < p.length) {
          var R = p[0], z;
          d = R.prev;
          var I = h[0], T = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            Qs(h[z], R, a);
          for (z = 0; z < p.length; z += 1)
            u.delete(p[z]);
          yr(n, I.prev, T.next), yr(n, d, I), yr(n, T, R), c = R, d = T, k -= 1, h = [], p = [];
        } else
          u.delete(g), Qs(g, c, a), yr(n, g.prev, g.next), yr(n, g, d === null ? n.effect.first : d.next), yr(n, d, g), d = g;
        continue;
      }
      for (h = [], p = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Gs(c.next);
      if (c === null)
        continue;
    }
    (g.f & Ya) === 0 && h.push(g), d = g, c = Gs(g.next);
  }
  if (n.outrogroups !== null) {
    for (const O of n.outrogroups)
      O.pending.size === 0 && (Hl(n, $o(O.done)), n.outrogroups?.delete(O));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (g of u)
        (g.f & Gn) === 0 && P.push(g);
    for (; c !== null; )
      (c.f & Gn) === 0 && c !== n.fallback && P.push(c), c = Gs(c.next);
    var j = P.length;
    if (j > 0) {
      var D = (r & pu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < j; k += 1)
          P[k].nodes?.a?.measure();
        for (k = 0; k < j; k += 1)
          P[k].nodes?.a?.fix();
      }
      hh(n, P, D);
    }
  }
  o && Aa(() => {
    if (m !== void 0)
      for (g of m)
        g.nodes?.a?.apply();
  });
}
function gh(n, t, a, r, s, o, l, i) {
  var c = (l & lf) !== 0 ? (l & df) === 0 ? /* @__PURE__ */ Yf(a, !1, !1) : as(a) : null, u = (l & cf) !== 0 ? as(s) : null;
  return {
    v: c,
    i: u,
    e: ga(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function Qs(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Ya) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ go(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function yr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function _o(n, t, ...a) {
  var r = new nl(n);
  js(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, dr);
}
function ph(n, t, a) {
  var r = new nl(n);
  js(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, dr);
}
const mh = () => performance.now(), rr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => mh(),
  tasks: /* @__PURE__ */ new Set()
};
function ed() {
  const n = rr.now();
  rr.tasks.forEach((t) => {
    t.c(n) || (rr.tasks.delete(t), t.f());
  }), rr.tasks.size !== 0 && rr.tick(ed);
}
function _h(n) {
  let t;
  return rr.tasks.size === 0 && rr.tick(ed), {
    promise: new Promise((a) => {
      rr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      rr.tasks.delete(t);
    }
  };
}
function yo(n, t) {
  Ka(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function bh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ki(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = bh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const wh = (n) => n;
function yh(n, t, a) {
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
        i = Bo(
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
        var { position: u, width: d, height: m } = getComputedStyle(n);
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
          }, h.position = "absolute", h.width = d, h.height = m;
          var p = n.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var x = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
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
function Oa(n, t, a, r) {
  var s = (n & pf) !== 0, o = (n & mf) !== 0, l = s && o, i = (n & _f) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, h, p;
  function x() {
    return Ka(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || h?.abort(), h = Bo(
        t,
        x(),
        p,
        1,
        () => {
          yo(t, "introstart");
        },
        () => {
          yo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, p = Bo(
        t,
        x(),
        h,
        0,
        () => {
          yo(t, "outrostart");
        },
        () => {
          yo(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ft
  );
  if ((g.nodes.t ??= []).push(b), s && Bl) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & dr) !== 0; )
        for (; (S = S.parent) && (S.f & ma) === 0; )
          ;
      k = !S || (S.f & rs) !== 0;
    }
    k && Fs(() => {
      fn(() => b.in());
    });
  }
}
function Bo(n, t, a, r, s, o) {
  var l = r === 1;
  if (ws(t)) {
    var i, c = !1;
    return Aa(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Bo(n, k, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: m, easing: h = wh } = t;
  var p = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var x = Ki(d(0, 1));
    p.push(x, x);
  }
  var b = () => 1 - r, g = n.animate(p, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), z = [];
    if (R > 0) {
      var I = !1;
      if (d)
        for (var T = Math.ceil(R / 16.666666666666668), P = 0; P <= T; P += 1) {
          var j = k + S * h(P / T), D = Ki(d(j, 1 - j));
          z.push(D), I ||= D.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return k + S * h(O / R);
      }, m && _h(() => {
        if (g.playState !== "running") return !1;
        var O = b();
        return m(O, 1 - O), !0;
      });
    }
    g = n.animate(z, { duration: R, fill: "forwards" }), g.onfinish = () => {
      b = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Kt);
    },
    deactivate: () => {
      o = Kt;
    },
    reset: () => {
      r === 0 && m?.(1, 0);
    },
    t: () => b()
  };
}
function wn(n, t, a) {
  Fs(() => {
    var r = fn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function td(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = td(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function xh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = td(n)) && (r && (r += " "), r += t);
  return r;
}
function al(n) {
  return typeof n == "object" ? xh(n) : n ?? "";
}
const Gi = [...` 	
\r\f \v\uFEFF`];
function kh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Gi.includes(r[l - 1])) && (i === r.length || Gi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Xi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Sh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Xi(r)), s && (a += Xi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Cl]
  );
  if (l !== a || l === void 0) {
    var i = kh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Cl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function dl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function qt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Ll]
  );
  if (s !== t) {
    var o = Sh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Ll] = t;
  } else r && (Array.isArray(r) ? (dl(n, a?.[0], r[0]), dl(n, a?.[1], r[1], "important")) : dl(n, a, r));
  return r;
}
function $s(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Qo(t))
      return xf();
    for (var r of n.options)
      r.selected = t.includes(Vi(r));
    return;
  }
  for (r of n.options) {
    var s = Vi(r);
    if (Wf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function xo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && $s(n, n.__value);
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
  }), po(() => {
    t.disconnect();
  });
}
function Vi(n) {
  return "__value" in n ? n.__value : n.value;
}
const Mh = Symbol("is custom element"), Eh = Symbol("is html"), Th = Vd ? "progress" : "PROGRESS";
function sr(n, t) {
  var a = vi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Th) || (n.value = t ?? "");
}
function Ah(n, t) {
  var a = vi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = vi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Xd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Rh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function vi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[vu] ??= {
      [Mh]: n.nodeName.includes("-"),
      [Eh]: n.namespaceURI === wf
    }
  );
}
var Ji = /* @__PURE__ */ new Map();
function Rh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Ji.get(t);
  if (a) return a;
  Ji.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Yd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ai(s);
  }
  return a;
}
function co(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  zf(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = fl(n) ? hl(o) : o, a(o), Dt !== null && r.add(Dt), await Pr(), o !== (o = t())) {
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
  fn(t) == null && n.value && (a(fl(n) ? hl(n.value) : n.value), Dt !== null && r.add(Dt)), tl(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Dt
      );
      if (r.has(o))
        return;
    }
    fl(n) && s === hl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function fl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function hl(n) {
  return n === "" ? null : +n;
}
class gi {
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
          gi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Ph = /* @__PURE__ */ new gi({
  box: "border-box"
});
function zr(n, t, a) {
  var r = Ph.observe(n, () => a(n[t]));
  Fs(() => (fn(() => a(n[t])), r));
}
function vl(n, t) {
  return n === t || n?.[Ar] === t;
}
function Dn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    In.r
  ), o = (
    /** @type {Effect} */
    Ft
  );
  return Fs(() => {
    var l, i;
    return tl(() => {
      l = i, i = [], fn(() => {
        vl(a(...i), n) || (t(n, ...i), l && vl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ol; )
        c = c.parent;
      const u = () => {
        i && vl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function zh(n, t, a = t) {
  var r = n === "x", s = () => Ka(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  tl(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Fs(s), po(() => {
    removeEventListener("scroll", s);
  });
}
function nd(n, t) {
  Pf(window, ["resize"], () => Ka(() => t(window[n])));
}
const Oh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ws(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      ws(s) && (s = s());
      const o = Er(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ws(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Er(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Ar || t === hu) return !1;
    for (let a of n.props)
      if (ws(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (ws(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Ch(...n) {
  return new Proxy({ props: n }, Oh);
}
function oe(n, t, a, r) {
  var s = !0, o = (a & vf) !== 0, l = (a & gf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ oo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? fn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let m;
  if (o) {
    var h = Ar in n || hu in n;
    m = Er(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var p, x = !1;
  o ? [p, x] = Af(() => (
    /** @type {V} */
    n[t]
  )) : p = /** @type {V} */
  n[t], p === void 0 && r !== void 0 && (p = d(), m && (nf(), m(p)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & hf) === 0)
    return b;
  if (m) {
    var g = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || g || x) && m(I ? b() : z), z) : b();
      })
    );
  }
  var k = !1, S = ((a & ff) !== 0 ? oo : vo)(() => (k = !1, b()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Ft
  );
  return (
    /** @type {() => V} */
    (function(z, I) {
      if (arguments.length > 0) {
        const T = I ? e(S) : o ? Bt(z) : z;
        return _(S, T), k = !0, i !== void 0 && (i = T), z;
      }
      return fr && k || (R.f & la) !== 0 ? S.v : e(S);
    })
  );
}
function hn(n) {
  In === null && gu(), Pt(() => {
    const t = fn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Lh(n) {
  In === null && gu(), hn(() => () => fn(n));
}
const Nh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Nh);
const Ih = "X-Keep", Dh = "X-Stay", rl = 1 / 0, Ho = (n) => n === rl ? "full" : String(n), ad = (n) => n === "full" ? rl : Number(n), Fh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function jh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Bh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Hh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: rl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function qh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ms = [768, 1536], rd = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, Zi = globalThis.document?.documentElement.dataset.hosted === "out", pi = /* @__PURE__ */ new Set();
function Yh(n = []) {
  for (const t of n) pi.add(t);
}
const mi = (n, t) => `/${n}/${t}.webp${pi.has(t) ? "?hidden" : ""}`, xs = (n, t = mn) => t ? `/p/384/${n}` : mi("t", n), Qi = (n, t = mn) => t ? `/p/160/${n}` : mi("t", n), Kr = (n) => Ms.find((t) => n * rd <= t) ?? Ms[Ms.length - 1], qo = (n, t = 1 / 0, a = mn) => a ? `/p/${Kr(t)}/${n}` : mi(Kr(t) === Ms[0] ? "m" : "d", n), sd = Ms[Ms.length - 1], Uh = (n) => n * rd > sd, Wh = (n, t = mn) => t ? `/p/full/${n}` : `/x/${n}.avif${pi.has(n) ? "?hidden" : ""}`;
function Kh(n) {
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
const ql = (n, t = {}) => n + Kh(t);
async function sa(n, t = {}) {
  const a = await fetch(ql(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Yh(r.hidden), r;
}
async function qa(n, t) {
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
function $i(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Jt = {
  // --- reads
  photos: (n) => sa("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => sa("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => sa("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => sa("/api/triage/counts", { ...$i(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => sa("/api/triage/files"),
  screen: (n, t = {}) => sa("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => sa("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => sa("/api/triage/page", { ...$i(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => sa("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => qa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => qa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => qa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => qa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => sa("/api/people"),
  faces: (n) => sa("/api/people/faces", n),
  name: (n) => qa("/api/people", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => sa("/api/out", n),
  hide: (n, t) => qa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => qa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => qa("/api/take-out", { photos: n, out: t }),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Dh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => qa("/api/reveal", { id: n }),
  revealOrigin: (n) => qa("/api/reveal", { origin: n }),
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
  rebuildStatus: () => sa("/api/triage/rebuild")
};
function Gh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function od(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const ec = ["B", "KB", "MB", "GB", "TB"];
function Hn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < ec.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ec[a]}`;
}
function bt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [Xh, Vh] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function ir(n, t = "long") {
  return (t === "long" ? Xh : Vh).format(sl(n));
}
const Jh = new Intl.DateTimeFormat(void 0, { month: "long" }), _i = new Intl.DateTimeFormat(void 0, { month: "short" }), Zh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ld = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function sl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Qh(n) {
  return n ? { name: _i.format(sl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function $h(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = sl(n);
  return {
    month: _i.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: ld.format(a)
  };
}
function ev(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = sl(n), s = n.slice(0, 4), o = Zh.format(r), l = ld.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Jh : _i).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const bi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], id = "photos.days";
function tv() {
  const n = localStorage.getItem(id);
  return bi.some(({ value: t }) => t === n) ? n : "above";
}
function nv(n) {
  return localStorage.setItem(id, n), n;
}
async function er(n, t) {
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
const tc = 2e3, va = {
  status: () => er(""),
  drives: () => er("/drives"),
  shots: () => er("/shots"),
  pick: () => er("/pick", {}),
  scan: (n) => er("/scan", n === void 0 ? {} : { source: n }),
  add: () => er("/add", {}),
  stop: () => er("/stop", {}),
  drop: () => er("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += tc)
      await er("/choose", { [n]: t.slice(a, a + tc) });
  }
}, Yl = (n) => `/api/import/t/${n.s}.webp`, av = (n) => `/api/import/p/${n.s}.webp`, rv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Yo = (n) => rv[n.hint], cd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Ul = (n) => n ? ir(n) : "No reliable date";
function sv(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ol(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Wl = (n, t, a = t + "s") => `${bt(n)} ${n === 1 ? t : a}`, Kl = (n, t) => [n && Wl(n, "photo"), t && Wl(t, "video")].filter(Boolean).join(" and "), Gl = "http://www.w3.org/2000/svg", Gr = {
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
}, or = {
  ...Gr,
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
}, ov = [
  { dark: "tint", light: "tintLight", base: Gr },
  { dark: "sheet", light: "sheetLight", base: or },
  { dark: "control", light: "controlLight", base: or },
  { dark: "ink", light: "inkLight", base: or },
  { dark: "tally", light: "tallyLight", base: or },
  { dark: "tallyInk", light: "tallyInkLight", base: or }
], Xl = /* @__PURE__ */ new Set();
let pa = { ...or };
function lv() {
  return pa;
}
function gl(n) {
  pa = uv(n), wi();
  for (const t of Xl) t(pa);
  return pa;
}
function iv(n) {
  return Xl.add(n), () => Xl.delete(n);
}
function eo(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function cv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: zn(eo(n.r, t.r), 0, 255),
    g: zn(eo(n.g, t.g), 0, 255),
    b: zn(eo(n.b, t.b), 0, 255),
    a: zn(eo(n.a, t.a), 0, 1)
  };
}
function uv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(or))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = cv(t[r], s) : a[r] = eo(t[r], s);
  return a;
}
function fa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${pn(r, 3)})`;
}
function pn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function nc(n, t) {
  const a = 0.4 + zn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - zn(t, 0, 100) / 100) };
}
function ac(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? zn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return zn(o ** (0.1 + zn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const dv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function fv(n, t, a) {
  const r = zn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const m = [], h = (p, x, b, g) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(g, b);
    S < 0 && (S += Math.PI * 2);
    const R = pn(ac(S, a), 3);
    m.push(`rgba(255, 255, 255, ${R}) ${pn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [p, x, b] of dv)
    for (let g = 0; g <= u; g++) {
      const [k, S] = d[b ? u - g : g];
      h(p * (i + k), x * (c + S), p * k ** (r - 1), -x * S ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${pn(ac(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function wi() {
  const n = pa, t = document.documentElement.style, a = nc(n.refFresnelRange, n.refFresnelHardness), r = nc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${pn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${pn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", fa(n.tint)), t.setProperty("--glass-tint-light", fa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", fa(n.sheet)), t.setProperty("--glass-tint-sheet-light", fa(n.sheetLight)), t.setProperty("--glass-ctl-dark", fa(n.control)), t.setProperty("--glass-ctl-light", fa(n.controlLight)), t.setProperty("--glass-text-dark", fa(n.ink)), t.setProperty("--glass-text-light", fa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", fa(n.tally)), t.setProperty("--glass-tint-tally-light", fa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", fa(n.tallyInk)), t.setProperty("--glass-text-tally-light", fa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${pn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${pn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${pn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${pn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${pn(n.shadowX)}px ${pn(-n.shadowY)}px ${pn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(pn(zn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${pn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(pn(Math.log2(zn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${pn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${pn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${pn(zn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${pn(r.width)}px`), t.setProperty("--glass-glare-blur", `${pn(r.blur)}px`);
}
function zn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function hv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const vv = 0.75;
function gv(n, t, a) {
  const r = n / 2, s = t / 2, o = zn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, p) => hv(h - r, p - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const p = 1 - h / d, x = Math.asin(zn(p * p, 0, 1)), b = Math.asin(zn(Math.sin(x) / c, 0, 1));
    m[h] = Math.tan(x - b) * i;
  }
  return (h, p) => {
    const x = Math.max(-u(h, p), vv);
    if (x >= i) return null;
    const b = m[Math.round(x / i * d)];
    if (b === 0) return null;
    const g = 0.75, k = u(h + g, p) - u(h - g, p), S = u(h, p + g) - u(h, p - g), R = Math.hypot(k, S);
    if (R === 0) return null;
    const z = -b / R;
    return { dx: k * z, dy: S * z };
  };
}
function pv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), h = new Float32Array(d);
  let p = 0;
  for (let b = 0; b < o; b++)
    for (let g = 0; g < s; g++) {
      const k = r((g + 0.5) / a, (b + 0.5) / a);
      if (!k) continue;
      const S = b * s + g;
      m[S] = k.dx, h[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > p && (p = R);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let b = 0; b < d; b++) {
    const g = b * 4;
    u[g] = 128 + zn(Math.round(m[b] * x), -127, 127), u[g + 1] = 128 + zn(Math.round(h[b] * x), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const pl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ml(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${pn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const mv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let fs = null, _v = 0;
function bv() {
  if (fs) return fs;
  const n = document.createElementNS(Gl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), fs = document.createElementNS(Gl, "defs"), n.appendChild(fs), document.body.appendChild(n), fs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${mv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, fs;
}
function yn(n) {
  const t = `glass-refract-${++_v}`, a = document.createElementNS(Gl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), bv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", pa.blurEdge ? "" : d), n.style.setProperty("--glass-post", pa.blurEdge ? d : "");
  }
  function p() {
    const I = getComputedStyle(n), T = I.borderTopLeftRadius, P = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...pa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : pa.shapeRadius,
      shapeRoundness: P ? 2 ** P : pa.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", fv(r, s, p()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = p(), T = pv(r, s, o, gv(r, s, I)), P = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + ml(T.scale * (1 + P), pl[0], "r") + ml(T.scale, pl[1], "g") + ml(T.scale * (1 - P), pl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const j = getComputedStyle(n).backdropFilter.includes("url(");
    j || (d = "", h()), n.classList.toggle("bends", j), u = c.map((D) => pa[D]).join(" ");
  }
  function g() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const k = new ResizeObserver(([I]) => {
    const T = I.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, x(), g());
  });
  k.observe(n);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), g();
  }
  R();
  const z = iv(() => {
    x(), c.map((I) => pa[I]).join(" ") !== u ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), k.disconnect(), S.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var wv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), yv = /* @__PURE__ */ M("<section><!> <!></section>");
function yi(n, t) {
  let a = oe(t, "title", 3, ""), r = oe(t, "middle", 3, !1);
  var s = yv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = wv(), m = f(d);
      L(() => N(m, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  _o(c, () => t.children), wn(s, (u) => yn?.(u)), L(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var xv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), kv = /* @__PURE__ */ Fn('<path d="m15 25 6.5 6.5L34 18"></path>'), Sv = /* @__PURE__ */ Fn('<path d="M24 14v13M24 33.5v.1"></path>'), Mv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Ev = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Tv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Av = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Rv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Pv = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), zv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Ov(n, t) {
  Lt(t, !0);
  const a = (i) => {
    var c = xv(), u = f(c);
    L(
      (d) => {
        ve(c, "title", t.batch.source), N(u, d);
      },
      [() => ol(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      Kl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Hn(e(r).bytes)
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
  yi(n, {
    middle: !0,
    children: (i, c) => {
      var u = zv(), d = Qe(u);
      let m;
      var h = v(f(d));
      {
        var p = (j) => {
          var D = kv();
          y(j, D);
        }, x = (j) => {
          var D = Sv();
          y(j, D);
        };
        G(h, (j) => {
          e(r).complete ? j(p) : j(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var g = (j) => {
          var D = Mv(), O = v(Qe(D), 2), C = v(f(O));
          a(C), y(j, D);
        }, k = (j) => {
          var D = Ev(), O = v(Qe(D), 2), C = f(O);
          a(C), y(j, D);
        }, S = (j) => {
          var D = Rv(), O = v(Qe(D), 2), C = f(O), B = v(C);
          a(B);
          var W = v(B), H = v(O, 2), te = f(H);
          St(te, 17, () => e(r).problems, (ue) => ue.name + ue.why, (ue, me) => {
            var q = Tv(), V = f(q), Z = f(V), X = v(V, 2), xe = f(X);
            L(() => {
              N(Z, e(me).name), N(xe, e(me).why);
            }), y(ue, q);
          });
          var K = v(te, 2);
          {
            var Q = (ue) => {
              var me = Av(), q = f(me);
              L((V) => N(q, `and ${V ?? ""} more`), [
                () => bt(e(r).problem_count - e(r).problems.length)
              ]), y(ue, me);
            };
            G(K, (ue) => {
              e(r).problem_count > e(r).problems.length && ue(Q);
            });
          }
          L(
            (ue) => {
              N(C, `${ue ?? ""} in `), N(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Wl(e(r).problem_count, "file")]
          ), y(j, D);
        };
        G(b, (j) => {
          e(r).complete ? j(g) : e(r).checked ? j(S, -1) : j(k, 1);
        });
      }
      var R = v(b, 2);
      St(R, 21, () => e(l), ([j, D]) => j, (j, D) => {
        var O = /* @__PURE__ */ U(() => Qr(e(D), 2));
        let C = () => e(O)[0], B = () => e(O)[1];
        var W = Pv(), H = f(W), te = f(H), K = v(H), Q = f(K);
        L(() => {
          N(te, C()), N(Q, B());
        }), y(j, W);
      });
      var z = v(R, 2), I = f(z), T = v(I, 2), P = f(T);
      L(() => {
        m = Xe(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), N(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), ee("click", I, function(...j) {
        t.onread?.apply(this, j);
      }), ee("click", T, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Nt();
}
jt(["click"]);
const bn = (
  /** @type {any} */
  globalThis.photosApp ?? null
), Xr = [];
bn && addEventListener("photosback", () => {
  const n = Xr.pop();
  bn.over(Xr.length), n?.();
});
function Cv(n) {
  const t = () => n();
  return Xr.push(t), bn.over(Xr.length), () => {
    const a = Xr.indexOf(t);
    a < 0 || (Xr.splice(a, 1), bn.over(Xr.length));
  };
}
function uo(n) {
  if (bn) return Cv(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Lv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function xi(n) {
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
  const o = Xs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Lv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Xs(d)[Xs(d).indexOf(t) + u];
    else if (d) {
      const m = Xs(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], h = m[m.indexOf(s) + u], p = h ? Xs(h) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Xs(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Uo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Wo(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Nv = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Iv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ki(n, t) {
  Lt(t, !0);
  let a = oe(t, "items", 19, () => []), r = oe(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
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
  }), hn(() => uo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Iv();
  zt("pointerdown", ln, (d) => e(s) && !e(s).contains(d.target) && r()()), zt("scroll", ln, () => r()()), zt("blur", ln, () => r()()), zt("keydown", ln, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, m) => {
    var h = Nv(), p = f(h), x = f(p);
    L(() => N(x, e(m).label)), ee("click", h, () => i(e(m))), y(d, h);
  }), Dn(c, (d) => _(s, d), () => e(s)), wn(c, (d) => yn?.(d)), L(() => u = qt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), ee("keydown", c, function(...d) {
    xi?.apply(this, d);
  }), ee("contextmenu", c, (d) => d.preventDefault()), Oa(1, c, () => Uo, () => ({ duration: 140 })), Oa(2, c, () => Uo, () => ({ duration: 90 })), y(n, c), Nt();
}
jt(["keydown", "contextmenu", "click"]);
var Dv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Fv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function _l(n, t) {
  Lt(t, !0);
  let a = oe(t, "no", 3, "Keep reviewing"), r = oe(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Fv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  _o(u, () => t.children);
  var d = v(u, 2), m = f(d);
  {
    var h = (g) => {
      var k = Dv(), S = f(k);
      L(() => N(S, a())), ee("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), y(g, k);
    };
    G(m, (g) => {
      a() && g(h);
    });
  }
  var p = v(m, 2);
  let x;
  var b = f(p);
  wn(o, (g) => yn?.(g)), Dn(o, (g) => _(s, g), () => e(s)), L(() => {
    ve(o, "aria-label", t.title), N(c, t.title), x = Xe(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), N(b, t.yes);
  }), zt("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), ee("click", o, (g) => g.target === e(s) && t.onno()), ee("keydown", o, (g) => g.stopPropagation()), ee("click", p, function(...g) {
    t.onyes?.apply(this, g);
  }), y(n, o), Nt();
}
jt(["click", "keydown"]);
const qr = 236, jv = 300, ks = 6, zo = 8, Vl = 12, Bv = 42, rc = 58, ud = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function dd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: cd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Hv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = sc(a, s, r, t)), s = [];
  }, l = dd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: rc, indices: u }), r += rc;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Yr([m], t) < qr * 0.8) {
        o();
        const x = [[]];
        for (const g of d.items)
          Yr([{ unit: d, items: x.at(-1) }], t) <= qr && x.push([]), x.at(-1).push(g);
        const b = Yr([{ unit: d, items: x[0] }], t);
        x.forEach((g, k) => {
          const S = k === x.length - 1;
          r = sc(a, [{ unit: d, items: g, first: !k, last: S }], r, t, b);
        });
        continue;
      }
      const h = Yr(s, t), p = Yr([...s, m], t);
      s.length && p < qr && qr / p > h / qr && o(), s.push(m), Yr(s, t) <= qr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Es = (n) => n.unit.items.length > 1;
function fd(n, t) {
  return Es(n) || Es(t) ? Vl : ks;
}
function Yr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= ks * (s.items.length - 1) + (Es(s) ? zo * 2 : 0), o && (a -= fd(n[o - 1], s));
    for (const l of s.items) r += ud(l);
  }), r ? a / r : 1 / 0;
}
function sc(n, t, a, r, s = 0) {
  const o = Yr(t, r), l = s ? Math.min(o, s) : o <= jv ? o : qr, i = Math.round(l), c = t.some(Es), { first: u, last: d } = t[0], m = c && u ? Bv : 0, h = d ? zo : ks;
  c && n.at(-1)?.panels?.length === 0 && (a += Vl - ks);
  const p = [], x = [];
  let b = 0;
  t.forEach((k, S) => {
    S && (b += fd(t[S - 1], k));
    const R = Math.round(b);
    if (Es(k) && (b += zo), k.items.forEach((z, I) => {
      I && (b += ks);
      const T = Math.round(b);
      b += ud(z) * l, p.push({ index: z.index, twin: z.twin, x: T, y: m, w: Math.round(b) - T, h: i });
    }), Es(k)) {
      b += zo;
      const { g: z, size: I } = k.unit, T = s ? r : Math.round(b) - R;
      x.push({ g: z, size: I, x: R, w: T, h: m + i + h, label: u, last: d });
    }
  });
  const g = m + i + (c ? h : 0);
  return n.push({ top: a, height: g, tiles: p, panels: x }), a + g + (c ? d ? Vl : 0 : ks);
}
function qv(n, t, a) {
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
function Yv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function bl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Oo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function hd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Uv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function oc(n, t, a, r = hd(t)) {
  const s = t.filter((l) => Oo[n].has(l, r, a)), o = dd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Wv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Si(n) {
  try {
    const t = Uint8Array.from(atob(n), (B) => B.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, h = Math.max(3, m ? c ? 5 : 7 : r & 7), p = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const g = (B, W, H) => {
      const te = [];
      for (let K = 0; K < W; K++)
        for (let Q = K ? 0 : 1; Q * W < B * (W - K); Q++) {
          const ue = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          te.push((ue / 7.5 - 1) * H);
        }
      return te;
    }, k = g(h, p, i), S = g(3, 3, u * 1.25), R = g(3, 3, d * 1.25), z = h / p, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), T = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), P = document.createElement("canvas");
    P.width = I, P.height = T;
    const j = P.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(I, T), O = [], C = [];
    for (let B = 0, W = 0; B < T; B++)
      for (let H = 0; H < I; H++, W += 4) {
        let te = s, K = o, Q = l;
        for (let V = 0; V < h; V++) O[V] = Math.cos(Math.PI / I * (H + 0.5) * V);
        for (let V = 0; V < p; V++) C[V] = Math.cos(Math.PI / T * (B + 0.5) * V);
        for (let V = 0, Z = 0; V < p; V++)
          for (let X = V ? 0 : 1; X * p < h * (p - V); X++, Z++)
            te += k[Z] * O[X] * C[V] * 2;
        for (let V = 0, Z = 0; V < 3; V++)
          for (let X = V ? 0 : 1; X < 3 - V; X++, Z++) {
            const xe = O[X] * C[V] * 2;
            K += S[Z] * xe, Q += R[Z] * xe;
          }
        const ue = te - 2 / 3 * K, me = (3 * te - ue + Q) / 2, q = me - Q;
        D.data[W] = Math.max(0, Math.min(255, Math.round(255 * me))), D.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), D.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ue))), D.data[W + 3] = 255;
      }
    return j.putImageData(D, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var Kv = /* @__PURE__ */ M("<span> </span>"), Gv = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Xv = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Vv(n, t) {
  Lt(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    Yo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Xv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  St(c, 20, () => e(a), (p) => p, (p, x) => {
    var b = Kv();
    let g;
    var k = f(b);
    L(
      (S) => {
        g = Xe(b, 1, "svelte-1q5l86f", null, g, S), N(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Yo(t.shot) })
      ]
    ), y(p, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var m = (p) => {
      var x = un("Discard");
      y(p, x);
    }, h = (p) => {
      var x = Gv(), b = Qe(x), g = f(b);
      L(() => N(g, t.shot.old ? "Turned down before" : "Discarded")), y(p, x);
    };
    G(d, (p) => {
      t.kept ? p(m) : p(h, -1);
    });
  }
  L(
    (p, x) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = qt(r, "", o, p), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", x), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Si(t.shot.th)})` : null
      }),
      () => Yl(t.shot)
    ]
  ), ee("contextmenu", r, function(...p) {
    t.onmenu?.apply(this, p);
  }), ee("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), ee("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), y(n, r), Nt();
}
jt(["contextmenu", "click"]);
const vd = "photos.theme", gd = "dark", Jv = { dark: "#000000", light: "#ffffff" };
function pd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Jv[n]), n;
}
function Mi() {
  return document.documentElement.dataset.theme === "light" ? "light" : gd;
}
function Zv() {
  const n = localStorage.getItem(vd);
  return pd(n === "dark" || n === "light" ? n : gd);
}
function Ei(n) {
  return localStorage.setItem(vd, n), pd(n);
}
var Qv = /* @__PURE__ */ Fn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), $v = /* @__PURE__ */ Fn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), eg = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Jl(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ $(Bt(Mi()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = eg(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Qv();
      y(u, d);
    }, c = (u) => {
      var d = $v();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  L(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), ee("click", s, () => _(a, Ei(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Nt();
}
jt(["click"]);
var tg = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), ng = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function ll(n, t) {
  Lt(t, !0);
  let a = oe(t, "title", 3, "Add photos"), r = oe(t, "children", 3, void 0), s = oe(t, "wide", 3, !1), o = oe(t, "height", 15, 0);
  var l = ng();
  let i;
  var c = f(l), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  {
    var p = (k) => {
      var S = na(), R = Qe(S);
      _o(R, r), y(k, S);
    }, x = (k) => {
      var S = tg(), R = f(S);
      L(() => N(R, a())), y(k, S);
    };
    G(h, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var b = v(m, 2), g = f(b);
  Jl(g, {}), wn(c, (k) => yn?.(k)), Fs(() => zr(c, "clientHeight", o)), L(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), ee("click", d, () => location.assign("/")), y(n, l), Nt();
}
jt(["click"]);
var ag = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), rg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), sg = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), og = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), lg = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), ig = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), cg = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), ug = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), dg = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function fg(n, t) {
  Lt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const ce = t.members.findIndex((Te) => Te.g === e(r).g), Se = t.members.filter((Te) => Te.g === e(r).g).length, Je = Se > a ? t.index : ce + Math.floor((Se - 1) / 2), at = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(at, at + a).map((Te, Ae) => ({ item: Te, at: at + Ae }));
  }), l = /* @__PURE__ */ U(() => t.members.map((ce, Se) => ({ item: ce, at: Se })).filter(({ item: ce, at: Se }) => Math.abs(Se - t.index) < 2 || ce.g === e(r).g && Math.abs(Se - t.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const Se = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * Se), h: Math.round(ce.h * Se) };
  }
  let d = /* @__PURE__ */ $(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ $(null);
  Pt(() => {
    t.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = dg(), p = f(h), x = f(p), b = f(x), g = v(x, 2), k = f(g), S = v(g, 2);
  {
    var R = (ce) => {
      var Se = ag(), Je = f(Se);
      L((at) => N(Je, at), [() => Yo(e(r))]), y(ce, Se);
    }, z = /* @__PURE__ */ U(() => Yo(e(r)));
    G(S, (ce) => {
      e(z) && ce(R);
    });
  }
  var I = v(S, 4), T = f(I), P = v(I, 2);
  wn(P, (ce) => yn?.(ce));
  var j = v(p, 2), D = f(j);
  wn(D, (ce) => yn?.(ce));
  var O = v(D, 2);
  let C;
  var B = f(O);
  St(B, 21, () => e(l), ({ item: ce, at: Se }) => ce.s, (ce, Se) => {
    let Je = () => e(Se).item, at = () => e(Se).at;
    const Te = /* @__PURE__ */ U(() => u(Je()));
    var Ae = rg();
    let Ve, Ye;
    L(
      (ut, ot) => {
        ve(Ae, "src", ut), Ve = Xe(Ae, 1, "svelte-nogjv9", null, Ve, { now: at() === t.index }), Ye = qt(Ae, "", Ye, ot);
      },
      [
        () => av(Je()),
        () => ({
          width: `${e(Te).w ?? ""}px`,
          height: `${e(Te).h ?? ""}px`,
          "background-image": `url(${Yl(Je()) ?? ""})`
        })
      ]
    ), y(ce, Ae);
  });
  var W = v(B, 2);
  {
    var H = (ce) => {
      var Se = sg();
      y(ce, Se);
    };
    G(W, (ce) => {
      e(s) && ce(H);
    });
  }
  var te = v(O, 2);
  {
    var K = (ce) => {
      const Se = /* @__PURE__ */ U(() => u(e(s)));
      var Je = og(), at = f(Je), Te = f(at);
      let Ae;
      var Ve = v(at, 2), Ye = f(Ve);
      L(
        (ut) => {
          ve(Te, "src", `/d/${e(s).s ?? ""}.webp?now`), Ae = qt(Te, "", Ae, {
            width: `${e(Se).w ?? ""}px`,
            height: `${e(Se).h ?? ""}px`
          }), N(Ye, `Already in your library${ut ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Ul(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(ce, Je);
    };
    G(te, (ce) => {
      e(s) && ce(K);
    });
  }
  var Q = v(te, 2);
  wn(Q, (ce) => yn?.(ce));
  var ue = v(j, 2), me = f(ue);
  St(me, 21, () => e(o), ({ item: ce, at: Se }) => ce.s, (ce, Se) => {
    let Je = () => e(Se).item, at = () => e(Se).at;
    var Te = lg();
    let Ae;
    var Ve = f(Te);
    L(
      (Ye) => {
        Ae = Xe(Te, 1, "small svelte-nogjv9", null, Ae, {
          now: at() === t.index,
          out: !t.kept[Je().s],
          linked: at() > 0 && t.members[at() - 1].g === Je().g
        }), ve(Te, "aria-label", Je().files[0]), ve(Ve, "src", Ye);
      },
      [() => Yl(Je())]
    ), ee("click", Te, () => t.ongo(at() - t.index)), y(ce, Te);
  }), Dn(me, (ce) => _(m, ce), () => e(m));
  var q = v(me, 2), V = f(q);
  {
    var Z = (ce) => {
      var Se = cg(), Je = f(Se);
      {
        var at = (Ae) => {
          var Ve = ig(), Ye = v(Qe(Ve));
          L(() => N(Ye, ` of ${t.group.length ?? ""}`)), y(Ae, Ve);
        }, Te = (Ae) => {
          var Ve = un();
          L((Ye) => N(Ve, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Ae, Ve);
        };
        G(Je, (Ae) => {
          t.best ? Ae(at) : Ae(Te, -1);
        });
      }
      y(ce, Se);
    };
    G(V, (ce) => {
      t.group.length > 1 && ce(Z);
    });
  }
  var X = v(V, 2);
  let xe;
  var Ee = f(X), de = v(X, 2), le = f(de), we = v(le), Ke = f(we), ge = v(de, 2);
  {
    var Re = (ce) => {
      var Se = ug();
      ee("click", Se, function(...Je) {
        t.onbest?.apply(this, Je);
      }), y(ce, Se);
    };
    G(ge, (ce) => {
      t.group.length > 1 && ce(Re);
    });
  }
  wn(q, (ce) => yn?.(ce)), Dn(h, (ce) => _(d, ce), () => e(d)), L(
    (ce, Se, Je, at) => {
      ve(h, "aria-label", e(r).files[0]), N(b, ce), N(k, `${Se ?? ""}${Je ?? ""} · ${at ?? ""}`), N(T, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, C = Xe(O, 1, "svelte-nogjv9", null, C, { out: !t.kept[e(r).s] }), Q.disabled = t.index === t.members.length - 1, xe = Xe(X, 1, "state svelte-nogjv9", null, xe, { gone: !t.kept[e(r).s] }), N(Ee, t.kept[e(r).s] ? "Keeping" : "Discarded"), N(le, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), N(Ke, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Ul(cd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Hn(e(r).bytes)
    ]
  ), zt("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), zt("wheel", h, (ce) => ce.preventDefault()), ee("click", P, function(...ce) {
    t.onclose?.apply(this, ce);
  }), ee("click", D, () => t.ongo(-1)), zr(B, "clientWidth", (ce) => _(i, ce)), zr(B, "clientHeight", (ce) => _(c, ce)), ee("click", Q, () => t.ongo(1)), ee("click", de, function(...ce) {
    t.onflip?.apply(this, ce);
  }), y(n, h), Nt();
}
jt(["click"]);
var hg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), vg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), gg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), pg = /* @__PURE__ */ M("<div><!></div>"), mg = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), _g = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), bg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), wg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), yg = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), xg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), lc = /* @__PURE__ */ M("<li> </li>"), kg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Sg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Mg = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Eg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Tg = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Ag = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Rg(n, t) {
  Lt(t, !0);
  let a = oe(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Bt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), h = !1, p = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ $([]), g = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), S = /* @__PURE__ */ $(0), R = /* @__PURE__ */ $(800), z = /* @__PURE__ */ $(56);
  const I = /* @__PURE__ */ U(() => hd(e(s))), T = /* @__PURE__ */ U(() => new Set([...e(I).values()].filter((re) => re.length > 1).map((re) => bl(re).s))), P = /* @__PURE__ */ U(() => Hv(e(u), e(k))), j = /* @__PURE__ */ U(() => e(P).rows.filter((re) => re.top + re.height > e(S) - r && re.top < e(S) + e(R) + r)), D = /* @__PURE__ */ U(() => {
    const re = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const se of e(s))
      e(o)[se.s] ? (re.keeping += 1, re.bytes += se.bytes, se.k === "video" && (re.videos += 1)) : se.old || (re.discarding += 1);
    return re;
  }), O = /* @__PURE__ */ U(() => Kl(e(D).keeping - e(D).videos, e(D).videos)), C = /* @__PURE__ */ U(() => Object.keys(Oo).map((re) => [
    re,
    e(s).reduce((se, Oe) => se + (Oo[re].has(Oe, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function B() {
    try {
      _(s, Uv((await va.shots()).shots)), _(o, Object.fromEntries(e(s).map((re) => [re.s, re.keep])), !0), e(l) ? _(u, oc(e(c), e(s), e(o))) : await K(H.view ?? e(c)), _(l, !0);
    } catch (re) {
      _(i, re.message, !0);
    }
  }
  const W = "photos.import.places";
  let H = {};
  const te = () => {
    e(l) && (H = {
      ...H,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(H)));
  };
  hn(() => {
    const re = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    re.of === t.batch.created_at && (H = re), B();
  });
  async function K(re) {
    te();
    const se = re === e(c) && e(l) ? 0 : H[re] ?? 0;
    _(c, re, !0), _(u, oc(re, e(s), e(o), e(I))), _(d, 0), _(m, h = !1, !0), await Pr(), scrollTo(0, se);
  }
  let Q = Promise.resolve();
  function ue(re) {
    for (const [se, Oe] of re) e(o)[se] = Oe;
    Q = Q.then(async () => {
      try {
        for (const se of [!0, !1]) {
          const Oe = re.filter((De) => De[1] === se).map((De) => De[0]);
          Oe.length && await va.choose(se ? "keep" : "discard", Oe);
        }
        _(i, "");
      } catch (se) {
        await B(), _(i, `That was not saved. ${se.message}`);
      }
    });
  }
  function me(re) {
    const se = re.filter(([Oe, De]) => e(o)[Oe.s] !== De).map(([Oe, De]) => [Oe.s, De]);
    return se.length ? (_(b, [
      ...e(b),
      se.map(([Oe, De]) => [Oe, !De])
    ]), ue(se), !0) : !1;
  }
  function q() {
    const re = e(b).at(-1);
    if (!re) return;
    _(b, e(b).slice(0, -1)), ue(re);
    const se = e(u).findIndex((Oe) => Oe.s === re[0][0]);
    se >= 0 && Ee(se);
  }
  const V = (re, se) => me(e(I).get(re).map((Oe) => [Oe, se]));
  function Z(re) {
    const se = bl(e(I).get(re));
    me(e(I).get(re).map((Oe) => [Oe, Oe === se])), e(p) && e(u).includes(se) && Ee(e(u).indexOf(se));
  }
  function X(re) {
    _(d, re, !0), h = _(p, !0);
  }
  function xe(re) {
    const se = [
      { label: "Open", run: () => X(e(u).indexOf(re)) },
      {
        label: e(o)[re.s] ? "Discard" : "Keep",
        run: () => me([[re, !e(o)[re.s]]])
      }
    ];
    return e(I).get(re.g).length < 2 ? se : [
      ...se,
      {
        label: "Keep only the best alike",
        run: () => Z(re.g)
      },
      { label: "Keep all alike", run: () => V(re.g, !0) },
      { label: "Discard all alike", run: () => V(re.g, !1) }
    ];
  }
  async function Ee(re) {
    _(d, Math.min(Math.max(re, 0), e(u).length - 1), !0), _(m, h = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Pr();
    const se = de(e(d));
    if (!se) return;
    const Oe = e(z) + 30;
    se.top < scrollY ? scrollTo({ top: se.top - 12 }) : se.top + se.height + Oe > scrollY + innerHeight - 90 && scrollTo({ top: se.top + se.height + Oe - innerHeight + 90 });
  }
  const de = (re) => e(P).rows.find((se) => se.tiles?.some((Oe) => Oe.index === re));
  function le() {
    const re = de(e(d)), se = re && re.top + e(z) + 30 - scrollY;
    return h && re && se + re.height > e(z) && se < innerHeight;
  }
  function we(re) {
    if (!re.movementX && !re.movementY) return;
    const se = re.target.closest("[data-shot]");
    se && (_(d, Number(se.dataset.at), !0), h = !0, _(m, !1));
  }
  function Ke(re) {
    if (e(x) || e(g) || !e(u).length || re.altKey || re.metaKey) return;
    const se = re.key.length === 1 ? re.key.toLowerCase() : re.key, Oe = e(u)[e(d)];
    if (re.ctrlKey) {
      if (se !== "z") return;
      q();
    } else if (se === "Escape") _(p, !1);
    else if (se === "?") _(x, "keys");
    else if (se === "u") q();
    else {
      if ((se === "Enter" || se === " ") && re.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(se)) {
        if (!e(p) && !le()) Ee(ce());
        else if (e(p) && (se === "ArrowUp" || se === "ArrowDown"))
          Ee(Yv(e(u), e(d), se === "ArrowDown" ? 1 : -1));
        else if (se.startsWith("Arrow")) Ee(qv(e(P).rows, e(d), se));
        else if (se === "Enter" || se === " ")
          _(p, !e(p)), _(m, !0);
        else if (se === "a") V(Oe.g, !0);
        else if (se === "b") Z(Oe.g);
        else if (se === "k") me([[Oe, !0]]);
        else if ((se === "x" || se === "Delete") && re.shiftKey) V(Oe.g, !1);
        else if (se === "x" || se === "Delete") {
          const De = e(o)[Oe.s];
          me([[Oe, !De]]), De && e(p) && Ee(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !re.ctrlKey && se.length === 1 && _(m, h, !0), re.preventDefault();
  }
  const ge = /* @__PURE__ */ new Set([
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
    return Kl(re.length - se, se);
  }
  function ce() {
    return e(P).rows.find((se) => se.tiles?.some((Oe) => Oe.index !== void 0) && se.top >= scrollY)?.tiles.find((se) => se.index !== void 0).index ?? 0;
  }
  function Se(re) {
    const se = e(I).get(re.g), Oe = se.filter((ht) => e(o)[ht.s]), De = re.size < se.length ? `${re.size} of ${se.length} alike` : `${se.length} alike`;
    return {
      several: se.length > 1,
      says: se.length > 1 ? De : "Like one you have",
      twin: se.length > 1 && se.some((ht) => ht.twin) ? "and like one you have" : "",
      keeping: Oe.length < se.length ? `keeping ${Oe.length ? bt(Oe.length) : "none"}` : "",
      best: Oe.length === 1 && Oe[0] === bl(se),
      all: Oe.length === se.length,
      none: !Oe.length
    };
  }
  var Je = Ag();
  zt("keydown", ln, Ke), zt("pagehide", ln, te);
  var at = Qe(Je);
  ll(at, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(re) {
      _(z, re, !0);
    },
    children: (re, se) => {
      var Oe = na(), De = Qe(Oe);
      St(De, 17, () => e(C), ([ht, pt]) => ht, (ht, pt) => {
        var je = /* @__PURE__ */ U(() => Qr(e(pt), 2));
        let Ie = () => e(je)[0], dt = () => e(je)[1];
        var vt = na(), xt = Qe(vt);
        {
          var gt = (J) => {
            var ye = hg();
            let Fe;
            var _e = f(ye), Le = v(_e), $e = f(Le);
            L(
              (ie) => {
                Fe = Xe(ye, 1, "menu", null, Fe, { on: e(c) === Ie() }), ve(ye, "aria-pressed", e(c) === Ie()), N(_e, `${Oo[Ie()].label ?? ""} `), N($e, ie);
              },
              [() => bt(dt())]
            ), ee("click", ye, () => K(Ie())), y(J, ye);
          };
          G(xt, (J) => {
            (dt() || Ie() === "all" || Ie() === e(c)) && J(gt);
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
  St(Ve, 21, () => e(j), (re) => re.top, (re, se) => {
    var Oe = na(), De = Qe(Oe);
    {
      var ht = (je) => {
        var Ie = _g();
        let dt;
        var vt = f(Ie);
        St(vt, 17, () => e(se).panels, (gt) => gt.x, (gt, J) => {
          var ye = pg();
          let Fe, _e;
          var Le = f(ye);
          {
            var $e = (ie) => {
              const ke = /* @__PURE__ */ U(() => Se(e(J)));
              var Be = gg(), Ge = Qe(Be), et = f(Ge), tt = f(et), st = v(et, 2);
              {
                var kt = (mt) => {
                  var wt = un();
                  L((Et) => N(wt, Et), [
                    () => [e(ke).twin, e(ke).keeping].filter(Boolean).join(", ")
                  ]), y(mt, wt);
                };
                G(st, (mt) => {
                  e(J).w > 480 && mt(kt);
                });
              }
              var ft = v(Ge, 2);
              {
                var it = (mt) => {
                  var wt = vg(), Et = Qe(wt), Yt = v(Et, 2), It = v(Yt, 2);
                  L(() => {
                    Et.disabled = e(ke).best, Yt.disabled = e(ke).all, It.disabled = e(ke).none;
                  }), ee("click", Et, () => Z(e(J).g)), ee("click", Yt, () => V(e(J).g, !0)), ee("click", It, () => V(e(J).g, !1)), y(mt, wt);
                };
                G(ft, (mt) => {
                  e(ke).several && mt(it);
                });
              }
              L(() => N(tt, e(ke).says)), y(ie, Be);
            };
            G(Le, (ie) => {
              e(J).label && ie($e);
            });
          }
          L(() => {
            Fe = Xe(ye, 1, "panel svelte-1bn1j5r", null, Fe, { first: e(J).label, last: e(J).last }), _e = qt(ye, "", _e, {
              left: `${e(J).x ?? ""}px`,
              width: `${e(J).w ?? ""}px`,
              height: `${e(J).h ?? ""}px`
            });
          }), y(gt, ye);
        });
        var xt = v(vt, 2);
        St(xt, 17, () => e(se).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, J) => {
          var ye = na(), Fe = Qe(ye);
          {
            var _e = ($e) => {
              var ie = mg();
              let ke;
              var Be = f(ie);
              L(() => {
                ke = qt(ie, "", ke, {
                  left: `${e(J).x ?? ""}px`,
                  top: `${e(J).y ?? ""}px`,
                  width: `${e(J).w ?? ""}px`,
                  height: `${e(J).h ?? ""}px`
                }), ve(Be, "src", `/t/${e(J).twin.s ?? ""}.webp?now`);
              }), y($e, ie);
            }, Le = ($e) => {
              const ie = /* @__PURE__ */ U(() => e(u)[e(J).index]);
              {
                let ke = /* @__PURE__ */ U(() => e(T).has(e(ie).s)), Be = /* @__PURE__ */ U(() => e(m) && e(d) === e(J).index);
                Vv($e, {
                  get shot() {
                    return e(ie);
                  },
                  get box() {
                    return e(J);
                  },
                  get kept() {
                    return e(o)[e(ie).s];
                  },
                  get best() {
                    return e(ke);
                  },
                  get focused() {
                    return e(Be);
                  },
                  onopen: () => X(e(J).index),
                  onflip: () => me([[e(ie), !e(o)[e(ie).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), _(d, e(J).index, !0), _(g, { x: Ge.clientX, y: Ge.clientY, shot: e(ie) });
                  }
                });
              }
            };
            G(Fe, ($e) => {
              e(J).twin ? $e(_e) : $e(Le, -1);
            });
          }
          y(gt, ye);
        }), L(() => dt = qt(Ie, "", dt, {
          top: `${e(se).top ?? ""}px`,
          height: `${e(se).height ?? ""}px`
        })), y(je, Ie);
      }, pt = (je) => {
        var Ie = bg();
        let dt;
        var vt = f(Ie), xt = v(vt), gt = f(xt);
        L(
          (J, ye) => {
            dt = qt(Ie, "", dt, { top: `${e(se).top ?? ""}px` }), N(vt, `${J ?? ""} `), N(gt, ye);
          },
          [
            () => Ul(e(se).day),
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
      var se = wg(), Oe = f(se);
      L(() => N(Oe, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(re, se);
    };
    G(ut, (re) => {
      e(l) && !e(u).length && re(ot);
    });
  }
  var Mt = v(Te, 2);
  {
    var Ne = (re) => {
      var se = xg(), Oe = f(se);
      {
        var De = ($e) => {
          var ie = yg(), ke = f(ie);
          L(() => N(ke, e(i) || a())), y($e, ie);
        };
        G(Oe, ($e) => {
          (e(i) || a()) && $e(De);
        });
      }
      var ht = v(Oe, 2), pt = f(ht);
      let je;
      var Ie = v(f(pt)), dt = f(Ie), vt = v(Ie, 4);
      let xt;
      var gt = f(vt), J = v(pt, 2), ye = v(J, 2), Fe = v(ye, 2), _e = v(Fe, 2), Le = f(_e);
      wn(ht, ($e) => yn?.($e)), L(
        ($e, ie, ke) => {
          je = qt(pt, "", je, $e), N(dt, ie), xt = Xe(vt, 1, "svelte-1bn1j5r", null, xt, { some: e(D).discarding }), N(gt, ke), Fe.disabled = !e(b).length, _e.disabled = !e(l), N(Le, e(O) ? `Add ${e(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${bt(e(s).length).length ?? ""}ch` }),
          () => bt(e(D).keeping),
          () => bt(e(D).discarding)
        ]
      ), ee("click", J, () => _(x, "cancel")), ee("click", ye, () => _(x, "keys")), ee("click", Fe, q), ee("click", _e, () => _(x, "add")), y(re, se);
    };
    G(Mt, (re) => {
      (e(l) || e(i)) && re(Ne);
    });
  }
  var Ze = v(Mt, 2);
  {
    var fe = (re) => {
      {
        let se = /* @__PURE__ */ U(() => xe(e(g).shot));
        ki(re, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(se);
          },
          onclose: () => _(g, null)
        });
      }
    };
    G(Ze, (re) => {
      e(g) && re(fe);
    });
  }
  var be = v(Ze, 2);
  {
    var Pe = (re) => {
      const se = /* @__PURE__ */ U(() => e(I).get(e(u)[e(d)].g));
      {
        let Oe = /* @__PURE__ */ U(() => e(T).has(e(u)[e(d)].s));
        fg(re, {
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
          onflip: () => me([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => Z(e(u)[e(d)].g),
          onclose: () => _(p, !1)
        });
      }
    };
    G(be, (re) => {
      e(p) && e(u)[e(d)] && re(Pe);
    });
  }
  var Ue = v(be, 2);
  {
    var lt = (re) => {
      {
        let se = /* @__PURE__ */ U(() => e(O) ? `Add ${e(O)}?` : "Finish without adding any?"), Oe = /* @__PURE__ */ U(() => e(O) ? `Add ${e(O)}` : "Finish");
        _l(re, {
          get title() {
            return e(se);
          },
          get yes() {
            return e(Oe);
          },
          onno: () => _(x, ""),
          onyes: async () => {
            _(x, ""), await Q, t.onadd();
          },
          children: (De, ht) => {
            var pt = kg(), je = f(pt);
            {
              var Ie = (ye) => {
                var Fe = lc(), _e = f(Fe);
                L((Le) => N(_e, `${Le ?? ""} will be copied into the library.`), [() => Hn(e(D).bytes)]), y(ye, Fe);
              };
              G(je, (ye) => {
                e(O) && ye(Ie);
              });
            }
            var dt = v(je, 2);
            {
              var vt = (ye) => {
                var Fe = lc(), _e = f(Fe);
                L((Le) => N(_e, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => bt(e(D).discarding)]), y(ye, Fe);
              };
              G(dt, (ye) => {
                e(D).discarding && ye(vt);
              });
            }
            var xt = v(dt, 2), gt = v(f(xt)), J = f(gt);
            L(
              (ye) => {
                ve(gt, "title", t.batch.source), N(J, ye);
              },
              [() => ol(t.batch.source)]
            ), y(De, pt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (re) => {
      _l(re, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (se, Oe) => {
          var De = Sg();
          y(se, De);
        },
        $$slots: { default: !0 }
      });
    }, yt = (re) => {
      _l(re, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(x, ""),
        onyes: () => _(x, ""),
        children: (se, Oe) => {
          var De = Tg(), ht = Qe(De);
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
              var Ie = /* @__PURE__ */ U(() => Qr(je, 2));
              let dt = () => e(Ie)[0], vt = () => e(Ie)[1];
              var xt = Eg(), gt = Qe(xt);
              St(gt, 20, () => dt().split(" "), (Fe) => Fe, (Fe, _e) => {
                var Le = Mg(), $e = f(Le);
                L(() => N($e, _e)), y(Fe, Le);
              });
              var J = v(gt, 2), ye = f(J);
              L(() => N(ye, vt())), y(pt, xt);
            }
          ), y(se, De);
        },
        $$slots: { default: !0 }
      });
    };
    G(Ue, (re) => {
      e(x) === "add" ? re(lt) : e(x) === "cancel" ? re(ct, 1) : e(x) === "keys" && re(yt, 2);
    });
  }
  L(() => {
    Ae = qt(Te, "", Ae, { "padding-top": `${e(z) + 30}px` }), Ye = qt(Ve, "", Ye, { height: `${e(P).height ?? ""}px` });
  }), zh("y", () => e(S), (re) => _(S, re, !0)), nd("innerHeight", (re) => _(R, re, !0)), ee("pointermove", Ve, we), zr(Ve, "clientWidth", (re) => _(k, re)), y(n, Je), Nt();
}
jt(["click", "pointermove"]);
var Pg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), zg = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Og = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Cg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Lg(n, t) {
  Lt(t, !0);
  let a = oe(t, "error", 3, ""), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    _(s, (await va.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  hn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await va.pick()).path;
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
  async function m(h) {
    _(l, h, !0), _(i, ""), await t.onscan(h), _(l, "");
  }
  yi(n, {
    title: "Where are the new photos?",
    children: (h, p) => {
      var x = Cg(), b = v(Qe(x), 2);
      St(
        b,
        17,
        () => e(s) ?? [],
        (O) => O.path,
        (O, C) => {
          var B = Pg(), W = v(f(B), 2), H = f(W), te = f(H), K = v(H, 2), Q = f(K), ue = v(W, 2), me = f(ue);
          L(
            (q, V) => {
              B.disabled = !!e(l), ve(B, "title", e(C).path), N(te, e(C).label || "Card"), N(Q, `${q ?? ""} · ${V ?? ""} on it`), N(me, e(l) === e(C).path ? "Starting…" : "Find new photos");
            },
            [
              () => ol(e(C).path, 40),
              () => Hn(e(C).used)
            ]
          ), ee("click", B, () => m(e(C).path)), y(O, B);
        },
        (O) => {
          var C = zg(), B = f(C);
          L(() => N(B, e(s) ? "Put a card in and it will show up here." : "")), y(O, C);
        }
      );
      var g = v(b, 2), k = v(f(g), 2), S = f(k);
      oi(S);
      var R = v(S, 2), z = f(R), I = v(R, 2);
      let T;
      var P = f(I);
      Dn(I, (O) => _(c, O), () => e(c));
      var j = v(g, 2);
      {
        var D = (O) => {
          var C = Og(), B = f(C);
          L(() => N(B, e(i) || a())), y(O, C);
        };
        G(j, (O) => {
          (e(i) || a()) && O(D);
        });
      }
      L(
        (O, C) => {
          ve(S, "title", e(r)), R.disabled = e(o), N(z, e(o) ? "Choosing…" : "Choose…"), T = Xe(I, 1, "menu", null, T, O), I.disabled = C, N(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), zt("submit", g, (O) => {
        O.preventDefault(), m(e(r));
      }), co(S, () => e(r), (O) => _(r, O)), ee("click", R, d), y(h, x);
    },
    $$slots: { default: !0 }
  }), Nt();
}
jt(["click"]);
var Ng = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ig = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Dg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Fg = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), jg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Bg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Hg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), qg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Yg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ug = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Wg(n, t) {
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Hn(x) : bt(x), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ U(() => e(d) > 0.05 ? sv(e(l).left) : ""), h = /* @__PURE__ */ U(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), p = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    yi(n, {
      get title() {
        return e(x);
      },
      children: (b, g) => {
        var k = Ug(), S = Qe(k), R = f(S), z = v(S, 2);
        {
          var I = (T) => {
            var P = Yg(), j = Qe(P);
            io(j, () => e(i), (q) => {
              var V = Ng();
              let Z;
              var X = f(V);
              let xe;
              L(
                (Ee) => {
                  Z = Xe(V, 1, "track svelte-1p70u5a", null, Z, { unknown: t.running && !e(d) }), ve(V, "aria-label", a[e(o)[e(i)]]), ve(V, "aria-valuenow", Ee), xe = qt(X, "", xe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(q, V);
            });
            var D = v(j, 2), O = f(D), C = f(O), B = v(O, 2), W = f(B), H = v(D, 2);
            St(H, 22, () => e(o), (q) => q, (q, V, Z) => {
              var X = Dg();
              let xe;
              var Ee = f(X), de = f(Ee);
              {
                var le = (Ke) => {
                  var ge = Ig();
                  y(Ke, ge);
                };
                G(de, (Ke) => {
                  e(Z) < e(i) && Ke(le);
                });
              }
              var we = v(Ee);
              L(() => {
                ve(X, "aria-current", e(Z) === e(i) ? "step" : void 0), xe = Xe(X, 1, "svelte-1p70u5a", null, xe, {
                  done: e(Z) < e(i),
                  now: e(Z) === e(i),
                  still: !t.running
                }), N(we, ` ${a[V] ?? ""}`);
              }), y(q, X);
            });
            var te = v(H, 2);
            {
              var K = (q) => {
                var V = jg(), Z = f(V), X = f(Z), xe = f(X), Ee = v(X), de = f(Ee), le = v(Z, 2);
                St(le, 17, () => e(h), ([we, Ke]) => we, (we, Ke) => {
                  var ge = /* @__PURE__ */ U(() => Qr(e(Ke), 2));
                  let Re = () => e(ge)[0], ce = () => e(ge)[1];
                  var Se = Fg(), Je = f(Se), at = f(Je), Te = v(Je), Ae = f(Te);
                  L(
                    (Ve) => {
                      Xe(Se, 1, al(Re()), "svelte-1p70u5a"), N(at, Ve), N(Ae, ce());
                    },
                    [
                      () => t.batch?.files ? bt(t.batch.counts[Re()] ?? 0) : "–"
                    ]
                  ), y(we, Se);
                }), L(
                  (we, Ke) => {
                    N(xe, we), N(de, `found${Ke ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? bt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Hn(t.batch.bytes)}` : ""
                  ]
                ), y(q, V);
              };
              G(te, (q) => {
                e(s) || q(K);
              });
            }
            var Q = v(te, 2);
            {
              var ue = (q) => {
                var V = Bg(), Z = v(f(V), 2);
                ee("click", Z, function(...X) {
                  t.onstop?.apply(this, X);
                }), y(q, V);
              }, me = (q) => {
                var V = qg(), Z = f(V);
                let X;
                var xe = f(Z), Ee = v(Z, 2);
                {
                  var de = (we) => {
                    var Ke = Hg();
                    ee("click", Ke, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), y(we, Ke);
                  };
                  G(Ee, (we) => {
                    e(s) || we(de);
                  });
                }
                var le = v(Ee, 2);
                L(
                  (we) => {
                    X = Xe(Z, 1, "svelte-1p70u5a", null, X, we), N(xe, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), ee("click", le, function(...we) {
                  t.oncontinue?.apply(this, we);
                }), y(q, V);
              };
              G(Q, (q) => {
                t.running ? q(ue) : q(me, -1);
              });
            }
            L(
              (q) => {
                N(C, `${q ?? ""} `), N(W, t.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(T, P);
          };
          G(z, (T) => {
            t.running !== "drop" && T(I);
          });
        }
        L(
          (T) => {
            ve(S, "title", t.batch?.source), N(R, `${T ?? ""} `);
          },
          [
            () => t.batch ? ol(t.batch.source, 72) : ""
          ]
        ), y(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  Nt();
}
jt(["click"]);
var Kg = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Gg = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Xg = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Vg(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Bt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await va.status(), !0), _(r, "");
    } catch (b) {
      _(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (g) {
      await c(), _(r, g.message, !0);
    }
  }
  Pt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : g ?? "Add photos";
  }), hn(() => {
    let b = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var m = na(), h = Qe(m);
  {
    var p = (b) => {
      {
        let g = /* @__PURE__ */ U(() => e(a).error || e(r));
        Rg(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(va.add),
          oncancel: () => u(va.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, x = (b) => {
      var g = Xg(), k = Qe(g);
      ll(k, {});
      var S = v(k, 2), R = f(S);
      {
        var z = (D) => {
          var O = Kg(), C = f(O);
          L(() => N(C, e(r) || "Loading…")), y(D, O);
        }, I = (D) => {
          var O = Gg();
          y(D, O);
        }, T = (D) => {
          {
            let O = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Lg(D, {
              onscan: (C) => u(() => va.scan(C)),
              get error() {
                return e(O);
              }
            });
          }
        }, P = (D) => {
          Ov(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let O = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), C = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Wg(D, {
              get batch() {
                return e(O);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(C);
              },
              onstop: () => u(va.stop),
              oncontinue: () => u(() => e(i) === "adding" ? va.add() : va.scan()),
              oncancel: () => u(va.drop)
            });
          }
        };
        G(R, (D) => {
          e(a) === null ? D(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(T, 2) : e(i) === "done" && !e(a).running ? D(P, 3) : D(j, -1) : D(I, 1);
        });
      }
      y(b, g);
    };
    G(h, (b) => {
      e(i) === "review" && !e(a).running ? b(p) : b(x, -1);
    });
  }
  y(n, m), Nt();
}
class Jg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Mu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Zg = /\(.+\)/, Qg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class $g extends Jg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Zg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Qg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => sh(s, "change", o)
    );
  }
}
const Ns = "G:\\photos", ic = [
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
      value: t ? `${Ns}\\${t}\\${n.key}` : `${Ns}\\${n.key}`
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
function md(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Ns.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ti(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function ep(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const cc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ko(n) {
  const { column: t, op: a, value: r } = n;
  if (t in cc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${cc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function tp(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function _d(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && tp(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const ko = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = np(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  L(
    (p, x) => {
      Xe(l, 1, al(t()), "svelte-1vgp6n7"), N(i, a()), N(d, p), N(h, x);
    },
    [
      () => r() === void 0 ? "…" : bt(r()),
      () => r() === void 0 ? "" : Hn(s())
    ]
  ), y(n, o);
};
var np = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), ap = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function rp(n, t) {
  Lt(t, !0);
  let a = oe(t, "counts", 3, null), r = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), o = oe(t, "stale", 3, !1), l = oe(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = ap(), u = f(c);
  let d;
  var m = v(f(u), 2), h = f(m);
  ko(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = v(h, 2);
  ko(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), g = f(b);
  let k;
  var S = f(g);
  ko(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = v(S, 2);
  ko(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(g, 2), I = f(z), T = v(b, 2);
  let P;
  var j = f(T);
  {
    var D = (W) => {
      var H = un("This can take half a minute.");
      y(W, H);
    }, O = (W) => {
      var H = un("Rules changed since this count. Recounting can take half a minute.");
      y(W, H);
    }, C = (W) => {
      var H = un();
      L(() => N(H, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, H);
    }, B = (W) => {
      var H = un("Not counted yet.");
      y(W, H);
    };
    G(j, (W) => {
      e(i) ? W(D) : o() ? W(O, 1) : r() ? W(C, 2) : W(B, -1);
    });
  }
  L(() => {
    d = Xe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Xe(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), z.disabled = e(i), N(I, e(i) ? "Counting…" : "Recount"), P = Xe(T, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), ee("click", z, function(...W) {
    t.onfiles?.apply(this, W);
  }), y(n, c), Nt();
}
jt(["click"]);
function bd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function sp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function op(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function wd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let uc = "";
var lp = /* @__PURE__ */ M('<span class="badge"> </span>'), ip = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), cp = /* @__PURE__ */ M('<button class="link">Name people</button>'), up = /* @__PURE__ */ M('<button class="link">Clear</button>'), dp = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), fp = /* @__PURE__ */ M('<span class="n"> </span>'), hp = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), vp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), gp = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), pp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function yd(n, t) {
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
  }, i = (z) => {
    const [I, T] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && T !== void 0 && I !== T;
  };
  let c = /* @__PURE__ */ $(Bt(uc)), u = /* @__PURE__ */ $("");
  const d = (z) => r()[z] ?? [], m = /* @__PURE__ */ U(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ U(() => (e(m)?.options ?? []).filter((z) => e(h).every((I) => z.label.toLowerCase().includes(I))));
  function x(z) {
    _(c, uc = z, !0), _(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), _(u, ""));
  }
  var g = pp(), k = f(g);
  St(k, 23, a, (z) => z.name, (z, I, T, P) => {
    const j = /* @__PURE__ */ U(() => d(e(I).name).length);
    var D = ip();
    let O;
    var C = f(D), B = f(C), W = v(C, 2);
    {
      var H = (te) => {
        var K = lp(), Q = f(K);
        L(() => N(Q, e(j))), y(te, K);
      };
      G(W, (te) => {
        e(j) && te(H);
      });
    }
    L(
      (te) => {
        O = Xe(D, 1, "item kind svelte-19tg5h7", null, O, te), ve(D, "aria-selected", e(I) === e(m)), ve(D, "data-current", e(I) === e(m)), N(B, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(m),
          starts: i(e(T))
        })
      ]
    ), ee("click", D, () => x(e(I).name)), y(z, D);
  });
  var S = v(k, 2);
  {
    var R = (z) => {
      var I = gp(), T = f(I), P = f(T), j = f(P), D = v(P, 2);
      {
        var O = (Q) => {
          var ue = cp();
          ee("click", ue, () => location.assign("/people")), y(Q, ue);
        };
        G(D, (Q) => {
          e(m).name === "person" && !mn && Q(O);
        });
      }
      var C = v(D, 2);
      {
        var B = (Q) => {
          var ue = up();
          ee("click", ue, () => s()(e(m).name, [])), y(Q, ue);
        }, W = /* @__PURE__ */ U(() => d(e(m).name).length);
        G(C, (Q) => {
          e(W) && Q(B);
        });
      }
      var H = v(T, 2);
      {
        var te = (Q) => {
          var ue = dp();
          L(() => ve(ue, "aria-label", `Search ${e(m).title ?? ""}`)), ee("keydown", ue, b), co(ue, () => e(u), (me) => _(u, me)), y(Q, ue);
        };
        G(H, (Q) => {
          e(m).options.length > o && Q(te);
        });
      }
      var K = v(H, 2);
      St(
        K,
        21,
        () => e(p),
        (Q) => Q.value,
        (Q, ue) => {
          const me = /* @__PURE__ */ U(() => sp(e(m), r(), e(ue).value));
          var q = hp();
          let V;
          var Z = f(q), X = v(Z, 2), xe = f(X), Ee = v(X, 2);
          {
            var de = (le) => {
              var we = fp(), Ke = f(we);
              L((ge) => N(Ke, ge), [() => bt(e(ue).count)]), y(le, we);
            };
            G(Ee, (le) => {
              e(ue).count !== null && le(de);
            });
          }
          L(() => {
            V = Xe(q, 1, "item", null, V, { on: e(me) }), ve(q, "role", e(m).one ? "radio" : "checkbox"), ve(q, "aria-checked", e(me)), ve(q, "title", e(ue).label), Xe(Z, 1, al(e(m).one ? "tickmark" : "box")), N(xe, e(ue).label);
          }), ee("click", q, () => s()(e(m).name, op(e(m), r(), e(ue).value))), y(Q, q);
        },
        (Q) => {
          var ue = vp(), me = f(ue);
          L((q) => N(me, q), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(Q, ue);
        }
      ), L(() => {
        ve(I, "aria-label", e(m).title), N(j, e(m).title), ve(K, "role", e(m).one ? "radiogroup" : null), ve(K, "aria-label", e(m).one ? e(m).title : null);
      }), y(z, I);
    };
    G(S, (z) => {
      e(m) && z(R);
    });
  }
  y(n, g), Nt();
}
jt(["click", "keydown"]);
const xd = "photolib.mix";
function mp(n, t) {
  return n[t.name] ?? t.start;
}
function _p(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function kd(n) {
  return Object.keys(n).length > 0;
}
function dc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function fc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function bp(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function wp() {
  try {
    const n = JSON.parse(localStorage.getItem(xd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function yp(n) {
  try {
    localStorage.setItem(xd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var xp = /* @__PURE__ */ M('<button class="link">Reset</button>'), kp = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Sp = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Mp = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Sd(n, t) {
  Lt(t, !0);
  let a = oe(t, "groups", 19, () => []), r = oe(t, "mix", 19, () => ({})), s = oe(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ $(Bt({ ...r() }));
  const l = od((k) => s()(k), 220);
  Lh(() => l.now(Di(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    _(o, _p(e(o), k, S), !0), l(Di(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = Mp(), m = f(d), h = v(f(m), 2), p = v(h, 2);
  {
    var x = (k) => {
      var S = xp();
      ee("click", S, () => u({})), y(k, S);
    }, b = /* @__PURE__ */ U(() => kd(e(o)));
    G(p, (k) => {
      e(b) && k(x);
    });
  }
  var g = v(m, 2);
  St(g, 21, a, (k) => k.title, (k, S) => {
    var R = Sp(), z = f(R), I = f(z), T = v(z, 2);
    St(T, 17, () => e(S).sliders, (P) => P.name, (P, j) => {
      const D = /* @__PURE__ */ U(() => mp(e(o), e(j)));
      var O = kp();
      let C;
      var B = f(O), W = f(B), H = v(B, 2);
      let te;
      var K = f(H);
      L(
        (Q) => {
          ve(O, "title", e(j).about), C = Xe(O, 1, "svelte-1t49skv", null, C, { moved: e(j).name in e(o) }), N(W, e(j).label), te = qt(H, "", te, { "--at": (e(D) + 100) / 200 }), sr(K, e(D)), ve(K, "aria-label", e(j).label), ve(K, "aria-valuetext", Q);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), ee("input", K, (Q) => c(e(j), Q.currentTarget.valueAsNumber)), ee("dblclick", K, () => c(e(j), e(j).start)), y(P, O);
    }), L(() => N(I, e(S).title)), y(k, R);
  }), ee("click", h, () => u(bp(e(i)))), y(n, d), Nt();
}
jt(["click", "input", "dblclick"]);
var Ep = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Vs(n, t) {
  Lt(t, !0);
  let a = oe(t, "left", 3, 0), r = /* @__PURE__ */ $(null);
  hn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Ep();
  let o;
  var l = f(s);
  _o(l, () => t.children), Dn(s, (i) => _(r, i), () => e(r)), wn(s, (i) => yn?.(i)), L(() => {
    ve(s, "aria-label", t.label), o = qt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), ee("keydown", s, function(...i) {
    xi?.apply(this, i);
  }), Oa(1, s, () => Uo, () => ({ duration: 180 })), Oa(2, s, () => Uo, () => ({ duration: 110 })), y(n, s), Nt();
}
jt(["keydown"]);
var Tp = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Ap = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Rp = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Pp = /* @__PURE__ */ M("<!> <!>", 1), zp = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Op = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Md(n, t) {
  Lt(t, !0);
  let a = oe(t, "offered", 3, null), r = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), o = oe(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(R) {
    const z = { ...t.stacking, ...R };
    r().photos > 0 ? _(c, z, !0) : o()(z);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var m = Op(), h = f(m), p = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var g = (R) => {
      var z = Pp(), I = Qe(z);
      {
        var T = (D) => {
          var O = Ap(), C = v(f(O), 2);
          St(C, 21, () => e(l), (H) => H.value, (H, te) => {
            var K = Tp();
            let Q;
            var ue = f(K);
            L(() => {
              Q = Xe(K, 1, "segment", null, Q, { on: e(te).value === e(i) }), ve(K, "aria-checked", e(te).value === e(i)), N(ue, e(te).label);
            }), ee("click", K, () => d(e(te).value)), y(H, K);
          });
          var B = v(C, 2), W = f(B);
          L((H) => N(W, H), [
            () => e(l).find((H) => H.value === e(i))?.hint ?? ""
          ]), y(D, O);
        };
        G(I, (D) => {
          e(l).length && D(T);
        });
      }
      var P = v(I, 2);
      {
        var j = (D) => {
          var O = Rp();
          y(D, O);
        };
        G(P, (D) => {
          s() && D(j);
        });
      }
      y(R, z);
    };
    G(b, (R) => {
      t.stacking.on && R(g);
    });
  }
  var k = v(b, 2);
  {
    var S = (R) => {
      var z = zp(), I = f(z), T = f(I), P = v(I, 2), j = f(P), D = v(j, 2);
      L(
        (O) => N(T, `This clears your selection of ${O ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => bt(r().photos)]
      ), ee("click", j, () => _(c, null)), ee("click", D, () => {
        const O = e(c);
        _(c, null), o()(O);
      }), y(R, z);
    };
    G(k, (R) => {
      e(c) && R(S);
    });
  }
  L(() => {
    ve(h, "aria-checked", t.stacking.on), x = Xe(p, 1, "switch", null, x, { on: t.stacking.on });
  }), ee("click", h, () => u({ on: !t.stacking.on })), y(n, m), Nt();
}
jt(["click"]);
const kn = 4, Bs = 220, Ed = 380, Go = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, hc = 384, Cp = 0.9;
function Lp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= hc ? !1 : Math.max(t, a) * r >= hc * Cp;
}
const Np = 3;
function Td(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Go[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function il(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Ai = 28, Zl = 34, Ip = 24, Xo = 28, Ad = 14, vc = 6, Dp = 2, Fp = 0.375, jp = 0.95, Bp = 2e-3, Hp = 0.01, qp = 0.12, Yp = 960, Up = 0.02, Wp = 800, Kp = 640, Gp = 1.5, Xp = 3, Vp = [1, 0.9, 0.8, 0.7], Rd = 76, gc = 48, On = (n) => n.t ?? 0;
function Ql(n, t, a) {
  return t === 0 || On(n[t]) !== On(n[t - 1]) ? !0 : Or(n, t, a) !== Or(n, t - 1, a);
}
const Ri = 8;
function Or(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ri && s < n.length && On(n[s]) === On(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const pc = 2 ** 20;
function Jp(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && On(n[t]) !== On(n[t - 1]);
  let d = s && t > 0 && !u ? Or(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const p = Math.round(il(n[h]) * pc) / pc, x = s ? Or(n, h, s) : d;
    l[h - t + 1] = l[h - t] + p, i[h - t + 1] = i[h - t] + p * Td(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
  }
  const m = (h, p) => c[p - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, p) => l[p - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: m,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => m(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, p) {
      const x = m(h + 1, p), b = o ? (Xo + kn) * m(h, p) + Ad * x : (Ai - kn) * x;
      return (a - kn * (p - h - 1) - b + i[p - t] - i[h - t]) / (l[p - t] - l[h - t]);
    }
  };
}
function Zp(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, g; b < t; b = g) {
    for (g = b + 1; g < t && !l(g); ) g++;
    (s || !l(b) || o(b, g) < a * jp) && u.fill(1, b - n, g - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, m = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  m[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const g = b === t ? r : l(b), k = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== k || k && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const R = o(S, b);
      let z = Math.log(R / a) ** 2;
      if (R < a && z >= m[b - n]) break;
      let I = 0;
      if (R > a) {
        const P = Bp + (g ? Hp : qp) * (1 - a / R);
        b === t && !r ? z = 0 : !s && P < z && ([z, I] = [P, 1]);
      }
      s && !l(S) && i(S + 1, b) && (z += Up);
      const T = m[S - n] + z;
      T < m[b - n] && (m[b - n] = T, h[b - n] = S, p[b - n] = I);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const g = h[b - n];
    x.unshift({ from: g, to: b, height: o(g, b), short: p[b - n] === 1 });
  }
  return x;
}
function Qp(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ri, d = Jp(n, t, a, o, l, i), m = a <= Kp && c >= Ed, h = m ? a * Gp : c / (1 + Fp * c / a), p = m ? a * Xp : Wp, x = a <= Yp;
  let b = t, g = t;
  for (; b < u; ) {
    for (; g < u && d.wide(b, g) * h < a * vc; ) g++;
    const k = d.wide(b, g) * h < a * vc;
    if (k && !r) break;
    const S = Zp(b, g, h, k, x, d);
    k || (S.length = Math.max(1, S.length - Dp));
    for (const R of S) {
      const z = R.short || R.height > p;
      s(R.from, R.to, Math.round(z ? h : R.height), z), b = R.to;
    }
  }
  return b;
}
function Co(n, t, a, r, s, o, l = null, i = !1, c = Bs) {
  for (; ; ) {
    const u = a < t.length ? On(t[a]) : 0;
    let d = a;
    for (; d < t.length && On(t[d]) === u; ) d++;
    const m = d < t.length, h = m ? t.slice(0, d) : t;
    if (a = $p(n, h, a, r, m || s, o, l, i, c * Vp[u]), !m) return a;
  }
}
function $p(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + kn : 0;
  return Qp(t, a, r, s, (h, p, x, b = !1) => {
    const g = [];
    for (let z = h; l && z < p; z++) {
      if (!Ql(t, z, l)) continue;
      const I = Or(t, z, l), P = z === 0 || On(t[z]) !== On(t[z - 1]) ? void 0 : Or(t, z - 1, l);
      g.push({ at: z, day: I, month: P === void 0 || I?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const k = On(t[h]), S = k > 0 && (h === 0 || On(t[h - 1]) !== k), R = (g.length && !i ? Zl + (h > 0 && !S ? Ip : 0) : 0) + (S ? Rd : 0);
    n.push({ top: d + R, height: x, from: h, to: p, lead: R, loose: b, days: g, beside: i, part: S ? k : 0 }), d += R + x + kn;
  }, o, l, i, c);
}
function cr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Xo + kn + (l > n.from ? Ad : 0) : l > n.from && (o += Ai - kn));
    const i = Td(r, t[l]), c = Math.round(il(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + kn;
  }
  return s;
}
function wl(n, t, a, r) {
  const s = e1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Rd - gc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: gc }, ...s];
}
function e1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = cr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - kn - Xo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Xo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Ai / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - Zl, height: Zl };
  });
}
function t1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function to(n, t) {
  return Go[n] ? t1(t, Go[n].steps.length) : [];
}
function Pi(n, t, a, r) {
  const { steps: s, lean: o } = Go[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + Np * (u + 1) / t) };
  });
}
function yl(n, t, a, r, s) {
  const o = Nn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of cr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Nn(n, t, a) {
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
const Is = [95, 125, 165, Bs, 290, Ed], zi = Is.flatMap((n, t) => t ? [Math.round(Math.sqrt(Is[t - 1] * n)), n] : [n]);
function Ts(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return zi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const fo = Is[0], Oi = Is[Is.length - 1], Pd = "photos.zoom";
function so(n, t, a = Is) {
  const r = Ts(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function zd(n) {
  return 100 * Math.log(n / fo) / Math.log(Oi / fo);
}
function Od(n) {
  return Math.round(fo * (Oi / fo) ** (n / 100));
}
function n1() {
  const n = Number(localStorage.getItem(Pd));
  return n >= fo && n <= Oi ? n : Bs;
}
function a1(n) {
  return localStorage.setItem(Pd, String(n)), n;
}
var r1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), s1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function mc(n, t) {
  Lt(t, !0);
  const a = (m, h = Kt, p = Kt, x = Kt, b = Kt, g = Kt, k = Kt, S = Kt, R = Kt) => {
    const z = /* @__PURE__ */ U(() => so(t.size, h()));
    var I = r1(), T = f(I), P = f(T);
    L(() => {
      ve(I, "title", x()), ve(I, "aria-label", p()), ve(I, "aria-disabled", e(z) === null), ve(P, "x", b()), ve(P, "y", g()), ve(P, "width", k()), ve(P, "height", S()), ve(P, "rx", R());
    }), ee("click", I, () => e(z) !== null && t.onzoom(e(z))), y(m, I);
  }, r = /* @__PURE__ */ U(() => zd(t.size));
  function s(m) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!h) return;
    m.preventDefault();
    const p = so(t.size, h, zi);
    p !== null && t.onzoom(p);
  }
  var o = s1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), L(
    (m) => {
      c = qt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${m ?? ""} pixels tall`), sr(u, e(r));
    },
    [() => Ts(t.size)]
  ), ee("keydown", u, s), ee("input", u, (m) => t.onzoom(Od(m.currentTarget.valueAsNumber))), y(n, o), Nt();
}
jt(["click", "keydown", "input"]);
var o1 = /* @__PURE__ */ M('<span class="badge"> </span>'), l1 = /* @__PURE__ */ M("Filters<!>", 1), i1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), c1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), u1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), d1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), f1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), h1 = /* @__PURE__ */ M("<div><!> <!></div>"), v1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), g1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), p1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), m1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), _1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), b1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Sign out</span></button>'), w1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), y1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), x1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), k1 = /* @__PURE__ */ M('<button class="menu go">Stack these</button>'), S1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), M1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), E1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), T1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), A1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function R1(n, t) {
  Lt(t, !0);
  const a = (_e, Le = Kt, $e) => {
    let ie = /* @__PURE__ */ vo(() => ri($e?.(), !1));
    var ke = i1();
    let Be;
    var Ge = f(ke);
    {
      var et = (ft) => {
        var it = un();
        L(() => N(it, e(le))), y(ft, it);
      }, tt = (ft) => {
        var it = un("Style");
        y(ft, it);
      }, st = (ft) => {
        var it = l1(), mt = v(Qe(it));
        {
          var wt = (Et) => {
            var Yt = o1(), It = f(Yt);
            L(() => N(It, e(we))), y(Et, Yt);
          };
          G(mt, (Et) => {
            e(we) && Et(wt);
          });
        }
        y(ft, it);
      }, kt = (ft) => {
        var it = un();
        L(() => N(it, i().on ? "Stacks" : "Stacks off")), y(ft, it);
      };
      G(Ge, (ft) => {
        Le() === "sort" ? ft(et) : Le() === "mix" ? ft(tt, 1) : Le() === "filters" ? ft(st, 2) : ft(kt, -1);
      });
    }
    L(() => {
      Be = Xe(ke, 1, "menu svelte-zne36e", null, Be, { open: e(me) === Le(), on: e(ie) }), ve(ke, "aria-expanded", e(me) === Le());
    }), ee("click", ke, (ft) => Te(Le(), ft)), y(_e, ke);
  };
  let r = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), o = oe(t, "sort", 3, "newest"), l = oe(t, "dates", 3, null), i = oe(t, "stacking", 19, () => ({ on: !1, level: null })), c = oe(t, "total", 3, null), u = oe(t, "tiles", 3, null), d = oe(t, "stacked", 3, null), m = oe(t, "loading", 3, !1), h = oe(t, "day", 3, null), p = oe(t, "selecting", 3, !1), x = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(t, "onfilter", 3, () => {
  }), g = oe(t, "onsort", 3, () => {
  }), k = oe(t, "mixes", 3, null), S = oe(t, "mix", 19, () => ({})), R = oe(t, "onmix", 3, () => {
  }), z = oe(t, "ondates", 3, () => {
  }), I = oe(t, "onstack", 3, () => {
  }), T = oe(t, "onzoom", 3, () => {
  }), P = oe(t, "onclear", 3, () => {
  }), j = oe(t, "onday", 3, () => {
  }), D = oe(t, "onleaveday", 3, () => {
  }), O = oe(t, "onselecting", 3, () => {
  }), C = oe(t, "oncopy", 3, () => {
  }), B = oe(t, "ondeselect", 3, () => {
  }), W = oe(t, "onstackthese", 3, null), H = oe(t, "ontakeout", 3, null), te = oe(t, "seeingOut", 3, !1), K = oe(t, "fixing", 3, !1), Q = oe(t, "ontriage", 3, () => {
  }), ue = oe(t, "onsignout", 3, null), me = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), q = /* @__PURE__ */ $(null), V = /* @__PURE__ */ $(0), Z = /* @__PURE__ */ $(null);
  const X = /* @__PURE__ */ U(() => u() ?? c()), xe = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), Ee = /* @__PURE__ */ U(() => bd(r(), s())), de = /* @__PURE__ */ U(() => r()?.sorts ?? []), le = /* @__PURE__ */ U(() => e(de).find((_e) => _e.value === o())?.label ?? o()), we = /* @__PURE__ */ U(() => Object.values(s()).reduce((_e, Le) => _e + Le.length, 0)), Ke = /* @__PURE__ */ U(() => wd(e(Ee), s()));
  function ge(_e) {
    b()(_e.dimension, s()[_e.dimension].filter((Le) => Le !== _e.value));
  }
  let Re = /* @__PURE__ */ $(!1);
  const ce = /* @__PURE__ */ U(() => e(me) === "filters" ? e(Re) : e(Ke).length > 0), Se = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Je = /* @__PURE__ */ U(() => Math.min(Se[e(me)] ?? 0, e(V))), at = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(Z)?.offsetLeft ?? 0) - 13, e(V) - e(Je))));
  function Te(_e, Le) {
    _(Z, Le.currentTarget, !0), _(Re, e(Ke).length > 0), _(me, e(me) === _e ? "" : _e, !0);
  }
  function Ae() {
    _(me, ""), e(Z)?.focus({ preventScroll: !0 });
  }
  function Ve(_e) {
    _e.key === "Escape" && e(me) && Ae();
  }
  function Ye(_e) {
    e(me) && !_e.target.closest(".popover, [aria-haspopup]") && _(me, "");
  }
  function ut(_e) {
    e(me) && !_e.target.closest(".popover, [aria-haspopup]") && _(me, "");
  }
  Pt(() => {
    h()?.day, _(me, "");
  }), hn(() => {
    const _e = new ResizeObserver(([Le]) => {
      const $e = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", $e + "px");
    });
    return _e.observe(e(q)), () => {
      _e.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = A1();
  zt("keydown", ln, Ve), zt("pointerdown", ln, Ye), zt("focusin", ln, ut);
  var Mt = Qe(ot), Ne = f(Mt), Ze = f(Ne);
  let fe;
  var be = f(Ze), Pe = f(be), Ue = f(Pe), lt = v(Pe, 2), ct = f(lt), yt = v(lt, 2);
  {
    var re = (_e) => {
      var Le = c1(), $e = v(Qe(Le), 2), ie = f($e), ke = v($e, 2), Be = f(ke);
      L(
        (Ge) => {
          N(ie, Ge), N(Be, e(xe) === 1 ? "stack" : "stacks");
        },
        [() => bt(e(xe))]
      ), y(_e, Le);
    };
    G(yt, (_e) => {
      e(xe) && _e(re);
    });
  }
  wn(Ze, (_e) => yn?.(_e));
  var se = v(Ne, 2), Oe = f(se);
  let De;
  var ht = f(Oe);
  {
    var pt = (_e) => {
      var Le = u1(), $e = Qe(Le), ie = f($e), ke = v($e, 2), Be = f(ke), Ge = v(Be, 2), et = f(Ge), tt = v(Ge, 2), st = v(ke, 2), kt = f(st);
      a(kt, () => "stacks", () => !i().on);
      var ft = v(kt, 2);
      mc(ft, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var it = v(ft, 2);
      Jl(it, {}), L(
        (mt, wt, Et) => {
          ve(Be, "title", mt), Be.disabled = !h().previous, N(et, wt), ve(tt, "title", Et), tt.disabled = !h().next;
        },
        [
          () => h().previous ? ir(h().previous) : "No earlier photos",
          () => ir(h().day),
          () => h().next ? ir(h().next) : "No later photos"
        ]
      ), ee("click", ie, () => D()()), ee("click", Be, () => j()(h().previous)), ee("click", tt, () => j()(h().next)), y(_e, Le);
    }, je = (_e) => {
      var Le = v1(), $e = Qe(Le), ie = f($e);
      a(ie, () => "sort");
      var ke = v(ie, 2);
      {
        var Be = (It) => {
          {
            let Qt = /* @__PURE__ */ U(() => kd(S()));
            a(It, () => "mix", () => e(Qt));
          }
        };
        G(ke, (It) => {
          k() && It(Be);
        });
      }
      var Ge = v(ke, 2);
      a(Ge, () => "filters", () => e(we) > 0);
      var et = v(Ge, 2);
      a(et, () => "stacks", () => !i().on);
      var tt = v(et, 2);
      let st;
      var kt = v(tt, 2);
      {
        var ft = (It) => {
          var Qt = h1();
          let $t;
          var At = f(Qt);
          St(At, 17, () => e(Ke), (Gt) => Gt.dimension + " " + Gt.value, (Gt, Sn) => {
            var qn = d1(), Ca = f(qn), ia = f(Ca);
            L(() => {
              ve(qn, "title", `${e(Sn).title ?? ""}: ${e(Sn).label ?? ""}`), ve(qn, "aria-label", `Remove ${e(Sn).title ?? ""}: ${e(Sn).label ?? ""}`), N(ia, e(Sn).label);
            }), ee("click", qn, () => ge(e(Sn))), y(Gt, qn);
          });
          var nn = v(At, 2);
          {
            var Xn = (Gt) => {
              var Sn = f1();
              ee("click", Sn, () => P()()), y(Gt, Sn);
            };
            G(nn, (Gt) => {
              e(Ke).length > 1 && Gt(Xn);
            });
          }
          L(() => $t = Xe(Qt, 1, "chips svelte-zne36e", null, $t, { waiting: !e(ce) })), y(It, Qt);
        };
        G(kt, (It) => {
          (e(Ke).length || e(ce)) && It(ft);
        });
      }
      var it = v($e, 2), mt = f(it);
      mc(mt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var wt = v(mt, 2);
      Jl(wt, {});
      var Et = v(wt, 2);
      let Yt;
      L(() => {
        st = Xe(tt, 1, "menu svelte-zne36e", null, st, { on: p() }), ve(tt, "aria-checked", p()), Yt = Xe(Et, 1, "menu round svelte-zne36e", null, Yt, { open: e(me) === "more" }), ve(Et, "aria-expanded", e(me) === "more");
      }), ee("click", tt, () => O()(!p())), ee("click", Et, (It) => Te("more", It)), y(_e, Le);
    };
    G(ht, (_e) => {
      h() ? _e(pt) : _e(je, -1);
    });
  }
  wn(Oe, (_e) => yn?.(_e));
  var Ie = v(Oe, 2);
  {
    var dt = (_e) => {
      Vs(_e, {
        label: "Sort",
        get left() {
          return e(at);
        },
        get width() {
          return e(Je);
        },
        children: (Le, $e) => {
          var ie = _1(), ke = Qe(ie);
          St(ke, 23, () => e(de), (et) => et.value, (et, tt, st) => {
            var kt = g1();
            let ft;
            var it = f(kt), mt = f(it);
            L(() => {
              ft = Xe(kt, 1, "item svelte-zne36e", null, ft, {
                pair: e(st) > 0 && e(st) % 2 === 0,
                on: e(tt).value === o()
              }), ve(kt, "aria-checked", e(tt).value === o()), ve(kt, "data-current", e(tt).value === o()), N(mt, e(tt).label);
            }), ee("click", kt, () => {
              g()(e(tt).value), Ae();
            }), y(et, kt);
          });
          var Be = v(ke, 2);
          {
            var Ge = (et) => {
              var tt = m1(), st = v(f(tt), 2);
              St(st, 21, () => bi, (kt) => kt.value, (kt, ft) => {
                var it = p1();
                let mt;
                var wt = f(it);
                L(() => {
                  mt = Xe(it, 1, "segment", null, mt, { on: e(ft).value === l() }), ve(it, "aria-checked", e(ft).value === l()), N(wt, e(ft).label);
                }), ee("click", it, () => z()(e(ft).value)), y(kt, it);
              }), y(et, tt);
            };
            G(Be, (et) => {
              l() !== null && et(Ge);
            });
          }
          y(Le, ie);
        },
        $$slots: { default: !0 }
      });
    }, vt = (_e) => {
      Vs(_e, {
        label: "Style",
        get left() {
          return e(at);
        },
        get width() {
          return e(Je);
        },
        children: (Le, $e) => {
          Sd(Le, {
            get groups() {
              return k();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, xt = (_e) => {
      Vs(_e, {
        label: "Filters",
        get left() {
          return e(at);
        },
        get width() {
          return e(Je);
        },
        children: (Le, $e) => {
          yd(Le, {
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
    }, gt = (_e) => {
      Vs(_e, {
        label: "Stacks",
        get left() {
          return e(at);
        },
        get width() {
          return e(Je);
        },
        children: (Le, $e) => {
          {
            let ie = /* @__PURE__ */ U(() => r()?.stacking), ke = /* @__PURE__ */ U(() => !m() && c() !== null && c() === u());
            Md(Le, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(ie);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(ke);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, J = (_e) => {
      Vs(_e, {
        label: "More",
        get left() {
          return e(at);
        },
        get width() {
          return e(Je);
        },
        children: (Le, $e) => {
          var ie = y1(), ke = f(ie);
          {
            var Be = (et) => {
              var tt = b1();
              ee("click", tt, () => ue()()), y(et, tt);
            }, Ge = (et) => {
              var tt = w1(), st = Qe(tt), kt = v(st, 2), ft = v(kt, 2), it = v(ft, 2);
              ee("click", st, () => location.assign("/add")), ee("click", kt, () => location.assign("/people")), ee("click", ft, () => Q()()), ee("click", it, () => location.assign("/out")), y(et, tt);
            };
            G(ke, (et) => {
              ue() ? et(Be) : et(Ge, -1);
            });
          }
          y(Le, ie);
        },
        $$slots: { default: !0 }
      });
    };
    G(Ie, (_e) => {
      e(me) === "sort" ? _e(dt) : e(me) === "mix" && k() ? _e(vt, 1) : e(me) === "filters" ? _e(xt, 2) : e(me) === "stacks" ? _e(gt, 3) : e(me) === "more" && _e(J, 4);
    });
  }
  Dn(Mt, (_e) => _(q, _e), () => e(q));
  var ye = v(Mt, 2);
  {
    var Fe = (_e) => {
      var Le = T1(), $e = f(Le);
      {
        var ie = (Be) => {
          var Ge = M1(), et = Qe(Ge), tt = f(et), st = f(tt), kt = v(tt, 2), ft = f(kt), it = v(kt, 2);
          {
            var mt = (At) => {
              var nn = x1(), Xn = v(Qe(nn), 2), Gt = f(Xn), Sn = v(Xn, 2), qn = f(Sn);
              L(
                (Ca) => {
                  N(Gt, Ca), N(qn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => bt(x().stacks)]
              ), y(At, nn);
            };
            G(it, (At) => {
              x().stacks && At(mt);
            });
          }
          var wt = v(et, 2);
          {
            var Et = (At) => {
              var nn = k1();
              L(() => nn.disabled = K()), ee("click", nn, () => W()()), y(At, nn);
            };
            G(wt, (At) => {
              W() && At(Et);
            });
          }
          var Yt = v(wt, 2);
          {
            var It = (At) => {
              var nn = S1(), Xn = f(nn);
              L(() => {
                nn.disabled = K(), N(Xn, te() ? "Put back" : "Take out");
              }), ee("click", nn, () => H()()), y(At, nn);
            };
            G(Yt, (At) => {
              H() && At(It);
            });
          }
          var Qt = v(Yt, 2), $t = v(Qt, 2);
          L(
            (At) => {
              N(st, At), N(ft, x().photos === 1 ? "photo" : "photos");
            },
            [() => bt(x().photos)]
          ), ee("click", Qt, () => C()()), ee("click", $t, () => B()()), y(Be, Ge);
        }, ke = (Be) => {
          var Ge = E1(), et = v(Qe(Ge), 2);
          ee("click", et, () => O()(!1)), y(Be, Ge);
        };
        G($e, (Be) => {
          x().photos ? Be(ie) : Be(ke, -1);
        });
      }
      wn(Le, (Be) => yn?.(Be)), Oa(1, Le, () => Wo, () => ({ duration: 180 })), Oa(2, Le, () => Wo, () => ({ duration: 120 })), y(_e, Le);
    };
    G(ye, (_e) => {
      p() && !h() && _e(Fe);
    });
  }
  L(
    (_e) => {
      fe = Xe(Ze, 1, "glass lifts tally svelte-zne36e", null, fe, { paired: i().on, loading: m() }), ve(Ze, "aria-busy", m()), N(Ue, _e), N(ct, e(X) === 1 ? "photo" : "photos"), De = Xe(Oe, 1, "glass lifts bar svelte-zne36e", null, De, { chipped: e(ce) });
    },
    [() => e(X) === null ? "…" : bt(e(X))]
  ), zr(se, "clientWidth", (_e) => _(V, _e)), y(n, ot), Nt();
}
jt(["click"]);
function P1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function z1(n, { delay: t = 0, duration: a = 400, easing: r = P1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * m}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * g}px;min-${i}: 0`
  };
}
var O1 = /* @__PURE__ */ Fn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function As(n, t) {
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
  var r = O1(), s = f(r);
  L(() => ve(s, "d", a[t.name])), y(n, r);
}
var C1 = /* @__PURE__ */ M('<span class="n"> </span>'), L1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), N1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), I1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), D1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function F1(n, t) {
  Lt(t, !0), hn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [rl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ U(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((h) => {
      const [p, x] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: p, hint: x };
    })
  ]), s = /* @__PURE__ */ U(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ U(() => `${Hn(t.keeping.done)} of ${Hn(t.keeping.total)}`), l = /* @__PURE__ */ U(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ U(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = D1(), u = f(c);
  St(u, 21, () => e(r), (h) => h.edge, (h, p) => {
    var x = L1();
    let b;
    var g = f(x), k = f(g), S = v(k), R = f(S), z = v(g, 2);
    {
      var I = (T) => {
        var P = C1(), j = f(P);
        L((D) => N(j, D), [() => Hn(e(p).bytes)]), y(T, P);
      };
      G(z, (T) => {
        e(p).bytes && T(I);
      });
    }
    L(() => {
      b = Xe(x, 1, "item svelte-1rx2grp", null, b, { on: e(p).edge === t.keeping.level }), ve(x, "aria-checked", e(p).edge === t.keeping.level), N(k, e(p).name), N(R, e(p).hint);
    }), ee("click", x, () => e(p).edge !== t.keeping.level && t.onkeep(e(p).edge)), y(h, x);
  });
  var d = v(u, 2);
  {
    var m = (h) => {
      var p = I1(), x = f(p);
      {
        var b = (S) => {
          var R = N1(), z = f(R);
          let I;
          L(() => I = qt(z, "", I, { width: `${e(s) * 100}%` })), y(S, R);
        };
        G(x, (S) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && S(b);
        });
      }
      var g = v(x, 2), k = f(g);
      L(() => N(k, e(i))), y(h, p);
    };
    G(d, (h) => {
      t.keeping.level && e(i) && h(m);
    });
  }
  y(n, c), Nt();
}
jt(["click"]);
var j1 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function hs(n, t) {
  Lt(t, !0);
  let a = oe(t, "slim", 3, !1), r = /* @__PURE__ */ $(null);
  hn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (m) => {
        const h = (1 - m) ** 3;
        return `opacity: ${Math.min(1, m * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = j1();
  let l;
  var i = f(o);
  _o(i, () => t.children), Dn(o, (c) => _(r, c), () => e(r)), wn(o, (c) => yn?.(c)), L(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), ee("keydown", o, function(...c) {
    xi?.apply(this, c);
  }), Oa(1, o, () => s, () => ({ duration: 240 })), Oa(2, o, () => s, () => ({ duration: 120 })), y(n, o), Nt();
}
jt(["keydown"]);
var B1 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function H1(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ $(!1);
  const r = /* @__PURE__ */ U(() => zd(t.size) / 100);
  function s(b) {
    const g = so(t.size, b);
    g !== null && t.onzoom(g);
  }
  function o(b) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    g && (b.preventDefault(), b.stopPropagation(), s(g));
  }
  var l = B1();
  let i, c;
  var u = f(l), d = f(u);
  As(d, { name: "smaller" });
  var m = v(u, 2), h = v(f(m), 4), p = v(m, 2), x = f(p);
  As(x, { name: "larger" }), L(
    (b, g) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = qt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), sr(h, e(r) * 100), p.disabled = g;
    },
    [
      () => so(t.size, -1) === null,
      () => so(t.size, 1) === null
    ]
  ), ee("click", u, () => s(-1)), ee("input", h, (b) => t.onzoom(Od(b.currentTarget.valueAsNumber))), ee("keydown", h, o), ee("pointerdown", h, () => _(a, !0)), ee("pointerup", h, () => _(a, !1)), zt("pointercancel", h, () => _(a, !1)), ee("change", h, () => _(a, !1)), ee("click", p, () => s(1)), y(n, l), Nt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const vs = (n, t = Kt, a = Kt, r = Kt, s) => {
  let o = /* @__PURE__ */ vo(() => ri(s?.(), !1));
  var l = U1(), i = f(l);
  As(i, {
    get name() {
      return t();
    }
  }), L(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), ee("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, _c = (n, t = Kt, a = Kt, r = Kt, s = Kt) => {
  var o = G1();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = K1();
    let u;
    var d = f(c);
    L(() => {
      u = Xe(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), N(d, e(i).label);
    }), ee("click", c, () => s()(e(i).value)), y(l, c);
  }), L(() => ve(o, "aria-label", t())), y(n, o);
};
var q1 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), Y1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), U1 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), W1 = /* @__PURE__ */ M("<!> <!> <!>", 1), K1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), G1 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), X1 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), V1 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), J1 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Z1 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), Q1 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), $1 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), em = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), tm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), nm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), am = /* @__PURE__ */ M('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), rm = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), sm = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), om = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), lm = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), im = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), cm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), um = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), dm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), fm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), hm = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), vm = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), gm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), pm = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function mm(n, t) {
  Lt(t, !0);
  const a = (ie, ke = Kt, Be = Kt, Ge = Kt, et) => {
    let tt = /* @__PURE__ */ vo(() => ri(et?.(), 0));
    var st = Y1();
    let kt;
    var ft = f(st);
    As(ft, {
      get name() {
        return Be();
      }
    });
    var it = v(ft, 2);
    {
      var mt = (wt) => {
        var Et = q1(), Yt = f(Et);
        L(() => N(Yt, e(tt))), y(wt, Et);
      };
      G(it, (wt) => {
        e(tt) && wt(mt);
      });
    }
    L(() => {
      kt = Xe(st, 1, "tool svelte-cmxzsd", null, kt, { on: e(V) === ke() }), ve(st, "aria-label", Ge()), ve(st, "aria-expanded", e(V) === ke());
    }), ee("click", st, (wt) => Ye(ke(), wt)), y(ie, st);
  }, r = (ie) => {
    var ke = W1(), Be = Qe(ke);
    a(Be, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = v(Be, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var et = v(Ge, 2);
    vs(et, () => e(Ee) === "dark" ? "sun" : "moon", () => e(Ee) === "dark" ? "White background" : "Black background", () => () => _(Ee, Ei(e(Ee) === "dark" ? "light" : "dark"), !0)), y(ie, ke);
  };
  let s = oe(t, "facets", 3, null), o = oe(t, "filters", 19, () => ({})), l = oe(t, "sort", 3, "newest"), i = oe(t, "dates", 3, null), c = oe(t, "stacking", 19, () => ({ on: !1, level: null })), u = oe(t, "total", 3, null), d = oe(t, "tiles", 3, null), m = oe(t, "stacked", 3, null), h = oe(t, "loading", 3, !1), p = oe(t, "day", 3, null), x = oe(t, "selecting", 3, !1), b = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = oe(t, "onfilter", 3, () => {
  }), k = oe(t, "onsort", 3, () => {
  }), S = oe(t, "mixes", 3, null), R = oe(t, "mix", 19, () => ({})), z = oe(t, "onmix", 3, () => {
  }), I = oe(t, "ondates", 3, () => {
  }), T = oe(t, "onstack", 3, () => {
  }), P = oe(t, "onzoom", 3, () => {
  }), j = oe(t, "onclear", 3, () => {
  }), D = oe(t, "onday", 3, () => {
  }), O = oe(t, "onleaveday", 3, () => {
  }), C = oe(t, "onselecting", 3, () => {
  }), B = oe(t, "oncopy", 3, () => {
  }), W = oe(t, "onstackthese", 3, null), H = oe(t, "ontakeout", 3, null), te = oe(t, "seeingOut", 3, !1), K = oe(t, "fixing", 3, !1), Q = oe(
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
  ), me = oe(t, "onkeep", 3, () => {
  }), q = oe(t, "onlookkeep", 3, () => {
  }), V = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), Z = /* @__PURE__ */ $(0), X = null, xe = /* @__PURE__ */ $(null), Ee = /* @__PURE__ */ $(Bt(Mi())), de = /* @__PURE__ */ $(
    !1
    // the corner's icon has opened into its words
  );
  const le = /* @__PURE__ */ U(() => d() ?? u()), we = /* @__PURE__ */ U(() => c().on ? m() ?? 0 : 0), Ke = /* @__PURE__ */ U(() => bd(s(), o())), ge = /* @__PURE__ */ U(() => wd(e(Ke), o())), Re = /* @__PURE__ */ U(() => x() && !p()), ce = (ie, ke) => `${bt(ie)} ${ie === 1 ? ke : ke + "s"}`, Se = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Je = /* @__PURE__ */ U(() => s()?.sorts ?? []), at = /* @__PURE__ */ U(() => e(Je).flatMap((ie, ke) => ke % 2 ? [] : [
    {
      name: Se[ie.value] ?? ie.label,
      ways: e(Je).slice(ke, ke + 2)
    }
  ])), Te = /* @__PURE__ */ U(() => e(at).find(({ ways: ie }) => ie.some((ke) => ke.value === l()))), Ae = /* @__PURE__ */ U(() => e(Je).find((ie) => ie.value === l())?.label ?? "");
  function Ve(ie) {
    g()(ie.dimension, o()[ie.dimension].filter((ke) => ke !== ie.value));
  }
  function Ye(ie, ke) {
    X = ke.currentTarget;
    const { left: Be, width: Ge } = X.getBoundingClientRect();
    _(Z, Be + Ge / 2), _(V, e(V) === ie ? "" : ie, !0);
  }
  Pt(() => e(V) ? uo(() => _(V, "")) : void 0), Pt(() => e(Re) && !e(V) ? uo(() => C()(!1)) : void 0);
  function ut(ie) {
    ie.key !== "Escape" || !e(V) || (_(V, ""), X?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(de) && Q()(), _(de, !e(de));
  }
  Pt(() => {
    if (!e(de)) return;
    const ie = setTimeout(() => _(de, !1), 5e3);
    return () => clearTimeout(ie);
  });
  function Mt(ie) {
    ie.target.closest(".out") || _(de, !1), !(!e(V) || ie.target.closest(".popover, .pill, .corner")) && (ie.preventDefault(), ie.stopPropagation(), _(V, ""));
  }
  Pt(() => {
    p()?.day, e(Re), _(V, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(V) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  hn(() => {
    const ie = document.documentElement.style, ke = new ResizeObserver(() => ie.setProperty("--header-h", `calc(${e(xe).offsetHeight}px - var(--header-top))`));
    ke.observe(e(xe));
    for (const [Be, Ge] of Object.entries(Ne)) ie.setProperty(Be, Ge);
    return () => {
      ke.disconnect();
      for (const Be in Ne) ie.removeProperty(Be);
    };
  });
  var Ze = pm();
  zt("keydown", ln, ut), zt("click", ln, Mt, !0);
  var fe = Qe(Ze), be = f(fe);
  let Pe;
  var Ue = f(be), lt = v(be, 2), ct = f(lt), yt = v(lt, 2);
  {
    var re = (ie) => {
      var ke = X1();
      let Be;
      var Ge = f(ke);
      As(Ge, { name: "keep" }), L(() => {
        Be = Xe(ke, 1, "corner svelte-cmxzsd", null, Be, { away: e(de) }), ve(ke, "aria-expanded", e(V) === "keep");
      }), ee("click", ke, (et) => Ye("keep", et)), y(ie, ke);
    };
    G(yt, (ie) => {
      ue() && !p() && ie(re);
    });
  }
  var se = v(yt, 2);
  {
    var Oe = (ie) => {
      var ke = V1();
      let Be;
      var Ge = f(ke);
      As(Ge, { name: "out" }), L(() => {
        Be = Xe(ke, 1, "out svelte-cmxzsd", null, Be, { open: e(de) }), ve(ke, "aria-expanded", e(de));
      }), ee("click", ke, ot), y(ie, ke);
    };
    G(se, (ie) => {
      Q() && !p() && ie(Oe);
    });
  }
  var De = v(se, 2);
  {
    var ht = (ie) => {
      var ke = Z1();
      St(ke, 21, () => e(ge), (Be) => Be.dimension + " " + Be.value, (Be, Ge) => {
        var et = J1(), tt = f(et), st = f(tt);
        L(() => {
          ve(et, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), N(st, e(Ge).label);
        }), ee("click", et, () => Ve(e(Ge))), y(Be, et);
      }), y(ie, ke);
    };
    G(De, (ie) => {
      e(ge).length && !p() && ie(ht);
    });
  }
  Dn(fe, (ie) => _(xe, ie), () => e(xe));
  var pt = v(fe, 2);
  let je;
  var Ie = f(pt);
  {
    var dt = (ie) => {
      var ke = rm(), Be = Qe(ke);
      vs(Be, () => "close", () => "Stop selecting", () => () => C()(!1));
      var Ge = v(Be, 2), et = f(Ge);
      {
        var tt = (it) => {
          var mt = $1(), wt = Qe(mt), Et = f(wt), Yt = v(wt, 2);
          {
            var It = (Qt) => {
              var $t = Q1(), At = f($t);
              L((nn) => N(At, nn), [() => ce(b().stacks, "stack")]), y(Qt, $t);
            };
            G(Yt, (Qt) => {
              b().stacks && Qt(It);
            });
          }
          L((Qt) => N(Et, Qt), [() => ce(b().photos, "photo")]), y(it, mt);
        }, st = (it) => {
          var mt = em();
          y(it, mt);
        };
        G(et, (it) => {
          b().photos ? it(tt) : it(st, -1);
        });
      }
      var kt = v(Ge, 2);
      {
        var ft = (it) => {
          var mt = am(), wt = Qe(mt), Et = v(wt, 2);
          {
            var Yt = ($t) => {
              var At = tm();
              L(() => At.disabled = K()), ee("click", At, () => W()()), y($t, At);
            };
            G(Et, ($t) => {
              W() && $t(Yt);
            });
          }
          var It = v(Et, 2);
          {
            var Qt = ($t) => {
              var At = nm(), nn = f(At);
              L(() => {
                At.disabled = K(), N(nn, te() ? "Put back" : "Take out");
              }), ee("click", At, () => H()()), y($t, At);
            };
            G(It, ($t) => {
              H() && $t(Qt);
            });
          }
          ee("click", wt, () => B()()), y(it, mt);
        };
        G(kt, (it) => {
          b().photos && it(ft);
        });
      }
      y(ie, ke);
    }, vt = (ie) => {
      var ke = sm(), Be = Qe(ke);
      vs(Be, () => "close", () => "Back to all photos", () => () => O()());
      var Ge = v(Be, 2);
      vs(Ge, () => "back", () => "Previous day", () => () => D()(p().previous), () => !p().previous);
      var et = v(Ge, 2);
      vs(et, () => "next", () => "Next day", () => () => D()(p().next), () => !p().next);
      var tt = v(et, 2);
      r(tt), y(ie, ke);
    }, xt = (ie) => {
      var ke = om(), Be = Qe(ke);
      a(Be, () => "filters", () => "filter", () => "Filters", () => e(ge).length);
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
      vs(kt, () => "select", () => "Select", () => () => C()(!0)), y(ie, ke);
    };
    G(Ie, (ie) => {
      e(Re) ? ie(dt) : p() ? ie(vt, 1) : ie(xt, -1);
    });
  }
  wn(pt, (ie) => yn?.(ie));
  var gt = v(pt, 2);
  {
    var J = (ie) => {
      hs(ie, {
        label: "Filters",
        get from() {
          return e(Z);
        },
        children: (ke, Be) => {
          var Ge = im(), et = Qe(Ge), tt = v(f(et), 2);
          {
            var st = (it) => {
              var mt = lm(), wt = Qe(mt), Et = f(wt), Yt = v(wt, 2);
              L((It) => N(Et, It), [
                () => e(le) === null ? "" : ce(e(le), "photo")
              ]), ee("click", Yt, () => j()()), y(it, mt);
            };
            G(tt, (it) => {
              e(ge).length && it(st);
            });
          }
          var kt = v(et, 2), ft = f(kt);
          yd(ft, {
            get dimensions() {
              return e(Ke);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ye = (ie) => {
      hs(ie, {
        label: "Sort",
        get from() {
          return e(Z);
        },
        children: (ke, Be) => {
          var Ge = fm(), et = v(Qe(Ge), 2), tt = f(et);
          St(tt, 21, () => e(at), (mt) => mt.name, (mt, wt) => {
            var Et = cm();
            let Yt;
            var It = f(Et), Qt = f(It);
            L(() => {
              Yt = Xe(Et, 1, "item svelte-cmxzsd", null, Yt, { on: e(wt) === e(Te) }), ve(Et, "aria-checked", e(wt) === e(Te)), N(Qt, e(wt).name);
            }), ee("click", Et, () => e(wt) !== e(Te) && k()(e(wt).ways[0].value)), y(mt, Et);
          });
          var st = v(tt, 2);
          {
            var kt = (mt) => {
              var wt = um(), Et = f(wt);
              _c(Et, () => "Order", () => e(Te).ways, l, k), y(mt, wt);
            };
            G(st, (mt) => {
              e(Te) && mt(kt);
            });
          }
          var ft = v(st, 2);
          {
            var it = (mt) => {
              var wt = dm(), Et = v(f(wt), 2);
              _c(Et, () => "Dates", () => bi, i, I), Oa(3, wt, () => z1, () => ({ duration: 200 })), y(mt, wt);
            };
            G(ft, (mt) => {
              i() !== null && mt(it);
            });
          }
          y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (ie) => {
      hs(ie, {
        label: "Style",
        get from() {
          return e(Z);
        },
        children: (ke, Be) => {
          var Ge = hm(), et = f(Ge);
          Sd(et, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return z();
            }
          }), y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, _e = (ie) => {
      hs(ie, {
        label: "Stacks",
        get from() {
          return e(Z);
        },
        children: (ke, Be) => {
          var Ge = vm(), et = f(Ge);
          {
            let tt = /* @__PURE__ */ U(() => s()?.stacking), st = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            Md(et, {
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
                return T();
              }
            });
          }
          y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Le = (ie) => {
      hs(ie, {
        label: "Keep on this phone",
        get from() {
          return e(Z);
        },
        children: (ke, Be) => {
          var Ge = gm(), et = v(Qe(Ge), 2);
          F1(et, {
            get keeping() {
              return ue();
            },
            get onkeep() {
              return me();
            },
            get onlook() {
              return q();
            }
          }), y(ke, Ge);
        },
        $$slots: { default: !0 }
      });
    }, $e = (ie) => {
      hs(ie, {
        label: "Zoom",
        get from() {
          return e(Z);
        },
        slim: !0,
        children: (ke, Be) => {
          H1(ke, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    G(gt, (ie) => {
      e(V) === "filters" ? ie(J) : e(V) === "sort" ? ie(ye, 1) : e(V) === "mix" && S() ? ie(Fe, 2) : e(V) === "stacks" ? ie(_e, 3) : e(V) === "keep" && ue() ? ie(Le, 4) : e(V) === "zoom" && ie($e, 5);
    });
  }
  L(
    (ie, ke) => {
      ve(be, "aria-busy", h()), Pe = Xe(be, 1, "svelte-cmxzsd", null, Pe, { loading: h() }), N(Ue, ie), N(ct, ke), je = Xe(pt, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Re) });
    },
    [
      () => p() ? ir(p().day, "short") : e(le) === null ? "Photos" : ce(e(le), "photo"),
      () => [
        p() ? e(le) !== null && ce(e(le), "photo") : e(Ae),
        e(we) > 0 && ce(e(we), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, Ze), Nt();
}
jt(["click"]);
function _m(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Ci = "index.json", bm = /^pictures-(\d+|full)$/, Li = () => navigator.storage.getDirectory();
async function bc() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Li()).keys()
  ) {
    const a = bm.exec(t)?.[1];
    a && n.push(ad(a));
  }
  return n;
}
async function wm(n, { create: t = !1 } = {}) {
  const a = await (await Li()).getDirectoryHandle(`pictures-${Ho(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Ci)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const wc = async (n) => (await Li()).removeEntry(`pictures-${Ho(n)}`, { recursive: !0 });
class Cd extends Error {
}
async function Ld(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Cd("could not be written", { cause: r });
  }
}
const ym = Ld, yc = (n, t) => Ld(n, Ci, JSON.stringify(t));
async function xm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Ci && t.add(a);
  return t;
}
async function km(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Nd = "photos.keep", xl = "photos.keep.views", Sm = 4, xc = 3e4, Mm = 5 * 6e4, Em = 3e3, Tm = 3e7, gs = () => bn ? ad(bn.level()) : Math.max(0, Number(localStorage.getItem(Nd)) || 0), Am = () => "serviceWorker" in navigator && "caches" in window && (bn !== null || "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}));
class ps extends Error {
}
function Rm({ onState: n, onSaid: t, views: a }) {
  const r = { level: gs(), offers: null, state: "", done: 0, total: 0, closed: bn !== null };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (C) => {
    Object.assign(r, C), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), m = () => navigator.serviceWorker.controller, h = () => m()?.postMessage({ kept: !0 });
  function p() {
    return new Promise((C) => {
      const { port1: B, port2: W } = new MessageChannel();
      B.onmessage = ({ data: H }) => C(H), m().postMessage({ ask: "check" }, [W]);
    });
  }
  async function x() {
    if (!m()) return;
    l = Date.now();
    const C = await p();
    if (t(C), !C.signedOut) {
      if (!C.offline) return g(C.mark);
      l = 0, !bn && gs() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function b(C) {
    const B = await fetch("/api/pictures", { signal: C });
    if (!B.ok) throw new Error(`/api/pictures ${B.status}`);
    const W = Hh(await B.json());
    return u({ offers: qh(W) }), W;
  }
  function g(C = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: B } = s;
    c = !1;
    const W = () => navigator.locks.request("keep", { signal: B }, () => (bn ? k : S)(B, C));
    return o = o.then(W).catch((H) => {
      if (B.aborted) return;
      if (bn) return void (H instanceof ps ? c = !0 : i = setTimeout(() => g(C), xc));
      const te = H instanceof Cd;
      u({ state: te ? "full" : H instanceof ps ? "wifi" : "offline" }), !te && !(H instanceof ps) && (i = setTimeout(() => g(C), xc));
    }), o;
  }
  async function k(C, B) {
    if (!C.aborted) {
      bn.sync();
      for (const W of await bc()) await wc(W);
      gs() && await j(C, B);
    }
  }
  async function S(C, B) {
    if (C.aborted) return;
    const W = gs();
    u({ level: W });
    for (const Z of await bc()) Z > W && await wc(Z);
    if (h(), !W) return u({ state: "", done: 0, total: 0 });
    const H = await b(C), te = [];
    let K = 0, Q = 0;
    for (const { edge: Z, bytes: X, photos: xe } of H) {
      if (Z > W || !xe.length) continue;
      const { folder: Ee, packs: de } = await wm(Z, { create: !0 }), le = await xm(Ee), { good: we, missing: Ke } = Bh(xe, de.filter(({ name: ce }) => le.has(ce)));
      for (const { name: ce } of we) le.delete(ce);
      await km(Ee, le), we.length < de.length && await yc(Ee, we);
      const ge = { folder: Ee, packs: we }, Re = X / xe.length;
      Q += X, K += Re * (xe.length - Ke.length);
      for (const ce of jh(Ke, Fh(Z))) te.push({ size: ge, edge: Z, list: ce, each: Re });
    }
    if (h(), C.aborted) return;
    const ue = Q - K, me = new Set(te.map(({ size: Z }) => Z));
    let q = performance.now();
    if (u({ done: K, total: Q, state: te.length ? "working" : "kept" }), d()) {
      if (te.length) throw new ps();
      c = P(B);
      return;
    }
    const V = ue > Tm ? await D() : null;
    try {
      await j(C, B);
      const Z = new AbortController(), X = AbortSignal.any([C, Z.signal]), xe = async () => {
        for (let le; !X.aborted && (le = te.shift()); ) {
          if (d()) throw new ps();
          if (gs() !== W) return void g();
          await I(le, X), K += le.each * le.list.length, X.aborted || u({ done: K }), !(performance.now() - q < Em) && (q = performance.now(), await R(le.size));
        }
      };
      let Ee = null;
      const de = (le) => {
        Ee ??= le, Z.abort();
      };
      await Promise.all(Array.from({ length: Sm }, () => xe().catch(de)));
      for (const le of me) await R(le).catch(() => {
      });
      if (Ee) throw Ee;
    } finally {
      V?.release().catch(() => {
      });
    }
    C.aborted || u({ state: "kept", done: Q });
  }
  async function R({ folder: C, packs: B }) {
    await yc(C, B), h();
  }
  let z = 0;
  async function I({ edge: C, size: B, list: W }, H) {
    const te = await fetch(`/many/${Ho(C)}/${W.join(",")}`, { signal: H });
    if (!te.ok) throw new Error(`/many ${te.status}`);
    const K = new Uint8Array(await te.arrayBuffer()), Q = _m(K);
    if (Q.length !== W.length) throw new Error("/many was cut short");
    const ue = Q.flatMap((q, V) => q ? [{ s: W[V], bytes: K.subarray(...q) }] : []);
    if (!ue.length || H.aborted) return;
    const me = `${Date.now().toString(36)}-${z++}`;
    await ym(B.folder, me, new Blob(ue.map(({ bytes: q }) => q))), B.packs.push({ name: me, ids: ue.map(({ s: q }) => q), sizes: ue.map(({ bytes: q }) => q.length) });
  }
  const T = (C) => `${C} ${JSON.stringify(a().map((B) => B(null)))}`, P = (C) => !!C && localStorage.getItem(xl) !== T(C);
  async function j(C, B) {
    if (!P(B)) return;
    const W = T(B);
    for (const H of a())
      for (let te = null; ; ) {
        if (d()) throw new ps();
        const K = await fetch(H(te), { signal: C, priority: "low", headers: { [Ih]: "1" } });
        if (!K.ok) throw new Error(`the lists ${K.status}`);
        if (te = (await K.json()).next, !te) break;
      }
    localStorage.setItem(xl, W);
  }
  async function D() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const O = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > Mm) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(C) {
      bn && window.addEventListener("photosapp", (B) => u(
        /** @type {CustomEvent} */
        B.detail
      )), u(bn ? JSON.parse(bn.told()) : {}), navigator.serviceWorker.addEventListener("message", ({ data: B }) => B.news ? x() : t(B)), document.addEventListener("visibilitychange", O), window.addEventListener("online", O), navigator.connection?.addEventListener?.("change", O), C && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, m() || await new Promise((B) => navigator.serviceWorker.addEventListener("controllerchange", B, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(C) {
      return bn ? bn.keep(Ho(C)) : localStorage.setItem(Nd, String(C)), localStorage.removeItem(xl), C && !bn && navigator.storage?.persist?.(), u({ level: C, ...!bn && { state: C ? "working" : "" } }), m() && C ? x() : g();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), bn?.lock(), gs() > 0 && !!m();
    }
  };
}
const Pm = [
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
], kc = "That photo is no longer in the library.", Sc = "The file for that photo is not where it should be.", zm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": kc,
  "/api/reveal 404": kc,
  "/api/reveal 403": Sc,
  "/api/reveal 409": Sc
};
function Om(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Pm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: zm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Cm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Lm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = Cm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var m = Nm(n), h = n.clientWidth / a.width / m, p = n.clientHeight / a.height / m, x = t.left + t.width * u, b = t.top + t.height * d, g = a.left + a.width * u, k = a.top + a.height * d, S = (x - g) * h, R = (b - k) * p, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (T, P) => {
      var j = P * S, D = P * R, O = T + P * z, C = T + P * I;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${O}, ${C});`;
    }
  };
}
function Nm(n) {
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
const Im = 0.92;
async function Dm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Im : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Fm = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, jm = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Bm = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Hm = /* @__PURE__ */ Fn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), qm = /* @__PURE__ */ Fn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), Ym = /* @__PURE__ */ Fn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Um = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), Wm = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Km = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Gm(n, t) {
  Lt(t, !0);
  let a = oe(t, "state", 3, null), r = oe(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = oe(t, "pixels", 3, 0), o = oe(t, "shown", 3, !1), l = oe(t, "corner", 19, () => ({ x: 0, y: 0 })), i = oe(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ U(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ U(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var m = Km();
  let h;
  var p = f(m);
  let x;
  var b = f(p);
  {
    var g = (k) => {
      var S = Wm(), R = Qe(S);
      let z;
      var I = v(f(R));
      {
        var T = (te) => {
          var K = Hm();
          ve(K, "stroke-dasharray", c);
          let Q;
          L(() => Q = qt(K, "", Q, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(te, K);
        };
        G(I, (te) => {
          a() !== "failed" && te(T);
        });
      }
      var P = v(I);
      {
        var j = (te) => {
          var K = qm();
          y(te, K);
        };
        G(P, (te) => {
          e(u) && te(j);
        });
      }
      var D = v(P);
      {
        var O = (te) => {
          var K = Ym();
          y(te, K);
        };
        G(D, (te) => {
          a() === "failed" && te(O);
        });
      }
      var C = v(R, 2), B = f(C), W = v(C, 2);
      {
        var H = (te) => {
          var K = Um(), Q = f(K);
          L((ue) => N(Q, ue), [() => jm(s())]), y(te, K);
        };
        G(W, (te) => {
          a() === "full" && te(H);
        });
      }
      L(() => {
        z = Xe(R, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), N(B, e(d));
      }), y(k, S);
    };
    G(b, (k) => {
      o() && k(g);
    });
  }
  wn(p, (k) => yn?.(k)), L(() => {
    h = qt(m, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Xe(p, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), y(n, m), Nt();
}
function Xm(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Vm(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Jm(n) {
  return { action: "remove", photos: [n.s] };
}
function Zm(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Qm(n) {
  return n?.endsWith("-alone") ?? !1;
}
const $m = 25;
function Mc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = il(o) * a;
    s + kn + l > t && (r.push([]), s = -kn), r.at(-1).push(l), s += kn + l;
  }
  return r;
}
function Ec(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(il)));
  const o = (d) => {
    const m = Mc(n, t, d).length;
    return m * d + kn * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < $m && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = Mc(n, t, r), i = (d) => d.reduce((m, h) => m + h, 0) + kn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - kn * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let h = c;
    return d.map((p) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + m * (r + kn)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return h += p + kn, x;
    });
  });
}
function Tc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function e0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Ur = { scale: 1, x: 0, y: 0 }, t0 = 8, n0 = 2, a0 = 2e-3, r0 = 0.01, s0 = 33, o0 = (n, t, a) => Math.max(t0, n0 * t / (Math.max(n.w, n.h, 1) * a)), l0 = 2.5, i0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? s0 : 1) * (a && Math.abs(n) < 50 ? r0 : a0));
function Ac(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function no(n, t, a, r, s) {
  return n.scale <= 1 ? Ur : {
    scale: n.scale,
    x: Ac(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Ac(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function c0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return no({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const u0 = 8, d0 = 300, f0 = 40, h0 = 60;
function v0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, g] = [...s.values()];
    return g ? { x: (b.x + g.x) / 2, y: (b.y + g.y) / 2, gap: Math.max(1, Math.hypot(b.x - g.x, b.y - g.y)) } : b && { ...b, gap: 0 };
  }
  function m({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    s.set(b, { x: g, y: k }), i = s.size > 1, l = { x: g, y: k }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: g, y: k }), !i) {
      if (Math.hypot(g - l.x, k - l.y) < u0) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const R = d(), [z, I] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, z, I);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + z / T * 0.7, y: c.y * 0.3 + I / T * 0.7, at: S }, t(z, I);
    }
    o = R;
  }
  function p({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < h0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && S - u.at < d0 && Math.hypot(g - u.x, k - u.y) < f0;
    u = R ? null : { x: g, y: k, at: S }, r({ x: g, y: k }, R);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: m, move: h, up: p, cancel: x, moved: () => i };
}
const kl = (n) => {
  var t = g0();
  y(n, t);
};
var g0 = /* @__PURE__ */ Fn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), p0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), m0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), _0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), b0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), w0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), y0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), x0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), k0 = /* @__PURE__ */ M("<div><!> <!></div>"), S0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), M0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), E0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), T0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), A0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), R0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), P0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function z0(n, t) {
  Lt(t, !0);
  const a = (ne, ze = Kt, qe = Kt, Tt = Kt) => {
    var Ot = m0(), Ht = Qe(Ot), an = v(Ht, 2);
    let Bn;
    var Za = v(an, 2);
    {
      var wr = ($n) => {
        var rn = p0();
        L(() => ve(rn, "src", e(Je))), zt("load", rn, (dn) => {
          const Mn = (
            /** @type {HTMLImageElement} */
            dn.currentTarget
          );
          Mn.classList.add("loaded"), _(ge, Math.max(Mn.naturalWidth, Mn.naturalHeight), !0), _(Se, Fm(Mn.naturalWidth, Mn.naturalHeight, sd));
        }), zt("error", rn, Fe), y($n, rn);
      };
      G(Za, ($n) => {
        ze().id === e(ce) && e(Je) && e(at) === e(ce) && $n(wr);
      });
    }
    L(
      ($n, rn, dn) => {
        ve(Ht, "src", $n), ve(Ht, "decoding", mn && !Tt() ? "async" : "sync"), ve(an, "src", rn), ve(an, "decoding", e(q) >= 0 ? "sync" : "async"), Bn = Xe(an, 1, "svelte-5g1i2z", null, Bn, dn);
      },
      [
        () => xs(ze().s),
        () => qo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(te).has(ze().id) })
      ]
    ), zt("load", an, () => _(te, new Set(e(te)).add(ze().id), !0)), y(ne, Ot);
  };
  let r = oe(t, "frames", 19, () => []), s = oe(t, "cover", 3, null), o = oe(t, "origin", 3, null), l = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(t, "caption", 3, async () => null), c = oe(t, "onsameday", 3, null), u = oe(t, "name", 3, null), d = oe(t, "onfix", 3, () => {
  }), m = oe(t, "fixing", 3, !1), h = oe(t, "still", 3, !1), p = oe(t, "back", 3, !1), x = oe(t, "forward", 3, !1), b = oe(t, "onstep", 3, () => {
  }), g = oe(t, "onreveal", 3, null), k = oe(t, "ontakeout", 3, null), S = oe(t, "seeingOut", 3, !1), R = oe(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ $(Bt(document.documentElement.clientWidth)), I = /* @__PURE__ */ $(Bt(document.documentElement.clientHeight));
  const T = 84, P = 44, j = /* @__PURE__ */ U(() => e(z) < 640), D = /* @__PURE__ */ U(() => e(j) ? 64 : 28), O = /* @__PURE__ */ U(() => e(j) ? 12 : 72), C = /* @__PURE__ */ U(() => r().length > 1), B = /* @__PURE__ */ U(() => e(C) ? `${r().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ U(() => r().findIndex((ne) => ne.id === s()));
  let H = /* @__PURE__ */ $(null), te = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Set()));
  const K = /* @__PURE__ */ U(() => Math.max(0, e(z) - e(O) * 2)), Q = /* @__PURE__ */ U(() => Math.max(0, e(I) - e(D) - T)), ue = /* @__PURE__ */ U(() => Ec(r(), e(K), e(Q)));
  let me = /* @__PURE__ */ $(null);
  const q = /* @__PURE__ */ U(() => e0(r(), e(me))), V = /* @__PURE__ */ U(() => e(ue).map((ne, ze) => ze === e(q) ? Ec([r()[ze]], e(K), e(Q))[0] : ne)), Z = /* @__PURE__ */ U(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ U(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(W))]), xe = 200, Ee = 500, de = /* @__PURE__ */ U(() => e(C) ? e(q) : 0);
  let le = /* @__PURE__ */ $(Ur), we = /* @__PURE__ */ $(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ke = /* @__PURE__ */ $(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ge = /* @__PURE__ */ $(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Re = /* @__PURE__ */ $(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ $(null), Se = /* @__PURE__ */ $(
    { state: null }
    // what has become of that one, for `Detail`
  ), Je = /* @__PURE__ */ $(null), at = /* @__PURE__ */ $(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Te = /* @__PURE__ */ U(() => ({ w: e(z), h: e(I) })), Ae = (ne) => ({
    ...e(V)[ne],
    x: e(V)[ne].x + e(O),
    y: e(V)[ne].y + e(D)
  });
  function Ve(ne) {
    e(de) < 0 || e(Gt) || (ne.preventDefault(), !e(Re) && (it(), nn(), Ye(i0(ne), { x: ne.clientX, y: ne.clientY })));
  }
  function Ye(ne, ze) {
    const qe = Ae(e(de)), Tt = o0(qe, e(Ie) === e(ce) ? e(ge) : 0, devicePixelRatio);
    _(le, c0(e(le), ne, ze, qe, e(Te), Tt)), e(Ie) === e(ce) && e(Se).state === "failed" && performance.now() - ye > gt && ui(J);
  }
  const ut = 300, ot = 300;
  let Mt = 1, Ne = null, Ze = !1, fe = 0, be = 0, Pe = 0, Ue = !1, lt = !1, ct = /* @__PURE__ */ $(
    !1
    // a double tap's change of size is seen to happen
  );
  const yt = v0({
    onpinch(ne, ze, qe, Tt) {
      if (e(Gt) || e(we) > 1.01) return;
      if (e(de) >= 0) {
        const an = Ae(e(de)), Bn = Ne && {
          x: an.x + an.w / 2 + e(le).x + Ne.x * an.w * e(le).scale,
          y: an.y + an.h / 2 + e(le).y + Ne.y * an.h * e(le).scale
        };
        Ye(ne, Bn ?? ze), _(le, no(e(le), qe, Tt, an, e(Te)));
        return;
      }
      if (Mt *= ne, Mt < 1.06) return;
      const Ot = dt(ze), Ht = Ae(Ot);
      Ne = {
        x: (ze.x - Ht.x) / Ht.w - 0.5,
        y: (ze.y - Ht.y) / Ht.h - 0.5
      }, Et(Ot, !1);
    },
    onpan(ne, ze) {
      e(de) >= 0 && e(we) <= 1.01 && _(le, no(e(le), ne, ze, Ae(e(de)), e(Te)));
    },
    onthrow(ne, ze) {
      if (e(de) < 0 || e(le).scale <= 1 || et()) return;
      let qe = performance.now();
      const Tt = (Ot) => {
        const Ht = Math.min(Math.max(Ot - qe, 0), 32);
        if (qe = Ot, Pe = 0, e(de) < 0 || e(Gt)) return;
        const an = e(le);
        if (_(le, no(e(le), ne * Ht, ze * Ht, Ae(e(de)), e(Te))), Ht && e(
          le
          // at its edge
        ).x === an.x && e(le).y === an.y) return;
        const Bn = Math.exp(-Ht / ot);
        [ne, ze] = [ne * Bn, ze * Bn], Math.hypot(ne, ze) > 0.03 && (Pe = requestAnimationFrame(Tt));
      };
      Pe = requestAnimationFrame(Tt);
    },
    ontap(ne, ze) {
      if (Ze) return Vn();
      !ze || e(de) < 0 || e(Gt) || e(we) > 1.01 || (fe = performance.now() + ut, it(), _(ct, !et()), e(le).scale > 1 ? _(le, Ur) : Ye(l0, ne));
    }
  });
  function re() {
    cancelAnimationFrame(Pe), Pe = 0, clearTimeout(be);
  }
  function se(ne) {
    ne.target.closest(".lane, .actions, .tools") || (Ue = Pe !== 0, re(), _(ct, !1), Mt = 1, Ne = null, Ze = !ne.target.closest(".frame"), yt.down(ne));
  }
  function Oe(ne) {
    if (ne.pointerType !== "touch") return je();
    yt.up(ne), (yt.moved() || Ue) && (fe = performance.now() + ut);
  }
  function De(ne, ze) {
    performance.now() < fe || (ne !== e(q) ? Et(ne, ze.detail === 0) : lt && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(q) >= 0 && !e(Gt) && Yt(), ut)) : Yt());
  }
  function ht(ne) {
    e(le).scale <= 1 || _(Re, { x: ne.clientX, y: ne.clientY, gone: !1 }, !0);
  }
  function pt(ne) {
    if (!e(Re)) return;
    const [ze, qe] = [ne.clientX - e(Re).x, ne.clientY - e(Re).y];
    !e(Re).gone && Math.hypot(ze, qe) < 4 || (_(le, no(e(le), ze, qe, Ae(e(de)), e(Te))), _(Re, { x: ne.clientX, y: ne.clientY, gone: !0 }, !0));
  }
  function je() {
    if (e(Re)?.gone) {
      const ne = (ze) => ze.stopPropagation();
      window.addEventListener("click", ne, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ne, { capture: !0 }));
    }
    _(Re, null);
  }
  const Ie = /* @__PURE__ */ U(() => r()[e(de)]?.id);
  Pt(() => {
    e(Ie), _(le, Ur), _(Re, null), _(ct, !1), re(), fn(() => e(Se).state) === "loading" && _(ce, null);
  });
  function dt({ x: ne, y: ze }) {
    const qe = (Tt) => {
      const Ot = Ae(Tt);
      return Math.hypot(Ot.x + Ot.w / 2 - ne, Ot.y + Ot.h / 2 - ze);
    };
    return r().reduce((Tt, Ot, Ht) => qe(Ht) < qe(Tt) ? Ht : Tt, 0);
  }
  const vt = () => !mn || Bm(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), xt = /* @__PURE__ */ U(() => {
    const ne = e(le).scale * e(we);
    if (e(Gt) || ne <= 1.01 && (e(de) < 0 || !vt())) return null;
    const { x: ze, y: qe } = e(Ke), Tt = window.visualViewport, Ot = e(de) < 0 ? dt({ x: ze + Tt.width / 2, y: qe + Tt.height / 2 }) : e(de);
    return e(V)[Ot] && Uh(Math.max(e(V)[Ot].w, e(V)[Ot].h) * devicePixelRatio * ne) ? r()[Ot].id : null;
  });
  Pt(() => {
    const ne = e(xt) ?? (e(de) >= 0 && !e(Gt) && vt() ? e(Ie) : null);
    if (!ne) return;
    const ze = setTimeout(() => _(ce, ne, !0), e(xt) ? xe : Ee);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(xt) && _(at, e(xt), !0);
  });
  const gt = 1e3;
  let J = /* @__PURE__ */ $(0), ye = 0;
  function Fe() {
    ye = performance.now(), _(Se, { state: "failed" });
  }
  Pt(() => {
    e(J);
    const ne = e(ce), ze = fn(() => r().find((Ot) => Ot.id === ne)?.s);
    if (_(ge, 0), _(Se, { state: null }), !ze) return;
    const qe = new AbortController();
    let Tt = null;
    return _(Se, { state: "loading", share: null }), Dm(Wh(ze), (Ot) => !qe.signal.aborted && _(Se, { state: "loading", share: Ot }), qe.signal).then((Ot) => {
      qe.signal.aborted || (Ot ? _(Je, Tt = URL.createObjectURL(Ot), !0) : _(Se, { state: "most" }));
    }).catch(() => qe.signal.aborted || Fe()), () => {
      qe.abort(), _(Je, null), Tt && URL.revokeObjectURL(Tt);
    };
  }), hn(() => {
    const ne = window.visualViewport, ze = () => {
      e(we) !== ne.scale && nn(), _(we, ne.scale, !0), _(Ke, { x: ne.offsetLeft, y: ne.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ne.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ne.removeEventListener(qe, ze);
    };
  });
  function _e(ne, ze, qe) {
    const Tt = ne.id === s() || qe === e(q) ? o() : l().get(ne.id);
    return Tt ? Tc(
      {
        x: Tt.left - e(O),
        y: Tt.top - e($e) - e(D),
        w: Tt.width,
        h: Tt.height
      },
      ze
    ) : null;
  }
  let Le = window.scrollY, $e = /* @__PURE__ */ $(0);
  Pt(() => {
    o(), Le = window.scrollY;
  });
  let ie = /* @__PURE__ */ $(null);
  const ke = /* @__PURE__ */ U(() => e(X)?.id);
  Pt(() => {
    const ne = e(ke);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Tt = await i()(ne);
        ze && _(ie, Tt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Be = 220, Ge = 110, et = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tt = /* @__PURE__ */ $(null), st = null, kt = 0;
  const ft = (ne) => e(H)?.querySelectorAll(".frame")[ne];
  function it() {
    st?.cancel(), st = null, _(tt, null);
  }
  async function mt(ne, ze) {
    const qe = e(H).querySelector(".frames").getBoundingClientRect(), Tt = ft(ne).getBoundingClientRect();
    if (it(), _(me, ze, !0), et() || (_(tt, r()[ne].id, !0), await Pr(), !e(
      H
      // closed meanwhile
    ))) return;
    const Ot = {
      x: Tt.left - qe.left,
      y: Tt.top - qe.top,
      w: Tt.width,
      h: Tt.height
    }, Ht = ft(ne)?.animate({ transform: [Tc(Ot, e(V)[ne]) ?? "none", "none"] }, {
      duration: Be,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ht) return it();
    st = Ht, Ht.onfinish = () => st === Ht && it();
  }
  let wt = !1;
  function Et(ne, ze) {
    e(Gt) || (wt = ze, mt(ne, { id: r()[ne].id, at: ne }), e(H).focus({ preventScroll: !0 }));
  }
  async function Yt() {
    const ne = e(q);
    _(le, Ur), await mt(ne, null), wt && e(H) && ft(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function It(ne) {
    const ze = e(q) + ne;
    ze < 0 || ze >= r().length || (it(), _(me, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(q), r().length < 2 && _(me, null), Pr().then(() => {
      document.activeElement === document.body && e(H)?.focus({ preventScroll: !0 });
    });
  });
  const Qt = 1600;
  let $t = /* @__PURE__ */ $(!1), At = 0;
  function nn() {
    _($t, !1), clearTimeout(At), At = setTimeout(() => _($t, !0), Qt);
  }
  const Xn = 220;
  let Gt = /* @__PURE__ */ $(!1), Sn = 0;
  const qn = 2400, Ca = /* @__PURE__ */ U(() => e(Se).state !== null && e(Se).state !== "loading");
  let ia = /* @__PURE__ */ $(!1);
  Pt(() => {
    if (!e(Ca)) return;
    _(ia, !0);
    const ne = setTimeout(() => _(ia, !1), qn);
    return () => {
      clearTimeout(ne), _(ia, !1);
    };
  });
  const La = /* @__PURE__ */ U(() => e(Se).state !== null && e(le).scale * e(we) > 1.01 && !e(Gt) && (e(de) < 0 || e(Ie) === e(ce)) && (!e(Ca) || e(ia) || !e($t)));
  function Vn() {
    e(Gt) || (it(), _(le, Ur), _($e, window.scrollY - Le), _(Gt, !0), Sn = setTimeout(R(), Xn));
  }
  function ya(ne, ze = !1) {
    if (e(Gt)) return;
    if (e(q) < 0) {
      b()(ne, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - kt < Ge || (kt = qe, It(ne));
  }
  function ss(ne) {
    const ze = [...e(H).querySelectorAll("button:not(:disabled)")].filter((Ot) => Ot.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Tt = qe >= 0 || document.activeElement === e(H);
    (ne.shiftKey ? qe > 0 : Tt && qe < ze.length - 1) || (ne.preventDefault(), ze.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function Hs(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        ss(ne);
        return;
      }
      if (ne.key === "Escape") {
        e(le).scale > 1 ? _(le, Ur) : e(q) >= 0 && !e(Gt) ? Yt() : Vn();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === e(H)) {
        if (ne.preventDefault(), ne.repeat || !e(C)) return;
        e(q) >= 0 ? Yt() : Et(Math.max(0, e(W)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), ya(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function Cr(ne) {
    if (!(ne.button !== 0 || !e(H).contains(ne.target))) {
      if (lt = ne.pointerType === "touch", lt) return se(ne);
      ne.target.closest(".frame.near") && ht(ne), ne.target.closest(".frame, .lane, .actions") || Vn();
    }
  }
  hn(() => uo(Vn)), Pt(() => e(q) >= 0 ? uo(() => !e(Gt) && Yt()) : void 0), hn(() => (e(H)?.focus(), nn(), () => {
    st?.cancel(), re(), clearTimeout(At), clearTimeout(Sn);
  }));
  var Yn = P0();
  zt("keydown", ln, Hs), zt("pointerdown", ln, Cr), zt("pointermove", ln, (ne) => (nn(), ne.pointerType === "touch" ? yt.move(ne) : pt(ne))), zt("pointerup", ln, Oe), zt("pointercancel", ln, (ne) => (yt.cancel(ne), je()));
  let vr, gr;
  var jn = f(Yn);
  let pr, Lr;
  St(jn, 31, r, (ne) => ne.id, (ne, ze, qe) => {
    var Tt = k0();
    let Ot, Ht;
    var an = f(Tt);
    {
      var Bn = (rn) => {
        var dn = _0(), Mn = f(dn);
        a(Mn, () => e(ze), () => e(V)[e(qe)], () => e(qe) === e(W)), L(() => ve(dn, "aria-label", e(qe) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(W) ? ", the cover" : ""}`)), ee("click", dn, (Qa) => De(e(qe), Qa)), y(rn, dn);
      }, Za = (rn) => {
        var dn = b0(), Mn = f(dn);
        a(Mn, () => e(ze), () => e(V)[e(qe)], () => !0), y(rn, dn);
      };
      G(an, (rn) => {
        e(C) ? rn(Bn) : rn(Za, -1);
      });
    }
    var wr = v(an, 2);
    {
      var $n = (rn) => {
        var dn = x0();
        let Mn;
        var Qa = f(dn);
        {
          var is = (ua) => {
            var w = w0(), E = f(w);
            kl(E), y(ua, w);
          }, cs = (ua) => {
            var w = y0(), E = f(w);
            kl(E), ee("click", w, () => d()("cover", e(ze))), y(ua, w);
          };
          G(Qa, (ua) => {
            e(qe) === e(W) ? ua(is) : ua(cs, -1);
          });
        }
        var us = v(Qa, 2);
        L(() => Mn = Xe(dn, 1, "tools svelte-5g1i2z", null, Mn, {
          small: e(V)[e(qe)].w < 264,
          tiny: e(V)[e(qe)].w < 130
        })), ee("click", us, () => d()("remove", e(ze))), y(rn, dn);
      };
      G(wr, (rn) => {
        e(C) && u() && rn($n);
      });
    }
    L(
      (rn, dn) => {
        Ot = Xe(Tt, 1, "frame svelte-5g1i2z", null, Ot, rn), Ht = qt(Tt, "", Ht, dn);
      },
      [
        () => ({
          cover: e(qe) === e(W),
          large: e(qe) === e(q),
          top: e(ze).id === e(tt),
          near: e(qe) === e(de) && e(le).scale > 1,
          eased: e(qe) === e(de) && e(ct),
          held: e(qe) === e(de) && e(Re) !== null,
          flies: e(qe) === e(W) || l().has(e(ze).id) || e(Gt) && e(qe) === e(q)
        }),
        () => ({
          left: `${e(V)[e(qe)].x ?? ""}px`,
          top: `${e(V)[e(qe)].y ?? ""}px`,
          width: `${e(V)[e(qe)].w ?? ""}px`,
          height: `${e(V)[e(qe)].h ?? ""}px`,
          "--flight": _e(e(ze), e(V)[e(qe)], e(qe)),
          scale: e(qe) === e(de) && e(le).scale > 1 ? e(le).scale : null,
          translate: e(qe) === e(de) && e(le).scale > 1 ? `${e(le).x}px ${e(le).y}px` : null
        })
      ]
    ), yh(Tt, () => Lm, () => ({ duration: e(q) >= 0 || et() ? 0 : 220 })), y(ne, Tt);
  });
  var xa = v(jn, 2);
  let He;
  var ka = f(xa);
  {
    var qs = (ne) => {
      var ze = S0(), qe = f(ze);
      L(() => N(qe, e(Z))), y(ne, ze);
    };
    G(ka, (ne) => {
      e(C) && ne(qs);
    });
  }
  var Nr = v(ka, 2), mr = f(Nr), Jn = v(Nr, 2);
  {
    var Ir = (ne) => {
      var ze = M0(), qe = Qe(ze);
      let Tt;
      var Ot = f(qe);
      kl(Ot);
      var Ht = v(Ot, 1, !0), an = v(qe, 2), Bn = f(an);
      L(() => {
        Tt = Xe(qe, 1, "crown svelte-5g1i2z", null, Tt, { on: e(q) === e(W) }), ve(qe, "aria-disabled", e(q) === e(W)), N(Ht, e(q) === e(W) ? "Cover" : "Make cover"), N(Bn, e(j) ? "Take out" : "Take out of stack");
      }), ee("click", qe, () => e(q) !== e(W) && d()("cover", e(X))), ee("click", an, () => d()("remove", e(X))), y(ne, ze);
    }, os = (ne) => {
      var ze = E0(), qe = v(f(ze)), Tt = f(qe);
      L(
        (Ot) => {
          ze.disabled = !e(ie)?.day, N(Tt, Ot);
        },
        [() => e(ie)?.day ? bt(e(ie).count) : ""]
      ), ee("click", ze, () => c()(s())), y(ne, ze);
    };
    G(Jn, (ne) => {
      e(q) >= 0 && u() ? ne(Ir) : c() && ne(os, 1);
    });
  }
  var Ga = v(Jn, 2);
  {
    var ls = (ne) => {
      var ze = T0();
      L(() => ve(ze, "title", e(C) && e(q) < 0 ? "Show the cover in its folder" : null)), ee("click", ze, () => g()(e(X))), y(ne, ze);
    };
    G(Ga, (ne) => {
      g() && !(e(j) && e(q) >= 0) && ne(ls);
    });
  }
  var Dr = v(Ga, 2);
  {
    var Fr = (ne) => {
      var ze = A0(), qe = f(ze);
      L(() => N(qe, S() ? "Put back" : "Take out")), ee("click", ze, () => k()(e(X))), y(ne, ze);
    };
    G(Dr, (ne) => {
      k() && (!e(C) || e(q) >= 0) && ne(Fr);
    });
  }
  var Xa = v(Dr, 2);
  {
    var jr = (ne) => {
      var ze = R0(), qe = f(ze);
      L(() => N(qe, e(C) ? "Reset stack" : "Put back in stack")), ee("click", ze, () => d()("reset")), y(ne, ze);
    }, Ys = /* @__PURE__ */ U(() => e(q) < 0 && u() && (e(C) || Qm(u())));
    G(Xa, (ne) => {
      e(Ys) && ne(jr);
    });
  }
  wn(xa, (ne) => yn?.(ne));
  var Br = v(xa, 2);
  Gm(Br, Ch(() => e(Se), {
    get shown() {
      return e(La);
    },
    get corner() {
      return e(Ke);
    },
    get pinch() {
      return e(we);
    }
  }));
  var _r = v(Br, 2);
  let Sa, Hr;
  var Zn = f(_r);
  wn(Zn, (ne) => yn?.(ne));
  var br = v(_r, 2);
  let Va, Ja;
  var Ut = f(br);
  wn(Ut, (ne) => yn?.(ne));
  var Qn = v(br, 2);
  let Ln;
  var ca = f(Qn);
  wn(ca, (ne) => yn?.(ne)), Dn(Yn, (ne) => _(H, ne), () => e(H)), L(
    (ne) => {
      vr = Xe(Yn, 1, "glass pane svelte-5g1i2z", null, vr, {
        resting: e($t),
        leaving: e(Gt),
        still: h(),
        fixing: m()
      }), ve(Yn, "aria-label", e(B)), gr = qt(Yn, "", gr, {
        "--leave": "220ms",
        "touch-action": e(we) > 1.01 ? "auto" : "none"
      }), pr = Xe(jn, 1, "frames svelte-5g1i2z", null, pr, { one: e(q) >= 0, moving: e(tt) !== null }), Lr = qt(jn, "", Lr, { inset: `${e(D) ?? ""}px ${e(O) ?? ""}px 84px` }), He = Xe(xa, 1, "glass actions svelte-5g1i2z", null, He, { narrow: e(j) }), N(mr, ne), Sa = Xe(_r, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(j) }), Hr = qt(_r, "", Hr, {
        width: "44px",
        left: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(Zn, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(Zn, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), Zn.disabled = e(q) >= 0 ? e(q) === 0 : !p(), Va = Xe(br, 1, "lane svelte-5g1i2z", null, Va, { narrow: e(j) }), Ja = qt(br, "", Ja, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(Ut, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(Ut, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), Ut.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !x(), Ln = qt(Qn, "", Ln, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(ca, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ie)?.day ? ir(e(ie).day, e(j) ? "short" : "long") : ""
    ]
  ), zt("wheel", Yn, Ve), ee("click", Zn, () => ya(-1)), ee("click", Ut, () => ya(1)), ee("click", ca, Vn), zr(Yn, "clientWidth", (ne) => _(z, ne)), zr(Yn, "clientHeight", (ne) => _(I, ne)), y(n, Yn), Nt();
}
jt(["click"]);
var O0 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), C0 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), L0 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), N0 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function I0(n, t) {
  Lt(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Jt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = N0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var p = O0(), x = f(p);
      L(() => N(x, e(s))), y(h, p);
    }, m = (h) => {
      var p = na(), x = Qe(p);
      {
        var b = (k) => {
          var S = C0(), R = f(S);
          L(
            (z) => N(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, S);
        }, g = (k) => {
          var S = L0(), R = f(S), z = f(R), I = v(R, 2), T = f(I);
          L(
            (P) => {
              N(z, P), N(T, e(a).command);
            },
            [() => bt(e(a).worklist)]
          ), y(k, S);
        };
        G(x, (k) => {
          e(a).worklist === 0 ? k(b) : k(g, -1);
        });
      }
      y(h, p);
    };
    G(u, (h) => {
      e(s) ? h(d) : e(a) && h(m, 1);
    });
  }
  L(() => {
    i.disabled = e(r), N(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), ee("click", i, o), y(n, l), Nt();
}
jt(["click"]);
var D0 = /* @__PURE__ */ M("<button> </button>"), F0 = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), j0 = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), B0 = /* @__PURE__ */ Fn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), H0 = /* @__PURE__ */ Fn('<path d="m4 4 8 8M12 4l-8 8"></path>'), q0 = /* @__PURE__ */ Fn('<circle cx="8" cy="8"></circle>'), Y0 = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), U0 = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), W0 = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), K0 = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function G0(n, t) {
  Lt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const c = /* @__PURE__ */ U(() => e(r)?.state === "running"), u = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((X) => X.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const X = await Jt.rebuildStatus();
      _(r, X, !0), _(o, null), X.state === "done" && X.started_at !== e(i) && (_(i, X.started_at, !0), t.oncomplete?.());
    } catch (X) {
      _(o, String(X), !0);
    }
  }
  hn(() => {
    m();
  }), Pt(() => {
    if (!e(c)) return;
    const X = setInterval(m, 700);
    return () => clearInterval(X);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Jt.rebuild(), !0);
    } catch (X) {
      _(o, String(X), !0);
    }
  }
  var p = K0(), x = Qe(p), b = f(x), g = f(b), k = v(b, 2);
  {
    var S = (X) => {
      var xe = D0();
      let Ee;
      var de = f(xe);
      L(() => {
        Ee = Xe(xe, 1, "link svelte-1xjbga", null, Ee, { bad: e(r).state === "failed" }), N(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), ee("click", xe, () => _(s, !0)), y(X, xe);
    };
    G(k, (X) => {
      e(r) && e(r).state !== "idle" && X(S);
    });
  }
  var R = v(x, 2), z = f(R), I = f(z), T = f(I), P = v(I, 2);
  {
    var j = (X) => {
      var xe = F0(), Ee = f(xe);
      L(() => N(Ee, e(o))), y(X, xe);
    };
    G(P, (X) => {
      e(o) && X(j);
    });
  }
  var D = v(P, 2), O = f(D);
  {
    var C = (X) => {
      var xe = un();
      L(() => N(xe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(X, xe);
    }, B = (X) => {
      var xe = un("The grid now matches your rules.");
      y(X, xe);
    }, W = (X) => {
      var xe = un("This can take a few minutes. You can close this and it carries on.");
      y(X, xe);
    };
    G(O, (X) => {
      e(r)?.state === "failed" ? X(C) : e(r)?.state === "done" ? X(B, 1) : e(c) && X(W, 2);
    });
  }
  var H = v(D, 2);
  {
    var te = (X) => {
      var xe = j0(), Ee = f(xe);
      L(() => N(Ee, e(r).error)), y(X, xe);
    };
    G(H, (X) => {
      e(r)?.state === "failed" && X(te);
    });
  }
  var K = v(H, 2);
  St(K, 21, () => e(r)?.steps ?? [], Ta, (X, xe) => {
    var Ee = U0(), de = f(Ee), le = f(de), we = f(le);
    {
      var Ke = (ut) => {
        var ot = B0();
        y(ut, ot);
      }, ge = (ut) => {
        var ot = H0();
        y(ut, ot);
      }, Re = (ut) => {
        var ot = q0();
        L(() => ve(ot, "r", e(xe).state === "running" ? 4 : 2)), y(ut, ot);
      };
      G(we, (ut) => {
        e(xe).state === "done" ? ut(Ke) : e(xe).state === "failed" ? ut(ge, 1) : ut(Re, -1);
      });
    }
    var ce = v(de, 2), Se = f(ce), Je = v(Se), at = f(Je), Te = v(ce, 2), Ae = f(Te), Ve = v(Te, 2);
    {
      var Ye = (ut) => {
        var ot = Y0(), Mt = v(f(ot), 2), Ne = f(Mt);
        L(
          (Ze) => {
            ot.open = e(xe).state === "failed", N(Ne, Ze);
          },
          [() => e(xe).log.join(`
`)]
        ), y(ut, ot);
      };
      G(Ve, (ut) => {
        e(xe).log.length && ut(Ye);
      });
    }
    L(() => {
      Xe(Ee, 1, al(e(xe).state), "svelte-1xjbga"), N(Se, a[e(xe).name] ?? e(xe).name), N(at, `, ${e(xe).state ?? ""}`), N(Ae, e(xe).seconds === null ? "" : e(xe).seconds + " s");
    }), y(X, Ee);
  });
  var Q = v(K, 2);
  {
    var ue = (X) => {
      var xe = W0(), Ee = v(f(xe), 6), de = f(Ee);
      L(() => N(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(X, xe);
    };
    G(Q, (X) => {
      e(u) && X(ue);
    });
  }
  var me = v(Q, 2), q = f(me), V = f(q), Z = v(q, 2);
  oi(Z), Dn(R, (X) => _(l, X), () => e(l)), L(() => {
    b.disabled = e(c), N(g, e(c) ? "Applying…" : "Apply to grid"), N(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(V, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), ee("click", b, h), zt("close", R, () => _(s, !1)), ee("click", R, (X) => X.target === e(l) && _(s, !1)), ee("click", Z, () => _(s, !1)), y(n, p), Nt();
}
jt(["click"]);
var X0 = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Rc = /* @__PURE__ */ M("<option> </option>"), V0 = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), J0 = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Z0(n, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = Hn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const T = `${bt(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
    return z > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(z, I) {
    const T = { ...a(), [z]: I };
    if (z === "column") {
      const P = i[I] ?? ["="];
      P.includes(T.op) || (T.op = P[0]), T.value = d.has(I) ? 0 : "";
    }
    z === "op" && I === "is null" && (T.value = null), z === "value" && d.has(T.column) && (T.value = Number(I) || 0), t.onedit(T);
  }
  var g = na(), k = Qe(g);
  {
    var S = (z) => {
      var I = X0(), T = f(I), P = f(T), j = v(T, 2);
      L((D) => N(P, `Showing ${D ?? ""}.`), [() => Ko(a()).toLowerCase()]), ee("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), y(z, I);
    }, R = (z) => {
      var I = J0(), T = f(I), P = f(T), j = f(P);
      j.value = j.__value = "exclude";
      var D = v(j);
      D.value = D.__value = "include";
      var O;
      xo(P);
      var C = v(P, 2);
      St(C, 21, () => l, Ta, (ge, Re) => {
        var ce = Rc(), Se = f(ce), Je = {};
        L(() => {
          N(Se, c[e(Re)]), Je !== (Je = e(Re)) && (ce.value = (ce.__value = e(Re)) ?? "");
        }), y(ge, ce);
      });
      var B;
      xo(C);
      var W = v(C, 2);
      St(W, 21, () => e(m), Ta, (ge, Re) => {
        var ce = Rc(), Se = f(ce), Je = {};
        L(() => {
          N(Se, u[e(Re)]), Je !== (Je = e(Re)) && (ce.value = (ce.__value = e(Re)) ?? "");
        }), y(ge, ce);
      });
      var H;
      xo(W);
      var te = v(W, 2);
      {
        var K = (ge) => {
          var Re = V0();
          L(() => sr(Re, a().value ?? "")), ee("input", Re, (ce) => b("value", ce.currentTarget.value)), y(ge, Re);
        };
        G(te, (ge) => {
          e(h) && ge(K);
        });
      }
      var Q = v(te, 2), ue = f(Q);
      ue.value = ue.__value = "end";
      var me = v(ue);
      me.value = me.__value = "0";
      var q;
      xo(Q);
      var V = v(T, 2), Z = f(V), X = f(Z), xe = f(X), Ee = v(X, 2), de = f(Ee), le = v(Z, 2), we = f(le), Ke = v(le, 2);
      L(
        (ge, Re, ce) => {
          O !== (O = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", $s(P, a().decision ?? "exclude")), B !== (B = a().column) && (C.value = (C.__value = a().column) ?? "", $s(C, a().column)), H !== (H = a().op) && (W.value = (W.__value = a().op) ?? "", $s(W, a().op)), q !== (q = ge) && (Q.value = (Q.__value = ge) ?? "", $s(Q, ge)), N(xe, e(x)), ve(Ee, "title", Re), N(de, ce), le.disabled = r(), N(we, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => ep(a()),
          () => Ko(a())
        ]
      ), ee("change", P, (ge) => b("decision", ge.currentTarget.value)), ee("change", C, (ge) => b("column", ge.currentTarget.value)), ee("change", W, (ge) => b("op", ge.currentTarget.value)), ee("change", Q, (ge) => b("at", ge.currentTarget.value)), ee("click", le, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), ee("click", Ke, function(...ge) {
        t.onclear?.apply(this, ge);
      }), y(z, I);
    };
    G(k, (z) => {
      a() && t.screen.rule === !1 ? z(S) : a() && z(R, 1);
    });
  }
  y(n, g), Nt();
}
jt(["click", "change", "input"]);
var Q0 = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), $0 = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), e_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), t_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function n_(n, t) {
  Lt(t, !0);
  let a = oe(t, "rules", 19, () => []), r = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var o = t_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var g = Q0(), k = f(g);
      L(() => N(k, a().length)), y(b, g);
    };
    G(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), m = v(u, 2), h = f(m);
  St(h, 19, a, (b) => b.id, (b, g, k) => {
    var S = $0(), R = f(S), z = f(R), I = v(R, 2), T = f(I), P = v(I, 2);
    let j;
    var D = f(P), O = v(P, 2), C = f(O), B = v(O, 2), W = f(B), H = v(W, 2), te = v(H, 2);
    L(
      (K, Q, ue) => {
        N(z, e(k) + 1), ve(I, "title", e(g).predicate), N(T, K), j = Xe(P, 1, "dec svelte-aof9c2", null, j, { exclude: e(g).decision === "exclude" }), N(D, e(g).decision === "exclude" ? "Exclude" : "Keep"), N(C, `${Q ?? ""} files · ${ue ?? ""}`), W.disabled = s() || e(k) === 0, ve(W, "aria-label", `Move rule ${e(k) + 1} up`), H.disabled = s() || e(k) === a().length - 1, ve(H, "aria-label", `Move rule ${e(k) + 1} down`), te.disabled = s(), ve(te, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Ko(e(g).term),
        () => bt(e(g).paths),
        () => Hn(e(g).bytes)
      ]
    ), ee("click", W, () => t.onmove(e(g), e(k) - 1)), ee("click", H, () => t.onmove(e(g), e(k) + 1)), ee("click", te, () => t.ondelete(e(g))), y(b, S);
  });
  var p = v(h, 2);
  {
    var x = (b) => {
      var g = e_(), k = v(f(g), 6), S = f(k);
      L((R, z) => N(S, `${R ?? ""} files · ${z ?? ""}`), [
        () => bt(r().paths),
        () => Hn(r().bytes)
      ]), y(b, g);
    };
    G(p, (b) => {
      r() && b(x);
    });
  }
  L(() => N(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Nt();
}
jt(["click"]);
function Vo(n) {
  return n.k ?? n.s;
}
function ms(n) {
  const t = n.m ?? [n];
  return {
    key: Vo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function a_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || r_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function r_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Pc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Sl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function s_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function o_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Id(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Id(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function l_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return o_(n) + `
` + a;
}
function i_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => On(n[u.from]) !== On(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, m, h, p = null, x = !1, b = Bs) {
      (!(d === r && m === s && p === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = m, o = p, l = x, i = b), n = u, !(r <= 0) && (a = Co(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Nn(t, u, u);
      if (!d) return;
      const m = t[d[0]];
      return c(m) ? null : Or(n, m.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[Dd(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Nn(t, u, u);
      if (!d) return -1;
      const m = t[d[0]];
      return (m.top < u ? t[d[0] + 1] ?? m : m).from;
    },
    step: (u, d, m, h) => c_({ rows: t, items: n, width: r, look: s }, u, d, m, h)
  };
}
function Dd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function c_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Dd(n, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, g(n[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, g(n[d].top + l));
  else return null;
  const h = cr(n[d], t, a, r)[s - n[d].from], p = i ?? h.x + h.w / 2;
  if (m < 0 || m >= n.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: cr(n[m], t, a, r).reduce(
    (k, S) => x(S) < x(k) ? S : k
  ).index, goal: p };
  function g(k) {
    return Nn(n, k, k)[0];
  }
}
function u_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: g }, k) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: g, end: Math.max(g, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const m = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const g = { year: b.year, y: p, tall: u + (b === m ? 12 * c : 0), slots: Array(12).fill(null) }, k = b === m ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const R = Number(S.day.slice(5, 7)) - 1, z = l ? 11 - R : R;
      g.slots[z] = { ...S, y: p + c + z * k, tall: k };
    }
    return p += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function Ml({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var d_ = /* @__PURE__ */ M("<b> </b>"), f_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), h_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function v_(n, t) {
  Lt(t, !0);
  let a = oe(t, "months", 19, () => []), r = oe(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const m = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => u_(a(), e(m), e(l), e(d))), p = /* @__PURE__ */ U(() => e(h).rungs), x = /* @__PURE__ */ U(() => e(i) === null || !e(p).length ? null : Ml(e(h), e(i))), b = /* @__PURE__ */ U(() => {
    const C = Array.from({ length: 12 }, (B, W) => Qh(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? C.reverse() : C;
  });
  Pt(() => {
    const C = e(o)?.slice(0, 4);
    if (e(c) || !C) return;
    const B = setTimeout(() => _(d, C, !0), s);
    return () => clearTimeout(B);
  });
  let g = null;
  Pt(() => {
    r() || !a().length || (g = null, fn(S));
  });
  function k({ day: C, top: B }) {
    window.scrollTo(0, B), g = { day: C, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const C = g ? g.day : t.dayAt(window.scrollY);
    C !== void 0 && C?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, C, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), hn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (C) => Math.max(0, Math.min(e(l), C.clientY - C.currentTarget.getBoundingClientRect().top));
  function z(C) {
    C.button !== 0 || !e(p).length || (C.preventDefault(), C.currentTarget.setPointerCapture(C.pointerId), _(c, !0), _(i, R(C), !0), k(Ml(e(h), e(i))));
  }
  function I(C) {
    const B = e(i);
    _(i, R(C), !0), e(c) && e(i) !== B && k(Ml(e(h), e(i)));
  }
  function T(C) {
    _(c, !1), _(i, null), C.pointerType !== "mouse" && _(u, !1);
  }
  function P() {
    e(c) || (_(u, !1), _(i, null));
  }
  var j = h_();
  let D, O;
  St(j, 21, () => a().length > 1 ? e(p) : [], (C) => C.year, (C, B) => {
    const W = /* @__PURE__ */ U(() => e(o)?.startsWith(e(B).year));
    var H = f_();
    let te, K;
    var Q = f(H);
    let ue;
    var me = f(Q), q = v(Q, 2);
    St(q, 17, () => e(B).slots, Ta, (V, Z, X) => {
      var xe = d_();
      let Ee;
      qt(xe, "", {}, { "--slot": X + 1 });
      var de = f(xe);
      L(
        (le) => {
          Ee = Xe(xe, 1, "svelte-13u5rpl", null, Ee, le), N(de, e(Z) ? e(b)[X] : "");
        },
        [
          () => ({
            none: !e(Z),
            here: e(W) && e(Z)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(Z) && e(Z).day === e(x)?.day
          })
        ]
      ), y(V, xe);
    }), L(
      (V, Z) => {
        te = Xe(H, 1, "rung svelte-13u5rpl", null, te, { open: e(h).named && e(B).year === e(d) }), K = qt(H, "", K, { "--y": `${e(B).y ?? ""}px` }), ue = Xe(Q, 1, "svelte-13u5rpl", null, ue, V), N(me, Z);
      },
      [
        () => ({
          here: e(W),
          aim: e(x)?.day.startsWith(e(B).year)
        }),
        () => e(B).year.slice(2)
      ]
    ), y(C, H);
  }), L(() => {
    D = Xe(j, 1, "edge svelte-13u5rpl", null, D, { using: e(u) }), ve(j, "hidden", r()), O = qt(j, "", O, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), zt("pointerenter", j, () => _(u, !0)), ee("pointerdown", j, z), ee("pointermove", j, I), ee("pointerup", j, T), zt("pointercancel", j, T), zt("pointerleave", j, P), zr(j, "clientHeight", (C) => _(l, C)), y(n, j), Nt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const Vr = 640, g_ = Vr * Vr / 2, tr = 32, zc = 24, Oc = 8, p_ = 3, m_ = 15e3, __ = 2, b_ = 4, w_ = 80;
function y_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, g = 0, k = 0, S = 0, R = !1, z = !1;
  function I(B) {
    if (!z) {
      m = B.slice(0, tr * (R ? s.length : zc)), h = new Set(m);
      for (let W = m.length - 1; W >= 0; W--) {
        const H = o.get(m[W]);
        H !== void 0 && (o.delete(m[W]), o.set(m[W], H));
      }
      T();
    }
  }
  function T() {
    const B = performance.now();
    for (; !z && k < p_ && u.length < Oc * 2; ) {
      const W = [];
      for (const H of m)
        if (!(o.has(H) || i.has(H) || B - (c.get(H) ?? -1 / 0) < m_) && W.push(H) === Oc)
          break;
      if (!W.length) return;
      for (const H of W) i.add(H);
      P(W);
    }
  }
  async function P(B) {
    k++;
    try {
      const W = await fetch("/g?l=" + B.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const H = new Uint8Array(await W.arrayBuffer());
      let te = B.length;
      B.forEach((K, Q) => {
        if (H[Q] !== 1) {
          c.set(K, performance.now()), i.delete(K);
          return;
        }
        u.push({ hash: K, data: H.subarray(te, te += g_) });
      });
    } catch {
      for (const W of B)
        c.set(W, performance.now()), i.delete(W);
    }
    k--, !z && (u.length && !S && (S = requestAnimationFrame(O)), T());
  }
  function j() {
    for (; !R; ) D();
    if (l.length) return l.pop();
    for (const [B, W] of o)
      if (!(h.has(B) || p.has(B)))
        return o.delete(B), W;
    return null;
  }
  function D() {
    const B = n.createTexture();
    if (n.bindTexture(r, B), n.texStorage3D(r, 1, t, Vr, Vr, tr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(B), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const W = s.push(B) * tr - tr;
    for (let H = tr - 1; H >= 0; H--) l.push(W + H);
    R = s.length === zc;
  }
  function O() {
    if (S = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const B = performance.now() + 2;
    for (; u.length && d.length < b_ && performance.now() < B; ) {
      for (let W = 0; W < __ && u.length; ) {
        const { hash: H, data: te } = u.shift();
        if (i.delete(H), !h.has(H)) continue;
        const K = j();
        if (K === null) {
          c.set(H, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(K / tr)]), n.compressedTexSubImage3D(r, 0, 0, 0, K % tr, Vr, Vr, 1, t, te), o.set(H, K), x.add(H), W++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(O)), x.size && !g && (g = setTimeout(C, Math.max(0, b + w_ - performance.now()))), T();
  }
  function C() {
    g = 0, b = performance.now();
    const B = x;
    x = /* @__PURE__ */ new Set(), a(B);
  }
  return {
    SIDE: Vr,
    want: I,
    /** Where a photograph's is, or null. */
    find(B) {
      const W = o.get(B);
      return W === void 0 ? null : { texture: s[Math.floor(W / tr)], layer: W % tr };
    },
    /** These stay where they are until something else is pinned. */
    pin(B) {
      p = B;
    },
    stop() {
      z = !0, cancelAnimationFrame(S), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const kr = 256, Cc = kr * kr / 2, x_ = 0.9, _s = 256, k_ = 128, S_ = 64, Lc = 2, M_ = 2, E_ = 5e3, T_ = 8, A_ = 16, R_ = 4, P_ = 5, Nc = 1, Ic = [4, 4, 4, 4, 3, 2], El = 21, Ni = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, z_ = 12, O_ = `#version 300 es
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
}`, C_ = `#version 300 es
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
function $l(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Dc(n, t, { x: a, y: r, w: s, h: o }) {
  return Pi(n, t, s, o).map(({ rest: l }) => {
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
const ei = (n) => n > kr * x_;
function L_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Nc) : t * Nc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function N_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, O_], [n.FRAGMENT_SHADER, C_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function I_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? N_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [];
  let p = 0, x = !1, b = !1;
  r.useProgram(o);
  const g = (Ne) => r.getUniformLocation(o, Ne), k = g("size"), S = g("from"), R = g("to"), z = g("turn"), I = g("spread"), T = g("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ne of Ic.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const j = y_(r, l, (Ne) => {
    for (const Ze of Ne) we.has(Ze) && (ge = !0);
    ge && t.arrived();
  }), D = [];
  let O = 0, C = !1, B = 0, W = 0;
  function H() {
    for (; !b && !x && !C && O < Lc && O + D.length < Lc + M_; ) {
      const Ne = t.next(S_);
      if (!Ne.length) break;
      for (const Ze of Ne) d.add(Ze);
      K(Ne);
    }
    b || O || D.length || (m.size && !x && !W && B < T_ && (W = setTimeout(te, E_ * 2 ** Math.min(B++, 4))), t.idle());
  }
  function te() {
    clearTimeout(W), W = 0, C = !1;
    for (const Ne of m) d.delete(Ne);
    m.clear(), H();
  }
  async function K(Ne) {
    O++;
    try {
      const Ze = await fetch("/g?s=" + Ne.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const fe = new Uint8Array(await Ze.arrayBuffer()), be = Ne.filter((Pe, Ue) => fe[Ue] === 1);
      be.length && (D.push({ hashes: be, data: fe.subarray(Ne.length) }), B = 0), Ne.forEach((Pe, Ue) => fe[Ue] === 1 || m.add(Pe));
    } catch {
      for (const Ze of Ne) m.add(Ze);
      C = !0;
    }
    O--, !b && (D.length && me(), H());
  }
  const Q = [];
  let ue = 0;
  function me() {
    !ue && !b && (ue = requestAnimationFrame(q));
  }
  function q() {
    if (ue = 0, b) return;
    for (; Q.length && r.getSyncParameter(Q[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(Q.shift());
    const Ne = performance.now() + 2;
    let Ze = !1;
    for (; D.length && !x && Q.length < R_ && performance.now() < Ne; ) {
      const fe = D[0], be = p % _s;
      if (be === 0 && !V()) break;
      const Pe = Math.min(A_, fe.hashes.length, _s - be);
      r.bindTexture(i, h[Math.floor(p / _s)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        kr,
        kr,
        Pe,
        l,
        fe.data.subarray(0, Pe * Cc)
      );
      for (const Ue of fe.hashes.splice(0, Pe))
        u.set(Ue, p++), le.has(Ue) && (ge = !0);
      fe.data = fe.data.subarray(Pe * Cc), fe.hashes.length || D.shift(), Q.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    x && (D.length = 0), Ze && t.arrived(), D.length && me(), H();
  }
  function V() {
    if (h.length >= k_)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, kr, kr, _s), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let Z = 0, X = 0, xe = 0, Ee = 0, de = !0;
  const le = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set();
  let Ke = /* @__PURE__ */ new Set(), ge = !1, Re = "";
  function ce() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Re && !de) return !1;
    Re = Ne;
    const { rim: Ze, ink: fe, drops: be, shine: Pe, dim: Ue } = Ni[Re];
    return r.uniform1f(g("px"), Ee), r.uniform4fv(g("rim"), Ze), r.uniform3fv(g("shadow"), fe), r.uniform3fv(g("drops"), be), r.uniform1f(g("shine"), Pe), r.uniform1f(g("dim"), Ue), !0;
  }
  function Se(Ne, Ze, fe) {
    Ze === X && Ne === xe && fe === Ee || (X = Ze, xe = Ne, Ee = fe, a.width = Math.round(Ne * fe), a.height = Math.round(Ze * fe), a.style.width = Ne + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), de = !0);
  }
  function Je({ rows: Ne, items: Ze, width: fe, look: be, top: Pe, upward: Ue, vh: lt, whole: ct, between: yt }) {
    if (b || fe <= 0) return;
    const re = window.devicePixelRatio || 1, se = Math.min(lt * P_, Math.ceil(ct), Math.floor(c / re));
    if (a.hidden = se <= 0, a.hidden) return;
    Se(fe, se, re), ce() && (de = !0);
    const Oe = L_(Pe, lt, X, ct, Ue), De = Pe - Z < lt * (Ue ? 2 : 0.25) && Z > 0 || Z + X - Pe - lt < lt * (Ue ? 0.25 : 2) && Z + X < ct;
    if (!de && (!De || Oe === Z)) return;
    de = !1, Z = Oe, a.style.transform = "translateY(" + Z + "px)";
    const ht = [], pt = yt(Z, Z + X);
    for (let Ie = pt ? pt[0] : 0; pt && Ie <= pt[1]; Ie++) {
      const { top: dt, height: vt } = Ne[Ie];
      for (const { index: xt, x: gt, w: J, dy: ye } of cr(Ne[Ie], Ze, fe, be)) {
        const Fe = { x: gt, y: dt + ye, w: J, h: vt - ye };
        ht.push({ index: xt, a: Fe, b: Fe, fade: 0 });
      }
    }
    const je = at(ht, Ze, be, Z, Z);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Te(je);
  }
  function at(Ne, Ze, fe, be, Pe) {
    const Ue = Ee;
    le.clear(), we.clear(), Ke = /* @__PURE__ */ new Set(), ge = !1;
    const lt = [[], []];
    let ct = 0;
    const yt = (De, ht, pt, je, Ie, dt, vt) => {
      let xt = u.get(De.s);
      xt === void 0 && (le.add(De.s), xt = u.get(ht.s), De = ht);
      let gt = xt === void 0 ? null : h[Math.floor(xt / _s)], J = xt === void 0 ? -1 : xt % _s;
      const ye = ei(Math.max(je.w, je.h, Ie.w, Ie.h) * Ue);
      if (dt <= 0 && (ye || xt === void 0)) {
        const Be = j.find(De.s);
        Be && ({ texture: gt, layer: J } = Be), ye && (Be ? Ke : we).add(De.s);
      }
      const [Fe, _e] = $l(De, je.w, je.h), [Le, $e] = je === Ie ? [Fe, _e] : $l(De, Ie.w, Ie.h), ie = lt[vt ? 0 : 1][Math.max(0, dt)] ??= /* @__PURE__ */ new Map();
      let ke = ie.get(gt);
      ke || ie.set(gt, ke = []), ke.push(
        je.x * Ue,
        (je.y - be) * Ue,
        je.w * Ue,
        je.h * Ue,
        Ie.x * Ue,
        (Ie.y - Pe) * Ue,
        Ie.w * Ue,
        Ie.h * Ue,
        Fe,
        _e,
        Le,
        $e,
        J,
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
      const Ie = Ze[De], dt = u.has(Ie.s) ? [0, 0, 0] : t.colour(Ie);
      if (!dt) {
        le.add(Ie.s);
        continue;
      }
      const vt = to(fe, Ie);
      if (yt(Ie, Ie, dt, ht, pt, vt.length ? 0 : -1, je), !vt.length) continue;
      const xt = Dc(fe, vt.length, ht), gt = ht === pt ? xt : Dc(fe, vt.length, pt);
      vt.forEach((J, ye) => yt(J, Ie, dt, xt[ye], gt[ye], ye + 1, je));
    }
    for (const De of lt) De.reverse();
    const re = new Float32Array(ct * El);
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
    let Ze = 0;
    for (const fe of Ne)
      for (const be of fe) {
        fe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, z_ * Ee), Ae(Ze, be.reduce((Pe, { floats: Ue }) => Pe + Ue, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Pe, floats: Ue } of be)
          r.bindTexture(i, Pe), r.uniform1f(T, h.includes(Pe) ? kr : j.SIDE), Ae(Ze, Ue), Ze += Ue;
      }
  }
  function Ae(Ne, Ze) {
    let fe = Ne * 4;
    Ic.forEach((be, Pe) => {
      r.vertexAttribPointer(Pe, be, r.FLOAT, !1, El * 4, fe), fe += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ze / El);
  }
  const Ve = r.createBuffer();
  let Ye = null;
  function ut(Ne, Ze, fe, { width: be, top: Pe, vh: Ue }) {
    if (b) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, Se(be, Math.max(X, Ue), lt), (Pe < Z || Pe + Ue > Z + X) && (Z = Pe < Z ? Pe : Pe + Ue - X, a.style.transform = "translateY(" + Z + "px)"), ce(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Ve), (Ye?.near !== Ne.near || ge) && (Ye = { near: Ne.near, set: at(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), j.pin(Ke)), r.uniform1f(S, (Ze[0] + Pe - Z) * lt), r.uniform1f(R, (Ze[1] + Pe - Z) * lt), r.uniform1f(z, fe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((Z + X - Pe - Ue) * lt), a.width, Math.ceil(Ue * lt) + 1), Te(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ye = null, j.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(z, 0), de = !0;
  }
  function Mt() {
    b = !0, clearTimeout(W), cancelAnimationFrame(ue), D.length = 0, u.clear(), j.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (Mt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: ut,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Ke.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      B = 0, C ? te() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (de = !0), ge;
    },
    destroy() {
      Mt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const xn = 8, Wr = 18, xr = 5, Jo = 24, D_ = 3, F_ = 380, Fc = 50, j_ = 16, Fd = (n, t, a) => n + (t - n) * a;
function Tl(n, t, a, r, s = () => 0) {
  return Pi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Fd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Rs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, jc = /* @__PURE__ */ new Map();
function B_(n, t) {
  const a = `${n} ${t}`;
  let r = jc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ni[n];
  r = document.createElement("canvas"), r.width = Math.round((Jo * 2 + 1) * t), r.height = Math.round((xn * 2 + Wr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(xn - u, xn - u, Jo * 2 + 1 - (xn - u) * 2, 200, xr + u);
  };
  c(0), i.fillStyle = Rs(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = Rs(o, m), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Rs(s, s[3]), i.fill(), jc.set(a, r), r;
}
function H_({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = 0;
  function p(T) {
    T && u.add(T), h ||= requestAnimationFrame((P) => {
      h = 0;
      for (const O of d) O.draw(P);
      const j = performance.now() + D_, D = [...u].map((O) => ({ one: O, near: a(O.el) }));
      D.sort((O, C) => Number(C.near) - Number(O.near));
      for (const { one: O, near: C } of D) {
        if (!C && performance.now() > j) break;
        u.delete(O), O.draw(P);
      }
      (u.size || d.size) && p();
    });
  }
  function x(T, P) {
    s.set(T, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const P = o.get(T);
    o.delete(T);
    for (const j of P ?? []) j.came(T);
  }
  function g() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [P, j] of T)
        j ? x(P, j) : o.has(P) && k(P), s.has(P) && b(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        k(T), s.has(T) && b(T);
    }, i;
  }
  function k(T) {
    if (l.has(T)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(T), P.complete && P.naturalWidth) {
      x(T, P);
      return;
    }
    l.set(T, P);
    const j = (D) => {
      l.get(T) === P && (l.delete(T), D && x(T, P), b(T));
    };
    P.decode().then(() => j(!0), () => j(!1));
  }
  function S(T) {
    const P = s.get(T);
    return P ? (s.delete(T), s.set(T, P), !0) : !1;
  }
  function R(T, P, j = null) {
    let D = T.filter((C) => !S(C));
    const O = D.length && j ? g() : null;
    O || D.forEach(k), D = D.filter((C) => !s.has(C));
    for (const C of D)
      o.has(C) || o.set(C, /* @__PURE__ */ new Set()), o.get(C).add(P);
    return O && O.postMessage({ need: D, list: j() }), D;
  }
  function z(T, P) {
    const j = o.get(T);
    j?.delete(P), !(!j || j.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function I() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const P = T.getContext("2d", { willReadFrequently: !0 }), j = /* @__PURE__ */ new Set();
    let D = null, O = !1, C = 0, B = 0, W = [], H = [];
    const te = { el: T, came: K, draw: Q };
    function K(q) {
      j.delete(q), j.size || p(te);
    }
    function Q(q, V = !1) {
      if (!D) return;
      const { frames: Z, w: X, h: xe, look: Ee, tint: de } = D;
      let le = !1;
      H = Z.map((Ae, Ve) => {
        const Ye = Math.min(1, Math.max(0, (q - B - Fc - (Ve + 1) * j_) / F_));
        return le ||= Ye < 1 && W[Ve] !== C, Fd(W[Ve] ?? 0, C, 1 - (1 - Ye) ** 3);
      }), le ? d.add(te) : d.delete(te);
      const we = window.devicePixelRatio || 1, Ke = Tl(Ee, Z.length, X, xe, () => 1), ge = Math.ceil(xn - Ke[Ke.length - 1].y), Re = Math.round((X + xn * 2) * we), ce = Math.round((ge + Wr) * we);
      (T.width !== Re || T.height !== ce) && (T.width = Re, T.height = ce, T.style.width = X + xn * 2 + "px", T.style.height = ge + Wr + "px", T.style.top = -ge + "px", T.style.left = -xn + "px");
      const Se = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = O ? getComputedStyle(T).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, Re, ce), P.setTransform(we, 0, 0, we, xn * we, ge * we);
      const at = Tl(Ee, Z.length, X, xe, (Ae) => H[Ae]);
      for (let Ae = at.length - 1; Ae >= 0; Ae--)
        ue(at[Ae], Z[Ae], de, Ae + 1, Se, we, Je, V);
      if (V) return;
      const Te = P.createLinearGradient(0, xr - 1, 0, Wr);
      Te.addColorStop(0, "rgb(0 0 0 / 0)"), Te.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Te, P.fillRect(-xn, xr - 1, X + xn * 2, Wr), P.globalCompositeOperation = "source-over";
    }
    function ue({ x: q, y: V, w: Z, h: X }, xe, Ee, de, le, we, Ke, ge) {
      const { shine: Re, dim: ce, rim: Se } = Ni[le];
      if (ge) {
        const ut = (ot, Mt) => {
          P.beginPath(), P.roundRect(q - ot, V - ot, Z + ot * 2, Wr - V + xr * 2, xr + ot), P.fillStyle = Mt, P.fill();
        };
        ut(1, Rs(Se, Se[3])), ut(0, Rs(Ee.map((ot) => ot * (1 - ce * de))));
        return;
      }
      const Je = B_(le, we), at = Math.min(Jo, Z / 2 + xn) * we, Te = Math.min(X, Wr - V), Ae = (ut, ot, Mt, Ne, Ze) => P.drawImage(Je, ut, 0, ot, Ze * we, Mt, V - xn, Ne, Ze);
      Ae(0, at, q - xn, at / we, xn + Te), Ae(Jo * we, we, q - xn + at / we, Z + xn * 2 - at * 2 / we, xn + 1), Ae(Je.width - at, at, q + Z + xn - at / we, at / we, xn + Te);
      const Ve = (ut = 0) => P.roundRect(q, V + ut, Z, Te + xr, [xr, xr, 0, 0]);
      P.save(), P.beginPath(), Ve(), P.fillStyle = Rs(Ee), P.fill(), P.clip();
      const Ye = s.get(xe.s);
      if (Ye) {
        const [ut, ot] = $l({ w: Ye.width, h: Ye.height }, Z, X), [Mt, Ne] = [Ye.width * ut, Ye.height * ot], [Ze, fe] = [(Ye.width - Mt) / 2, (Ye.height - Ne) / 2];
        P.drawImage(Ye, Ze, fe, Mt, Ne * Te / X, q, V, Z, Te);
      }
      P.globalAlpha = Ke ? 0.5 : ce * de, P.fillStyle = Ke || "#000", P.fillRect(q, V, Z, Te), Re && (P.beginPath(), Ve(), Ve(1), P.globalAlpha = Re, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function me() {
      for (const q of j) z(q, te);
      j.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, V, Z, X, xe, Ee = null) {
        me(), D = { frames: q, w: V, h: Z, look: X, tint: xe ?? [0.12, 0.12, 0.14] }, T.hidden = !1, m.add(te), [C, B, W] = [0, 0, q.map(() => 0)];
        for (const de of R(q.map(({ s: le }) => le), te, Ee)) j.add(de);
        Q(performance.now(), j.size > 0);
      },
      /** The cover is another size. */
      resize(q, V) {
        D && (Object.assign(D, { w: q, h: V }), Q(performance.now()));
      },
      hide() {
        D && (me(), D = null, O = !1, T.hidden = !0, m.delete(te), u.delete(te), d.delete(te));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !D || C === Number(q) || ([W, C, B] = [H, Number(q), performance.now()], q || (B -= Fc), d.add(te), p(te));
      },
      /** Selected, or not any more. */
      wash(q) {
        O !== q && (O = q, D && p(te));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!D) return /* @__PURE__ */ new Map();
        const q = Tl(D.look, D.frames.length, D.w, D.h, (V) => H[V]);
        return new Map(D.frames.map(({ id: V }, Z) => [V, q[Z]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, P = !1) {
      if (!T.length && !i) return;
      const D = T.flatMap((O) => O.close ? O.list : []).slice(0, r / 2).reverse().filter((O) => !S(O)).reverse();
      g()?.postMessage({ lists: T.map(({ list: O }) => O), needs: D, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((P) => {
        const j = /* @__PURE__ */ new Set(), D = {
          came(O) {
            j.delete(O), j.size || P();
          }
        };
        for (const O of R(T, D)) j.add(O);
        j.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of m) p(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const q_ = 1.35, Y_ = 1.55, U_ = 1.1, W_ = 25, K_ = 15;
function G_({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? W_ : K_, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function Bc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = zi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Y_ : q_));
  return a ? l.find((i) => s(a(i), a(n)) >= U_) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function X_(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function V_({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function J_(n, t, a, r) {
  const s = (b, g) => {
    const k = b.rows[g];
    return cr(k, b.items, b.width, b.look).map(({ index: S, x: R, w: z, dy: I }) => ({
      index: S,
      x: R,
      y: k.top + I,
      w: z,
      h: k.height - I,
      top: k.top
    }));
  }, o = Nn(n.rows, ...a), l = Nn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Q_(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), m = [], h = ({ x: b, w: g }) => b + g <= 0 || b >= n.width, p = (b, [g, k]) => b.top + b.height >= g && b.top <= k;
  for (const [b, g] of u) {
    if (!p(n.rows[b], a) && !p(t.rows[g], r)) continue;
    const k = s(n, b), S = s(t, g), R = Math.max(k[0].index, S[0].index), z = Math.min(k[k.length - 1].index, S[S.length - 1].index), I = (T, P) => T[P - T[0].index];
    for (const T of k) {
      const { index: P } = T, j = P >= R && P <= z, D = P < R ? R : z, O = j ? I(S, P) : qc(T, I(k, D), I(S, D));
      m.push({ index: P, a: T, b: O, only: j ? 0 : -1, fade: j || h(O) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: P } = T;
      if (P >= R && P <= z) continue;
      const j = P < R ? R : z, D = qc(T, I(S, j), I(k, j));
      m.push({ index: P, a: D, b: T, only: 1, fade: h(D) ? 0 : 1 });
    }
  }
  const x = (b, g, k, S, R) => {
    const [z, I] = Zo(b.rows, i, c);
    for (let T = z; T <= I; T++) {
      if (S.has(T) || !p(b.rows[T], k)) continue;
      const P = $_(b, g, S, T);
      for (const j of s(b, T)) {
        const D = P(j);
        m.push({ index: j.index, a: R < 0 ? j : D, b: R < 0 ? D : j, only: R, fade: R });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), m;
}
function Zo(n, t, a) {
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
function Z_(n, t, a) {
  let [r] = Zo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Q_(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Zo(n, a, r), [c, u] = Zo(t, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const b = Math.min(n[p].to, t[x].to) - Math.max(n[p].from, t[x].from), g = Math.abs(n[p].top + n[p].height / 2 - s);
    b > 0 && d.push({ i: p, j: x, worth: b / (1 + 2 * g / o) }), n[p].to < t[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    m.has(p) || h.has(x) || (m.set(p, x), h.set(x, p));
  return { ofA: m, ofB: h };
}
function qc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function $_(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let p = r + h; n.rows[p] && Math.abs(p - r) < 12; p += h)
      if (a.has(p)) return { here: o(n.rows[p]), there: o(t.rows[a.get(p)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + m - i, top: h.top + m - i });
}
const Yc = 2500, eb = 6e4, tb = 1500, Uc = 2, nb = 200, Wc = 0.5, ab = 2, rb = 2, sb = 3e3, ob = 4, Kc = 1, Al = 2, Gc = 4, lb = 3e7, So = 1.2, Mo = 110, ib = 40, cb = 2200, Xc = 120, ub = 450, db = 4, fb = 80, Vc = 150, hb = 900, vb = 4, gb = 400, bs = 8, pb = 12, mb = 4, _b = 48, Jc = 4, Zc = 1, bb = 200, gn = /* @__PURE__ */ new WeakMap();
function wb(n) {
  return gn.get(n).photo.getBoundingClientRect();
}
function yb(n) {
  const { cards: t, photo: a, deck: r } = gn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function xb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = H_({
    address: Qi,
    online: mn,
    seen: (w) => ie.has(Number(w.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let h = 0;
  const p = [];
  let x = 0, b = null, g = a.look ?? "plain", k = g, S = a.order ?? null, R = a.beside ?? !1, z = a.tall ?? Bs, I = Ts(z), T = 0, P = null, j = null, D = null, O = null, C = !1, B = !1, W = 0, H = 0, te = 0, K = a.onState || (() => {
  }), Q = !0, ue = 0, me = !1, q = !1, V = null, Z = !1;
  const X = () => C || p.length > 0;
  function xe(w) {
    w.length && !r.length && (x = Math.max(x, On(w[0])));
    for (const E of w) (On(E) <= x ? r : p).push(E);
    a.folded?.(p.length ? On(p[0]) : null, b);
  }
  function Ee(w) {
    if (W <= 0) return;
    const E = s.length, F = He ? He.began : I;
    if (h = Co(s, r, h, W, w, g, S, R, F), s.length > E) {
      const Y = s[s.length - 1];
      T = Y.top + Y.height + kn;
      for (const ae of s.slice(E)) o.push(...wl(ae, r, W, g));
    }
    le();
  }
  function de() {
    const w = b ? b.reduce((ae, pe) => ae + (pe.t <= x ? pe.tiles : 0), 0) : j;
    if (w === null || X() || W <= 0 || h >= w) return 0;
    const E = s.length ? h / s.length : Math.max(1, W / I), F = s.length ? T / s.length : I + kn, Y = Math.round((w - h) / E * F);
    return Math.max(0, Math.min(Y, lb - T));
  }
  function le() {
    n.style.height = T + de() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function we() {
    return window.scrollY - n.offsetTop;
  }
  function Ke(w) {
    for (const ae of [c, i])
      for (let pe = ae.length - 1; pe >= 0; pe--)
        if (ae[pe].classList.contains("stacked") === w) return ae.splice(pe, 1)[0];
    const E = document.createElement("div");
    E.className = w ? "tile stacked" : "tile", E.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      gn.get(E).thumbed = !0, Ze(E);
    }), Y.addEventListener("error", () => E.classList.add("missing")), F.appendChild(Y), E.appendChild(F), gn.set(E, { img: Y, photo: F, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(E), E;
  }
  function ge(w, E, F = !1) {
    const Y = gn.get(E);
    for (const ae of [Y.img, ...Y.cards.map((pe) => pe.firstChild)])
      ae.complete || ae.removeAttribute("src");
    if (Ne(Y), Y.deck?.hide(), Y.asked = Y.thumbed = !1, E.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(w), $e.delete(w), Y.kept = F && !E.contains(document.activeElement), Y.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function Re(w) {
    const E = gn.get(w);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((Y) => Y.firstChild.complete) && w.classList.add("dealt");
  }
  function ce(w, E) {
    const F = gn.get(w);
    for (!d && !F.deck && (F.deck = m.create(), w.insertBefore(F.deck.el, F.photo)); d && F.cards.length < E; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const ae = document.createElement("img");
      ae.decoding = "async", ae.draggable = !1, ae.fetchPriority = "low", ae.addEventListener("load", () => {
        Y.classList.add("in"), Re(w);
      }), ae.addEventListener("error", () => Re(w)), Y.appendChild(ae), w.insertBefore(Y, w.firstChild), Y.style.setProperty("--deep", String(F.cards.length + 1)), F.cards.push(Y);
    }
    F.tally || (F.tally = document.createElement("span"), F.tally.className = "tally-chip", F.tally.textContent = "0", F.photo.appendChild(F.tally));
  }
  function Se(w, E, F, Y, ae, pe) {
    const Me = gn.get(w);
    F.length && ce(w, F.length), w.classList.remove("dealt"), Me.frames = d ? F : [], Me.w = Y, Me.h = ae, !d && F.length && Me.deck.show(F, Y, ae, g, je(E), pe && !se ? null : () => it(Number(w.dataset.index)));
    for (const We of Me.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(E.n));
  }
  function Je(w, E) {
    const F = Pi(g, w.frames.length, w.w, w.h);
    w.frames.forEach((Y, ae) => {
      const pe = w.cards[ae];
      pe.dataset.id = String(Y.id), pe.className = E ? "print" : "print prompt", pe.style.setProperty("--rest", Ue(F[ae].rest)), pe.style.setProperty("--open", Ue(F[ae].open)), pe.hidden = !1, pe.firstChild.src = Qi(Y.s);
    });
  }
  const at = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Map();
  let Ae = 0;
  const Ve = (w, E) => a.sharp && !at.has(w.s) && Lp(w, E.w, E.h, devicePixelRatio);
  function Ye(w = we(), E = window.innerHeight) {
    if (!a.sharp || !Q || He || d && se >= So) return;
    const F = d ? 0 : Math.min(E, se * Vc) * (me ? -1 : 1), Y = [];
    for (const [ae, pe] of l) {
      const Me = gn.get(pe), We = r[ae];
      if (!Me.edge && !Ve(We, Me)) continue;
      const rt = Me.y + Me.h / 2 - w - E / 2, nt = Math.abs(rt - F) - Me.h / 2, Rt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > E * 2 ? (Ne(Me), Ze(pe)) : Kr(Rt) > Me.edge && nt < E && Y.push({ el: pe, item: We, away: nt, long: Rt });
    }
    Y.sort((ae, pe) => ae.away - pe.away);
    for (const { el: ae, item: pe, long: Me } of Y.slice(0, db - Ae)) ut(ae, pe.s, Me);
  }
  async function ut(w, E, F) {
    const Y = gn.get(w), ae = new Image();
    Mt(Y), Y.coming = ae;
    const pe = new Promise((Me, We) => Y.halt = We);
    Y.edge = Kr(F), ae.alt = "", ae.draggable = !1, ae.src = qo(E, F), Ae++;
    try {
      const Me = ae.decode().catch((We) => {
        if (Y.coming !== ae || mn || Y.edge === Kr(1 / 0)) throw We;
        return Y.edge = Kr(1 / 0), ae.src = qo(E), ae.decode();
      });
      await Promise.race([Me, pe]), Y.coming === ae && ot(Y, E, ae);
    } catch {
      Y.coming === ae && (Y.coming = null, Y.sharp || (Y.edge = 0, at.add(E)));
    }
    Ze(w), Ae--, Ye(Oe.top, Oe.vh);
  }
  function ot(w, E, F) {
    w.sharp?.remove(), w.sharp = F, w.coming = null, w.img.after(F), Te.delete(E), Te.set(E, { img: F, edge: w.edge }), Te.size > fb && Te.delete(Te.keys().next().value);
  }
  function Mt(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ne(w) {
    w.sharp?.remove(), Mt(w), w.sharp = null, w.edge = 0;
  }
  function Ze(w) {
    const E = gn.get(w), F = r[Number(w.dataset.index)];
    if (!F || !E.thumbed) return;
    const Y = !E.sharp && w.classList.contains("backed") && d?.clear(F.s) && Ve(F, E);
    w.classList.toggle("loaded", !Y);
  }
  let fe = null, be = 0;
  function Pe(w, E) {
    if (!d) return;
    const F = se === 0;
    if (clearTimeout(be), F || (be = setTimeout(() => {
      !Q || He || (se = 0, Pe(we(), window.innerHeight));
    }, Mo)), fe && fe.tall === I && fe.still === F && fe.count === s.length && Math.abs(fe.top - w) < E / 4) return;
    fe = { top: w, tall: I, still: F, count: s.length };
    const ae = me ? -1 : 1, pe = w + E / 2 + se * Vc * ae, [Me, We] = me ? [Jc, Zc] : [Zc, Jc], rt = Nn(s, pe - E * (0.5 + Me), pe + E * (0.5 + We));
    if (!rt) return d.want([]);
    const nt = [];
    for (let Xt = rt[0]; Xt <= rt[1]; Xt++) {
      const ra = s[Xt], da = (ra.top + ra.height / 2 - pe) * ae;
      nt.push({ row: ra, away: da < 0 ? -da * 2 : da });
    }
    nt.sort((Xt, ra) => Xt.away - ra.away);
    const Rt = [];
    for (const { row: Xt } of nt)
      for (const { index: ra, w: da } of cr(Xt, r, W, g))
        (ei(Math.max(da, Xt.height) * devicePixelRatio) || F && Rt.length < bb) && Rt.push(r[ra].s);
    d.want(Rt);
  }
  const Ue = ({ y: w, s: E }) => `translateY(${w.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let lt = 0;
  function ct(w = we()) {
    if (clearTimeout(lt), lt = 0, g === "plain" || !Q || !d) return;
    const E = window.innerHeight, F = w - E / 2, Y = Nn(s, F, F + E * 2);
    if (Y)
      for (let ae = s[Y[0]].from; ae < s[Y[1]].to; ae++) {
        const pe = gn.get(l.get(ae));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const Me = l.get(ae).classList.contains("backed");
        Je(pe, se === 0 && !pe.kept && !Me && ie.has(ae));
      }
  }
  let yt = 0, re = 0, se = 0, Oe = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: E }) {
    se < So ? (ct(w), Ye(w, E)) : (d || Ye(w, E), clearTimeout(lt), lt = setTimeout(() => {
      se = 0, ct(), Ye();
    }, Mo));
  }
  function ht(w, E, F, Y, ae, pe) {
    let Me = l.get(w);
    const We = r[w];
    if ($e.delete(w)) {
      const rt = gn.get(Me);
      rt.w = Y, rt.h = ae, rt.deck?.resize(Y, ae), Me.classList.contains("loaded") || u.push(w);
    }
    if (!Me) {
      const rt = to(g, We);
      Me = Ke(rt.length > 0), Me.dataset.index = String(w);
      const nt = gn.get(Me).img;
      Se(Me, We, rt, Y, ae, pe), nt.fetchPriority = pe ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = xs(We.s), nt.complete && nt.naturalWidth && (gn.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Rt = d?.has(We.s) ?? !1;
      Me.classList.toggle("backed", Rt);
      const Xt = Ve(We, gn.get(Me)) ? Te.get(We.s) : null;
      Xt && !Xt.img.isConnected && Xt.edge >= Kr(Math.max(Y, ae) * devicePixelRatio) && (gn.get(Me).edge = Xt.edge, ot(gn.get(Me), We.s, Xt.img)), Rt || u.push(w), a.fill && a.fill(Me, We), pt(Me), Me.isConnected || n.appendChild(Me), l.set(w, Me);
    }
    gn.get(Me).y = F, Me.style.width = Y + "px", Me.style.height = ae + "px", Me.style.transform = "translate(" + E + "px," + F + "px)";
  }
  function pt(w) {
    gn.get(w).deck?.wash(w.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function je(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Ie(w, E) {
    E.th && (E.url === void 0 && (E.url = a.thumbHash(E.th)), E.url && (gn.get(w).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function dt() {
    te = 0;
    const w = performance.now() + ob, E = [];
    for (const Y of u) {
      const ae = l.get(Y);
      ae && !ae.classList.contains("loaded") && E.push(Y);
    }
    E.sort((Y, ae) => Number(ie.has(ae)) - Number(ie.has(Y)));
    let F = 0;
    for (; F < E.length && performance.now() < w; ) {
      const Y = E[F++];
      Ie(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of E.slice(F)) u.push(Y);
    u.length && (te = requestAnimationFrame(dt));
  }
  const vt = /* @__PURE__ */ new Map(), xt = [];
  let gt = "";
  function J(w, E) {
    const F = o.length ? Nn(o, w - E, w + E * 2) : null, Y = F ? F.join() : "";
    if (Y !== gt) {
      gt = Y;
      for (const [ae, pe] of vt)
        F && ae >= F[0] && ae <= F[1] || (vt.delete(ae), pe.remove(), xt.push(pe));
      for (let ae = F?.[0] ?? 0; F && ae <= F[1]; ae++) {
        if (vt.has(ae)) continue;
        const pe = o[ae], Me = xt.pop() ?? a.makeHead();
        Me.dataset.head = String(ae), ye(Me, pe), n.appendChild(Me), vt.set(ae, Me);
      }
    }
  }
  function ye(w, E) {
    w.style.width = E.w + "px", w.style.height = E.height + "px", w.style.transform = "translate(" + E.x + "px," + E.top + "px)", a.fillHead(w, E, E.part ? [] : _e(E.at));
  }
  function Fe() {
    for (const w of vt.values())
      w.remove(), xt.push(w);
    vt.clear(), o.length = 0, gt = "";
  }
  function _e(w) {
    let E = w + 1;
    for (; E < r.length && !Ql(r, E, S); ) E++;
    return r.slice(w, E);
  }
  let Le = 0;
  const $e = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ new Set();
  let ke = 0, Be = 0;
  function Ge(w, E, F) {
    cancelAnimationFrame(ke), ke = 0;
    const Y = F ? 1 / 0 : performance.now() + rb, ae = s[w[0]].from, pe = s[w[1]].to, Me = [];
    for (const Vt of l.keys()) (Vt < ae || Vt >= pe) && Me.push(Vt);
    const We = [];
    for (let Vt = w[0]; Vt <= w[1]; Vt++) We.push(Vt);
    const rt = window.innerHeight, nt = (Vt) => Vt.top < E + rt && Vt.top + Vt.height > E, Rt = (Vt) => nt(Vt) ? 0 : Vt.top < E === me ? 1 : 2;
    We.sort((Vt, A) => Rt(s[Vt]) - Rt(s[A]) || (me ? A - Vt : Vt - A)), ie.clear();
    for (const Vt of We) {
      if (!nt(s[Vt])) break;
      for (let A = s[Vt].from; A < s[Vt].to; A++) ie.add(A);
    }
    let Xt = !1, ra = 0;
    const da = !wt(E, rt);
    for (const Vt of We) {
      const A = s[Vt];
      if (!(!$e.size && l.has(A.from) && l.has(A.to - 1))) {
        if (!(da && nt(A)) && Y < 1 / 0 && (Xt = ra++ >= ab || performance.now() > Y))
          break;
        for (let he = A.from; he < A.to && Me.length; he++) {
          const Ce = Me.pop();
          ge(Ce, l.get(Ce), !0);
        }
        et(A, nt(A));
      }
    }
    for (const Vt of c) Vt.remove();
    for (i.push(...c.splice(0)); Me.length && !(Xt ||= performance.now() > Y); ) {
      const Vt = Me.pop();
      ge(Vt, l.get(Vt));
    }
    Xt && (ke = requestAnimationFrame(() => tt())), u.length && !te && (te = requestAnimationFrame(dt));
  }
  function et(w, E) {
    for (const F of cr(w, r, W, g))
      ht(F.index, F.x, w.top + F.dy, F.w, w.height - F.dy, E);
  }
  function tt(w = !1) {
    if (!Q || He) return;
    const E = window.innerHeight, F = window.scrollY, Y = F - n.offsetTop, ae = performance.now();
    if (Oe = { top: Y, vh: E }, F !== yt) {
      me = F > 0 && F < yt;
      const nt = Math.max(1, ae - re);
      se += (Math.abs(F - yt) / nt - se) * (1 - Math.exp(-nt / ib)), yt = ue = F, re = ae;
    } else ae - re >= Mo && (se = 0);
    d?.paint({
      rows: s,
      items: r,
      width: W,
      look: g,
      top: Y,
      upward: me,
      vh: E,
      whole: T,
      between: (nt, Rt) => Nn(s, nt, Rt)
    }), Pe(Y, E), J(Y, E);
    const pe = wt(Y, E), Me = pe ? Wc : me ? Al : Kc, We = pe ? Wc : me ? Kc : Al, rt = Nn(s, Y - E * Me, Y + E * (1 + We));
    if (rt) {
      if (F !== Le && (Le = F, ya = me ? Math.max(0, s[rt[0]].from - nb) : s[rt[0]].from), clearTimeout(Be), !w && se >= So && pe) {
        clearTimeout(lt), Be = setTimeout(tt, Mo);
        return;
      }
      se && mt(rt, E), Ge(rt, Y, w), kt(rt, E), se || mt(rt, E), De(Oe);
    }
  }
  const st = /* @__PURE__ */ new Map();
  function kt(w, E) {
    if (d || !a.readAhead || se < So) return;
    const F = me ? -1 : 1, Y = Math.min(se * hb, E * vb), ae = s[me ? w[0] : w[1]];
    for (let pe = (me ? w[0] : w[1]) + F; s[pe] && !(Math.abs(s[pe].top - ae.top) > Y); pe += F)
      for (let Me = s[pe].from; Me < s[pe].to; Me++) {
        const { s: We } = r[Me];
        if (st.has(We)) continue;
        const rt = new Image();
        rt.fetchPriority = "low", rt.src = xs(We), st.set(We, rt);
      }
    for (const [pe, Me] of st) {
      if (st.size <= gb) break;
      Me.complete || Me.removeAttribute("src"), st.delete(pe);
    }
  }
  let ft = -1;
  function it(w) {
    const E = w - w % bs;
    return r.slice(E, E + bs).flatMap((F) => to(g, F).map(({ s: Y }) => Y));
  }
  function mt(w, E) {
    if (d || !a.readAhead || g === "plain") return;
    const F = me ? w[0] : w[1];
    if (F === ft) return;
    ft = F;
    const Y = (nt) => {
      const [Rt, Xt] = Nn(s, Oe.top - E * nt, Oe.top + E * (1 + nt)) ?? w;
      return [Math.floor(s[Rt].from / bs), Math.ceil(s[Xt].to / bs)];
    }, [ae, pe] = Y(pb), Me = Y(mb), We = Math.floor(s[F].from / bs), rt = [];
    for (let nt = ae; nt < pe; nt++) {
      const Rt = (nt - We) * (me ? -1 : 1);
      rt.push({ k: nt, away: Rt < 0 ? -Rt * 2 : Rt, close: nt >= Me[0] && nt < Me[1] });
    }
    rt.sort((nt, Rt) => nt.away - Rt.away), rt.length = Math.min(rt.length, _b), m.ahead(rt.map(({ k: nt, close: Rt }) => ({ list: it(nt * bs), close: Rt })), se > 0);
  }
  function wt(w, E) {
    const F = d && Nn(s, w, w + E);
    if (!F) return !1;
    const Y = s[F[0]].from, ae = s[F[1]].to;
    let pe = 0;
    for (let Me = Y; Me < ae; Me++) d.has(r[Me].s) || pe++;
    return pe <= (ae - Y) * 0.1;
  }
  function Et(w = we()) {
    return W <= 0 || !Q ? !1 : T - (w + window.innerHeight) < Yc;
  }
  function Yt() {
    return a.readAhead && Q && W > 0 && !X() && r.length < eb;
  }
  function It() {
    Yt() ? At(!0) : d ? d.load() : Qt();
  }
  function Qt() {
    for (let w = 0; w < Uc; w++) Yn();
  }
  let $t = Promise.resolve();
  function At(w = !1) {
    return B || X() || Z || (B = !0, $t = Ca(w)), $t;
  }
  function nn(w) {
    typeof w.stacks == "number" ? (j = w.stacks, D = typeof w.total == "number" ? w.total : null, O = w.stacked ?? null) : typeof w.total == "number" && (j = w.total);
  }
  function Xn(w, E) {
    P === null && (b = w.parts ?? null), xe(w.photos), P = w.next, C = P === null, nn(w), Ee(X()), d?.spoil(), tt(), d?.load(), K({ loading: !E, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O });
  }
  async function Gt() {
    const w = H, E = V;
    let F = !1;
    K({ loading: !0, exhausted: !1 });
    try {
      const Y = await a.fetchPage(null);
      if (w !== H) return;
      const ae = [];
      Co(ae, Y.photos, 0, W, Y.next === null, g, E.order, E.beside, I);
      const pe = ae.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Me = Y.photos.slice(0, ae[pe < 0 ? ae.length - 1 : pe]?.to ?? 0);
      if (await Sn(Me, E.pictures), w !== H) return;
      qn(E.order, E.beside), Xn(Y, !1);
    } catch (Y) {
      if (F = !0, w !== H) return;
      qn(E.order, E.beside), K({ error: String(Y) });
    } finally {
      w === H && (B = !1, K({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O }), !F && !X() && Et() ? At() : F || It());
    }
  }
  function Sn(w, E) {
    const F = w.filter(({ s: Y }) => !d?.has(Y)).map(({ s: Y }) => {
      const ae = new Image();
      return E.push(ae), ae.fetchPriority = "high", ae.src = xs(Y), ae.decode().catch(() => {
      });
    });
    return d || F.push(m.ready(w.flatMap((Y) => to(g, Y).map(({ s: ae }) => ae)))), Promise.race([Promise.all(F), new Promise((Y) => setTimeout(Y, tb))]);
  }
  function qn(w, E) {
    V = null, Sa(), S = w, R = E;
    for (const [F, Y] of Array.from(l)) ge(F, Y);
    m.ahead([]), ft = -1, r.length = 0, p.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, Fe(), u.length = 0, h = 0, T = 0, jn = ka = null, P = null, j = null, D = null, O = null, C = !1, n.style.height = "0px", d?.spoil(), ue = 0, Q && window.scrollTo(0, 0);
  }
  async function Ca(w) {
    const E = H;
    let F = !1;
    K({ loading: !w, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O });
    try {
      do {
        const Y = await a.fetchPage(P);
        if (E !== H) return;
        Xn(Y, w);
      } while (!X() && Et());
    } catch (Y) {
      F = !0, E === H && K({ error: String(Y) });
    } finally {
      E === H && (B = !1, K({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O }), F || It());
    }
  }
  function ia() {
    p.length && (Zn(), x = On(p[0]), xe(p.splice(0)), Ee(X()), d?.spoil(), tt(), K({ count: r.length, exhausted: X() }), Et() ? At() : It());
  }
  const La = /* @__PURE__ */ new Set();
  let Vn = 0, ya = 0;
  function ss(w) {
    for (let E = 0; E < r.length; E++) {
      ya >= r.length && (ya = 0);
      const F = w(r[ya]);
      if (F) return F;
      ya++;
    }
    return null;
  }
  const Hs = () => ss(({ s: w }) => La.has(w) || d?.has(w) ? null : w);
  function Cr(w) {
    const E = /* @__PURE__ */ new Set(), F = ({ s: pe }) => !E.has(pe) && !d.asked(pe), Y = (pe) => F(pe) ? pe.s : null, ae = (pe) => to(g, pe).find(F)?.s;
    for (const pe of [Y, ae])
      for (let Me; E.size < w && (Me = ss(pe)); ) E.add(Me);
    return [...E];
  }
  async function Yn() {
    if (!a.readAhead || a.sparing || Vn >= Uc) return;
    Vn++;
    let w = 0;
    for (let E; Q && !B && w < 3 && (E = Hs()) !== null; ) {
      La.add(E);
      try {
        await (await fetch(xs(E), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, La.delete(E), await new Promise((F) => setTimeout(F, 1e3));
      }
    }
    Vn--;
  }
  let vr = 0;
  function gr() {
    Q && (ue = window.scrollY, !vr && (vr = requestAnimationFrame(() => {
      vr = 0;
      const w = we();
      tt(), Ut && qe(), Et(w) && At();
    })));
  }
  let jn = null;
  function pr() {
    const w = Nn(s, we(), we() + window.innerHeight), E = [];
    if (w)
      for (const F of s.slice(w[0], w[1] + 1))
        for (let Y = F.from; Y < F.to; Y++)
          E.push({ id: r[Y].id, at: Y, offset: F.top - we() });
    return E;
  }
  function Lr() {
    if (jn?.y === window.scrollY) return [jn.anchor];
    const w = pr(), E = w.filter((F) => F.offset >= n.offsetTop);
    return E.length ? E : w;
  }
  function xa(w, E = null) {
    Sa(), ka = fe = null;
    const F = E ?? pr(), Y = !d && !w && g === k;
    k = g;
    for (const [We, rt] of Array.from(l))
      Y && !rt.classList.contains("backed") ? $e.add(We) : ge(We, rt);
    s.length = 0, Fe(), u.length = 0, h = 0, T = 0, d?.spoil();
    const ae = F.find((We) => We.offset >= n.offsetTop) ?? F[0];
    let pe = jn && jn.y === window.scrollY ? jn.anchor : ae;
    if (w) {
      w();
      const We = new Map(r.flatMap((nt, Rt) => (nt.m ?? [nt]).map((Xt) => [Xt.id, Rt]))), rt = F.filter((nt) => We.has(nt.id)).map((nt) => ({ ...nt, at: We.get(nt.id), by: Math.abs(We.get(nt.id) - nt.at) }));
      pe = rt.reduce((nt, Rt) => Rt.by < nt.by ? Rt : nt, rt[0]);
    }
    Ee(X());
    const Me = pe && s.find((We) => We.to > pe.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - pe.offset), jn = { anchor: pe, y: window.scrollY }) : jn = null, tt(!0);
    for (const We of $e) ge(We, l.get(We));
    a.laid?.(), Et() && At();
  }
  let He = null, ka = null;
  const qs = () => Q && d !== null && wt(we(), window.innerHeight);
  function Nr(w, E) {
    const F = w.rows.find((Y) => Y.to > E.at) ?? w.rows[w.rows.length - 1];
    return w.middle = E.at < 0 ? 0 : F.top + F.height / 2, w;
  }
  function mr(w) {
    const E = -Ga(w), F = Nn(w.rows, E, E + window.innerHeight) ?? [0, 0], { from: Y } = w.rows[F[0]], { to: ae } = w.rows[F[1]];
    return (pe) => Z_(Jn(pe).rows, Y, ae);
  }
  function Jn(w) {
    let E = He.views.get(w);
    if (E) return E;
    E = w === He.began ? { rows: s, packed: h } : { rows: [] }, E.packed ??= Co(E.rows, r, 0, W, X(), g, S, R, w);
    const F = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: w, items: r, width: W, look: g, whole: F.top + F.height + kn }), He.views.set(w, Nr(E, He.anchor)), E;
  }
  function Ir() {
    const w = window.scrollY;
    if (!He && ka?.y === w) return ka.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const E = (n.offsetTop + window.innerHeight) / 2, [F] = Nn(s, we() + E, we() + E), Y = (pe) => Math.abs(pe.x + pe.w / 2 - W / 2), { index: ae } = cr(s[F], r, W, g).reduce((pe, Me) => Y(Me) < Y(pe) ? Me : pe);
    return { at: ae, y: s[F].top + s[F].height / 2 - we() };
  }
  function os(w) {
    const E = performance.now();
    if (!He) {
      const F = Ir(), Y = n.offsetTop;
      He = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: F,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Dr)
      }, He.a = Jn(I), clearTimeout(Be), clearTimeout(lt), cancelAnimationFrame(ke);
    }
    He.dragged = E - He.since < Xc, He.since = E, z = w, I = Ts(w);
  }
  const Ga = (w) => V_({
    middle: w.middle,
    y: He.anchor.y,
    whole: w.whole,
    head: He.head,
    foot: X() ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ls(w) {
    const E = He.dragged && w - He.since < Xc;
    let F = E ? z : I;
    if (He.b && !E) {
      const { a: { size: Y }, b: { size: ae } } = He;
      if (F > Math.min(Y, ae) && F < Math.max(Y, ae)) {
        const pe = mr(He.a);
        F = Hc(pe(I), pe(Y), pe(ae)) < 0.5 ? Y : ae;
      }
    }
    for (Object.assign(He, G_(He, F, Math.min(40, w - He.then), E), { then: w }); ; ) {
      if (!He.b) {
        const { size: ae, a: pe } = He;
        if (ae === pe.size) return 0;
        const Me = ae > pe.size ? Math.max(ae, F) : Math.min(ae, F), We = Bc(pe.size, Me, E ? mr(pe) : null);
        if (We === null) return 0;
        He.b = Jn(We);
      }
      const Y = Hc(He.size, He.a.size, He.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function Dr() {
    const w = performance.now(), E = window.innerHeight, F = window.scrollY;
    if (Math.abs(F - He.y) > E) {
      He.anchor = Ir();
      for (const Rt of He.views.values()) Nr(Rt, He.anchor);
      He.near = He.ahead = null;
    } else F !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (F - He.y) });
    He.y = F;
    const Y = ls(w), { a: ae } = He, pe = He.b ?? ae, Me = [ae, pe].map(Ga), We = (Rt) => Rt?.a === ae && Rt.b === pe && Rt.spans.every(([Xt, ra], da) => -Me[da] >= Xt && E - Me[da] <= ra);
    We(He.near) ? He.b && jr(E) : (He.near = We(He.ahead) ? He.ahead : Fr(ae, pe, E), He.ahead = null, Xa(He.near, E), Ys());
    const { near: rt } = He, nt = F - He.head;
    n.classList.add("zooming"), d.glide(rt, Me.map((Rt, Xt) => Rt + rt.down[Xt]), Y, { width: W, top: nt, vh: E }), _r(Me, Y, nt), !He.b && He.size === I && w - He.since > ub ? Hr() : He.frame = requestAnimationFrame(Dr);
  }
  function Fr(w, E, F) {
    const Y = F * 0.4, ae = [w, E].map(Ga).map((We) => [-We - Y, F - We + Y]), pe = J_(w, E, ae[0], ae[1]), Me = Br(E, 1, pe);
    return w !== E && Me.push(...Br(w, 0, pe)), { a: w, b: E, near: pe, items: r, look: g, down: ae.map(([We]) => We), spans: ae, signs: Me };
  }
  function Xa(w, E) {
    const [{ down: F }, Y] = [w, E / 2 + E * 0.4], ae = [];
    for (const { index: pe, a: Me, b: We } of w.near)
      ei(Math.max(Me.w, Me.h, We.w, We.h) * devicePixelRatio) && ae.push({ s: r[pe].s, away: Math.abs(We.y + We.h / 2 - F[1] - Y) });
    fe = null, d.want(ae.sort((pe, Me) => pe.away - Me.away).map(({ s: pe }) => pe));
  }
  function jr(w) {
    if (He.ahead) return;
    const { a: E, b: F } = He, Y = F.size > E.size ? 1 / 0 : 0;
    let ae = !1;
    const pe = mr(F), Me = Bc(F.size, Y, (We) => He.views.has(We) ? pe(We) : ae ? Y : (ae = !0, pe(We)));
    Me !== null && !ae && (He.ahead = Fr(F, Jn(Me), w));
  }
  function Ys() {
    for (const { el: w } of He.signs) w.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: w }) => w));
  }
  function Br(w, E, F) {
    const Y = /* @__PURE__ */ new Map();
    for (const rt of F)
      (E ? rt.only >= 0 : rt.only < 0) && Y.set(rt.index, rt);
    const ae = [];
    if (!Y.size) return ae;
    const pe = Math.max(...Y.keys()), Me = Math.min(...Y.keys()), We = w.rows.filter((rt) => rt.to > Me && rt.from <= pe);
    for (const rt of We.flatMap((nt) => wl(nt, r, W, g))) {
      const nt = Y.get(rt.at);
      if (!nt) continue;
      const Rt = a.makeHead();
      Rt.classList.add("adrift"), ye(Rt, rt);
      const Xt = E ? nt.b : nt.a;
      rt.part && (Rt.style.width = rt.w + "px"), ae.push({ el: Rt, box: nt, right: rt.x - Xt.x, down: rt.top - Xt.top });
    }
    return ae;
  }
  function _r(w, E, F) {
    for (const { el: Y, box: ae, right: pe, down: Me } of He.signs) {
      const We = ae.a.top + w[0], rt = ae.a.x + (ae.b.x - ae.a.x) * E + pe, nt = We + (ae.b.top + w[1] - We) * E + Me + F;
      Y.style.transform = "translate(" + rt.toFixed(2) + "px," + nt.toFixed(2) + "px)", ae.only && (Y.style.opacity = X_(ae.only, E).toFixed(3));
    }
  }
  function Sa() {
    if (He) {
      cancelAnimationFrame(He.frame);
      for (const { el: w } of He.signs) w.remove();
      He = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Hr() {
    const { a: w, anchor: E } = He, F = Math.round(He.head - Ga(w));
    if (Sa(), w.rows !== s) {
      for (const [Y, ae] of Array.from(l)) ge(Y, ae);
      Fe(), u.length = 0, s.length = 0;
      for (const Y of w.rows) {
        s.push(Y);
        for (const ae of wl(Y, r, W, g)) o.push(ae);
      }
      h = w.packed, T = w.whole, Ee(X());
    }
    if (jn = null, !Q) {
      ue = F;
      return;
    }
    window.scrollY !== F && window.scrollTo(0, F), yt = ue = window.scrollY, re = performance.now(), se = 0, ka = { anchor: E, y: window.scrollY }, tt(), a.laid?.(), Et() && At();
  }
  function Zn() {
    He && (He.a = Jn(I), Hr());
  }
  async function br() {
    const w = ++H;
    B = !0, K({ loading: !0 });
    const E = () => {
      if (!a.readAhead) return r.length;
      const We = Nn(s, we(), we() + window.innerHeight * (1 + Al));
      return We ? s[We[1]].to : 0;
    }, F = [], Y = /* @__PURE__ */ new Map(), ae = () => {
      if (!Z || window.scrollY <= 0) return F.length >= E();
      const We = Lr(), rt = We.filter((nt) => Y.has(nt.id)).map((nt) => Y.get(nt.id));
      return rt.length * 2 > We.length && F.length >= Math.max(...rt) + 2 * pr().length;
    };
    let pe = null, Me = !1;
    try {
      do {
        const rt = await a.fetchPage(pe);
        if (w !== H) return;
        pe === null && (b = rt.parts ?? null);
        for (const nt of rt.photos) {
          if (Z) for (const Rt of nt.m ?? [nt]) Y.set(Rt.id, F.length);
          F.push(nt);
        }
        pe = rt.next, nn(rt);
      } while (pe !== null && !ae());
      const We = Z ? Lr() : null;
      Z = !1, B = !1, P = pe, C = pe === null, xa(() => {
        r.length = 0, p.length = 0, xe(F);
      }, We);
    } catch (We) {
      Me = !0, w === H && K({ error: String(We) });
    } finally {
      w === H && (Me && (B = !1), K({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O }), Me || It());
    }
  }
  function Va() {
    if (!Q) return;
    const w = n.clientWidth;
    w === W || w <= 0 || (W = w, xa());
  }
  let Ja = !1, Ut = null, Qn = 0, Ln = null, ca = !1;
  function ne(w, E) {
    const F = n.getBoundingClientRect();
    return { x: w - F.left, y: E - F.top };
  }
  function ze(w) {
    Ln || (Ln = document.createElement("div"), Ln.className = "marquee", n.appendChild(Ln)), Ln.hidden = !1, Ln.style.width = w.right - w.left + "px", Ln.style.height = w.bottom - w.top + "px", Ln.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function qe() {
    if (!Ut) return;
    const { x: w, y: E } = ne(Ut.cx, Ut.cy);
    if (!Ut.live) {
      if (Math.abs(w - Ut.ax) < Gc && Math.abs(E - Ut.ay) < Gc) return;
      Ut.live = !0, a.sweepStart(Ut.index === null ? null : r[Ut.index], Ut.index);
    }
    const F = {
      left: Math.min(Ut.ax, w),
      right: Math.max(Ut.ax, w),
      top: Math.min(Ut.ay, E),
      bottom: Math.max(Ut.ay, E)
    };
    ze(F), a.sweepMove(yl(s, r, W, F, g).map((Y) => r[Y]));
  }
  function Tt(w) {
    if (Zn(), ca = !1, !Ja || w.button !== 0 || w.shiftKey) return;
    const { x: E, y: F } = ne(w.clientX, w.clientY), ae = yl(s, r, W, { left: E, top: F, right: E, bottom: F }, g);
    Ut = {
      ax: E,
      ay: F,
      cx: w.clientX,
      cy: w.clientY,
      index: ae.length ? ae[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ot), window.addEventListener("pointerup", Ht), window.addEventListener("pointercancel", Ht);
  }
  function Ot(w) {
    Ut && (Ut.cx = w.clientX, Ut.cy = w.clientY, !Qn && (Qn = requestAnimationFrame(() => {
      Qn = 0, qe();
    })));
  }
  function Ht(w) {
    if (!Ut) return;
    window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Ht), window.removeEventListener("pointercancel", Ht), cancelAnimationFrame(Qn), Qn = 0, Ut.cx = w.clientX, Ut.cy = w.clientY, qe();
    const E = Ut.live;
    Ut = null, Ln && (Ln.hidden = !0), E && (ca = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Tt);
  function an(w) {
    const E = w.target.closest(".tile");
    if (E || !d) return E;
    const { x: F, y: Y } = ne(w.clientX, w.clientY), [ae] = yl(s, r, W, { left: F, top: Y, right: F, bottom: Y }, g);
    return ae === void 0 ? null : (tt(!0), l.get(ae) ?? null);
  }
  function Bn(w) {
    if (ca) {
      ca = !1;
      return;
    }
    const E = w.target.closest(".day");
    if (E) {
      a.head(o[Number(E.dataset.head)], w);
      return;
    }
    const F = an(w);
    if (!F || !n.contains(F)) return;
    const Y = Number(F.dataset.index), ae = r[Y];
    ae && a.activate && a.activate(ae, w, F, Y);
  }
  n.addEventListener("click", Bn);
  let Za = null;
  const wr = matchMedia("(prefers-reduced-motion: reduce)");
  function $n(w) {
    const E = gn.get(w.target.closest(".tile"));
    for (const Y of E?.cards ?? []) Y.classList.remove("prompt");
    const F = w.type === "pointerover" && w.pointerType === "mouse" && !wr.matches ? E?.deck : null;
    F !== Za && (Za?.open(!1), F?.open(!0), Za = F);
  }
  n.addEventListener("pointerover", $n), n.addEventListener("pointerleave", $n);
  const rn = new MutationObserver(m.redraw);
  rn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function dn(w) {
    const E = a.menu && an(w);
    if (!E) return;
    const F = Number(E.dataset.index);
    r[F] && a.menu(r[F], w, E, F);
  }
  n.addEventListener("contextmenu", dn), window.addEventListener("scroll", gr, { passive: !0 });
  let Mn = 0;
  const Qa = new ResizeObserver(() => {
    clearTimeout(Mn), Mn = setTimeout(Va, 100);
  });
  Qa.observe(n);
  const is = new IntersectionObserver(
    (w) => {
      Q && w.some((E) => E.isIntersecting) && At();
    },
    { rootMargin: "0px 0px " + Yc + "px 0px" }
  );
  is.observe(t);
  let cs = 3, us = 0;
  function ua() {
    !a.readAhead || a.sparing || cs-- <= 0 || (fe = null, d = I_(n, {
      next: (w) => Q ? Cr(w) : [],
      colour: je,
      arrived: () => {
        d.freshen() && tt();
      },
      idle: Qt,
      lost: () => {
        d = null, Sa(), xa(), It(), us = setTimeout(() => {
          ua(), It();
        }, sb);
      }
    }));
  }
  return W = n.clientWidth, At(), ua(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, E = !1) {
      H++, Z = !1;
      for (const F of V?.pictures ?? []) F.complete || F.removeAttribute("src");
      if (a.readAhead && r.length) {
        V = { order: w, beside: E, pictures: [] }, B = !0, $t = Gt();
        return;
      }
      B = !1, qn(w, E), tt(), At();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const E = typeof w == "number" ? w : null;
      E !== j && (j = E, le(), K({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, E] of vt) a.fillHead(E, o[w], _e(o[w].at));
      if (a.fill)
        for (const [w, E] of l)
          a.fill(E, r[w]), pt(E);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, E = z, F = S, Y = R) {
      V && (Object.assign(V, { order: F, beside: Y }), [F, Y] = [S, R]);
      const ae = w === g && F === S && Y === R;
      if (!(ae && E === z)) {
        if (ae && (He || qs())) {
          os(E);
          return;
        }
        g = w, z = E, I = Ts(E), S = F, R = Y, W = n.clientWidth, xa(), It();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== Q && (Q = w, Zn(), clearTimeout(lt), w && (window.scrollTo(0, ue), Va(), tt(!0), q ? this.refresh() : Et() ? At() : It()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !Q, q ? Promise.resolve() : (V ? this.reset(V.order, V.beside) : $t = br(), $t);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return Z = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const E = (Y) => Y.id === w || Y.m?.some((ae) => ae.id === w);
      let F = 0;
      for (; ; ) {
        for (; F < r.length; F++) if (E(r[F])) return F;
        if (p.length) {
          ia();
          continue;
        }
        if (C) return -1;
        const Y = r.length;
        if (await At(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      He && (Zn(), tt(!0));
      const E = l.get(w);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), cb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Zn(); w >= h && !X(); ) {
        const ae = h;
        if (await At(), h === ae) break;
      }
      const E = s.find((ae) => ae.to > w);
      if (!E) return null;
      const F = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + E.top - F)), tt(!0);
      const Y = l.get(w);
      return Y ? { item: r[w], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Zn,
    unfold: ia,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Ja = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const E = H, F = Or(r, w, S);
      let Y = w;
      for (; !Ql(r, Y, S); ) Y--;
      for (; ; ) {
        const ae = _e(Y), pe = r.length;
        if (X() || Y + ae.length < pe - Ri) return { from: Y, day: F, items: ae };
        if (await At(), E !== H || r.length === pe) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, E) {
      return r.slice(Math.min(w, E), Math.max(w, E) + 1);
    },
    destroy() {
      H++, Q = !1, n.removeEventListener("click", Bn), n.removeEventListener("pointerover", $n), n.removeEventListener("pointerleave", $n), rn.disconnect(), m.destroy(), n.removeEventListener("contextmenu", dn), clearTimeout(lt), n.removeEventListener("pointerdown", Tt), window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Ht), window.removeEventListener("pointercancel", Ht), window.removeEventListener("scroll", gr), Qa.disconnect(), is.disconnect(), clearTimeout(Mn), clearTimeout(Be), clearTimeout(us), cancelAnimationFrame(ke), cancelAnimationFrame(te), Sa(), d?.destroy(), cancelAnimationFrame(Qn), Ln?.remove();
    }
  };
}
var kb = /* @__PURE__ */ M("<small> </small>"), Sb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Mb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Qc(n, t) {
  Lt(t, !0);
  let a = oe(t, "key", 3, ""), r = oe(t, "grouped", 3, ""), s = oe(t, "total", 3, null), o = oe(t, "triage", 3, !1), l = oe(t, "look", 3, "plain"), i = oe(t, "tall", 3, Bs), c = oe(t, "active", 3, !0), u = oe(t, "dated", 3, null), d = oe(t, "dates", 3, "above"), m = oe(t, "excludedDirs", 19, () => []), h = oe(t, "selecting", 3, !1), p = oe(t, "selectedKeys", 19, () => []), x = oe(t, "onActivate", 3, () => {
  }), b = oe(t, "onMenu", 3, null), g = oe(t, "onDay", 3, () => {
  }), k = oe(t, "onOverride", 3, async () => null), S = oe(t, "onExcludeFolder", 3, () => {
  }), R = oe(t, "onState", 3, () => {
  }), z = oe(t, "onSweepStart", 3, () => {
  }), I = oe(t, "onSweepMove", 3, () => {
  }), T = oe(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ $(null), j = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(null), O = null, C = "", B = "";
  const W = /* @__PURE__ */ U(() => new Set(p())), H = { null: "exclude", exclude: "include", include: "clear" };
  function te(J) {
    const ye = J.toLowerCase().startsWith(Ns.toLowerCase()) ? J.slice(Ns.length + 1) : J;
    return ye.length > 64 ? "…" + ye.slice(-64) : ye;
  }
  function K(J) {
    const ye = document.createElement("div");
    ye.className = "tile-path", J.appendChild(ye);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", J.appendChild(Fe);
    const _e = document.createElement("button");
    _e.className = "dirchip", _e.type = "button", _e.textContent = "Exclude folder", J.appendChild(_e);
  }
  function Q(J, ye) {
    const Fe = J.querySelector(".tile-path");
    Fe && (Fe.textContent = ye.p ? te(ye.p) : "");
    const _e = J.querySelector(".dirchip");
    if (_e) {
      const $e = md(ye.p ?? ""), ie = $e !== "" && Ti(m(), $e);
      _e.hidden = $e === "", _e.disabled = ie, _e.dataset.state = ie ? "exclude" : "none", _e.title = ie ? `Already excluded: ${$e}` : `Exclude everything in ${$e}, subfolders too`;
    }
    const Le = J.querySelector(".chip");
    Le && (Le.dataset.state = ye.o || "none", Le.textContent = ye.o === "exclude" ? "Excluded" : ye.o === "include" ? "Kept" : "Exclude this file", Le.title = ye.o === "exclude" ? "You excluded this file. Click to keep it" : ye.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ue = /* @__PURE__ */ U(() => d() === "off" ? null : u()), me = /* @__PURE__ */ U(() => d() === "beside"), q = i_();
  let V = !0, Z = !1;
  function X() {
    if (V && e(P).clientWidth > 0) {
      const J = Ts(i());
      q.update(O.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), Z, e(ue), e(me), J), V = !1;
    }
    return q;
  }
  const xe = (J) => c() ? X().dayAt(J) : void 0;
  let Ee = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    V = !0, e(ue) && requestIdleCallback(() => {
      e(P) && e(ue) && _(Ee, X() && Z ? q.months() : []);
    });
  }
  let le = null;
  function we(J) {
    const ye = J.target.closest(".tile");
    if (!ye || J.ctrlKey || J.altKey || J.metaKey) return;
    const Fe = Number(ye.dataset.index);
    if (J.key === "Tab" && J.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (J.key === "Enter" || J.key === " " && h()) {
      J.preventDefault(), J.repeat || x()(O.at(Fe).item, ye, Fe, J.shiftKey);
      return;
    }
    const _e = X().step(Fe, J.key, window.innerHeight - e(P).offsetTop, le);
    _e && (J.preventDefault(), le = _e.goal, _e.at !== Fe && Ke(_e.at));
  }
  async function Ke(J) {
    ge(J), O.at(J).tile || await O.walkTo(J), O.focus(J);
  }
  function ge(J) {
    const { top: ye, height: Fe, lead: _e } = q.rowOf(J), Le = ye - _e, $e = Fe + _e, ie = h() ? 78 : 14, ke = Le + $e + e(P).offsetTop + ie - window.innerHeight;
    window.scrollY > Le ? window.scrollTo(0, Le) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function Re() {
    O.finishZoom();
    const J = X().firstBelow(window.scrollY);
    J >= 0 && Ke(J);
  }
  function ce(J) {
    const ye = J.target.closest(".tile"), Fe = ye && O.at(Number(ye.dataset.index)).item;
    if (!Fe) return;
    const _e = Fe.d ? ir(Fe.d) : "No date";
    ye.setAttribute("role", "button"), ye.setAttribute("aria-label", Fe.n > 1 ? `${_e}, stack of ${Fe.n}` : _e);
  }
  function Se() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", Re), e(P).addEventListener("keydown", we), e(P).addEventListener("pointerdown", () => le = null), e(P).addEventListener("focusin", ce);
  }
  function Je(J) {
    const ye = document.createElement("span");
    ye.className = "tick", J.appendChild(ye);
  }
  function at(J, ye) {
    J.dataset.selected = e(W).has(Vo(ye)) ? "on" : "off";
  }
  function Te() {
    const J = document.createElement("div");
    J.className = "day", J.setAttribute("role", "heading"), J.setAttribute("aria-level", "2");
    const ye = document.createElement("button");
    ye.type = "button", ye.className = "day-name", ye.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, J.append(ye, Fe), J;
  }
  function Ae(J, ye, Fe, _e) {
    const Le = $h(ye, Fe);
    J.replaceChildren(...["date", "weekday", "month", "year"].map(($e) => {
      const ie = document.createElement("span");
      return ie.className = $e, ie.textContent = Le[$e], ie;
    })), J.classList.toggle("first", Fe), J.classList.toggle("leads", _e);
  }
  let Ve = /* @__PURE__ */ $(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ $(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ut(J, ye) {
    const Fe = e(Ye).find(($e) => $e.t === ye), _e = document.createElement("strong");
    _e.textContent = Fe?.title ?? "";
    const Le = document.createElement("span");
    Le.textContent = Fe?.about ?? "", J.replaceChildren(_e, ` ${Fe?.photos.toLocaleString() ?? ""}`, Le), J.title = "";
  }
  function ot(J, { day: ye, month: Fe, w: _e, beside: Le, leads: $e, part: ie = 0 }, ke) {
    J.classList.toggle("beside", Le === !0), J.classList.toggle("part", ie > 0);
    const [Be, Ge] = J.children;
    if (Be.disabled = ie > 0, ie) return ut(Be, ie);
    Le ? Ae(Be, ye, Fe, $e) : Be.replaceChildren(...ev(ye, Fe, _e).flatMap(([kt, ft], it) => {
      const mt = document.createElement("strong");
      return mt.textContent = kt, [it ? " · " : "", mt, ft && " " + ft];
    }));
    const et = ye ? ir(ye) : "No date";
    Be.title = h() || !ye ? "" : `See only ${et}`;
    const tt = h() ? ke.filter((kt) => e(W).has(Vo(kt))).length : 0, st = tt ? tt === ke.length ? "all" : "some" : "none";
    Ge.dataset.state = st, Ge.title = st === "all" ? "Deselect the whole day" : "Select the whole day", Ge.setAttribute("aria-label", `Select the whole day, ${et}`), Ge.setAttribute("aria-pressed", st === "some" ? "mixed" : String(st === "all"));
  }
  hn(() => (O = xb(e(P), e(j), {
    fetchPage: (J) => t.fetchPage(J),
    thumbHash: Si,
    average: Wv,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? K : Je,
    fill: o() ? Q : at,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(ue)),
    beside: fn(() => e(me)),
    folded: (J, ye) => {
      _(Ve, J, !0), _(Ye, ye ?? []);
    },
    makeHead: Te,
    fillHead: ot,
    head: ({ day: J, at: ye, part: Fe }, _e) => {
      !Fe && _e.target.closest(".day-all, .day-name") && g()(J, ye);
    },
    laid: de,
    menu: b() ? (J, ye, Fe, _e) => {
      ye.preventDefault(), b()(J, Fe, _e, ye.clientX, ye.clientY);
    } : null,
    onState: (J) => {
      Z = J.exhausted ?? Z, de(), R()(J);
    },
    sweepStart: (J, ye) => z()(J, ye),
    sweepMove: (J) => I()(J),
    sweepEnd: () => T()(),
    activate: async (J, ye, Fe, _e) => {
      if (ye.target.closest(".dirchip")) {
        S()(J);
        return;
      }
      if (!ye.target.closest(".chip")) {
        x()(J, Fe, _e, ye.shiftKey);
        return;
      }
      const Le = H[J.o ?? "null"];
      J.o = await k()(J, Le), Q(Fe, J);
    }
  }), C = a(), B = r(), O.setSweeping(h()), O.setActive(c()), o() || Se(), () => O?.destroy())), Pt(() => {
    O?.setSweeping(h());
  }), Pt(() => {
    const J = a(), ye = r(), Fe = s(), _e = c(), Le = l(), $e = i(), ie = e(ue), ke = e(me);
    O && (O.setActive(_e), _e && (V = !0, J !== C ? (C = J, _(Ee, []), O.setLook(Le, $e), O.reset(ie, ke)) : (O.setLook(Le, $e, ie, ke), ye !== B && O.regroup()), B = ye, Fe !== null && O.setTotal(Fe)));
  });
  function Mt() {
    O?.finishZoom();
  }
  function Ne(J) {
    return O?.walkTo(J);
  }
  function Ze() {
    return O?.refresh();
  }
  function fe(J) {
    return O?.at(J);
  }
  function be(J) {
    O?.focus(J);
  }
  async function Pe(J) {
    return await O?.indexOf(J) ?? -1;
  }
  function Ue(J) {
    O?.flash(J);
  }
  function lt(J, ye) {
    return O?.itemsBetween(J, ye) ?? [];
  }
  async function ct(J) {
    return await O?.dayAround(J) ?? { from: J, day: null, items: [] };
  }
  let yt = "";
  Pt(() => {
    const J = m().join(`
`);
    !O || J === yt || (yt = J, O.refill());
  });
  let re = null, se = !1;
  Pt(() => {
    const J = p(), ye = h();
    !O || J === re && ye === se || (re = J, se = ye, O.refill());
  });
  var Oe = {
    finishZoom: Mt,
    walkTo: Ne,
    refresh: Ze,
    tileAt: fe,
    focusTile: be,
    indexOf: Pe,
    flash: Ue,
    itemsBetween: lt,
    dayAround: ct
  }, De = Mb();
  zt("resize", ln, () => V = !0);
  var ht = Qe(De);
  {
    var pt = (J) => {
      {
        let ye = /* @__PURE__ */ U(() => !c());
        v_(J, {
          dayAt: xe,
          get months() {
            return e(Ee);
          },
          get hidden() {
            return e(ye);
          }
        });
      }
    };
    G(ht, (J) => {
      e(ue) && J(pt);
    });
  }
  var je = v(ht, 2);
  Dn(je, (J) => _(D, J), () => e(D));
  var Ie = v(je, 2);
  let dt;
  var vt = f(Ie);
  Dn(vt, (J) => _(j, J), () => e(j)), Dn(Ie, (J) => _(P, J), () => e(P));
  var xt = v(Ie, 2);
  {
    var gt = (J) => {
      const ye = /* @__PURE__ */ U(() => e(Ye).find((st) => st.t === e(Ve))), Fe = /* @__PURE__ */ U(() => e(Ye).filter((st) => st.t > e(Ve)));
      var _e = Sb(), Le = f(_e), $e = f(Le), ie = v($e), ke = f(ie), Be = v(Le, 2), Ge = f(Be), et = v(Be, 2);
      {
        var tt = (st) => {
          var kt = kb(), ft = f(kt);
          L((it) => N(ft, `Then ${it ?? ""}`), [
            () => e(Fe).map((it) => `${it.photos.toLocaleString()} ${it.title.toLowerCase()}`).join(", ")
          ]), y(st, kt);
        };
        G(et, (st) => {
          e(Fe).length && st(tt);
        });
      }
      L(
        (st, kt) => {
          N($e, `Show ${st ?? ""} more: `), N(ke, kt), N(Ge, e(ye)?.about);
        },
        [
          () => e(ye)?.photos.toLocaleString(),
          () => e(ye)?.title.toLowerCase()
        ]
      ), ee("click", Le, () => O.unfold()), y(J, _e);
    };
    G(xt, (J) => {
      e(Ve) !== null && c() && J(gt);
    });
  }
  return L(() => {
    ve(je, "hidden", !c()), dt = Xe(Ie, 1, "canvas", null, dt, { selecting: h() }), ve(Ie, "hidden", !c());
  }), y(n, De), Nt(Oe);
}
jt(["click"]);
const jd = "photos.stack", $c = { on: !0, level: null };
function Eb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...$c };
  }
  return t === null || typeof t != "object" ? { ...$c } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Tb() {
  return Eb(localStorage.getItem(jd));
}
function eu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(jd, JSON.stringify(a)), a;
}
function Ab(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Rl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Rb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Pb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), zb = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ob = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Cb = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Lb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Nb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Ib = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Db = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Fb(n, t) {
  Lt(t, !0);
  let a = oe(t, "rows", 19, () => []), r = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), o = oe(t, "picked", 3, null), l = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(x) {
    const b = t.screen.id === 0 && r().find((g) => g.predicate === x.key)?.term;
    return b ? Ko(b) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : _d(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = na(), h = Qe(m);
  {
    var p = (x) => {
      var b = Db(), g = f(b), k = f(g), S = f(k);
      {
        var R = (D) => {
          var O = Rb();
          y(D, O);
        };
        G(S, (D) => {
          e(i) && D(R);
        });
      }
      var z = v(S), I = f(z), T = v(z, 3);
      {
        var P = (D) => {
          var O = Pb(), C = f(O);
          L(() => N(C, t.screen.heading[1])), y(D, O);
        };
        G(T, (D) => {
          t.screen.heading[1] && D(P);
        });
      }
      var j = v(g);
      St(j, 21, a, Ta, (D, O, C) => {
        const B = /* @__PURE__ */ U(() => e(u).get(e(O).key));
        var W = Ib();
        let H;
        var te = f(W);
        {
          var K = (ge) => {
            const Re = /* @__PURE__ */ U(() => l().has(e(O).key));
            var ce = Ob(), Se = f(ce);
            let Je;
            var at = f(Se);
            {
              var Te = (Ae) => {
                var Ve = zb();
                y(Ae, Ve);
              };
              G(at, (Ae) => {
                e(Re) && Ae(Te);
              });
            }
            L(
              (Ae) => {
                Je = Xe(Se, 1, "check svelte-1v3p82v", null, Je, { on: e(Re) }), ve(Se, "aria-checked", e(Re)), ve(Se, "aria-label", `Tick ${Ae ?? ""}`);
              },
              [() => c(e(O))]
            ), ee("click", Se, (Ae) => {
              Ae.stopPropagation(), t.oncheck(e(O), C, Ae.shiftKey);
            }), y(ge, ce);
          };
          G(te, (ge) => {
            e(i) && ge(K);
          });
        }
        var Q = v(te), ue = f(Q), me = f(ue);
        {
          var q = (ge) => {
            var Re = Cb(), ce = f(Re);
            L(() => {
              ve(Re, "aria-label", d[e(B)]), ve(ce, "d", e(B) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ge, Re);
          };
          G(me, (ge) => {
            e(B) && ge(q);
          });
        }
        var V = v(ue, 2);
        {
          var Z = (ge) => {
            var Re = Lb(), ce = f(Re);
            L(
              (Se) => {
                ve(Re, "aria-pressed", o() === e(O).key), N(ce, Se);
              },
              [() => c(e(O))]
            ), y(ge, Re);
          }, X = (ge) => {
            var Re = un();
            L((ce) => N(Re, ce), [() => c(e(O))]), y(ge, Re);
          };
          G(V, (ge) => {
            t.screen.sheet !== !1 ? ge(Z) : ge(X, -1);
          });
        }
        var xe = v(Q), Ee = f(xe), de = v(xe), le = f(de), we = v(de);
        {
          var Ke = (ge) => {
            var Re = Nb(), ce = f(Re);
            L(() => N(ce, e(O).detail ?? "")), y(ge, Re);
          };
          G(we, (ge) => {
            t.screen.heading[1] && ge(Ke);
          });
        }
        L(
          (ge, Re) => {
            H = Xe(W, 1, "svelte-1v3p82v", null, H, {
              picked: o() === e(O).key,
              clickable: t.screen.sheet !== !1
            }), Xe(ue, 1, `mark ${e(B) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ue, "title", d[e(B)] ?? ""), N(Ee, ge), N(le, Re);
          },
          [() => bt(e(O).paths), () => Hn(e(O).bytes)]
        ), ee("click", W, () => t.onpick(e(O))), y(D, W);
      }), L(() => N(I, t.screen.heading[0] ?? "")), y(x, b);
    };
    G(h, (x) => {
      a().length && x(p);
    });
  }
  y(n, m), Nt();
}
jt(["click"]);
var jb = /* @__PURE__ */ Fn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Bb = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), Hb = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), qb = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function tu(n, t) {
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
  var u = qb();
  let d;
  var m = f(u);
  {
    var h = (R) => {
      var z = jb();
      y(R, z);
    };
    G(m, (R) => {
      a() && R(h);
    });
  }
  var p = v(m, 2), x = f(p), b = v(p, 2);
  {
    var g = (R) => {
      var z = Bb(), I = f(z);
      L(() => N(I, r().label)), ee("click", z, () => {
        r().run(), s()();
      }), y(R, z);
    };
    G(b, (R) => {
      r() && R(g);
    });
  }
  var k = v(b, 2);
  {
    var S = (R) => {
      var z = Hb();
      ee("click", z, () => s()()), y(R, z);
    };
    G(k, (R) => {
      a() && R(S);
    });
  }
  wn(u, (R) => yn?.(R)), L(() => {
    d = Xe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), N(x, t.text);
  }), zt("pointerenter", u, i), zt("pointerleave", u, c), ee("focusin", u, i), ee("focusout", u, c), Oa(1, u, () => Wo, () => ({ duration: 180 })), Oa(2, u, () => Wo, () => ({ duration: 120 })), y(n, u), Nt();
}
jt(["focusin", "focusout", "click"]);
var Yb = /* @__PURE__ */ Fn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Ub = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), Wb = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), Kb = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Gb = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Xb = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Vb = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Jb = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Zb = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Qb = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), $b = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function ew(n, t) {
  Lt(t, !0);
  let a = oe(t, "version", 3, 0), r = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), o = oe(t, "busy", 3, !1), l = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const S = await t.onload(k), R = new Map(e(l)), z = new Set(e(u));
    S ? (R.set(k, S), z.delete(k)) : z.add(k), _(l, R, !0), _(u, z, !0), _(c, new Set([...e(c)].filter((I) => I !== k)), !0);
  }
  function m(k) {
    if (e(i).has(k)) {
      _(i, new Set([...e(i)].filter((S) => S !== k)), !0);
      return;
    }
    _(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  Pt(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(t.root) || _(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const p = /* @__PURE__ */ U(() => {
    const k = [], S = (T, P, j, D, O, C) => {
      const B = e(l).get(T), W = e(i).has(T);
      if (k.push({
        key: T,
        name: P,
        depth: j,
        paths: D,
        bytes: O,
        deeper: C,
        expanded: W,
        here: B?.here ?? null,
        truncated: !!B?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ti(r(), T)
      }), !(!W || !B))
        for (const H of B.children)
          S(H.path, H.name, j + 1, H.paths, H.bytes, H.deeper);
    }, R = e(l).get(t.root), z = R ? R.children.reduce((T, P) => T + P.paths, 0) + R.here.paths : 0, I = R ? R.children.reduce((T, P) => T + P.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, z, I, !0), k;
  }), x = 8;
  var b = $b(), g = v(f(b), 2);
  St(g, 17, () => e(p), (k) => k.key, (k, S) => {
    var R = Qb(), z = Qe(R);
    let I;
    var T = f(z);
    let P;
    var j = v(T, 2);
    {
      var D = (de) => {
        var le = Ub(), we = f(le);
        {
          var Ke = (Re) => {
            var ce = un("…");
            y(Re, ce);
          }, ge = (Re) => {
            var ce = Yb(), Se = f(ce);
            L(() => ve(Se, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Re, ce);
          };
          G(we, (Re) => {
            e(S).loading ? Re(Ke) : Re(ge, -1);
          });
        }
        L(() => {
          ve(le, "aria-expanded", e(S).expanded), ve(le, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(le, "title", e(S).expanded ? "Close" : "Open");
        }), ee("click", le, () => m(e(S).key)), y(de, le);
      }, O = (de) => {
        var le = Wb();
        y(de, le);
      };
      G(j, (de) => {
        e(S).deeper ? de(D) : de(O, -1);
      });
    }
    var C = v(j, 2);
    {
      var B = (de) => {
        var le = Kb(), we = f(le);
        L(() => N(we, e(S).key)), y(de, le);
      }, W = (de) => {
        var le = Gb(), we = f(le);
        L(() => {
          ve(le, "title", `Show the kept files in ${e(S).key ?? ""}`), N(we, e(S).name);
        }), ee("click", le, () => t.onpick(e(S))), y(de, le);
      };
      G(C, (de) => {
        e(S).depth === 0 ? de(B) : de(W, -1);
      });
    }
    var H = v(C, 2), te = f(H), K = v(H, 2), Q = f(K), ue = v(K, 2), me = f(ue);
    {
      var q = (de) => {
        var le = Xb();
        L(() => {
          le.disabled = o() || e(S).excluded, ve(le, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(le, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), ee("click", le, () => t.onexclude(e(S))), y(de, le);
      };
      G(me, (de) => {
        e(S).depth > 0 && de(q);
      });
    }
    var V = v(z, 2);
    {
      var Z = (de) => {
        var le = Vb();
        let we;
        L((Ke) => we = qt(le, "", we, Ke), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), y(de, le);
      }, X = (de) => {
        var le = Jb();
        let we;
        var Ke = f(le);
        L(
          (ge, Re, ce) => {
            we = qt(le, "", we, ge), N(Ke, `${Re ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
            }),
            () => bt(e(S).here.paths),
            () => Hn(e(S).here.bytes)
          ]
        ), y(de, le);
      };
      G(V, (de) => {
        e(S).expanded && e(S).failed ? de(Z) : e(S).expanded && e(S).here && e(S).here.paths > 0 && de(X, 1);
      });
    }
    var xe = v(V, 2);
    {
      var Ee = (de) => {
        var le = Zb();
        let we;
        L((Ke) => we = qt(le, "", we, Ke), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), y(de, le);
      };
      G(xe, (de) => {
        e(S).truncated && de(Ee);
      });
    }
    L(
      (de, le, we) => {
        I = Xe(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), P = qt(T, "", P, de), N(te, le), N(Q, we);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, x) * 11}px` }),
        () => bt(e(S).paths),
        () => Hn(e(S).bytes)
      ]
    ), y(k, R);
  }), y(n, b), Nt();
}
jt(["click"]);
var tw = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), nw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), aw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), rw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), sw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ow = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), lw = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), iw = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function cw(n, t) {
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
        ["headerSide", "Sides", 0, (B) => Math.floor(B / 2), 1],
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
  let i = /* @__PURE__ */ $(Bt(lv())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Bt(Mi())), m = /* @__PURE__ */ $(Bt(window.innerWidth));
  const h = (B) => e(d) === "light" ? B.light : B.dark, p = (B) => B in Gr ? Gr : or, x = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  hn(() => {
    const B = localStorage.getItem(a);
    if (B)
      try {
        _(i, gl(JSON.parse(B)), !0);
        return;
      } catch {
      }
    wi();
  });
  function g(B) {
    _(i, gl({ ...e(i), ...B }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(B) {
    _(i, gl(B), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(B) {
    g({ [B]: p(B)[B] });
  }
  function R() {
    _(d, Ei(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var I = iw();
  let T;
  var P = f(I), j = v(f(P), 4), D = f(j), O = v(P, 2);
  {
    var C = (B) => {
      var W = lw();
      {
        const Je = (Te, Ae = Kt, Ve = Kt, Ye = Kt) => {
          var ut = tw();
          let ot;
          L(() => {
            ot = Xe(ut, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Ve() }), ve(ut, "aria-label", `Reset ${Ae() ?? ""}`);
          }), ee("click", ut, function(...Mt) {
            Ye()?.apply(this, Mt);
          }), y(Te, ut);
        };
        var H = v(f(W), 2);
        St(H, 17, () => r, Ta, (Te, Ae) => {
          var Ve = aw(), Ye = f(Ve), ut = f(Ye), ot = v(Ye, 2), Mt = f(ot), Ne = v(ot, 2);
          St(Ne, 17, () => e(Ae).rows, Ta, (Ze, fe) => {
            var be = /* @__PURE__ */ U(() => Qr(e(fe), 5));
            let Pe = () => e(be)[0], Ue = () => e(be)[1], lt = () => e(be)[2], ct = () => e(be)[3], yt = () => e(be)[4];
            const re = /* @__PURE__ */ U(() => e(i)[Pe()] !== p(Pe())[Pe()]), se = /* @__PURE__ */ U(() => typeof ct() == "function" ? ct()(e(m)) : ct());
            var Oe = nw();
            let De;
            var ht = f(Oe), pt = f(ht), je = v(ht, 2), Ie = v(je, 2), dt = v(Ie, 2);
            Je(dt, Ue, () => e(re), () => () => S(Pe())), L(() => {
              De = Xe(Oe, 1, "row svelte-1hh0fwb", null, De, { moved: e(re) }), N(pt, Ue()), ve(je, "min", lt()), ve(je, "max", e(se)), ve(je, "step", yt()), ve(je, "aria-label", Ue()), sr(je, e(i)[Pe()]), ve(Ie, "min", lt()), ve(Ie, "max", e(se)), ve(Ie, "step", yt()), ve(Ie, "aria-label", `${Ue() ?? ""} value`), sr(Ie, e(i)[Pe()]);
            }), ee("input", je, (vt) => g({ [Pe()]: Number(vt.currentTarget.value) })), ee("input", Ie, (vt) => g({ [Pe()]: Number(vt.currentTarget.value) })), y(Ze, Oe);
          }), L(() => {
            N(ut, e(Ae).title), N(Mt, e(Ae).note);
          }), y(Te, Ve);
        });
        var te = v(H, 2), K = f(te), Q = v(te, 2), ue = f(Q), me = v(Q, 2);
        St(me, 17, () => ov, Ta, (Te, Ae) => {
          const Ve = /* @__PURE__ */ U(() => h(e(Ae))), Ye = /* @__PURE__ */ U(() => e(i)[e(Ve)]), ut = /* @__PURE__ */ U(() => e(Ae).base[e(Ve)]);
          var ot = sw(), Mt = f(ot), Ne = f(Mt), Ze = v(Ne), fe = f(Ze), be = v(Mt, 2), Pe = f(be), Ue = v(be, 2);
          St(Ue, 17, () => o, Ta, (re, se) => {
            var Oe = /* @__PURE__ */ U(() => Qr(e(se), 3));
            let De = () => e(Oe)[0], ht = () => e(Oe)[1], pt = () => e(Oe)[2];
            const je = /* @__PURE__ */ U(() => e(Ye)[De()] !== e(ut)[De()]);
            var Ie = rw();
            let dt;
            var vt = f(Ie), xt = f(vt), gt = v(vt, 2), J = v(gt, 2), ye = v(J, 2);
            Je(ye, ht, () => e(je), () => () => g({
              [e(Ve)]: { ...e(Ye), [De()]: e(ut)[De()] }
            })), L(() => {
              dt = Xe(Ie, 1, "row svelte-1hh0fwb", null, dt, { moved: e(je) }), N(xt, ht()), ve(gt, "max", pt()), ve(gt, "step", pt() === 1 ? 0.01 : 1), ve(gt, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${ht() ?? ""}`), sr(gt, e(Ye)[De()]), ve(J, "max", pt()), ve(J, "step", pt() === 1 ? 0.01 : 1), ve(J, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${ht() ?? ""} value`), sr(J, e(Ye)[De()]);
            }), ee("input", gt, (Fe) => g({
              [e(Ve)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), ee("input", J, (Fe) => g({
              [e(Ve)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), y(re, Ie);
          });
          var lt = v(Ue, 2);
          let ct;
          var yt = f(lt);
          L(
            (re, se) => {
              N(Ne, `${s[e(Ae).dark].title ?? ""} `), N(fe, e(d)), N(Pe, s[e(Ae).dark].note), ct = qt(lt, "", ct, re), N(yt, se);
            },
            [
              () => ({ background: x(e(Ye)) }),
              () => x(e(Ye))
            ]
          ), y(Te, ot);
        });
        var q = v(me, 2), V = v(f(q), 4);
        let at;
        var Z = f(V), X = f(Z), xe = v(Z, 2);
        Je(xe, () => "Blur at the edge", () => e(i).blurEdge !== Gr.blurEdge, () => () => S("blurEdge"));
        var Ee = v(q, 2), de = v(f(Ee), 4);
        St(de, 21, () => l, Ta, (Te, Ae) => {
          var Ve = /* @__PURE__ */ U(() => Qr(e(Ae), 2));
          let Ye = () => e(Ve)[0], ut = () => e(Ve)[1];
          var ot = ow(), Mt = f(ot), Ne = f(Mt), Ze = v(Mt);
          L(() => {
            N(Ne, Ye()), N(Ze, ` — ${ut() ?? ""}`);
          }), y(Te, ot);
        });
        var le = v(Ee, 2), we = v(f(le), 4), Ke = f(we), ge = v(Ke, 2), Re = v(ge, 2), ce = f(Re), Se = v(we, 2);
        L(() => {
          N(K, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(ue, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), at = Xe(V, 1, "row toggle svelte-1hh0fwb", null, at, { moved: e(i).blurEdge !== Gr.blurEdge }), Ah(X, e(i).blurEdge), N(ce, e(u) ? "Copied" : "Copy"), sr(Se, e(b));
        }), ee("click", Q, R), ee("change", X, (Te) => g({ blurEdge: Te.currentTarget.checked })), ee("click", Ke, () => k(or)), ee("click", ge, () => k(Gr)), ee("click", Re, z);
      }
      y(B, W);
    };
    G(O, (B) => {
      e(c) && B(C);
    });
  }
  L(() => {
    T = Xe(I, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ve(j, "title", e(c) ? "Fold away" : "Open"), N(D, e(c) ? "–" : "+");
  }), nd("innerWidth", (B) => _(m, B, !0)), ee("click", j, () => _(c, !e(c))), y(n, I), Nt();
}
jt(["click", "input", "change"]);
function Pl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var uw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), dw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), fw = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), hw = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), vw = /* @__PURE__ */ M("<h2> </h2>"), gw = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), pw = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), mw = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), _w = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), bw = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), ww = /* @__PURE__ */ M("<!> <!> <!>", 1), yw = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), xw = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), kw = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Sw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Mw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Ew = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Tw = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Aw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Rw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Pw = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), zw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Ow = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Cw = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Lw(n, t) {
  Lt(t, !0);
  const a = location.pathname === "/tune", r = new $g("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? mm : R1);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ $(Bt([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), x = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $(!1), R = /* @__PURE__ */ $(!1), z = /* @__PURE__ */ $(!1), I = /* @__PURE__ */ $(Bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ $(null), P = /* @__PURE__ */ $(null), j = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(0);
  function O() {
    const A = new URLSearchParams(location.search).get("person");
    return !A || !/^[1-9][0-9]*$/.test(A) ? {} : (history.replaceState(null, "", location.pathname), { person: [A] });
  }
  let C = /* @__PURE__ */ $(null), B = /* @__PURE__ */ $(Bt(O())), W = /* @__PURE__ */ $("newest");
  const H = /* @__PURE__ */ U(() => e(W) === "newest" || e(W) === "oldest");
  let te = /* @__PURE__ */ $(Bt(
    wp()
    // how much each style counts in Best photos, remembered too
  ));
  const K = /* @__PURE__ */ U(() => e(C)?.mix?.sorts.includes(e(W)) ? e(C).mix.groups : null);
  let Q = /* @__PURE__ */ $(Bt(
    tv()
    // "above" their days, "beside" them, or "off"
  )), ue = /* @__PURE__ */ $(Bt(Tb())), me = /* @__PURE__ */ $(Bt(
    n1()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ $(null), V = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(null), X = /* @__PURE__ */ $(null), xe = /* @__PURE__ */ $(Bt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ U(() => e(Z) ? e(X) : e(V)), de = /* @__PURE__ */ U(() => e(Z) ? e(xe) : e(I)), le = /* @__PURE__ */ U(() => e(o) === "grid" && !e(Z) && e(I).total === null ? e(P) : null);
  let we = /* @__PURE__ */ $(null), Ke = /* @__PURE__ */ $(!1), ge = /* @__PURE__ */ $(Bt([])), Re = /* @__PURE__ */ $(null), ce = null;
  const Se = /* @__PURE__ */ U(() => ic[e(l)]), Je = /* @__PURE__ */ U(() => e(Se).table !== !1), at = /* @__PURE__ */ U(() => e(Je) || e(Se).tree === !0), Te = /* @__PURE__ */ U(() => e(Se).sheet !== !1 && (e(d) !== null || !e(at))), Ae = /* @__PURE__ */ U(() => ({
    sort: e(W),
    ...e(K) && { mix: fc(dc(e(te), e(K))) },
    ...Object.fromEntries(Object.entries(e(B)).filter(([, A]) => A.length > 0))
  })), Ve = /* @__PURE__ */ U(() => ({ ...e(Ae), ...Rl(e(ue)) })), Ye = /* @__PURE__ */ U(() => e(B).kind?.length ? { kind: e(B).kind } : {}), ut = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(Z)?.day, ...e(Ye) })), ot = /* @__PURE__ */ U(() => ({ ...e(ut), ...Rl(e(ue)) })), Mt = /* @__PURE__ */ U(() => e(ue).on ? "deck" : "plain"), Ne = /* @__PURE__ */ U(() => e(ge).map((A) => A.key)), Ze = /* @__PURE__ */ U(() => s_(e(ge))), fe = /* @__PURE__ */ U(() => Id(e(ue)));
  Pt(() => {
    e(fe), fn(() => {
      _(ge, [], !0), e(
        j
        // it would bring back stacks that are gone
      )?.undo && _(j, null);
    });
  }), Pt(() => {
    e(Ve), fn(() => {
      _(Re, null);
    });
  });
  const be = (A) => e(o) === "grid" ? `grid:${JSON.stringify(A)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Pe = /* @__PURE__ */ U(() => be(e(Ae))), Ue = /* @__PURE__ */ U(() => be(e(Ve))), lt = /* @__PURE__ */ U(() => e(Se).rule === !1 || e(m).size === 0 ? [] : e(c).filter((A) => e(m).has(A.key)).map((A) => e(Se).toRule(A, e(i))).filter((A) => A && _d(e(p)?.rules ?? [], A) !== "exclude")), ct = /* @__PURE__ */ U(() => (e(p)?.rules ?? []).filter((A) => A.decision === "exclude" && A.term?.column === "dir_under").map((A) => String(A.term.value).replace(/[\\/]+$/, "").toLowerCase())), yt = Gh();
  function re(A, he = null) {
    const { text: Ce, again: _t, soon: Ct } = Om(A, mn);
    if (mn && he && _t && e(o) === "grid" && !e(Z) && e(I).total === null) {
      const on = String(A).includes("/api/") ? "Your photos did not load" : Ce;
      _(
        P,
        {
          text: on,
          soon: Ct,
          retries: new Set(e(P)?.retries).add(he)
        },
        !0
      );
      return;
    }
    const sn = new Set(e(T)?.retries);
    he && _t && sn.add(he), _(T, { text: Ce, retries: sn }, !0);
  }
  function se() {
    const { retries: A } = e(T);
    _(T, null);
    for (const he of A) he();
  }
  function Oe() {
    for (const A of e(P).retries) A();
  }
  Pt(() => {
    if (!e(le)?.soon) return;
    const A = setInterval(() => document.hidden || Oe(), 2e4);
    return () => clearInterval(A);
  });
  async function De(A, he = null) {
    try {
      return e(T)?.retries.size || _(T, null), await A();
    } catch (Ce) {
      return re(Ce, he), null;
    }
  }
  function ht(A, { undo: he = null } = {}) {
    _(j, { text: A, undo: he }, !0);
  }
  const pt = () => e(Ee)?.refresh();
  async function je(A) {
    const he = await A;
    return e(T)?.retries.has(pt) && _(T, null), he;
  }
  function Ie({ error: A, ...he }) {
    return A && re(A, pt), he;
  }
  const dt = od(
    () => {
      _(S, !0), De(async () => {
        const A = e(d), he = A?.at === "end" || A?.at === void 0 ? void 0 : 0, { stale: Ce, value: _t } = await yt(() => Jt.counts(A, he));
        Ce || (_(p, _t, !0), _(x, A, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function vt() {
    _(b, "loading");
    const A = await De(() => Jt.files());
    _(b, A, !0), _(k, !1), _(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function xt(A = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      _(c, [], !0);
      return;
    }
    _(z, !0);
    const he = e(Se).name === "source_folder" && e(i) ? { root: e(i) } : {};
    A && (he.live = "1");
    const Ce = await De(() => Jt.screen(e(Se).name, he));
    _(c, Ce?.rows ?? [], !0), _(z, !1);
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
  async function J() {
    await De(
      async () => {
        _(C, await Jt.facets(), !0);
      },
      J
    );
  }
  hn(J), Pt(() => {
    if (!e(C)) return;
    const A = e(C).stacking?.levels ?? [];
    fn(() => {
      const he = Ab(e(ue), A);
      he !== e(ue) && _(ue, eu(he), !0);
    });
  });
  function ye(A, he) {
    _(B, { ...e(B), [A]: he }, !0);
  }
  function Fe(A) {
    if (e(Se).sheet !== !1) {
      if (e(Se).drill && !e(i)) {
        _(u, A.key, !0), _(
          d,
          {
            ...e(Se).toRule(A, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, A.key, !0), dt();
        return;
      }
      _(u, A.key, !0), _(
        d,
        {
          ...e(Se).toRule(A, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), dt();
    }
  }
  function _e(A, he, Ce) {
    const _t = new Set(e(m)), Ct = !_t.has(A.key), sn = Ce && e(h) !== null ? e(c).findIndex((Zt) => Zt.key === e(h)) : -1, [on, en] = sn < 0 ? [he, he] : sn < he ? [sn, he] : [he, sn];
    for (let Zt = on; Zt <= en; Zt++)
      Ct ? _t.add(e(c)[Zt].key) : _t.delete(e(c)[Zt].key);
    _(m, _t, !0), _(h, A.key, !0);
  }
  function Le() {
    _(m, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function $e(A) {
    _(d, A, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), dt();
  }
  function ie(A = !1) {
    _(d, null), _(u, null), A && _(i, null), dt.now();
  }
  async function ke() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), ui(D), await xt(), dt.now();
  }
  async function Be() {
    if (!e(d)) return;
    _(R, !0);
    const A = e(d).at === "end" ? void 0 : 0, he = await De(() => Jt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(Se).id} ${e(Se).title}`
      },
      A
    ));
    _(R, !1), he && (_(d, null), _(u, null), await ke());
  }
  async function Ge() {
    const A = e(lt);
    if (!A.length) {
      Le();
      return;
    }
    _(R, !0);
    for (const he of A)
      if (!await De(() => Jt.addRule({
        column: he.column,
        op: he.op,
        value: he.value,
        decision: "exclude",
        note: `screen ${e(Se).id} ${e(Se).title}`
      }))) break;
    _(R, !1), Le(), _(d, null), _(u, null), await ke();
  }
  async function et(A) {
    if (!A || Ti(e(ct), A)) return;
    _(R, !0);
    const he = await De(() => Jt.addRule({
      column: "dir_under",
      op: "=",
      value: A,
      decision: "exclude",
      note: `screen ${e(Se).id} ${e(Se).title}`
    }));
    _(R, !1), he && await ke();
  }
  const tt = (A) => et(md(A.p ?? "")), st = (A) => et(A.key);
  async function kt(A) {
    _(R, !0), await De(() => Jt.deleteRule(A.id)), _(R, !1), await ke();
  }
  async function ft(A, he) {
    _(R, !0), await De(() => Jt.moveRule(A.id, he)), _(R, !1), await ke();
  }
  async function it() {
    await De(async () => {
      _(C, await Jt.facets(), !0);
    });
  }
  async function mt(A, he) {
    const Ce = await De(() => Jt.override(A.s, he));
    return Ce ? (_(k, !0), dt(), Ce.decision) : A.o ?? null;
  }
  let wt = /* @__PURE__ */ $(null);
  const Et = 15e3;
  let Yt = !1;
  const It = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Qt = mn && Am() && (It || navigator.serviceWorker.controller) ? Rm({
    onState: (A) => _(wt, A, !0),
    onSaid: At,
    views: $t
  }) : null;
  function $t() {
    const A = Rl(e(ue)), he = (Ce) => ({
      sort: Ce,
      ...e(C)?.mix?.sorts.includes(Ce) && { mix: fc(dc(e(te), e(C).mix.groups)) }
    });
    return [
      () => ql("/api/facets"),
      ...[
        { ...he("newest"), ...A },
        { ...he("oldest"), ...A },
        { ...he("best"), ...A },
        ...e(ue).on ? [he("newest")] : []
      ].map((Ce) => (_t) => ql("/api/photos", Sn(Ce, _t)))
    ];
  }
  function At({ signedOut: A, released: he, changed: Ce }) {
    A ? location.replace("/login") : he && performance.now() < Et && !e(q) && !e(we) && !e(Ke) && !e(Z) && !window.scrollY ? location.reload() : Ce && (Yt = !0, nn());
  }
  async function nn() {
    !Yt || e(q) || (Yt = !1, e(Z) && e(V)?.refresh(), e(Ee)?.refresh(), _(C, await Jt.facets().catch(() => null) ?? e(C), !0));
  }
  Pt(() => {
    e(q) || fn(nn);
  });
  let Xn = !1;
  Pt(() => {
    Xn || !Qt || !e(C) || e(I).total === null || (Xn = !0, Qt.start(It).catch(() => {
    }));
  });
  async function Gt() {
    const A = !!Qt?.halt();
    await De(() => Jt.signOut(A)) === null && Qt?.resume();
  }
  const Sn = (A, he) => ({ limit: he ? 1e3 : 200, ...A, ...he || {} });
  async function qn(A) {
    if (e(o) !== "grid") return Jt.page(e(d), A);
    const he = e(Ue), Ce = await je(Jt.photos(Sn(e(Ve), A)));
    return e(ge).length && he === e(Ue) && _(ge, a_(e(ge), Ce.photos.map(ms)), !0), Ce;
  }
  const Ca = (A) => A.m ?? [{ id: A.id, s: A.s, w: A.w, h: A.h }];
  function ia(A, he, Ce, _t = !1) {
    if (e(o) === "grid") {
      if (e(Ke) && !e(Z)) {
        if (_t && e(Re) !== null) {
          const Ct = e(V)?.itemsBetween(e(Re), Ce) ?? [];
          _(ge, Sl(e(ge), Ct.map(ms), !Vn(A)), !0);
        } else
          _(ge, Pc(e(ge), ms(A)), !0);
        _(Re, Ce, !0);
        return;
      }
      La(A, he, Ce);
      return;
    }
    De(() => Jt.revealOrigin(A.id));
  }
  function La(A, he, Ce) {
    _(
      q,
      {
        name: A.k ?? null,
        frames: Ca(A),
        cover: A.id,
        origin: he && wb(he),
        prints: he ? yb(he) : /* @__PURE__ */ new Map(),
        at: Ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Vn = (A) => e(ge).some((he) => he.key === Vo(A));
  function ya(A, he) {
    ce = {
      from: e(ge),
      adding: A === null || !Vn(A)
    }, he !== null && _(Re, he, !0);
  }
  function ss(A) {
    _(ge, Sl(ce.from, A.map(ms), ce.adding), !0);
  }
  function Hs() {
    ce = null;
  }
  function Cr() {
    _(ge, [], !0), _(Re, null);
  }
  function Yn() {
    const A = e(ge);
    Cr(), !(A.length < 2) && ht("Selection cleared", {
      undo: () => {
        _(Ke, !0), _(ge, A, !0);
      }
    });
  }
  function vr(A, he) {
    _(Ke, !0), _(ge, Pc(e(ge), ms(A)), !0), _(Re, he, !0);
  }
  async function gr(A, he = !1) {
    const Ce = e(Ue), { from: _t, items: Ct } = await e(V)?.dayAround(A) ?? { from: A, items: [] };
    !Ct.length || Ce !== e(Ue) || (_(Ke, !0), _(ge, Sl(e(ge), Ct.map(ms), he || !Ct.every(Vn)), !0), _(Re, _t, !0));
  }
  function jn(A, he) {
    e(Ke) ? gr(he) : A && Qn({ day: A }, he);
  }
  const pr = /* @__PURE__ */ U(() => e(q) !== null && Pl(e(q).at, -1, e(de).count, e(de).exhausted) !== null), Lr = /* @__PURE__ */ U(() => e(q) !== null && Pl(e(q).at, 1, e(de).count, e(de).exhausted) !== null), xa = 120;
  let He = !1, ka = 0;
  async function qs(A, he = !1) {
    const Ce = performance.now();
    if (!e(q) || He || he && Ce - ka < xa) return;
    const _t = Pl(e(q).at, A, e(de).count, e(de).exhausted);
    if (_t !== null) {
      ka = Ce, He = !0;
      try {
        const Ct = await e(Ee)?.walkTo(_t);
        if (!Ct || !e(q)) return;
        La(Ct.item, Ct.tile, _t), e(q).still = !0;
      } finally {
        He = !1;
      }
    }
  }
  Pt(() => {
    const A = e(q)?.at;
    if (A === void 0 || mn && !e(q).still) return;
    const he = setTimeout(
      () => {
        for (const Ce of [A + 1, A - 1]) {
          const _t = Ce >= 0 && Ce < e(de).count ? e(Ee)?.tileAt(Ce)?.item : null;
          _t && !(mn && _t.m) && (new Image().src = qo(_t.s));
        }
      },
      200
    );
    return () => clearTimeout(he);
  });
  async function Nr() {
    const A = e(q)?.at ?? null;
    _(q, null), await Pr(), A !== null && e(Ee)?.focusTile(A);
  }
  function mr(A) {
    De(() => Jt.revealPhoto(A.id));
  }
  let Jn = /* @__PURE__ */ $(!1);
  const Ir = (A) => os(() => Jt.fixStack(A));
  async function os(A) {
    if (e(Jn)) return !1;
    _(Jn, !0);
    try {
      return await De(async () => (await A(), !0)) ? (e(
        Z
        // hidden, so it waits until it is shown
      ) && e(V)?.refresh(), await e(Ee)?.refresh(), !0) : !1;
    } finally {
      _(Jn, !1);
    }
  }
  async function Ga(A, he) {
    const { frames: Ce, cover: _t, taken: Ct } = e(q), sn = A === "cover" ? Vm(Ce, he) : A === "remove" ? Jm(he) : Zm(Ce, Ct);
    if (!await Ir(sn)) return;
    ht(A === "reset" && Ce.length === 1 ? "Put back in its stack" : Dr[A]);
    const on = A === "remove" ? Ce.filter((Zt) => Zt.id !== he.id) : Ce, en = A === "cover" ? he : on.find((Zt) => Zt.id === _t) ?? on[0];
    await ls(en) && (e(q).taken = A === "remove" ? [...Ct, he.s] : A === "reset" ? [] : Ct);
  }
  async function ls(A) {
    if (!e(q)) return !1;
    const he = A ? await e(Ee)?.indexOf(A.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (he < 0)
      return _(q, null), !1;
    const { item: Ce, tile: _t } = e(Ee).tileAt(he);
    return La(Ce, _t, he), e(q).still = !0, !0;
  }
  const Dr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Fr = "out", Xa = /* @__PURE__ */ U(() => e(B).kind?.includes(Fr) ?? !1);
  async function jr(A, he) {
    if (!await os(() => Jt.takeOut(A, he))) return !1;
    ht(`${bt(A.length)} ${A.length === 1 ? "photo" : "photos"} ${he ? "taken out" : "put back"}`, { undo: () => jr(A, !he) }), await J();
    const Ce = e(C)?.dimensions.find((_t) => _t.name === "kind")?.options ?? [];
    return e(Xa) && !Ce.some((_t) => _t.value === Fr) && ye("kind", []), !0;
  }
  async function Ys() {
    await jr(e(ge).flatMap((A) => A.shas), !e(Xa)) && Cr();
  }
  async function Br(A) {
    const { frames: he, cover: Ce } = e(q);
    if (!await jr([A.s], !e(Xa))) return;
    const _t = he.filter((Ct) => Ct.id !== A.id);
    await ls(_t.find((Ct) => Ct.id === Ce) ?? _t[0]);
  }
  async function _r() {
    const [A] = e(ge)[0].ids, { photos: he } = e(Ze);
    if (!await Ir(Xm(e(ge)))) return;
    Cr(), ht(`Stacked ${bt(he)} photos`);
    const Ce = await e(V)?.indexOf(A) ?? -1;
    Ce >= 0 && e(V).flash(Ce);
  }
  function Sa(A, he, Ce, _t, Ct) {
    _(we, { item: A, tile: he, at: Ce, x: _t, y: Ct }, !0);
  }
  function Hr() {
    const A = e(we)?.at ?? null;
    _(we, null), A !== null && e(Ee)?.focusTile(A);
  }
  function Zn({ item: A, tile: he, at: Ce }) {
    return [
      {
        label: A.m?.length > 1 ? "Open stack" : "Open",
        run: () => La(A, he, Ce)
      },
      ...e(Z) ? [] : [
        {
          label: "Same day",
          run: () => Qn({ photo: A.id }, Ce)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => mr(A) }],
      ...e(Z) ? [] : [
        {
          label: Vn(A) ? "Deselect" : "Select",
          run: () => vr(A, Ce)
        }
      ],
      ...e(Ke) && !e(Z) && e(H) && e(Q) !== "off" ? [{ label: "Select whole day", run: () => gr(Ce, !0) }] : []
    ];
  }
  const br = (A) => Jt.day({ photo: A, ...e(Ye) }).catch(() => null), Va = (A) => location.pathname + (A ? `?day=${A}` : "");
  async function Ja(A, he) {
    const Ce = await De(() => Jt.day({ ...A, ...e(Ye) }), he);
    return Ce && !Ce.day && ht("That photo has no date, so it is not in any day"), Ce?.day ? Ce : null;
  }
  let Ut = null;
  async function Qn(A, he) {
    const Ce = await Ja(A, () => Qn(A, he));
    if (!Ce || e(Z)) return;
    const _t = A.photo ?? null;
    _(q, null), Ut = he, e(
      V
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _t, entered: !0 }, "", Va(Ce.day)), _(Z, { ...Ce, photo: _t }, !0);
  }
  async function Ln(A) {
    const he = await Ja({ day: A }, () => Ln(A));
    !he || !e(Z) || (history.replaceState({ ...history.state, photo: null }, "", Va(he.day)), _(Z, { ...he, photo: null }, !0));
  }
  function ca() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Va(null)), ne();
  }
  async function ne() {
    _(q, null), _(we, null), e(Z) && (_(Z, null), await Pr(), Ut !== null && e(V)?.flash(Ut), Ut = null);
  }
  async function ze() {
    const A = new URLSearchParams(location.search).get("day"), he = A ? await Ja({ day: A }, ze) : null;
    if (!he) {
      ne();
      return;
    }
    _(q, null), _(we, null), _(Z, { ...he, photo: history.state?.photo ?? null }, !0);
  }
  hn(ze), Pt(() => {
    const A = e(Z)?.photo, he = e(X);
    !A || !he || fn(async () => {
      const Ce = await he.indexOf(A);
      Ce < 0 || e(Z)?.photo !== A || (await he.walkTo(Ce), he.flash(Ce));
    });
  });
  const qe = (A) => je(Jt.photos({ limit: 500, ...e(ot), ...A || {} }));
  async function Tt() {
    const { photos: A } = e(Ze);
    try {
      await navigator.clipboard.writeText(l_(
        {
          stacking: e(ue),
          sort: e(W),
          filters: e(B)
        },
        e(ge)
      )), ht(`Copied the ${A === 1 ? "id" : "ids"} of ${bt(A)} ${A === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ot(A) {
    A.key !== "Escape" || e(o) !== "grid" || e(q) || e(we) || document.querySelector(".popover") || (e(Z) ? ca() : e(ge).length ? Yn() : _(Ke, !1));
  }
  Pt(() => {
    document.title = e(Z) ? `${ir(e(Z).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ht = Cw();
  zt("popstate", ln, ze), zt("keydown", ln, Ot, !0);
  var an = Qe(Ht);
  {
    var Bn = (A) => {
      var he = fw(), Ce = f(he);
      {
        var _t = (on) => {
          var en = uw();
          y(on, en);
        }, Ct = (on) => {
          var en = dw(), Zt = Qe(en), tn = f(Zt), Na = v(Zt, 2);
          L(() => N(tn, e(le).text)), ee("click", Na, Oe), y(on, en);
        };
        G(Ce, (on) => {
          e(le).soon ? on(_t) : on(Ct, -1);
        });
      }
      var sn = v(Ce, 2);
      ee("click", sn, Gt), y(A, he);
    }, Za = (A) => {
      var he = na(), Ce = Qe(he);
      {
        let _t = /* @__PURE__ */ U(() => e(H) ? e(Q) : null), Ct = /* @__PURE__ */ U(() => !mn && e(ue).on && e(ge).length > 1 ? _r : null), sn = /* @__PURE__ */ U(() => Zi ? Ys : null), on = /* @__PURE__ */ U(() => mn ? Gt : null);
        ph(Ce, () => e(s), (en, Zt) => {
          Zt(en, {
            get facets() {
              return e(C);
            },
            get filters() {
              return e(B);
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
              return e(de).total;
            },
            get tiles() {
              return e(de).tiles;
            },
            get stacked() {
              return e(de).stacked;
            },
            get loading() {
              return e(de).loading;
            },
            get day() {
              return e(Z);
            },
            onday: Ln,
            onleaveday: ca,
            get selecting() {
              return e(Ke);
            },
            get selectedTally() {
              return e(Ze);
            },
            onfilter: ye,
            onsort: (tn) => _(W, tn, !0),
            get mixes() {
              return e(K);
            },
            get mix() {
              return e(te);
            },
            onmix: (tn) => _(te, yp(tn), !0),
            ondates: (tn) => _(Q, nv(tn), !0),
            onstack: (tn) => _(ue, eu(tn), !0),
            get size() {
              return e(me);
            },
            onzoom: (tn) => _(me, a1(tn), !0),
            onclear: () => _(B, {}, !0),
            onselecting: (tn) => {
              _(Ke, tn, !0), tn || Yn();
            },
            oncopy: Tt,
            get onstackthese() {
              return e(Ct);
            },
            get ontakeout() {
              return e(sn);
            },
            get seeingOut() {
              return e(Xa);
            },
            get fixing() {
              return e(Jn);
            },
            ondeselect: Yn,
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
      y(A, he);
    };
    G(an, (A) => {
      e(le) ? A(Bn) : e(o) === "grid" && A(Za, 1);
    });
  }
  var wr = v(an, 2);
  {
    var $n = (A) => {
      cw(A, {});
    };
    G(wr, (A) => {
      a && A($n);
    });
  }
  var rn = v(wr, 2);
  let dn;
  var Mn = f(rn);
  {
    var Qa = (A) => {
      var he = yw(), Ce = f(he), _t = v(Ce, 4);
      St(_t, 21, () => ic, Ta, (vn, Rn, Da) => {
        var cn = hw();
        let ea;
        var Ma = f(cn), $a = f(Ma), Pn = v(Ma, 1, !0);
        L(() => {
          ea = Xe(cn, 1, "nav svelte-1n46o8q", null, ea, { on: Da === e(l) }), ve(cn, "aria-current", Da === e(l) ? "page" : void 0), N($a, e(Rn).id), N(Pn, e(Rn).title);
        }), ee("click", cn, () => _(l, Da, !0)), y(vn, cn);
      });
      var Ct = v(_t, 2);
      {
        var sn = (vn) => {
          var Rn = vw(), Da = f(Rn);
          L(() => N(Da, e(Se).picker)), y(vn, Rn);
        };
        G(Ct, (vn) => {
          e(Se).picker && vn(sn);
        });
      }
      var on = v(Ct, 2);
      {
        var en = (vn) => {
          var Rn = ww(), Da = Qe(Rn);
          {
            var cn = (Pn) => {
              var Un = _w(), Wn = f(Un);
              {
                var Ea = (ja) => {
                  var Ba = gw(), Kn = Qe(Ba), Ha = /* @__PURE__ */ U(() => ie.bind(null, !0)), Us = v(Kn, 2), Ws = f(Us);
                  L(() => N(Ws, `in ${e(i) ?? ""}`)), ee("click", Kn, function(...Ks) {
                    e(Ha)?.apply(this, Ks);
                  }), y(ja, Ba);
                }, Fa = (ja) => {
                  var Ba = mw(), Kn = Qe(Ba), Ha = f(Kn), Us = v(Kn, 2);
                  {
                    var Ws = (Ks) => {
                      var Bd = pw();
                      y(Ks, Bd);
                    };
                    G(Us, (Ks) => {
                      e(c)[0]?.scope === "whole inventory" && Ks(Ws);
                    });
                  }
                  L(() => N(Ha, e(Se).relive)), ee("click", Kn, () => xt(!0)), y(ja, Ba);
                };
                G(Wn, (ja) => {
                  e(Se).drill && e(i) ? ja(Ea) : ja(Fa, -1);
                });
              }
              y(Pn, Un);
            };
            G(Da, (Pn) => {
              (e(Se).drill && e(i) || e(Se).relive) && Pn(cn);
            });
          }
          var ea = v(Da, 2);
          {
            var Ma = (Pn) => {
              var Un = bw();
              y(Pn, Un);
            };
            G(ea, (Pn) => {
              e(z) && Pn(Ma);
            });
          }
          var $a = v(ea, 2);
          {
            let Pn = /* @__PURE__ */ U(() => e(p)?.rules ?? []);
            Fb($a, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(Se);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(m);
              },
              get rules() {
                return e(Pn);
              },
              get picked() {
                return e(u);
              },
              onpick: Fe,
              oncheck: _e
            });
          }
          y(vn, Rn);
        };
        G(on, (vn) => {
          e(Je) && vn(en);
        });
      }
      var Zt = v(on, 2);
      {
        var tn = (vn) => {
          ew(vn, {
            get root() {
              return Ns;
            },
            get version() {
              return e(D);
            },
            get excludedDirs() {
              return e(ct);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(R);
            },
            onload: (Rn) => De(() => Jt.tree(Rn)),
            onpick: Fe,
            onexclude: st
          });
        };
        G(Zt, (vn) => {
          e(Se).tree && vn(tn);
        });
      }
      var Na = v(Zt, 2);
      {
        let vn = /* @__PURE__ */ U(() => e(p)?.rules ?? []), Rn = /* @__PURE__ */ U(() => e(p)?.unmatched ?? null);
        n_(Na, {
          get rules() {
            return e(vn);
          },
          get unmatched() {
            return e(Rn);
          },
          get busy() {
            return e(R);
          },
          ondelete: kt,
          onmove: ft
        });
      }
      var Ia = v(Na, 2);
      G0(Ia, { oncomplete: it }), ee("click", Ce, () => _(o, "grid")), y(A, he);
    };
    G(Mn, (A) => {
      e(o) === "triage" && A(Qa);
    });
  }
  var is = v(Mn, 2), cs = f(is);
  {
    var us = (A) => {
      var he = Tw(), Ce = Qe(he), _t = f(Ce), Ct = v(Ce, 2), sn = f(Ct), on = v(Ct, 2);
      rp(on, {
        get counts() {
          return e(p);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(S);
        },
        onfiles: vt
      });
      var en = v(on, 2);
      {
        var Zt = (cn) => {
          I0(cn, {});
        };
        G(en, (cn) => {
          e(Se).name === "dimensions" && cn(Zt);
        });
      }
      var tn = v(en, 2);
      {
        var Na = (cn) => {
          var ea = xw(), Ma = f(ea), $a = f(Ma), Pn = v(Ma, 2), Un = f(Pn);
          {
            var Wn = (Kn) => {
              var Ha = un("Already excluded.");
              y(Kn, Ha);
            }, Ea = (Kn) => {
              var Ha = un();
              L(
                (Us, Ws) => N(Ha, `Saves ${Us ?? ""} exclude ${e(lt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ws ?? ""}`),
                [
                  () => bt(e(lt).length),
                  () => e(lt).length < e(m).size ? ` ${bt(e(m).size - e(lt).length)} already excluded.` : ""
                ]
              ), y(Kn, Ha);
            };
            G(Un, (Kn) => {
              e(lt).length ? Kn(Ea, -1) : Kn(Wn);
            });
          }
          var Fa = v(Pn, 2), ja = f(Fa), Ba = v(Fa, 2);
          L(
            (Kn, Ha) => {
              N($a, `${Kn ?? ""} ticked`), Fa.disabled = e(R) || !e(lt).length, N(ja, Ha), Ba.disabled = e(R);
            },
            [
              () => bt(e(m).size),
              () => e(R) ? "Saving…" : `Exclude ${bt(e(lt).length)}`
            ]
          ), ee("click", Fa, Ge), ee("click", Ba, Le), y(cn, ea);
        };
        G(tn, (cn) => {
          e(m).size && cn(Na);
        });
      }
      var Ia = v(tn, 2);
      {
        let cn = /* @__PURE__ */ U(() => e(x) === e(d) ? e(p) : null);
        Z0(Ia, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(Se);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(cn);
          },
          get busy() {
            return e(S);
          },
          onedit: $e,
          onconfirm: Be,
          onclear: ie
        });
      }
      var vn = v(Ia, 2);
      {
        var Rn = (cn) => {
          var ea = kw(), Ma = f(ea), $a = f(Ma);
          {
            var Pn = (Wn) => {
              var Ea = un("No kept files match.");
              y(Wn, Ea);
            }, Un = (Wn) => {
              var Ea = un();
              L((Fa) => N(Ea, `${Fa ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => bt(e(I).total ?? e(I).count)]), y(Wn, Ea);
            };
            G($a, (Wn) => {
              e(I).exhausted && !e(I).count ? Wn(Pn) : Wn(Un, -1);
            });
          }
          y(cn, ea);
        }, Da = (cn) => {
          var ea = Ew(), Ma = f(ea);
          {
            var $a = (Un) => {
              var Wn = Sw();
              y(Un, Wn);
            }, Pn = (Un) => {
              var Wn = Mw(), Ea = Qe(Wn), Fa = f(Ea), ja = v(Ea, 2), Ba = f(ja);
              L(() => {
                N(Fa, `${e(Se).prompt ?? ""} on the left`), N(Ba, `Its files appear here${e(Se).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Un, Wn);
            };
            G(Ma, (Un) => {
              e(Se).sheet === !1 ? Un($a) : Un(Pn, -1);
            });
          }
          y(cn, ea);
        };
        G(vn, (cn) => {
          e(Te) ? cn(Rn) : cn(Da, -1);
        });
      }
      L(() => {
        N(_t, e(Se).title), N(sn, e(Se).blurb);
      }), y(A, he);
    };
    G(cs, (A) => {
      e(o) === "triage" && A(us);
    });
  }
  var ua = v(cs, 2);
  {
    var w = (A) => {
      var he = na(), Ce = Qe(he);
      io(Ce, () => e(o), (_t) => {
        {
          let Ct = /* @__PURE__ */ U(() => e(o) === "grid" ? e(fe) : ""), sn = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), on = /* @__PURE__ */ U(() => e(o) === "triage"), en = /* @__PURE__ */ U(() => e(o) === "grid" && e(Ke)), Zt = /* @__PURE__ */ U(() => e(o) === "grid" ? e(Mt) : "plain"), tn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(me) : void 0), Na = /* @__PURE__ */ U(() => !e(Z)), Ia = /* @__PURE__ */ U(() => e(o) === "grid" && e(H) ? e(W) : null), vn = /* @__PURE__ */ U(() => e(o) === "grid" ? Sa : null);
          Dn(
            Qc(_t, {
              get key() {
                return e(Pe);
              },
              get grouped() {
                return e(Ct);
              },
              fetchPage: qn,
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
                return e(Zt);
              },
              get tall() {
                return e(tn);
              },
              get active() {
                return e(Na);
              },
              get dated() {
                return e(Ia);
              },
              get dates() {
                return e(Q);
              },
              onDay: jn,
              get onMenu() {
                return e(vn);
              },
              onActivate: ia,
              onOverride: mt,
              onExcludeFolder: tt,
              onSweepStart: ya,
              onSweepMove: ss,
              onSweepEnd: Hs,
              onState: (Rn) => _(I, { ...e(I), ...Ie(Rn) }, !0)
            }),
            (Rn) => _(V, Rn, !0),
            () => e(V)
          );
        }
      }), y(A, he);
    };
    G(ua, (A) => {
      (e(Te) || e(o) === "grid") && A(w);
    });
  }
  var E = v(ua, 2);
  {
    var F = (A) => {
      var he = Ow(), Ce = f(he);
      {
        var _t = (en) => {
          var Zt = Aw(), tn = v(Qe(Zt), 2);
          ee("click", tn, ca), y(en, Zt);
        }, Ct = (en) => {
          var Zt = Rw(), tn = v(Qe(Zt), 2);
          ee("click", tn, () => _(B, {}, !0)), y(en, Zt);
        }, sn = /* @__PURE__ */ U(() => Object.values(e(B)).some((en) => en.length)), on = (en) => {
          var Zt = zw(), tn = v(Qe(Zt), 2);
          {
            var Na = (Ia) => {
              var vn = Pw();
              ee("click", vn, () => location.assign("/add")), y(Ia, vn);
            };
            G(tn, (Ia) => {
              mn || Ia(Na);
            });
          }
          y(en, Zt);
        };
        G(Ce, (en) => {
          e(Z) ? en(_t) : e(sn) ? en(Ct, 1) : en(on, -1);
        });
      }
      y(A, he);
    };
    G(E, (A) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && A(F);
    });
  }
  var Y = v(E, 2);
  {
    var ae = (A) => {
      {
        let he = /* @__PURE__ */ U(() => JSON.stringify(e(ut)));
        Dn(
          Qc(A, {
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
              return e(me);
            },
            onMenu: Sa,
            onActivate: ia,
            onState: (Ce) => _(xe, { ...e(xe), ...Ie(Ce) }, !0)
          }),
          (Ce) => _(X, Ce, !0),
          () => e(X)
        );
      }
    };
    G(Y, (A) => {
      e(Z) && A(ae);
    });
  }
  var pe = v(rn, 2);
  {
    var Me = (A) => {
      {
        let he = /* @__PURE__ */ U(() => mn ? null : e(q).name), Ce = /* @__PURE__ */ U(() => e(Z) ? null : (sn) => Qn({ photo: sn }, e(q).at)), _t = /* @__PURE__ */ U(() => mn ? null : mr), Ct = /* @__PURE__ */ U(() => Zi ? Br : null);
        z0(A, {
          get frames() {
            return e(q).frames;
          },
          get cover() {
            return e(q).cover;
          },
          get origin() {
            return e(q).origin;
          },
          get prints() {
            return e(q).prints;
          },
          get name() {
            return e(he);
          },
          get still() {
            return e(q).still;
          },
          get fixing() {
            return e(Jn);
          },
          onfix: Ga,
          caption: br,
          get onsameday() {
            return e(Ce);
          },
          get back() {
            return e(pr);
          },
          get forward() {
            return e(Lr);
          },
          onstep: qs,
          get onreveal() {
            return e(_t);
          },
          get ontakeout() {
            return e(Ct);
          },
          get seeingOut() {
            return e(Xa);
          },
          onclose: Nr
        });
      }
    };
    G(pe, (A) => {
      e(q) && A(Me);
    });
  }
  var We = v(pe, 2);
  {
    var rt = (A) => {
      {
        let he = /* @__PURE__ */ U(() => Zn(e(we)));
        ki(A, {
          get x() {
            return e(we).x;
          },
          get y() {
            return e(we).y;
          },
          get items() {
            return e(he);
          },
          onclose: Hr
        });
      }
    };
    G(We, (A) => {
      e(we) && A(rt);
    });
  }
  var nt = v(We, 2);
  let Rt;
  var Xt = f(nt);
  {
    var ra = (A) => {
      {
        let he = /* @__PURE__ */ U(() => e(T)?.text), Ce = /* @__PURE__ */ U(() => e(T)?.retries.size ? { label: "Try again", run: se } : null);
        tu(A, {
          error: !0,
          get text() {
            return e(he);
          },
          get action() {
            return e(Ce);
          },
          onclose: () => _(T, null)
        });
      }
    };
    G(Xt, (A) => {
      e(T) && A(ra);
    });
  }
  var da = v(Xt, 2);
  {
    var Vt = (A) => {
      var he = na(), Ce = Qe(he);
      io(Ce, () => e(j), (_t) => {
        {
          let Ct = /* @__PURE__ */ U(() => e(j)?.text), sn = /* @__PURE__ */ U(() => e(j)?.undo ? { label: "Undo", run: e(j).undo } : null);
          tu(_t, {
            get text() {
              return e(Ct);
            },
            get action() {
              return e(sn);
            },
            onclose: () => _(j, null)
          });
        }
      }), y(A, he);
    };
    G(da, (A) => {
      e(j) && A(Vt);
    });
  }
  L(() => {
    dn = Xe(rn, 1, "shell", null, dn, { bare: e(o) === "grid" }), Rt = Xe(nt, 1, "status", null, Rt, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(Ke) && !e(Z))
    });
  }), y(n, Ht), Nt();
}
jt(["click"]);
const Eo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function nu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Nw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function au({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Iw(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Dw = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, ru = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Fw = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), jw = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), Bw = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), Hw = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), qw = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Yw = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Uw = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), Ww = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Kw = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), Gw = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Xw = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), Vw = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), Jw = /* @__PURE__ */ M("<button><!> <!></button>"), Zw = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), Qw = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), $w = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), ey = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), ty = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), ny = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), ay = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function ry(n, t) {
  Lt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ $((() => {
    const fe = new URLSearchParams(location.search).get("list");
    return Eo.find((be) => be.list === fe) ?? Eo[0];
  })()), o = /* @__PURE__ */ $([]), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(""), d = null, m = /* @__PURE__ */ $(null), h = 0, p = /* @__PURE__ */ $(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ $(!1), g = /* @__PURE__ */ $(!1), k = /* @__PURE__ */ $([]), S = /* @__PURE__ */ $(""), R = /* @__PURE__ */ $(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ U(() => e(g) || e(s).list === "rules");
  async function I(fe = !1) {
    if (fe && (e(c) || !e(l))) return;
    const be = fe ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Pe = await Jt.out({ list: e(s).list, ...fe ? e(l) : {} });
      if (be !== h) return;
      _(o, fe ? [...e(o), ...Pe.photos] : Pe.photos), _(l, Pe.next), Pe.counts && _(i, Pe.counts);
    } catch (Pe) {
      be === h && _(u, Pe.message, !0);
    } finally {
      be === h && _(c, !1);
    }
  }
  function T(fe) {
    history.replaceState(null, "", fe === Eo[0] ? "/out" : `/out?list=${fe.list}`), _(s, fe), _(o, []), _(l, null), d = null, _(k, []), B(), scrollTo(0, 0), I();
  }
  async function P(fe, be) {
    B();
    const Pe = fe.shiftKey ? d : null;
    if (e(z)) {
      _(k, Nw(e(k), nu(e(o), be, Pe))), d = be;
      return;
    }
    const Ue = Pe === null ? !e(o)[be].hidden : e(o)[Pe].hidden, lt = nu(e(o), be, Pe);
    d = be;
    try {
      const ct = await Jt.hide(lt, Ue);
      _(o, Iw(e(o), ct.photos, ct.hidden)), _(i, { ...e(i), marked: ct.marked }), _(u, "");
    } catch (ct) {
      _(u, ct.message, !0);
    }
  }
  async function j(fe) {
    try {
      await navigator.clipboard.writeText(fe.join(`
`)), _(S, fe.length === 1 ? "ID copied" : `${bt(fe.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (be) {
      _(u, be.message, !0);
    }
  }
  function D(fe) {
    _(g, fe, !0), _(k, []), d = null;
  }
  function O() {
    _(b, !1), B();
  }
  function C(fe, be) {
    if (fe.pointerType !== "mouse" || be.hidden && !e(b) || !be.th) return;
    const Pe = fe.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Ue = Pe.right + 540 < document.documentElement.clientWidth;
        _(p, {
          src: au(be, { large: !0, show: e(b) }),
          x: Ue ? Pe.right + 10 : Math.max(10, Pe.left - 530),
          y: Math.max(10, Math.min(Pe.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function B() {
    clearTimeout(x), _(p, null);
  }
  hn(() => (document.title = "Triaged out", I(), B)), Pt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const fe = new IntersectionObserver(([be]) => be.isIntersecting && I(!0), { rootMargin: "1200px" });
    return fe.observe(e(m)), () => fe.disconnect();
  });
  var W = ay();
  zt("scroll", ln, B), zt("blur", ln, O), zt("visibilitychange", Lu, () => document.hidden && O());
  var H = Qe(W);
  ll(H, { title: "Triaged out" });
  var te = v(H, 2), K = f(te), Q = f(K);
  St(Q, 17, () => Eo, (fe) => fe.list, (fe, be) => {
    var Pe = jw(), Ue = f(Pe), lt = v(Ue);
    {
      var ct = (yt) => {
        var re = Fw(), se = f(re);
        L((Oe) => N(se, Oe), [() => bt(e(i)[e(be).list])]), y(yt, re);
      };
      G(lt, (yt) => {
        e(i) && yt(ct);
      });
    }
    L(() => {
      ve(Pe, "aria-pressed", e(be) === e(s)), N(Ue, e(be).title);
    }), ee("click", Pe, () => T(e(be))), y(fe, Pe);
  });
  var ue = v(Q, 2), me = f(ue);
  {
    var q = (fe) => {
      var be = Bw();
      L(() => ve(be, "aria-pressed", e(g))), ee("click", be, () => D(!e(g))), y(fe, be);
    };
    G(me, (fe) => {
      e(s).list !== "rules" && fe(q);
    });
  }
  var V = v(me, 2), Z = f(V), X = v(K, 2), xe = f(X), Ee = v(xe);
  {
    var de = (fe) => {
      var be = un();
      L((Pe) => N(be, `Another ${Pe ?? ""} have no preview to show.`), [() => bt(e(i).no_preview)]), y(fe, be);
    };
    G(Ee, (fe) => {
      e(s).list === "rules" && e(i)?.no_preview && fe(de);
    });
  }
  var le = v(X, 2);
  {
    var we = (fe) => {
      var be = Hw();
      y(fe, be);
    }, Ke = (fe) => {
      var be = qw();
      y(fe, be);
    };
    G(le, (fe) => {
      e(z) ? fe(we) : e(s).list === "picked" && fe(Ke, 1);
    });
  }
  var ge = v(le, 2);
  {
    var Re = (fe) => {
      var be = Yw();
      y(fe, be);
    };
    G(ge, (fe) => {
      e(b) && fe(Re);
    });
  }
  var ce = v(ge, 2);
  {
    var Se = (fe) => {
      var be = Uw(), Pe = f(be);
      L(() => N(Pe, `That did not work: ${e(u) ?? ""}`)), y(fe, be);
    };
    G(ce, (fe) => {
      e(u) && fe(Se);
    });
  }
  var Je = v(ce, 2);
  St(Je, 23, () => e(o), (fe) => fe.s, (fe, be, Pe) => {
    var Ue = Jw();
    let lt, ct;
    var yt = f(Ue);
    {
      var re = (je) => {
        var Ie = Ww(), dt = v(f(Ie), 2);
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
        var Ie = Gw(), dt = Qe(Ie), vt = v(dt, 2);
        {
          var xt = (gt) => {
            var J = Kw();
            y(gt, J);
          };
          G(vt, (gt) => {
            e(be).hidden && e(s).list !== "rules" && gt(xt);
          });
        }
        L((gt) => ve(dt, "src", gt), [() => au(e(be), { show: e(b) })]), y(je, Ie);
      }, Oe = (je) => {
        var Ie = Xw(), dt = f(Ie);
        L(() => N(dt, e(be).name ?? "No preview")), y(je, Ie);
      };
      G(yt, (je) => {
        e(be).hidden && !e(b) ? je(re) : e(be).th ? je(se, 1) : je(Oe, -1);
      });
    }
    var De = v(yt, 2);
    {
      var ht = (je) => {
        var Ie = Vw(), dt = f(Ie);
        L((vt) => N(dt, vt), [() => ru(e(be))]), y(je, Ie);
      }, pt = /* @__PURE__ */ U(() => ru(e(be)));
      G(De, (je) => {
        e(pt) && je(ht);
      });
    }
    L(
      (je, Ie, dt) => {
        lt = Xe(Ue, 1, "photo svelte-g686va", null, lt, je), ve(Ue, "aria-pressed", Ie), ve(Ue, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), ve(Ue, "title", e(be).name), ct = qt(Ue, "", ct, dt);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(k).includes(e(be).s)
        }),
        () => e(z) ? e(k).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": Dw(e(be)),
          "background-image": e(be).hidden && !e(b) && e(be).th ? `url(${Si(e(be).th)})` : null
        })
      ]
    ), ee("click", Ue, (je) => P(je, e(Pe))), zt("pointerenter", Ue, (je) => C(je, e(be))), zt("pointerleave", Ue, B), ee("contextmenu", Ue, (je) => {
      je.preventDefault(), B(), _(R, { x: je.clientX, y: je.clientY, s: e(be).s });
    }), y(fe, Ue);
  });
  var at = v(Je, 2);
  {
    var Te = (fe) => {
      var be = Zw();
      y(fe, be);
    }, Ae = (fe) => {
      var be = Qw(), Pe = f(be);
      L(() => N(Pe, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(fe, be);
    };
    G(at, (fe) => {
      e(c) ? fe(Te) : !e(o).length && !e(u) && fe(Ae, 1);
    });
  }
  var Ve = v(at, 2);
  Dn(Ve, (fe) => _(m, fe), () => e(m));
  var Ye = v(te, 2);
  {
    var ut = (fe) => {
      var be = na(), Pe = Qe(be);
      io(Pe, () => e(R), (Ue) => {
        {
          let lt = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ct) => () => j([ct]))(e(R).s)
            }
          ]);
          ki(Ue, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(lt);
            },
            onclose: () => _(R, null)
          });
        }
      }), y(fe, be);
    };
    G(Ye, (fe) => {
      e(R) && fe(ut);
    });
  }
  var ot = v(Ye, 2);
  {
    var Mt = (fe) => {
      var be = ty(), Pe = f(be);
      {
        var Ue = (ct) => {
          var yt = $w(), re = f(yt);
          L(() => N(re, e(S))), y(ct, yt);
        }, lt = (ct) => {
          var yt = ey(), re = Qe(yt), se = f(re), Oe = v(re, 2), De = f(Oe), ht = v(Oe, 2);
          L(
            (pt) => {
              N(se, `${pt ?? ""} selected`), N(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => bt(e(k).length)]
          ), ee("click", Oe, () => j(e(k))), ee("click", ht, () => _(k, [])), y(ct, yt);
        };
        G(Pe, (ct) => {
          e(S) ? ct(Ue) : ct(lt, -1);
        });
      }
      y(fe, be);
    };
    G(ot, (fe) => {
      (e(k).length || e(S)) && fe(Mt);
    });
  }
  var Ne = v(ot, 2);
  {
    var Ze = (fe) => {
      var be = ny();
      let Pe;
      L(() => {
        ve(be, "src", e(p).src), Pe = qt(be, "", Pe, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), y(fe, be);
    };
    G(Ne, (fe) => {
      e(p) && fe(Ze);
    });
  }
  L(() => {
    ve(V, "aria-pressed", e(b)), N(Z, e(b) ? "Blur hidden photos" : "Show hidden photos"), N(xe, `${e(s).about ?? ""} `);
  }), ee("click", V, () => e(b) ? O() : _(b, !0)), y(n, W), Nt();
}
jt(["click", "contextmenu"]);
var sy = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), oy = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), ly = /* @__PURE__ */ M("<div></div> <!>", 1);
function ti(n, t) {
  Lt(t, !0);
  let a = oe(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = oe(t, "onpress", 3, () => {
  }), s = oe(t, "word", 3, "marked"), o = oe(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ $(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(g, k) {
    if (g.pointerType !== "mouse") return;
    const S = g.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const R = S.right + 340 < document.documentElement.clientWidth;
        _(
          i,
          {
            s: k.s,
            x: R ? S.right + 10 : S.left - 330,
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
  var m = ly();
  zt("scroll", ln, d);
  var h = Qe(m);
  let p;
  St(h, 23, () => t.faces, (g) => g.id, (g, k, S) => {
    var R = sy();
    let z;
    var I = f(R);
    L(
      (T, P, j) => {
        ve(R, "aria-pressed", T), ve(R, "aria-label", `Face ${e(S) + 1}${P ?? ""}`), z = Xe(R, 1, "svelte-1v0n1ex", null, z, j), ve(I, "src", `/f/${e(k).id ?? ""}`);
      },
      [
        () => a().has(e(k).id),
        () => a().has(e(k).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(k).id) })
      ]
    ), ee("click", R, () => r()(e(k))), zt("pointerenter", R, (T) => u(T, e(k))), zt("pointerleave", R, d), y(g, R);
  });
  var x = v(h, 2);
  {
    var b = (g) => {
      var k = oy();
      let S;
      L(
        (R) => {
          ve(k, "src", R), S = qt(k, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => xs(e(i).s)]
      ), y(g, k);
    };
    G(x, (g) => {
      e(i) && g(b);
    });
  }
  L(() => p = Xe(h, 1, "faces svelte-1v0n1ex", null, p, { good: o() })), y(n, m), Nt();
}
jt(["click"]);
const su = 40;
function iy(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Mr = (n) => n.trim().split(/\s+/).join(" ");
function cy(n, t, a, r) {
  return r.size ? { action: "name", name: Mr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Mr(n), grp: t.grp };
}
const uy = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function dy(n) {
  return uy.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function ou(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function ni(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var fy = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), hy = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), vy = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function lu(n, t) {
  Lt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ $(Bt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Jt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), Mr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(cy(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = vy(), u = f(c);
  St(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, P) => {
    var j = fy();
    L(() => ve(j, "src", `/f/${P ?? ""}`)), y(T, j);
  });
  var d = v(u, 2), m = f(d), h = v(m, 2), p = v(d, 2), x = f(p), b = f(x), g = v(x, 2), k = f(g), S = v(g, 2), R = f(S), z = v(p, 2);
  {
    var I = (T) => {
      var P = hy(), j = f(P), D = f(j), O = v(j, 2);
      ti(O, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (C) => _(o, ni(e(o), C.id), !0)
      }), L((C) => N(D, C), [
        () => e(o).size ? `${bt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(T, P);
    };
    G(z, (T) => {
      e(s) && T(I);
    });
  }
  L(
    (T, P) => {
      ve(m, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(m, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, N(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(g, "aria-expanded", e(s) !== null), N(k, e(s) ? "Hide them" : "See them all"), S.disabled = a(), N(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Mr(e(r)),
      () => bt(t.group.photos)
    ]
  ), zt("submit", d, i), co(m, () => e(r), (T) => _(r, T)), ee("click", g, l), ee("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Nt();
}
jt(["click"]);
var gy = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), py = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), my = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), _y = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), iu = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), by = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), cu = /* @__PURE__ */ M("<button> </button>"), wy = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), yy = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), xy = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), ky = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function Sy(n, t) {
  Lt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ $(Bt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ $(Bt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(""), u = /* @__PURE__ */ $(!1);
  Pt(() => {
    t.version;
    const H = t.person.id;
    let te = !0;
    return Jt.faces({ person: H }).then(
      (K) => {
        te && (_(r, K.faces), _(s, K.wrong), _(o, ou(e(o), e(r)), !0), _(l, ou(e(l), e(s)), !0));
      },
      (K) => te && t.onfail(K)
    ), () => te = !1;
  });
  const d = /* @__PURE__ */ U(() => dy(e(r) ?? [])), m = (H) => _(o, ni(e(o), H.id), !0);
  async function h(H) {
    await t.onanswer(H) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function p(H) {
    H.preventDefault();
    const te = Mr(e(c));
    if (!te || te === t.person.name) return _(u, !1);
    const K = t.people.find((Q) => Q.id !== t.person.id && Q.name.toLowerCase() === te.toLowerCase());
    K && !confirm(`${K.name} is already here. Make ${t.person.name} and ${K.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: te }) && _(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (H) => t.onanswer({ action: "yes", person: t.person.id, faces: H });
  var g = ky(), k = Qe(g), S = f(k);
  {
    var R = (H) => {
      var te = gy(), K = f(te);
      oi(K);
      var Q = v(K, 2), ue = v(Q, 2);
      L(() => Q.disabled = a()), zt("submit", te, p), co(K, () => e(c), (me) => _(c, me)), ee("click", ue, () => _(u, !1)), y(H, te);
    }, z = (H) => {
      var te = py(), K = Qe(te), Q = f(K), ue = v(K, 2), me = f(ue), q = v(ue, 2), V = v(q, 2);
      L(
        (Z) => {
          N(Q, t.person.name), N(me, `See ${Z ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), V.disabled = a();
        },
        [() => bt(t.person.photos)]
      ), ee("click", ue, () => location.assign(`/?person=${t.person.id}`)), ee("click", q, () => (_(c, t.person.name, !0), _(u, !0))), ee("click", V, x), y(H, te);
    };
    G(S, (H) => {
      e(u) ? H(R) : H(z, -1);
    });
  }
  var I = v(k, 2);
  {
    var T = (H) => {
      var te = my();
      y(H, te);
    }, P = (H) => {
      var te = _y(), K = f(te);
      L(() => N(K, `No faces are ${t.person.name ?? ""}’s any more.`)), y(H, te);
    }, j = (H) => {
      var te = by(), K = Qe(te), Q = f(K);
      St(Q, 17, () => e(d), (Z) => Z.level, (Z, X) => {
        var xe = iu(), Ee = f(xe), de = v(Ee), le = f(de);
        L(
          (we) => {
            N(Ee, `${e(X).title ?? ""} `), N(le, we);
          },
          [() => bt(e(X).faces.length)]
        ), ee("click", xe, () => document.getElementById(e(X).level)?.scrollIntoView({ behavior: "smooth" })), y(Z, xe);
      });
      var ue = v(Q, 2);
      {
        var me = (Z) => {
          var X = iu(), xe = f(X), Ee = v(xe), de = f(Ee);
          L(
            (le) => {
              N(xe, `Not ${t.person.name ?? ""} `), N(de, le);
            },
            [() => bt(e(s).length)]
          ), ee("click", X, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), y(Z, X);
        };
        G(ue, (Z) => {
          e(s).length && Z(me);
        });
      }
      var q = v(K, 2), V = f(q);
      L(() => N(V, `Press the ones that are not ${t.person.name ?? ""}.`)), y(H, te);
    };
    G(I, (H) => {
      e(r) === null ? H(T) : e(d).length ? H(j, -1) : H(P, 1);
    });
  }
  var D = v(I, 2);
  St(D, 17, () => e(d), (H) => H.level, (H, te) => {
    const K = /* @__PURE__ */ U(() => e(te).faces.filter((de) => !e(o).has(de.id)).map((de) => de.id));
    var Q = wy(), ue = f(Q), me = f(ue), q = f(me), V = v(me, 2);
    {
      var Z = (de) => {
        var le = cu(), we = f(le);
        L(() => {
          le.disabled = a() || !e(K).length, N(we, e(K).length < e(te).faces.length ? "The unmarked ones are right" : "These are all right");
        }), ee("click", le, () => b(e(K))), y(de, le);
      };
      G(V, (de) => {
        e(te).level !== "said" && de(Z);
      });
    }
    var X = v(ue, 2), xe = f(X), Ee = v(X, 2);
    ti(Ee, {
      get faces() {
        return e(te).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: m
    }), L(() => {
      ve(Q, "id", e(te).level), N(q, e(te).title), N(xe, e(te).about);
    }), y(H, Q);
  });
  var O = v(D, 2);
  {
    var C = (H) => {
      var te = yy(), K = f(te), Q = f(K), ue = f(Q), me = v(Q, 2);
      {
        var q = (xe) => {
          var Ee = cu(), de = f(Ee);
          L(
            (le) => {
              Ee.disabled = a(), N(de, `${le ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${bt(e(l).size)} are`
            ]
          ), ee("click", Ee, () => b([...e(l)])), y(xe, Ee);
        };
        G(me, (xe) => {
          e(l).size && xe(q);
        });
      }
      var V = v(K, 2), Z = f(V), X = v(V, 2);
      ti(X, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (xe) => _(l, ni(e(l), xe.id), !0)
      }), L(() => {
        N(ue, `Not ${t.person.name ?? ""}`), N(Z, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), y(H, te);
    };
    G(O, (H) => {
      e(s).length && H(C);
    });
  }
  var B = v(O, 2);
  {
    var W = (H) => {
      var te = xy(), K = f(te), Q = f(K), ue = v(K, 2), me = f(ue), q = v(ue, 2), V = v(q, 2), Z = v(V, 2);
      L(
        (X, xe) => {
          N(Q, X), ue.disabled = a(), N(me, `Not ${t.person.name ?? ""}`), V.disabled = xe;
        },
        [
          () => bt(e(o).size),
          () => a() || !Mr(e(i))
        ]
      ), zt("submit", te, (X) => {
        X.preventDefault(), Mr(e(i)) && h({
          action: "name",
          name: Mr(e(i)),
          faces: [...e(o)]
        });
      }), ee("click", ue, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), co(q, () => e(i), (X) => _(i, X)), ee("click", Z, () => _(o, /* @__PURE__ */ new Set(), !0)), y(H, te);
    };
    G(B, (H) => {
      e(o).size && H(W);
    });
  }
  y(n, g), Nt();
}
jt(["click"]);
var My = /* @__PURE__ */ M("<option></option>"), Ey = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), Ty = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Ay = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), Ry = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Py = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), zy = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Oy = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), Cy = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), Ly = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Ny = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Iy = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), Dy = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Fy = /* @__PURE__ */ M("<button>Show more</button>"), jy = /* @__PURE__ */ M("<button> </button>"), By = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Hy = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function qy(n, t) {
  Lt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(""), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(Bt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ $(Bt(su)), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(!1);
  const m = /* @__PURE__ */ U(() => e(r)?.people.find((K) => K.id === e(i)) ?? null), h = /* @__PURE__ */ U(() => iy(e(r)?.groups ?? [])), p = /* @__PURE__ */ U(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (K) => _(s, K.message, !0);
  let b = 0;
  async function g() {
    clearTimeout(b);
    try {
      _(r, await Jt.people()), ui(l);
    } catch (K) {
      x(K);
    }
    e(r)?.matching && (b = setTimeout(g, 1200));
  }
  async function k(K) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: Q } = await Jt.name(K);
      return await g(), K.action === "rename" && S(Q, !0), !0;
    } catch (Q) {
      return x(Q), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(K, Q = !1) {
    const ue = K ? `/people?who=${K}` : "/people";
    Q ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), _(i, K, !0), scrollTo(0, 0);
  }
  hn(() => (g(), () => clearTimeout(b))), Pt(() => {
    document.title = e(m) ? `${e(m).name} · People` : "People";
  });
  var R = Hy();
  zt("popstate", ln, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Qe(R);
  ll(z, { title: "People" });
  var I = v(z, 2);
  St(I, 21, () => e(r)?.people ?? [], (K) => K.id, (K, Q) => {
    var ue = My(), me = {};
    L(() => {
      me !== (me = e(Q).name) && (ue.value = (ue.__value = e(Q).name) ?? "");
    }), y(K, ue);
  });
  var T = v(I, 2), P = f(T);
  {
    var j = (K) => {
      var Q = Ey(), ue = f(Q);
      L(() => N(ue, `That did not work: ${e(s) ?? ""}`)), y(K, Q);
    };
    G(P, (K) => {
      e(s) && K(j);
    });
  }
  var D = v(P, 2);
  {
    var O = (K) => {
      var Q = Ty();
      y(K, Q);
    };
    G(D, (K) => {
      e(r)?.failed && K(O);
    });
  }
  var C = v(D, 2);
  {
    var B = (K) => {
      var Q = na(), ue = Qe(Q);
      {
        var me = (q) => {
          var V = Ay();
          y(q, V);
        };
        G(ue, (q) => {
          e(s) || q(me);
        });
      }
      y(K, Q);
    }, W = (K) => {
      var Q = Ry();
      y(K, Q);
    }, H = (K) => {
      var Q = Py(), ue = Qe(Q), me = v(ue, 2);
      io(me, () => e(m).id, (q) => {
        Sy(q, {
          get person() {
            return e(m);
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
      }), ee("click", ue, () => S(null)), y(K, Q);
    }, te = (K) => {
      var Q = By(), ue = Qe(Q);
      {
        var me = (Te) => {
          var Ae = Ny();
          St(Ae, 21, () => e(r).people, (Ve) => Ve.id, (Ve, Ye) => {
            var ut = Ly(), ot = f(ut);
            {
              var Mt = (ct) => {
                var yt = zy();
                L(() => ve(yt, "src", `/f/${e(Ye).face ?? ""}`)), y(ct, yt);
              }, Ne = (ct) => {
                var yt = Oy();
                y(ct, yt);
              };
              G(ot, (ct) => {
                e(Ye).face ? ct(Mt) : ct(Ne, -1);
              });
            }
            var Ze = v(ot, 2), fe = f(Ze), be = v(Ze, 2), Pe = f(be), Ue = v(be, 2);
            {
              var lt = (ct) => {
                var yt = Cy(), re = f(yt);
                L((se) => N(re, `${se ?? ""} to check`), [() => bt(e(Ye).unsure)]), y(ct, yt);
              };
              G(Ue, (ct) => {
                e(Ye).unsure && ct(lt);
              });
            }
            L(
              (ct) => {
                N(fe, e(Ye).name), N(Pe, `${ct ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => bt(e(Ye).photos)]
            ), ee("click", ut, () => S(e(Ye).id)), y(Ve, ut);
          }), y(Te, Ae);
        };
        G(ue, (Te) => {
          e(r).people.length && Te(me);
        });
      }
      var q = v(ue, 2);
      {
        var V = (Te) => {
          var Ae = Dy(), Ve = v(f(Ae), 4);
          St(Ve, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (ot) => ot.grp, (ot, Mt) => {
            lu(ot, {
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
          var Ye = v(Ve, 2);
          {
            var ut = (ot) => {
              var Mt = Iy(), Ne = f(Mt), Ze = f(Ne);
              L((fe) => N(Ze, `Show all ${fe ?? ""}`), [() => bt(e(h).pets.length)]), ee("click", Ne, () => _(d, !0)), y(ot, Mt);
            };
            G(Ye, (ot) => {
              e(h).pets.length > a && !e(d) && ot(ut);
            });
          }
          y(Te, Ae);
        };
        G(q, (Te) => {
          e(h).pets.length && Te(V);
        });
      }
      var Z = v(q, 2), X = f(Z), xe = f(X), Ee = v(X, 2), de = f(Ee);
      {
        var le = (Te) => {
          var Ae = un("Finding more photos of the people you named…");
          y(Te, Ae);
        }, we = (Te) => {
          var Ae = un();
          L((Ve) => N(Ae, `${Ve ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => bt(e(h).likely.length)]), y(Te, Ae);
        }, Ke = (Te) => {
          var Ae = un("Everybody you seem to know has a name.");
          y(Te, Ae);
        };
        G(de, (Te) => {
          e(r).matching ? Te(le) : e(h).likely.length ? Te(we, 1) : Te(Ke, -1);
        });
      }
      var ge = v(Ee, 2);
      St(ge, 17, () => e(p).slice(0, e(c)), (Te) => Te.grp, (Te, Ae) => {
        lu(Te, {
          get group() {
            return e(Ae);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Re = v(ge, 2), ce = f(Re);
      {
        var Se = (Te) => {
          var Ae = Fy();
          ee("click", Ae, () => _(c, e(c) + su)), y(Te, Ae);
        };
        G(ce, (Te) => {
          e(p).length > e(c) && Te(Se);
        });
      }
      var Je = v(ce, 2);
      {
        var at = (Te) => {
          var Ae = jy(), Ve = f(Ae);
          L((Ye) => N(Ve, `Include ${Ye ?? ""} who look like strangers`), [() => bt(e(h).others.length)]), ee("click", Ae, () => _(u, !0)), y(Te, Ae);
        };
        G(Je, (Te) => {
          e(h).others.length && !e(u) && Te(at);
        });
      }
      L(() => N(xe, e(r).people.length ? "Who else is here" : "Who is here")), y(K, Q);
    };
    G(C, (K) => {
      e(r) === null ? K(B) : e(r).ready ? e(m) ? K(H, 2) : K(te, -1) : K(W, 1);
    });
  }
  y(n, R), Nt();
}
jt(["click"]);
Zv();
wi();
const Yy = { "/add": Vg, "/people": qy, "/out": ry };
ch(Yy[location.pathname] ?? Lw, { target: document.getElementById("app") });
