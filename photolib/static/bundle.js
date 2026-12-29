var Ho = Array.isArray, xd = Array.prototype.indexOf, So = Array.prototype.includes, qo = Array.from, kd = Object.defineProperty, ts = Object.getOwnPropertyDescriptor, Sd = Object.getOwnPropertyDescriptors, Yc = Object.prototype, Md = Array.prototype, Ul = Object.getPrototypeOf, xi = Object.isExtensible;
function Ed(t) {
  return typeof t == "function";
}
const jt = () => {
};
function Td(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function Uc() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function Wl(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function zr(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const Pn = 2, is = 4, Yo = 8, Wc = 1 << 24, ua = 16, fa = 32, er = 64, yl = 128, da = 512, Sn = 1024, Mn = 2048, ka = 4096, Un = 8192, na = 16384, Fr = 32768, xl = 1 << 25, tr = 65536, Mo = 1 << 17, Ad = 1 << 18, gs = 1 << 19, Rd = 1 << 20, Da = 1 << 25, Ir = 65536, Eo = 1 << 21, ns = 1 << 22, hr = 1 << 23, Or = Symbol("$state"), Pd = Symbol("legacy props"), zd = Symbol(""), Kc = Symbol("attributes"), kl = Symbol("class"), Sl = Symbol("style"), Ml = Symbol("text"), mo = Symbol("form reset"), Qs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Od = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Gc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Cd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Ld(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Nd(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Id() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Dd(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Fd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function jd(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Bd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Hd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function qd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Yd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ud = 1, Wd = 2, Xc = 4, Kd = 8, Gd = 16, Xd = 1, Vd = 4, Jd = 8, Zd = 16, Qd = 1, $d = 2, ef = 4, Vc = 1, tf = 2, kn = Symbol("uninitialized"), nf = "http://www.w3.org/1999/xhtml";
function af() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function rf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function sf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Jc(t) {
  return t === this.v;
}
function of(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function Zc(t) {
  return !of(t, this.v);
}
const lf = [];
function ki(t, n = !1, a = !1) {
  return bo(t, /* @__PURE__ */ new Map(), "", lf, null, a);
}
function bo(t, n, a, r, s = null, o = !1) {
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
    if (Ho(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = bo(u, n, a, r, null, o));
      }
      return i;
    }
    if (Ul(t) === Yc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = bo(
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
      return bo(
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
let Cn = null;
function cs(t) {
  Cn = t;
}
function Pt(t, n = !1, a) {
  Cn = {
    p: Cn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Ct
    ),
    l: null
  };
}
function zt(t) {
  var n = (
    /** @type {ComponentContext} */
    Cn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      bu(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, Cn = n.p, t ?? /** @type {T} */
  {};
}
function Qc() {
  return !0;
}
let Rr = [];
function $c() {
  var t = Rr;
  Rr = [], Td(t);
}
function wa(t) {
  if (Rr.length === 0 && !Ys) {
    var n = Rr;
    queueMicrotask(() => {
      n === Rr && $c();
    });
  }
  Rr.push(t);
}
function cf() {
  for (; Rr.length > 0; )
    $c();
}
function eu(t) {
  var n = Ct;
  if (n === null)
    return Ft.f |= hr, t;
  if ((n.f & Fr) === 0 && (n.f & is) === 0)
    throw t;
  dr(t, n);
}
function dr(t, n) {
  if (!(n !== null && (n.f & na) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & yl) !== 0) {
        if ((n.f & Fr) === 0)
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
const uf = -7169;
function gn(t, n) {
  t.f = t.f & uf | n;
}
function Kl(t) {
  (t.f & da) !== 0 || t.deps === null ? gn(t, Sn) : gn(t, ka);
}
function tu(t) {
  if (t !== null)
    for (const n of t)
      (n.f & Pn) === 0 || (n.f & Ir) === 0 || (n.f ^= Ir, tu(
        /** @type {Derived} */
        n.deps
      ));
}
function nu(t, n, a) {
  (t.f & Mn) !== 0 ? n.add(t) : (t.f & ka) !== 0 && a.add(t), tu(t.deps), gn(t, Sn);
}
let lo = !1;
function df(t) {
  var n = lo;
  try {
    return lo = !1, [t(), lo];
  } finally {
    lo = n;
  }
}
function Gl(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, wa(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Si = !1;
function ff() {
  Si || (Si = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[mo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function hf(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  to(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function Ba(t) {
  var n = Ft, a = Ct;
  ha(null), ja(null);
  try {
    return t();
  } finally {
    ha(n), ja(a);
  }
}
function vf(t, n, a, r = a) {
  t.addEventListener(n, () => Ba(a));
  const s = (
    /** @type {any} */
    t[mo]
  );
  s ? t[mo] = () => {
    s(), r(!0);
  } : t[mo] = () => r(!0), ff();
}
function au(t) {
  let n = 0, a = Dr(0), r;
  return () => {
    Zl() && (e(a), Uo(() => (n === 0 && (r = mn(() => t(() => Us(a)))), n += 1, () => {
      wa(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, Us(a));
      });
    })));
  };
}
var gf = tr | gs;
function pf(t, n, a, r) {
  new mf(t, n, a, r);
}
class mf {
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
  #b = au(() => (this.#d = Dr(this.#g), () => {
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
        Ct
      );
      l.b = this, l.f |= yl, r(o);
    }, this.parent = /** @type {Effect} */
    Ct.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = ms(() => {
      this.#h();
    }, gf);
  }
  #m() {
    try {
      this.#o = ia(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(n);
    wa(s), a && (this.#i = ia(() => {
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
  #_(n) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        sf();
        return;
      }
      a = !0, r && Yd(), this.#i !== null && Lr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        dr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = ia(() => n(this.#e)), wa(() => {
      var a = this.#s = document.createDocumentFragment(), r = Za();
      a.append(r), this.#o = this.#v(() => ia(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Lr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ot
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = ia(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        $l(this.#o, n);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = ia(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ot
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
    nu(n, this.#f, this.#p);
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
    var a = Ct, r = Ft, s = Cn;
    ja(this.#r), ha(this.#r), cs(this.#r.ctx);
    try {
      return vr.ensure(), n();
    } catch (o) {
      return eu(o), null;
    } finally {
      ja(a), ha(r), cs(s);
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
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && Lr(this.#a, () => {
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
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, wa(() => {
      this.#u = !1, this.#d && us(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    Ot?.is_fork ? (this.#o && Ot.skip_effect(this.#o), this.#a && Ot.skip_effect(this.#a), this.#i && Ot.skip_effect(this.#i), Ot.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Xn(this.#o), this.#o = null), this.#a && (Xn(this.#a), this.#a = null), this.#i && (Xn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return ia(() => {
            var i = (
              /** @type {Effect} */
              Ct
            );
            i.b = this, i.f |= yl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return dr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    wa(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        dr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => dr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function bf(t, n, a, r) {
  const s = Ks;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ct
  ), c = _f(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & na) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (k) {
        dr(k, i);
      }
      To();
    }
  }
  var v = ru();
  if (a.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(a.map((g) => /* @__PURE__ */ wf(g))).then(d).catch((g) => dr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), To();
  }) : h();
}
function _f() {
  var t = (
    /** @type {Effect} */
    Ct
  ), n = Ft, a = Cn, r = (
    /** @type {Batch} */
    Ot
  );
  return function(o = !0) {
    ja(t), ha(n), cs(a), o && (t.f & na) === 0 && (r?.activate(), r?.apply());
  };
}
function To(t = !0) {
  ja(null), ha(null), cs(null), t && Ot?.deactivate();
}
function ru() {
  var t = (
    /** @type {Effect} */
    Ct
  ), n = t.b, a = (
    /** @type {Batch} */
    Ot
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function Ks(t) {
  var n = Pn | Mn;
  return Ct !== null && (Ct.f |= gs), {
    ctx: Cn,
    deps: null,
    effects: null,
    equals: Jc,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      kn
    ),
    wv: 0,
    parent: Ct,
    ac: null
  };
}
const Ds = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function wf(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Ct
  );
  r === null && Cd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Dr(
    /** @type {V} */
    kn
  ), l = !Ft, i = /* @__PURE__ */ new Set();
  return Nf(() => {
    var c = (
      /** @type {Effect} */
      Ct
    ), u = Uc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== Qs && u.reject(g);
      }).finally(To);
    } catch (g) {
      u.reject(g), To();
    }
    var d = (
      /** @type {Batch} */
      Ot
    );
    if (l) {
      if ((c.f & Fr) !== 0)
        var v = ru();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Ds);
      else
        for (const g of i.values())
          g.reject(Ds);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, k = void 0) => {
      v?.(), i.delete(u), k !== Ds && (d.activate(), k ? (o.f |= hr, us(o, k)) : ((o.f & hr) !== 0 && (o.f ^= hr), us(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), to(() => {
    for (const c of i)
      c.reject(Ds);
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
function Y(t) {
  const n = /* @__PURE__ */ Ks(t);
  return ku(n), n;
}
// @__NO_SIDE_EFFECTS__
function $s(t) {
  const n = /* @__PURE__ */ Ks(t);
  return n.equals = Zc, n;
}
function yf(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      Xn(
        /** @type {Effect} */
        n[a]
      );
  }
}
function Xl(t) {
  var n, a = Ct, r = t.parent;
  if (!nr && r !== null && t.v !== kn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (na | Un)) !== 0)
    return af(), t.v;
  ja(r);
  try {
    t.f &= ~Ir, yf(t), n = Tu(t);
  } finally {
    ja(a);
  }
  return n;
}
function su(t) {
  var n = Xl(t);
  if (!t.equals(n) && (t.wv = Mu(), (!Ot?.is_fork || t.deps === null) && (Ot !== null ? (Ot.capture(t, n, !0), El?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    gn(t, Sn);
    return;
  }
  nr || (ya !== null ? (Zl() || Ot?.is_fork) && ya.set(t, n) : Kl(t));
}
function xf(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && Ba(() => {
        n.ac.abort(Qs), n.ac = null;
      }), n.fn !== null && (n.teardown = jt), Gs(n, 0), Ql(n));
}
function ou(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && ds(n);
}
let $o = null, Ur = null, Ot = null, El = null, ya = null, Tl = null, Ys = !1, el = !1, Qr = null, _o = null;
var Mi = 0;
let kf = 1;
class vr {
  id = kf++;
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
    Ur === null ? $o = Ur = this : (Ur.#t = this, this.#n = Ur), Ur = this;
  }
  #b() {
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
        gn(s, Mn), a(s);
      for (s of r.m)
        gn(s, ka), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, Mi++ > 1e3 && (this.#v(), Mf());
    for (const c of this.#c)
      this.#u.delete(c), gn(c, Mn), this.schedule(c);
    for (const c of this.#u)
      gn(c, ka), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = Qr = [], r = [], s = _o = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw cu(c), this.#b() || this.discard(), u;
      }
    if (Ot = null, s.length > 0) {
      var o = vr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Qr = null, _o = null, this.#b()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        iu(c, u);
      s.length > 0 && /** @type {unknown} */
      Ot.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), El = this, Ei(r), Ei(a), El = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ot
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
    n.f ^= Sn;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (fa | er)) !== 0, i = l && (o & Sn) !== 0, c = i || (o & Un) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Sn : (o & is) !== 0 ? a.push(s) : no(s) && ((o & ua) !== 0 && this.#u.add(s), ds(s));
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
      if (s !== null && !((r.f & Pn) !== 0 && (r.f & (Mn | ka)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Pn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ns | ua) && !this.async_deriveds.has(l) && (this.#u.delete(l), gn(l, Mn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#v(), Ot = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(n) {
    for (var a = 0; a < n.length; a += 1)
      nu(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== kn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & hr) === 0 && (this.current.set(n, [a, r]), ya?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    Ot = this;
  }
  deactivate() {
    Ot = null, ya = null;
  }
  flush() {
    try {
      el = !0, Ot = this, this.#m();
    } finally {
      Mi = 0, Tl = null, Qr = null, _o = null, el = !1, Ot = null, ya = null, Cr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(Ds);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let v = $o; v !== null; v = v.#t) {
      var n = v.id < this.id, a = [];
      for (const [h, [g, k]] of this.current) {
        if (v.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (n && g !== r)
            v.current.set(h, [g, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (n)
        for (const [h, g] of this.async_deriveds) {
          const k = v.async_deriveds.get(h);
          k && g.promise.then(k.resolve).catch(k.reject);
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
                (g.f & (ua | ns)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            lu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const k = this.current.get(h);
            return k ? k[0] !== g[0] || k[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (na | Un | Mo)) === 0 && Vl(h, u, i) && ((h.f & (ns | ua)) !== 0 ? (gn(h, Mn), v.schedule(h)) : v.#c.add(h));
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
    this.#d || (this.#d = !0, wa(() => {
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
    return (this.#i ??= Uc()).promise;
  }
  static ensure() {
    if (Ot === null) {
      const n = Ot = new vr();
      !el && !Ys && wa(() => {
        n.#e || n.flush();
      });
    }
    return Ot;
  }
  apply() {
    {
      ya = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (Tl = n, n.b?.is_pending && (n.f & (is | Yo | Wc)) !== 0 && (n.f & Fr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Qr !== null && a === Ct && (Ft === null || (Ft.f & Pn) === 0))
        return;
      if ((r & (er | fa)) !== 0) {
        if ((r & Sn) === 0)
          return;
        a.f ^= Sn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? $o = a : n.#t = a, a === null ? Ur = n : a.#n = n, this.linked = !1;
    }
  }
}
function Sf(t) {
  var n = Ys;
  Ys = !0;
  try {
    for (var a; ; ) {
      if (cf(), Ot === null)
        return (
          /** @type {T} */
          a
        );
      Ot.flush();
    }
  } finally {
    Ys = n;
  }
}
function Mf() {
  try {
    Fd();
  } catch (t) {
    dr(t, Tl);
  }
}
let Wa = null;
function Ei(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (na | Un)) === 0 && no(r) && (Wa = /* @__PURE__ */ new Set(), ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && wu(r), Wa?.size > 0)) {
        Cr.clear();
        for (const s of Wa) {
          if ((s.f & (na | Un)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Wa.has(l) && (Wa.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (na | Un)) === 0 && ds(c);
          }
        }
        Wa.clear();
      }
    }
    Wa = null;
  }
}
function lu(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Pn) !== 0 ? lu(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (ns | ua)) !== 0 && (o & Mn) === 0 && Vl(s, n, r) && (gn(s, Mn), Jl(
        /** @type {Effect} */
        s
      ));
    }
}
function Vl(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (So.call(n, s))
        return !0;
      if ((s.f & Pn) !== 0 && Vl(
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
function Jl(t) {
  Ot.schedule(t);
}
function iu(t, n) {
  if (!((t.f & fa) !== 0 && (t.f & Sn) !== 0)) {
    (t.f & Mn) !== 0 ? n.d.push(t) : (t.f & ka) !== 0 && n.m.push(t), gn(t, Sn);
    for (var a = t.first; a !== null; )
      iu(a, n), a = a.next;
  }
}
function cu(t) {
  gn(t, Sn);
  for (var n = t.first; n !== null; )
    cu(n), n = n.next;
}
let Ao = /* @__PURE__ */ new Set();
const Cr = /* @__PURE__ */ new Map();
let uu = !1;
function Dr(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Jc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function $(t, n) {
  const a = Dr(t);
  return ku(a), a;
}
// @__NO_SIDE_EFFECTS__
function Ef(t, n = !1, a = !0) {
  const r = Dr(t);
  return n || (r.equals = Zc), r;
}
function b(t, n, a = !1) {
  Ft !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!xa || (Ft.f & Mo) !== 0) && Qc() && (Ft.f & (Pn | ua | ns | Mo)) !== 0 && (Fa === null || !Fa.has(t)) && qd();
  let r = a ? It(n) : n;
  return us(t, r, _o);
}
function us(t, n, a = null) {
  if (!t.equals(n)) {
    Cr.set(t, nr ? n : t.v);
    var r = vr.ensure();
    if (r.capture(t, n), (t.f & Pn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Mn) !== 0 && Xl(s), ya === null && Kl(s);
    }
    t.wv = Mu(), fu(t, Mn, a), Ct !== null && (Ct.f & Sn) !== 0 && (Ct.f & (fa | er)) === 0 && (oa === null ? Ff([t]) : oa.push(t)), !r.is_fork && Ao.size > 0 && !uu && Tf();
  }
  return n;
}
function Tf() {
  uu = !1;
  for (const t of Ao) {
    (t.f & Sn) !== 0 && gn(t, ka);
    let n;
    try {
      n = no(t);
    } catch {
      n = !0;
    }
    n && ds(t);
  }
  Ao.clear();
}
function du(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return b(t, a), r;
}
function Us(t) {
  b(t, t.v + 1);
}
function fu(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Mn) === 0;
      if (c && gn(l, n), (i & Mo) !== 0)
        Ao.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Pn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ya?.delete(u), (i & Ir) === 0 && (i & da && (Ct === null || (Ct.f & Eo) === 0) && (l.f |= Ir), fu(u, ka, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & ua) !== 0 && Wa !== null && Wa.add(d), a !== null ? a.push(d) : Jl(d);
      }
    }
}
function It(t) {
  if (typeof t != "object" || t === null || Or in t)
    return t;
  const n = Ul(t);
  if (n !== Yc && n !== Md)
    return t;
  var a = /* @__PURE__ */ new Map(), r = Ho(t), s = /* @__PURE__ */ $(0), o = Nr, l = (i) => {
    if (Nr === o)
      return i();
    var c = Ft, u = Nr;
    ha(null), Ri(o);
    var d = i();
    return ha(c), Ri(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Bd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ $(u.value);
          return a.set(c, v), v;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ $(kn));
            a.set(c, d), Us(s);
          }
        } else
          b(u, kn), Us(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Or)
          return t;
        var d = a.get(c), v = c in i;
        if (d === void 0 && (!v || ts(i, c)?.writable) && (d = l(() => {
          var g = It(v ? i[c] : kn), k = /* @__PURE__ */ $(g);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === kn ? void 0 : h;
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
          if (v !== void 0 && h !== kn)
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
        if (c === Or)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== kn || Reflect.has(i, c);
        if (u !== void 0 || Ct !== null && (!d || ts(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? It(i[c]) : kn, g = /* @__PURE__ */ $(h);
            return g;
          }), a.set(c, u));
          var v = e(u);
          if (v === kn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = a.get(c), h = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var k = a.get(g + "");
            k !== void 0 ? b(k, kn) : g in i && (k = l(() => /* @__PURE__ */ $(kn)), a.set(g + "", k));
          }
        if (v === void 0)
          (!h || ts(i, c)?.writable) && (v = l(() => /* @__PURE__ */ $(void 0)), b(v, It(u)), a.set(c, v));
        else {
          h = v.v !== kn;
          var m = l(() => It(u));
          b(v, m);
        }
        var _ = Reflect.getOwnPropertyDescriptor(i, c);
        if (_?.set && _.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var S = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= S.v && b(S, M + 1);
          }
          Us(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = a.get(v);
          return h === void 0 || h.v !== kn;
        });
        for (var [u, d] of a)
          d.v !== kn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Hd();
      }
    }
  );
}
function Ti(t) {
  try {
    if (t !== null && typeof t == "object" && Or in t)
      return t[Or];
  } catch {
  }
  return t;
}
function Af(t, n) {
  return Object.is(Ti(t), Ti(n));
}
var an, hu, vu, gu, pu;
function Rf() {
  if (an === void 0) {
    an = window, hu = document, vu = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    gu = ts(n, "firstChild").get, pu = ts(n, "nextSibling").get, xi(t) && (t[kl] = void 0, t[Kc] = null, t[Sl] = void 0, t.__e = void 0), xi(a) && (a[Ml] = void 0);
  }
}
function Za(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function Ka(t) {
  return (
    /** @type {TemplateNode | null} */
    gu.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function eo(t) {
  return (
    /** @type {TemplateNode | null} */
    pu.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ Ka(t);
}
function $e(t, n = !1) {
  {
    var a = /* @__PURE__ */ Ka(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ eo(a) : a;
  }
}
function p(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ eo(r);
  return r;
}
function Pf(t) {
  t.textContent = "";
}
function mu() {
  return !1;
}
function zf(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Of(t) {
  Ct === null && (Ft === null && Dd(), Id()), nr && Nd();
}
function Cf(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function ar(t, n) {
  var a = Ct;
  a !== null && (a.f & Un) !== 0 && (t |= Un);
  var r = {
    ctx: Cn,
    deps: null,
    nodes: null,
    f: t | Mn | da,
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
  Ot?.register_created_effect(r);
  var s = r;
  if ((t & is) !== 0)
    Qr !== null ? Qr.push(r) : vr.ensure().schedule(r);
  else if (n !== null) {
    try {
      ds(r);
    } catch (l) {
      throw Xn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & gs) === 0 && (s = s.first, (t & ua) !== 0 && (t & tr) !== 0 && s !== null && (s.f |= tr));
  }
  if (s !== null && (s.parent = a, a !== null && Cf(s, a), Ft !== null && (Ft.f & Pn) !== 0 && (t & er) === 0)) {
    var o = (
      /** @type {Derived} */
      Ft
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Zl() {
  return Ft !== null && !xa;
}
function to(t) {
  const n = ar(Yo, null);
  return gn(n, Sn), n.teardown = t, n;
}
function At(t) {
  Of();
  var n = (
    /** @type {Effect} */
    Ct.f
  ), a = !Ft && (n & fa) !== 0 && Cn !== null && !Cn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Cn
    );
    (r.e ??= []).push(t);
  } else
    return bu(t);
}
function bu(t) {
  return ar(is | Rd, t);
}
function Lf(t) {
  vr.ensure();
  const n = ar(er | gs, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? Lr(n, () => {
      Xn(n), r(void 0);
    }) : (Xn(n), r(void 0));
  });
}
function ps(t) {
  return ar(is, t);
}
function Nf(t) {
  return ar(ns | gs, t);
}
function Uo(t, n = 0) {
  return ar(Yo | n, t);
}
function F(t, n = [], a = [], r = []) {
  bf(r, n, a, (s) => {
    ar(Yo, () => {
      t(...s.map(e));
    });
  });
}
function ms(t, n = 0) {
  var a = ar(ua | n, t);
  return a;
}
function ia(t) {
  return ar(fa | gs, t);
}
function _u(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = nr, r = Ft;
    Ai(!0), ha(null);
    try {
      n.call(null);
    } finally {
      Ai(a), ha(r);
    }
  }
}
function Ql(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Ba(() => {
      s.abort(Qs);
    });
    var r = a.next;
    (a.f & er) !== 0 ? a.parent = null : Xn(a, n), a = r;
  }
}
function If(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & fa) === 0 && Xn(n), n = a;
  }
}
function Xn(t, n = !0) {
  var a = !1;
  (n || (t.f & Ad) !== 0) && t.nodes !== null && t.nodes.end !== null && (Df(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= xl, Ql(t, n && !a), Gs(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  _u(t), t.f ^= xl, t.f |= na;
  var s = t.parent;
  s !== null && s.first !== null && wu(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Df(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ eo(t);
    t.remove(), t = a;
  }
}
function wu(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function Lr(t, n, a = !0) {
  var r = [];
  yu(t, r, !0);
  var s = () => {
    a && Xn(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function yu(t, n, a) {
  if ((t.f & Un) === 0) {
    t.f ^= Un;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & er) === 0) {
        var l = (s.f & tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & fa) !== 0 && (t.f & ua) !== 0;
        yu(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function Ro(t) {
  xu(t, !0);
}
function xu(t, n) {
  if ((t.f & Un) !== 0) {
    t.f ^= Un, (t.f & Sn) === 0 && (gn(t, Mn), vr.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & tr) !== 0 || (a.f & fa) !== 0;
      xu(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function $l(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ eo(a);
      n.append(a), a = s;
    }
}
let wo = !1, nr = !1;
function Ai(t) {
  nr = t;
}
let Ft = null, xa = !1;
function ha(t) {
  Ft = t;
}
let Ct = null;
function ja(t) {
  Ct = t;
}
let Fa = null;
function ku(t) {
  Ft !== null && (Fa ??= /* @__PURE__ */ new Set()).add(t);
}
let Kn = null, ta = 0, oa = null;
function Ff(t) {
  oa = t;
}
let Su = 1, Pr = 0, Nr = Pr;
function Ri(t) {
  Nr = t;
}
function Mu() {
  return ++Su;
}
function no(t) {
  var n = t.f;
  if ((n & Mn) !== 0)
    return !0;
  if (n & Pn && (t.f &= ~Ir), (n & ka) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (no(
        /** @type {Derived} */
        o
      ) && su(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & da) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ya === null && gn(t, Sn);
  }
  return !1;
}
function Eu(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(Fa !== null && Fa.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Pn) !== 0 ? Eu(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? gn(o, Mn) : (o.f & Sn) !== 0 && gn(o, ka), Jl(
        /** @type {Effect} */
        o
      ));
    }
}
function Tu(t) {
  var n = Kn, a = ta, r = oa, s = Ft, o = Fa, l = Cn, i = xa, c = Nr, u = t.f;
  Kn = /** @type {null | Value[]} */
  null, ta = 0, oa = null, Ft = (u & (fa | er)) === 0 ? t : null, Fa = null, cs(t.ctx), xa = !1, Nr = ++Pr, t.ac !== null && (Ba(() => {
    t.ac.abort(Qs);
  }), t.ac = null);
  try {
    t.f |= Eo;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= Fr;
    var h = t.deps, g = Ot?.is_fork;
    if (Kn !== null) {
      var k;
      if (g || Gs(t, ta), h !== null && ta > 0)
        for (h.length = ta + Kn.length, k = 0; k < Kn.length; k++)
          h[ta + k] = Kn[k];
      else
        t.deps = h = Kn;
      if (Zl() && (t.f & da) !== 0)
        for (k = ta; k < h.length; k++)
          (h[k].reactions ??= []).push(t);
    } else !g && h !== null && ta < h.length && (Gs(t, ta), h.length = ta);
    if (Qc() && oa !== null && !xa && h !== null && (t.f & (Pn | ka | Mn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      oa.length; k++)
        Eu(
          oa[k],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (Pr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = Pr;
      if (n !== null)
        for (const m of n)
          m.rv = Pr;
      oa !== null && (r === null ? r = oa : r.push(.../** @type {Source[]} */
      oa));
    }
    return (t.f & hr) !== 0 && (t.f ^= hr), v;
  } catch (m) {
    return eu(m);
  } finally {
    t.f ^= Eo, Kn = n, ta = a, oa = r, Ft = s, Fa = o, cs(l), xa = i, Nr = c;
  }
}
function jf(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = xd.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & Pn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Kn === null || !So.call(Kn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & da) !== 0 && (o.f ^= da, o.f &= ~Ir), o.v !== kn && Kl(o), o.ac !== null && Ba(() => {
      o.ac.abort(Qs), o.ac = null, gn(o, Mn);
    }), xf(o), Gs(o, 0);
  }
}
function Gs(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      jf(t, a[r]);
}
function ds(t) {
  var n = t.f;
  if ((n & na) === 0) {
    gn(t, Sn);
    var a = Ct, r = wo;
    Ct = t, wo = (n & (fa | er)) === 0;
    try {
      (n & (ua | Wc)) !== 0 ? If(t) : Ql(t), _u(t);
      var s = Tu(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Su;
      var o;
    } finally {
      wo = r, Ct = a;
    }
  }
}
async function gr() {
  await Promise.resolve(), Sf();
}
function e(t) {
  var n = t.f, a = (n & Pn) !== 0;
  if (Ft !== null && !xa) {
    var r = Ct !== null && (Ct.f & na) !== 0;
    if (!r && (Fa === null || !Fa.has(t))) {
      var s = Ft.deps;
      if ((Ft.f & Eo) !== 0)
        t.rv < Pr && (t.rv = Pr, Kn === null && s !== null && s[ta] === t ? ta++ : Kn === null ? Kn = [t] : Kn.push(t));
      else {
        Ft.deps ??= [], So.call(Ft.deps, t) || Ft.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Ft] : So.call(o, Ft) || o.push(Ft);
      }
    }
  }
  if (nr && Cr.has(t))
    return Cr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (nr) {
      var i = l.v;
      return ((l.f & Sn) === 0 && l.reactions !== null || Ru(l)) && (i = Xl(l)), Cr.set(l, i), i;
    }
    var c = (l.f & da) === 0 && !xa && Ft !== null && (wo || (Ft.f & da) !== 0), u = (l.f & Fr) === 0;
    no(l) && (c && (l.f |= da), su(l)), c && !u && (ou(l), Au(l));
  }
  if (ya?.has(t))
    return ya.get(t);
  if ((t.f & hr) !== 0)
    throw t.v;
  return t.v;
}
function Au(t) {
  if (t.f |= da, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & Pn) !== 0 && (n.f & da) === 0 && (ou(
        /** @type {Derived} */
        n
      ), Au(
        /** @type {Derived} */
        n
      ));
}
function Ru(t) {
  if (t.v === kn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (Cr.has(n) || (n.f & Pn) !== 0 && Ru(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function mn(t) {
  var n = xa;
  try {
    return xa = !0, t();
  } finally {
    xa = n;
  }
}
const Bf = ["touchstart", "touchmove"];
function Hf(t) {
  return Bf.includes(t);
}
const Fs = Symbol("events"), Pu = /* @__PURE__ */ new Set(), Al = /* @__PURE__ */ new Set();
function zu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || Rl.call(n, o), !o.cancelBubble)
      return Ba(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? wa(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function qf(t, n, a, r = {}) {
  var s = zu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function Tt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = zu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && to(() => {
    n.removeEventListener(t, l, o);
  });
}
function V(t, n, a) {
  (n[Fs] ??= {})[t] = a;
}
function Nt(t) {
  for (var n = 0; n < t.length; n++)
    Pu.add(t[n]);
  for (var a of Al)
    a(t);
}
let Pi = null;
function Rl(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  Pi = t;
  var l = 0, i = Pi === t && t[Fs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[Fs] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    kd(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Ft, v = Ct;
    ha(null), ja(null);
    try {
      for (var h, g = []; o !== null && o !== n; ) {
        try {
          var k = o[Fs]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && k.call(o, t);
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
      t[Fs] = n, delete t.currentTarget, ha(d), ja(v);
    }
  }
}
const Yf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Uf(t) {
  return (
    /** @type {string} */
    Yf?.createHTML(t) ?? t
  );
}
function Ou(t) {
  var n = zf("template");
  return n.innerHTML = Uf(t.replaceAll("<!>", "<!---->")), n.content;
}
function fs(t, n) {
  var a = (
    /** @type {Effect} */
    Ct
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(t, n) {
  var a = (n & Vc) !== 0, r = (n & tf) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ou(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Ka(s)));
    var l = (
      /** @type {TemplateNode} */
      r || vu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ka(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      fs(i, c);
    } else
      fs(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Wf(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & Vc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Ou(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Ka(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Ka(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ka(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Ka(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ka(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      fs(d, v);
    } else
      fs(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Vn(t, n) {
  return /* @__PURE__ */ Wf(t, n, "svg");
}
function ln(t = "") {
  {
    var n = Za(t + "");
    return fs(n, n), n;
  }
}
function Gn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = Za();
  return t.append(n, a), fs(n, a), t;
}
function y(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let Pl = !0;
function j(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[Ml] ??= t.nodeValue) && (t[Ml] = a, t.nodeValue = `${a}`);
}
function Kf(t, n) {
  return Gf(t, n);
}
const io = /* @__PURE__ */ new Map();
function Gf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Rf();
  var c = void 0, u = Lf(() => {
    var d = a ?? n.appendChild(Za());
    pf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Pt({});
        var k = (
          /** @type {ComponentContext} */
          Cn
        );
        o && (k.c = o), s && (r.$$events = s), Pl = l, c = t(g, r) || {}, Pl = !0, zt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var k = 0; k < g.length; k++) {
        var m = g[k];
        if (!v.has(m)) {
          v.add(m);
          var _ = Hf(m);
          for (const O of [n, document]) {
            var S = io.get(O);
            S === void 0 && (S = /* @__PURE__ */ new Map(), io.set(O, S));
            var M = S.get(m);
            M === void 0 ? (O.addEventListener(m, Rl, { passive: _ }), S.set(m, 1)) : S.set(m, M + 1);
          }
        }
      }
    };
    return h(qo(Pu)), Al.add(h), () => {
      for (var g of v)
        for (const _ of [n, document]) {
          var k = (
            /** @type {Map<string, number>} */
            io.get(_)
          ), m = (
            /** @type {number} */
            k.get(g)
          );
          --m == 0 ? (_.removeEventListener(g, Rl), k.delete(g), k.size === 0 && io.delete(_)) : k.set(g, m);
        }
      Al.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Xf.set(c, u), c;
}
let Xf = /* @__PURE__ */ new WeakMap();
class Wo {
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
        Ro(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Ro(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Xn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            $l(l, u), u.append(Za()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Xn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Lr(l, i, !1)) : i();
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
      a.includes(r) || (Xn(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      Ot
    ), s = mu();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = Za();
        o.append(l), this.#t.set(n, {
          effect: ia(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          ia(() => a(this.anchor))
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
function X(t, n, a = !1) {
  var r = new Wo(t), s = a ? tr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  ms(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Vf = Symbol("NaN");
function Xs(t, n, a) {
  var r = new Wo(t);
  ms(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Vf), r.ensure(s, a);
  });
}
function _a(t, n) {
  return n;
}
function Jf(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let v = n[i];
    Lr(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            zl(t, qo(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      Pf(d), d.append(u), t.items.clear();
    }
    zl(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function zl(t, n, a = !0) {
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
      o.f |= Da;
      const l = document.createDocumentFragment();
      $l(o, l);
    } else
      Xn(n[s], a);
  }
}
var zi;
function yt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & Xc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(Za());
  }
  var d = null, v = /* @__PURE__ */ $s(() => {
    var O = a();
    return (
      /** @type {V[]} */
      Ho(O) ? O : O == null ? [] : qo(O)
    );
  }), h, g = /* @__PURE__ */ new Map(), k = !0;
  function m(O) {
    (M.effect.f & na) === 0 && (M.pending.delete(O), M.fallback = d, Zf(M, h, l, n, r), d !== null && (h.length === 0 ? (d.f & Da) === 0 ? Ro(d) : (d.f ^= Da, js(d, null, l)) : Lr(d, () => {
      d = null;
    })));
  }
  function _(O) {
    M.pending.delete(O);
  }
  var S = ms(() => {
    h = /** @type {V[]} */
    e(v);
    for (var O = h.length, C = /* @__PURE__ */ new Set(), H = (
      /** @type {Batch} */
      Ot
    ), A = mu(), z = 0; z < O; z += 1) {
      var N = h[z], I = r(N, z), x = k ? null : i.get(I);
      x ? (x.v && us(x.v, N), x.i && us(x.i, z), A && H.unskip_effect(x.e)) : (x = Qf(
        i,
        k ? l : zi ??= Za(),
        N,
        I,
        z,
        s,
        n,
        a
      ), k || (x.e.f |= Da), i.set(I, x)), C.add(I);
    }
    if (O === 0 && o && !d && (k ? d = ia(() => o(l)) : (d = ia(() => o(zi ??= Za())), d.f |= Da)), O > C.size && Ld(), !k)
      if (g.set(H, C), A) {
        for (const [R, D] of i)
          C.has(R) || H.skip_effect(D.e);
        H.oncommit(m), H.ondiscard(_);
      } else
        m(H);
    e(v);
  }), M = { effect: S, items: i, pending: g, outrogroups: null, fallback: d };
  k = !1;
}
function Cs(t) {
  for (; t !== null && (t.f & fa) === 0; )
    t = t.next;
  return t;
}
function Zf(t, n, a, r, s) {
  var o = (r & Kd) !== 0, l = n.length, i = t.items, c = Cs(t.effect.first), u, d = null, v, h = [], g = [], k, m, _, S;
  if (o)
    for (S = 0; S < l; S += 1)
      k = n[S], m = s(k, S), _ = /** @type {EachItem} */
      i.get(m).e, (_.f & Da) === 0 && (_.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(_));
  for (S = 0; S < l; S += 1) {
    if (k = n[S], m = s(k, S), _ = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const x of t.outrogroups)
        x.pending.delete(_), x.done.delete(_);
    if ((_.f & Un) !== 0 && (Ro(_), o && (_.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & Da) !== 0)
      if (_.f ^= Da, _ === c)
        js(_, null, a);
      else {
        var M = d ? d.next : c;
        _ === t.effect.last && (t.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), ir(t, d, _), ir(t, _, M), js(_, M, a), d = _, h = [], g = [], c = Cs(d.next);
        continue;
      }
    if (_ !== c) {
      if (u !== void 0 && u.has(_)) {
        if (h.length < g.length) {
          var O = g[0], C;
          d = O.prev;
          var H = h[0], A = h[h.length - 1];
          for (C = 0; C < h.length; C += 1)
            js(h[C], O, a);
          for (C = 0; C < g.length; C += 1)
            u.delete(g[C]);
          ir(t, H.prev, A.next), ir(t, d, H), ir(t, A, O), c = O, d = A, S -= 1, h = [], g = [];
        } else
          u.delete(_), js(_, c, a), ir(t, _.prev, _.next), ir(t, _, d === null ? t.effect.first : d.next), ir(t, d, _), d = _;
        continue;
      }
      for (h = [], g = []; c !== null && c !== _; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Cs(c.next);
      if (c === null)
        continue;
    }
    (_.f & Da) === 0 && h.push(_), d = _, c = Cs(_.next);
  }
  if (t.outrogroups !== null) {
    for (const x of t.outrogroups)
      x.pending.size === 0 && (zl(t, qo(x.done)), t.outrogroups?.delete(x));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (_ of u)
        (_.f & Un) === 0 && z.push(_);
    for (; c !== null; )
      (c.f & Un) === 0 && c !== t.fallback && z.push(c), c = Cs(c.next);
    var N = z.length;
    if (N > 0) {
      var I = (r & Xc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (S = 0; S < N; S += 1)
          z[S].nodes?.a?.measure();
        for (S = 0; S < N; S += 1)
          z[S].nodes?.a?.fix();
      }
      Jf(t, z, I);
    }
  }
  o && wa(() => {
    if (v !== void 0)
      for (_ of v)
        _.nodes?.a?.apply();
  });
}
function Qf(t, n, a, r, s, o, l, i) {
  var c = (l & Ud) !== 0 ? (l & Gd) === 0 ? /* @__PURE__ */ Ef(a, !1, !1) : Dr(a) : null, u = (l & Wd) !== 0 ? Dr(s) : null;
  return {
    v: c,
    i: u,
    e: ia(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function js(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & Da) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ eo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function ir(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function ao(t, n, ...a) {
  var r = new Wo(t);
  ms(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, tr);
}
function $f(t, n, a) {
  var r = new Wo(t);
  ms(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, tr);
}
const eh = () => performance.now(), Ga = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => eh(),
  tasks: /* @__PURE__ */ new Set()
};
function Cu() {
  const t = Ga.now();
  Ga.tasks.forEach((n) => {
    n.c(t) || (Ga.tasks.delete(n), n.f());
  }), Ga.tasks.size !== 0 && Ga.tick(Cu);
}
function th(t) {
  let n;
  return Ga.tasks.size === 0 && Ga.tick(Cu), {
    promise: new Promise((a) => {
      Ga.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      Ga.tasks.delete(n);
    }
  };
}
function co(t, n) {
  Ba(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function nh(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Oi(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = nh(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const ah = (t) => t;
function rh(t, n, a) {
  var r = (
    /** @type {Effect} */
    Ct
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
        i = Po(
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
            var k = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            h.transform = h.transform ? `${h.transform} ${k}` : k;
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
function Sa(t, n, a, r) {
  var s = (t & Qd) !== 0, o = (t & $d) !== 0, l = s && o, i = (t & ef) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, v = n.style.overflow, h, g;
  function k() {
    return Ba(() => u ??= a()(n, r?.() ?? /** @type {P} */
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
      o || h?.abort(), h = Po(
        n,
        k(),
        g,
        1,
        () => {
          co(n, "introstart");
        },
        () => {
          co(n, "introend"), h?.abort(), h = u = void 0, n.style.overflow = v;
        }
      );
    },
    out(O) {
      if (!o) {
        O?.(), u = void 0;
        return;
      }
      n.inert = !0, g = Po(
        n,
        k(),
        h,
        0,
        () => {
          co(n, "outrostart");
        },
        () => {
          co(n, "outroend"), O?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, _ = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ct
  );
  if ((_.nodes.t ??= []).push(m), s && Pl) {
    var S = i;
    if (!S) {
      for (var M = (
        /** @type {Effect | null} */
        _.parent
      ); M && (M.f & tr) !== 0; )
        for (; (M = M.parent) && (M.f & ua) === 0; )
          ;
      S = !M || (M.f & Fr) !== 0;
    }
    S && ps(() => {
      mn(() => m.in());
    });
  }
}
function Po(t, n, a, r, s, o) {
  var l = r === 1;
  if (Ed(n)) {
    var i, c = !1;
    return wa(() => {
      if (!c) {
        var S = n({ direction: l ? "in" : "out" });
        i = Po(t, S, a, r, s, o);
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
      abort: jt,
      deactivate: jt,
      reset: jt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: v, easing: h = ah } = n;
  var g = [];
  if (l && a === void 0 && (v && v(0, 1), d)) {
    var k = Oi(d(0, 1));
    g.push(k, k);
  }
  var m = () => 1 - r, _ = t.animate(g, { duration: u, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var S = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - S, O = (
      /** @type {number} */
      n.duration * Math.abs(M)
    ), C = [];
    if (O > 0) {
      var H = !1;
      if (d)
        for (var A = Math.ceil(O / 16.666666666666668), z = 0; z <= A; z += 1) {
          var N = S + M * h(z / A), I = Oi(d(N, 1 - N));
          C.push(I), H ||= I.overflow === "hidden";
        }
      H && (t.style.overflow = "hidden"), m = () => {
        var x = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return S + M * h(x / O);
      }, v && th(() => {
        if (_.playState !== "running") return !1;
        var x = m();
        return v(x, 1 - x), !0;
      });
    }
    _ = t.animate(C, { duration: O, fill: "forwards" }), _.onfinish = () => {
      m = () => r, v?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = jt);
    },
    deactivate: () => {
      o = jt;
    },
    reset: () => {
      r === 0 && v?.(1, 0);
    },
    t: () => m()
  };
}
function wn(t, n, a) {
  ps(() => {
    var r = mn(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Lu(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = Lu(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function sh() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = Lu(t)) && (r && (r += " "), r += n);
  return r;
}
function Ko(t) {
  return typeof t == "object" ? sh(t) : t ?? "";
}
const Ci = [...` 	
\r\f \v\uFEFF`];
function oh(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ci.includes(r[l - 1])) && (i === r.length || Ci.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Li(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function lh(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += Li(r)), s && (a += Li(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Ve(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[kl]
  );
  if (l !== a || l === void 0) {
    var i = oh(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[kl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function tl(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Bt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[Sl]
  );
  if (s !== n) {
    var o = lh(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[Sl] = n;
  } else r && (Array.isArray(r) ? (tl(t, a?.[0], r[0]), tl(t, a?.[1], r[1], "important")) : tl(t, a, r));
  return r;
}
function Bs(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!Ho(n))
      return rf();
    for (var r of t.options)
      r.selected = n.includes(Ni(r));
    return;
  }
  for (r of t.options) {
    var s = Ni(r);
    if (Af(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function uo(t) {
  var n = new MutationObserver(() => {
    "__value" in t && Bs(t, t.__value);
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
  }), to(() => {
    n.disconnect();
  });
}
function Ni(t) {
  return "__value" in t ? t.__value : t.value;
}
const ih = Symbol("is custom element"), ch = Symbol("is html"), uh = Od ? "progress" : "PROGRESS";
function Xa(t, n) {
  var a = ei(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== uh) || (t.value = n ?? "");
}
function dh(t, n) {
  var a = ei(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function ue(t, n, a, r) {
  var s = ei(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[zd] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && fh(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function ei(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Kc] ??= {
      [ih]: t.nodeName.includes("-"),
      [ch]: t.namespaceURI === nf
    }
  );
}
var Ii = /* @__PURE__ */ new Map();
function fh(t) {
  var n = t.getAttribute("is") || t.nodeName, a = Ii.get(n);
  if (a) return a;
  Ii.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Sd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Ul(s);
  }
  return a;
}
function Vs(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  vf(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = nl(t) ? al(o) : o, a(o), Ot !== null && r.add(Ot), await gr(), o !== (o = n())) {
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
  mn(n) == null && t.value && (a(nl(t) ? al(t.value) : t.value), Ot !== null && r.add(Ot)), Uo(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Ot
      );
      if (r.has(o))
        return;
    }
    nl(t) && s === al(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function nl(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function al(t) {
  return t === "" ? null : +t;
}
class ti {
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
          ti.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var hh = /* @__PURE__ */ new ti({
  box: "border-box"
});
function pr(t, n, a) {
  var r = hh.observe(t, () => a(t[n]));
  ps(() => (mn(() => a(t[n])), r));
}
function rl(t, n) {
  return t === n || t?.[Or] === n;
}
function Ln(t = {}, n, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Cn.r
  ), o = (
    /** @type {Effect} */
    Ct
  );
  return ps(() => {
    var l, i;
    return Uo(() => {
      l = i, i = [], mn(() => {
        rl(a(...i), t) || (n(t, ...i), l && rl(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & xl; )
        c = c.parent;
      const u = () => {
        i && rl(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function vh(t, n, a = n) {
  var r = t === "x", s = () => Ba(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Uo(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ps(s), to(() => {
    removeEventListener("scroll", s);
  });
}
function Nu(t, n) {
  hf(window, ["resize"], () => Ba(() => n(window[t])));
}
function ae(t, n, a, r) {
  var s = !0, o = (a & Jd) !== 0, l = (a & Zd) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ks(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? mn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let v;
  if (o) {
    var h = Or in t || Pd in t;
    v = ts(t, n)?.set ?? (h && n in t ? (C) => t[n] = C : void 0);
  }
  var g, k = !1;
  o ? [g, k] = df(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && r !== void 0 && (g = d(), v && (jd(), v(g)));
  var m;
  if (m = () => {
    var C = (
      /** @type {V} */
      t[n]
    );
    return C === void 0 ? d() : (c = !0, C);
  }, (a & Vd) === 0)
    return m;
  if (v) {
    var _ = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, H) {
        return arguments.length > 0 ? ((!H || _ || k) && v(H ? m() : C), C) : m();
      })
    );
  }
  var S = !1, M = ((a & Xd) !== 0 ? Ks : $s)(() => (S = !1, m()));
  o && e(M);
  var O = (
    /** @type {Effect} */
    Ct
  );
  return (
    /** @type {() => V} */
    (function(C, H) {
      if (arguments.length > 0) {
        const A = H ? e(M) : o ? It(C) : C;
        return b(M, A), S = !0, i !== void 0 && (i = A), C;
      }
      return nr && S || (O.f & na) !== 0 ? M.v : e(M);
    })
  );
}
function cn(t) {
  Cn === null && Gc(), At(() => {
    const n = mn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function gh(t) {
  Cn === null && Gc(), cn(() => () => mn(t));
}
const ph = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(ph);
const as = [768, 1536], Iu = 0.9, vn = globalThis.document?.documentElement.dataset.hosted !== void 0, Di = globalThis.document?.documentElement.dataset.hosted === "out", ni = /* @__PURE__ */ new Set();
function mh(t = []) {
  for (const n of t) ni.add(n);
}
const ai = (t, n) => `/${t}/${n}.webp${ni.has(n) ? "?hidden" : ""}`, $r = (t, n = vn) => n ? `/p/384/${t}` : ai("t", t), Fi = (t, n = vn) => n ? `/p/160/${t}` : ai("t", t), Er = (t) => as.find((n) => t * Iu <= n) ?? as[as.length - 1], zo = (t, n = 1 / 0, a = vn) => a ? `/p/${Er(n)}/${t}` : ai(Er(n) === as[0] ? "m" : "d", t), bh = (t) => t * Iu > as[as.length - 1], _h = (t, n = vn) => n ? `/p/full/${t}` : `/x/${t}.avif${ni.has(t) ? "?hidden" : ""}`;
function wh(t) {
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
const Ol = (t, n = {}) => t + wh(n);
async function ea(t, n = {}) {
  const a = await fetch(Ol(t, n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && mh(r.hidden), r;
}
async function Ia(t, n) {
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
function ji(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Wt = {
  // --- reads
  photos: (t) => ea("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ea("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => ea("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => ea("/api/triage/counts", { ...ji(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ea("/api/triage/files"),
  screen: (t, n = {}) => ea("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => ea("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => ea("/api/triage/page", { ...ji(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ea("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => Ia("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => Ia("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => Ia("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => Ia("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ea("/api/people"),
  faces: (t) => ea("/api/people/faces", t),
  name: (t) => Ia("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => ea("/api/out", t),
  hide: (t, n) => Ia("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Ia("/api/stack", t),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (t, n) => Ia("/api/take-out", { photos: t, out: n }),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const n = await fetch("/logout", { method: "POST" });
      if (!n.ok) throw new Error(`/logout ${n.status}`);
      location.replace("/login");
    } catch (n) {
      throw t.classList.remove("leaving"), n;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Ia("/api/reveal", { id: t }),
  revealOrigin: (t) => Ia("/api/reveal", { origin: t }),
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
  rebuildStatus: () => ea("/api/triage/rebuild")
};
function yh() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function Du(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const Bi = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < Bi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Bi[a]}`;
}
function mt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [xh, kh] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Qa(t, n = "long") {
  return (n === "long" ? xh : kh).format(Go(t));
}
const Sh = new Intl.DateTimeFormat(void 0, { month: "long" }), ri = new Intl.DateTimeFormat(void 0, { month: "short" }), Mh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Fu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Go(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function Eh(t) {
  return t ? { name: ri.format(Go(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Th(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Go(t);
  return {
    month: ri.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Fu.format(a)
  };
}
function Ah(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = Go(t), s = t.slice(0, 4), o = Mh.format(r), l = Fu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? Sh : ri).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const si = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], ju = "photos.days";
function Rh() {
  const t = localStorage.getItem(ju);
  return si.some(({ value: n }) => n === t) ? t : "above";
}
function Ph(t) {
  return localStorage.setItem(ju, t), t;
}
async function Ya(t, n) {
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
const Hi = 2e3, la = {
  status: () => Ya(""),
  drives: () => Ya("/drives"),
  shots: () => Ya("/shots"),
  pick: () => Ya("/pick", {}),
  scan: (t) => Ya("/scan", t === void 0 ? {} : { source: t }),
  add: () => Ya("/add", {}),
  stop: () => Ya("/stop", {}),
  drop: () => Ya("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += Hi)
      await Ya("/choose", { [t]: n.slice(a, a + Hi) });
  }
}, Cl = (t) => `/api/import/t/${t.s}.webp`, zh = (t) => `/api/import/p/${t.s}.webp`, Oh = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Oo = (t) => Oh[t.hint], Bu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Ll = (t) => t ? Qa(t) : "No reliable date";
function Ch(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function Xo(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Nl = (t, n, a = n + "s") => `${mt(t)} ${t === 1 ? n : a}`, Il = (t, n) => [t && Nl(t, "photo"), n && Nl(n, "video")].filter(Boolean).join(" and "), Dl = "http://www.w3.org/2000/svg", Tr = {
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
}, Va = {
  ...Tr,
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
}, Lh = [
  { dark: "tint", light: "tintLight", base: Tr },
  { dark: "sheet", light: "sheetLight", base: Va },
  { dark: "control", light: "controlLight", base: Va },
  { dark: "ink", light: "inkLight", base: Va },
  { dark: "tally", light: "tallyLight", base: Va },
  { dark: "tallyInk", light: "tallyInkLight", base: Va }
], Fl = /* @__PURE__ */ new Set();
let ca = { ...Va };
function Nh() {
  return ca;
}
function sl(t) {
  ca = Fh(t), oi();
  for (const n of Fl) n(ca);
  return ca;
}
function Ih(t) {
  return Fl.add(t), () => Fl.delete(t);
}
function Hs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function Dh(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: Rn(Hs(t.r, n.r), 0, 255),
    g: Rn(Hs(t.g, n.g), 0, 255),
    b: Rn(Hs(t.b, n.b), 0, 255),
    a: Rn(Hs(t.a, n.a), 0, 1)
  };
}
function Fh(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(Va))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = Dh(n[r], s) : a[r] = Hs(n[r], s);
  return a;
}
function sa({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${hn(r, 3)})`;
}
function hn(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function qi(t, n) {
  const a = 0.4 + Rn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Rn(n, 0, 100) / 100) };
}
function Yi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Rn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return Rn(o ** (0.1 + Rn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const jh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Bh(t, n, a) {
  const r = Rn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const k = g / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const v = [], h = (g, k, m, _) => {
    let S = Math.atan2(g, -k);
    S < 0 && (S += Math.PI * 2);
    let M = Math.atan2(_, m);
    M < 0 && (M += Math.PI * 2);
    const O = hn(Yi(M, a), 3);
    v.push(`rgba(255, 255, 255, ${O}) ${hn(S / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, k, m] of jh)
    for (let _ = 0; _ <= u; _++) {
      const [S, M] = d[m ? u - _ : _];
      h(g * (i + S), k * (c + M), g * S ** (r - 1), -k * M ** (r - 1));
    }
  return v.push(`rgba(255, 255, 255, ${hn(Yi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function oi() {
  const t = ca, n = document.documentElement.style, a = qi(t.refFresnelRange, t.refFresnelHardness), r = qi(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${hn(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${hn(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", sa(t.tint)), n.setProperty("--glass-tint-light", sa(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", sa(t.sheet)), n.setProperty("--glass-tint-sheet-light", sa(t.sheetLight)), n.setProperty("--glass-ctl-dark", sa(t.control)), n.setProperty("--glass-ctl-light", sa(t.controlLight)), n.setProperty("--glass-text-dark", sa(t.ink)), n.setProperty("--glass-text-light", sa(t.inkLight)), n.setProperty("--glass-tint-tally-dark", sa(t.tally)), n.setProperty("--glass-tint-tally-light", sa(t.tallyLight)), n.setProperty("--glass-text-tally-dark", sa(t.tallyInk)), n.setProperty("--glass-text-tally-light", sa(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${hn(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${hn(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${hn(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${hn(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${hn(t.shadowX)}px ${hn(-t.shadowY)}px ${hn(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(hn(Rn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${hn(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(hn(Math.log2(Rn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${hn(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${hn(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${hn(Rn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${hn(r.width)}px`), n.setProperty("--glass-glare-blur", `${hn(r.blur)}px`);
}
function Rn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function Hh(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const qh = 0.75;
function Yh(t, n, a) {
  const r = t / 2, s = n / 2, o = Rn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, g) => Hh(h - r, g - s, r, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, k = Math.asin(Rn(g * g, 0, 1)), m = Math.asin(Rn(Math.sin(k) / c, 0, 1));
    v[h] = Math.tan(k - m) * i;
  }
  return (h, g) => {
    const k = Math.max(-u(h, g), qh);
    if (k >= i) return null;
    const m = v[Math.round(k / i * d)];
    if (m === 0) return null;
    const _ = 0.75, S = u(h + _, g) - u(h - _, g), M = u(h, g + _) - u(h, g - _), O = Math.hypot(S, M);
    if (O === 0) return null;
    const C = -m / O;
    return { dx: S * C, dy: M * C };
  };
}
function Uh(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let _ = 0; _ < s; _++) {
      const S = r((_ + 0.5) / a, (m + 0.5) / a);
      if (!S) continue;
      const M = m * s + _;
      v[M] = S.dx, h[M] = S.dy;
      const O = Math.hypot(S.dx, S.dy);
      O > g && (g = O);
    }
  const k = g > 0 ? 127 / g : 0;
  for (let m = 0; m < d; m++) {
    const _ = m * 4;
    u[_] = 128 + Rn(Math.round(v[m] * k), -127, 127), u[_ + 1] = 128 + Rn(Math.round(h[m] * k), -127, 127), u[_ + 2] = 128, u[_ + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const ol = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ll(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${hn(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const Wh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, Kh = 0;
function Gh() {
  if (Wr) return Wr;
  const t = document.createElementNS(Dl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), Wr = document.createElementNS(Dl, "defs"), t.appendChild(Wr), document.body.appendChild(t), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Wh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function yn(t) {
  const n = `glass-refract-${++Kh}`, a = document.createElementNS(Dl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Gh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const v = matchMedia("(pointer: coarse)").matches;
  function h() {
    t.style.setProperty("--glass-pre", ca.blurEdge ? "" : d), t.style.setProperty("--glass-post", ca.blurEdge ? d : "");
  }
  function g() {
    const H = getComputedStyle(t), A = H.borderTopLeftRadius, z = Number.parseFloat(H.getPropertyValue("--glass-roundness"));
    return {
      ...ca,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : ca.shapeRadius,
      shapeRoundness: z ? 2 ** z : ca.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", Bh(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const H = g(), A = Uh(r, s, o, Yh(r, s, H)), z = H.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + ll(A.scale * (1 + z), ol[0], "r") + ll(A.scale, ol[1], "g") + ll(A.scale * (1 - z), ol[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, h();
    const N = getComputedStyle(t).backdropFilter.includes("url(");
    N || (d = "", h()), t.classList.toggle("bends", N), u = c.map((I) => ca[I]).join(" ");
  }
  function _() {
    v || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const S = new ResizeObserver(([H]) => {
    const A = H.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(H.contentRect.width), h: Math.round(H.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), _());
  });
  S.observe(t);
  let M = null;
  function O() {
    M?.removeEventListener("change", O), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", O), _();
  }
  O();
  const C = Ih(() => {
    k(), c.map((H) => ca[H]).join(" ") !== u ? _() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), C(), S.disconnect(), M.removeEventListener("change", O), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var Xh = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), Vh = /* @__PURE__ */ E("<section><!> <!></section>");
function li(t, n) {
  let a = ae(n, "title", 3, ""), r = ae(n, "middle", 3, !1);
  var s = Vh();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Xh(), v = f(d);
      F(() => j(v, a())), y(u, d);
    };
    X(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  ao(c, () => n.children), wn(s, (u) => yn?.(u)), F(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(t, s);
}
var Jh = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), Zh = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), Qh = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), $h = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), ev = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), tv = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), nv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), av = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), rv = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), sv = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function ov(t, n) {
  Pt(n, !0);
  const a = (i) => {
    var c = Jh(), u = f(c);
    F(
      (d) => {
        ue(c, "title", n.batch.source), j(u, d);
      },
      [() => Xo(n.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => n.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      Il(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && In(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && mt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && mt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && mt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && mt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && mt(e(s))
    ]
  ].filter((i) => i[1]));
  li(t, {
    middle: !0,
    children: (i, c) => {
      var u = sv(), d = $e(u);
      let v;
      var h = p(f(d));
      {
        var g = (N) => {
          var I = Zh();
          y(N, I);
        }, k = (N) => {
          var I = Qh();
          y(N, I);
        };
        X(h, (N) => {
          e(r).complete ? N(g) : N(k, -1);
        });
      }
      var m = p(d, 2);
      {
        var _ = (N) => {
          var I = $h(), x = p($e(I), 2), R = p(f(x));
          a(R), y(N, I);
        }, S = (N) => {
          var I = ev(), x = p($e(I), 2), R = f(x);
          a(R), y(N, I);
        }, M = (N) => {
          var I = av(), x = p($e(I), 2), R = f(x), D = p(R);
          a(D);
          var W = p(D), G = p(x, 2), ge = f(G);
          yt(ge, 17, () => e(r).problems, (ie) => ie.name + ie.why, (ie, me) => {
            var U = tv(), Z = f(U), ne = f(Z), ee = p(Z, 2), we = f(ee);
            F(() => {
              j(ne, e(me).name), j(we, e(me).why);
            }), y(ie, U);
          });
          var te = p(ge, 2);
          {
            var re = (ie) => {
              var me = nv(), U = f(me);
              F((Z) => j(U, `and ${Z ?? ""} more`), [
                () => mt(e(r).problem_count - e(r).problems.length)
              ]), y(ie, me);
            };
            X(te, (ie) => {
              e(r).problem_count > e(r).problems.length && ie(re);
            });
          }
          F(
            (ie) => {
              j(R, `${ie ?? ""} in `), j(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Nl(e(r).problem_count, "file")]
          ), y(N, I);
        };
        X(m, (N) => {
          e(r).complete ? N(_) : e(r).checked ? N(M, -1) : N(S, 1);
        });
      }
      var O = p(m, 2);
      yt(O, 21, () => e(l), ([N, I]) => N, (N, I) => {
        var x = /* @__PURE__ */ Y(() => zr(e(I), 2));
        let R = () => e(x)[0], D = () => e(x)[1];
        var W = rv(), G = f(W), ge = f(G), te = p(G), re = f(te);
        F(() => {
          j(ge, R()), j(re, D());
        }), y(N, W);
      });
      var C = p(O, 2), H = f(C), A = p(H, 2), z = f(A);
      F(() => {
        v = Ve(d, 0, "mark svelte-7wjaef", null, v, { bad: !e(r).complete }), j(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", H, function(...N) {
        n.onread?.apply(this, N);
      }), V("click", A, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), zt();
}
Nt(["click"]);
function Js(t) {
  const { CloseWatcher: n } = (
    /** @type {any} */
    globalThis
  );
  if (!n || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new n();
  return a.onclose = t, () => a.destroy();
}
const lv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ii(t) {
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
  const o = Ls(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = lv[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = Ls(d)[Ls(d).indexOf(n) + u];
    else if (d) {
      const v = Ls(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...a.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? Ls(h) : [];
      i = g.find((k) => k.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function Ls(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Co(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Lo(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var iv = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), cv = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ci(t, n) {
  Pt(n, !0);
  let a = ae(n, "items", 19, () => []), r = ae(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  At(() => {
    b(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), b(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), cn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), cn(() => Js(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = cv();
  Tt("pointerdown", an, (d) => e(s) && !e(s).contains(d.target) && r()()), Tt("scroll", an, () => r()()), Tt("blur", an, () => r()()), Tt("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  yt(c, 21, a, (d) => d.label, (d, v) => {
    var h = iv(), g = f(h), k = f(g);
    F(() => j(k, e(v).label)), V("click", h, () => i(e(v))), y(d, h);
  }), Ln(c, (d) => b(s, d), () => e(s)), wn(c, (d) => yn?.(d)), F(() => u = Bt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    ii?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), Sa(1, c, () => Co, () => ({ duration: 140 })), Sa(2, c, () => Co, () => ({ duration: 90 })), y(t, c), zt();
}
Nt(["keydown", "contextmenu", "click"]);
var uv = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), dv = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function il(t, n) {
  Pt(n, !0);
  let a = ae(n, "no", 3, "Keep reviewing"), r = ae(n, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  At(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = dv(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  ao(u, () => n.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (_) => {
      var S = uv(), M = f(S);
      F(() => j(M, a())), V("click", S, function(...O) {
        n.onno?.apply(this, O);
      }), y(_, S);
    };
    X(v, (_) => {
      a() && _(h);
    });
  }
  var g = p(v, 2);
  let k;
  var m = f(g);
  wn(o, (_) => yn?.(_)), Ln(o, (_) => b(s, _), () => e(s)), F(() => {
    ue(o, "aria-label", n.title), j(c, n.title), k = Ve(g, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), j(m, n.yes);
  }), Tt("cancel", o, (_) => {
    _.preventDefault(), n.onno();
  }), V("click", o, (_) => _.target === e(s) && n.onno()), V("keydown", o, (_) => _.stopPropagation()), V("click", g, function(..._) {
    n.onyes?.apply(this, _);
  }), y(t, o), zt();
}
Nt(["click", "keydown"]);
const kr = 236, fv = 300, es = 6, yo = 8, jl = 12, hv = 42, Ui = 58, Hu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function qu(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: Bu(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function vv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Wi(a, s, r, n)), s = [];
  }, l = qu(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    a.push({ day: i, top: r, height: Ui, indices: u }), r += Ui;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Sr([v], n) < kr * 0.8) {
        o();
        const k = [[]];
        for (const _ of d.items)
          Sr([{ unit: d, items: k.at(-1) }], n) <= kr && k.push([]), k.at(-1).push(_);
        const m = Sr([{ unit: d, items: k[0] }], n);
        k.forEach((_, S) => {
          const M = S === k.length - 1;
          r = Wi(a, [{ unit: d, items: _, first: !S, last: M }], r, n, m);
        });
        continue;
      }
      const h = Sr(s, n), g = Sr([...s, v], n);
      s.length && g < kr && kr / g > h / kr && o(), s.push(v), Sr(s, n) <= kr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const rs = (t) => t.unit.items.length > 1;
function Yu(t, n) {
  return rs(t) || rs(n) ? jl : es;
}
function Sr(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= es * (s.items.length - 1) + (rs(s) ? yo * 2 : 0), o && (a -= Yu(t[o - 1], s));
    for (const l of s.items) r += Hu(l);
  }), r ? a / r : 1 / 0;
}
function Wi(t, n, a, r, s = 0) {
  const o = Sr(n, r), l = s ? Math.min(o, s) : o <= fv ? o : kr, i = Math.round(l), c = n.some(rs), { first: u, last: d } = n[0], v = c && u ? hv : 0, h = d ? yo : es;
  c && t.at(-1)?.panels?.length === 0 && (a += jl - es);
  const g = [], k = [];
  let m = 0;
  n.forEach((S, M) => {
    M && (m += Yu(n[M - 1], S));
    const O = Math.round(m);
    if (rs(S) && (m += yo), S.items.forEach((C, H) => {
      H && (m += es);
      const A = Math.round(m);
      m += Hu(C) * l, g.push({ index: C.index, twin: C.twin, x: A, y: v, w: Math.round(m) - A, h: i });
    }), rs(S)) {
      m += yo;
      const { g: C, size: H } = S.unit, A = s ? r : Math.round(m) - O;
      k.push({ g: C, size: H, x: O, w: A, h: v + i + h, label: u, last: d });
    }
  });
  const _ = v + i + (c ? h : 0);
  return t.push({ top: a, height: _, tiles: g, panels: k }), a + _ + (c ? d ? jl : 0 : es);
}
function gv(t, n, a) {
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
function pv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function cl(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const xo = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function Uu(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const mv = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function Ki(t, n, a, r = Uu(n)) {
  const s = n.filter((l) => xo[t].has(l, r, a)), o = qu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function bv(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ui(t) {
  try {
    const n = Uint8Array.from(atob(t), (D) => D.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, v = r >> 15, h = Math.max(3, v ? c ? 5 : 7 : r & 7), g = Math.max(3, v ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, m = 0;
    const _ = (D, W, G) => {
      const ge = [];
      for (let te = 0; te < W; te++)
        for (let re = te ? 0 : 1; re * W < D * (W - te); re++) {
          const ie = n[k + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          ge.push((ie / 7.5 - 1) * G);
        }
      return ge;
    }, S = _(h, g, i), M = _(3, 3, u * 1.25), O = _(3, 3, d * 1.25), C = h / g, H = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), A = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), z = document.createElement("canvas");
    z.width = H, z.height = A;
    const N = z.getContext("2d", { willReadFrequently: !0 }), I = N.createImageData(H, A), x = [], R = [];
    for (let D = 0, W = 0; D < A; D++)
      for (let G = 0; G < H; G++, W += 4) {
        let ge = s, te = o, re = l;
        for (let Z = 0; Z < h; Z++) x[Z] = Math.cos(Math.PI / H * (G + 0.5) * Z);
        for (let Z = 0; Z < g; Z++) R[Z] = Math.cos(Math.PI / A * (D + 0.5) * Z);
        for (let Z = 0, ne = 0; Z < g; Z++)
          for (let ee = Z ? 0 : 1; ee * g < h * (g - Z); ee++, ne++)
            ge += S[ne] * x[ee] * R[Z] * 2;
        for (let Z = 0, ne = 0; Z < 3; Z++)
          for (let ee = Z ? 0 : 1; ee < 3 - Z; ee++, ne++) {
            const we = x[ee] * R[Z] * 2;
            te += M[ne] * we, re += O[ne] * we;
          }
        const ie = ge - 2 / 3 * te, me = (3 * ge - ie + re) / 2, U = me - re;
        I.data[W] = Math.max(0, Math.min(255, Math.round(255 * me))), I.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), I.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ie))), I.data[W + 3] = 255;
      }
    return N.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var _v = /* @__PURE__ */ E("<span> </span>"), wv = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), yv = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function xv(t, n) {
  Pt(n, !0);
  const a = /* @__PURE__ */ Y(() => [
    n.best && "Best",
    Oo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = yv();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  yt(c, 20, () => e(a), (g) => g, (g, k) => {
    var m = _v();
    let _;
    var S = f(m);
    F(
      (M) => {
        _ = Ve(m, 1, "svelte-1q5l86f", null, _, M), j(S, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Oo(n.shot) })
      ]
    ), y(g, m);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var k = ln("Discard");
      y(g, k);
    }, h = (g) => {
      var k = wv(), m = $e(k), _ = f(m);
      F(() => j(_, n.shot.old ? "Turned down before" : "Discarded")), y(g, k);
    };
    X(d, (g) => {
      n.kept ? g(v) : g(h, -1);
    });
  }
  F(
    (g, k) => {
      s = Ve(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), ue(r, "data-shot", n.shot.s), ue(r, "data-at", n.box.index), o = Bt(r, "", o, g), ue(l, "aria-label", n.shot.files[0]), ue(i, "src", k), ue(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${ui(n.shot.th)})` : null
      }),
      () => Cl(n.shot)
    ]
  ), V("contextmenu", r, function(...g) {
    n.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), y(t, r), zt();
}
Nt(["contextmenu", "click"]);
const Wu = "photos.theme", Ku = "dark", kv = { dark: "#000000", light: "#ffffff" };
function Gu(t) {
  return document.documentElement.dataset.theme = t, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", kv[t]), t;
}
function di() {
  return document.documentElement.dataset.theme === "light" ? "light" : Ku;
}
function Sv() {
  const t = localStorage.getItem(Wu);
  return Gu(t === "dark" || t === "light" ? t : Ku);
}
function fi(t) {
  return localStorage.setItem(Wu, t), Gu(t);
}
var Mv = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ev = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Tv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Bl(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ $(It(di()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Tv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Mv();
      y(u, d);
    }, c = (u) => {
      var d = Ev();
      y(u, d);
    };
    X(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    ue(s, "title", e(r)), ue(s, "aria-label", e(r));
  }), V("click", s, () => b(a, fi(e(a) === "dark" ? "light" : "dark"), !0)), y(t, s), zt();
}
Nt(["click"]);
var Av = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), Rv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Vo(t, n) {
  Pt(n, !0);
  let a = ae(n, "title", 3, "Add photos"), r = ae(n, "children", 3, void 0), s = ae(n, "wide", 3, !1), o = ae(n, "height", 15, 0);
  var l = Rv();
  let i;
  var c = f(l), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  {
    var g = (S) => {
      var M = Gn(), O = $e(M);
      ao(O, r), y(S, M);
    }, k = (S) => {
      var M = Av(), O = f(M);
      F(() => j(O, a())), y(S, M);
    };
    X(h, (S) => {
      r() ? S(g) : S(k, -1);
    });
  }
  var m = p(v, 2), _ = f(m);
  Bl(_, {}), wn(c, (S) => yn?.(S)), ps(() => pr(c, "clientHeight", o)), F(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), y(t, l), zt();
}
Nt(["click"]);
var Pv = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), zv = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Ov = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Cv = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Lv = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Nv = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), Iv = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), Dv = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Fv = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function jv(t, n) {
  Pt(n, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => n.members[n.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? n.group.find((se) => se.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const se = n.members.findIndex((Ae) => Ae.g === e(r).g), xe = n.members.filter((Ae) => Ae.g === e(r).g).length, Xe = xe > a ? n.index : se + Math.floor((xe - 1) / 2), st = Math.max(0, Math.min(Xe - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(st, st + a).map((Ae, Te) => ({ item: Ae, at: st + Te }));
  }), l = /* @__PURE__ */ Y(() => n.members.map((se, xe) => ({ item: se, at: xe })).filter(({ item: se, at: xe }) => Math.abs(xe - n.index) < 2 || se.g === e(r).g && Math.abs(xe - n.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(se) {
    if (!se.w || !se.h) return { w: e(i), h: e(c) };
    const xe = Math.min(e(i) / se.w, e(c) / se.h);
    return { w: Math.round(se.w * xe), h: Math.round(se.h * xe) };
  }
  let d = /* @__PURE__ */ $(null);
  At(() => {
    e(d).showModal(), e(d).focus();
  });
  let v = /* @__PURE__ */ $(null);
  At(() => {
    n.index, e(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Fv(), g = f(h), k = f(g), m = f(k), _ = p(k, 2), S = f(_), M = p(_, 2);
  {
    var O = (se) => {
      var xe = Pv(), Xe = f(xe);
      F((st) => j(Xe, st), [() => Oo(e(r))]), y(se, xe);
    }, C = /* @__PURE__ */ Y(() => Oo(e(r)));
    X(M, (se) => {
      e(C) && se(O);
    });
  }
  var H = p(M, 4), A = f(H), z = p(H, 2);
  wn(z, (se) => yn?.(se));
  var N = p(g, 2), I = f(N);
  wn(I, (se) => yn?.(se));
  var x = p(I, 2);
  let R;
  var D = f(x);
  yt(D, 21, () => e(l), ({ item: se, at: xe }) => se.s, (se, xe) => {
    let Xe = () => e(xe).item, st = () => e(xe).at;
    const Ae = /* @__PURE__ */ Y(() => u(Xe()));
    var Te = zv();
    let Je, Ue;
    F(
      (tt, ot) => {
        ue(Te, "src", tt), Je = Ve(Te, 1, "svelte-nogjv9", null, Je, { now: st() === n.index }), Ue = Bt(Te, "", Ue, ot);
      },
      [
        () => zh(Xe()),
        () => ({
          width: `${e(Ae).w ?? ""}px`,
          height: `${e(Ae).h ?? ""}px`,
          "background-image": `url(${Cl(Xe()) ?? ""})`
        })
      ]
    ), y(se, Te);
  });
  var W = p(D, 2);
  {
    var G = (se) => {
      var xe = Ov();
      y(se, xe);
    };
    X(W, (se) => {
      e(s) && se(G);
    });
  }
  var ge = p(x, 2);
  {
    var te = (se) => {
      const xe = /* @__PURE__ */ Y(() => u(e(s)));
      var Xe = Cv(), st = f(Xe), Ae = f(st);
      let Te;
      var Je = p(st, 2), Ue = f(Je);
      F(
        (tt) => {
          ue(Ae, "src", `/d/${e(s).s ?? ""}.webp?now`), Te = Bt(Ae, "", Te, {
            width: `${e(xe).w ?? ""}px`,
            height: `${e(xe).h ?? ""}px`
          }), j(Ue, `Already in your library${tt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Ll(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(se, Xe);
    };
    X(ge, (se) => {
      e(s) && se(te);
    });
  }
  var re = p(ge, 2);
  wn(re, (se) => yn?.(se));
  var ie = p(N, 2), me = f(ie);
  yt(me, 21, () => e(o), ({ item: se, at: xe }) => se.s, (se, xe) => {
    let Xe = () => e(xe).item, st = () => e(xe).at;
    var Ae = Lv();
    let Te;
    var Je = f(Ae);
    F(
      (Ue) => {
        Te = Ve(Ae, 1, "small svelte-nogjv9", null, Te, {
          now: st() === n.index,
          out: !n.kept[Xe().s],
          linked: st() > 0 && n.members[st() - 1].g === Xe().g
        }), ue(Ae, "aria-label", Xe().files[0]), ue(Je, "src", Ue);
      },
      [() => Cl(Xe())]
    ), V("click", Ae, () => n.ongo(st() - n.index)), y(se, Ae);
  }), Ln(me, (se) => b(v, se), () => e(v));
  var U = p(me, 2), Z = f(U);
  {
    var ne = (se) => {
      var xe = Iv(), Xe = f(xe);
      {
        var st = (Te) => {
          var Je = Nv(), Ue = p($e(Je));
          F(() => j(Ue, ` of ${n.group.length ?? ""}`)), y(Te, Je);
        }, Ae = (Te) => {
          var Je = ln();
          F((Ue) => j(Je, `${Ue ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), y(Te, Je);
        };
        X(Xe, (Te) => {
          n.best ? Te(st) : Te(Ae, -1);
        });
      }
      y(se, xe);
    };
    X(Z, (se) => {
      n.group.length > 1 && se(ne);
    });
  }
  var ee = p(Z, 2);
  let we;
  var ye = f(ee), de = p(ee, 2), Se = f(de), Me = p(Se), De = f(Me), fe = p(de, 2);
  {
    var Re = (se) => {
      var xe = Dv();
      V("click", xe, function(...Xe) {
        n.onbest?.apply(this, Xe);
      }), y(se, xe);
    };
    X(fe, (se) => {
      n.group.length > 1 && se(Re);
    });
  }
  wn(U, (se) => yn?.(se)), Ln(h, (se) => b(d, se), () => e(d)), F(
    (se, xe, Xe, st) => {
      ue(h, "aria-label", e(r).files[0]), j(m, se), j(S, `${xe ?? ""}${Xe ?? ""} · ${st ?? ""}`), j(A, `${n.index + 1} of ${n.members.length ?? ""}`), I.disabled = n.index === 0, R = Ve(x, 1, "svelte-nogjv9", null, R, { out: !n.kept[e(r).s] }), re.disabled = n.index === n.members.length - 1, we = Ve(ee, 1, "state svelte-nogjv9", null, we, { gone: !n.kept[e(r).s] }), j(ye, n.kept[e(r).s] ? "Keeping" : "Discarded"), j(Se, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), j(De, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Ll(Bu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), Tt("cancel", h, (se) => {
    se.preventDefault(), n.onclose();
  }), Tt("wheel", h, (se) => se.preventDefault()), V("click", z, function(...se) {
    n.onclose?.apply(this, se);
  }), V("click", I, () => n.ongo(-1)), pr(D, "clientWidth", (se) => b(i, se)), pr(D, "clientHeight", (se) => b(c, se)), V("click", re, () => n.ongo(1)), V("click", de, function(...se) {
    n.onflip?.apply(this, se);
  }), y(t, h), zt();
}
Nt(["click"]);
var Bv = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Hv = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), qv = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Yv = /* @__PURE__ */ E("<div><!></div>"), Uv = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Wv = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), Kv = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Gv = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), Xv = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Vv = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Gi = /* @__PURE__ */ E("<li> </li>"), Jv = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Zv = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Qv = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), $v = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), eg = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), tg = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function ng(t, n) {
  Pt(n, !0);
  let a = ae(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(It({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ $(!1), k = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ $([]), _ = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ $(0), M = /* @__PURE__ */ $(0), O = /* @__PURE__ */ $(800), C = /* @__PURE__ */ $(56);
  const H = /* @__PURE__ */ Y(() => Uu(e(s))), A = /* @__PURE__ */ Y(() => new Set([...e(H).values()].filter((Q) => Q.length > 1).map((Q) => cl(Q).s))), z = /* @__PURE__ */ Y(() => vv(e(u), e(S))), N = /* @__PURE__ */ Y(() => e(z).rows.filter((Q) => Q.top + Q.height > e(M) - r && Q.top < e(M) + e(O) + r)), I = /* @__PURE__ */ Y(() => {
    const Q = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const le of e(s))
      e(o)[le.s] ? (Q.keeping += 1, Q.bytes += le.bytes, le.k === "video" && (Q.videos += 1)) : le.old || (Q.discarding += 1);
    return Q;
  }), x = /* @__PURE__ */ Y(() => Il(e(I).keeping - e(I).videos, e(I).videos)), R = /* @__PURE__ */ Y(() => Object.keys(xo).map((Q) => [
    Q,
    e(s).reduce((le, Ce) => le + (xo[Q].has(Ce, e(H), e(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      b(s, mv((await la.shots()).shots)), b(o, Object.fromEntries(e(s).map((Q) => [Q.s, Q.keep])), !0), e(l) ? b(u, Ki(e(c), e(s), e(o))) : await te(G.view ?? e(c)), b(l, !0);
    } catch (Q) {
      b(i, Q.message, !0);
    }
  }
  const W = "photos.import.places";
  let G = {};
  const ge = () => {
    e(l) && (G = {
      ...G,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(G)));
  };
  cn(() => {
    const Q = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    Q.of === n.batch.created_at && (G = Q), D();
  });
  async function te(Q) {
    ge();
    const le = Q === e(c) && e(l) ? 0 : G[Q] ?? 0;
    b(c, Q, !0), b(u, Ki(Q, e(s), e(o), e(H))), b(d, 0), b(v, h = !1, !0), await gr(), scrollTo(0, le);
  }
  let re = Promise.resolve();
  function ie(Q) {
    for (const [le, Ce] of Q) e(o)[le] = Ce;
    re = re.then(async () => {
      try {
        for (const le of [!0, !1]) {
          const Ce = Q.filter((Ne) => Ne[1] === le).map((Ne) => Ne[0]);
          Ce.length && await la.choose(le ? "keep" : "discard", Ce);
        }
        b(i, "");
      } catch (le) {
        await D(), b(i, `That was not saved. ${le.message}`);
      }
    });
  }
  function me(Q) {
    const le = Q.filter(([Ce, Ne]) => e(o)[Ce.s] !== Ne).map(([Ce, Ne]) => [Ce.s, Ne]);
    return le.length ? (b(m, [
      ...e(m),
      le.map(([Ce, Ne]) => [Ce, !Ne])
    ]), ie(le), !0) : !1;
  }
  function U() {
    const Q = e(m).at(-1);
    if (!Q) return;
    b(m, e(m).slice(0, -1)), ie(Q);
    const le = e(u).findIndex((Ce) => Ce.s === Q[0][0]);
    le >= 0 && ye(le);
  }
  const Z = (Q, le) => me(e(H).get(Q).map((Ce) => [Ce, le]));
  function ne(Q) {
    const le = cl(e(H).get(Q));
    me(e(H).get(Q).map((Ce) => [Ce, Ce === le])), e(g) && e(u).includes(le) && ye(e(u).indexOf(le));
  }
  function ee(Q) {
    b(d, Q, !0), h = b(g, !0);
  }
  function we(Q) {
    const le = [
      { label: "Open", run: () => ee(e(u).indexOf(Q)) },
      {
        label: e(o)[Q.s] ? "Discard" : "Keep",
        run: () => me([[Q, !e(o)[Q.s]]])
      }
    ];
    return e(H).get(Q.g).length < 2 ? le : [
      ...le,
      {
        label: "Keep only the best alike",
        run: () => ne(Q.g)
      },
      { label: "Keep all alike", run: () => Z(Q.g, !0) },
      { label: "Discard all alike", run: () => Z(Q.g, !1) }
    ];
  }
  async function ye(Q) {
    b(d, Math.min(Math.max(Q, 0), e(u).length - 1), !0), b(v, h = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await gr();
    const le = de(e(d));
    if (!le) return;
    const Ce = e(C) + 30;
    le.top < scrollY ? scrollTo({ top: le.top - 12 }) : le.top + le.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: le.top + le.height + Ce - innerHeight + 90 });
  }
  const de = (Q) => e(z).rows.find((le) => le.tiles?.some((Ce) => Ce.index === Q));
  function Se() {
    const Q = de(e(d)), le = Q && Q.top + e(C) + 30 - scrollY;
    return h && Q && le + Q.height > e(C) && le < innerHeight;
  }
  function Me(Q) {
    if (!Q.movementX && !Q.movementY) return;
    const le = Q.target.closest("[data-shot]");
    le && (b(d, Number(le.dataset.at), !0), h = !0, b(v, !1));
  }
  function De(Q) {
    if (e(k) || e(_) || !e(u).length || Q.altKey || Q.metaKey) return;
    const le = Q.key.length === 1 ? Q.key.toLowerCase() : Q.key, Ce = e(u)[e(d)];
    if (Q.ctrlKey) {
      if (le !== "z") return;
      U();
    } else if (le === "Escape") b(g, !1);
    else if (le === "?") b(k, "keys");
    else if (le === "u") U();
    else {
      if ((le === "Enter" || le === " ") && Q.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (fe.has(le)) {
        if (!e(g) && !Se()) ye(se());
        else if (e(g) && (le === "ArrowUp" || le === "ArrowDown"))
          ye(pv(e(u), e(d), le === "ArrowDown" ? 1 : -1));
        else if (le.startsWith("Arrow")) ye(gv(e(z).rows, e(d), le));
        else if (le === "Enter" || le === " ")
          b(g, !e(g)), b(v, !0);
        else if (le === "a") Z(Ce.g, !0);
        else if (le === "b") ne(Ce.g);
        else if (le === "k") me([[Ce, !0]]);
        else if ((le === "x" || le === "Delete") && Q.shiftKey) Z(Ce.g, !1);
        else if (le === "x" || le === "Delete") {
          const Ne = e(o)[Ce.s];
          me([[Ce, !Ne]]), Ne && e(g) && ye(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !Q.ctrlKey && le.length === 1 && b(v, h, !0), Q.preventDefault();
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
  function Re(Q) {
    const le = Q.filter((Ce) => e(u)[Ce].k === "video").length;
    return Il(Q.length - le, le);
  }
  function se() {
    return e(z).rows.find((le) => le.tiles?.some((Ce) => Ce.index !== void 0) && le.top >= scrollY)?.tiles.find((le) => le.index !== void 0).index ?? 0;
  }
  function xe(Q) {
    const le = e(H).get(Q.g), Ce = le.filter((nt) => e(o)[nt.s]), Ne = Q.size < le.length ? `${Q.size} of ${le.length} alike` : `${le.length} alike`;
    return {
      several: le.length > 1,
      says: le.length > 1 ? Ne : "Like one you have",
      twin: le.length > 1 && le.some((nt) => nt.twin) ? "and like one you have" : "",
      keeping: Ce.length < le.length ? `keeping ${Ce.length ? mt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === cl(le),
      all: Ce.length === le.length,
      none: !Ce.length
    };
  }
  var Xe = tg();
  Tt("keydown", an, De), Tt("pagehide", an, ge);
  var st = $e(Xe);
  Vo(st, {
    wide: !0,
    get height() {
      return e(C);
    },
    set height(Q) {
      b(C, Q, !0);
    },
    children: (Q, le) => {
      var Ce = Gn(), Ne = $e(Ce);
      yt(Ne, 17, () => e(R), ([nt, ut]) => nt, (nt, ut) => {
        var Fe = /* @__PURE__ */ Y(() => zr(e(ut), 2));
        let K = () => e(Fe)[0], be = () => e(Fe)[1];
        var Ie = Gn(), We = $e(Ie);
        {
          var qe = (He) => {
            var Ze = Bv();
            let ft;
            var ze = f(Ze), et = p(ze), bt = f(et);
            F(
              (oe) => {
                ft = Ve(Ze, 1, "menu", null, ft, { on: e(c) === K() }), ue(Ze, "aria-pressed", e(c) === K()), j(ze, `${xo[K()].label ?? ""} `), j(bt, oe);
              },
              [() => mt(be())]
            ), V("click", Ze, () => te(K())), y(He, Ze);
          };
          X(We, (He) => {
            (be() || K() === "all" || K() === e(c)) && He(qe);
          });
        }
        y(nt, Ie);
      }), y(Q, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ae = p(st, 2);
  let Te;
  var Je = f(Ae);
  let Ue;
  yt(Je, 21, () => e(N), (Q) => Q.top, (Q, le) => {
    var Ce = Gn(), Ne = $e(Ce);
    {
      var nt = (Fe) => {
        var K = Wv();
        let be;
        var Ie = f(K);
        yt(Ie, 17, () => e(le).panels, (qe) => qe.x, (qe, He) => {
          var Ze = Yv();
          let ft, ze;
          var et = f(Ze);
          {
            var bt = (oe) => {
              const _e = /* @__PURE__ */ Y(() => xe(e(He)));
              var Ye = qv(), Ge = $e(Ye), at = f(Ge), ht = f(at), kt = p(at, 2);
              {
                var St = (wt) => {
                  var vt = ln();
                  F((pt) => j(vt, pt), [
                    () => [e(_e).twin, e(_e).keeping].filter(Boolean).join(", ")
                  ]), y(wt, vt);
                };
                X(kt, (wt) => {
                  e(He).w > 480 && wt(St);
                });
              }
              var _t = p(Ge, 2);
              {
                var dt = (wt) => {
                  var vt = Hv(), pt = $e(vt), qt = p(pt, 2), Ht = p(qt, 2);
                  F(() => {
                    pt.disabled = e(_e).best, qt.disabled = e(_e).all, Ht.disabled = e(_e).none;
                  }), V("click", pt, () => ne(e(He).g)), V("click", qt, () => Z(e(He).g, !0)), V("click", Ht, () => Z(e(He).g, !1)), y(wt, vt);
                };
                X(_t, (wt) => {
                  e(_e).several && wt(dt);
                });
              }
              F(() => j(ht, e(_e).says)), y(oe, Ye);
            };
            X(et, (oe) => {
              e(He).label && oe(bt);
            });
          }
          F(() => {
            ft = Ve(Ze, 1, "panel svelte-1bn1j5r", null, ft, { first: e(He).label, last: e(He).last }), ze = Bt(Ze, "", ze, {
              left: `${e(He).x ?? ""}px`,
              width: `${e(He).w ?? ""}px`,
              height: `${e(He).h ?? ""}px`
            });
          }), y(qe, Ze);
        });
        var We = p(Ie, 2);
        yt(We, 17, () => e(le).tiles, (qe) => qe.twin ? `twin ${qe.x}` : e(u)[qe.index].s, (qe, He) => {
          var Ze = Gn(), ft = $e(Ze);
          {
            var ze = (bt) => {
              var oe = Uv();
              let _e;
              var Ye = f(oe);
              F(() => {
                _e = Bt(oe, "", _e, {
                  left: `${e(He).x ?? ""}px`,
                  top: `${e(He).y ?? ""}px`,
                  width: `${e(He).w ?? ""}px`,
                  height: `${e(He).h ?? ""}px`
                }), ue(Ye, "src", `/t/${e(He).twin.s ?? ""}.webp?now`);
              }), y(bt, oe);
            }, et = (bt) => {
              const oe = /* @__PURE__ */ Y(() => e(u)[e(He).index]);
              {
                let _e = /* @__PURE__ */ Y(() => e(A).has(e(oe).s)), Ye = /* @__PURE__ */ Y(() => e(v) && e(d) === e(He).index);
                xv(bt, {
                  get shot() {
                    return e(oe);
                  },
                  get box() {
                    return e(He);
                  },
                  get kept() {
                    return e(o)[e(oe).s];
                  },
                  get best() {
                    return e(_e);
                  },
                  get focused() {
                    return e(Ye);
                  },
                  onopen: () => ee(e(He).index),
                  onflip: () => me([[e(oe), !e(o)[e(oe).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), b(d, e(He).index, !0), b(_, { x: Ge.clientX, y: Ge.clientY, shot: e(oe) });
                  }
                });
              }
            };
            X(ft, (bt) => {
              e(He).twin ? bt(ze) : bt(et, -1);
            });
          }
          y(qe, Ze);
        }), F(() => be = Bt(K, "", be, {
          top: `${e(le).top ?? ""}px`,
          height: `${e(le).height ?? ""}px`
        })), y(Fe, K);
      }, ut = (Fe) => {
        var K = Kv();
        let be;
        var Ie = f(K), We = p(Ie), qe = f(We);
        F(
          (He, Ze) => {
            be = Bt(K, "", be, { top: `${e(le).top ?? ""}px` }), j(Ie, `${He ?? ""} `), j(qe, Ze);
          },
          [
            () => Ll(e(le).day),
            () => Re(e(le).indices)
          ]
        ), y(Fe, K);
      };
      X(Ne, (Fe) => {
        e(le).tiles ? Fe(nt) : Fe(ut, -1);
      });
    }
    y(Q, Ce);
  });
  var tt = p(Je, 2);
  {
    var ot = (Q) => {
      var le = Gv(), Ce = f(le);
      F(() => j(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(Q, le);
    };
    X(tt, (Q) => {
      e(l) && !e(u).length && Q(ot);
    });
  }
  var xt = p(Ae, 2);
  {
    var Le = (Q) => {
      var le = Vv(), Ce = f(le);
      {
        var Ne = (bt) => {
          var oe = Xv(), _e = f(oe);
          F(() => j(_e, e(i) || a())), y(bt, oe);
        };
        X(Ce, (bt) => {
          (e(i) || a()) && bt(Ne);
        });
      }
      var nt = p(Ce, 2), ut = f(nt);
      let Fe;
      var K = p(f(ut)), be = f(K), Ie = p(K, 4);
      let We;
      var qe = f(Ie), He = p(ut, 2), Ze = p(He, 2), ft = p(Ze, 2), ze = p(ft, 2), et = f(ze);
      wn(nt, (bt) => yn?.(bt)), F(
        (bt, oe, _e) => {
          Fe = Bt(ut, "", Fe, bt), j(be, oe), We = Ve(Ie, 1, "svelte-1bn1j5r", null, We, { some: e(I).discarding }), j(qe, _e), ft.disabled = !e(m).length, ze.disabled = !e(l), j(et, e(x) ? `Add ${e(x)}` : "Finish");
        },
        [
          () => ({ "--digits": `${mt(e(s).length).length ?? ""}ch` }),
          () => mt(e(I).keeping),
          () => mt(e(I).discarding)
        ]
      ), V("click", He, () => b(k, "cancel")), V("click", Ze, () => b(k, "keys")), V("click", ft, U), V("click", ze, () => b(k, "add")), y(Q, le);
    };
    X(xt, (Q) => {
      (e(l) || e(i)) && Q(Le);
    });
  }
  var Ke = p(xt, 2);
  {
    var he = (Q) => {
      {
        let le = /* @__PURE__ */ Y(() => we(e(_).shot));
        ci(Q, {
          get x() {
            return e(_).x;
          },
          get y() {
            return e(_).y;
          },
          get items() {
            return e(le);
          },
          onclose: () => b(_, null)
        });
      }
    };
    X(Ke, (Q) => {
      e(_) && Q(he);
    });
  }
  var ve = p(Ke, 2);
  {
    var Pe = (Q) => {
      const le = /* @__PURE__ */ Y(() => e(H).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ Y(() => e(A).has(e(u)[e(d)].s));
        jv(Q, {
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
            return e(Ce);
          },
          get group() {
            return e(le);
          },
          ongo: (Ne) => ye(e(d) + Ne),
          onflip: () => me([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ne(e(u)[e(d)].g),
          onclose: () => b(g, !1)
        });
      }
    };
    X(ve, (Q) => {
      e(g) && e(u)[e(d)] && Q(Pe);
    });
  }
  var Ee = p(ve, 2);
  {
    var lt = (Q) => {
      {
        let le = /* @__PURE__ */ Y(() => e(x) ? `Add ${e(x)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ Y(() => e(x) ? `Add ${e(x)}` : "Finish");
        il(Q, {
          get title() {
            return e(le);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => b(k, ""),
          onyes: async () => {
            b(k, ""), await re, n.onadd();
          },
          children: (Ne, nt) => {
            var ut = Jv(), Fe = f(ut);
            {
              var K = (Ze) => {
                var ft = Gi(), ze = f(ft);
                F((et) => j(ze, `${et ?? ""} will be copied into the library.`), [() => In(e(I).bytes)]), y(Ze, ft);
              };
              X(Fe, (Ze) => {
                e(x) && Ze(K);
              });
            }
            var be = p(Fe, 2);
            {
              var Ie = (Ze) => {
                var ft = Gi(), ze = f(ft);
                F((et) => j(ze, `The ${et ?? ""} discarded will be remembered as turned down.`), [() => mt(e(I).discarding)]), y(Ze, ft);
              };
              X(be, (Ze) => {
                e(I).discarding && Ze(Ie);
              });
            }
            var We = p(be, 2), qe = p(f(We)), He = f(qe);
            F(
              (Ze) => {
                ue(qe, "title", n.batch.source), j(He, Ze);
              },
              [() => Xo(n.batch.source)]
            ), y(Ne, ut);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = (Q) => {
      il(Q, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(k, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (le, Ce) => {
          var Ne = Zv();
          y(le, Ne);
        },
        $$slots: { default: !0 }
      });
    }, Mt = (Q) => {
      il(Q, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(k, ""),
        onyes: () => b(k, ""),
        children: (le, Ce) => {
          var Ne = eg(), nt = $e(Ne);
          yt(
            nt,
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
            ([ut, Fe]) => ut,
            (ut, Fe) => {
              var K = /* @__PURE__ */ Y(() => zr(Fe, 2));
              let be = () => e(K)[0], Ie = () => e(K)[1];
              var We = $v(), qe = $e(We);
              yt(qe, 20, () => be().split(" "), (ft) => ft, (ft, ze) => {
                var et = Qv(), bt = f(et);
                F(() => j(bt, ze)), y(ft, et);
              });
              var He = p(qe, 2), Ze = f(He);
              F(() => j(Ze, Ie())), y(ut, We);
            }
          ), y(le, Ne);
        },
        $$slots: { default: !0 }
      });
    };
    X(Ee, (Q) => {
      e(k) === "add" ? Q(lt) : e(k) === "cancel" ? Q(ct, 1) : e(k) === "keys" && Q(Mt, 2);
    });
  }
  F(() => {
    Te = Bt(Ae, "", Te, { "padding-top": `${e(C) + 30}px` }), Ue = Bt(Je, "", Ue, { height: `${e(z).height ?? ""}px` });
  }), vh("y", () => e(M), (Q) => b(M, Q, !0)), Nu("innerHeight", (Q) => b(O, Q, !0)), V("pointermove", Je, Me), pr(Je, "clientWidth", (Q) => b(S, Q)), y(t, Xe), zt();
}
Nt(["click", "pointermove"]);
var ag = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), rg = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), sg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), og = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function lg(t, n) {
  Pt(n, !0);
  let a = ae(n, "error", 3, ""), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    b(s, (await la.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  cn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    b(o, !0), b(i, "");
    try {
      const h = (await la.pick()).path;
      h && (b(r, h, !0), await gr(), e(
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
    b(l, h, !0), b(i, ""), await n.onscan(h), b(l, "");
  }
  li(t, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var k = og(), m = p($e(k), 2);
      yt(
        m,
        17,
        () => e(s) ?? [],
        (x) => x.path,
        (x, R) => {
          var D = ag(), W = p(f(D), 2), G = f(W), ge = f(G), te = p(G, 2), re = f(te), ie = p(W, 2), me = f(ie);
          F(
            (U, Z) => {
              D.disabled = !!e(l), ue(D, "title", e(R).path), j(ge, e(R).label || "Card"), j(re, `${U ?? ""} · ${Z ?? ""} on it`), j(me, e(l) === e(R).path ? "Starting…" : "Find new photos");
            },
            [
              () => Xo(e(R).path, 40),
              () => In(e(R).used)
            ]
          ), V("click", D, () => v(e(R).path)), y(x, D);
        },
        (x) => {
          var R = rg(), D = f(R);
          F(() => j(D, e(s) ? "Put a card in and it will show up here." : "")), y(x, R);
        }
      );
      var _ = p(m, 2), S = p(f(_), 2), M = f(S);
      Gl(M);
      var O = p(M, 2), C = f(O), H = p(O, 2);
      let A;
      var z = f(H);
      Ln(H, (x) => b(c, x), () => e(c));
      var N = p(_, 2);
      {
        var I = (x) => {
          var R = sg(), D = f(R);
          F(() => j(D, e(i) || a())), y(x, R);
        };
        X(N, (x) => {
          (e(i) || a()) && x(I);
        });
      }
      F(
        (x, R) => {
          ue(M, "title", e(r)), O.disabled = e(o), j(C, e(o) ? "Choosing…" : "Choose…"), A = Ve(H, 1, "menu", null, A, x), H.disabled = R, j(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Tt("submit", _, (x) => {
        x.preventDefault(), v(e(r));
      }), Vs(M, () => e(r), (x) => b(r, x)), V("click", O, d), y(h, k);
    },
    $$slots: { default: !0 }
  }), zt();
}
Nt(["click"]);
var ig = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), cg = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), ug = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), dg = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), fg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), hg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), vg = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), gg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), pg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), mg = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function bg(t, n) {
  Pt(n, !0);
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
  ], s = /* @__PURE__ */ Y(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? In(k) : mt(k), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), v = /* @__PURE__ */ Y(() => e(d) > 0.05 ? Ch(e(l).left) : ""), h = /* @__PURE__ */ Y(() => r.filter(([k]) => k === "new" || n.batch?.counts[k])), g = /* @__PURE__ */ Y(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ Y(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    li(t, {
      get title() {
        return e(k);
      },
      children: (m, _) => {
        var S = mg(), M = $e(S), O = f(M), C = p(M, 2);
        {
          var H = (A) => {
            var z = pg(), N = $e(z);
            Xs(N, () => e(i), (U) => {
              var Z = ig();
              let ne;
              var ee = f(Z);
              let we;
              F(
                (ye) => {
                  ne = Ve(Z, 1, "track svelte-1p70u5a", null, ne, { unknown: n.running && !e(d) }), ue(Z, "aria-label", a[e(o)[e(i)]]), ue(Z, "aria-valuenow", ye), we = Bt(ee, "", we, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, Z);
            });
            var I = p(N, 2), x = f(I), R = f(x), D = p(x, 2), W = f(D), G = p(I, 2);
            yt(G, 22, () => e(o), (U) => U, (U, Z, ne) => {
              var ee = ug();
              let we;
              var ye = f(ee), de = f(ye);
              {
                var Se = (De) => {
                  var fe = cg();
                  y(De, fe);
                };
                X(de, (De) => {
                  e(ne) < e(i) && De(Se);
                });
              }
              var Me = p(ye);
              F(() => {
                ue(ee, "aria-current", e(ne) === e(i) ? "step" : void 0), we = Ve(ee, 1, "svelte-1p70u5a", null, we, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !n.running
                }), j(Me, ` ${a[Z] ?? ""}`);
              }), y(U, ee);
            });
            var ge = p(G, 2);
            {
              var te = (U) => {
                var Z = fg(), ne = f(Z), ee = f(ne), we = f(ee), ye = p(ee), de = f(ye), Se = p(ne, 2);
                yt(Se, 17, () => e(h), ([Me, De]) => Me, (Me, De) => {
                  var fe = /* @__PURE__ */ Y(() => zr(e(De), 2));
                  let Re = () => e(fe)[0], se = () => e(fe)[1];
                  var xe = dg(), Xe = f(xe), st = f(Xe), Ae = p(Xe), Te = f(Ae);
                  F(
                    (Je) => {
                      Ve(xe, 1, Ko(Re()), "svelte-1p70u5a"), j(st, Je), j(Te, se());
                    },
                    [
                      () => n.batch?.files ? mt(n.batch.counts[Re()] ?? 0) : "–"
                    ]
                  ), y(Me, xe);
                }), F(
                  (Me, De) => {
                    j(we, Me), j(de, `found${De ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? mt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${In(n.batch.bytes)}` : ""
                  ]
                ), y(U, Z);
              };
              X(ge, (U) => {
                e(s) || U(te);
              });
            }
            var re = p(ge, 2);
            {
              var ie = (U) => {
                var Z = hg(), ne = p(f(Z), 2);
                V("click", ne, function(...ee) {
                  n.onstop?.apply(this, ee);
                }), y(U, Z);
              }, me = (U) => {
                var Z = gg(), ne = f(Z);
                let ee;
                var we = f(ne), ye = p(ne, 2);
                {
                  var de = (Me) => {
                    var De = vg();
                    V("click", De, function(...fe) {
                      n.oncancel?.apply(this, fe);
                    }), y(Me, De);
                  };
                  X(ye, (Me) => {
                    e(s) || Me(de);
                  });
                }
                var Se = p(ye, 2);
                F(
                  (Me) => {
                    ee = Ve(ne, 1, "svelte-1p70u5a", null, ee, Me), j(we, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), V("click", Se, function(...Me) {
                  n.oncontinue?.apply(this, Me);
                }), y(U, Z);
              };
              X(re, (U) => {
                n.running ? U(ie) : U(me, -1);
              });
            }
            F(
              (U) => {
                j(R, `${U ?? ""} `), j(W, n.running ? e(v) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, z);
          };
          X(C, (A) => {
            n.running !== "drop" && A(H);
          });
        }
        F(
          (A) => {
            ue(M, "title", n.batch?.source), j(O, `${A ?? ""} `);
          },
          [
            () => n.batch ? Xo(n.batch.source, 72) : ""
          ]
        ), y(m, S);
      },
      $$slots: { default: !0 }
    });
  }
  zt();
}
Nt(["click"]);
var _g = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), wg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), yg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function xg(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(It(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => e(a)?.batch ?? null), i = /* @__PURE__ */ Y(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      b(a, await la.status(), !0), b(r, "");
    } catch (m) {
      b(r, m.message, !0);
    }
  }
  async function u(m) {
    try {
      await m(), await c();
    } catch (_) {
      await c(), b(r, _.message, !0);
    }
  }
  At(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], _ = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : _ ?? "Add photos";
  }), cn(() => {
    let m = 0;
    const _ = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(_, e(a)?.running ? 600 : 5e3);
    };
    return _(), () => clearTimeout(m);
  });
  function d() {
    b(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var v = Gn(), h = $e(v);
  {
    var g = (m) => {
      {
        let _ = /* @__PURE__ */ Y(() => e(a).error || e(r));
        ng(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(la.add),
          oncancel: () => u(la.drop),
          get error() {
            return e(_);
          }
        });
      }
    }, k = (m) => {
      var _ = yg(), S = $e(_);
      Vo(S, {});
      var M = p(S, 2), O = f(M);
      {
        var C = (I) => {
          var x = _g(), R = f(x);
          F(() => j(R, e(r) || "Loading…")), y(I, x);
        }, H = (I) => {
          var x = wg();
          y(I, x);
        }, A = (I) => {
          {
            let x = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            lg(I, {
              onscan: (R) => u(() => la.scan(R)),
              get error() {
                return e(x);
              }
            });
          }
        }, z = (I) => {
          ov(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, N = (I) => {
          {
            let x = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), R = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            bg(I, {
              get batch() {
                return e(x);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(R);
              },
              onstop: () => u(la.stop),
              oncontinue: () => u(() => e(i) === "adding" ? la.add() : la.scan()),
              oncancel: () => u(la.drop)
            });
          }
        };
        X(O, (I) => {
          e(a) === null ? I(C) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(z, 3) : I(N, -1) : I(H, 1);
        });
      }
      y(m, _);
    };
    X(h, (m) => {
      e(i) === "review" && !e(a).running ? m(g) : m(k, -1);
    });
  }
  y(t, v), zt();
}
class kg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = au(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Sg = /\(.+\)/, Mg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Eg extends kg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Sg.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Mg.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => qf(s, "change", o)
    );
  }
}
const hs = "G:\\photos", Xi = [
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
      value: n ? `${hs}\\${n}\\${t.key}` : `${hs}\\${t.key}`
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
function Xu(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = hs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function hi(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Tg(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Vi = { width: "wide", height: "tall", long_edge: "on the long side" };
function No(t) {
  const { column: n, op: a, value: r } = t;
  if (n in Vi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Vi[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Ag(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function Vu(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && Ag(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const fo = (t, n = jt, a = jt, r = jt, s = jt) => {
  var o = Rg(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  F(
    (g, k) => {
      Ve(l, 1, Ko(n()), "svelte-1vgp6n7"), j(i, a()), j(d, g), j(h, k);
    },
    [
      () => r() === void 0 ? "…" : mt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), y(t, o);
};
var Rg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Pg = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function zg(t, n) {
  Pt(n, !0);
  let a = ae(n, "counts", 3, null), r = ae(n, "files", 3, null), s = ae(n, "filesAt", 3, null), o = ae(n, "stale", 3, !1), l = ae(n, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = Pg(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  fo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(h, 2);
  fo(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = p(u, 2), m = p(f(k), 2), _ = f(m);
  let S;
  var M = f(_);
  fo(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var O = p(M, 2);
  fo(O, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var C = p(_, 2), H = f(C), A = p(m, 2);
  let z;
  var N = f(A);
  {
    var I = (W) => {
      var G = ln("This can take half a minute.");
      y(W, G);
    }, x = (W) => {
      var G = ln("Rules changed since this count. Recounting can take half a minute.");
      y(W, G);
    }, R = (W) => {
      var G = ln();
      F(() => j(G, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, G);
    }, D = (W) => {
      var G = ln("Not counted yet.");
      y(W, G);
    };
    X(N, (W) => {
      e(i) ? W(I) : o() ? W(x, 1) : r() ? W(R, 2) : W(D, -1);
    });
  }
  F(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = Ve(_, 1, "svelte-1vgp6n7", null, S, { outdated: o() || e(i) }), C.disabled = e(i), j(H, e(i) ? "Counting…" : "Recount"), z = Ve(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), V("click", C, function(...W) {
    n.onfiles?.apply(this, W);
  }), y(t, c), zt();
}
Nt(["click"]);
function Ju(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Og(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Cg(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Zu(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Ji = "";
var Lg = /* @__PURE__ */ E('<span class="badge"> </span>'), Ng = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ig = /* @__PURE__ */ E('<button class="link">Name people</button>'), Dg = /* @__PURE__ */ E('<button class="link">Clear</button>'), Fg = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), jg = /* @__PURE__ */ E('<span class="n"> </span>'), Bg = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Hg = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), qg = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Yg = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Qu(t, n) {
  Pt(n, !0);
  let a = ae(n, "dimensions", 19, () => []), r = ae(n, "filters", 19, () => ({})), s = ae(n, "onfilter", 3, () => {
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
    const [H, A] = [
      l[a()[C - 1]?.name],
      l[a()[C].name]
    ];
    return H !== void 0 && A !== void 0 && H !== A;
  };
  let c = /* @__PURE__ */ $(It(Ji)), u = /* @__PURE__ */ $("");
  const d = (C) => r()[C] ?? [], v = /* @__PURE__ */ Y(() => a().find((C) => C.name === e(c)) ?? a().find((C) => d(C.name).length > 0) ?? a().find(({ one: C, options: H }) => !C && H.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ Y(() => (e(v)?.options ?? []).filter((C) => e(h).every((H) => C.label.toLowerCase().includes(H))));
  function k(C) {
    b(c, Ji = C, !0), b(u, "");
  }
  function m(C) {
    C.key !== "Escape" || !e(u) || (C.preventDefault(), C.stopPropagation(), b(u, ""));
  }
  var _ = Yg(), S = f(_);
  yt(S, 23, a, (C) => C.name, (C, H, A, z) => {
    const N = /* @__PURE__ */ Y(() => d(e(H).name).length);
    var I = Ng();
    let x;
    var R = f(I), D = f(R), W = p(R, 2);
    {
      var G = (ge) => {
        var te = Lg(), re = f(te);
        F(() => j(re, e(N))), y(ge, te);
      };
      X(W, (ge) => {
        e(N) && ge(G);
      });
    }
    F(
      (ge) => {
        x = Ve(I, 1, "item kind svelte-19tg5h7", null, x, ge), ue(I, "aria-selected", e(H) === e(v)), ue(I, "data-current", e(H) === e(v)), j(D, e(H).title);
      },
      [
        () => ({
          here: e(H) === e(v),
          starts: i(e(A))
        })
      ]
    ), V("click", I, () => k(e(H).name)), y(C, I);
  });
  var M = p(S, 2);
  {
    var O = (C) => {
      var H = qg(), A = f(H), z = f(A), N = f(z), I = p(z, 2);
      {
        var x = (re) => {
          var ie = Ig();
          V("click", ie, () => location.assign("/people")), y(re, ie);
        };
        X(I, (re) => {
          e(v).name === "person" && !vn && re(x);
        });
      }
      var R = p(I, 2);
      {
        var D = (re) => {
          var ie = Dg();
          V("click", ie, () => s()(e(v).name, [])), y(re, ie);
        }, W = /* @__PURE__ */ Y(() => d(e(v).name).length);
        X(R, (re) => {
          e(W) && re(D);
        });
      }
      var G = p(A, 2);
      {
        var ge = (re) => {
          var ie = Fg();
          F(() => ue(ie, "aria-label", `Search ${e(v).title ?? ""}`)), V("keydown", ie, m), Vs(ie, () => e(u), (me) => b(u, me)), y(re, ie);
        };
        X(G, (re) => {
          e(v).options.length > o && re(ge);
        });
      }
      var te = p(G, 2);
      yt(
        te,
        21,
        () => e(g),
        (re) => re.value,
        (re, ie) => {
          const me = /* @__PURE__ */ Y(() => Og(e(v), r(), e(ie).value));
          var U = Bg();
          let Z;
          var ne = f(U), ee = p(ne, 2), we = f(ee), ye = p(ee, 2);
          {
            var de = (Se) => {
              var Me = jg(), De = f(Me);
              F((fe) => j(De, fe), [() => mt(e(ie).count)]), y(Se, Me);
            };
            X(ye, (Se) => {
              e(ie).count !== null && Se(de);
            });
          }
          F(() => {
            Z = Ve(U, 1, "item", null, Z, { on: e(me) }), ue(U, "role", e(v).one ? "radio" : "checkbox"), ue(U, "aria-checked", e(me)), ue(U, "title", e(ie).label), Ve(ne, 1, Ko(e(v).one ? "tickmark" : "box")), j(we, e(ie).label);
          }), V("click", U, () => s()(e(v).name, Cg(e(v), r(), e(ie).value))), y(re, U);
        },
        (re) => {
          var ie = Hg(), me = f(ie);
          F((U) => j(me, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(re, ie);
        }
      ), F(() => {
        ue(H, "aria-label", e(v).title), j(N, e(v).title), ue(te, "role", e(v).one ? "radiogroup" : null), ue(te, "aria-label", e(v).one ? e(v).title : null);
      }), y(C, H);
    };
    X(M, (C) => {
      e(v) && C(O);
    });
  }
  y(t, _), zt();
}
Nt(["click", "keydown"]);
const $u = "photolib.mix";
function Ug(t, n) {
  return t[n.name] ?? n.start;
}
function Wg(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function ed(t) {
  return Object.keys(t).length > 0;
}
function Zi(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function Qi(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function Kg(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function Gg() {
  try {
    const t = JSON.parse(localStorage.getItem($u) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function Xg(t) {
  try {
    localStorage.setItem($u, JSON.stringify(t));
  } catch {
  }
  return t;
}
var Vg = /* @__PURE__ */ E('<button class="link">Reset</button>'), Jg = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Zg = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Qg = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function td(t, n) {
  Pt(n, !0);
  let a = ae(n, "groups", 19, () => []), r = ae(n, "mix", 19, () => ({})), s = ae(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ $(It({ ...r() }));
  const l = Du((S) => s()(S), 220);
  gh(() => l.now(ki(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((S) => S.sliders));
  function c(S, M) {
    b(o, Wg(e(o), S, M), !0), l(ki(e(o)));
  }
  function u(S) {
    b(o, S, !0), l.now(S);
  }
  var d = Qg(), v = f(d), h = p(f(v), 2), g = p(h, 2);
  {
    var k = (S) => {
      var M = Vg();
      V("click", M, () => u({})), y(S, M);
    }, m = /* @__PURE__ */ Y(() => ed(e(o)));
    X(g, (S) => {
      e(m) && S(k);
    });
  }
  var _ = p(v, 2);
  yt(_, 21, a, (S) => S.title, (S, M) => {
    var O = Zg(), C = f(O), H = f(C), A = p(C, 2);
    yt(A, 17, () => e(M).sliders, (z) => z.name, (z, N) => {
      const I = /* @__PURE__ */ Y(() => Ug(e(o), e(N)));
      var x = Jg();
      let R;
      var D = f(x), W = f(D), G = p(D, 2);
      let ge;
      var te = f(G);
      F(
        (re) => {
          ue(x, "title", e(N).about), R = Ve(x, 1, "svelte-1t49skv", null, R, { moved: e(N).name in e(o) }), j(W, e(N).label), ge = Bt(G, "", ge, { "--at": (e(I) + 100) / 200 }), Xa(te, e(I)), ue(te, "aria-label", e(N).label), ue(te, "aria-valuetext", re);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), V("input", te, (re) => c(e(N), re.currentTarget.valueAsNumber)), V("dblclick", te, () => c(e(N), e(N).start)), y(z, x);
    }), F(() => j(H, e(M).title)), y(S, O);
  }), V("click", h, () => u(Kg(e(i)))), y(t, d), zt();
}
Nt(["click", "input", "dblclick"]);
var $g = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ns(t, n) {
  Pt(n, !0);
  let a = ae(n, "left", 3, 0), r = /* @__PURE__ */ $(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = $g();
  let o;
  var l = f(s);
  ao(l, () => n.children), Ln(s, (i) => b(r, i), () => e(r)), wn(s, (i) => yn?.(i)), F(() => {
    ue(s, "aria-label", n.label), o = Bt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    ii?.apply(this, i);
  }), Sa(1, s, () => Co, () => ({ duration: 180 })), Sa(2, s, () => Co, () => ({ duration: 110 })), y(t, s), zt();
}
Nt(["keydown"]);
var ep = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), tp = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), np = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), ap = /* @__PURE__ */ E("<!> <!>", 1), rp = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), sp = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function nd(t, n) {
  Pt(n, !0);
  let a = ae(n, "offered", 3, null), r = ae(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(n, "none", 3, !1), o = ae(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(O) {
    const C = { ...n.stacking, ...O };
    r().photos > 0 ? b(c, C, !0) : o()(C);
  }
  function d(O) {
    O !== e(i) && u({ level: O === a().default ? null : O });
  }
  var v = sp(), h = f(v), g = p(f(h), 2);
  let k;
  var m = p(h, 2);
  {
    var _ = (O) => {
      var C = ap(), H = $e(C);
      {
        var A = (I) => {
          var x = tp(), R = p(f(x), 2);
          yt(R, 21, () => e(l), (G) => G.value, (G, ge) => {
            var te = ep();
            let re;
            var ie = f(te);
            F(() => {
              re = Ve(te, 1, "segment", null, re, { on: e(ge).value === e(i) }), ue(te, "aria-checked", e(ge).value === e(i)), j(ie, e(ge).label);
            }), V("click", te, () => d(e(ge).value)), y(G, te);
          });
          var D = p(R, 2), W = f(D);
          F((G) => j(W, G), [
            () => e(l).find((G) => G.value === e(i))?.hint ?? ""
          ]), y(I, x);
        };
        X(H, (I) => {
          e(l).length && I(A);
        });
      }
      var z = p(H, 2);
      {
        var N = (I) => {
          var x = np();
          y(I, x);
        };
        X(z, (I) => {
          s() && I(N);
        });
      }
      y(O, C);
    };
    X(m, (O) => {
      n.stacking.on && O(_);
    });
  }
  var S = p(m, 2);
  {
    var M = (O) => {
      var C = rp(), H = f(C), A = f(H), z = p(H, 2), N = f(z), I = p(N, 2);
      F(
        (x) => j(A, `This clears your selection of ${x ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => mt(r().photos)]
      ), V("click", N, () => b(c, null)), V("click", I, () => {
        const x = e(c);
        b(c, null), o()(x);
      }), y(O, C);
    };
    X(S, (O) => {
      e(c) && O(M);
    });
  }
  F(() => {
    ue(h, "aria-checked", n.stacking.on), k = Ve(g, 1, "switch", null, k, { on: n.stacking.on });
  }), V("click", h, () => u({ on: !n.stacking.on })), y(t, v), zt();
}
Nt(["click"]);
const _n = 4, bs = 220, ad = 380, Io = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, $i = 384, op = 0.9;
function lp(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= $i ? !1 : Math.max(n, a) * r >= $i * op;
}
const ip = 3;
function rd(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (Io[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Jo(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const vi = 28, Hl = 34, cp = 24, Do = 28, sd = 14, ec = 6, up = 2, dp = 0.375, fp = 0.95, hp = 2e-3, vp = 0.01, gp = 0.12, pp = 960, mp = 0.02, bp = 800, _p = 640, wp = 1.5, yp = 3, gi = 8;
function Ja(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + gi && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const tc = 2 ** 20;
function xp(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? Ja(t, n - 1, s) : void 0;
  for (let v = n; v < t.length; v++) {
    const h = Math.round(Jo(t[v]) * tc) / tc, g = s ? Ja(t, v, s) : u;
    l[v - n + 1] = l[v - n] + h, i[v - n + 1] = i[v - n] + h * rd(r, t[v]), c[v - n + 1] = c[v - n] + (g === u ? 0 : 1), u = g;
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
      const g = d(v + 1, h), k = o ? (Do + _n) * d(v, h) + sd * g : (vi - _n) * g;
      return (a - _n * (h - v - 1) - k + i[h - n] - i[v - n]) / (l[h - n] - l[v - n]);
    }
  };
}
function kp(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let m = t, _; m < n; m = _) {
    for (_ = m + 1; _ < n && !l(_); ) _++;
    (s || !l(m) || o(m, _) < a * fp) && u.fill(1, m - t, _ - t);
  }
  const d = (m) => m === t || m === n || l(m) || u[m - t] === 1, v = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let m = t + 1; m <= n; m++) {
    if (!d(m)) continue;
    const _ = m === n ? r : l(m), S = u[m - 1 - t];
    for (let M = m - 1; M >= t && !(u[M - t] !== S || S && !s && i(M + 1, m)); M--) {
      if (!d(M)) continue;
      const O = o(M, m);
      let C = Math.log(O / a) ** 2;
      if (O < a && C >= v[m - t]) break;
      let H = 0;
      if (O > a) {
        const z = hp + (_ ? vp : gp) * (1 - a / O);
        m === n && !r ? C = 0 : !s && z < C && ([C, H] = [z, 1]);
      }
      s && !l(M) && i(M + 1, m) && (C += mp);
      const A = v[M - t] + C;
      A < v[m - t] && (v[m - t] = A, h[m - t] = M, g[m - t] = H);
    }
  }
  const k = [];
  for (let m = n; m > t; m = k[0].from) {
    const _ = h[m - t];
    k.unshift({ from: _, to: m, height: o(_, m), short: g[m - t] === 1 });
  }
  return k;
}
function Sp(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - gi, d = xp(t, n, a, o, l, i), v = a <= _p && c >= ad, h = v ? a * wp : c / (1 + dp * c / a), g = v ? a * yp : bp, k = a <= pp;
  let m = n, _ = n;
  for (; m < u; ) {
    for (; _ < u && d.wide(m, _) * h < a * ec; ) _++;
    const S = d.wide(m, _) * h < a * ec;
    if (S && !r) break;
    const M = kp(m, _, h, S, k, d);
    S || (M.length = Math.max(1, M.length - up));
    for (const O of M) {
      const C = O.short || O.height > g;
      s(O.from, O.to, Math.round(C ? h : O.height), C), m = O.to;
    }
  }
  return m;
}
function ko(t, n, a, r, s, o, l = null, i = !1, c = bs) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + _n : 0;
  return Sp(n, a, r, s, (h, g, k, m = !1) => {
    const _ = [];
    for (let M = h; l && M < g; M++) {
      const O = Ja(n, M, l), C = M > 0 ? Ja(n, M - 1, l) : void 0;
      O !== C && _.push({ at: M, day: O, month: C === void 0 || O?.slice(0, 7) !== C?.slice(0, 7) });
    }
    const S = _.length && !i ? Hl + (h > 0 ? cp : 0) : 0;
    t.push({ top: d + S, height: k, from: h, to: g, lead: S, loose: m, days: _, beside: i }), d += S + k + _n;
  }, o, l, i, c);
}
function $a(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += Do + _n + (l > t.from ? sd : 0) : l > t.from && (o += vi - _n));
    const i = rd(r, n[l]), c = Math.round(Jo(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + _n;
  }
  return s;
}
function ul(t, n, a, r) {
  if (!t.days.length) return [];
  const s = $a(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - _n - Do;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Do, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - vi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - Hl, height: Hl };
  });
}
function Mp(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function qs(t, n) {
  return Io[t] ? Mp(n, Io[t].steps.length) : [];
}
function pi(t, n, a, r) {
  const { steps: s, lean: o } = Io[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, v = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + ip * (u + 1) / n) };
  });
}
function dl(t, n, a, r, s) {
  const o = On(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of $a(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function On(t, n, a) {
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
const vs = [95, 125, 165, bs, 290, ad], mi = vs.flatMap((t, n) => n ? [Math.round(Math.sqrt(vs[n - 1] * t)), t] : [t]);
function ss(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return mi.reduce((a, r) => n(r) < n(a) ? r : a);
}
const Zs = vs[0], bi = vs[vs.length - 1], od = "photos.zoom";
function Ws(t, n, a = vs) {
  const r = ss(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function ld(t) {
  return 100 * Math.log(t / Zs) / Math.log(bi / Zs);
}
function id(t) {
  return Math.round(Zs * (bi / Zs) ** (t / 100));
}
function Ep() {
  const t = Number(localStorage.getItem(od));
  return t >= Zs && t <= bi ? t : bs;
}
function Tp(t) {
  return localStorage.setItem(od, String(t)), t;
}
var Ap = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Rp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function nc(t, n) {
  Pt(n, !0);
  const a = (v, h = jt, g = jt, k = jt, m = jt, _ = jt, S = jt, M = jt, O = jt) => {
    const C = /* @__PURE__ */ Y(() => Ws(n.size, h()));
    var H = Ap(), A = f(H), z = f(A);
    F(() => {
      ue(H, "title", k()), ue(H, "aria-label", g()), ue(H, "aria-disabled", e(C) === null), ue(z, "x", m()), ue(z, "y", _()), ue(z, "width", S()), ue(z, "height", M()), ue(z, "rx", O());
    }), V("click", H, () => e(C) !== null && n.onzoom(e(C))), y(v, H);
  }, r = /* @__PURE__ */ Y(() => ld(n.size));
  function s(v) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!h) return;
    v.preventDefault();
    const g = Ws(n.size, h, mi);
    g !== null && n.onzoom(g);
  }
  var o = Rp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (v) => {
      c = Bt(i, "", c, { "--at": e(r) / 100 }), ue(u, "aria-valuetext", `${v ?? ""} pixels tall`), Xa(u, e(r));
    },
    [() => ss(n.size)]
  ), V("keydown", u, s), V("input", u, (v) => n.onzoom(id(v.currentTarget.valueAsNumber))), y(t, o), zt();
}
Nt(["click", "keydown", "input"]);
var Pp = /* @__PURE__ */ E('<span class="badge"> </span>'), zp = /* @__PURE__ */ E("Filters<!>", 1), Op = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Cp = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Lp = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Np = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ip = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), Dp = /* @__PURE__ */ E("<div><!> <!></div>"), Fp = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), jp = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Bp = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), Hp = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), qp = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Yp = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Up = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Wp = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Kp = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Gp = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), Xp = /* @__PURE__ */ E('<button class="menu go"> </button>'), Vp = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Jp = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Zp = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Qp = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function $p(t, n) {
  Pt(n, !0);
  const a = (ze, et = jt, bt) => {
    let oe = /* @__PURE__ */ $s(() => Wl(bt?.(), !1));
    var _e = Op();
    let Ye;
    var Ge = f(_e);
    {
      var at = (_t) => {
        var dt = ln();
        F(() => j(dt, e(Se))), y(_t, dt);
      }, ht = (_t) => {
        var dt = ln("Style");
        y(_t, dt);
      }, kt = (_t) => {
        var dt = zp(), wt = p($e(dt));
        {
          var vt = (pt) => {
            var qt = Pp(), Ht = f(qt);
            F(() => j(Ht, e(Me))), y(pt, qt);
          };
          X(wt, (pt) => {
            e(Me) && pt(vt);
          });
        }
        y(_t, dt);
      }, St = (_t) => {
        var dt = ln();
        F(() => j(dt, i().on ? "Stacks" : "Stacks off")), y(_t, dt);
      };
      X(Ge, (_t) => {
        et() === "sort" ? _t(at) : et() === "mix" ? _t(ht, 1) : et() === "filters" ? _t(kt, 2) : _t(St, -1);
      });
    }
    F(() => {
      Ye = Ve(_e, 1, "menu svelte-zne36e", null, Ye, { open: e(me) === et(), on: e(oe) }), ue(_e, "aria-expanded", e(me) === et());
    }), V("click", _e, (_t) => Ae(et(), _t)), y(ze, _e);
  };
  let r = ae(n, "facets", 3, null), s = ae(n, "filters", 19, () => ({})), o = ae(n, "sort", 3, "newest"), l = ae(n, "dates", 3, null), i = ae(n, "stacking", 19, () => ({ on: !1, level: null })), c = ae(n, "total", 3, null), u = ae(n, "tiles", 3, null), d = ae(n, "stacked", 3, null), v = ae(n, "loading", 3, !1), h = ae(n, "day", 3, null), g = ae(n, "selecting", 3, !1), k = ae(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ae(n, "onfilter", 3, () => {
  }), _ = ae(n, "onsort", 3, () => {
  }), S = ae(n, "mixes", 3, null), M = ae(n, "mix", 19, () => ({})), O = ae(n, "onmix", 3, () => {
  }), C = ae(n, "ondates", 3, () => {
  }), H = ae(n, "onstack", 3, () => {
  }), A = ae(n, "onzoom", 3, () => {
  }), z = ae(n, "onclear", 3, () => {
  }), N = ae(n, "onday", 3, () => {
  }), I = ae(n, "onleaveday", 3, () => {
  }), x = ae(n, "onselecting", 3, () => {
  }), R = ae(n, "oncopy", 3, () => {
  }), D = ae(n, "ondeselect", 3, () => {
  }), W = ae(n, "onstackthese", 3, null), G = ae(n, "ontakeout", 3, null), ge = ae(n, "seeingOut", 3, !1), te = ae(n, "fixing", 3, !1), re = ae(n, "ontriage", 3, () => {
  }), ie = ae(n, "onsignout", 3, null), me = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(0), ne = /* @__PURE__ */ $(null);
  const ee = /* @__PURE__ */ Y(() => u() ?? c()), we = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), ye = /* @__PURE__ */ Y(() => Ju(r(), s())), de = /* @__PURE__ */ Y(() => r()?.sorts ?? []), Se = /* @__PURE__ */ Y(() => e(de).find((ze) => ze.value === o())?.label ?? o()), Me = /* @__PURE__ */ Y(() => Object.values(s()).reduce((ze, et) => ze + et.length, 0)), De = /* @__PURE__ */ Y(() => Zu(e(ye), s()));
  function fe(ze) {
    m()(ze.dimension, s()[ze.dimension].filter((et) => et !== ze.value));
  }
  let Re = /* @__PURE__ */ $(!1);
  const se = /* @__PURE__ */ Y(() => e(me) === "filters" ? e(Re) : e(De).length > 0), xe = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Xe = /* @__PURE__ */ Y(() => Math.min(xe[e(me)] ?? 0, e(Z))), st = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(ne)?.offsetLeft ?? 0) - 13, e(Z) - e(Xe))));
  function Ae(ze, et) {
    b(ne, et.currentTarget, !0), b(Re, e(De).length > 0), b(me, e(me) === ze ? "" : ze, !0);
  }
  function Te() {
    b(me, ""), e(ne)?.focus({ preventScroll: !0 });
  }
  function Je(ze) {
    ze.key === "Escape" && e(me) && Te();
  }
  function Ue(ze) {
    e(me) && !ze.target.closest(".popover, [aria-haspopup]") && b(me, "");
  }
  function tt(ze) {
    e(me) && !ze.target.closest(".popover, [aria-haspopup]") && b(me, "");
  }
  At(() => {
    h()?.day, b(me, "");
  }), cn(() => {
    const ze = new ResizeObserver(([et]) => {
      const bt = Math.round(et.borderBoxSize?.[0]?.blockSize ?? et.contentRect.height);
      document.documentElement.style.setProperty("--header-h", bt + "px");
    });
    return ze.observe(e(U)), () => {
      ze.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = Qp();
  Tt("keydown", an, Je), Tt("pointerdown", an, Ue), Tt("focusin", an, tt);
  var xt = $e(ot), Le = f(xt), Ke = f(Le);
  let he;
  var ve = f(Ke), Pe = f(ve), Ee = f(Pe), lt = p(Pe, 2), ct = f(lt), Mt = p(lt, 2);
  {
    var Q = (ze) => {
      var et = Cp(), bt = p($e(et), 2), oe = f(bt), _e = p(bt, 2), Ye = f(_e);
      F(
        (Ge) => {
          j(oe, Ge), j(Ye, e(we) === 1 ? "stack" : "stacks");
        },
        [() => mt(e(we))]
      ), y(ze, et);
    };
    X(Mt, (ze) => {
      e(we) && ze(Q);
    });
  }
  wn(Ke, (ze) => yn?.(ze));
  var le = p(Le, 2), Ce = f(le);
  let Ne;
  var nt = f(Ce);
  {
    var ut = (ze) => {
      var et = Lp(), bt = $e(et), oe = f(bt), _e = p(bt, 2), Ye = f(_e), Ge = p(Ye, 2), at = f(Ge), ht = p(Ge, 2), kt = p(_e, 2), St = f(kt);
      a(St, () => "stacks", () => !i().on);
      var _t = p(St, 2);
      nc(_t, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var dt = p(_t, 2);
      Bl(dt, {}), F(
        (wt, vt, pt) => {
          ue(Ye, "title", wt), Ye.disabled = !h().previous, j(at, vt), ue(ht, "title", pt), ht.disabled = !h().next;
        },
        [
          () => h().previous ? Qa(h().previous) : "No earlier photos",
          () => Qa(h().day),
          () => h().next ? Qa(h().next) : "No later photos"
        ]
      ), V("click", oe, () => I()()), V("click", Ye, () => N()(h().previous)), V("click", ht, () => N()(h().next)), y(ze, et);
    }, Fe = (ze) => {
      var et = Fp(), bt = $e(et), oe = f(bt);
      a(oe, () => "sort");
      var _e = p(oe, 2);
      {
        var Ye = (Ht) => {
          {
            let Gt = /* @__PURE__ */ Y(() => ed(M()));
            a(Ht, () => "mix", () => e(Gt));
          }
        };
        X(_e, (Ht) => {
          S() && Ht(Ye);
        });
      }
      var Ge = p(_e, 2);
      a(Ge, () => "filters", () => e(Me) > 0);
      var at = p(Ge, 2);
      a(at, () => "stacks", () => !i().on);
      var ht = p(at, 2);
      let kt;
      var St = p(ht, 2);
      {
        var _t = (Ht) => {
          var Gt = Dp();
          let un;
          var Dt = f(Gt);
          yt(Dt, 17, () => e(De), (xn) => xn.dimension + " " + xn.value, (xn, $t) => {
            var Fn = Np(), Ma = f(Fn), aa = f(Ma);
            F(() => {
              ue(Fn, "title", `${e($t).title ?? ""}: ${e($t).label ?? ""}`), ue(Fn, "aria-label", `Remove ${e($t).title ?? ""}: ${e($t).label ?? ""}`), j(aa, e($t).label);
            }), V("click", Fn, () => fe(e($t))), y(xn, Fn);
          });
          var rn = p(Dt, 2);
          {
            var Dn = (xn) => {
              var $t = Ip();
              V("click", $t, () => z()()), y(xn, $t);
            };
            X(rn, (xn) => {
              e(De).length > 1 && xn(Dn);
            });
          }
          F(() => un = Ve(Gt, 1, "chips svelte-zne36e", null, un, { waiting: !e(se) })), y(Ht, Gt);
        };
        X(St, (Ht) => {
          (e(De).length || e(se)) && Ht(_t);
        });
      }
      var dt = p(bt, 2), wt = f(dt);
      nc(wt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var vt = p(wt, 2);
      Bl(vt, {});
      var pt = p(vt, 2);
      let qt;
      F(() => {
        kt = Ve(ht, 1, "menu svelte-zne36e", null, kt, { on: g() }), ue(ht, "aria-checked", g()), qt = Ve(pt, 1, "menu round svelte-zne36e", null, qt, { open: e(me) === "more" }), ue(pt, "aria-expanded", e(me) === "more");
      }), V("click", ht, () => x()(!g())), V("click", pt, (Ht) => Ae("more", Ht)), y(ze, et);
    };
    X(nt, (ze) => {
      h() ? ze(ut) : ze(Fe, -1);
    });
  }
  wn(Ce, (ze) => yn?.(ze));
  var K = p(Ce, 2);
  {
    var be = (ze) => {
      Ns(ze, {
        label: "Sort",
        get left() {
          return e(st);
        },
        get width() {
          return e(Xe);
        },
        children: (et, bt) => {
          var oe = qp(), _e = $e(oe);
          yt(_e, 23, () => e(de), (at) => at.value, (at, ht, kt) => {
            var St = jp();
            let _t;
            var dt = f(St), wt = f(dt);
            F(() => {
              _t = Ve(St, 1, "item svelte-zne36e", null, _t, {
                pair: e(kt) > 0 && e(kt) % 2 === 0,
                on: e(ht).value === o()
              }), ue(St, "aria-checked", e(ht).value === o()), ue(St, "data-current", e(ht).value === o()), j(wt, e(ht).label);
            }), V("click", St, () => {
              _()(e(ht).value), Te();
            }), y(at, St);
          });
          var Ye = p(_e, 2);
          {
            var Ge = (at) => {
              var ht = Hp(), kt = p(f(ht), 2);
              yt(kt, 21, () => si, (St) => St.value, (St, _t) => {
                var dt = Bp();
                let wt;
                var vt = f(dt);
                F(() => {
                  wt = Ve(dt, 1, "segment", null, wt, { on: e(_t).value === l() }), ue(dt, "aria-checked", e(_t).value === l()), j(vt, e(_t).label);
                }), V("click", dt, () => C()(e(_t).value)), y(St, dt);
              }), y(at, ht);
            };
            X(Ye, (at) => {
              l() !== null && at(Ge);
            });
          }
          y(et, oe);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (ze) => {
      Ns(ze, {
        label: "Style",
        get left() {
          return e(st);
        },
        get width() {
          return e(Xe);
        },
        children: (et, bt) => {
          td(et, {
            get groups() {
              return S();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, We = (ze) => {
      Ns(ze, {
        label: "Filters",
        get left() {
          return e(st);
        },
        get width() {
          return e(Xe);
        },
        children: (et, bt) => {
          Qu(et, {
            get dimensions() {
              return e(ye);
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
    }, qe = (ze) => {
      Ns(ze, {
        label: "Stacks",
        get left() {
          return e(st);
        },
        get width() {
          return e(Xe);
        },
        children: (et, bt) => {
          {
            let oe = /* @__PURE__ */ Y(() => r()?.stacking), _e = /* @__PURE__ */ Y(() => !v() && c() !== null && c() === u());
            nd(et, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(oe);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(_e);
              },
              get onstack() {
                return H();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, He = (ze) => {
      Ns(ze, {
        label: "More",
        get left() {
          return e(st);
        },
        get width() {
          return e(Xe);
        },
        children: (et, bt) => {
          var oe = Wp(), _e = f(oe);
          {
            var Ye = (at) => {
              var ht = Yp();
              V("click", ht, () => ie()()), y(at, ht);
            }, Ge = (at) => {
              var ht = Up(), kt = $e(ht), St = p(kt, 2), _t = p(St, 2), dt = p(_t, 2);
              V("click", kt, () => location.assign("/add")), V("click", St, () => location.assign("/people")), V("click", _t, () => re()()), V("click", dt, () => location.assign("/out")), y(at, ht);
            };
            X(_e, (at) => {
              ie() ? at(Ye) : at(Ge, -1);
            });
          }
          y(et, oe);
        },
        $$slots: { default: !0 }
      });
    };
    X(K, (ze) => {
      e(me) === "sort" ? ze(be) : e(me) === "mix" && S() ? ze(Ie, 1) : e(me) === "filters" ? ze(We, 2) : e(me) === "stacks" ? ze(qe, 3) : e(me) === "more" && ze(He, 4);
    });
  }
  Ln(xt, (ze) => b(U, ze), () => e(U));
  var Ze = p(xt, 2);
  {
    var ft = (ze) => {
      var et = Zp(), bt = f(et);
      {
        var oe = (Ye) => {
          var Ge = Vp(), at = $e(Ge), ht = f(at), kt = f(ht), St = p(ht, 2), _t = f(St), dt = p(St, 2);
          {
            var wt = (Dt) => {
              var rn = Kp(), Dn = p($e(rn), 2), xn = f(Dn), $t = p(Dn, 2), Fn = f($t);
              F(
                (Ma) => {
                  j(xn, Ma), j(Fn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => mt(k().stacks)]
              ), y(Dt, rn);
            };
            X(dt, (Dt) => {
              k().stacks && Dt(wt);
            });
          }
          var vt = p(at, 2);
          {
            var pt = (Dt) => {
              var rn = Gp();
              F(() => rn.disabled = te()), V("click", rn, () => W()()), y(Dt, rn);
            };
            X(vt, (Dt) => {
              W() && Dt(pt);
            });
          }
          var qt = p(vt, 2);
          {
            var Ht = (Dt) => {
              var rn = Xp(), Dn = f(rn);
              F(() => {
                rn.disabled = te(), j(Dn, ge() ? "Put back" : "Take out");
              }), V("click", rn, () => G()()), y(Dt, rn);
            };
            X(qt, (Dt) => {
              G() && Dt(Ht);
            });
          }
          var Gt = p(qt, 2), un = p(Gt, 2);
          F(
            (Dt) => {
              j(kt, Dt), j(_t, k().photos === 1 ? "photo" : "photos");
            },
            [() => mt(k().photos)]
          ), V("click", Gt, () => R()()), V("click", un, () => D()()), y(Ye, Ge);
        }, _e = (Ye) => {
          var Ge = Jp(), at = p($e(Ge), 2);
          V("click", at, () => x()(!1)), y(Ye, Ge);
        };
        X(bt, (Ye) => {
          k().photos ? Ye(oe) : Ye(_e, -1);
        });
      }
      wn(et, (Ye) => yn?.(Ye)), Sa(1, et, () => Lo, () => ({ duration: 180 })), Sa(2, et, () => Lo, () => ({ duration: 120 })), y(ze, et);
    };
    X(Ze, (ze) => {
      g() && !h() && ze(ft);
    });
  }
  F(
    (ze) => {
      he = Ve(Ke, 1, "glass lifts tally svelte-zne36e", null, he, { paired: i().on, loading: v() }), ue(Ke, "aria-busy", v()), j(Ee, ze), j(ct, e(ee) === 1 ? "photo" : "photos"), Ne = Ve(Ce, 1, "glass lifts bar svelte-zne36e", null, Ne, { chipped: e(se) });
    },
    [() => e(ee) === null ? "…" : mt(e(ee))]
  ), pr(le, "clientWidth", (ze) => b(Z, ze)), y(t, ot), zt();
}
Nt(["click"]);
function e1(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function t1(t, { delay: n = 0, duration: a = 400, easing: r = e1, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (S) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${S[0].toUpperCase()}${S.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), _ = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (S) => `overflow: hidden;opacity: ${Math.min(S * 20, 1) * l};${i}: ${S * c}px;padding-${u[0]}: ${S * v}px;padding-${u[1]}: ${S * h}px;margin-${u[0]}: ${S * g}px;margin-${u[1]}: ${S * k}px;border-${u[0]}-width: ${S * m}px;border-${u[1]}-width: ${S * _}px;min-${i}: 0`
  };
}
var n1 = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function os(t, n) {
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
  var r = n1(), s = f(r);
  F(() => ue(s, "d", a[n.name])), y(t, r);
}
var a1 = /* @__PURE__ */ E('<span class="n"> </span>'), r1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), s1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), o1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), l1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out removes them.</p></div>');
function i1(t, n) {
  Pt(n, !0), cn(() => n.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Everything", "Full screen as well"]
  }, r = /* @__PURE__ */ Y(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(n.keeping.offers ?? []).map((v) => {
      const [h, g] = a[v.edge] ?? [`Up to ${v.edge} pixels`, "To zoom in further"];
      return { ...v, name: h, hint: g };
    })
  ]), s = /* @__PURE__ */ Y(() => n.keeping.total ? Math.min(1, n.keeping.done / n.keeping.total) : 0), o = /* @__PURE__ */ Y(() => `${In(n.keeping.done)} of ${In(n.keeping.total)}`), l = /* @__PURE__ */ Y(() => ({
    working: n.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[n.keeping.state] ?? "");
  var i = l1(), c = f(i);
  yt(c, 21, () => e(r), (v) => v.edge, (v, h) => {
    var g = r1();
    let k;
    var m = f(g), _ = f(m), S = p(_), M = f(S), O = p(m, 2);
    {
      var C = (H) => {
        var A = a1(), z = f(A);
        F((N) => j(z, N), [() => In(e(h).bytes)]), y(H, A);
      };
      X(O, (H) => {
        e(h).bytes && H(C);
      });
    }
    F(() => {
      k = Ve(g, 1, "item svelte-1rx2grp", null, k, { on: e(h).edge === n.keeping.level }), ue(g, "aria-checked", e(h).edge === n.keeping.level), j(_, e(h).name), j(M, e(h).hint);
    }), V("click", g, () => e(h).edge !== n.keeping.level && n.onkeep(e(h).edge)), y(v, g);
  });
  var u = p(c, 2);
  {
    var d = (v) => {
      var h = o1(), g = f(h);
      {
        var k = (S) => {
          var M = s1(), O = f(M);
          let C;
          F(() => C = Bt(O, "", C, { width: `${e(s) * 100}%` })), y(S, M);
        };
        X(g, (S) => {
          n.keeping.state !== "kept" && n.keeping.state !== "full" && S(k);
        });
      }
      var m = p(g, 2), _ = f(m);
      F(() => j(_, e(l))), y(v, h);
    };
    X(u, (v) => {
      n.keeping.level && e(l) && v(d);
    });
  }
  y(t, i), zt();
}
Nt(["click"]);
var c1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function Kr(t, n) {
  Pt(n, !0);
  let a = ae(n, "slim", 3, !1), r = /* @__PURE__ */ $(null);
  cn(() => e(r).focus({ preventScroll: !0 }));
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
  var o = c1();
  let l;
  var i = f(o);
  ao(i, () => n.children), Ln(o, (c) => b(r, c), () => e(r)), wn(o, (c) => yn?.(c)), F(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ue(o, "aria-label", n.label);
  }), V("keydown", o, function(...c) {
    ii?.apply(this, c);
  }), Sa(1, o, () => s, () => ({ duration: 240 })), Sa(2, o, () => s, () => ({ duration: 120 })), y(t, o), zt();
}
Nt(["keydown"]);
var u1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function d1(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ $(!1);
  const r = /* @__PURE__ */ Y(() => ld(n.size) / 100);
  function s(m) {
    const _ = Ws(n.size, m);
    _ !== null && n.onzoom(_);
  }
  function o(m) {
    const _ = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    _ && (m.preventDefault(), m.stopPropagation(), s(_));
  }
  var l = u1();
  let i, c;
  var u = f(l), d = f(u);
  os(d, { name: "smaller" });
  var v = p(u, 2), h = p(f(v), 4), g = p(v, 2), k = f(g);
  os(k, { name: "larger" }), F(
    (m, _) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Bt(l, "", c, { "--at": e(r) }), u.disabled = m, ue(h, "aria-valuetext", `${n.size ?? ""} pixels tall`), Xa(h, e(r) * 100), g.disabled = _;
    },
    [
      () => Ws(n.size, -1) === null,
      () => Ws(n.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (m) => n.onzoom(id(m.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => b(a, !0)), V("pointerup", h, () => b(a, !1)), Tt("pointercancel", h, () => b(a, !1)), V("change", h, () => b(a, !1)), V("click", g, () => s(1)), y(t, l), zt();
}
Nt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const Gr = (t, n = jt, a = jt, r = jt, s) => {
  let o = /* @__PURE__ */ $s(() => Wl(s?.(), !1));
  var l = v1(), i = f(l);
  os(i, {
    get name() {
      return n();
    }
  }), F(() => {
    ue(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(t, l);
}, ac = (t, n = jt, a = jt, r = jt, s = jt) => {
  var o = m1();
  yt(o, 21, a, (l) => l.value, (l, i) => {
    var c = p1();
    let u;
    var d = f(c);
    F(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ue(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => ue(o, "aria-label", n())), y(t, o);
};
var f1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), h1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), v1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), g1 = /* @__PURE__ */ E("<!> <!> <!>", 1), p1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), m1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), b1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), _1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), w1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), y1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), x1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), k1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), S1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), M1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), E1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), T1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), A1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), R1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), P1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), z1 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), O1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), C1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), L1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), N1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), I1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), D1 = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), F1 = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), j1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), B1 = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function H1(t, n) {
  Pt(n, !0);
  const a = (oe, _e = jt, Ye = jt, Ge = jt, at) => {
    let ht = /* @__PURE__ */ $s(() => Wl(at?.(), 0));
    var kt = h1();
    let St;
    var _t = f(kt);
    os(_t, {
      get name() {
        return Ye();
      }
    });
    var dt = p(_t, 2);
    {
      var wt = (vt) => {
        var pt = f1(), qt = f(pt);
        F(() => j(qt, e(ht))), y(vt, pt);
      };
      X(dt, (vt) => {
        e(ht) && vt(wt);
      });
    }
    F(() => {
      St = Ve(kt, 1, "tool svelte-cmxzsd", null, St, { on: e(Z) === _e() }), ue(kt, "aria-label", Ge()), ue(kt, "aria-expanded", e(Z) === _e());
    }), V("click", kt, (vt) => Ue(_e(), vt)), y(oe, kt);
  }, r = (oe) => {
    var _e = g1(), Ye = $e(_e);
    a(Ye, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = p(Ye, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var at = p(Ge, 2);
    Gr(at, () => e(ye) === "dark" ? "sun" : "moon", () => e(ye) === "dark" ? "White background" : "Black background", () => () => b(ye, fi(e(ye) === "dark" ? "light" : "dark"), !0)), y(oe, _e);
  };
  let s = ae(n, "facets", 3, null), o = ae(n, "filters", 19, () => ({})), l = ae(n, "sort", 3, "newest"), i = ae(n, "dates", 3, null), c = ae(n, "stacking", 19, () => ({ on: !1, level: null })), u = ae(n, "total", 3, null), d = ae(n, "tiles", 3, null), v = ae(n, "stacked", 3, null), h = ae(n, "loading", 3, !1), g = ae(n, "day", 3, null), k = ae(n, "selecting", 3, !1), m = ae(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ae(n, "onfilter", 3, () => {
  }), S = ae(n, "onsort", 3, () => {
  }), M = ae(n, "mixes", 3, null), O = ae(n, "mix", 19, () => ({})), C = ae(n, "onmix", 3, () => {
  }), H = ae(n, "ondates", 3, () => {
  }), A = ae(n, "onstack", 3, () => {
  }), z = ae(n, "onzoom", 3, () => {
  }), N = ae(n, "onclear", 3, () => {
  }), I = ae(n, "onday", 3, () => {
  }), x = ae(n, "onleaveday", 3, () => {
  }), R = ae(n, "onselecting", 3, () => {
  }), D = ae(n, "oncopy", 3, () => {
  }), W = ae(n, "onstackthese", 3, null), G = ae(n, "ontakeout", 3, null), ge = ae(n, "seeingOut", 3, !1), te = ae(n, "fixing", 3, !1), re = ae(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ie = ae(
    n,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), me = ae(n, "onkeep", 3, () => {
  }), U = ae(n, "onlookkeep", 3, () => {
  }), Z = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), ne = /* @__PURE__ */ $(0), ee = null, we = /* @__PURE__ */ $(null), ye = /* @__PURE__ */ $(It(di())), de = /* @__PURE__ */ $(
    !1
    // the corner's icon has opened into its words
  );
  const Se = /* @__PURE__ */ Y(() => d() ?? u()), Me = /* @__PURE__ */ Y(() => c().on ? v() ?? 0 : 0), De = /* @__PURE__ */ Y(() => Ju(s(), o())), fe = /* @__PURE__ */ Y(() => Zu(e(De), o())), Re = /* @__PURE__ */ Y(() => k() && !g()), se = (oe, _e) => `${mt(oe)} ${oe === 1 ? _e : _e + "s"}`, xe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Xe = /* @__PURE__ */ Y(() => s()?.sorts ?? []), st = /* @__PURE__ */ Y(() => e(Xe).flatMap((oe, _e) => _e % 2 ? [] : [
    {
      name: xe[oe.value] ?? oe.label,
      ways: e(Xe).slice(_e, _e + 2)
    }
  ])), Ae = /* @__PURE__ */ Y(() => e(st).find(({ ways: oe }) => oe.some((_e) => _e.value === l()))), Te = /* @__PURE__ */ Y(() => e(Xe).find((oe) => oe.value === l())?.label ?? "");
  function Je(oe) {
    _()(oe.dimension, o()[oe.dimension].filter((_e) => _e !== oe.value));
  }
  function Ue(oe, _e) {
    ee = _e.currentTarget;
    const { left: Ye, width: Ge } = ee.getBoundingClientRect();
    b(ne, Ye + Ge / 2), b(Z, e(Z) === oe ? "" : oe, !0);
  }
  At(() => e(Z) ? Js(() => b(Z, "")) : void 0), At(() => e(Re) && !e(Z) ? Js(() => R()(!1)) : void 0);
  function tt(oe) {
    oe.key !== "Escape" || !e(Z) || (b(Z, ""), ee?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(de) && re()(), b(de, !e(de));
  }
  At(() => {
    if (!e(de)) return;
    const oe = setTimeout(() => b(de, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function xt(oe) {
    oe.target.closest(".out") || b(de, !1), !(!e(Z) || oe.target.closest(".popover, .pill, .corner")) && (oe.preventDefault(), oe.stopPropagation(), b(Z, ""));
  }
  At(() => {
    g()?.day, e(Re), b(Z, "");
  }), At(() => document.documentElement.style.setProperty("--rail", e(Z) ? "hidden" : "visible"));
  const Le = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const oe = document.documentElement.style, _e = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${e(we).offsetHeight}px - var(--header-top))`));
    _e.observe(e(we));
    for (const [Ye, Ge] of Object.entries(Le)) oe.setProperty(Ye, Ge);
    return () => {
      _e.disconnect();
      for (const Ye in Le) oe.removeProperty(Ye);
    };
  });
  var Ke = B1();
  Tt("keydown", an, tt), Tt("click", an, xt, !0);
  var he = $e(Ke), ve = f(he);
  let Pe;
  var Ee = f(ve), lt = p(ve, 2), ct = f(lt), Mt = p(lt, 2);
  {
    var Q = (oe) => {
      var _e = b1();
      let Ye;
      var Ge = f(_e);
      os(Ge, { name: "keep" }), F(() => {
        Ye = Ve(_e, 1, "corner svelte-cmxzsd", null, Ye, { away: e(de) }), ue(_e, "aria-expanded", e(Z) === "keep");
      }), V("click", _e, (at) => Ue("keep", at)), y(oe, _e);
    };
    X(Mt, (oe) => {
      ie() && !g() && oe(Q);
    });
  }
  var le = p(Mt, 2);
  {
    var Ce = (oe) => {
      var _e = _1();
      let Ye;
      var Ge = f(_e);
      os(Ge, { name: "out" }), F(() => {
        Ye = Ve(_e, 1, "out svelte-cmxzsd", null, Ye, { open: e(de) }), ue(_e, "aria-expanded", e(de));
      }), V("click", _e, ot), y(oe, _e);
    };
    X(le, (oe) => {
      re() && !g() && oe(Ce);
    });
  }
  var Ne = p(le, 2);
  {
    var nt = (oe) => {
      var _e = y1();
      yt(_e, 21, () => e(fe), (Ye) => Ye.dimension + " " + Ye.value, (Ye, Ge) => {
        var at = w1(), ht = f(at), kt = f(ht);
        F(() => {
          ue(at, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), j(kt, e(Ge).label);
        }), V("click", at, () => Je(e(Ge))), y(Ye, at);
      }), y(oe, _e);
    };
    X(Ne, (oe) => {
      e(fe).length && !g() && oe(nt);
    });
  }
  Ln(he, (oe) => b(we, oe), () => e(we));
  var ut = p(he, 2);
  let Fe;
  var K = f(ut);
  {
    var be = (oe) => {
      var _e = A1(), Ye = $e(_e);
      Gr(Ye, () => "close", () => "Stop selecting", () => () => R()(!1));
      var Ge = p(Ye, 2), at = f(Ge);
      {
        var ht = (dt) => {
          var wt = k1(), vt = $e(wt), pt = f(vt), qt = p(vt, 2);
          {
            var Ht = (Gt) => {
              var un = x1(), Dt = f(un);
              F((rn) => j(Dt, rn), [() => se(m().stacks, "stack")]), y(Gt, un);
            };
            X(qt, (Gt) => {
              m().stacks && Gt(Ht);
            });
          }
          F((Gt) => j(pt, Gt), [() => se(m().photos, "photo")]), y(dt, wt);
        }, kt = (dt) => {
          var wt = S1();
          y(dt, wt);
        };
        X(at, (dt) => {
          m().photos ? dt(ht) : dt(kt, -1);
        });
      }
      var St = p(Ge, 2);
      {
        var _t = (dt) => {
          var wt = T1(), vt = $e(wt), pt = p(vt, 2);
          {
            var qt = (un) => {
              var Dt = M1();
              F(() => Dt.disabled = te()), V("click", Dt, () => W()()), y(un, Dt);
            };
            X(pt, (un) => {
              W() && un(qt);
            });
          }
          var Ht = p(pt, 2);
          {
            var Gt = (un) => {
              var Dt = E1(), rn = f(Dt);
              F(() => {
                Dt.disabled = te(), j(rn, ge() ? "Put back" : "Take out");
              }), V("click", Dt, () => G()()), y(un, Dt);
            };
            X(Ht, (un) => {
              G() && un(Gt);
            });
          }
          V("click", vt, () => D()()), y(dt, wt);
        };
        X(St, (dt) => {
          m().photos && dt(_t);
        });
      }
      y(oe, _e);
    }, Ie = (oe) => {
      var _e = R1(), Ye = $e(_e);
      Gr(Ye, () => "close", () => "Back to all photos", () => () => x()());
      var Ge = p(Ye, 2);
      Gr(Ge, () => "back", () => "Previous day", () => () => I()(g().previous), () => !g().previous);
      var at = p(Ge, 2);
      Gr(at, () => "next", () => "Next day", () => () => I()(g().next), () => !g().next);
      var ht = p(at, 2);
      r(ht), y(oe, _e);
    }, We = (oe) => {
      var _e = P1(), Ye = $e(_e);
      a(Ye, () => "filters", () => "filter", () => "Filters", () => e(fe).length);
      var Ge = p(Ye, 2);
      a(Ge, () => "sort", () => "sort", () => "Sort");
      var at = p(Ge, 2);
      {
        var ht = (_t) => {
          a(_t, () => "mix", () => "mix", () => "Style");
        };
        X(at, (_t) => {
          M() && _t(ht);
        });
      }
      var kt = p(at, 2);
      r(kt);
      var St = p(kt, 2);
      Gr(St, () => "select", () => "Select", () => () => R()(!0)), y(oe, _e);
    };
    X(K, (oe) => {
      e(Re) ? oe(be) : g() ? oe(Ie, 1) : oe(We, -1);
    });
  }
  wn(ut, (oe) => yn?.(oe));
  var qe = p(ut, 2);
  {
    var He = (oe) => {
      Kr(oe, {
        label: "Filters",
        get from() {
          return e(ne);
        },
        children: (_e, Ye) => {
          var Ge = O1(), at = $e(Ge), ht = p(f(at), 2);
          {
            var kt = (dt) => {
              var wt = z1(), vt = $e(wt), pt = f(vt), qt = p(vt, 2);
              F((Ht) => j(pt, Ht), [
                () => e(Se) === null ? "" : se(e(Se), "photo")
              ]), V("click", qt, () => N()()), y(dt, wt);
            };
            X(ht, (dt) => {
              e(fe).length && dt(kt);
            });
          }
          var St = p(at, 2), _t = f(St);
          Qu(_t, {
            get dimensions() {
              return e(De);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return _();
            }
          }), y(_e, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Ze = (oe) => {
      Kr(oe, {
        label: "Sort",
        get from() {
          return e(ne);
        },
        children: (_e, Ye) => {
          var Ge = I1(), at = p($e(Ge), 2), ht = f(at);
          yt(ht, 21, () => e(st), (wt) => wt.name, (wt, vt) => {
            var pt = C1();
            let qt;
            var Ht = f(pt), Gt = f(Ht);
            F(() => {
              qt = Ve(pt, 1, "item svelte-cmxzsd", null, qt, { on: e(vt) === e(Ae) }), ue(pt, "aria-checked", e(vt) === e(Ae)), j(Gt, e(vt).name);
            }), V("click", pt, () => e(vt) !== e(Ae) && S()(e(vt).ways[0].value)), y(wt, pt);
          });
          var kt = p(ht, 2);
          {
            var St = (wt) => {
              var vt = L1(), pt = f(vt);
              ac(pt, () => "Order", () => e(Ae).ways, l, S), y(wt, vt);
            };
            X(kt, (wt) => {
              e(Ae) && wt(St);
            });
          }
          var _t = p(kt, 2);
          {
            var dt = (wt) => {
              var vt = N1(), pt = p(f(vt), 2);
              ac(pt, () => "Dates", () => si, i, H), Sa(3, vt, () => t1, () => ({ duration: 200 })), y(wt, vt);
            };
            X(_t, (wt) => {
              i() !== null && wt(dt);
            });
          }
          y(_e, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ft = (oe) => {
      Kr(oe, {
        label: "Style",
        get from() {
          return e(ne);
        },
        children: (_e, Ye) => {
          var Ge = D1(), at = f(Ge);
          td(at, {
            get groups() {
              return M();
            },
            get mix() {
              return O();
            },
            get onmix() {
              return C();
            }
          }), y(_e, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ze = (oe) => {
      Kr(oe, {
        label: "Stacks",
        get from() {
          return e(ne);
        },
        children: (_e, Ye) => {
          var Ge = F1(), at = f(Ge);
          {
            let ht = /* @__PURE__ */ Y(() => s()?.stacking), kt = /* @__PURE__ */ Y(() => !h() && u() !== null && u() === d());
            nd(at, {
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
                return e(kt);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(_e, Ge);
        },
        $$slots: { default: !0 }
      });
    }, et = (oe) => {
      Kr(oe, {
        label: "Keep on this phone",
        get from() {
          return e(ne);
        },
        children: (_e, Ye) => {
          var Ge = j1(), at = p($e(Ge), 2);
          i1(at, {
            get keeping() {
              return ie();
            },
            get onkeep() {
              return me();
            },
            get onlook() {
              return U();
            }
          }), y(_e, Ge);
        },
        $$slots: { default: !0 }
      });
    }, bt = (oe) => {
      Kr(oe, {
        label: "Zoom",
        get from() {
          return e(ne);
        },
        slim: !0,
        children: (_e, Ye) => {
          d1(_e, {
            get size() {
              return n.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    X(qe, (oe) => {
      e(Z) === "filters" ? oe(He) : e(Z) === "sort" ? oe(Ze, 1) : e(Z) === "mix" && M() ? oe(ft, 2) : e(Z) === "stacks" ? oe(ze, 3) : e(Z) === "keep" && ie() ? oe(et, 4) : e(Z) === "zoom" && oe(bt, 5);
    });
  }
  F(
    (oe, _e) => {
      ue(ve, "aria-busy", h()), Pe = Ve(ve, 1, "svelte-cmxzsd", null, Pe, { loading: h() }), j(Ee, oe), j(ct, _e), Fe = Ve(ut, 1, "glass pill svelte-cmxzsd", null, Fe, { picking: e(Re) });
    },
    [
      () => g() ? Qa(g().day, "short") : e(Se) === null ? "Photos" : se(e(Se), "photo"),
      () => [
        g() ? e(Se) !== null && se(e(Se), "photo") : e(Te),
        e(Me) > 0 && se(e(Me), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(t, Ke), zt();
}
Nt(["click"]);
function q1(t) {
  const n = [];
  for (let a = 0; a + 4 <= t.length; ) {
    const r = t[a] * 16777216 + t[a + 1] * 65536 + t[a + 2] * 256 + t[a + 3];
    a += 4, n.push(r && a + r <= t.length ? [a, a + r] : null), a += r;
  }
  return n;
}
const Y1 = "X-Keep", U1 = (t) => t <= 384 ? 64 : t <= 768 ? 32 : 12;
function W1(t, n) {
  const a = [];
  for (let r = 0; r < t.length; r += n) a.push(t.slice(r, r + n));
  return a;
}
function K1(t, n) {
  const a = new Set(t), r = n.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: t.filter((o) => !s.has(o)) };
}
function G1(t) {
  let n = 0;
  return Object.keys(t).map(Number).sort((a, r) => a - r).map((a) => ({ edge: a, bytes: n += t[a] })).slice(1);
}
const _i = "index.json", X1 = /^pictures-(\d+)$/, wi = () => navigator.storage.getDirectory();
async function V1() {
  const t = [];
  for await (
    const n of
    /** @type {any} */
    (await wi()).keys()
  ) {
    const a = Number(X1.exec(n)?.[1]);
    a && t.push(a);
  }
  return t;
}
async function J1(t, { create: n = !1 } = {}) {
  const a = await (await wi()).getDirectoryHandle(`pictures-${t}`, { create: n });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(_i)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const Z1 = async (t) => (await wi()).removeEntry(`pictures-${t}`, { recursive: !0 });
async function cd(t, n, a) {
  const r = await (await t.getFileHandle(n, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const Q1 = cd, rc = (t, n) => cd(t, _i, JSON.stringify(n));
async function $1(t) {
  const n = /* @__PURE__ */ new Set();
  for await (const a of t.keys()) a !== _i && n.add(a);
  return n;
}
async function em(t, n) {
  for (const a of n) await t.removeEntry(a);
}
const ud = "photos.keep", fl = "photos.keep.views", tm = 4, nm = 3e4, am = 5 * 6e4, rm = 3e3, sm = 3e7, ho = () => Math.max(0, Number(localStorage.getItem(ud)) || 0), om = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Is extends Error {
}
function lm({ onState: t, onSaid: n, views: a }) {
  const r = { level: ho(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (x) => {
    Object.assign(r, x), t({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), v = () => navigator.serviceWorker.controller, h = () => v()?.postMessage({ kept: !0 });
  function g() {
    return new Promise((x) => {
      const { port1: R, port2: D } = new MessageChannel();
      R.onmessage = ({ data: W }) => x(W), v().postMessage({ ask: "check" }, [D]);
    });
  }
  async function k() {
    if (!v()) return;
    l = Date.now();
    const x = await g();
    if (n(x), !x.signedOut) {
      if (!x.offline) return _(x.mark);
      l = 0, ho() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function m(x) {
    const R = await fetch("/api/pictures", { signal: x });
    if (!R.ok) throw new Error(`/api/pictures ${R.status}`);
    const D = await R.json();
    return u({ offers: G1(D.bytes) }), D;
  }
  function _(x = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: R } = s;
    c = !1;
    const D = () => navigator.locks.request("keep", { signal: R }, () => S(R, x));
    return o = o.then(D).catch((W) => {
      if (R.aborted) return;
      const G = W?.name === "QuotaExceededError";
      u({ state: G ? "full" : W instanceof Is ? "wifi" : "offline" }), !G && !(W instanceof Is) && (i = setTimeout(() => _(x), nm));
    }), o;
  }
  async function S(x, R) {
    if (x.aborted) return;
    const D = ho();
    u({ level: D });
    for (const we of await V1()) we > D && await Z1(we);
    if (h(), !D) return u({ state: "", done: 0, total: 0 });
    const { photos: W, bytes: G } = await m(x), ge = [];
    let te = 0, re = 0;
    for (const we of Object.keys(G).map(Number).sort((ye, de) => ye - de)) {
      if (we > D || !W.length) continue;
      const { folder: ye, packs: de } = await J1(we, { create: !0 }), Se = await $1(ye), { good: Me, missing: De } = K1(W, de.filter(({ name: se }) => Se.has(se)));
      Me.length < de.length && await rc(ye, Me);
      for (const { name: se } of Me) Se.delete(se);
      await em(ye, Se);
      const fe = { folder: ye, packs: Me }, Re = G[we] / W.length;
      re += G[we], te += Re * (W.length - De.length);
      for (const se of W1(De, U1(we))) ge.push({ size: fe, edge: we, list: se, each: Re });
    }
    if (h(), x.aborted) return;
    const ie = re - te, me = new Set(ge.map(({ size: we }) => we));
    let U = performance.now();
    if (u({ done: te, total: re, state: ge.length ? "working" : "kept" }), d()) {
      if (ge.length) throw new Is();
      c = A(R);
      return;
    }
    const { quota: Z = 1 / 0, usage: ne = 0 } = await navigator.storage?.estimate?.() ?? {};
    if (ie > Z - ne) return u({ state: "full" });
    const ee = ie > sm ? await N() : null;
    try {
      await z(x, R);
      const we = new AbortController(), ye = AbortSignal.any([x, we.signal]), de = async () => {
        for (let De; !ye.aborted && (De = ge.shift()); ) {
          if (d()) throw new Is();
          if (ho() !== D) return s.abort();
          await C(De, ye), te += De.each * De.list.length, ye.aborted || u({ done: te }), !(performance.now() - U < rm) && (U = performance.now(), await M(De.size));
        }
      };
      let Se = null;
      const Me = (De) => {
        Se ??= De, we.abort();
      };
      await Promise.all(Array.from({ length: tm }, () => de().catch(Me)));
      for (const De of me) await M(De).catch(() => {
      });
      if (Se) throw Se;
    } finally {
      ee?.release().catch(() => {
      });
    }
    x.aborted || u({ state: "kept", done: re });
  }
  async function M({ folder: x, packs: R }) {
    await rc(x, R), h();
  }
  let O = 0;
  async function C({ edge: x, size: R, list: D }, W) {
    const G = await fetch(`/many/${x}/${D.join(",")}`, { signal: W });
    if (!G.ok) throw new Error(`/many ${G.status}`);
    const ge = new Uint8Array(await G.arrayBuffer()), te = q1(ge);
    if (te.length !== D.length) throw new Error("/many was cut short");
    const re = te.flatMap((me, U) => me ? [{ s: D[U], bytes: ge.subarray(...me) }] : []);
    if (!re.length || W.aborted) return;
    const ie = `${Date.now().toString(36)}-${O++}`;
    await Q1(R.folder, ie, new Blob(re.map(({ bytes: me }) => me))), R.packs.push({ name: ie, ids: re.map(({ s: me }) => me), sizes: re.map(({ bytes: me }) => me.length) });
  }
  const H = (x) => `${x} ${JSON.stringify(a().map((R) => R(null)))}`, A = (x) => !!x && localStorage.getItem(fl) !== H(x);
  async function z(x, R) {
    if (!A(R)) return;
    const D = H(R);
    for (const W of a())
      for (let G = null; ; ) {
        if (d()) throw new Is();
        const ge = await fetch(W(G), { signal: x, priority: "low", headers: { [Y1]: "1" } });
        if (!ge.ok) throw new Error(`the lists ${ge.status}`);
        if (G = (await ge.json()).next, !G) break;
      }
    localStorage.setItem(fl, D);
  }
  async function N() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > am) && k();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(x) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: R }) => R.news ? k() : n(R)), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), x && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, v() || await new Promise((R) => navigator.serviceWorker.addEventListener("controllerchange", R, { once: !0 })), await k();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : m().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(x) {
      return localStorage.setItem(ud, String(x)), localStorage.removeItem(fl), x && navigator.storage?.persist?.(), u({ level: x, state: x ? "working" : "" }), v() && x ? k() : _();
    },
    /** After a sign-out that did not go through. */
    resume: k,
    /** Before signing out, which clears it all, so that nothing is put back meanwhile. */
    halt: () => s.abort()
  };
}
const im = [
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
], sc = "That photo is no longer in the library.", oc = "The file for that photo is not where it should be.", cm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": sc,
  "/api/reveal 404": sc,
  "/api/reveal 403": oc,
  "/api/reveal 409": oc
};
function um(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = im.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: cm[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function dm(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function fm(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = dm } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = hm(t), h = t.clientWidth / a.width / v, g = t.clientHeight / a.height / v, k = n.left + n.width * u, m = n.top + n.height * d, _ = a.left + a.width * u, S = a.top + a.height * d, M = (k - _) * h, O = (m - S) * g, C = n.width / a.width, H = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + O * O)) : o,
    easing: l,
    css: (A, z) => {
      var N = z * M, I = z * O, x = A + z * C, R = A + z * H;
      return `transform: ${c} translate(${N}px, ${I}px) scale(${x}, ${R});`;
    }
  };
}
function hm(t) {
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
function vm(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function gm(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function pm(t) {
  return { action: "remove", photos: [t.s] };
}
function mm(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function bm(t) {
  return t?.endsWith("-alone") ?? !1;
}
const _m = 25;
function lc(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Jo(o) * a;
    s + _n + l > n && (r.push([]), s = -_n), r.at(-1).push(l), s += _n + l;
  }
  return r;
}
function ic(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(Jo)));
  const o = (d) => {
    const v = lc(t, n, d).length;
    return v * d + _n * (v - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < _m && r < s; d++) {
    const v = (r + s) / 2;
    o(v) ? r = v : s = v;
  }
  const l = lc(t, n, r), i = (d) => d.reduce((v, h) => v + h, 0) + _n * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - _n * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((g) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + v * (r + _n)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return h += g + _n, k;
    });
  });
}
function cc(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function wm(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Zr = { scale: 1, x: 0, y: 0 }, ym = 8, xm = 2, km = 2e-3, Sm = 0.01, Mm = 33, Em = (t, n, a) => Math.max(ym, xm * n / (Math.max(t.w, t.h, 1) * a)), Tm = ({ deltaY: t, deltaMode: n, ctrlKey: a }) => Math.exp(-t * (n === 1 ? Mm : 1) * (a && Math.abs(t) < 50 ? Sm : km));
function uc(t, n, a, r) {
  const s = Math.max(0, (n - a) / 2);
  return Math.min(Math.max(t, Math.min(0, -s - r)), Math.max(0, s - r));
}
function dd(t, n, a, r, s) {
  return t.scale <= 1 ? Zr : {
    scale: t.scale,
    x: uc(t.x + n, r.w * t.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: uc(t.y + a, r.h * t.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Am(t, n, a, r, s, o) {
  const l = Math.min(Math.max(t.scale * n, 1), o), i = l / t.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return dd({ ...t, scale: l }, (c - t.x) * (1 - i), (u - t.y) * (1 - i), r, s);
}
const hl = (t) => {
  var n = Rm();
  y(t, n);
};
var Rm = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Pm = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), zm = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Om = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Cm = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), Lm = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Nm = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Im = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Dm = /* @__PURE__ */ E("<div><!> <!></div>"), Fm = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), jm = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Bm = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Hm = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), qm = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), Ym = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), Um = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Wm(t, n) {
  Pt(n, !0);
  const a = (B, Be = jt, Qe = jt, Lt = jt) => {
    var en = zm(), Jt = $e(en), pn = p(Jt, 2);
    let pa;
    var Ea = p(pn, 2);
    {
      var br = (Jn) => {
        var Zt = Pm();
        F((sn) => ue(Zt, "src", sn), [() => _h(Be().s)]), Tt("load", Zt, (sn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            sn.currentTarget
          );
          jn.classList.add("loaded"), b(De, Math.max(jn.naturalWidth, jn.naturalHeight), !0);
        }), y(Jn, Zt);
      };
      X(Ea, (Jn) => {
        Be().id === e(Re) && Jn(br);
      });
    }
    F(
      (Jn, Zt, sn) => {
        ue(Jt, "src", Jn), ue(Jt, "decoding", vn && !Lt() ? "async" : "sync"), ue(pn, "src", Zt), ue(pn, "decoding", e(U) >= 0 ? "sync" : "async"), pa = Ve(pn, 1, "svelte-5g1i2z", null, pa, sn);
      },
      [
        () => $r(Be().s),
        () => zo(Be().s, Math.max(Qe().w, Qe().h) * devicePixelRatio),
        () => ({ loaded: e(ge).has(Be().id) })
      ]
    ), Tt("load", pn, () => b(ge, new Set(e(ge)).add(Be().id), !0)), y(B, en);
  };
  let r = ae(n, "frames", 19, () => []), s = ae(n, "cover", 3, null), o = ae(n, "origin", 3, null), l = ae(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(n, "caption", 3, async () => null), c = ae(n, "onsameday", 3, null), u = ae(n, "name", 3, null), d = ae(n, "onfix", 3, () => {
  }), v = ae(n, "fixing", 3, !1), h = ae(n, "still", 3, !1), g = ae(n, "back", 3, !1), k = ae(n, "forward", 3, !1), m = ae(n, "onstep", 3, () => {
  }), _ = ae(n, "onreveal", 3, null), S = ae(n, "ontakeout", 3, null), M = ae(n, "seeingOut", 3, !1), O = ae(n, "onclose", 3, () => {
  }), C = /* @__PURE__ */ $(It(document.documentElement.clientWidth)), H = /* @__PURE__ */ $(It(document.documentElement.clientHeight));
  const A = 84, z = 44, N = /* @__PURE__ */ Y(() => e(C) < 640), I = /* @__PURE__ */ Y(() => e(N) ? 64 : 28), x = /* @__PURE__ */ Y(() => e(N) ? 12 : 72), R = /* @__PURE__ */ Y(() => r().length > 1), D = /* @__PURE__ */ Y(() => e(R) ? `${r().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ Y(() => r().findIndex((B) => B.id === s()));
  let G = /* @__PURE__ */ $(null), ge = /* @__PURE__ */ $(It(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ Y(() => Math.max(0, e(C) - e(x) * 2)), re = /* @__PURE__ */ Y(() => Math.max(0, e(H) - e(I) - A)), ie = /* @__PURE__ */ Y(() => ic(r(), e(te), e(re)));
  let me = /* @__PURE__ */ $(null);
  const U = /* @__PURE__ */ Y(() => wm(r(), e(me))), Z = /* @__PURE__ */ Y(() => e(ie).map((B, Be) => Be === e(U) ? ic([r()[Be]], e(te), e(re))[0] : B)), ne = /* @__PURE__ */ Y(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), ee = /* @__PURE__ */ Y(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(W))]), we = 200, ye = /* @__PURE__ */ Y(() => e(R) ? e(U) : 0);
  let de = /* @__PURE__ */ $(Zr), Se = /* @__PURE__ */ $(
    1
    // the browser's own zoom, which a touch screen has
  ), Me = /* @__PURE__ */ $(
    ""
    // and where in the page that is, which a finger moves
  ), De = /* @__PURE__ */ $(
    0
    // the longer side of the photograph at its own size, once it is here
  ), fe = /* @__PURE__ */ $(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), Re = /* @__PURE__ */ $(null);
  const se = /* @__PURE__ */ Y(() => ({ w: e(C), h: e(H) })), xe = (B) => ({
    ...e(Z)[B],
    x: e(Z)[B].x + e(x),
    y: e(Z)[B].y + e(I)
  });
  function Xe(B) {
    if (e(ye) < 0 || e(qe) || (B.preventDefault(), e(fe))) return;
    Q();
    const Be = xe(e(ye)), Qe = Em(Be, e(Je) === e(Re) ? e(De) : 0, devicePixelRatio);
    b(de, Am(e(de), Tm(B), { x: B.clientX, y: B.clientY }, Be, e(se), Qe));
  }
  function st(B) {
    e(de).scale <= 1 || B.pointerType === "touch" || b(fe, { x: B.clientX, y: B.clientY, gone: !1 }, !0);
  }
  function Ae(B) {
    if (!e(fe)) return;
    const [Be, Qe] = [B.clientX - e(fe).x, B.clientY - e(fe).y];
    !e(fe).gone && Math.hypot(Be, Qe) < 4 || (b(de, dd(e(de), Be, Qe, xe(e(ye)), e(se))), b(fe, { x: B.clientX, y: B.clientY, gone: !0 }, !0));
  }
  function Te() {
    if (e(fe)?.gone) {
      const B = (Be) => Be.stopPropagation();
      window.addEventListener("click", B, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", B, { capture: !0 }));
    }
    b(fe, null);
  }
  const Je = /* @__PURE__ */ Y(() => r()[e(ye)]?.id);
  At(() => {
    e(Je), b(de, Zr), b(fe, null);
  });
  function Ue() {
    const B = window.visualViewport, Be = B.offsetLeft + B.width / 2, Qe = B.offsetTop + B.height / 2, Lt = (en) => {
      const Jt = xe(en);
      return Math.hypot(Jt.x + Jt.w / 2 - Be, Jt.y + Jt.h / 2 - Qe);
    };
    return r().reduce((en, Jt, pn) => Lt(pn) < Lt(en) ? pn : en, 0);
  }
  At(() => {
    const B = e(de).scale * e(Se);
    if (e(ye) < 0 && e(Me), e(qe) || (e(ye) < 0 || vn) && B <= 1.01) return;
    const Be = setTimeout(
      () => {
        const Qe = e(ye) < 0 ? Ue() : e(ye);
        if (!e(Z)[Qe]) return;
        const Lt = Math.max(e(Z)[Qe].w, e(Z)[Qe].h) * devicePixelRatio * B;
        !bh(Lt) || e(Re) === r()[Qe].id || (b(De, 0), b(Re, r()[Qe].id, !0));
      },
      we
    );
    return () => clearTimeout(Be);
  }), cn(() => {
    const B = window.visualViewport, Be = () => {
      b(Se, B.scale, !0), b(Me, `${B.offsetLeft} ${B.offsetTop}`);
    };
    Be();
    for (const Qe of ["resize", "scroll"]) B.addEventListener(Qe, Be);
    return () => {
      for (const Qe of ["resize", "scroll"]) B.removeEventListener(Qe, Be);
    };
  });
  function tt(B, Be, Qe) {
    const Lt = B.id === s() || Qe === e(U) ? o() : l().get(B.id);
    return Lt ? cc(
      {
        x: Lt.left - e(x),
        y: Lt.top - e(xt) - e(I),
        w: Lt.width,
        h: Lt.height
      },
      Be
    ) : null;
  }
  let ot = window.scrollY, xt = /* @__PURE__ */ $(0);
  At(() => {
    o(), ot = window.scrollY;
  });
  let Le = /* @__PURE__ */ $(null);
  const Ke = /* @__PURE__ */ Y(() => e(ee)?.id);
  At(() => {
    const B = e(Ke);
    let Be = !0;
    const Qe = setTimeout(
      async () => {
        const Lt = await i()(B);
        Be && b(Le, Lt, !0);
      },
      90
    );
    return () => {
      Be = !1, clearTimeout(Qe);
    };
  });
  const he = 220, ve = 110, Pe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ee = /* @__PURE__ */ $(null), lt = null, ct = 0;
  const Mt = (B) => e(G)?.querySelectorAll(".frame")[B];
  function Q() {
    lt?.cancel(), lt = null, b(Ee, null);
  }
  async function le(B, Be) {
    const Qe = e(G).querySelector(".frames").getBoundingClientRect(), Lt = Mt(B).getBoundingClientRect();
    if (Q(), b(me, Be, !0), Pe() || (b(Ee, r()[B].id, !0), await gr(), !e(
      G
      // closed meanwhile
    ))) return;
    const en = {
      x: Lt.left - Qe.left,
      y: Lt.top - Qe.top,
      w: Lt.width,
      h: Lt.height
    }, Jt = Mt(B)?.animate({ transform: [cc(en, e(Z)[B]) ?? "none", "none"] }, {
      duration: he,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return Q();
    lt = Jt, Jt.onfinish = () => lt === Jt && Q();
  }
  let Ce = !1;
  function Ne(B, Be) {
    e(qe) || (Ce = Be, le(B, { id: r()[B].id, at: B }), e(G).focus({ preventScroll: !0 }));
  }
  async function nt() {
    const B = e(U);
    b(de, Zr), await le(B, null), Ce && e(G) && Mt(B)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ut(B) {
    const Be = e(U) + B;
    Be < 0 || Be >= r().length || (Q(), b(me, { id: r()[Be].id, at: Be }, !0));
  }
  At(() => {
    e(U), r().length < 2 && b(me, null), gr().then(() => {
      document.activeElement === document.body && e(G)?.focus({ preventScroll: !0 });
    });
  });
  const Fe = 1600;
  let K = /* @__PURE__ */ $(!1), be = 0;
  function Ie() {
    b(K, !1), clearTimeout(be), be = setTimeout(() => b(K, !0), Fe);
  }
  const We = 220;
  let qe = /* @__PURE__ */ $(!1), He = 0;
  function Ze() {
    e(qe) || (Q(), b(de, Zr), b(xt, window.scrollY - ot), b(qe, !0), He = setTimeout(O(), We));
  }
  function ft(B, Be = !1) {
    if (e(qe)) return;
    if (e(U) < 0) {
      m()(B, Be);
      return;
    }
    const Qe = performance.now();
    Be && Qe - ct < ve || (ct = Qe, ut(B));
  }
  function ze(B) {
    const Be = [...e(G).querySelectorAll("button:not(:disabled)")].filter((en) => en.checkVisibility({ visibilityProperty: !0 })), Qe = Be.indexOf(document.activeElement), Lt = Qe >= 0 || document.activeElement === e(G);
    (B.shiftKey ? Qe > 0 : Lt && Qe < Be.length - 1) || (B.preventDefault(), Be.at(B.shiftKey ? -1 : 0)?.focus());
  }
  function et(B) {
    if (!(B.altKey || B.ctrlKey || B.metaKey)) {
      if (B.key === "Tab") {
        ze(B);
        return;
      }
      if (B.key === "Escape") {
        e(de).scale > 1 ? b(de, Zr) : e(U) >= 0 && !e(qe) ? nt() : Ze();
        return;
      }
      if ((B.key === "Enter" || B.key === " ") && B.target === e(G)) {
        if (B.preventDefault(), B.repeat || !e(R)) return;
        e(U) >= 0 ? nt() : Ne(Math.max(0, e(W)), !1);
        return;
      }
      B.key !== "ArrowLeft" && B.key !== "ArrowRight" || (B.preventDefault(), ft(B.key === "ArrowLeft" ? -1 : 1, B.repeat));
    }
  }
  function bt(B) {
    B.button !== 0 || !e(G).contains(B.target) || (B.target.closest(".frame.near") && st(B), B.target.closest(".frame, .lane, .actions") || Ze());
  }
  cn(() => Js(Ze)), At(() => e(U) >= 0 ? Js(() => !e(qe) && nt()) : void 0), cn(() => (e(G)?.focus(), Ie(), () => {
    lt?.cancel(), clearTimeout(be), clearTimeout(He);
  }));
  var oe = Um();
  Tt("keydown", an, et), Tt("pointerdown", an, bt), Tt("pointermove", an, (B) => (Ie(), Ae(B))), Tt("pointerup", an, Te), Tt("pointercancel", an, Te);
  let _e;
  Bt(oe, "", {}, { "--leave": "220ms" });
  var Ye = f(oe);
  let Ge, at;
  yt(Ye, 31, r, (B) => B.id, (B, Be, Qe) => {
    var Lt = Dm();
    let en, Jt;
    var pn = f(Lt);
    {
      var pa = (Zt) => {
        var sn = Om(), jn = f(sn);
        a(jn, () => e(Be), () => e(Z)[e(Qe)], () => e(Qe) === e(W)), F(() => ue(sn, "aria-label", e(Qe) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(Qe) + 1} of ${r().length}${e(Qe) === e(W) ? ", the cover" : ""}`)), V("click", sn, (sr) => e(Qe) === e(U) ? nt() : Ne(e(Qe), sr.detail === 0)), y(Zt, sn);
      }, Ea = (Zt) => {
        var sn = Cm(), jn = f(sn);
        a(jn, () => e(Be), () => e(Z)[e(Qe)], () => !0), y(Zt, sn);
      };
      X(pn, (Zt) => {
        e(R) ? Zt(pa) : Zt(Ea, -1);
      });
    }
    var br = p(pn, 2);
    {
      var Jn = (Zt) => {
        var sn = Im();
        let jn;
        var sr = f(sn);
        {
          var _r = (Bn) => {
            var Nn = Lm(), wr = f(Nn);
            hl(wr), y(Bn, Nn);
          }, _s = (Bn) => {
            var Nn = Nm(), wr = f(Nn);
            hl(wr), V("click", Nn, () => d()("cover", e(Be))), y(Bn, Nn);
          };
          X(sr, (Bn) => {
            e(Qe) === e(W) ? Bn(_r) : Bn(_s, -1);
          });
        }
        var Ta = p(sr, 2);
        F(() => jn = Ve(sn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(Z)[e(Qe)].w < 264,
          tiny: e(Z)[e(Qe)].w < 130
        })), V("click", Ta, () => d()("remove", e(Be))), y(Zt, sn);
      };
      X(br, (Zt) => {
        e(R) && u() && Zt(Jn);
      });
    }
    F(
      (Zt, sn) => {
        en = Ve(Lt, 1, "frame svelte-5g1i2z", null, en, Zt), Jt = Bt(Lt, "", Jt, sn);
      },
      [
        () => ({
          cover: e(Qe) === e(W),
          large: e(Qe) === e(U),
          top: e(Be).id === e(Ee),
          near: e(Qe) === e(ye) && e(de).scale > 1,
          held: e(Qe) === e(ye) && e(fe) !== null,
          flies: e(Qe) === e(W) || l().has(e(Be).id) || e(qe) && e(Qe) === e(U)
        }),
        () => ({
          left: `${e(Z)[e(Qe)].x ?? ""}px`,
          top: `${e(Z)[e(Qe)].y ?? ""}px`,
          width: `${e(Z)[e(Qe)].w ?? ""}px`,
          height: `${e(Z)[e(Qe)].h ?? ""}px`,
          "--flight": tt(e(Be), e(Z)[e(Qe)], e(Qe)),
          scale: e(Qe) === e(ye) && e(de).scale > 1 ? e(de).scale : null,
          translate: e(Qe) === e(ye) && e(de).scale > 1 ? `${e(de).x}px ${e(de).y}px` : null
        })
      ]
    ), rh(Lt, () => fm, () => ({ duration: e(U) >= 0 || Pe() ? 0 : 220 })), y(B, Lt);
  });
  var ht = p(Ye, 2);
  let kt;
  var St = f(ht);
  {
    var _t = (B) => {
      var Be = Fm(), Qe = f(Be);
      F(() => j(Qe, e(ne))), y(B, Be);
    };
    X(St, (B) => {
      e(R) && B(_t);
    });
  }
  var dt = p(St, 2), wt = f(dt), vt = p(dt, 2);
  {
    var pt = (B) => {
      var Be = jm(), Qe = $e(Be);
      let Lt;
      var en = f(Qe);
      hl(en);
      var Jt = p(en, 1, !0), pn = p(Qe, 2), pa = f(pn);
      F(() => {
        Lt = Ve(Qe, 1, "crown svelte-5g1i2z", null, Lt, { on: e(U) === e(W) }), ue(Qe, "aria-disabled", e(U) === e(W)), j(Jt, e(U) === e(W) ? "Cover" : "Make cover"), j(pa, e(N) ? "Take out" : "Take out of stack");
      }), V("click", Qe, () => e(U) !== e(W) && d()("cover", e(ee))), V("click", pn, () => d()("remove", e(ee))), y(B, Be);
    }, qt = (B) => {
      var Be = Bm(), Qe = p(f(Be)), Lt = f(Qe);
      F(
        (en) => {
          Be.disabled = !e(Le)?.day, j(Lt, en);
        },
        [() => e(Le)?.day ? mt(e(Le).count) : ""]
      ), V("click", Be, () => c()(s())), y(B, Be);
    };
    X(vt, (B) => {
      e(U) >= 0 && u() ? B(pt) : c() && B(qt, 1);
    });
  }
  var Ht = p(vt, 2);
  {
    var Gt = (B) => {
      var Be = Hm();
      F(() => ue(Be, "title", e(R) && e(U) < 0 ? "Show the cover in its folder" : null)), V("click", Be, () => _()(e(ee))), y(B, Be);
    };
    X(Ht, (B) => {
      _() && !(e(N) && e(U) >= 0) && B(Gt);
    });
  }
  var un = p(Ht, 2);
  {
    var Dt = (B) => {
      var Be = qm(), Qe = f(Be);
      F(() => j(Qe, M() ? "Put back" : "Take out")), V("click", Be, () => S()(e(ee))), y(B, Be);
    };
    X(un, (B) => {
      S() && (!e(R) || e(U) >= 0) && B(Dt);
    });
  }
  var rn = p(un, 2);
  {
    var Dn = (B) => {
      var Be = Ym(), Qe = f(Be);
      F(() => j(Qe, e(R) ? "Reset stack" : "Put back in stack")), V("click", Be, () => d()("reset")), y(B, Be);
    }, xn = /* @__PURE__ */ Y(() => e(U) < 0 && u() && (e(R) || bm(u())));
    X(rn, (B) => {
      e(xn) && B(Dn);
    });
  }
  wn(ht, (B) => yn?.(B));
  var $t = p(ht, 2);
  let Fn, Ma;
  var aa = f($t);
  wn(aa, (B) => yn?.(B));
  var va = p($t, 2);
  let ga, mr;
  var zn = f(va);
  wn(zn, (B) => yn?.(B));
  var rr = p(va, 2);
  let Ha;
  var ra = f(rr);
  wn(ra, (B) => yn?.(B)), Ln(oe, (B) => b(G, B), () => e(G)), F(
    (B) => {
      _e = Ve(oe, 1, "glass pane svelte-5g1i2z", null, _e, {
        resting: e(K),
        leaving: e(qe),
        still: h(),
        fixing: v()
      }), ue(oe, "aria-label", e(D)), Ge = Ve(Ye, 1, "frames svelte-5g1i2z", null, Ge, { one: e(U) >= 0, moving: e(Ee) !== null }), at = Bt(Ye, "", at, { inset: `${e(I) ?? ""}px ${e(x) ?? ""}px 84px` }), kt = Ve(ht, 1, "glass actions svelte-5g1i2z", null, kt, { narrow: e(N) }), j(wt, B), Fn = Ve($t, 1, "lane svelte-5g1i2z", null, Fn, { narrow: e(N) }), Ma = Bt($t, "", Ma, {
        width: "44px",
        left: `${(e(N) ? e(x) : (e(x) - z) / 2) ?? ""}px`
      }), ue(aa, "title", `${e(U) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(aa, "aria-label", e(U) >= 0 ? "Previous in this stack" : "Previous"), aa.disabled = e(U) >= 0 ? e(U) === 0 : !g(), ga = Ve(va, 1, "lane svelte-5g1i2z", null, ga, { narrow: e(N) }), mr = Bt(va, "", mr, {
        width: "44px",
        right: `${(e(N) ? e(x) : (e(x) - z) / 2) ?? ""}px`
      }), ue(zn, "title", `${e(U) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(zn, "aria-label", e(U) >= 0 ? "Next in this stack" : "Next"), zn.disabled = e(U) >= 0 ? e(U) === r().length - 1 : !k(), Ha = Bt(rr, "", Ha, {
        width: "44px",
        right: `${(e(N) ? e(x) : (e(x) - z) / 2) ?? ""}px`
      }), ue(ra, "title", e(U) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(Le)?.day ? Qa(e(Le).day, e(N) ? "short" : "long") : ""
    ]
  ), Tt("wheel", oe, Xe), V("click", aa, () => ft(-1)), V("click", zn, () => ft(1)), V("click", ra, Ze), pr(oe, "clientWidth", (B) => b(C, B)), pr(oe, "clientHeight", (B) => b(H, B)), y(t, oe), zt();
}
Nt(["click"]);
var Km = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), Gm = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), Xm = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Vm = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Jm(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    b(r, !0), b(s, null);
    try {
      b(a, await Wt.probe(), !0);
    } catch (h) {
      b(s, String(h), !0);
    } finally {
      b(r, !1);
    }
  }
  var l = Vm(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = Km(), k = f(g);
      F(() => j(k, e(s))), y(h, g);
    }, v = (h) => {
      var g = Gn(), k = $e(g);
      {
        var m = (S) => {
          var M = Gm(), O = f(M);
          F(
            (C) => j(O, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${C ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(S, M);
        }, _ = (S) => {
          var M = Xm(), O = f(M), C = f(O), H = p(O, 2), A = f(H);
          F(
            (z) => {
              j(C, z), j(A, e(a).command);
            },
            [() => mt(e(a).worklist)]
          ), y(S, M);
        };
        X(k, (S) => {
          e(a).worklist === 0 ? S(m) : S(_, -1);
        });
      }
      y(h, g);
    };
    X(u, (h) => {
      e(s) ? h(d) : e(a) && h(v, 1);
    });
  }
  F(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), y(t, l), zt();
}
Nt(["click"]);
var Zm = /* @__PURE__ */ E("<button> </button>"), Qm = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), $m = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), e0 = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), t0 = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), n0 = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), a0 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), r0 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), s0 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), o0 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function l0(t, n) {
  Pt(n, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((ee) => ee.state === "failed"));
  At(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function v() {
    try {
      const ee = await Wt.rebuildStatus();
      b(r, ee, !0), b(o, null), ee.state === "done" && ee.started_at !== e(i) && (b(i, ee.started_at, !0), n.oncomplete?.());
    } catch (ee) {
      b(o, String(ee), !0);
    }
  }
  cn(() => {
    v();
  }), At(() => {
    if (!e(c)) return;
    const ee = setInterval(v, 700);
    return () => clearInterval(ee);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(r, await Wt.rebuild(), !0);
    } catch (ee) {
      b(o, String(ee), !0);
    }
  }
  var g = o0(), k = $e(g), m = f(k), _ = f(m), S = p(m, 2);
  {
    var M = (ee) => {
      var we = Zm();
      let ye;
      var de = f(we);
      F(() => {
        ye = Ve(we, 1, "link svelte-1xjbga", null, ye, { bad: e(r).state === "failed" }), j(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", we, () => b(s, !0)), y(ee, we);
    };
    X(S, (ee) => {
      e(r) && e(r).state !== "idle" && ee(M);
    });
  }
  var O = p(k, 2), C = f(O), H = f(C), A = f(H), z = p(H, 2);
  {
    var N = (ee) => {
      var we = Qm(), ye = f(we);
      F(() => j(ye, e(o))), y(ee, we);
    };
    X(z, (ee) => {
      e(o) && ee(N);
    });
  }
  var I = p(z, 2), x = f(I);
  {
    var R = (ee) => {
      var we = ln();
      F(() => j(we, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(ee, we);
    }, D = (ee) => {
      var we = ln("The grid now matches your rules.");
      y(ee, we);
    }, W = (ee) => {
      var we = ln("This can take a few minutes. You can close this and it carries on.");
      y(ee, we);
    };
    X(x, (ee) => {
      e(r)?.state === "failed" ? ee(R) : e(r)?.state === "done" ? ee(D, 1) : e(c) && ee(W, 2);
    });
  }
  var G = p(I, 2);
  {
    var ge = (ee) => {
      var we = $m(), ye = f(we);
      F(() => j(ye, e(r).error)), y(ee, we);
    };
    X(G, (ee) => {
      e(r)?.state === "failed" && ee(ge);
    });
  }
  var te = p(G, 2);
  yt(te, 21, () => e(r)?.steps ?? [], _a, (ee, we) => {
    var ye = r0(), de = f(ye), Se = f(de), Me = f(Se);
    {
      var De = (tt) => {
        var ot = e0();
        y(tt, ot);
      }, fe = (tt) => {
        var ot = t0();
        y(tt, ot);
      }, Re = (tt) => {
        var ot = n0();
        F(() => ue(ot, "r", e(we).state === "running" ? 4 : 2)), y(tt, ot);
      };
      X(Me, (tt) => {
        e(we).state === "done" ? tt(De) : e(we).state === "failed" ? tt(fe, 1) : tt(Re, -1);
      });
    }
    var se = p(de, 2), xe = f(se), Xe = p(xe), st = f(Xe), Ae = p(se, 2), Te = f(Ae), Je = p(Ae, 2);
    {
      var Ue = (tt) => {
        var ot = a0(), xt = p(f(ot), 2), Le = f(xt);
        F(
          (Ke) => {
            ot.open = e(we).state === "failed", j(Le, Ke);
          },
          [() => e(we).log.join(`
`)]
        ), y(tt, ot);
      };
      X(Je, (tt) => {
        e(we).log.length && tt(Ue);
      });
    }
    F(() => {
      Ve(ye, 1, Ko(e(we).state), "svelte-1xjbga"), j(xe, a[e(we).name] ?? e(we).name), j(st, `, ${e(we).state ?? ""}`), j(Te, e(we).seconds === null ? "" : e(we).seconds + " s");
    }), y(ee, ye);
  });
  var re = p(te, 2);
  {
    var ie = (ee) => {
      var we = s0(), ye = p(f(we), 6), de = f(ye);
      F(() => j(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(ee, we);
    };
    X(re, (ee) => {
      e(u) && ee(ie);
    });
  }
  var me = p(re, 2), U = f(me), Z = f(U), ne = p(U, 2);
  Gl(ne), Ln(O, (ee) => b(l, ee), () => e(l)), F(() => {
    m.disabled = e(c), j(_, e(c) ? "Applying…" : "Apply to grid"), j(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(Z, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", m, h), Tt("close", O, () => b(s, !1)), V("click", O, (ee) => ee.target === e(l) && b(s, !1)), V("click", ne, () => b(s, !1)), y(t, g), zt();
}
Nt(["click"]);
var i0 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), dc = /* @__PURE__ */ E("<option> </option>"), c0 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), u0 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function d0(t, n) {
  Pt(n, !0);
  let a = ae(n, "candidate", 3, null), r = ae(n, "saving", 3, !1), s = ae(n, "counts", 3, null), o = ae(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ Y(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ Y(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const C = s().candidate_excluded_paths - s().excluded_paths, H = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!C) return "Changes nothing with your current rules.";
    const A = `${mt(Math.abs(C))} ${Math.abs(C) === 1 ? "file" : "files"} (${H})`;
    return C > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function m(C, H) {
    const A = { ...a(), [C]: H };
    if (C === "column") {
      const z = i[H] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(H) ? 0 : "";
    }
    C === "op" && H === "is null" && (A.value = null), C === "value" && d.has(A.column) && (A.value = Number(H) || 0), n.onedit(A);
  }
  var _ = Gn(), S = $e(_);
  {
    var M = (C) => {
      var H = i0(), A = f(H), z = f(A), N = p(A, 2);
      F((I) => j(z, `Showing ${I ?? ""}.`), [() => No(a()).toLowerCase()]), V("click", N, function(...I) {
        n.onclear?.apply(this, I);
      }), y(C, H);
    }, O = (C) => {
      var H = u0(), A = f(H), z = f(A), N = f(z);
      N.value = N.__value = "exclude";
      var I = p(N);
      I.value = I.__value = "include";
      var x;
      uo(z);
      var R = p(z, 2);
      yt(R, 21, () => l, _a, (fe, Re) => {
        var se = dc(), xe = f(se), Xe = {};
        F(() => {
          j(xe, c[e(Re)]), Xe !== (Xe = e(Re)) && (se.value = (se.__value = e(Re)) ?? "");
        }), y(fe, se);
      });
      var D;
      uo(R);
      var W = p(R, 2);
      yt(W, 21, () => e(v), _a, (fe, Re) => {
        var se = dc(), xe = f(se), Xe = {};
        F(() => {
          j(xe, u[e(Re)]), Xe !== (Xe = e(Re)) && (se.value = (se.__value = e(Re)) ?? "");
        }), y(fe, se);
      });
      var G;
      uo(W);
      var ge = p(W, 2);
      {
        var te = (fe) => {
          var Re = c0();
          F(() => Xa(Re, a().value ?? "")), V("input", Re, (se) => m("value", se.currentTarget.value)), y(fe, Re);
        };
        X(ge, (fe) => {
          e(h) && fe(te);
        });
      }
      var re = p(ge, 2), ie = f(re);
      ie.value = ie.__value = "end";
      var me = p(ie);
      me.value = me.__value = "0";
      var U;
      uo(re);
      var Z = p(A, 2), ne = f(Z), ee = f(ne), we = f(ee), ye = p(ee, 2), de = f(ye), Se = p(ne, 2), Me = f(Se), De = p(Se, 2);
      F(
        (fe, Re, se) => {
          x !== (x = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", Bs(z, a().decision ?? "exclude")), D !== (D = a().column) && (R.value = (R.__value = a().column) ?? "", Bs(R, a().column)), G !== (G = a().op) && (W.value = (W.__value = a().op) ?? "", Bs(W, a().op)), U !== (U = fe) && (re.value = (re.__value = fe) ?? "", Bs(re, fe)), j(we, e(k)), ue(ye, "title", Re), j(de, se), Se.disabled = r(), j(Me, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Tg(a()),
          () => No(a())
        ]
      ), V("change", z, (fe) => m("decision", fe.currentTarget.value)), V("change", R, (fe) => m("column", fe.currentTarget.value)), V("change", W, (fe) => m("op", fe.currentTarget.value)), V("change", re, (fe) => m("at", fe.currentTarget.value)), V("click", Se, function(...fe) {
        n.onconfirm?.apply(this, fe);
      }), V("click", De, function(...fe) {
        n.onclear?.apply(this, fe);
      }), y(C, H);
    };
    X(S, (C) => {
      a() && n.screen.rule === !1 ? C(M) : a() && C(O, 1);
    });
  }
  y(t, _), zt();
}
Nt(["click", "change", "input"]);
var f0 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), h0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), v0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), g0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function p0(t, n) {
  Pt(n, !0);
  let a = ae(n, "rules", 19, () => []), r = ae(n, "unmatched", 3, null), s = ae(n, "busy", 3, !1);
  var o = g0(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var _ = f0(), S = f(_);
      F(() => j(S, a().length)), y(m, _);
    };
    X(i, (m) => {
      a().length && m(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  yt(h, 19, a, (m) => m.id, (m, _, S) => {
    var M = h0(), O = f(M), C = f(O), H = p(O, 2), A = f(H), z = p(H, 2);
    let N;
    var I = f(z), x = p(z, 2), R = f(x), D = p(x, 2), W = f(D), G = p(W, 2), ge = p(G, 2);
    F(
      (te, re, ie) => {
        j(C, e(S) + 1), ue(H, "title", e(_).predicate), j(A, te), N = Ve(z, 1, "dec svelte-aof9c2", null, N, { exclude: e(_).decision === "exclude" }), j(I, e(_).decision === "exclude" ? "Exclude" : "Keep"), j(R, `${re ?? ""} files · ${ie ?? ""}`), W.disabled = s() || e(S) === 0, ue(W, "aria-label", `Move rule ${e(S) + 1} up`), G.disabled = s() || e(S) === a().length - 1, ue(G, "aria-label", `Move rule ${e(S) + 1} down`), ge.disabled = s(), ue(ge, "aria-label", `Delete rule ${e(S) + 1}`);
      },
      [
        () => No(e(_).term),
        () => mt(e(_).paths),
        () => In(e(_).bytes)
      ]
    ), V("click", W, () => n.onmove(e(_), e(S) - 1)), V("click", G, () => n.onmove(e(_), e(S) + 1)), V("click", ge, () => n.ondelete(e(_))), y(m, M);
  });
  var g = p(h, 2);
  {
    var k = (m) => {
      var _ = v0(), S = p(f(_), 6), M = f(S);
      F((O, C) => j(M, `${O ?? ""} files · ${C ?? ""}`), [
        () => mt(r().paths),
        () => In(r().bytes)
      ]), y(m, _);
    };
    X(g, (m) => {
      r() && m(k);
    });
  }
  F(() => j(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(t, o), zt();
}
Nt(["click"]);
function Fo(t) {
  return t.k ?? t.s;
}
function Xr(t) {
  const n = t.m ?? [t];
  return {
    key: Fo(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function m0(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || b0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function b0(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function fc(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function vl(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function _0(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function w0(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${fd(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function fd(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function y0(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return w0(t) + `
` + a;
}
function x0() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, g = !1, k = bs) {
      (!(u === r && d === s && h === o && g === l && k === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = h, l = g, i = k), t = c, !(r <= 0) && (a = ko(n, t, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = On(n, c, c);
      return u ? Ja(t, n[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[hd(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = On(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => k0({ rows: n, items: t, width: r, look: s }, c, u, d, v)
  };
}
function hd(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function k0({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = hd(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, _(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, _(t[d].top + l));
  else return null;
  const h = $a(t[d], n, a, r)[s - t[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: g };
  const k = (S) => Math.max(S.x - g, g - S.x - S.w, 0);
  return { at: $a(t[v], n, a, r).reduce(
    (S, M) => k(M) < k(S) ? M : S
  ).index, goal: g };
  function _(S) {
    return On(t, S, S)[0];
  }
}
function S0(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: m, top: _ }, S) => {
    if (!m) return;
    const M = m.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: m, top: _, end: Math.max(_, Math.min(n, t[S + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const v = d ? s.find((m) => m.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((m) => {
    const _ = { year: m.year, y: g, tall: u + (m === v ? 12 * c : 0), slots: Array(12).fill(null) }, S = m === v ? c : Math.max(0, u - c) / 12;
    for (const M of m.held) {
      const O = Number(M.day.slice(5, 7)) - 1, C = l ? 11 - O : O;
      _.slots[C] = { ...M, y: g + c + C * S, tall: S };
    }
    return g += _.tall, _;
  }), pitch: c, named: d, newest: l };
}
function gl({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var M0 = /* @__PURE__ */ E("<b> </b>"), E0 = /* @__PURE__ */ E("<div><span> </span> <!></div>"), T0 = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function A0(t, n) {
  Pt(n, !0);
  let a = ae(n, "months", 19, () => []), r = ae(n, "hidden", 3, !1);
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
  const v = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ Y(() => S0(a(), e(v), e(l), e(d))), g = /* @__PURE__ */ Y(() => e(h).rungs), k = /* @__PURE__ */ Y(() => e(i) === null || !e(g).length ? null : gl(e(h), e(i))), m = /* @__PURE__ */ Y(() => {
    const R = Array.from({ length: 12 }, (D, W) => Eh(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? R.reverse() : R;
  });
  At(() => {
    const R = e(o)?.slice(0, 4);
    if (e(c) || !R) return;
    const D = setTimeout(() => b(d, R, !0), s);
    return () => clearTimeout(D);
  });
  let _ = null;
  At(() => {
    r() || !a().length || (_ = null, mn(M));
  });
  function S({ day: R, top: D }) {
    window.scrollTo(0, D), _ = { day: R, y: window.scrollY }, M();
  }
  function M() {
    _?.y !== window.scrollY && (_ = null);
    const R = _ ? _.day : n.dayAt(window.scrollY);
    R !== void 0 && R?.slice(0, 7) !== e(o)?.slice(0, 7) && b(o, R, !0), e(o) && b(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  At(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), cn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const O = (R) => Math.max(0, Math.min(e(l), R.clientY - R.currentTarget.getBoundingClientRect().top));
  function C(R) {
    R.button !== 0 || !e(g).length || (R.preventDefault(), R.currentTarget.setPointerCapture(R.pointerId), b(c, !0), b(i, O(R), !0), S(gl(e(h), e(i))));
  }
  function H(R) {
    const D = e(i);
    b(i, O(R), !0), e(c) && e(i) !== D && S(gl(e(h), e(i)));
  }
  function A(R) {
    b(c, !1), b(i, null), R.pointerType !== "mouse" && b(u, !1);
  }
  function z() {
    e(c) || (b(u, !1), b(i, null));
  }
  var N = T0();
  let I, x;
  yt(N, 21, () => a().length > 1 ? e(g) : [], (R) => R.year, (R, D) => {
    const W = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(D).year));
    var G = E0();
    let ge, te;
    var re = f(G);
    let ie;
    var me = f(re), U = p(re, 2);
    yt(U, 17, () => e(D).slots, _a, (Z, ne, ee) => {
      var we = M0();
      let ye;
      Bt(we, "", {}, { "--slot": ee + 1 });
      var de = f(we);
      F(
        (Se) => {
          ye = Ve(we, 1, "svelte-13u5rpl", null, ye, Se), j(de, e(ne) ? e(m)[ee] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(W) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(k)?.day
          })
        ]
      ), y(Z, we);
    }), F(
      (Z, ne) => {
        ge = Ve(G, 1, "rung svelte-13u5rpl", null, ge, { open: e(h).named && e(D).year === e(d) }), te = Bt(G, "", te, { "--y": `${e(D).y ?? ""}px` }), ie = Ve(re, 1, "svelte-13u5rpl", null, ie, Z), j(me, ne);
      },
      [
        () => ({
          here: e(W),
          aim: e(k)?.day.startsWith(e(D).year)
        }),
        () => e(D).year.slice(2)
      ]
    ), y(R, G);
  }), F(() => {
    I = Ve(N, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ue(N, "hidden", r()), x = Bt(N, "", x, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Tt("pointerenter", N, () => b(u, !0)), V("pointerdown", N, C), V("pointermove", N, H), V("pointerup", N, A), Tt("pointercancel", N, A), Tt("pointerleave", N, z), pr(N, "clientHeight", (R) => b(l, R)), y(t, N), zt();
}
Nt(["pointerdown", "pointermove", "pointerup"]);
const Ar = 640, R0 = Ar * Ar / 2, Ua = 32, hc = 24, vc = 8, P0 = 3, z0 = 15e3, O0 = 2, C0 = 4, L0 = 80;
function N0(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), m = 0, _ = 0, S = 0, M = 0, O = !1, C = !1;
  function H(D) {
    if (!C) {
      v = D.slice(0, Ua * (O ? s.length : hc)), h = new Set(v);
      for (let W = v.length - 1; W >= 0; W--) {
        const G = o.get(v[W]);
        G !== void 0 && (o.delete(v[W]), o.set(v[W], G));
      }
      A();
    }
  }
  function A() {
    const D = performance.now();
    for (; !C && S < P0 && u.length < vc * 2; ) {
      const W = [];
      for (const G of v)
        if (!(o.has(G) || i.has(G) || D - (c.get(G) ?? -1 / 0) < z0) && W.push(G) === vc)
          break;
      if (!W.length) return;
      for (const G of W) i.add(G);
      z(W);
    }
  }
  async function z(D) {
    S++;
    try {
      const W = await fetch("/g?l=" + D.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const G = new Uint8Array(await W.arrayBuffer());
      let ge = D.length;
      D.forEach((te, re) => {
        if (G[re] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        u.push({ hash: te, data: G.subarray(ge, ge += R0) });
      });
    } catch {
      for (const W of D)
        c.set(W, performance.now()), i.delete(W);
    }
    S--, !C && (u.length && !M && (M = requestAnimationFrame(x)), A());
  }
  function N() {
    for (; !O; ) I();
    if (l.length) return l.pop();
    for (const [D, W] of o)
      if (!(h.has(D) || g.has(D)))
        return o.delete(D), W;
    return null;
  }
  function I() {
    const D = t.createTexture();
    if (t.bindTexture(r, D), t.texStorage3D(r, 1, n, Ar, Ar, Ua), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(D), O = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const W = s.push(D) * Ua - Ua;
    for (let G = Ua - 1; G >= 0; G--) l.push(W + G);
    O = s.length === hc;
  }
  function x() {
    if (M = 0, C) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < C0 && performance.now() < D; ) {
      for (let W = 0; W < O0 && u.length; ) {
        const { hash: G, data: ge } = u.shift();
        if (i.delete(G), !h.has(G)) continue;
        const te = N();
        if (te === null) {
          c.set(G, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(te / Ua)]), t.compressedTexSubImage3D(r, 0, 0, 0, te % Ua, Ar, Ar, 1, n, ge), o.set(G, te), k.add(G), W++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (M = requestAnimationFrame(x)), k.size && !_ && (_ = setTimeout(R, Math.max(0, m + L0 - performance.now()))), A();
  }
  function R() {
    _ = 0, m = performance.now();
    const D = k;
    k = /* @__PURE__ */ new Set(), a(D);
  }
  return {
    SIDE: Ar,
    want: H,
    /** Where a photograph's is, or null. */
    find(D) {
      const W = o.get(D);
      return W === void 0 ? null : { texture: s[Math.floor(W / Ua)], layer: W % Ua };
    },
    /** These stay where they are until something else is pinned. */
    pin(D) {
      g = D;
    },
    stop() {
      C = !0, cancelAnimationFrame(M), clearTimeout(_), u.length = 0, o.clear();
    }
  };
}
const ur = 256, gc = ur * ur / 2, I0 = 0.9, Vr = 256, D0 = 128, F0 = 64, pc = 2, j0 = 2, B0 = 5e3, H0 = 8, q0 = 16, Y0 = 4, U0 = 5, mc = 1, bc = [4, 4, 4, 4, 3, 2], pl = 21, yi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, W0 = 12, K0 = `#version 300 es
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
}`, G0 = `#version 300 es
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
function ql(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function _c(t, n, { x: a, y: r, w: s, h: o }) {
  return pi(t, n, s, o).map(({ rest: l }) => {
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
const Yl = (t) => t > ur * I0;
function X0(t, n, a, r, s) {
  const o = s ? a - n * (1 + mc) : n * mc;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function V0(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, K0], [t.FRAGMENT_SHADER, G0]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function J0(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? V0(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, k = !1, m = !1;
  r.useProgram(o);
  const _ = (Le) => r.getUniformLocation(o, Le), S = _("size"), M = _("from"), O = _("to"), C = _("turn"), H = _("spread"), A = _("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Le of bc.keys())
    r.enableVertexAttribArray(Le), r.vertexAttribDivisor(Le, 1);
  r.enable(r.BLEND);
  const N = N0(r, l, (Le) => {
    for (const Ke of Le) Me.has(Ke) && (fe = !0);
    fe && n.arrived();
  }), I = [];
  let x = 0, R = !1, D = 0, W = 0;
  function G() {
    for (; !m && !k && !R && x < pc && x + I.length < pc + j0; ) {
      const Le = n.next(F0);
      if (!Le.length) break;
      for (const Ke of Le) d.add(Ke);
      te(Le);
    }
    m || x || I.length || (v.size && !k && !W && D < H0 && (W = setTimeout(ge, B0 * 2 ** Math.min(D++, 4))), n.idle());
  }
  function ge() {
    clearTimeout(W), W = 0, R = !1;
    for (const Le of v) d.delete(Le);
    v.clear(), G();
  }
  async function te(Le) {
    x++;
    try {
      const Ke = await fetch("/g?s=" + Le.join("."));
      if (!Ke.ok) throw new Error(String(Ke.status));
      const he = new Uint8Array(await Ke.arrayBuffer()), ve = Le.filter((Pe, Ee) => he[Ee] === 1);
      ve.length && (I.push({ hashes: ve, data: he.subarray(Le.length) }), D = 0), Le.forEach((Pe, Ee) => he[Ee] === 1 || v.add(Pe));
    } catch {
      for (const Ke of Le) v.add(Ke);
      R = !0;
    }
    x--, !m && (I.length && me(), G());
  }
  const re = [];
  let ie = 0;
  function me() {
    !ie && !m && (ie = requestAnimationFrame(U));
  }
  function U() {
    if (ie = 0, m) return;
    for (; re.length && r.getSyncParameter(re[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(re.shift());
    const Le = performance.now() + 2;
    let Ke = !1;
    for (; I.length && !k && re.length < Y0 && performance.now() < Le; ) {
      const he = I[0], ve = g % Vr;
      if (ve === 0 && !Z()) break;
      const Pe = Math.min(q0, he.hashes.length, Vr - ve);
      r.bindTexture(i, h[Math.floor(g / Vr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ve,
        ur,
        ur,
        Pe,
        l,
        he.data.subarray(0, Pe * gc)
      );
      for (const Ee of he.hashes.splice(0, Pe))
        u.set(Ee, g++), Se.has(Ee) && (fe = !0);
      he.data = he.data.subarray(Pe * gc), he.hashes.length || I.shift(), re.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ke = !0;
    }
    k && (I.length = 0), Ke && n.arrived(), I.length && me(), G();
  }
  function Z() {
    if (h.length >= D0)
      return k = !0, !1;
    const Le = r.createTexture();
    return r.bindTexture(i, Le), r.texStorage3D(i, 1, l, ur, ur, Vr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Le), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Le), !0);
  }
  let ne = 0, ee = 0, we = 0, ye = 0, de = !0;
  const Se = /* @__PURE__ */ new Set(), Me = /* @__PURE__ */ new Set();
  let De = /* @__PURE__ */ new Set(), fe = !1, Re = "";
  function se() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Re && !de) return !1;
    Re = Le;
    const { rim: Ke, ink: he, drops: ve, shine: Pe, dim: Ee } = yi[Re];
    return r.uniform1f(_("px"), ye), r.uniform4fv(_("rim"), Ke), r.uniform3fv(_("shadow"), he), r.uniform3fv(_("drops"), ve), r.uniform1f(_("shine"), Pe), r.uniform1f(_("dim"), Ee), !0;
  }
  function xe(Le, Ke, he) {
    Ke === ee && Le === we && he === ye || (ee = Ke, we = Le, ye = he, a.width = Math.round(Le * he), a.height = Math.round(Ke * he), a.style.width = Le + "px", a.style.height = Ke + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(S, a.width, a.height), de = !0);
  }
  function Xe({ rows: Le, items: Ke, width: he, look: ve, top: Pe, upward: Ee, vh: lt, whole: ct, between: Mt }) {
    if (m || he <= 0) return;
    const Q = window.devicePixelRatio || 1, le = Math.min(lt * U0, Math.ceil(ct), Math.floor(c / Q));
    if (a.hidden = le <= 0, a.hidden) return;
    xe(he, le, Q), se() && (de = !0);
    const Ce = X0(Pe, lt, ee, ct, Ee), Ne = Pe - ne < lt * (Ee ? 2 : 0.25) && ne > 0 || ne + ee - Pe - lt < lt * (Ee ? 0.25 : 2) && ne + ee < ct;
    if (!de && (!Ne || Ce === ne)) return;
    de = !1, ne = Ce, a.style.transform = "translateY(" + ne + "px)";
    const nt = [], ut = Mt(ne, ne + ee);
    for (let K = ut ? ut[0] : 0; ut && K <= ut[1]; K++) {
      const { top: be, height: Ie } = Le[K];
      for (const { index: We, x: qe, w: He, dy: Ze } of $a(Le[K], Ke, he, ve)) {
        const ft = { x: qe, y: be + Ze, w: He, h: Ie - Ze };
        nt.push({ index: We, a: ft, b: ft, fade: 0 });
      }
    }
    const Fe = st(nt, Ke, ve, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, Fe.data, r.STREAM_DRAW), Ae(Fe);
  }
  function st(Le, Ke, he, ve, Pe) {
    const Ee = ye;
    Se.clear(), Me.clear(), De = /* @__PURE__ */ new Set(), fe = !1;
    const lt = [[], []];
    let ct = 0;
    const Mt = (Ne, nt, ut, Fe, K, be, Ie) => {
      let We = u.get(Ne.s);
      We === void 0 && (Se.add(Ne.s), We = u.get(nt.s), Ne = nt);
      let qe = We === void 0 ? null : h[Math.floor(We / Vr)], He = We === void 0 ? -1 : We % Vr;
      const Ze = Yl(Math.max(Fe.w, Fe.h, K.w, K.h) * Ee);
      if (be <= 0 && (Ze || We === void 0)) {
        const Ye = N.find(Ne.s);
        Ye && ({ texture: qe, layer: He } = Ye), Ze && (Ye ? De : Me).add(Ne.s);
      }
      const [ft, ze] = ql(Ne, Fe.w, Fe.h), [et, bt] = Fe === K ? [ft, ze] : ql(Ne, K.w, K.h), oe = lt[Ie ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let _e = oe.get(qe);
      _e || oe.set(qe, _e = []), _e.push(
        Fe.x * Ee,
        (Fe.y - ve) * Ee,
        Fe.w * Ee,
        Fe.h * Ee,
        K.x * Ee,
        (K.y - Pe) * Ee,
        K.w * Ee,
        K.h * Ee,
        ft,
        ze,
        et,
        bt,
        He,
        (be < 0 ? 3 : 5) * Ee,
        be,
        Ie,
        ut[0],
        ut[1],
        ut[2],
        Math.min(Fe.shown ?? Fe.h, Fe.h) * Ee,
        Math.min(K.shown ?? K.h, K.h) * Ee
      ), ct++;
    };
    for (const { index: Ne, a: nt, b: ut, fade: Fe } of Le) {
      const K = Ke[Ne], be = u.has(K.s) ? [0, 0, 0] : n.colour(K);
      if (!be) {
        Se.add(K.s);
        continue;
      }
      const Ie = qs(he, K);
      if (Mt(K, K, be, nt, ut, Ie.length ? 0 : -1, Fe), !Ie.length) continue;
      const We = _c(he, Ie.length, nt), qe = nt === ut ? We : _c(he, Ie.length, ut);
      Ie.forEach((He, Ze) => Mt(He, K, be, We[Ze], qe[Ze], Ze + 1, Fe));
    }
    for (const Ne of lt) Ne.reverse();
    const Q = new Float32Array(ct * pl);
    let le = 0;
    for (const Ne of lt.flat())
      for (const nt of Ne?.values() ?? [])
        Q.set(nt, le), le += nt.length;
    const Ce = lt.map(
      (Ne) => Ne.filter(Boolean).map(
        (nt) => [...nt].map(([ut, Fe]) => ({ texture: ut, floats: Fe.length }))
      )
    );
    return { data: Q, passes: Ce };
  }
  function Ae({ passes: Le }) {
    let Ke = 0;
    for (const he of Le)
      for (const ve of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(H, W0 * ye), Te(Ke, ve.reduce((Pe, { floats: Ee }) => Pe + Ee, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(H, 0);
        for (const { texture: Pe, floats: Ee } of ve)
          r.bindTexture(i, Pe), r.uniform1f(A, h.includes(Pe) ? ur : N.SIDE), Te(Ke, Ee), Ke += Ee;
      }
  }
  function Te(Le, Ke) {
    let he = Le * 4;
    bc.forEach((ve, Pe) => {
      r.vertexAttribPointer(Pe, ve, r.FLOAT, !1, pl * 4, he), he += ve * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ke / pl);
  }
  const Je = r.createBuffer();
  let Ue = null;
  function tt(Le, Ke, he, { width: ve, top: Pe, vh: Ee }) {
    if (m) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, xe(ve, Math.max(ee, Ee), lt), (Pe < ne || Pe + Ee > ne + ee) && (ne = Pe < ne ? Pe : Pe + Ee - ee, a.style.transform = "translateY(" + ne + "px)"), se(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Je), (Ue?.near !== Le.near || fe) && (Ue = { near: Le.near, set: st(Le.near, Le.items, Le.look, ...Le.down) }, r.bufferData(r.ARRAY_BUFFER, Ue.set.data, r.STATIC_DRAW), N.pin(De)), r.uniform1f(M, (Ke[0] + Pe - ne) * lt), r.uniform1f(O, (Ke[1] + Pe - ne) * lt), r.uniform1f(C, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + ee - Pe - Ee) * lt), a.width, Math.ceil(Ee * lt) + 1), Ae(Ue.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ue = null, N.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(C, 0), de = !0;
  }
  function xt() {
    m = !0, clearTimeout(W), cancelAnimationFrame(ie), I.length = 0, u.clear(), N.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (xt(), n.lost());
  }), t.prepend(a), {
    paint: Xe,
    glide: tt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Le) => u.has(Le),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: N.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Le) => De.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => d.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, R ? ge() : G();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return fe && (de = !0), fe;
    },
    destroy() {
      xt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const bn = 8, Mr = 18, cr = 5, jo = 24, Z0 = 3, Q0 = 380, wc = 50, $0 = 16, vd = (t, n, a) => t + (n - t) * a;
function ml(t, n, a, r, s = () => 0) {
  return pi(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = vd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const ls = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, yc = /* @__PURE__ */ new Map();
function eb(t, n) {
  const a = `${t} ${n}`;
  let r = yc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = yi[t];
  r = document.createElement("canvas"), r.width = Math.round((jo * 2 + 1) * n), r.height = Math.round((bn * 2 + Mr + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect(bn - u, bn - u, jo * 2 + 1 - (bn - u) * 2, 200, cr + u);
  };
  c(0), i.fillStyle = ls(o);
  for (const [u, d, v] of [l.slice(3), l.slice(0, 3)])
    v && (i.shadowColor = ls(o, v), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = ls(s, s[3]), i.fill(), yc.set(a, r), r;
}
function tb({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
  let h = 0;
  function g(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const x of d) x.draw(z);
      const N = performance.now() + Z0, I = [...u].map((x) => ({ one: x, near: a(x.el) }));
      I.sort((x, R) => Number(R.near) - Number(x.near));
      for (const { one: x, near: R } of I) {
        if (!R && performance.now() > N) break;
        u.delete(x), x.draw(z);
      }
      (u.size || d.size) && g();
    });
  }
  function k(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function m(A) {
    const z = o.get(A);
    o.delete(A);
    for (const N of z ?? []) N.came(A);
  }
  function _() {
    if (i || c || !n) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, N] of A)
        N ? k(z, N) : o.has(z) && S(z), s.has(z) && m(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        S(A), s.has(A) && m(A);
    }, i;
  }
  function S(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = t(A), z.complete && z.naturalWidth) {
      k(A, z);
      return;
    }
    l.set(A, z);
    const N = (I) => {
      l.get(A) === z && (l.delete(A), I && k(A, z), m(A));
    };
    z.decode().then(() => N(!0), () => N(!1));
  }
  function M(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function O(A, z, N = null) {
    let I = A.filter((R) => !M(R));
    const x = I.length && N ? _() : null;
    x || I.forEach(S), I = I.filter((R) => !s.has(R));
    for (const R of I)
      o.has(R) || o.set(R, /* @__PURE__ */ new Set()), o.get(R).add(z);
    return x && x.postMessage({ need: I, list: N() }), I;
  }
  function C(A, z) {
    const N = o.get(A);
    N?.delete(z), !(!N || N.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function H() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), N = /* @__PURE__ */ new Set();
    let I = null, x = !1, R = 0, D = 0, W = [], G = [];
    const ge = { el: A, came: te, draw: re };
    function te(U) {
      N.delete(U), N.size || g(ge);
    }
    function re(U, Z = !1) {
      if (!I) return;
      const { frames: ne, w: ee, h: we, look: ye, tint: de } = I;
      let Se = !1;
      G = ne.map((Te, Je) => {
        const Ue = Math.min(1, Math.max(0, (U - D - wc - (Je + 1) * $0) / Q0));
        return Se ||= Ue < 1 && W[Je] !== R, vd(W[Je] ?? 0, R, 1 - (1 - Ue) ** 3);
      }), Se ? d.add(ge) : d.delete(ge);
      const Me = window.devicePixelRatio || 1, De = ml(ye, ne.length, ee, we, () => 1), fe = Math.ceil(bn - De[De.length - 1].y), Re = Math.round((ee + bn * 2) * Me), se = Math.round((fe + Mr) * Me);
      (A.width !== Re || A.height !== se) && (A.width = Re, A.height = se, A.style.width = ee + bn * 2 + "px", A.style.height = fe + Mr + "px", A.style.top = -fe + "px", A.style.left = -bn + "px");
      const xe = document.documentElement.dataset.theme === "light" ? "light" : "dark", Xe = x ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Re, se), z.setTransform(Me, 0, 0, Me, bn * Me, fe * Me);
      const st = ml(ye, ne.length, ee, we, (Te) => G[Te]);
      for (let Te = st.length - 1; Te >= 0; Te--)
        ie(st[Te], ne[Te], de, Te + 1, xe, Me, Xe, Z);
      if (Z) return;
      const Ae = z.createLinearGradient(0, cr - 1, 0, Mr);
      Ae.addColorStop(0, "rgb(0 0 0 / 0)"), Ae.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ae, z.fillRect(-bn, cr - 1, ee + bn * 2, Mr), z.globalCompositeOperation = "source-over";
    }
    function ie({ x: U, y: Z, w: ne, h: ee }, we, ye, de, Se, Me, De, fe) {
      const { shine: Re, dim: se, rim: xe } = yi[Se];
      if (fe) {
        const tt = (ot, xt) => {
          z.beginPath(), z.roundRect(U - ot, Z - ot, ne + ot * 2, Mr - Z + cr * 2, cr + ot), z.fillStyle = xt, z.fill();
        };
        tt(1, ls(xe, xe[3])), tt(0, ls(ye.map((ot) => ot * (1 - se * de))));
        return;
      }
      const Xe = eb(Se, Me), st = Math.min(jo, ne / 2 + bn) * Me, Ae = Math.min(ee, Mr - Z), Te = (tt, ot, xt, Le, Ke) => z.drawImage(Xe, tt, 0, ot, Ke * Me, xt, Z - bn, Le, Ke);
      Te(0, st, U - bn, st / Me, bn + Ae), Te(jo * Me, Me, U - bn + st / Me, ne + bn * 2 - st * 2 / Me, bn + 1), Te(Xe.width - st, st, U + ne + bn - st / Me, st / Me, bn + Ae);
      const Je = (tt = 0) => z.roundRect(U, Z + tt, ne, Ae + cr, [cr, cr, 0, 0]);
      z.save(), z.beginPath(), Je(), z.fillStyle = ls(ye), z.fill(), z.clip();
      const Ue = s.get(we.s);
      if (Ue) {
        const [tt, ot] = ql({ w: Ue.width, h: Ue.height }, ne, ee), [xt, Le] = [Ue.width * tt, Ue.height * ot], [Ke, he] = [(Ue.width - xt) / 2, (Ue.height - Le) / 2];
        z.drawImage(Ue, Ke, he, xt, Le * Ae / ee, U, Z, ne, Ae);
      }
      z.globalAlpha = De ? 0.5 : se * de, z.fillStyle = De || "#000", z.fillRect(U, Z, ne, Ae), Re && (z.beginPath(), Je(), Je(1), z.globalAlpha = Re, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function me() {
      for (const U of N) C(U, ge);
      N.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, Z, ne, ee, we, ye = null) {
        me(), I = { frames: U, w: Z, h: ne, look: ee, tint: we ?? [0.12, 0.12, 0.14] }, A.hidden = !1, v.add(ge), [R, D, W] = [0, 0, U.map(() => 0)];
        for (const de of O(U.map(({ s: Se }) => Se), ge, ye)) N.add(de);
        re(performance.now(), N.size > 0);
      },
      /** The cover is another size. */
      resize(U, Z) {
        I && (Object.assign(I, { w: U, h: Z }), re(performance.now()));
      },
      hide() {
        I && (me(), I = null, x = !1, A.hidden = !0, v.delete(ge), u.delete(ge), d.delete(ge));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !I || R === Number(U) || ([W, R, D] = [G, Number(U), performance.now()], U || (D -= wc), d.add(ge), g(ge));
      },
      /** Selected, or not any more. */
      wash(U) {
        x !== U && (x = U, I && g(ge));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const U = ml(I.look, I.frames.length, I.w, I.h, (Z) => G[Z]);
        return new Map(I.frames.map(({ id: Z }, ne) => [Z, U[ne]]));
      }
    };
  }
  return {
    create: H,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, z = !1) {
      if (!A.length && !i) return;
      const I = A.flatMap((x) => x.close ? x.list : []).slice(0, r / 2).reverse().filter((x) => !M(x)).reverse();
      _()?.postMessage({ lists: A.map(({ list: x }) => x), needs: I, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const N = /* @__PURE__ */ new Set(), I = {
          came(x) {
            N.delete(x), N.size || z();
          }
        };
        for (const x of O(A, I)) N.add(x);
        N.size || z();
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
const nb = 1.35, ab = 1.55, rb = 1.1, sb = 25, ob = 15;
function lb({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? sb : ob, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: v };
}
function xc(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = mi.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? ab : nb));
  return a ? l.find((i) => s(a(i), a(t)) >= rb) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const kc = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function ib(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function cb({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function ub(t, n, a, r) {
  const s = (m, _) => {
    const S = m.rows[_];
    return $a(S, m.items, m.width, m.look).map(({ index: M, x: O, w: C, dy: H }) => ({
      index: M,
      x: O,
      y: S.top + H,
      w: C,
      h: S.height - H,
      top: S.top
    }));
  }, o = On(t.rows, ...a), l = On(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = fb(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), v = [], h = ({ x: m, w: _ }) => m + _ <= 0 || m >= t.width, g = (m, [_, S]) => m.top + m.height >= _ && m.top <= S;
  for (const [m, _] of u) {
    if (!g(t.rows[m], a) && !g(n.rows[_], r)) continue;
    const S = s(t, m), M = s(n, _), O = Math.max(S[0].index, M[0].index), C = Math.min(S[S.length - 1].index, M[M.length - 1].index), H = (A, z) => A[z - A[0].index];
    for (const A of S) {
      const { index: z } = A, N = z >= O && z <= C, I = z < O ? O : C, x = N ? H(M, z) : Sc(A, H(S, I), H(M, I));
      v.push({ index: z, a: A, b: x, only: N ? 0 : -1, fade: N || h(x) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: z } = A;
      if (z >= O && z <= C) continue;
      const N = z < O ? O : C, I = Sc(A, H(M, N), H(S, N));
      v.push({ index: z, a: I, b: A, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const k = (m, _, S, M, O) => {
    const [C, H] = Bo(m.rows, i, c);
    for (let A = C; A <= H; A++) {
      if (M.has(A) || !g(m.rows[A], S)) continue;
      const z = hb(m, _, M, A);
      for (const N of s(m, A)) {
        const I = z(N);
        v.push({ index: N.index, a: O < 0 ? N : I, b: O < 0 ? I : N, only: O, fade: O });
      }
    }
  };
  return k(t, n, a, u, -1), k(n, t, r, d, 1), v;
}
function Bo(t, n, a) {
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
function db(t, n, a) {
  let [r] = Bo(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function fb(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Bo(t, a, r), [c, u] = Bo(n, a, r), d = [];
  for (let g = l, k = c; g <= i && k <= u; ) {
    const m = Math.min(t[g].to, n[k].to) - Math.max(t[g].from, n[k].from), _ = Math.abs(t[g].top + t[g].height / 2 - s);
    m > 0 && d.push({ i: g, j: k, worth: m / (1 + 2 * _ / o) }), t[g].to < n[k].to ? g++ : k++;
  }
  d.sort((g, k) => k.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: k } of d)
    v.has(g) || h.has(k) || (v.set(g, k), h.set(k, g));
  return { ofA: v, ofB: h };
}
function Sc(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function hb(t, n, a, r) {
  const s = n.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = r + h; t.rows[g] && Math.abs(g - r) < 12; g += h)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(n.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - i, top: h.top + v - i });
}
const Mc = 2500, vb = 6e4, gb = 1500, Ec = 2, pb = 200, Tc = 0.5, mb = 2, bb = 2, _b = 3e3, wb = 4, Ac = 1, bl = 2, Rc = 4, yb = 3e7, vo = 1.2, go = 110, xb = 40, kb = 2200, Pc = 120, Sb = 450, Mb = 4, Eb = 80, zc = 150, Tb = 900, Ab = 4, Rb = 400, Jr = 8, Pb = 12, zb = 4, Ob = 48, Oc = 4, Cc = 1, Cb = 200, fn = /* @__PURE__ */ new WeakMap();
function Lb(t) {
  return fn.get(t).photo.getBoundingClientRect();
}
function Nb(t) {
  const { cards: n, photo: a, deck: r } = fn.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Ib(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const v = tb({
    address: Fi,
    online: vn,
    seen: (w) => Ze.has(Number(w.parentElement?.dataset.index)),
    most: vn ? 1200 : 400
  });
  let h = 0, g = a.look ?? "plain", k = g, m = a.order ?? null, _ = a.beside ?? !1, S = a.tall ?? bs, M = ss(S), O = 0, C = null, H = null, A = null, z = null, N = !1, I = !1, x = 0, R = 0, D = 0, W = a.onState || (() => {
  }), G = !0, ge = 0, te = !1, re = !1, ie = null, me = !1;
  function U(w) {
    if (x <= 0) return;
    const T = s.length, L = B ? B.began : M;
    if (h = ko(s, r, h, x, w, g, m, _, L), s.length > T) {
      const q = s[s.length - 1];
      O = q.top + q.height + _n;
      for (const J of s.slice(T)) o.push(...ul(J, r, x, g));
    }
    ne();
  }
  function Z() {
    if (H === null || N || x <= 0 || h >= H) return 0;
    const w = s.length ? h / s.length : Math.max(1, x / M), T = s.length ? O / s.length : M + _n, L = Math.round((H - h) / w * T);
    return Math.max(0, Math.min(L, yb - O));
  }
  function ne() {
    t.style.height = O + Z() + "px", n.style.top = Math.max(0, O - 1) + "px";
  }
  function ee() {
    return window.scrollY - t.offsetTop;
  }
  function we(w) {
    for (const J of [c, i])
      for (let pe = J.length - 1; pe >= 0; pe--)
        if (J[pe].classList.contains("stacked") === w) return J.splice(pe, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const q = document.createElement("img");
    return q.decoding = "async", q.draggable = !1, q.addEventListener("load", () => {
      fn.get(T).thumbed = !0, Ue(T);
    }), q.addEventListener("error", () => T.classList.add("missing")), L.appendChild(q), T.appendChild(L), fn.set(T, { img: q, photo: L, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function ye(w, T, L = !1) {
    const q = fn.get(T);
    for (const J of [q.img, ...q.cards.map((pe) => pe.firstChild)])
      J.complete || J.removeAttribute("src");
    if (Je(q), q.deck?.hide(), q.asked = q.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), q.photo.style.backgroundImage = "", l.delete(w), He.delete(w), q.kept = L && !T.contains(document.activeElement), q.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function de(w) {
    const T = fn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((q) => q.firstChild.complete) && w.classList.add("dealt");
  }
  function Se(w, T) {
    const L = fn.get(w);
    for (!d && !L.deck && (L.deck = v.create(), w.insertBefore(L.deck.el, L.photo)); d && L.cards.length < T; ) {
      const q = document.createElement("div");
      q.className = "print", q.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        q.classList.add("in"), de(w);
      }), J.addEventListener("error", () => de(w)), q.appendChild(J), w.insertBefore(q, w.firstChild), q.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(q);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function Me(w, T, L, q, J, pe) {
    const ke = fn.get(w);
    L.length && Se(w, L.length), w.classList.remove("dealt"), ke.frames = d ? L : [], ke.w = q, ke.h = J, !d && L.length && ke.deck.show(L, q, J, g, le(T), pe && !Ee ? null : () => at(Number(w.dataset.index)));
    for (const je of ke.cards)
      je.hidden || (je.hidden = !0, je.className = "print");
    ke.tally && (ke.tally.firstChild.data = String(T.n));
  }
  function De(w, T) {
    const L = pi(g, w.frames.length, w.w, w.h);
    w.frames.forEach((q, J) => {
      const pe = w.cards[J];
      pe.dataset.id = String(q.id), pe.className = T ? "print" : "print prompt", pe.style.setProperty("--rest", Le(L[J].rest)), pe.style.setProperty("--open", Le(L[J].open)), pe.hidden = !1, pe.firstChild.src = Fi(q.s);
    });
  }
  const fe = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Map();
  let se = 0;
  const xe = (w, T) => a.sharp && !fe.has(w.s) && lp(w, T.w, T.h, devicePixelRatio);
  function Xe(w = ee(), T = window.innerHeight) {
    if (!a.sharp || !G || B || d && Ee >= vo) return;
    const L = d ? 0 : Math.min(T, Ee * zc) * (te ? -1 : 1), q = [];
    for (const [J, pe] of l) {
      const ke = fn.get(pe), je = r[J];
      if (!ke.edge && !xe(je, ke)) continue;
      const it = ke.y + ke.h / 2 - w - T / 2, rt = Math.abs(it - L) - ke.h / 2, Et = Math.max(ke.w, ke.h) * devicePixelRatio;
      ke.edge && rt > T * 2 ? (Je(ke), Ue(pe)) : Er(Et) > ke.edge && rt < T && q.push({ el: pe, item: je, away: rt, long: Et });
    }
    q.sort((J, pe) => J.away - pe.away);
    for (const { el: J, item: pe, long: ke } of q.slice(0, Mb - se)) st(J, pe.s, ke);
  }
  async function st(w, T, L) {
    const q = fn.get(w), J = new Image();
    Te(q), q.coming = J;
    const pe = new Promise((ke, je) => q.halt = je);
    q.edge = Er(L), J.alt = "", J.draggable = !1, J.src = zo(T, L), se++;
    try {
      const ke = J.decode().catch((je) => {
        if (q.coming !== J || vn || q.edge === Er(1 / 0)) throw je;
        return q.edge = Er(1 / 0), J.src = zo(T), J.decode();
      });
      await Promise.race([ke, pe]), q.coming === J && Ae(q, T, J);
    } catch {
      q.coming === J && (q.coming = null, q.sharp || (q.edge = 0, fe.add(T)));
    }
    Ue(w), se--, Xe(lt.top, lt.vh);
  }
  function Ae(w, T, L) {
    w.sharp?.remove(), w.sharp = L, w.coming = null, w.img.after(L), Re.delete(T), Re.set(T, { img: L, edge: w.edge }), Re.size > Eb && Re.delete(Re.keys().next().value);
  }
  function Te(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Je(w) {
    w.sharp?.remove(), Te(w), w.sharp = null, w.edge = 0;
  }
  function Ue(w) {
    const T = fn.get(w), L = r[Number(w.dataset.index)];
    if (!L || !T.thumbed) return;
    const q = !T.sharp && w.classList.contains("backed") && d?.clear(L.s) && xe(L, T);
    w.classList.toggle("loaded", !q);
  }
  let tt = null, ot = 0;
  function xt(w, T) {
    if (!d) return;
    const L = Ee === 0;
    if (clearTimeout(ot), L || (ot = setTimeout(() => {
      !G || B || (Ee = 0, xt(ee(), window.innerHeight));
    }, go)), tt && tt.tall === M && tt.still === L && tt.count === s.length && Math.abs(tt.top - w) < T / 4) return;
    tt = { top: w, tall: M, still: L, count: s.length };
    const J = te ? -1 : 1, pe = w + T / 2 + Ee * zc * J, [ke, je] = te ? [Oc, Cc] : [Cc, Oc], it = On(s, pe - T * (0.5 + ke), pe + T * (0.5 + je));
    if (!it) return d.want([]);
    const rt = [];
    for (let Yt = it[0]; Yt <= it[1]; Yt++) {
      const Qn = s[Yt], $n = (Qn.top + Qn.height / 2 - pe) * J;
      rt.push({ row: Qn, away: $n < 0 ? -$n * 2 : $n });
    }
    rt.sort((Yt, Qn) => Yt.away - Qn.away);
    const Et = [];
    for (const { row: Yt } of rt)
      for (const { index: Qn, w: $n } of $a(Yt, r, x, g))
        (Yl(Math.max($n, Yt.height) * devicePixelRatio) || L && Et.length < Cb) && Et.push(r[Qn].s);
    d.want(Et);
  }
  const Le = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ke = 0;
  function he(w = ee()) {
    if (clearTimeout(Ke), Ke = 0, g === "plain" || !G || !d) return;
    const T = window.innerHeight, L = w - T / 2, q = On(s, L, L + T * 2);
    if (q)
      for (let J = s[q[0]].from; J < s[q[1]].to; J++) {
        const pe = fn.get(l.get(J));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const ke = l.get(J).classList.contains("backed");
        De(pe, Ee === 0 && !pe.kept && !ke && Ze.has(J));
      }
  }
  let ve = 0, Pe = 0, Ee = 0, lt = { top: 0, vh: window.innerHeight };
  function ct({ top: w, vh: T }) {
    Ee < vo ? (he(w), Xe(w, T)) : (d || Xe(w, T), clearTimeout(Ke), Ke = setTimeout(() => {
      Ee = 0, he(), Xe();
    }, go));
  }
  function Mt(w, T, L, q, J, pe) {
    let ke = l.get(w);
    const je = r[w];
    if (He.delete(w)) {
      const it = fn.get(ke);
      it.w = q, it.h = J, it.deck?.resize(q, J), ke.classList.contains("loaded") || u.push(w);
    }
    if (!ke) {
      const it = qs(g, je);
      ke = we(it.length > 0), ke.dataset.index = String(w);
      const rt = fn.get(ke).img;
      Me(ke, je, it, q, J, pe), rt.fetchPriority = pe ? "high" : "low", ke.classList.remove("loaded", "missing"), rt.src = $r(je.s), rt.complete && rt.naturalWidth && (fn.get(ke).thumbed = !0, ke.classList.add("loaded"));
      const Et = d?.has(je.s) ?? !1;
      ke.classList.toggle("backed", Et);
      const Yt = xe(je, fn.get(ke)) ? Re.get(je.s) : null;
      Yt && !Yt.img.isConnected && Yt.edge >= Er(Math.max(q, J) * devicePixelRatio) && (fn.get(ke).edge = Yt.edge, Ae(fn.get(ke), je.s, Yt.img)), Et || u.push(w), a.fill && a.fill(ke, je), Q(ke), ke.isConnected || t.appendChild(ke), l.set(w, ke);
    }
    fn.get(ke).y = L, ke.style.width = q + "px", ke.style.height = J + "px", ke.style.transform = "translate(" + T + "px," + L + "px)";
  }
  function Q(w) {
    fn.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function le(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Ce(w, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (fn.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ne() {
    D = 0;
    const w = performance.now() + wb, T = [];
    for (const q of u) {
      const J = l.get(q);
      J && !J.classList.contains("loaded") && T.push(q);
    }
    T.sort((q, J) => Number(Ze.has(J)) - Number(Ze.has(q)));
    let L = 0;
    for (; L < T.length && performance.now() < w; ) {
      const q = T[L++];
      Ce(l.get(q), r[q]);
    }
    u.length = 0;
    for (const q of T.slice(L)) u.push(q);
    u.length && (D = requestAnimationFrame(Ne));
  }
  const nt = /* @__PURE__ */ new Map(), ut = [];
  let Fe = "";
  function K(w, T) {
    const L = o.length ? On(o, w - T, w + T * 2) : null, q = L ? L.join() : "";
    if (q !== Fe) {
      Fe = q;
      for (const [J, pe] of nt)
        L && J >= L[0] && J <= L[1] || (nt.delete(J), pe.remove(), ut.push(pe));
      for (let J = L?.[0] ?? 0; L && J <= L[1]; J++) {
        if (nt.has(J)) continue;
        const pe = o[J], ke = ut.pop() ?? a.makeHead();
        ke.dataset.head = String(J), be(ke, pe), t.appendChild(ke), nt.set(J, ke);
      }
    }
  }
  function be(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, We(T.at));
  }
  function Ie() {
    for (const w of nt.values())
      w.remove(), ut.push(w);
    nt.clear(), o.length = 0, Fe = "";
  }
  function We(w) {
    const T = Ja(r, w, m);
    let L = w + 1;
    for (; L < r.length && Ja(r, L, m) === T; ) L++;
    return r.slice(w, L);
  }
  let qe = 0;
  const He = /* @__PURE__ */ new Set(), Ze = /* @__PURE__ */ new Set();
  let ft = 0, ze = 0;
  function et(w, T, L) {
    cancelAnimationFrame(ft), ft = 0;
    const q = L ? 1 / 0 : performance.now() + bb, J = s[w[0]].from, pe = s[w[1]].to, ke = [];
    for (const Ut of l.keys()) (Ut < J || Ut >= pe) && ke.push(Ut);
    const je = [];
    for (let Ut = w[0]; Ut <= w[1]; Ut++) je.push(Ut);
    const it = window.innerHeight, rt = (Ut) => Ut.top < T + it && Ut.top + Ut.height > T, Et = (Ut) => rt(Ut) ? 0 : Ut.top < T === te ? 1 : 2;
    je.sort((Ut, En) => Et(s[Ut]) - Et(s[En]) || (te ? En - Ut : Ut - En)), Ze.clear();
    for (const Ut of je) {
      if (!rt(s[Ut])) break;
      for (let En = s[Ut].from; En < s[Ut].to; En++) Ze.add(En);
    }
    let Yt = !1, Qn = 0;
    const $n = !kt(T, it);
    for (const Ut of je) {
      const En = s[Ut];
      if (!(!He.size && l.has(En.from) && l.has(En.to - 1))) {
        if (!($n && rt(En)) && q < 1 / 0 && (Yt = Qn++ >= mb || performance.now() > q))
          break;
        for (let As = En.from; As < En.to && ke.length; As++) {
          const Rs = ke.pop();
          ye(Rs, l.get(Rs), !0);
        }
        bt(En, rt(En));
      }
    }
    for (const Ut of c) Ut.remove();
    for (i.push(...c.splice(0)); ke.length && !(Yt ||= performance.now() > q); ) {
      const Ut = ke.pop();
      ye(Ut, l.get(Ut));
    }
    Yt && (ft = requestAnimationFrame(() => oe())), u.length && !D && (D = requestAnimationFrame(Ne));
  }
  function bt(w, T) {
    for (const L of $a(w, r, x, g))
      Mt(L.index, L.x, w.top + L.dy, L.w, w.height - L.dy, T);
  }
  function oe(w = !1) {
    if (!G || B) return;
    const T = window.innerHeight, L = window.scrollY, q = L - t.offsetTop, J = performance.now();
    if (lt = { top: q, vh: T }, L !== ve) {
      te = L > 0 && L < ve;
      const rt = Math.max(1, J - Pe);
      Ee += (Math.abs(L - ve) / rt - Ee) * (1 - Math.exp(-rt / xb)), ve = ge = L, Pe = J;
    } else J - Pe >= go && (Ee = 0);
    d?.paint({
      rows: s,
      items: r,
      width: x,
      look: g,
      top: q,
      upward: te,
      vh: T,
      whole: O,
      between: (rt, Et) => On(s, rt, Et)
    }), xt(q, T), K(q, T);
    const pe = kt(q, T), ke = pe ? Tc : te ? bl : Ac, je = pe ? Tc : te ? Ac : bl, it = On(s, q - T * ke, q + T * (1 + je));
    if (it) {
      if (L !== qe && (qe = L, $t = te ? Math.max(0, s[it[0]].from - pb) : s[it[0]].from), clearTimeout(ze), !w && Ee >= vo && pe) {
        clearTimeout(Ke), ze = setTimeout(oe, go);
        return;
      }
      Ee && ht(it, T), et(it, q, w), Ye(it, T), Ee || ht(it, T), ct(lt);
    }
  }
  const _e = /* @__PURE__ */ new Map();
  function Ye(w, T) {
    if (d || !a.readAhead || Ee < vo) return;
    const L = te ? -1 : 1, q = Math.min(Ee * Tb, T * Ab), J = s[te ? w[0] : w[1]];
    for (let pe = (te ? w[0] : w[1]) + L; s[pe] && !(Math.abs(s[pe].top - J.top) > q); pe += L)
      for (let ke = s[pe].from; ke < s[pe].to; ke++) {
        const { s: je } = r[ke];
        if (_e.has(je)) continue;
        const it = new Image();
        it.fetchPriority = "low", it.src = $r(je), _e.set(je, it);
      }
    for (const [pe, ke] of _e) {
      if (_e.size <= Rb) break;
      ke.complete || ke.removeAttribute("src"), _e.delete(pe);
    }
  }
  let Ge = -1;
  function at(w) {
    const T = w - w % Jr;
    return r.slice(T, T + Jr).flatMap((L) => qs(g, L).map(({ s: q }) => q));
  }
  function ht(w, T) {
    if (d || !a.readAhead || g === "plain") return;
    const L = te ? w[0] : w[1];
    if (L === Ge) return;
    Ge = L;
    const q = (rt) => {
      const [Et, Yt] = On(s, lt.top - T * rt, lt.top + T * (1 + rt)) ?? w;
      return [Math.floor(s[Et].from / Jr), Math.ceil(s[Yt].to / Jr)];
    }, [J, pe] = q(Pb), ke = q(zb), je = Math.floor(s[L].from / Jr), it = [];
    for (let rt = J; rt < pe; rt++) {
      const Et = (rt - je) * (te ? -1 : 1);
      it.push({ k: rt, away: Et < 0 ? -Et * 2 : Et, close: rt >= ke[0] && rt < ke[1] });
    }
    it.sort((rt, Et) => rt.away - Et.away), it.length = Math.min(it.length, Ob), v.ahead(it.map(({ k: rt, close: Et }) => ({ list: at(rt * Jr), close: Et })), Ee > 0);
  }
  function kt(w, T) {
    const L = d && On(s, w, w + T);
    if (!L) return !1;
    const q = s[L[0]].from, J = s[L[1]].to;
    let pe = 0;
    for (let ke = q; ke < J; ke++) d.has(r[ke].s) || pe++;
    return pe <= (J - q) * 0.1;
  }
  function St(w = ee()) {
    return x <= 0 || !G ? !1 : O - (w + window.innerHeight) < Mc;
  }
  function _t() {
    return a.readAhead && G && x > 0 && !N && r.length < vb;
  }
  function dt() {
    _t() ? pt(!0) : d ? d.load() : wt();
  }
  function wt() {
    for (let w = 0; w < Ec; w++) va();
  }
  let vt = Promise.resolve();
  function pt(w = !1) {
    return I || N || me || (I = !0, vt = rn(w)), vt;
  }
  function qt(w) {
    typeof w.stacks == "number" ? (H = w.stacks, A = typeof w.total == "number" ? w.total : null, z = w.stacked ?? null) : typeof w.total == "number" && (H = w.total);
  }
  function Ht(w, T) {
    for (const L of w.photos) r.push(L);
    C = w.next, N = C === null, qt(w), U(N), d?.spoil(), oe(), d?.load(), W({ loading: !T, count: r.length, exhausted: N, total: H, tiles: A, stacked: z });
  }
  async function Gt() {
    const w = R, T = ie;
    let L = !1;
    W({ loading: !0, exhausted: !1 });
    try {
      const q = await a.fetchPage(null);
      if (w !== R) return;
      const J = [];
      ko(J, q.photos, 0, x, q.next === null, g, T.order, T.beside, M);
      const pe = J.findIndex((je) => je.top > window.innerHeight - t.offsetTop), ke = q.photos.slice(0, J[pe < 0 ? J.length - 1 : pe]?.to ?? 0);
      if (await un(ke, T.pictures), w !== R) return;
      Dt(T.order, T.beside), Ht(q, !1);
    } catch (q) {
      if (L = !0, w !== R) return;
      Dt(T.order, T.beside), W({ error: String(q) });
    } finally {
      w === R && (I = !1, W({ loading: !1, count: r.length, exhausted: N, total: H, tiles: A, stacked: z }), !L && !N && St() ? pt() : L || dt());
    }
  }
  function un(w, T) {
    const L = w.filter(({ s: q }) => !d?.has(q)).map(({ s: q }) => {
      const J = new Image();
      return T.push(J), J.fetchPriority = "high", J.src = $r(q), J.decode().catch(() => {
      });
    });
    return d || L.push(v.ready(w.flatMap((q) => qs(g, q).map(({ s: J }) => J)))), Promise.race([Promise.all(L), new Promise((q) => setTimeout(q, gb))]);
  }
  function Dt(w, T) {
    ie = null, Ta(), m = w, _ = T;
    for (const [L, q] of Array.from(l)) ye(L, q);
    v.ahead([]), Ge = -1, r.length = 0, s.length = 0, Ie(), u.length = 0, h = 0, O = 0, zn = Be = null, C = null, H = null, A = null, z = null, N = !1, t.style.height = "0px", d?.spoil(), ge = 0, G && window.scrollTo(0, 0);
  }
  async function rn(w) {
    const T = R;
    let L = !1;
    W({ loading: !w, count: r.length, exhausted: N, total: H, tiles: A, stacked: z });
    try {
      do {
        const q = await a.fetchPage(C);
        if (T !== R) return;
        Ht(q, w);
      } while (!N && St());
    } catch (q) {
      L = !0, T === R && W({ error: String(q) });
    } finally {
      T === R && (I = !1, W({ loading: !1, count: r.length, exhausted: N, total: H, tiles: A, stacked: z }), L || dt());
    }
  }
  const Dn = /* @__PURE__ */ new Set();
  let xn = 0, $t = 0;
  function Fn(w) {
    for (let T = 0; T < r.length; T++) {
      $t >= r.length && ($t = 0);
      const L = w(r[$t]);
      if (L) return L;
      $t++;
    }
    return null;
  }
  const Ma = () => Fn(({ s: w }) => Dn.has(w) || d?.has(w) ? null : w);
  function aa(w) {
    const T = /* @__PURE__ */ new Set(), L = ({ s: pe }) => !T.has(pe) && !d.asked(pe), q = (pe) => L(pe) ? pe.s : null, J = (pe) => qs(g, pe).find(L)?.s;
    for (const pe of [q, J])
      for (let ke; T.size < w && (ke = Fn(pe)); ) T.add(ke);
    return [...T];
  }
  async function va() {
    if (!a.readAhead || a.sparing || xn >= Ec) return;
    xn++;
    let w = 0;
    for (let T; G && !I && w < 3 && (T = Ma()) !== null; ) {
      Dn.add(T);
      try {
        await (await fetch($r(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Dn.delete(T), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    xn--;
  }
  let ga = 0;
  function mr() {
    G && (ge = window.scrollY, !ga && (ga = requestAnimationFrame(() => {
      ga = 0;
      const w = ee();
      oe(), Qt && lr(), St(w) && pt();
    })));
  }
  let zn = null;
  function rr() {
    const w = On(s, ee(), ee() + window.innerHeight), T = [];
    if (w)
      for (const L of s.slice(w[0], w[1] + 1))
        for (let q = L.from; q < L.to; q++)
          T.push({ id: r[q].id, at: q, offset: L.top - ee() });
    return T;
  }
  function Ha() {
    if (zn?.y === window.scrollY) return [zn.anchor];
    const w = rr(), T = w.filter((L) => L.offset >= t.offsetTop);
    return T.length ? T : w;
  }
  function ra(w, T = null) {
    Ta(), Be = tt = null;
    const L = T ?? rr(), q = !d && !w && g === k;
    k = g;
    for (const [je, it] of Array.from(l))
      q && !it.classList.contains("backed") ? He.add(je) : ye(je, it);
    s.length = 0, Ie(), u.length = 0, h = 0, O = 0, d?.spoil();
    const J = L.find((je) => je.offset >= t.offsetTop) ?? L[0];
    let pe = zn && zn.y === window.scrollY ? zn.anchor : J;
    if (w) {
      w();
      const je = new Map(r.flatMap((rt, Et) => (rt.m ?? [rt]).map((Yt) => [Yt.id, Et]))), it = L.filter((rt) => je.has(rt.id)).map((rt) => ({ ...rt, at: je.get(rt.id), by: Math.abs(je.get(rt.id) - rt.at) }));
      pe = it.reduce((rt, Et) => Et.by < rt.by ? Et : rt, it[0]);
    }
    U(N);
    const ke = pe && s.find((je) => je.to > pe.at);
    ke && window.scrollY > 0 ? (window.scrollTo(0, ke.top + t.offsetTop - pe.offset), zn = { anchor: pe, y: window.scrollY }) : zn = null, oe(!0);
    for (const je of He) ye(je, l.get(je));
    a.laid?.(), St() && pt();
  }
  let B = null, Be = null;
  const Qe = () => G && d !== null && kt(ee(), window.innerHeight);
  function Lt(w, T) {
    const L = w.rows.find((q) => q.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : L.top + L.height / 2, w;
  }
  function en(w) {
    const T = -Ea(w), L = On(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: q } = w.rows[L[0]], { to: J } = w.rows[L[1]];
    return (pe) => db(Jt(pe).rows, q, J);
  }
  function Jt(w) {
    let T = B.views.get(w);
    if (T) return T;
    T = w === B.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= ko(T.rows, r, 0, x, N, g, m, _, w);
    const L = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: x, look: g, whole: L.top + L.height + _n }), B.views.set(w, Lt(T, B.anchor)), T;
  }
  function pn() {
    const w = window.scrollY;
    if (!B && Be?.y === w) return Be.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [L] = On(s, ee() + T, ee() + T), q = (pe) => Math.abs(pe.x + pe.w / 2 - x / 2), { index: J } = $a(s[L], r, x, g).reduce((pe, ke) => q(ke) < q(pe) ? ke : pe);
    return { at: J, y: s[L].top + s[L].height / 2 - ee() };
  }
  function pa(w) {
    const T = performance.now();
    if (!B) {
      const L = pn(), q = t.offsetTop;
      B = {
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
        head: q,
        foot: document.documentElement.scrollHeight - q - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Jn)
      }, B.a = Jt(M), clearTimeout(ze), clearTimeout(Ke), cancelAnimationFrame(ft);
    }
    B.dragged = T - B.since < Pc, B.since = T, S = w, M = ss(w);
  }
  const Ea = (w) => cb({
    middle: w.middle,
    y: B.anchor.y,
    whole: w.whole,
    head: B.head,
    foot: N ? B.foot : 1 / 0,
    vh: window.innerHeight
  });
  function br(w) {
    const T = B.dragged && w - B.since < Pc;
    let L = T ? S : M;
    if (B.b && !T) {
      const { a: { size: q }, b: { size: J } } = B;
      if (L > Math.min(q, J) && L < Math.max(q, J)) {
        const pe = en(B.a);
        L = kc(pe(M), pe(q), pe(J)) < 0.5 ? q : J;
      }
    }
    for (Object.assign(B, lb(B, L, Math.min(40, w - B.then), T), { then: w }); ; ) {
      if (!B.b) {
        const { size: J, a: pe } = B;
        if (J === pe.size) return 0;
        const ke = J > pe.size ? Math.max(J, L) : Math.min(J, L), je = xc(pe.size, ke, T ? en(pe) : null);
        if (je === null) return 0;
        B.b = Jt(je);
      }
      const q = kc(B.size, B.a.size, B.b.size);
      if (q > 0 && q < 1) return q;
      q >= 1 && (B.a = B.b), B.b = null;
    }
  }
  function Jn() {
    const w = performance.now(), T = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - B.y) > T) {
      B.anchor = pn();
      for (const Et of B.views.values()) Lt(Et, B.anchor);
      B.near = B.ahead = null;
    } else L !== B.y && (B.anchor = { ...B.anchor, y: B.anchor.y - (L - B.y) });
    B.y = L;
    const q = br(w), { a: J } = B, pe = B.b ?? J, ke = [J, pe].map(Ea), je = (Et) => Et?.a === J && Et.b === pe && Et.spans.every(([Yt, Qn], $n) => -ke[$n] >= Yt && T - ke[$n] <= Qn);
    je(B.near) ? B.b && jn(T) : (B.near = je(B.ahead) ? B.ahead : Zt(J, pe, T), B.ahead = null, sn(B.near, T), sr());
    const { near: it } = B, rt = L - B.head;
    t.classList.add("zooming"), d.glide(it, ke.map((Et, Yt) => Et + it.down[Yt]), q, { width: x, top: rt, vh: T }), _s(ke, q, rt), !B.b && B.size === M && w - B.since > Sb ? Bn() : B.frame = requestAnimationFrame(Jn);
  }
  function Zt(w, T, L) {
    const q = L * 0.4, J = [w, T].map(Ea).map((je) => [-je - q, L - je + q]), pe = ub(w, T, J[0], J[1]), ke = _r(T, 1, pe);
    return w !== T && ke.push(..._r(w, 0, pe)), { a: w, b: T, near: pe, items: r, look: g, down: J.map(([je]) => je), spans: J, signs: ke };
  }
  function sn(w, T) {
    const [{ down: L }, q] = [w, T / 2 + T * 0.4], J = [];
    for (const { index: pe, a: ke, b: je } of w.near)
      Yl(Math.max(ke.w, ke.h, je.w, je.h) * devicePixelRatio) && J.push({ s: r[pe].s, away: Math.abs(je.y + je.h / 2 - L[1] - q) });
    tt = null, d.want(J.sort((pe, ke) => pe.away - ke.away).map(({ s: pe }) => pe));
  }
  function jn(w) {
    if (B.ahead) return;
    const { a: T, b: L } = B, q = L.size > T.size ? 1 / 0 : 0;
    let J = !1;
    const pe = en(L), ke = xc(L.size, q, (je) => B.views.has(je) ? pe(je) : J ? q : (J = !0, pe(je)));
    ke !== null && !J && (B.ahead = Zt(L, Jt(ke), w));
  }
  function sr() {
    for (const { el: w } of B.signs) w.remove();
    B.signs = B.near.signs, t.append(...B.signs.map(({ el: w }) => w));
  }
  function _r(w, T, L) {
    const q = /* @__PURE__ */ new Map();
    for (const it of L)
      (T ? it.only >= 0 : it.only < 0) && q.set(it.index, it);
    const J = [];
    if (!q.size) return J;
    const pe = Math.max(...q.keys()), ke = Math.min(...q.keys()), je = w.rows.filter((it) => it.to > ke && it.from <= pe);
    for (const it of je.flatMap((rt) => ul(rt, r, x, g))) {
      const rt = q.get(it.at);
      if (!rt) continue;
      const Et = a.makeHead();
      Et.classList.add("adrift"), be(Et, it);
      const Yt = T ? rt.b : rt.a;
      J.push({ el: Et, box: rt, right: it.x - Yt.x, down: it.top - Yt.top });
    }
    return J;
  }
  function _s(w, T, L) {
    for (const { el: q, box: J, right: pe, down: ke } of B.signs) {
      const je = J.a.top + w[0], it = J.a.x + (J.b.x - J.a.x) * T + pe, rt = je + (J.b.top + w[1] - je) * T + ke + L;
      q.style.transform = "translate(" + it.toFixed(2) + "px," + rt.toFixed(2) + "px)", J.only && (q.style.opacity = ib(J.only, T).toFixed(3));
    }
  }
  function Ta() {
    if (B) {
      cancelAnimationFrame(B.frame);
      for (const { el: w } of B.signs) w.remove();
      B = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Bn() {
    const { a: w, anchor: T } = B, L = Math.round(B.head - Ea(w));
    if (Ta(), w.rows !== s) {
      for (const [q, J] of Array.from(l)) ye(q, J);
      Ie(), u.length = 0, s.length = 0;
      for (const q of w.rows) {
        s.push(q);
        for (const J of ul(q, r, x, g)) o.push(J);
      }
      h = w.packed, O = w.whole, U(N);
    }
    if (zn = null, !G) {
      ge = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), ve = ge = window.scrollY, Pe = performance.now(), Ee = 0, Be = { anchor: T, y: window.scrollY }, oe(), a.laid?.(), St() && pt();
  }
  function Nn() {
    B && (B.a = Jt(M), Bn());
  }
  async function wr() {
    const w = ++R;
    I = !0, W({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const je = On(s, ee(), ee() + window.innerHeight * (1 + bl));
      return je ? s[je[1]].to : 0;
    }, L = [], q = /* @__PURE__ */ new Map(), J = () => {
      if (!me || window.scrollY <= 0) return L.length >= T();
      const je = Ha(), it = je.filter((rt) => q.has(rt.id)).map((rt) => q.get(rt.id));
      return it.length * 2 > je.length && L.length >= Math.max(...it) + 2 * rr().length;
    };
    let pe = null, ke = !1;
    try {
      do {
        const it = await a.fetchPage(pe);
        if (w !== R) return;
        for (const rt of it.photos) {
          if (me) for (const Et of rt.m ?? [rt]) q.set(Et.id, L.length);
          L.push(rt);
        }
        pe = it.next, qt(it);
      } while (pe !== null && !J());
      const je = me ? Ha() : null;
      me = !1, I = !1, C = pe, N = pe === null, ra(() => {
        r.length = 0;
        for (const it of L) r.push(it);
      }, je);
    } catch (je) {
      ke = !0, w === R && W({ error: String(je) });
    } finally {
      w === R && (ke && (I = !1), W({ loading: !1, count: r.length, exhausted: N, total: H, tiles: A, stacked: z }), ke || dt());
    }
  }
  function ro() {
    if (!G) return;
    const w = t.clientWidth;
    w === x || w <= 0 || (x = w, ra());
  }
  let so = !1, Qt = null, or = 0, Zn = null, jr = !1;
  function yr(w, T) {
    const L = t.getBoundingClientRect();
    return { x: w - L.left, y: T - L.top };
  }
  function ws(w) {
    Zn || (Zn = document.createElement("div"), Zn.className = "marquee", t.appendChild(Zn)), Zn.hidden = !1, Zn.style.width = w.right - w.left + "px", Zn.style.height = w.bottom - w.top + "px", Zn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function lr() {
    if (!Qt) return;
    const { x: w, y: T } = yr(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(w - Qt.ax) < Rc && Math.abs(T - Qt.ay) < Rc) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const L = {
      left: Math.min(Qt.ax, w),
      right: Math.max(Qt.ax, w),
      top: Math.min(Qt.ay, T),
      bottom: Math.max(Qt.ay, T)
    };
    ws(L), a.sweepMove(dl(s, r, x, L, g).map((q) => r[q]));
  }
  function xr(w) {
    if (Nn(), jr = !1, !so || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: L } = yr(w.clientX, w.clientY), J = dl(s, r, x, { left: T, top: L, right: T, bottom: L }, g);
    Qt = {
      ax: T,
      ay: L,
      cx: w.clientX,
      cy: w.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Br), window.addEventListener("pointerup", Aa), window.addEventListener("pointercancel", Aa);
  }
  function Br(w) {
    Qt && (Qt.cx = w.clientX, Qt.cy = w.clientY, !or && (or = requestAnimationFrame(() => {
      or = 0, lr();
    })));
  }
  function Aa(w) {
    if (!Qt) return;
    window.removeEventListener("pointermove", Br), window.removeEventListener("pointerup", Aa), window.removeEventListener("pointercancel", Aa), cancelAnimationFrame(or), or = 0, Qt.cx = w.clientX, Qt.cy = w.clientY, lr();
    const T = Qt.live;
    Qt = null, Zn && (Zn.hidden = !0), T && (jr = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", xr);
  function ys(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: L, y: q } = yr(w.clientX, w.clientY), [J] = dl(s, r, x, { left: L, top: q, right: L, bottom: q }, g);
    return J === void 0 ? null : (oe(!0), l.get(J) ?? null);
  }
  function Hr(w) {
    if (jr) {
      jr = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], w);
      return;
    }
    const L = ys(w);
    if (!L || !t.contains(L)) return;
    const q = Number(L.dataset.index), J = r[q];
    J && a.activate && a.activate(J, w, L, q);
  }
  t.addEventListener("click", Hr);
  let xs = null;
  const Zo = matchMedia("(prefers-reduced-motion: reduce)");
  function qr(w) {
    const T = fn.get(w.target.closest(".tile"));
    for (const q of T?.cards ?? []) q.classList.remove("prompt");
    const L = w.type === "pointerover" && w.pointerType === "mouse" && !Zo.matches ? T?.deck : null;
    L !== xs && (xs?.open(!1), L?.open(!0), xs = L);
  }
  t.addEventListener("pointerover", qr), t.addEventListener("pointerleave", qr);
  const ks = new MutationObserver(v.redraw);
  ks.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Ss(w) {
    const T = a.menu && ys(w);
    if (!T) return;
    const L = Number(T.dataset.index);
    r[L] && a.menu(r[L], w, T, L);
  }
  t.addEventListener("contextmenu", Ss), window.addEventListener("scroll", mr, { passive: !0 });
  let Ms = 0;
  const oo = new ResizeObserver(() => {
    clearTimeout(Ms), Ms = setTimeout(ro, 100);
  });
  oo.observe(t);
  const Es = new IntersectionObserver(
    (w) => {
      G && w.some((T) => T.isIntersecting) && pt();
    },
    { rootMargin: "0px 0px " + Mc + "px 0px" }
  );
  Es.observe(n);
  let Qo = 3, Yr = 0;
  function Ts() {
    !a.readAhead || a.sparing || Qo-- <= 0 || (tt = null, d = J0(t, {
      next: (w) => G ? aa(w) : [],
      colour: le,
      arrived: () => {
        d.freshen() && oe();
      },
      idle: wt,
      lost: () => {
        d = null, Ta(), ra(), dt(), Yr = setTimeout(() => {
          Ts(), dt();
        }, _b);
      }
    }));
  }
  return x = t.clientWidth, pt(), Ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      R++, me = !1;
      for (const L of ie?.pictures ?? []) L.complete || L.removeAttribute("src");
      if (a.readAhead && r.length) {
        ie = { order: w, beside: T, pictures: [] }, I = !0, vt = Gt();
        return;
      }
      I = !1, Dt(w, T), oe(), pt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== H && (H = T, ne(), W({ total: H }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of nt) a.fillHead(T, o[w], We(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), Q(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = S, L = m, q = _) {
      ie && (Object.assign(ie, { order: L, beside: q }), [L, q] = [m, _]);
      const J = w === g && L === m && q === _;
      if (!(J && T === S)) {
        if (J && (B || Qe())) {
          pa(T);
          return;
        }
        g = w, S = T, M = ss(T), m = L, _ = q, x = t.clientWidth, ra(), dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== G && (G = w, Nn(), clearTimeout(Ke), w && (window.scrollTo(0, ge), ro(), oe(!0), re ? this.refresh() : St() ? pt() : dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return re = !G, re ? Promise.resolve() : (ie ? this.reset(ie.order, ie.beside) : vt = wr(), vt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return me = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (q) => q.id === w || q.m?.some((J) => J.id === w);
      let L = 0;
      for (; ; ) {
        for (; L < r.length; L++) if (T(r[L])) return L;
        if (N) return -1;
        const q = r.length;
        if (await pt(), r.length === q) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      B && (Nn(), oe(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), kb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Nn(); w >= h && !N; ) {
        const J = h;
        if (await pt(), h === J) break;
      }
      const T = s.find((J) => J.to > w);
      if (!T) return null;
      const L = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - L)), oe(!0);
      const q = l.get(w);
      return q ? { item: r[w], tile: q } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Nn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      so = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = R, L = Ja(r, w, m);
      let q = w;
      for (; q > 0 && Ja(r, q - 1, m) === L; ) q--;
      for (; ; ) {
        const J = We(q), pe = r.length;
        if (N || q + J.length < pe - gi) return { from: q, day: L, items: J };
        if (await pt(), T !== R || r.length === pe) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      R++, G = !1, t.removeEventListener("click", Hr), t.removeEventListener("pointerover", qr), t.removeEventListener("pointerleave", qr), ks.disconnect(), v.destroy(), t.removeEventListener("contextmenu", Ss), clearTimeout(Ke), t.removeEventListener("pointerdown", xr), window.removeEventListener("pointermove", Br), window.removeEventListener("pointerup", Aa), window.removeEventListener("pointercancel", Aa), window.removeEventListener("scroll", mr), oo.disconnect(), Es.disconnect(), clearTimeout(Ms), clearTimeout(ze), clearTimeout(Yr), cancelAnimationFrame(ft), cancelAnimationFrame(D), Ta(), d?.destroy(), cancelAnimationFrame(or), Zn?.remove();
    }
  };
}
var Db = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Lc(t, n) {
  Pt(n, !0);
  let a = ae(n, "key", 3, ""), r = ae(n, "grouped", 3, ""), s = ae(n, "total", 3, null), o = ae(n, "triage", 3, !1), l = ae(n, "look", 3, "plain"), i = ae(n, "tall", 3, bs), c = ae(n, "active", 3, !0), u = ae(n, "dated", 3, null), d = ae(n, "dates", 3, "above"), v = ae(n, "excludedDirs", 19, () => []), h = ae(n, "selecting", 3, !1), g = ae(n, "selectedKeys", 19, () => []), k = ae(n, "onActivate", 3, () => {
  }), m = ae(n, "onMenu", 3, null), _ = ae(n, "onDay", 3, () => {
  }), S = ae(n, "onOverride", 3, async () => null), M = ae(n, "onExcludeFolder", 3, () => {
  }), O = ae(n, "onState", 3, () => {
  }), C = ae(n, "onSweepStart", 3, () => {
  }), H = ae(n, "onSweepMove", 3, () => {
  }), A = ae(n, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(null), x = null, R = "", D = "";
  const W = /* @__PURE__ */ Y(() => new Set(g())), G = { null: "exclude", exclude: "include", include: "clear" };
  function ge(K) {
    const be = K.toLowerCase().startsWith(hs.toLowerCase()) ? K.slice(hs.length + 1) : K;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function te(K) {
    const be = document.createElement("div");
    be.className = "tile-path", K.appendChild(be);
    const Ie = document.createElement("button");
    Ie.className = "chip", Ie.type = "button", K.appendChild(Ie);
    const We = document.createElement("button");
    We.className = "dirchip", We.type = "button", We.textContent = "Exclude folder", K.appendChild(We);
  }
  function re(K, be) {
    const Ie = K.querySelector(".tile-path");
    Ie && (Ie.textContent = be.p ? ge(be.p) : "");
    const We = K.querySelector(".dirchip");
    if (We) {
      const He = Xu(be.p ?? ""), Ze = He !== "" && hi(v(), He);
      We.hidden = He === "", We.disabled = Ze, We.dataset.state = Ze ? "exclude" : "none", We.title = Ze ? `Already excluded: ${He}` : `Exclude everything in ${He}, subfolders too`;
    }
    const qe = K.querySelector(".chip");
    qe && (qe.dataset.state = be.o || "none", qe.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", qe.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ie = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), me = /* @__PURE__ */ Y(() => d() === "beside"), U = x0();
  let Z = !0, ne = !1;
  function ee() {
    if (Z && e(z).clientWidth > 0) {
      const K = ss(i());
      U.update(x.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ne, e(ie), e(me), K), Z = !1;
    }
    return U;
  }
  const we = (K) => c() ? ee().dayAt(K) : void 0;
  let ye = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    Z = !0, e(ie) && requestIdleCallback(() => {
      e(z) && e(ie) && b(ye, ee() && ne ? U.months() : []);
    });
  }
  let Se = null;
  function Me(K) {
    const be = K.target.closest(".tile");
    if (!be || K.ctrlKey || K.altKey || K.metaKey) return;
    const Ie = Number(be.dataset.index);
    if (K.key === "Tab" && K.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (K.key === "Enter" || K.key === " " && h()) {
      K.preventDefault(), K.repeat || k()(x.at(Ie).item, be, Ie, K.shiftKey);
      return;
    }
    const We = ee().step(Ie, K.key, window.innerHeight - e(z).offsetTop, Se);
    We && (K.preventDefault(), Se = We.goal, We.at !== Ie && De(We.at));
  }
  async function De(K) {
    fe(K), x.at(K).tile || await x.walkTo(K), x.focus(K);
  }
  function fe(K) {
    const { top: be, height: Ie, lead: We } = U.rowOf(K), qe = be - We, He = Ie + We, Ze = h() ? 78 : 14, ft = qe + He + e(z).offsetTop + Ze - window.innerHeight;
    window.scrollY > qe ? window.scrollTo(0, qe) : window.scrollY < ft && window.scrollTo(0, ft);
  }
  function Re() {
    x.finishZoom();
    const K = ee().firstBelow(window.scrollY);
    K >= 0 && De(K);
  }
  function se(K) {
    const be = K.target.closest(".tile"), Ie = be && x.at(Number(be.dataset.index)).item;
    if (!Ie) return;
    const We = Ie.d ? Qa(Ie.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Ie.n > 1 ? `${We}, stack of ${Ie.n}` : We);
  }
  function xe() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Re), e(z).addEventListener("keydown", Me), e(z).addEventListener("pointerdown", () => Se = null), e(z).addEventListener("focusin", se);
  }
  function Xe(K) {
    const be = document.createElement("span");
    be.className = "tick", K.appendChild(be);
  }
  function st(K, be) {
    K.dataset.selected = e(W).has(Fo(be)) ? "on" : "off";
  }
  function Ae() {
    const K = document.createElement("div");
    K.className = "day", K.setAttribute("role", "heading"), K.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Ie = document.createElement("button");
    return Ie.type = "button", Ie.className = "day-all", Ie.tabIndex = -1, K.append(be, Ie), K;
  }
  function Te(K, be, Ie, We) {
    const qe = Th(be, Ie);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((He) => {
      const Ze = document.createElement("span");
      return Ze.className = He, Ze.textContent = qe[He], Ze;
    })), K.classList.toggle("first", Ie), K.classList.toggle("leads", We);
  }
  function Je(K, { day: be, month: Ie, w: We, beside: qe, leads: He }, Ze) {
    K.classList.toggle("beside", qe === !0);
    const [ft, ze] = K.children;
    qe ? Te(ft, be, Ie, He) : ft.replaceChildren(...Ah(be, Ie, We).flatMap(([_e, Ye], Ge) => {
      const at = document.createElement("strong");
      return at.textContent = _e, [Ge ? " · " : "", at, Ye && " " + Ye];
    }));
    const et = be ? Qa(be) : "No date";
    ft.title = h() || !be ? "" : `See only ${et}`;
    const bt = h() ? Ze.filter((_e) => e(W).has(Fo(_e))).length : 0, oe = bt ? bt === Ze.length ? "all" : "some" : "none";
    ze.dataset.state = oe, ze.title = oe === "all" ? "Deselect the whole day" : "Select the whole day", ze.setAttribute("aria-label", `Select the whole day, ${et}`), ze.setAttribute("aria-pressed", oe === "some" ? "mixed" : String(oe === "all"));
  }
  cn(() => (x = Ib(e(z), e(N), {
    fetchPage: (K) => n.fetchPage(K),
    thumbHash: ui,
    average: bv,
    readAhead: !o(),
    sparing: vn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : Xe,
    fill: o() ? re : st,
    look: mn(() => l()),
    tall: mn(() => i()),
    order: mn(() => e(ie)),
    beside: mn(() => e(me)),
    makeHead: Ae,
    fillHead: Je,
    head: ({ day: K, at: be }, Ie) => {
      Ie.target.closest(".day-all, .day-name") && _()(K, be);
    },
    laid: de,
    menu: m() ? (K, be, Ie, We) => {
      be.preventDefault(), m()(K, Ie, We, be.clientX, be.clientY);
    } : null,
    onState: (K) => {
      ne = K.exhausted ?? ne, de(), O()(K);
    },
    sweepStart: (K, be) => C()(K, be),
    sweepMove: (K) => H()(K),
    sweepEnd: () => A()(),
    activate: async (K, be, Ie, We) => {
      if (be.target.closest(".dirchip")) {
        M()(K);
        return;
      }
      if (!be.target.closest(".chip")) {
        k()(K, Ie, We, be.shiftKey);
        return;
      }
      const qe = G[K.o ?? "null"];
      K.o = await S()(K, qe), re(Ie, K);
    }
  }), R = a(), D = r(), x.setSweeping(h()), x.setActive(c()), o() || xe(), () => x?.destroy())), At(() => {
    x?.setSweeping(h());
  }), At(() => {
    const K = a(), be = r(), Ie = s(), We = c(), qe = l(), He = i(), Ze = e(ie), ft = e(me);
    x && (x.setActive(We), We && (Z = !0, K !== R ? (R = K, b(ye, []), x.setLook(qe, He), x.reset(Ze, ft)) : (x.setLook(qe, He, Ze, ft), be !== D && x.regroup()), D = be, Ie !== null && x.setTotal(Ie)));
  });
  function Ue() {
    x?.finishZoom();
  }
  function tt(K) {
    return x?.walkTo(K);
  }
  function ot() {
    return x?.refresh();
  }
  function xt(K) {
    return x?.at(K);
  }
  function Le(K) {
    x?.focus(K);
  }
  async function Ke(K) {
    return await x?.indexOf(K) ?? -1;
  }
  function he(K) {
    x?.flash(K);
  }
  function ve(K, be) {
    return x?.itemsBetween(K, be) ?? [];
  }
  async function Pe(K) {
    return await x?.dayAround(K) ?? { from: K, day: null, items: [] };
  }
  let Ee = "";
  At(() => {
    const K = v().join(`
`);
    !x || K === Ee || (Ee = K, x.refill());
  });
  let lt = null, ct = !1;
  At(() => {
    const K = g(), be = h();
    !x || K === lt && be === ct || (lt = K, ct = be, x.refill());
  });
  var Mt = {
    finishZoom: Ue,
    walkTo: tt,
    refresh: ot,
    tileAt: xt,
    focusTile: Le,
    indexOf: Ke,
    flash: he,
    itemsBetween: ve,
    dayAround: Pe
  }, Q = Db();
  Tt("resize", an, () => Z = !0);
  var le = $e(Q);
  {
    var Ce = (K) => {
      {
        let be = /* @__PURE__ */ Y(() => !c());
        A0(K, {
          dayAt: we,
          get months() {
            return e(ye);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    X(le, (K) => {
      e(ie) && K(Ce);
    });
  }
  var Ne = p(le, 2);
  Ln(Ne, (K) => b(I, K), () => e(I));
  var nt = p(Ne, 2);
  let ut;
  var Fe = f(nt);
  return Ln(Fe, (K) => b(N, K), () => e(N)), Ln(nt, (K) => b(z, K), () => e(z)), F(() => {
    ue(Ne, "hidden", !c()), ut = Ve(nt, 1, "canvas", null, ut, { selecting: h() }), ue(nt, "hidden", !c());
  }), y(t, Q), zt(Mt);
}
const gd = "photos.stack", Nc = { on: !0, level: null };
function Fb(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...Nc };
  }
  return n === null || typeof n != "object" ? { ...Nc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function jb() {
  return Fb(localStorage.getItem(gd));
}
function Ic({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(gd, JSON.stringify(a)), a;
}
function Bb(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function _l(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Hb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), qb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Yb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ub = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Wb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Kb = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), Gb = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), Xb = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Vb = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Jb(t, n) {
  Pt(n, !0);
  let a = ae(n, "rows", 19, () => []), r = ae(n, "rules", 19, () => []), s = ae(n, "root", 3, null), o = ae(n, "picked", 3, null), l = ae(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => n.screen.rule !== !1);
  function c(k) {
    const m = n.screen.id === 0 && r().find((_) => _.predicate === k.key)?.term;
    return m ? No(m) : n.screen.label ? n.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((k) => [
    k.key,
    n.screen.rule === !1 ? null : Vu(r(), n.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Gn(), h = $e(v);
  {
    var g = (k) => {
      var m = Vb(), _ = f(m), S = f(_), M = f(S);
      {
        var O = (I) => {
          var x = Hb();
          y(I, x);
        };
        X(M, (I) => {
          e(i) && I(O);
        });
      }
      var C = p(M), H = f(C), A = p(C, 3);
      {
        var z = (I) => {
          var x = qb(), R = f(x);
          F(() => j(R, n.screen.heading[1])), y(I, x);
        };
        X(A, (I) => {
          n.screen.heading[1] && I(z);
        });
      }
      var N = p(_);
      yt(N, 21, a, _a, (I, x, R) => {
        const D = /* @__PURE__ */ Y(() => e(u).get(e(x).key));
        var W = Xb();
        let G;
        var ge = f(W);
        {
          var te = (fe) => {
            const Re = /* @__PURE__ */ Y(() => l().has(e(x).key));
            var se = Ub(), xe = f(se);
            let Xe;
            var st = f(xe);
            {
              var Ae = (Te) => {
                var Je = Yb();
                y(Te, Je);
              };
              X(st, (Te) => {
                e(Re) && Te(Ae);
              });
            }
            F(
              (Te) => {
                Xe = Ve(xe, 1, "check svelte-1v3p82v", null, Xe, { on: e(Re) }), ue(xe, "aria-checked", e(Re)), ue(xe, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => c(e(x))]
            ), V("click", xe, (Te) => {
              Te.stopPropagation(), n.oncheck(e(x), R, Te.shiftKey);
            }), y(fe, se);
          };
          X(ge, (fe) => {
            e(i) && fe(te);
          });
        }
        var re = p(ge), ie = f(re), me = f(ie);
        {
          var U = (fe) => {
            var Re = Wb(), se = f(Re);
            F(() => {
              ue(Re, "aria-label", d[e(D)]), ue(se, "d", e(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(fe, Re);
          };
          X(me, (fe) => {
            e(D) && fe(U);
          });
        }
        var Z = p(ie, 2);
        {
          var ne = (fe) => {
            var Re = Kb(), se = f(Re);
            F(
              (xe) => {
                ue(Re, "aria-pressed", o() === e(x).key), j(se, xe);
              },
              [() => c(e(x))]
            ), y(fe, Re);
          }, ee = (fe) => {
            var Re = ln();
            F((se) => j(Re, se), [() => c(e(x))]), y(fe, Re);
          };
          X(Z, (fe) => {
            n.screen.sheet !== !1 ? fe(ne) : fe(ee, -1);
          });
        }
        var we = p(re), ye = f(we), de = p(we), Se = f(de), Me = p(de);
        {
          var De = (fe) => {
            var Re = Gb(), se = f(Re);
            F(() => j(se, e(x).detail ?? "")), y(fe, Re);
          };
          X(Me, (fe) => {
            n.screen.heading[1] && fe(De);
          });
        }
        F(
          (fe, Re) => {
            G = Ve(W, 1, "svelte-1v3p82v", null, G, {
              picked: o() === e(x).key,
              clickable: n.screen.sheet !== !1
            }), Ve(ie, 1, `mark ${e(D) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(ie, "title", d[e(D)] ?? ""), j(ye, fe), j(Se, Re);
          },
          [() => mt(e(x).paths), () => In(e(x).bytes)]
        ), V("click", W, () => n.onpick(e(x))), y(I, W);
      }), F(() => j(H, n.screen.heading[0] ?? "")), y(k, m);
    };
    X(h, (k) => {
      a().length && k(g);
    });
  }
  y(t, v), zt();
}
Nt(["click"]);
var Zb = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Qb = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), $b = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), e_ = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Dc(t, n) {
  Pt(n, !0);
  let a = ae(n, "error", 3, !1), r = ae(n, "action", 3, null), s = ae(n, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  cn(() => (c(), i));
  var u = e_();
  let d;
  var v = f(u);
  {
    var h = (O) => {
      var C = Zb();
      y(O, C);
    };
    X(v, (O) => {
      a() && O(h);
    });
  }
  var g = p(v, 2), k = f(g), m = p(g, 2);
  {
    var _ = (O) => {
      var C = Qb(), H = f(C);
      F(() => j(H, r().label)), V("click", C, () => {
        r().run(), s()();
      }), y(O, C);
    };
    X(m, (O) => {
      r() && O(_);
    });
  }
  var S = p(m, 2);
  {
    var M = (O) => {
      var C = $b();
      V("click", C, () => s()()), y(O, C);
    };
    X(S, (O) => {
      a() && O(M);
    });
  }
  wn(u, (O) => yn?.(O)), F(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(k, n.text);
  }), Tt("pointerenter", u, i), Tt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), Sa(1, u, () => Lo, () => ({ duration: 180 })), Sa(2, u, () => Lo, () => ({ duration: 120 })), y(t, u), zt();
}
Nt(["focusin", "focusout", "click"]);
var t_ = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), n_ = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), a_ = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), r_ = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), s_ = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), o_ = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), l_ = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), i_ = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), c_ = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), u_ = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), d_ = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function f_(t, n) {
  Pt(n, !0);
  let a = ae(n, "version", 3, 0), r = ae(n, "excludedDirs", 19, () => []), s = ae(n, "picked", 3, null), o = ae(n, "busy", 3, !1), l = /* @__PURE__ */ $(It(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(It(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(It(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(It(/* @__PURE__ */ new Set()));
  async function d(S) {
    b(c, new Set(e(c)).add(S), !0);
    const M = await n.onload(S), O = new Map(e(l)), C = new Set(e(u));
    M ? (O.set(S, M), C.delete(S)) : C.add(S), b(l, O, !0), b(u, C, !0), b(c, new Set([...e(c)].filter((H) => H !== S)), !0);
  }
  function v(S) {
    if (e(i).has(S)) {
      b(i, new Set([...e(i)].filter((M) => M !== S)), !0);
      return;
    }
    b(i, new Set(e(i)).add(S), !0), e(l).has(S) || d(S);
  }
  let h = -1;
  At(() => {
    const S = a();
    if (S !== h) {
      h = S, e(i).has(n.root) || b(i, new Set(e(i)).add(n.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const g = /* @__PURE__ */ Y(() => {
    const S = [], M = (A, z, N, I, x, R) => {
      const D = e(l).get(A), W = e(i).has(A);
      if (S.push({
        key: A,
        name: z,
        depth: N,
        paths: I,
        bytes: x,
        deeper: R,
        expanded: W,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: hi(r(), A)
      }), !(!W || !D))
        for (const G of D.children)
          M(G.path, G.name, N + 1, G.paths, G.bytes, G.deeper);
    }, O = e(l).get(n.root), C = O ? O.children.reduce((A, z) => A + z.paths, 0) + O.here.paths : 0, H = O ? O.children.reduce((A, z) => A + z.bytes, 0) + O.here.bytes : 0;
    return M(n.root, n.root, 0, C, H, !0), S;
  }), k = 8;
  var m = d_(), _ = p(f(m), 2);
  yt(_, 17, () => e(g), (S) => S.key, (S, M) => {
    var O = u_(), C = $e(O);
    let H;
    var A = f(C);
    let z;
    var N = p(A, 2);
    {
      var I = (de) => {
        var Se = n_(), Me = f(Se);
        {
          var De = (Re) => {
            var se = ln("…");
            y(Re, se);
          }, fe = (Re) => {
            var se = t_(), xe = f(se);
            F(() => ue(xe, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Re, se);
          };
          X(Me, (Re) => {
            e(M).loading ? Re(De) : Re(fe, -1);
          });
        }
        F(() => {
          ue(Se, "aria-expanded", e(M).expanded), ue(Se, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ue(Se, "title", e(M).expanded ? "Close" : "Open");
        }), V("click", Se, () => v(e(M).key)), y(de, Se);
      }, x = (de) => {
        var Se = a_();
        y(de, Se);
      };
      X(N, (de) => {
        e(M).deeper ? de(I) : de(x, -1);
      });
    }
    var R = p(N, 2);
    {
      var D = (de) => {
        var Se = r_(), Me = f(Se);
        F(() => j(Me, e(M).key)), y(de, Se);
      }, W = (de) => {
        var Se = s_(), Me = f(Se);
        F(() => {
          ue(Se, "title", `Show the kept files in ${e(M).key ?? ""}`), j(Me, e(M).name);
        }), V("click", Se, () => n.onpick(e(M))), y(de, Se);
      };
      X(R, (de) => {
        e(M).depth === 0 ? de(D) : de(W, -1);
      });
    }
    var G = p(R, 2), ge = f(G), te = p(G, 2), re = f(te), ie = p(te, 2), me = f(ie);
    {
      var U = (de) => {
        var Se = o_();
        F(() => {
          Se.disabled = o() || e(M).excluded, ue(Se, "aria-label", `Exclude ${e(M).name ?? ""}`), ue(Se, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), V("click", Se, () => n.onexclude(e(M))), y(de, Se);
      };
      X(me, (de) => {
        e(M).depth > 0 && de(U);
      });
    }
    var Z = p(C, 2);
    {
      var ne = (de) => {
        var Se = l_();
        let Me;
        F((De) => Me = Bt(Se, "", Me, De), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), y(de, Se);
      }, ee = (de) => {
        var Se = i_();
        let Me;
        var De = f(Se);
        F(
          (fe, Re, se) => {
            Me = Bt(Se, "", Me, fe), j(De, `${Re ?? ""} files directly inside · ${se ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
            }),
            () => mt(e(M).here.paths),
            () => In(e(M).here.bytes)
          ]
        ), y(de, Se);
      };
      X(Z, (de) => {
        e(M).expanded && e(M).failed ? de(ne) : e(M).expanded && e(M).here && e(M).here.paths > 0 && de(ee, 1);
      });
    }
    var we = p(Z, 2);
    {
      var ye = (de) => {
        var Se = c_();
        let Me;
        F((De) => Me = Bt(Se, "", Me, De), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), y(de, Se);
      };
      X(we, (de) => {
        e(M).truncated && de(ye);
      });
    }
    F(
      (de, Se, Me) => {
        H = Ve(C, 1, "row svelte-pucy57", null, H, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = Bt(A, "", z, de), j(ge, Se), j(re, Me);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, k) * 11}px` }),
        () => mt(e(M).paths),
        () => In(e(M).bytes)
      ]
    ), y(S, O);
  }), y(t, m), zt();
}
Nt(["click"]);
var h_ = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), v_ = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), g_ = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), p_ = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), m_ = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), b_ = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), __ = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), w_ = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function y_(t, n) {
  Pt(n, !0);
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
  let i = /* @__PURE__ */ $(It(Nh())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(It(di())), v = /* @__PURE__ */ $(It(window.innerWidth));
  const h = (D) => e(d) === "light" ? D.light : D.dark, g = (D) => D in Tr ? Tr : Va, k = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, m = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const D = localStorage.getItem(a);
    if (D)
      try {
        b(i, sl(JSON.parse(D)), !0);
        return;
      } catch {
      }
    oi();
  });
  function _(D) {
    b(i, sl({ ...e(i), ...D }), !0), localStorage.setItem(a, JSON.stringify(e(i))), b(u, !1);
  }
  function S(D) {
    b(i, sl(D), !0), localStorage.setItem(a, JSON.stringify(e(i))), b(u, !1);
  }
  function M(D) {
    _({ [D]: g(D)[D] });
  }
  function O() {
    b(d, fi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(e(m)), b(u, !0);
  }
  var H = w_();
  let A;
  var z = f(H), N = p(f(z), 4), I = f(N), x = p(z, 2);
  {
    var R = (D) => {
      var W = __();
      {
        const Xe = (Ae, Te = jt, Je = jt, Ue = jt) => {
          var tt = h_();
          let ot;
          F(() => {
            ot = Ve(tt, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Je() }), ue(tt, "aria-label", `Reset ${Te() ?? ""}`);
          }), V("click", tt, function(...xt) {
            Ue()?.apply(this, xt);
          }), y(Ae, tt);
        };
        var G = p(f(W), 2);
        yt(G, 17, () => r, _a, (Ae, Te) => {
          var Je = g_(), Ue = f(Je), tt = f(Ue), ot = p(Ue, 2), xt = f(ot), Le = p(ot, 2);
          yt(Le, 17, () => e(Te).rows, _a, (Ke, he) => {
            var ve = /* @__PURE__ */ Y(() => zr(e(he), 5));
            let Pe = () => e(ve)[0], Ee = () => e(ve)[1], lt = () => e(ve)[2], ct = () => e(ve)[3], Mt = () => e(ve)[4];
            const Q = /* @__PURE__ */ Y(() => e(i)[Pe()] !== g(Pe())[Pe()]), le = /* @__PURE__ */ Y(() => typeof ct() == "function" ? ct()(e(v)) : ct());
            var Ce = v_();
            let Ne;
            var nt = f(Ce), ut = f(nt), Fe = p(nt, 2), K = p(Fe, 2), be = p(K, 2);
            Xe(be, Ee, () => e(Q), () => () => M(Pe())), F(() => {
              Ne = Ve(Ce, 1, "row svelte-1hh0fwb", null, Ne, { moved: e(Q) }), j(ut, Ee()), ue(Fe, "min", lt()), ue(Fe, "max", e(le)), ue(Fe, "step", Mt()), ue(Fe, "aria-label", Ee()), Xa(Fe, e(i)[Pe()]), ue(K, "min", lt()), ue(K, "max", e(le)), ue(K, "step", Mt()), ue(K, "aria-label", `${Ee() ?? ""} value`), Xa(K, e(i)[Pe()]);
            }), V("input", Fe, (Ie) => _({ [Pe()]: Number(Ie.currentTarget.value) })), V("input", K, (Ie) => _({ [Pe()]: Number(Ie.currentTarget.value) })), y(Ke, Ce);
          }), F(() => {
            j(tt, e(Te).title), j(xt, e(Te).note);
          }), y(Ae, Je);
        });
        var ge = p(G, 2), te = f(ge), re = p(ge, 2), ie = f(re), me = p(re, 2);
        yt(me, 17, () => Lh, _a, (Ae, Te) => {
          const Je = /* @__PURE__ */ Y(() => h(e(Te))), Ue = /* @__PURE__ */ Y(() => e(i)[e(Je)]), tt = /* @__PURE__ */ Y(() => e(Te).base[e(Je)]);
          var ot = m_(), xt = f(ot), Le = f(xt), Ke = p(Le), he = f(Ke), ve = p(xt, 2), Pe = f(ve), Ee = p(ve, 2);
          yt(Ee, 17, () => o, _a, (Q, le) => {
            var Ce = /* @__PURE__ */ Y(() => zr(e(le), 3));
            let Ne = () => e(Ce)[0], nt = () => e(Ce)[1], ut = () => e(Ce)[2];
            const Fe = /* @__PURE__ */ Y(() => e(Ue)[Ne()] !== e(tt)[Ne()]);
            var K = p_();
            let be;
            var Ie = f(K), We = f(Ie), qe = p(Ie, 2), He = p(qe, 2), Ze = p(He, 2);
            Xe(Ze, nt, () => e(Fe), () => () => _({
              [e(Je)]: { ...e(Ue), [Ne()]: e(tt)[Ne()] }
            })), F(() => {
              be = Ve(K, 1, "row svelte-1hh0fwb", null, be, { moved: e(Fe) }), j(We, nt()), ue(qe, "max", ut()), ue(qe, "step", ut() === 1 ? 0.01 : 1), ue(qe, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${nt() ?? ""}`), Xa(qe, e(Ue)[Ne()]), ue(He, "max", ut()), ue(He, "step", ut() === 1 ? 0.01 : 1), ue(He, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${nt() ?? ""} value`), Xa(He, e(Ue)[Ne()]);
            }), V("input", qe, (ft) => _({
              [e(Je)]: {
                ...e(Ue),
                [Ne()]: Number(ft.currentTarget.value)
              }
            })), V("input", He, (ft) => _({
              [e(Je)]: {
                ...e(Ue),
                [Ne()]: Number(ft.currentTarget.value)
              }
            })), y(Q, K);
          });
          var lt = p(Ee, 2);
          let ct;
          var Mt = f(lt);
          F(
            (Q, le) => {
              j(Le, `${s[e(Te).dark].title ?? ""} `), j(he, e(d)), j(Pe, s[e(Te).dark].note), ct = Bt(lt, "", ct, Q), j(Mt, le);
            },
            [
              () => ({ background: k(e(Ue)) }),
              () => k(e(Ue))
            ]
          ), y(Ae, ot);
        });
        var U = p(me, 2), Z = p(f(U), 4);
        let st;
        var ne = f(Z), ee = f(ne), we = p(ne, 2);
        Xe(we, () => "Blur at the edge", () => e(i).blurEdge !== Tr.blurEdge, () => () => M("blurEdge"));
        var ye = p(U, 2), de = p(f(ye), 4);
        yt(de, 21, () => l, _a, (Ae, Te) => {
          var Je = /* @__PURE__ */ Y(() => zr(e(Te), 2));
          let Ue = () => e(Je)[0], tt = () => e(Je)[1];
          var ot = b_(), xt = f(ot), Le = f(xt), Ke = p(xt);
          F(() => {
            j(Le, Ue()), j(Ke, ` — ${tt() ?? ""}`);
          }), y(Ae, ot);
        });
        var Se = p(ye, 2), Me = p(f(Se), 4), De = f(Me), fe = p(De, 2), Re = p(fe, 2), se = f(Re), xe = p(Me, 2);
        F(() => {
          j(te, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(ie, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), st = Ve(Z, 1, "row toggle svelte-1hh0fwb", null, st, { moved: e(i).blurEdge !== Tr.blurEdge }), dh(ee, e(i).blurEdge), j(se, e(u) ? "Copied" : "Copy"), Xa(xe, e(m));
        }), V("click", re, O), V("change", ee, (Ae) => _({ blurEdge: Ae.currentTarget.checked })), V("click", De, () => S(Va)), V("click", fe, () => S(Tr)), V("click", Re, C);
      }
      y(D, W);
    };
    X(x, (D) => {
      e(c) && D(R);
    });
  }
  F(() => {
    A = Ve(H, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), ue(N, "title", e(c) ? "Fold away" : "Open"), j(I, e(c) ? "–" : "+");
  }), Nu("innerWidth", (D) => b(v, D, !0)), V("click", N, () => b(c, !e(c))), y(t, H), zt();
}
Nt(["click", "input", "change"]);
function wl(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var x_ = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), k_ = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), S_ = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), M_ = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), E_ = /* @__PURE__ */ E("<h2> </h2>"), T_ = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), A_ = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), R_ = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), P_ = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), z_ = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), O_ = /* @__PURE__ */ E("<!> <!> <!>", 1), C_ = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), L_ = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), N_ = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), I_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), D_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), F_ = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), j_ = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), B_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), H_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), q_ = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), Y_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), U_ = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), W_ = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function K_(t, n) {
  Pt(n, !0);
  const a = location.pathname === "/tune", r = new Eg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? H1 : $p);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ $(It([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), v = /* @__PURE__ */ $(It(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), _ = /* @__PURE__ */ $(null), S = /* @__PURE__ */ $(!1), M = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), C = /* @__PURE__ */ $(!1), H = /* @__PURE__ */ $(It({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ $(null), z = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(0);
  function x() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let R = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(It(x())), W = /* @__PURE__ */ $("newest");
  const G = /* @__PURE__ */ Y(() => e(W) === "newest" || e(W) === "oldest");
  let ge = /* @__PURE__ */ $(It(
    Gg()
    // how much each style counts in Best photos, remembered too
  ));
  const te = /* @__PURE__ */ Y(() => e(R)?.mix?.sorts.includes(e(W)) ? e(R).mix.groups : null);
  let re = /* @__PURE__ */ $(It(
    Rh()
    // "above" their days, "beside" them, or "off"
  )), ie = /* @__PURE__ */ $(It(jb())), me = /* @__PURE__ */ $(It(
    Ep()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(null), ne = /* @__PURE__ */ $(null), ee = /* @__PURE__ */ $(null), we = /* @__PURE__ */ $(It({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ye = /* @__PURE__ */ Y(() => e(ne) ? e(ee) : e(Z)), de = /* @__PURE__ */ Y(() => e(ne) ? e(we) : e(H)), Se = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(ne) && e(H).total === null ? e(z) : null);
  let Me = /* @__PURE__ */ $(null), De = /* @__PURE__ */ $(!1), fe = /* @__PURE__ */ $(It([])), Re = /* @__PURE__ */ $(null), se = null;
  const xe = /* @__PURE__ */ Y(() => Xi[e(l)]), Xe = /* @__PURE__ */ Y(() => e(xe).table !== !1), st = /* @__PURE__ */ Y(() => e(Xe) || e(xe).tree === !0), Ae = /* @__PURE__ */ Y(() => e(xe).sheet !== !1 && (e(d) !== null || !e(st))), Te = /* @__PURE__ */ Y(() => ({
    sort: e(W),
    ...e(te) && { mix: Qi(Zi(e(ge), e(te))) },
    ...Object.fromEntries(Object.entries(e(D)).filter(([, P]) => P.length > 0))
  })), Je = /* @__PURE__ */ Y(() => ({ ...e(Te), ..._l(e(ie)) })), Ue = /* @__PURE__ */ Y(() => e(D).kind?.length ? { kind: e(D).kind } : {}), tt = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ue) })), ot = /* @__PURE__ */ Y(() => ({ ...e(tt), ..._l(e(ie)) })), xt = /* @__PURE__ */ Y(() => e(ie).on ? "deck" : "plain"), Le = /* @__PURE__ */ Y(() => e(fe).map((P) => P.key)), Ke = /* @__PURE__ */ Y(() => _0(e(fe))), he = /* @__PURE__ */ Y(() => fd(e(ie)));
  At(() => {
    e(he), mn(() => {
      b(fe, [], !0), e(
        N
        // it would bring back stacks that are gone
      )?.undo && b(N, null);
    });
  }), At(() => {
    e(Je), mn(() => {
      b(Re, null);
    });
  });
  const ve = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Pe = /* @__PURE__ */ Y(() => ve(e(Te))), Ee = /* @__PURE__ */ Y(() => ve(e(Je))), lt = /* @__PURE__ */ Y(() => e(xe).rule === !1 || e(v).size === 0 ? [] : e(c).filter((P) => e(v).has(P.key)).map((P) => e(xe).toRule(P, e(i))).filter((P) => P && Vu(e(g)?.rules ?? [], P) !== "exclude")), ct = /* @__PURE__ */ Y(() => (e(g)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Mt = yh();
  function Q(P, ce = null) {
    const { text: Oe, again: gt, soon: Rt } = um(P, vn);
    if (vn && ce && gt && e(o) === "grid" && !e(ne) && e(H).total === null) {
      const nn = String(P).includes("/api/") ? "Your photos did not load" : Oe;
      b(
        z,
        {
          text: nn,
          soon: Rt,
          retries: new Set(e(z)?.retries).add(ce)
        },
        !0
      );
      return;
    }
    const tn = new Set(e(A)?.retries);
    ce && gt && tn.add(ce), b(A, { text: Oe, retries: tn }, !0);
  }
  function le() {
    const { retries: P } = e(A);
    b(A, null);
    for (const ce of P) ce();
  }
  function Ce() {
    for (const P of e(z).retries) P();
  }
  At(() => {
    if (!e(Se)?.soon) return;
    const P = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(P);
  });
  async function Ne(P, ce = null) {
    try {
      return e(A)?.retries.size || b(A, null), await P();
    } catch (Oe) {
      return Q(Oe, ce), null;
    }
  }
  function nt(P, { undo: ce = null } = {}) {
    b(N, { text: P, undo: ce }, !0);
  }
  const ut = () => e(ye)?.refresh();
  async function Fe(P) {
    const ce = await P;
    return e(A)?.retries.has(ut) && b(A, null), ce;
  }
  function K({ error: P, ...ce }) {
    return P && Q(P, ut), ce;
  }
  const be = Du(
    () => {
      b(M, !0), Ne(async () => {
        const P = e(d), ce = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Oe, value: gt } = await Mt(() => Wt.counts(P, ce));
        Oe || (b(g, gt, !0), b(k, P, !0));
      }).finally(() => {
        b(M, !1);
      });
    },
    220
  );
  async function Ie() {
    b(m, "loading");
    const P = await Ne(() => Wt.files());
    b(m, P, !0), b(S, !1), b(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function We(P = !1) {
    if (e(o) !== "triage" || !e(Xe)) {
      b(c, [], !0);
      return;
    }
    b(C, !0);
    const ce = e(xe).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (ce.live = "1");
    const Oe = await Ne(() => Wt.screen(e(xe).name, ce));
    b(c, Oe?.rows ?? [], !0), b(C, !1);
  }
  let qe = !1;
  At(() => {
    e(l), e(o), mn(() => {
      b(u, null), b(d, null), b(i, null), et(), e(o) === "triage" && (We(), be.now(), qe || (qe = !0, Ie()));
    });
  }), At(() => {
    e(i), mn(() => {
      e(o) === "triage" && (et(), We());
    });
  });
  async function He() {
    await Ne(
      async () => {
        b(R, await Wt.facets(), !0);
      },
      He
    );
  }
  cn(He), At(() => {
    if (!e(R)) return;
    const P = e(R).stacking?.levels ?? [];
    mn(() => {
      const ce = Bb(e(ie), P);
      ce !== e(ie) && b(ie, Ic(ce), !0);
    });
  });
  function Ze(P, ce) {
    b(D, { ...e(D), [P]: ce }, !0);
  }
  function ft(P) {
    if (e(xe).sheet !== !1) {
      if (e(xe).drill && !e(i)) {
        b(u, P.key, !0), b(
          d,
          {
            ...e(xe).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), b(i, P.key, !0), be();
        return;
      }
      b(u, P.key, !0), b(
        d,
        {
          ...e(xe).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function ze(P, ce, Oe) {
    const gt = new Set(e(v)), Rt = !gt.has(P.key), tn = Oe && e(h) !== null ? e(c).findIndex((Kt) => Kt.key === e(h)) : -1, [nn, Xt] = tn < 0 ? [ce, ce] : tn < ce ? [tn, ce] : [ce, tn];
    for (let Kt = nn; Kt <= Xt; Kt++)
      Rt ? gt.add(e(c)[Kt].key) : gt.delete(e(c)[Kt].key);
    b(v, gt, !0), b(h, P.key, !0);
  }
  function et() {
    b(v, /* @__PURE__ */ new Set(), !0), b(h, null);
  }
  function bt(P) {
    b(d, P, !0), b(
      u,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function oe(P = !1) {
    b(d, null), b(u, null), P && b(i, null), be.now();
  }
  async function _e() {
    b(
      S,
      !0
      // the distinct-content number now says so on its face
    ), du(I), await We(), be.now();
  }
  async function Ye() {
    if (!e(d)) return;
    b(O, !0);
    const P = e(d).at === "end" ? void 0 : 0, ce = await Ne(() => Wt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(xe).id} ${e(xe).title}`
      },
      P
    ));
    b(O, !1), ce && (b(d, null), b(u, null), await _e());
  }
  async function Ge() {
    const P = e(lt);
    if (!P.length) {
      et();
      return;
    }
    b(O, !0);
    for (const ce of P)
      if (!await Ne(() => Wt.addRule({
        column: ce.column,
        op: ce.op,
        value: ce.value,
        decision: "exclude",
        note: `screen ${e(xe).id} ${e(xe).title}`
      }))) break;
    b(O, !1), et(), b(d, null), b(u, null), await _e();
  }
  async function at(P) {
    if (!P || hi(e(ct), P)) return;
    b(O, !0);
    const ce = await Ne(() => Wt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(xe).id} ${e(xe).title}`
    }));
    b(O, !1), ce && await _e();
  }
  const ht = (P) => at(Xu(P.p ?? "")), kt = (P) => at(P.key);
  async function St(P) {
    b(O, !0), await Ne(() => Wt.deleteRule(P.id)), b(O, !1), await _e();
  }
  async function _t(P, ce) {
    b(O, !0), await Ne(() => Wt.moveRule(P.id, ce)), b(O, !1), await _e();
  }
  async function dt() {
    await Ne(async () => {
      b(R, await Wt.facets(), !0);
    });
  }
  async function wt(P, ce) {
    const Oe = await Ne(() => Wt.override(P.s, ce));
    return Oe ? (b(S, !0), be(), Oe.decision) : P.o ?? null;
  }
  let vt = /* @__PURE__ */ $(null);
  const pt = 15e3;
  let qt = !1;
  const Ht = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Gt = vn && om() && (Ht || navigator.serviceWorker.controller) ? lm({
    onState: (P) => b(vt, P, !0),
    onSaid: Dt,
    views: un
  }) : null;
  function un() {
    const P = _l(e(ie)), ce = (Oe) => ({
      sort: Oe,
      ...e(R)?.mix?.sorts.includes(Oe) && { mix: Qi(Zi(e(ge), e(R).mix.groups)) }
    });
    return [
      () => Ol("/api/facets"),
      ...[
        { ...ce("newest"), ...P },
        { ...ce("oldest"), ...P },
        { ...ce("best"), ...P },
        ...e(ie).on ? [ce("newest")] : []
      ].map((Oe) => (gt) => Ol("/api/photos", $t(Oe, gt)))
    ];
  }
  function Dt({ signedOut: P, released: ce, changed: Oe }) {
    P ? location.replace("/login") : ce && performance.now() < pt && !e(U) && !e(Me) && !e(De) && !e(ne) && !window.scrollY ? location.reload() : Oe && (qt = !0, rn());
  }
  async function rn() {
    !qt || e(U) || (qt = !1, e(ne) && e(Z)?.refresh(), e(ye)?.refresh(), b(R, await Wt.facets().catch(() => null) ?? e(R), !0));
  }
  At(() => {
    e(U) || mn(rn);
  });
  let Dn = !1;
  At(() => {
    Dn || !Gt || !e(R) || e(H).total === null || (Dn = !0, Gt.start(Ht).catch(() => {
    }));
  });
  async function xn() {
    Gt?.halt(), await Ne(Wt.signOut) === null && Gt?.resume();
  }
  const $t = (P, ce) => ({ limit: ce ? 1e3 : 200, ...P, ...ce || {} });
  async function Fn(P) {
    if (e(o) !== "grid") return Wt.page(e(d), P);
    const ce = e(Ee), Oe = await Fe(Wt.photos($t(e(Je), P)));
    return e(fe).length && ce === e(Ee) && b(fe, m0(e(fe), Oe.photos.map(Xr)), !0), Oe;
  }
  const Ma = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function aa(P, ce, Oe, gt = !1) {
    if (e(o) === "grid") {
      if (e(De) && !e(ne)) {
        if (gt && e(Re) !== null) {
          const Rt = e(Z)?.itemsBetween(e(Re), Oe) ?? [];
          b(fe, vl(e(fe), Rt.map(Xr), !ga(P)), !0);
        } else
          b(fe, fc(e(fe), Xr(P)), !0);
        b(Re, Oe, !0);
        return;
      }
      va(P, ce, Oe);
      return;
    }
    Ne(() => Wt.revealOrigin(P.id));
  }
  function va(P, ce, Oe) {
    b(
      U,
      {
        name: P.k ?? null,
        frames: Ma(P),
        cover: P.id,
        origin: ce && Lb(ce),
        prints: ce ? Nb(ce) : /* @__PURE__ */ new Map(),
        at: Oe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ga = (P) => e(fe).some((ce) => ce.key === Fo(P));
  function mr(P, ce) {
    se = {
      from: e(fe),
      adding: P === null || !ga(P)
    }, ce !== null && b(Re, ce, !0);
  }
  function zn(P) {
    b(fe, vl(se.from, P.map(Xr), se.adding), !0);
  }
  function rr() {
    se = null;
  }
  function Ha() {
    b(fe, [], !0), b(Re, null);
  }
  function ra() {
    const P = e(fe);
    Ha(), !(P.length < 2) && nt("Selection cleared", {
      undo: () => {
        b(De, !0), b(fe, P, !0);
      }
    });
  }
  function B(P, ce) {
    b(De, !0), b(fe, fc(e(fe), Xr(P)), !0), b(Re, ce, !0);
  }
  async function Be(P, ce = !1) {
    const Oe = e(Ee), { from: gt, items: Rt } = await e(Z)?.dayAround(P) ?? { from: P, items: [] };
    !Rt.length || Oe !== e(Ee) || (b(De, !0), b(fe, vl(e(fe), Rt.map(Xr), ce || !Rt.every(ga)), !0), b(Re, gt, !0));
  }
  function Qe(P, ce) {
    e(De) ? Be(ce) : P && xr({ day: P }, ce);
  }
  const Lt = /* @__PURE__ */ Y(() => e(U) !== null && wl(e(U).at, -1, e(de).count, e(de).exhausted) !== null), en = /* @__PURE__ */ Y(() => e(U) !== null && wl(e(U).at, 1, e(de).count, e(de).exhausted) !== null), Jt = 120;
  let pn = !1, pa = 0;
  async function Ea(P, ce = !1) {
    const Oe = performance.now();
    if (!e(U) || pn || ce && Oe - pa < Jt) return;
    const gt = wl(e(U).at, P, e(de).count, e(de).exhausted);
    if (gt !== null) {
      pa = Oe, pn = !0;
      try {
        const Rt = await e(ye)?.walkTo(gt);
        if (!Rt || !e(U)) return;
        va(Rt.item, Rt.tile, gt), e(U).still = !0;
      } finally {
        pn = !1;
      }
    }
  }
  At(() => {
    const P = e(U)?.at;
    if (P === void 0 || vn && !e(U).still) return;
    const ce = setTimeout(
      () => {
        for (const Oe of [P + 1, P - 1]) {
          const gt = Oe >= 0 && Oe < e(de).count ? e(ye)?.tileAt(Oe)?.item : null;
          gt && !(vn && gt.m) && (new Image().src = zo(gt.s));
        }
      },
      200
    );
    return () => clearTimeout(ce);
  });
  async function br() {
    const P = e(U)?.at ?? null;
    b(U, null), await gr(), P !== null && e(ye)?.focusTile(P);
  }
  function Jn(P) {
    Ne(() => Wt.revealPhoto(P.id));
  }
  let Zt = /* @__PURE__ */ $(!1);
  const sn = (P) => jn(() => Wt.fixStack(P));
  async function jn(P) {
    if (e(Zt)) return !1;
    b(Zt, !0);
    try {
      return await Ne(async () => (await P(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(Z)?.refresh(), await e(ye)?.refresh(), !0) : !1;
    } finally {
      b(Zt, !1);
    }
  }
  async function sr(P, ce) {
    const { frames: Oe, cover: gt, taken: Rt } = e(U), tn = P === "cover" ? gm(Oe, ce) : P === "remove" ? pm(ce) : mm(Oe, Rt);
    if (!await sn(tn)) return;
    nt(P === "reset" && Oe.length === 1 ? "Put back in its stack" : _s[P]);
    const nn = P === "remove" ? Oe.filter((Kt) => Kt.id !== ce.id) : Oe, Xt = P === "cover" ? ce : nn.find((Kt) => Kt.id === gt) ?? nn[0];
    await _r(Xt) && (e(U).taken = P === "remove" ? [...Rt, ce.s] : P === "reset" ? [] : Rt);
  }
  async function _r(P) {
    if (!e(U)) return !1;
    const ce = P ? await e(ye)?.indexOf(P.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (ce < 0)
      return b(U, null), !1;
    const { item: Oe, tile: gt } = e(ye).tileAt(ce);
    return va(Oe, gt, ce), e(U).still = !0, !0;
  }
  const _s = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Ta = "out", Bn = /* @__PURE__ */ Y(() => e(D).kind?.includes(Ta) ?? !1);
  async function Nn(P, ce) {
    if (!await jn(() => Wt.takeOut(P, ce))) return !1;
    nt(`${mt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${ce ? "taken out" : "put back"}`, { undo: () => Nn(P, !ce) }), await He();
    const Oe = e(R)?.dimensions.find((gt) => gt.name === "kind")?.options ?? [];
    return e(Bn) && !Oe.some((gt) => gt.value === Ta) && Ze("kind", []), !0;
  }
  async function wr() {
    await Nn(e(fe).flatMap((P) => P.shas), !e(Bn)) && Ha();
  }
  async function ro(P) {
    const { frames: ce, cover: Oe } = e(U);
    if (!await Nn([P.s], !e(Bn))) return;
    const gt = ce.filter((Rt) => Rt.id !== P.id);
    await _r(gt.find((Rt) => Rt.id === Oe) ?? gt[0]);
  }
  async function so() {
    const [P] = e(fe)[0].ids, { photos: ce } = e(Ke);
    if (!await sn(vm(e(fe)))) return;
    Ha(), nt(`Stacked ${mt(ce)} photos`);
    const Oe = await e(Z)?.indexOf(P) ?? -1;
    Oe >= 0 && e(Z).flash(Oe);
  }
  function Qt(P, ce, Oe, gt, Rt) {
    b(Me, { item: P, tile: ce, at: Oe, x: gt, y: Rt }, !0);
  }
  function or() {
    const P = e(Me)?.at ?? null;
    b(Me, null), P !== null && e(ye)?.focusTile(P);
  }
  function Zn({ item: P, tile: ce, at: Oe }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => va(P, ce, Oe)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => xr({ photo: P.id }, Oe)
        }
      ],
      ...vn ? [] : [{ label: "Show in folder", run: () => Jn(P) }],
      ...e(ne) ? [] : [
        {
          label: ga(P) ? "Deselect" : "Select",
          run: () => B(P, Oe)
        }
      ],
      ...e(De) && !e(ne) && e(G) && e(re) !== "off" ? [{ label: "Select whole day", run: () => Be(Oe, !0) }] : []
    ];
  }
  const jr = (P) => Wt.day({ photo: P, ...e(Ue) }).catch(() => null), yr = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ws(P, ce) {
    const Oe = await Ne(() => Wt.day({ ...P, ...e(Ue) }), ce);
    return Oe && !Oe.day && nt("That photo has no date, so it is not in any day"), Oe?.day ? Oe : null;
  }
  let lr = null;
  async function xr(P, ce) {
    const Oe = await ws(P, () => xr(P, ce));
    if (!Oe || e(ne)) return;
    const gt = P.photo ?? null;
    b(U, null), lr = ce, e(
      Z
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: gt, entered: !0 }, "", yr(Oe.day)), b(ne, { ...Oe, photo: gt }, !0);
  }
  async function Br(P) {
    const ce = await ws({ day: P }, () => Br(P));
    !ce || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", yr(ce.day)), b(ne, { ...ce, photo: null }, !0));
  }
  function Aa() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", yr(null)), ys();
  }
  async function ys() {
    b(U, null), b(Me, null), e(ne) && (b(ne, null), await gr(), lr !== null && e(Z)?.flash(lr), lr = null);
  }
  async function Hr() {
    const P = new URLSearchParams(location.search).get("day"), ce = P ? await ws({ day: P }, Hr) : null;
    if (!ce) {
      ys();
      return;
    }
    b(U, null), b(Me, null), b(ne, { ...ce, photo: history.state?.photo ?? null }, !0);
  }
  cn(Hr), At(() => {
    const P = e(ne)?.photo, ce = e(ee);
    !P || !ce || mn(async () => {
      const Oe = await ce.indexOf(P);
      Oe < 0 || e(ne)?.photo !== P || (await ce.walkTo(Oe), ce.flash(Oe));
    });
  });
  const xs = (P) => Fe(Wt.photos({ limit: 500, ...e(ot), ...P || {} }));
  async function Zo() {
    const { photos: P } = e(Ke);
    try {
      await navigator.clipboard.writeText(y0(
        {
          stacking: e(ie),
          sort: e(W),
          filters: e(D)
        },
        e(fe)
      )), nt(`Copied the ${P === 1 ? "id" : "ids"} of ${mt(P)} ${P === 1 ? "photo" : "photos"}`);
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
  function qr(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(U) || e(Me) || document.querySelector(".popover") || (e(ne) ? Aa() : e(fe).length ? ra() : b(De, !1));
  }
  At(() => {
    document.title = e(ne) ? `${Qa(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var ks = W_();
  Tt("popstate", an, Hr), Tt("keydown", an, qr, !0);
  var Ss = $e(ks);
  {
    var Ms = (P) => {
      var ce = S_(), Oe = f(ce);
      {
        var gt = (nn) => {
          var Xt = x_();
          y(nn, Xt);
        }, Rt = (nn) => {
          var Xt = k_(), Kt = $e(Xt), Vt = f(Kt), Ra = p(Kt, 2);
          F(() => j(Vt, e(Se).text)), V("click", Ra, Ce), y(nn, Xt);
        };
        X(Oe, (nn) => {
          e(Se).soon ? nn(gt) : nn(Rt, -1);
        });
      }
      var tn = p(Oe, 2);
      V("click", tn, xn), y(P, ce);
    }, oo = (P) => {
      var ce = Gn(), Oe = $e(ce);
      {
        let gt = /* @__PURE__ */ Y(() => e(G) ? e(re) : null), Rt = /* @__PURE__ */ Y(() => !vn && e(ie).on && e(fe).length > 1 ? so : null), tn = /* @__PURE__ */ Y(() => Di ? wr : null), nn = /* @__PURE__ */ Y(() => vn ? xn : null);
        $f(Oe, () => e(s), (Xt, Kt) => {
          Kt(Xt, {
            get facets() {
              return e(R);
            },
            get filters() {
              return e(D);
            },
            get sort() {
              return e(W);
            },
            get dates() {
              return e(gt);
            },
            get stacking() {
              return e(ie);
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
              return e(ne);
            },
            onday: Br,
            onleaveday: Aa,
            get selecting() {
              return e(De);
            },
            get selectedTally() {
              return e(Ke);
            },
            onfilter: Ze,
            onsort: (Vt) => b(W, Vt, !0),
            get mixes() {
              return e(te);
            },
            get mix() {
              return e(ge);
            },
            onmix: (Vt) => b(ge, Xg(Vt), !0),
            ondates: (Vt) => b(re, Ph(Vt), !0),
            onstack: (Vt) => b(ie, Ic(Vt), !0),
            get size() {
              return e(me);
            },
            onzoom: (Vt) => b(me, Tp(Vt), !0),
            onclear: () => b(D, {}, !0),
            onselecting: (Vt) => {
              b(De, Vt, !0), Vt || ra();
            },
            oncopy: Zo,
            get onstackthese() {
              return e(Rt);
            },
            get ontakeout() {
              return e(tn);
            },
            get seeingOut() {
              return e(Bn);
            },
            get fixing() {
              return e(Zt);
            },
            ondeselect: ra,
            ontriage: () => b(o, "triage"),
            get onsignout() {
              return e(nn);
            },
            get keeping() {
              return e(vt);
            },
            onkeep: (Vt) => Gt.keep(Vt),
            onlookkeep: () => Gt.look()
          });
        });
      }
      y(P, ce);
    };
    X(Ss, (P) => {
      e(Se) ? P(Ms) : e(o) === "grid" && P(oo, 1);
    });
  }
  var Es = p(Ss, 2);
  {
    var Qo = (P) => {
      y_(P, {});
    };
    X(Es, (P) => {
      a && P(Qo);
    });
  }
  var Yr = p(Es, 2);
  let Ts;
  var w = f(Yr);
  {
    var T = (P) => {
      var ce = C_(), Oe = f(ce), gt = p(Oe, 4);
      yt(gt, 21, () => Xi, _a, (dn, Tn, za) => {
        var on = M_();
        let Wn;
        var ma = f(on), qa = f(ma), An = p(ma, 1, !0);
        F(() => {
          Wn = Ve(on, 1, "nav svelte-1n46o8q", null, Wn, { on: za === e(l) }), ue(on, "aria-current", za === e(l) ? "page" : void 0), j(qa, e(Tn).id), j(An, e(Tn).title);
        }), V("click", on, () => b(l, za, !0)), y(dn, on);
      });
      var Rt = p(gt, 2);
      {
        var tn = (dn) => {
          var Tn = E_(), za = f(Tn);
          F(() => j(za, e(xe).picker)), y(dn, Tn);
        };
        X(Rt, (dn) => {
          e(xe).picker && dn(tn);
        });
      }
      var nn = p(Rt, 2);
      {
        var Xt = (dn) => {
          var Tn = O_(), za = $e(Tn);
          {
            var on = (An) => {
              var Hn = P_(), qn = f(Hn);
              {
                var ba = (Ca) => {
                  var La = T_(), Yn = $e(La), Na = /* @__PURE__ */ Y(() => oe.bind(null, !0)), Ps = p(Yn, 2), zs = f(Ps);
                  F(() => j(zs, `in ${e(i) ?? ""}`)), V("click", Yn, function(...Os) {
                    e(Na)?.apply(this, Os);
                  }), y(Ca, La);
                }, Oa = (Ca) => {
                  var La = R_(), Yn = $e(La), Na = f(Yn), Ps = p(Yn, 2);
                  {
                    var zs = (Os) => {
                      var yd = A_();
                      y(Os, yd);
                    };
                    X(Ps, (Os) => {
                      e(c)[0]?.scope === "whole inventory" && Os(zs);
                    });
                  }
                  F(() => j(Na, e(xe).relive)), V("click", Yn, () => We(!0)), y(Ca, La);
                };
                X(qn, (Ca) => {
                  e(xe).drill && e(i) ? Ca(ba) : Ca(Oa, -1);
                });
              }
              y(An, Hn);
            };
            X(za, (An) => {
              (e(xe).drill && e(i) || e(xe).relive) && An(on);
            });
          }
          var Wn = p(za, 2);
          {
            var ma = (An) => {
              var Hn = z_();
              y(An, Hn);
            };
            X(Wn, (An) => {
              e(C) && An(ma);
            });
          }
          var qa = p(Wn, 2);
          {
            let An = /* @__PURE__ */ Y(() => e(g)?.rules ?? []);
            Jb(qa, {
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
                return e(v);
              },
              get rules() {
                return e(An);
              },
              get picked() {
                return e(u);
              },
              onpick: ft,
              oncheck: ze
            });
          }
          y(dn, Tn);
        };
        X(nn, (dn) => {
          e(Xe) && dn(Xt);
        });
      }
      var Kt = p(nn, 2);
      {
        var Vt = (dn) => {
          f_(dn, {
            get root() {
              return hs;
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
              return e(O);
            },
            onload: (Tn) => Ne(() => Wt.tree(Tn)),
            onpick: ft,
            onexclude: kt
          });
        };
        X(Kt, (dn) => {
          e(xe).tree && dn(Vt);
        });
      }
      var Ra = p(Kt, 2);
      {
        let dn = /* @__PURE__ */ Y(() => e(g)?.rules ?? []), Tn = /* @__PURE__ */ Y(() => e(g)?.unmatched ?? null);
        p0(Ra, {
          get rules() {
            return e(dn);
          },
          get unmatched() {
            return e(Tn);
          },
          get busy() {
            return e(O);
          },
          ondelete: St,
          onmove: _t
        });
      }
      var Pa = p(Ra, 2);
      l0(Pa, { oncomplete: dt }), V("click", Oe, () => b(o, "grid")), y(P, ce);
    };
    X(w, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var L = p(w, 2), q = f(L);
  {
    var J = (P) => {
      var ce = j_(), Oe = $e(ce), gt = f(Oe), Rt = p(Oe, 2), tn = f(Rt), nn = p(Rt, 2);
      zg(nn, {
        get counts() {
          return e(g);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(_);
        },
        get stale() {
          return e(S);
        },
        get busy() {
          return e(M);
        },
        onfiles: Ie
      });
      var Xt = p(nn, 2);
      {
        var Kt = (on) => {
          Jm(on, {});
        };
        X(Xt, (on) => {
          e(xe).name === "dimensions" && on(Kt);
        });
      }
      var Vt = p(Xt, 2);
      {
        var Ra = (on) => {
          var Wn = L_(), ma = f(Wn), qa = f(ma), An = p(ma, 2), Hn = f(An);
          {
            var qn = (Yn) => {
              var Na = ln("Already excluded.");
              y(Yn, Na);
            }, ba = (Yn) => {
              var Na = ln();
              F(
                (Ps, zs) => j(Na, `Saves ${Ps ?? ""} exclude ${e(lt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${zs ?? ""}`),
                [
                  () => mt(e(lt).length),
                  () => e(lt).length < e(v).size ? ` ${mt(e(v).size - e(lt).length)} already excluded.` : ""
                ]
              ), y(Yn, Na);
            };
            X(Hn, (Yn) => {
              e(lt).length ? Yn(ba, -1) : Yn(qn);
            });
          }
          var Oa = p(An, 2), Ca = f(Oa), La = p(Oa, 2);
          F(
            (Yn, Na) => {
              j(qa, `${Yn ?? ""} ticked`), Oa.disabled = e(O) || !e(lt).length, j(Ca, Na), La.disabled = e(O);
            },
            [
              () => mt(e(v).size),
              () => e(O) ? "Saving…" : `Exclude ${mt(e(lt).length)}`
            ]
          ), V("click", Oa, Ge), V("click", La, et), y(on, Wn);
        };
        X(Vt, (on) => {
          e(v).size && on(Ra);
        });
      }
      var Pa = p(Vt, 2);
      {
        let on = /* @__PURE__ */ Y(() => e(k) === e(d) ? e(g) : null);
        d0(Pa, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(xe);
          },
          get saving() {
            return e(O);
          },
          get counts() {
            return e(on);
          },
          get busy() {
            return e(M);
          },
          onedit: bt,
          onconfirm: Ye,
          onclear: oe
        });
      }
      var dn = p(Pa, 2);
      {
        var Tn = (on) => {
          var Wn = N_(), ma = f(Wn), qa = f(ma);
          {
            var An = (qn) => {
              var ba = ln("No kept files match.");
              y(qn, ba);
            }, Hn = (qn) => {
              var ba = ln();
              F((Oa) => j(ba, `${Oa ?? ""} files${e(H).loading ? " · loading…" : ""}`), [() => mt(e(H).total ?? e(H).count)]), y(qn, ba);
            };
            X(qa, (qn) => {
              e(H).exhausted && !e(H).count ? qn(An) : qn(Hn, -1);
            });
          }
          y(on, Wn);
        }, za = (on) => {
          var Wn = F_(), ma = f(Wn);
          {
            var qa = (Hn) => {
              var qn = I_();
              y(Hn, qn);
            }, An = (Hn) => {
              var qn = D_(), ba = $e(qn), Oa = f(ba), Ca = p(ba, 2), La = f(Ca);
              F(() => {
                j(Oa, `${e(xe).prompt ?? ""} on the left`), j(La, `Its files appear here${e(xe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Hn, qn);
            };
            X(ma, (Hn) => {
              e(xe).sheet === !1 ? Hn(qa) : Hn(An, -1);
            });
          }
          y(on, Wn);
        };
        X(dn, (on) => {
          e(Ae) ? on(Tn) : on(za, -1);
        });
      }
      F(() => {
        j(gt, e(xe).title), j(tn, e(xe).blurb);
      }), y(P, ce);
    };
    X(q, (P) => {
      e(o) === "triage" && P(J);
    });
  }
  var pe = p(q, 2);
  {
    var ke = (P) => {
      var ce = Gn(), Oe = $e(ce);
      Xs(Oe, () => e(o), (gt) => {
        {
          let Rt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(he) : ""), tn = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), nn = /* @__PURE__ */ Y(() => e(o) === "triage"), Xt = /* @__PURE__ */ Y(() => e(o) === "grid" && e(De)), Kt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(xt) : "plain"), Vt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(me) : void 0), Ra = /* @__PURE__ */ Y(() => !e(ne)), Pa = /* @__PURE__ */ Y(() => e(o) === "grid" && e(G) ? e(W) : null), dn = /* @__PURE__ */ Y(() => e(o) === "grid" ? Qt : null);
          Ln(
            Lc(gt, {
              get key() {
                return e(Pe);
              },
              get grouped() {
                return e(Rt);
              },
              fetchPage: Fn,
              get total() {
                return e(tn);
              },
              get triage() {
                return e(nn);
              },
              get excludedDirs() {
                return e(ct);
              },
              get selecting() {
                return e(Xt);
              },
              get selectedKeys() {
                return e(Le);
              },
              get look() {
                return e(Kt);
              },
              get tall() {
                return e(Vt);
              },
              get active() {
                return e(Ra);
              },
              get dated() {
                return e(Pa);
              },
              get dates() {
                return e(re);
              },
              onDay: Qe,
              get onMenu() {
                return e(dn);
              },
              onActivate: aa,
              onOverride: wt,
              onExcludeFolder: ht,
              onSweepStart: mr,
              onSweepMove: zn,
              onSweepEnd: rr,
              onState: (Tn) => b(H, { ...e(H), ...K(Tn) }, !0)
            }),
            (Tn) => b(Z, Tn, !0),
            () => e(Z)
          );
        }
      }), y(P, ce);
    };
    X(pe, (P) => {
      (e(Ae) || e(o) === "grid") && P(ke);
    });
  }
  var je = p(pe, 2);
  {
    var it = (P) => {
      var ce = U_(), Oe = f(ce);
      {
        var gt = (Xt) => {
          var Kt = B_(), Vt = p($e(Kt), 2);
          V("click", Vt, Aa), y(Xt, Kt);
        }, Rt = (Xt) => {
          var Kt = H_(), Vt = p($e(Kt), 2);
          V("click", Vt, () => b(D, {}, !0)), y(Xt, Kt);
        }, tn = /* @__PURE__ */ Y(() => Object.values(e(D)).some((Xt) => Xt.length)), nn = (Xt) => {
          var Kt = Y_(), Vt = p($e(Kt), 2);
          {
            var Ra = (Pa) => {
              var dn = q_();
              V("click", dn, () => location.assign("/add")), y(Pa, dn);
            };
            X(Vt, (Pa) => {
              vn || Pa(Ra);
            });
          }
          y(Xt, Kt);
        };
        X(Oe, (Xt) => {
          e(ne) ? Xt(gt) : e(tn) ? Xt(Rt, 1) : Xt(nn, -1);
        });
      }
      y(P, ce);
    };
    X(je, (P) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && P(it);
    });
  }
  var rt = p(je, 2);
  {
    var Et = (P) => {
      {
        let ce = /* @__PURE__ */ Y(() => JSON.stringify(e(tt)));
        Ln(
          Lc(P, {
            get key() {
              return e(ce);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: xs,
            get look() {
              return e(xt);
            },
            get tall() {
              return e(me);
            },
            onMenu: Qt,
            onActivate: aa,
            onState: (Oe) => b(we, { ...e(we), ...K(Oe) }, !0)
          }),
          (Oe) => b(ee, Oe, !0),
          () => e(ee)
        );
      }
    };
    X(rt, (P) => {
      e(ne) && P(Et);
    });
  }
  var Yt = p(Yr, 2);
  {
    var Qn = (P) => {
      {
        let ce = /* @__PURE__ */ Y(() => vn ? null : e(U).name), Oe = /* @__PURE__ */ Y(() => e(ne) ? null : (tn) => xr({ photo: tn }, e(U).at)), gt = /* @__PURE__ */ Y(() => vn ? null : Jn), Rt = /* @__PURE__ */ Y(() => Di ? ro : null);
        Wm(P, {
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
            return e(Zt);
          },
          onfix: sr,
          caption: jr,
          get onsameday() {
            return e(Oe);
          },
          get back() {
            return e(Lt);
          },
          get forward() {
            return e(en);
          },
          onstep: Ea,
          get onreveal() {
            return e(gt);
          },
          get ontakeout() {
            return e(Rt);
          },
          get seeingOut() {
            return e(Bn);
          },
          onclose: br
        });
      }
    };
    X(Yt, (P) => {
      e(U) && P(Qn);
    });
  }
  var $n = p(Yt, 2);
  {
    var Ut = (P) => {
      {
        let ce = /* @__PURE__ */ Y(() => Zn(e(Me)));
        ci(P, {
          get x() {
            return e(Me).x;
          },
          get y() {
            return e(Me).y;
          },
          get items() {
            return e(ce);
          },
          onclose: or
        });
      }
    };
    X($n, (P) => {
      e(Me) && P(Ut);
    });
  }
  var En = p($n, 2);
  let As;
  var Rs = f(En);
  {
    var bd = (P) => {
      {
        let ce = /* @__PURE__ */ Y(() => e(A)?.text), Oe = /* @__PURE__ */ Y(() => e(A)?.retries.size ? { label: "Try again", run: le } : null);
        Dc(P, {
          error: !0,
          get text() {
            return e(ce);
          },
          get action() {
            return e(Oe);
          },
          onclose: () => b(A, null)
        });
      }
    };
    X(Rs, (P) => {
      e(A) && P(bd);
    });
  }
  var _d = p(Rs, 2);
  {
    var wd = (P) => {
      var ce = Gn(), Oe = $e(ce);
      Xs(Oe, () => e(N), (gt) => {
        {
          let Rt = /* @__PURE__ */ Y(() => e(N)?.text), tn = /* @__PURE__ */ Y(() => e(N)?.undo ? { label: "Undo", run: e(N).undo } : null);
          Dc(gt, {
            get text() {
              return e(Rt);
            },
            get action() {
              return e(tn);
            },
            onclose: () => b(N, null)
          });
        }
      }), y(P, ce);
    };
    X(_d, (P) => {
      e(N) && P(wd);
    });
  }
  F(() => {
    Ts = Ve(Yr, 1, "shell", null, Ts, { bare: e(o) === "grid" }), As = Ve(En, 1, "status", null, As, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(De) && !e(ne))
    });
  }), y(t, ks), zt();
}
Nt(["click"]);
const po = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Fc(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function G_(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function jc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function X_(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const V_ = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, Bc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var J_ = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), Z_ = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), Q_ = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), $_ = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), ew = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), tw = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), nw = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), aw = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), rw = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), sw = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), ow = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), lw = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), iw = /* @__PURE__ */ E("<button><!> <!></button>"), cw = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), uw = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), dw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), fw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), hw = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), vw = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), gw = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function pw(t, n) {
  Pt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ $((() => {
    const he = new URLSearchParams(location.search).get("list");
    return po.find((ve) => ve.list === he) ?? po[0];
  })()), o = /* @__PURE__ */ $([]), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(""), d = null, v = /* @__PURE__ */ $(null), h = 0, g = /* @__PURE__ */ $(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, m = /* @__PURE__ */ $(!1), _ = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $([]), M = /* @__PURE__ */ $(""), O = /* @__PURE__ */ $(
    null
    // `{x, y, s}`
  );
  const C = /* @__PURE__ */ Y(() => e(_) || e(s).list === "rules");
  async function H(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const ve = he ? h : ++h;
    b(c, !0), b(u, "");
    try {
      const Pe = await Wt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (ve !== h) return;
      b(o, he ? [...e(o), ...Pe.photos] : Pe.photos), b(l, Pe.next), Pe.counts && b(i, Pe.counts);
    } catch (Pe) {
      ve === h && b(u, Pe.message, !0);
    } finally {
      ve === h && b(c, !1);
    }
  }
  function A(he) {
    history.replaceState(null, "", he === po[0] ? "/out" : `/out?list=${he.list}`), b(s, he), b(o, []), b(l, null), d = null, b(S, []), D(), scrollTo(0, 0), H();
  }
  async function z(he, ve) {
    D();
    const Pe = he.shiftKey ? d : null;
    if (e(C)) {
      b(S, G_(e(S), Fc(e(o), ve, Pe))), d = ve;
      return;
    }
    const Ee = Pe === null ? !e(o)[ve].hidden : e(o)[Pe].hidden, lt = Fc(e(o), ve, Pe);
    d = ve;
    try {
      const ct = await Wt.hide(lt, Ee);
      b(o, X_(e(o), ct.photos, ct.hidden)), b(i, { ...e(i), marked: ct.marked }), b(u, "");
    } catch (ct) {
      b(u, ct.message, !0);
    }
  }
  async function N(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), b(M, he.length === 1 ? "ID copied" : `${mt(he.length)} IDs copied`, !0), setTimeout(() => b(M, ""), 2e3);
    } catch (ve) {
      b(u, ve.message, !0);
    }
  }
  function I(he) {
    b(_, he, !0), b(S, []), d = null;
  }
  function x() {
    b(m, !1), D();
  }
  function R(he, ve) {
    if (he.pointerType !== "mouse" || ve.hidden && !e(m) || !ve.th) return;
    const Pe = he.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Ee = Pe.right + 540 < document.documentElement.clientWidth;
        b(g, {
          src: jc(ve, { large: !0, show: e(m) }),
          x: Ee ? Pe.right + 10 : Math.max(10, Pe.left - 530),
          y: Math.max(10, Math.min(Pe.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function D() {
    clearTimeout(k), b(g, null);
  }
  cn(() => (document.title = "Triaged out", H(), D)), At(() => {
    if (e(o), !e(v) || !e(l)) return;
    const he = new IntersectionObserver(([ve]) => ve.isIntersecting && H(!0), { rootMargin: "1200px" });
    return he.observe(e(v)), () => he.disconnect();
  });
  var W = gw();
  Tt("scroll", an, D), Tt("blur", an, x), Tt("visibilitychange", hu, () => document.hidden && x());
  var G = $e(W);
  Vo(G, { title: "Triaged out" });
  var ge = p(G, 2), te = f(ge), re = f(te);
  yt(re, 17, () => po, (he) => he.list, (he, ve) => {
    var Pe = Z_(), Ee = f(Pe), lt = p(Ee);
    {
      var ct = (Mt) => {
        var Q = J_(), le = f(Q);
        F((Ce) => j(le, Ce), [() => mt(e(i)[e(ve).list])]), y(Mt, Q);
      };
      X(lt, (Mt) => {
        e(i) && Mt(ct);
      });
    }
    F(() => {
      ue(Pe, "aria-pressed", e(ve) === e(s)), j(Ee, e(ve).title);
    }), V("click", Pe, () => A(e(ve))), y(he, Pe);
  });
  var ie = p(re, 2), me = f(ie);
  {
    var U = (he) => {
      var ve = Q_();
      F(() => ue(ve, "aria-pressed", e(_))), V("click", ve, () => I(!e(_))), y(he, ve);
    };
    X(me, (he) => {
      e(s).list !== "rules" && he(U);
    });
  }
  var Z = p(me, 2), ne = f(Z), ee = p(te, 2), we = f(ee), ye = p(we);
  {
    var de = (he) => {
      var ve = ln();
      F((Pe) => j(ve, `Another ${Pe ?? ""} have no preview to show.`), [() => mt(e(i).no_preview)]), y(he, ve);
    };
    X(ye, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(de);
    });
  }
  var Se = p(ee, 2);
  {
    var Me = (he) => {
      var ve = $_();
      y(he, ve);
    }, De = (he) => {
      var ve = ew();
      y(he, ve);
    };
    X(Se, (he) => {
      e(C) ? he(Me) : e(s).list === "picked" && he(De, 1);
    });
  }
  var fe = p(Se, 2);
  {
    var Re = (he) => {
      var ve = tw();
      y(he, ve);
    };
    X(fe, (he) => {
      e(m) && he(Re);
    });
  }
  var se = p(fe, 2);
  {
    var xe = (he) => {
      var ve = nw(), Pe = f(ve);
      F(() => j(Pe, `That did not work: ${e(u) ?? ""}`)), y(he, ve);
    };
    X(se, (he) => {
      e(u) && he(xe);
    });
  }
  var Xe = p(se, 2);
  yt(Xe, 23, () => e(o), (he) => he.s, (he, ve, Pe) => {
    var Ee = iw();
    let lt, ct;
    var Mt = f(Ee);
    {
      var Q = (Fe) => {
        var K = aw(), be = p(f(K), 2);
        {
          var Ie = (We) => {
            var qe = ln("Hidden from Claude");
            y(We, qe);
          };
          X(be, (We) => {
            e(s).list !== "rules" && We(Ie);
          });
        }
        y(Fe, K);
      }, le = (Fe) => {
        var K = sw(), be = $e(K), Ie = p(be, 2);
        {
          var We = (qe) => {
            var He = rw();
            y(qe, He);
          };
          X(Ie, (qe) => {
            e(ve).hidden && e(s).list !== "rules" && qe(We);
          });
        }
        F((qe) => ue(be, "src", qe), [() => jc(e(ve), { show: e(m) })]), y(Fe, K);
      }, Ce = (Fe) => {
        var K = ow(), be = f(K);
        F(() => j(be, e(ve).name ?? "No preview")), y(Fe, K);
      };
      X(Mt, (Fe) => {
        e(ve).hidden && !e(m) ? Fe(Q) : e(ve).th ? Fe(le, 1) : Fe(Ce, -1);
      });
    }
    var Ne = p(Mt, 2);
    {
      var nt = (Fe) => {
        var K = lw(), be = f(K);
        F((Ie) => j(be, Ie), [() => Bc(e(ve))]), y(Fe, K);
      }, ut = /* @__PURE__ */ Y(() => Bc(e(ve)));
      X(Ne, (Fe) => {
        e(ut) && Fe(nt);
      });
    }
    F(
      (Fe, K, be) => {
        lt = Ve(Ee, 1, "photo svelte-g686va", null, lt, Fe), ue(Ee, "aria-pressed", K), ue(Ee, "aria-label", `${e(ve).name ?? "Unnamed" ?? ""}${e(ve).hidden ? ", hidden from Claude" : ""}`), ue(Ee, "title", e(ve).name), ct = Bt(Ee, "", ct, be);
      },
      [
        () => ({
          hidden: e(ve).hidden,
          selected: e(S).includes(e(ve).s)
        }),
        () => e(C) ? e(S).includes(e(ve).s) : e(ve).hidden,
        () => ({
          "--shape": V_(e(ve)),
          "background-image": e(ve).hidden && !e(m) && e(ve).th ? `url(${ui(e(ve).th)})` : null
        })
      ]
    ), V("click", Ee, (Fe) => z(Fe, e(Pe))), Tt("pointerenter", Ee, (Fe) => R(Fe, e(ve))), Tt("pointerleave", Ee, D), V("contextmenu", Ee, (Fe) => {
      Fe.preventDefault(), D(), b(O, { x: Fe.clientX, y: Fe.clientY, s: e(ve).s });
    }), y(he, Ee);
  });
  var st = p(Xe, 2);
  {
    var Ae = (he) => {
      var ve = cw();
      y(he, ve);
    }, Te = (he) => {
      var ve = uw(), Pe = f(ve);
      F(() => j(Pe, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(he, ve);
    };
    X(st, (he) => {
      e(c) ? he(Ae) : !e(o).length && !e(u) && he(Te, 1);
    });
  }
  var Je = p(st, 2);
  Ln(Je, (he) => b(v, he), () => e(v));
  var Ue = p(ge, 2);
  {
    var tt = (he) => {
      var ve = Gn(), Pe = $e(ve);
      Xs(Pe, () => e(O), (Ee) => {
        {
          let lt = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ct) => () => N([ct]))(e(O).s)
            }
          ]);
          ci(Ee, {
            get x() {
              return e(O).x;
            },
            get y() {
              return e(O).y;
            },
            get items() {
              return e(lt);
            },
            onclose: () => b(O, null)
          });
        }
      }), y(he, ve);
    };
    X(Ue, (he) => {
      e(O) && he(tt);
    });
  }
  var ot = p(Ue, 2);
  {
    var xt = (he) => {
      var ve = hw(), Pe = f(ve);
      {
        var Ee = (ct) => {
          var Mt = dw(), Q = f(Mt);
          F(() => j(Q, e(M))), y(ct, Mt);
        }, lt = (ct) => {
          var Mt = fw(), Q = $e(Mt), le = f(Q), Ce = p(Q, 2), Ne = f(Ce), nt = p(Ce, 2);
          F(
            (ut) => {
              j(le, `${ut ?? ""} selected`), j(Ne, `Copy ${e(S).length === 1 ? "ID" : "IDs"}`);
            },
            [() => mt(e(S).length)]
          ), V("click", Ce, () => N(e(S))), V("click", nt, () => b(S, [])), y(ct, Mt);
        };
        X(Pe, (ct) => {
          e(M) ? ct(Ee) : ct(lt, -1);
        });
      }
      y(he, ve);
    };
    X(ot, (he) => {
      (e(S).length || e(M)) && he(xt);
    });
  }
  var Le = p(ot, 2);
  {
    var Ke = (he) => {
      var ve = vw();
      let Pe;
      F(() => {
        ue(ve, "src", e(g).src), Pe = Bt(ve, "", Pe, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), y(he, ve);
    };
    X(Le, (he) => {
      e(g) && he(Ke);
    });
  }
  F(() => {
    ue(Z, "aria-pressed", e(m)), j(ne, e(m) ? "Blur hidden photos" : "Show hidden photos"), j(we, `${e(s).about ?? ""} `);
  }), V("click", Z, () => e(m) ? x() : b(m, !0)), y(t, W), zt();
}
Nt(["click", "contextmenu"]);
var mw = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), bw = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), _w = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function pd(t, n) {
  Pt(n, !0);
  let a = ae(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = ae(n, "onpress", 3, () => {
  }), s = ae(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ $(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(k, m) {
    if (k.pointerType !== "mouse") return;
    const _ = k.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const S = _.right + 340 < document.documentElement.clientWidth;
        b(
          l,
          {
            s: m.s,
            x: S ? _.right + 10 : _.left - 330,
            y: Math.max(10, Math.min(_.top - 60, window.innerHeight - 340))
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
  At(() => () => clearTimeout(i));
  var d = _w();
  Tt("scroll", an, u);
  var v = $e(d);
  yt(v, 23, () => n.faces, (k) => k.id, (k, m, _) => {
    var S = mw();
    let M;
    var O = f(S);
    F(
      (C, H, A) => {
        ue(S, "aria-pressed", C), ue(S, "aria-label", `Face ${e(_) + 1}${H ?? ""}`), M = Ve(S, 1, "svelte-1v0n1ex", null, M, A), ue(O, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), V("click", S, () => r()(e(m))), Tt("pointerenter", S, (C) => c(C, e(m))), Tt("pointerleave", S, u), y(k, S);
  });
  var h = p(v, 2);
  {
    var g = (k) => {
      var m = bw();
      let _;
      F(
        (S) => {
          ue(m, "src", S), _ = Bt(m, "", _, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => $r(e(l).s)]
      ), y(k, m);
    };
    X(h, (k) => {
      e(l) && k(g);
    });
  }
  y(t, d), zt();
}
Nt(["click"]);
const Hc = 40;
function ww(t) {
  return {
    likely: t.filter((n) => n.friend && !n.animal),
    pets: t.filter((n) => n.friend && n.animal),
    others: t.filter((n) => !n.friend)
  };
}
const fr = (t) => t.trim().split(/\s+/).join(" ");
function yw(t, n, a, r) {
  return r.size ? { action: "name", name: fr(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: fr(t), grp: n.grp };
}
const xw = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function kw(t) {
  return xw.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function md(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Sw = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Mw = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Ew = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function qc(t, n) {
  Pt(n, !0);
  let a = ae(n, "busy", 3, !1), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ $(It(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      b(s, null), b(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      b(s, (await Wt.faces({ grp: n.group.grp })).faces, !0);
    } catch (A) {
      n.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), fr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(yw(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = Ew(), u = f(c);
  yt(u, 20, () => n.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var N = Sw();
    F(() => ue(N, "src", `/f/${z ?? ""}`)), y(A, N);
  });
  var d = p(u, 2), v = f(d), h = p(v, 2), g = p(d, 2), k = f(g), m = f(k), _ = p(k, 2), S = f(_), M = p(_, 2), O = f(M), C = p(g, 2);
  {
    var H = (A) => {
      var z = Mw(), N = f(z), I = f(N), x = p(N, 2);
      pd(x, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => b(o, md(e(o), R.id), !0)
      }), F((R) => j(I, R), [
        () => e(o).size ? `${mt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, z);
    };
    X(C, (A) => {
      e(s) && A(H);
    });
  }
  F(
    (A, z) => {
      ue(v, "placeholder", n.group.animal ? `Which ${n.group.animal} is this?` : "Who is this?"), ue(v, "aria-label", `Name of this ${n.group.animal ?? "person" ?? ""}, in ${n.group.photos ?? ""} photos`), h.disabled = A, j(m, `${z ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), ue(_, "aria-expanded", e(s) !== null), j(S, e(s) ? "Hide them" : "See them all"), M.disabled = a(), j(O, n.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !fr(e(r)),
      () => mt(n.group.photos)
    ]
  ), Tt("submit", d, i), Vs(v, () => e(r), (A) => b(r, A)), V("click", _, l), V("click", M, () => n.onanswer({ action: "nobody", grp: n.group.grp })), y(t, c), zt();
}
Nt(["click"]);
var Tw = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Aw = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Rw = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), Pw = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), zw = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Ow = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Cw = /* @__PURE__ */ E("<button> </button>"), Lw = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Nw = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Iw = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Dw(t, n) {
  Pt(n, !0);
  let a = ae(n, "busy", 3, !1), r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(It(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ $(""), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(!1);
  At(() => {
    n.version;
    const x = n.person.id;
    let R = !0;
    return Wt.faces({ person: x }).then(
      (D) => {
        if (!R) return;
        b(r, D.faces);
        const W = new Set(e(r).map((G) => G.id));
        b(s, new Set([...e(s)].filter((G) => W.has(G))), !0);
      },
      (D) => R && n.onfail(D)
    ), () => R = !1;
  });
  const c = /* @__PURE__ */ Y(() => kw(e(r) ?? [])), u = (x) => b(s, md(e(s), x.id), !0);
  async function d(x) {
    await n.onanswer(x) && (b(s, /* @__PURE__ */ new Set(), !0), b(o, ""));
  }
  async function v(x) {
    x.preventDefault();
    const R = fr(e(l));
    if (!R || R === n.person.name) return b(i, !1);
    const D = n.people.find((W) => W.id !== n.person.id && W.name.toLowerCase() === R.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${n.person.name} and ${D.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: R }) && b(i, !1);
  }
  function h() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const g = (x) => n.onanswer({ action: "yes", person: n.person.id, faces: x });
  var k = Iw(), m = $e(k), _ = f(m);
  {
    var S = (x) => {
      var R = Tw(), D = f(R);
      Gl(D);
      var W = p(D, 2), G = p(W, 2);
      F(() => W.disabled = a()), Tt("submit", R, v), Vs(D, () => e(l), (ge) => b(l, ge)), V("click", G, () => b(i, !1)), y(x, R);
    }, M = (x) => {
      var R = Aw(), D = $e(R), W = f(D), G = p(D, 2), ge = f(G), te = p(G, 2), re = p(te, 2);
      F(
        (ie) => {
          j(W, n.person.name), j(ge, `See ${ie ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), re.disabled = a();
        },
        [() => mt(n.person.photos)]
      ), V("click", G, () => location.assign(`/?person=${n.person.id}`)), V("click", te, () => (b(l, n.person.name, !0), b(i, !0))), V("click", re, h), y(x, R);
    };
    X(_, (x) => {
      e(i) ? x(S) : x(M, -1);
    });
  }
  var O = p(m, 2);
  {
    var C = (x) => {
      var R = Rw();
      y(x, R);
    }, H = (x) => {
      var R = Pw(), D = f(R);
      F(() => j(D, `No faces are ${n.person.name ?? ""}’s any more.`)), y(x, R);
    }, A = (x) => {
      var R = Ow(), D = $e(R);
      yt(D, 21, () => e(c), (ge) => ge.level, (ge, te) => {
        var re = zw(), ie = f(re), me = p(ie), U = f(me);
        F(
          (Z) => {
            j(ie, `${e(te).title ?? ""} `), j(U, Z);
          },
          [() => mt(e(te).faces.length)]
        ), V("click", re, () => document.getElementById(e(te).level)?.scrollIntoView({ behavior: "smooth" })), y(ge, re);
      });
      var W = p(D, 2), G = f(W);
      F(() => j(G, `Press the ones that are not ${n.person.name ?? ""}.`)), y(x, R);
    };
    X(O, (x) => {
      e(r) === null ? x(C) : e(c).length ? x(A, -1) : x(H, 1);
    });
  }
  var z = p(O, 2);
  yt(z, 17, () => e(c), (x) => x.level, (x, R) => {
    const D = /* @__PURE__ */ Y(() => e(R).faces.filter((ne) => !e(s).has(ne.id)).map((ne) => ne.id));
    var W = Lw(), G = f(W), ge = f(G), te = f(ge), re = p(ge, 2);
    {
      var ie = (ne) => {
        var ee = Cw(), we = f(ee);
        F(() => {
          ee.disabled = a() || !e(D).length, j(we, e(D).length < e(R).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", ee, () => g(e(D))), y(ne, ee);
      };
      X(re, (ne) => {
        e(R).level !== "said" && ne(ie);
      });
    }
    var me = p(G, 2), U = f(me), Z = p(me, 2);
    pd(Z, {
      get faces() {
        return e(R).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      ue(W, "id", e(R).level), j(te, e(R).title), j(U, e(R).about);
    }), y(x, W);
  });
  var N = p(z, 2);
  {
    var I = (x) => {
      var R = Nw(), D = f(R), W = f(D), G = p(D, 2), ge = f(G), te = p(G, 2), re = p(te, 2), ie = p(re, 2);
      F(
        (me, U) => {
          j(W, me), G.disabled = a(), j(ge, `Not ${n.person.name ?? ""}`), re.disabled = U;
        },
        [
          () => mt(e(s).size),
          () => a() || !fr(e(o))
        ]
      ), Tt("submit", R, (me) => {
        me.preventDefault(), fr(e(o)) && d({
          action: "name",
          name: fr(e(o)),
          faces: [...e(s)]
        });
      }), V("click", G, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), Vs(te, () => e(o), (me) => b(o, me)), V("click", ie, () => b(s, /* @__PURE__ */ new Set(), !0)), y(x, R);
    };
    X(N, (x) => {
      e(s).size && x(I);
    });
  }
  y(t, k), zt();
}
Nt(["click"]);
var Fw = /* @__PURE__ */ E("<option></option>"), jw = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), Bw = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Hw = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), qw = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Yw = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Uw = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Ww = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Kw = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Gw = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Xw = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Vw = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), Jw = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Zw = /* @__PURE__ */ E("<button>Show more</button>"), Qw = /* @__PURE__ */ E("<button> </button>"), $w = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), ey = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function ty(t, n) {
  Pt(n, !0);
  const a = 4;
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(""), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(It(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ $(It(Hc)), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(!1);
  const v = /* @__PURE__ */ Y(() => e(r)?.people.find((te) => te.id === e(i)) ?? null), h = /* @__PURE__ */ Y(() => ww(e(r)?.groups ?? [])), g = /* @__PURE__ */ Y(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = (te) => b(s, te.message, !0);
  let m = 0;
  async function _() {
    clearTimeout(m);
    try {
      b(r, await Wt.people()), du(l);
    } catch (te) {
      k(te);
    }
    e(r)?.matching && (m = setTimeout(_, 1200));
  }
  async function S(te) {
    if (e(o)) return !1;
    b(o, !0), b(s, "");
    try {
      const { person: re } = await Wt.name(te);
      return await _(), te.action === "rename" && M(re, !0), !0;
    } catch (re) {
      return k(re), !1;
    } finally {
      b(o, !1);
    }
  }
  function M(te, re = !1) {
    const ie = te ? `/people?who=${te}` : "/people";
    re ? history.replaceState(null, "", ie) : history.pushState(null, "", ie), b(i, te, !0), scrollTo(0, 0);
  }
  cn(() => (_(), () => clearTimeout(m))), At(() => {
    document.title = e(v) ? `${e(v).name} · People` : "People";
  });
  var O = ey();
  Tt("popstate", an, () => b(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var C = $e(O);
  Vo(C, { title: "People" });
  var H = p(C, 2);
  yt(H, 21, () => e(r)?.people ?? [], (te) => te.id, (te, re) => {
    var ie = Fw(), me = {};
    F(() => {
      me !== (me = e(re).name) && (ie.value = (ie.__value = e(re).name) ?? "");
    }), y(te, ie);
  });
  var A = p(H, 2), z = f(A);
  {
    var N = (te) => {
      var re = jw(), ie = f(re);
      F(() => j(ie, `That did not work: ${e(s) ?? ""}`)), y(te, re);
    };
    X(z, (te) => {
      e(s) && te(N);
    });
  }
  var I = p(z, 2);
  {
    var x = (te) => {
      var re = Bw();
      y(te, re);
    };
    X(I, (te) => {
      e(r)?.failed && te(x);
    });
  }
  var R = p(I, 2);
  {
    var D = (te) => {
      var re = Gn(), ie = $e(re);
      {
        var me = (U) => {
          var Z = Hw();
          y(U, Z);
        };
        X(ie, (U) => {
          e(s) || U(me);
        });
      }
      y(te, re);
    }, W = (te) => {
      var re = qw();
      y(te, re);
    }, G = (te) => {
      var re = Yw(), ie = $e(re), me = p(ie, 2);
      Xs(me, () => e(v).id, (U) => {
        Dw(U, {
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
          onanswer: S,
          onfail: k
        });
      }), V("click", ie, () => M(null)), y(te, re);
    }, ge = (te) => {
      var re = $w(), ie = $e(re);
      {
        var me = (Ae) => {
          var Te = Xw();
          yt(Te, 21, () => e(r).people, (Je) => Je.id, (Je, Ue) => {
            var tt = Gw(), ot = f(tt);
            {
              var xt = (ct) => {
                var Mt = Uw();
                F(() => ue(Mt, "src", `/f/${e(Ue).face ?? ""}`)), y(ct, Mt);
              }, Le = (ct) => {
                var Mt = Ww();
                y(ct, Mt);
              };
              X(ot, (ct) => {
                e(Ue).face ? ct(xt) : ct(Le, -1);
              });
            }
            var Ke = p(ot, 2), he = f(Ke), ve = p(Ke, 2), Pe = f(ve), Ee = p(ve, 2);
            {
              var lt = (ct) => {
                var Mt = Kw(), Q = f(Mt);
                F((le) => j(Q, `${le ?? ""} to check`), [() => mt(e(Ue).unsure)]), y(ct, Mt);
              };
              X(Ee, (ct) => {
                e(Ue).unsure && ct(lt);
              });
            }
            F(
              (ct) => {
                j(he, e(Ue).name), j(Pe, `${ct ?? ""} ${e(Ue).photos === 1 ? "photo" : "photos"}`);
              },
              [() => mt(e(Ue).photos)]
            ), V("click", tt, () => M(e(Ue).id)), y(Je, tt);
          }), y(Ae, Te);
        };
        X(ie, (Ae) => {
          e(r).people.length && Ae(me);
        });
      }
      var U = p(ie, 2);
      {
        var Z = (Ae) => {
          var Te = Jw(), Je = p(f(Te), 4);
          yt(Je, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (ot) => ot.grp, (ot, xt) => {
            qc(ot, {
              get group() {
                return e(xt);
              },
              get busy() {
                return e(o);
              },
              onanswer: S,
              onfail: k
            });
          });
          var Ue = p(Je, 2);
          {
            var tt = (ot) => {
              var xt = Vw(), Le = f(xt), Ke = f(Le);
              F((he) => j(Ke, `Show all ${he ?? ""}`), [() => mt(e(h).pets.length)]), V("click", Le, () => b(d, !0)), y(ot, xt);
            };
            X(Ue, (ot) => {
              e(h).pets.length > a && !e(d) && ot(tt);
            });
          }
          y(Ae, Te);
        };
        X(U, (Ae) => {
          e(h).pets.length && Ae(Z);
        });
      }
      var ne = p(U, 2), ee = f(ne), we = f(ee), ye = p(ee, 2), de = f(ye);
      {
        var Se = (Ae) => {
          var Te = ln("Finding more photos of the people you named…");
          y(Ae, Te);
        }, Me = (Ae) => {
          var Te = ln();
          F((Je) => j(Te, `${Je ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => mt(e(h).likely.length)]), y(Ae, Te);
        }, De = (Ae) => {
          var Te = ln("Everybody you seem to know has a name.");
          y(Ae, Te);
        };
        X(de, (Ae) => {
          e(r).matching ? Ae(Se) : e(h).likely.length ? Ae(Me, 1) : Ae(De, -1);
        });
      }
      var fe = p(ye, 2);
      yt(fe, 17, () => e(g).slice(0, e(c)), (Ae) => Ae.grp, (Ae, Te) => {
        qc(Ae, {
          get group() {
            return e(Te);
          },
          get busy() {
            return e(o);
          },
          onanswer: S,
          onfail: k
        });
      });
      var Re = p(fe, 2), se = f(Re);
      {
        var xe = (Ae) => {
          var Te = Zw();
          V("click", Te, () => b(c, e(c) + Hc)), y(Ae, Te);
        };
        X(se, (Ae) => {
          e(g).length > e(c) && Ae(xe);
        });
      }
      var Xe = p(se, 2);
      {
        var st = (Ae) => {
          var Te = Qw(), Je = f(Te);
          F((Ue) => j(Je, `Include ${Ue ?? ""} who look like strangers`), [() => mt(e(h).others.length)]), V("click", Te, () => b(u, !0)), y(Ae, Te);
        };
        X(Xe, (Ae) => {
          e(h).others.length && !e(u) && Ae(st);
        });
      }
      F(() => j(we, e(r).people.length ? "Who else is here" : "Who is here")), y(te, re);
    };
    X(R, (te) => {
      e(r) === null ? te(D) : e(r).ready ? e(v) ? te(G, 2) : te(ge, -1) : te(W, 1);
    });
  }
  y(t, O), zt();
}
Nt(["click"]);
Sv();
oi();
const ny = { "/add": xg, "/people": ty, "/out": pw };
Kf(ny[location.pathname] ?? K_, { target: document.getElementById("app") });
