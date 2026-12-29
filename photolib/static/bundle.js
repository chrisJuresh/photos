var qo = Array.isArray, Sd = Array.prototype.indexOf, Mo = Array.prototype.includes, Yo = Array.from, Md = Object.defineProperty, ts = Object.getOwnPropertyDescriptor, Ed = Object.getOwnPropertyDescriptors, Wc = Object.prototype, Td = Array.prototype, Wl = Object.getPrototypeOf, Si = Object.isExtensible;
function Ad(t) {
  return typeof t == "function";
}
const jt = () => {
};
function Rd(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function Kc() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function Kl(t, n, a = !1) {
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
const Pn = 2, is = 4, Uo = 8, Gc = 1 << 24, ua = 16, fa = 32, er = 64, xl = 128, da = 512, Sn = 1024, Mn = 2048, ka = 4096, Un = 8192, na = 16384, Fr = 32768, kl = 1 << 25, tr = 65536, Eo = 1 << 17, Pd = 1 << 18, gs = 1 << 19, zd = 1 << 20, Da = 1 << 25, Ir = 65536, To = 1 << 21, ns = 1 << 22, hr = 1 << 23, Or = Symbol("$state"), Od = Symbol("legacy props"), Cd = Symbol(""), Xc = Symbol("attributes"), Sl = Symbol("class"), Ml = Symbol("style"), El = Symbol("text"), bo = Symbol("form reset"), $s = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Ld = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Vc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Nd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Id(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Dd(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Fd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function jd(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Bd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Hd(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function qd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Yd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ud() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Wd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Kd = 1, Gd = 2, Jc = 4, Xd = 8, Vd = 16, Jd = 1, Zd = 4, Qd = 8, $d = 16, ef = 1, tf = 2, nf = 4, Zc = 1, af = 2, kn = Symbol("uninitialized"), rf = "http://www.w3.org/1999/xhtml";
function sf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function of() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function lf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Qc(t) {
  return t === this.v;
}
function cf(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function $c(t) {
  return !cf(t, this.v);
}
const uf = [];
function Mi(t, n = !1, a = !1) {
  return _o(t, /* @__PURE__ */ new Map(), "", uf, null, a);
}
function _o(t, n, a, r, s = null, o = !1) {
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
    if (qo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = _o(u, n, a, r, null, o));
      }
      return i;
    }
    if (Wl(t) === Wc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = _o(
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
      return _o(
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
      wu(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, Cn = n.p, t ?? /** @type {T} */
  {};
}
function eu() {
  return !0;
}
let Rr = [];
function tu() {
  var t = Rr;
  Rr = [], Rd(t);
}
function wa(t) {
  if (Rr.length === 0 && !Us) {
    var n = Rr;
    queueMicrotask(() => {
      n === Rr && tu();
    });
  }
  Rr.push(t);
}
function df() {
  for (; Rr.length > 0; )
    tu();
}
function nu(t) {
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
      if ((n.f & xl) !== 0) {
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
const ff = -7169;
function gn(t, n) {
  t.f = t.f & ff | n;
}
function Gl(t) {
  (t.f & da) !== 0 || t.deps === null ? gn(t, Sn) : gn(t, ka);
}
function au(t) {
  if (t !== null)
    for (const n of t)
      (n.f & Pn) === 0 || (n.f & Ir) === 0 || (n.f ^= Ir, au(
        /** @type {Derived} */
        n.deps
      ));
}
function ru(t, n, a) {
  (t.f & Mn) !== 0 ? n.add(t) : (t.f & ka) !== 0 && a.add(t), au(t.deps), gn(t, Sn);
}
let io = !1;
function hf(t) {
  var n = io;
  try {
    return io = !1, [t(), io];
  } finally {
    io = n;
  }
}
function Xl(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, wa(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Ei = !1;
function vf() {
  Ei || (Ei = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[bo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function gf(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  no(() => {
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
function pf(t, n, a, r = a) {
  t.addEventListener(n, () => Ba(a));
  const s = (
    /** @type {any} */
    t[bo]
  );
  s ? t[bo] = () => {
    s(), r(!0);
  } : t[bo] = () => r(!0), vf();
}
function su(t) {
  let n = 0, a = Dr(0), r;
  return () => {
    Ql() && (e(a), Wo(() => (n === 0 && (r = mn(() => t(() => Ws(a)))), n += 1, () => {
      wa(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, Ws(a));
      });
    })));
  };
}
var mf = tr | gs;
function bf(t, n, a, r) {
  new _f(t, n, a, r);
}
class _f {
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
  #b = su(() => (this.#d = Dr(this.#g), () => {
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
      l.b = this, l.f |= xl, r(o);
    }, this.parent = /** @type {Effect} */
    Ct.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = ms(() => {
      this.#h();
    }, mf);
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
        lf();
        return;
      }
      a = !0, r && Wd(), this.#i !== null && Lr(this.#i, () => {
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
        ei(this.#o, n);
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
    ru(n, this.#f, this.#p);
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
      return nu(o), null;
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
            i.b = this, i.f |= xl, a(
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
function wf(t, n, a, r) {
  const s = Gs;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ct
  ), c = yf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & na) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (k) {
        dr(k, i);
      }
      Ao();
    }
  }
  var v = ou();
  if (a.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(a.map((g) => /* @__PURE__ */ xf(g))).then(d).catch((g) => dr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), Ao();
  }) : h();
}
function yf() {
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
function Ao(t = !0) {
  ja(null), ha(null), cs(null), t && Ot?.deactivate();
}
function ou() {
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
function Gs(t) {
  var n = Pn | Mn;
  return Ct !== null && (Ct.f |= gs), {
    ctx: Cn,
    deps: null,
    effects: null,
    equals: Qc,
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
const Fs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function xf(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Ct
  );
  r === null && Nd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Dr(
    /** @type {V} */
    kn
  ), l = !Ft, i = /* @__PURE__ */ new Set();
  return Df(() => {
    var c = (
      /** @type {Effect} */
      Ct
    ), u = Kc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== $s && u.reject(g);
      }).finally(Ao);
    } catch (g) {
      u.reject(g), Ao();
    }
    var d = (
      /** @type {Batch} */
      Ot
    );
    if (l) {
      if ((c.f & Fr) !== 0)
        var v = ou();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Fs);
      else
        for (const g of i.values())
          g.reject(Fs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, k = void 0) => {
      v?.(), i.delete(u), k !== Fs && (d.activate(), k ? (o.f |= hr, us(o, k)) : ((o.f & hr) !== 0 && (o.f ^= hr), us(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), no(() => {
    for (const c of i)
      c.reject(Fs);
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
  const n = /* @__PURE__ */ Gs(t);
  return Mu(n), n;
}
// @__NO_SIDE_EFFECTS__
function eo(t) {
  const n = /* @__PURE__ */ Gs(t);
  return n.equals = $c, n;
}
function kf(t) {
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
function Vl(t) {
  var n, a = Ct, r = t.parent;
  if (!nr && r !== null && t.v !== kn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (na | Un)) !== 0)
    return sf(), t.v;
  ja(r);
  try {
    t.f &= ~Ir, kf(t), n = Ru(t);
  } finally {
    ja(a);
  }
  return n;
}
function lu(t) {
  var n = Vl(t);
  if (!t.equals(n) && (t.wv = Tu(), (!Ot?.is_fork || t.deps === null) && (Ot !== null ? (Ot.capture(t, n, !0), Tl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    gn(t, Sn);
    return;
  }
  nr || (ya !== null ? (Ql() || Ot?.is_fork) && ya.set(t, n) : Gl(t));
}
function Sf(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && Ba(() => {
        n.ac.abort($s), n.ac = null;
      }), n.fn !== null && (n.teardown = jt), Xs(n, 0), $l(n));
}
function iu(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && ds(n);
}
let tl = null, Ur = null, Ot = null, Tl = null, ya = null, Al = null, Us = !1, nl = !1, Qr = null, wo = null;
var Ti = 0;
let Mf = 1;
class vr {
  id = Mf++;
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
    Ur === null ? tl = Ur = this : (Ur.#t = this, this.#n = Ur), Ur = this;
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
    this.#e = !0, Ti++ > 1e3 && (this.#v(), Tf());
    for (const c of this.#c)
      this.#u.delete(c), gn(c, Mn), this.schedule(c);
    for (const c of this.#u)
      gn(c, ka), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = Qr = [], r = [], s = wo = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw du(c), this.#b() || this.discard(), u;
      }
    if (Ot = null, s.length > 0) {
      var o = vr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Qr = null, wo = null, this.#b()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        uu(c, u);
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
    this.#l.clear(), Tl = this, Ai(r), Ai(a), Tl = null, this.#i?.resolve();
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
        l ? s.f ^= Sn : (o & is) !== 0 ? a.push(s) : ao(s) && ((o & ua) !== 0 && this.#u.add(s), ds(s));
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
      ru(n[a], this.#c, this.#u);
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
      nl = !0, Ot = this, this.#m();
    } finally {
      Ti = 0, Al = null, Qr = null, wo = null, nl = !1, Ot = null, ya = null, Cr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(Fs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let v = tl; v !== null; v = v.#t) {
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
            cu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const k = this.current.get(h);
            return k ? k[0] !== g[0] || k[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (na | Un | Eo)) === 0 && Jl(h, u, i) && ((h.f & (ns | ua)) !== 0 ? (gn(h, Mn), v.schedule(h)) : v.#c.add(h));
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
    return (this.#i ??= Kc()).promise;
  }
  static ensure() {
    if (Ot === null) {
      const n = Ot = new vr();
      !nl && !Us && wa(() => {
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
    if (Al = n, n.b?.is_pending && (n.f & (is | Uo | Gc)) !== 0 && (n.f & Fr) === 0) {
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
      n === null ? tl = a : n.#t = a, a === null ? Ur = n : a.#n = n, this.linked = !1;
    }
  }
}
function Ef(t) {
  var n = Us;
  Us = !0;
  try {
    for (var a; ; ) {
      if (df(), Ot === null)
        return (
          /** @type {T} */
          a
        );
      Ot.flush();
    }
  } finally {
    Us = n;
  }
}
function Tf() {
  try {
    Bd();
  } catch (t) {
    dr(t, Al);
  }
}
let Wa = null;
function Ai(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (na | Un)) === 0 && ao(r) && (Wa = /* @__PURE__ */ new Set(), ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && xu(r), Wa?.size > 0)) {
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
function cu(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Pn) !== 0 ? cu(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (ns | ua)) !== 0 && (o & Mn) === 0 && Jl(s, n, r) && (gn(s, Mn), Zl(
        /** @type {Effect} */
        s
      ));
    }
}
function Jl(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Mo.call(n, s))
        return !0;
      if ((s.f & Pn) !== 0 && Jl(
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
function Zl(t) {
  Ot.schedule(t);
}
function uu(t, n) {
  if (!((t.f & fa) !== 0 && (t.f & Sn) !== 0)) {
    (t.f & Mn) !== 0 ? n.d.push(t) : (t.f & ka) !== 0 && n.m.push(t), gn(t, Sn);
    for (var a = t.first; a !== null; )
      uu(a, n), a = a.next;
  }
}
function du(t) {
  gn(t, Sn);
  for (var n = t.first; n !== null; )
    du(n), n = n.next;
}
let Ro = /* @__PURE__ */ new Set();
const Cr = /* @__PURE__ */ new Map();
let fu = !1;
function Dr(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Qc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function ee(t, n) {
  const a = Dr(t);
  return Mu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Af(t, n = !1, a = !0) {
  const r = Dr(t);
  return n || (r.equals = $c), r;
}
function b(t, n, a = !1) {
  Ft !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!xa || (Ft.f & Eo) !== 0) && eu() && (Ft.f & (Pn | ua | ns | Eo)) !== 0 && (Fa === null || !Fa.has(t)) && Ud();
  let r = a ? It(n) : n;
  return us(t, r, wo);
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
      (t.f & Mn) !== 0 && Vl(s), ya === null && Gl(s);
    }
    t.wv = Tu(), vu(t, Mn, a), Ct !== null && (Ct.f & Sn) !== 0 && (Ct.f & (fa | er)) === 0 && (oa === null ? Bf([t]) : oa.push(t)), !r.is_fork && Ro.size > 0 && !fu && Rf();
  }
  return n;
}
function Rf() {
  fu = !1;
  for (const t of Ro) {
    (t.f & Sn) !== 0 && gn(t, ka);
    let n;
    try {
      n = ao(t);
    } catch {
      n = !0;
    }
    n && ds(t);
  }
  Ro.clear();
}
function hu(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return b(t, a), r;
}
function Ws(t) {
  b(t, t.v + 1);
}
function vu(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Mn) === 0;
      if (c && gn(l, n), (i & Eo) !== 0)
        Ro.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Pn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ya?.delete(u), (i & Ir) === 0 && (i & da && (Ct === null || (Ct.f & To) === 0) && (l.f |= Ir), vu(u, ka, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & ua) !== 0 && Wa !== null && Wa.add(d), a !== null ? a.push(d) : Zl(d);
      }
    }
}
function It(t) {
  if (typeof t != "object" || t === null || Or in t)
    return t;
  const n = Wl(t);
  if (n !== Wc && n !== Td)
    return t;
  var a = /* @__PURE__ */ new Map(), r = qo(t), s = /* @__PURE__ */ ee(0), o = Nr, l = (i) => {
    if (Nr === o)
      return i();
    var c = Ft, u = Nr;
    ha(null), zi(o);
    var d = i();
    return ha(c), zi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && qd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ ee(u.value);
          return a.set(c, v), v;
        }) : b(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ee(kn));
            a.set(c, d), Ws(s);
          }
        } else
          b(u, kn), Ws(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Or)
          return t;
        var d = a.get(c), v = c in i;
        if (d === void 0 && (!v || ts(i, c)?.writable) && (d = l(() => {
          var g = It(v ? i[c] : kn), k = /* @__PURE__ */ ee(g);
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
            var h = d ? It(i[c]) : kn, g = /* @__PURE__ */ ee(h);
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
            k !== void 0 ? b(k, kn) : g in i && (k = l(() => /* @__PURE__ */ ee(kn)), a.set(g + "", k));
          }
        if (v === void 0)
          (!h || ts(i, c)?.writable) && (v = l(() => /* @__PURE__ */ ee(void 0)), b(v, It(u)), a.set(c, v));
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
          Ws(s);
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
        Yd();
      }
    }
  );
}
function Ri(t) {
  try {
    if (t !== null && typeof t == "object" && Or in t)
      return t[Or];
  } catch {
  }
  return t;
}
function Pf(t, n) {
  return Object.is(Ri(t), Ri(n));
}
var an, gu, pu, mu, bu;
function zf() {
  if (an === void 0) {
    an = window, gu = document, pu = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    mu = ts(n, "firstChild").get, bu = ts(n, "nextSibling").get, Si(t) && (t[Sl] = void 0, t[Xc] = null, t[Ml] = void 0, t.__e = void 0), Si(a) && (a[El] = void 0);
  }
}
function Za(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function Ka(t) {
  return (
    /** @type {TemplateNode | null} */
    mu.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function to(t) {
  return (
    /** @type {TemplateNode | null} */
    bu.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ Ka(t);
}
function $e(t, n = !1) {
  {
    var a = /* @__PURE__ */ Ka(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ to(a) : a;
  }
}
function p(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ to(r);
  return r;
}
function Of(t) {
  t.textContent = "";
}
function _u() {
  return !1;
}
function Cf(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Lf(t) {
  Ct === null && (Ft === null && jd(), Fd()), nr && Dd();
}
function Nf(t, n) {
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
  if (s !== null && (s.parent = a, a !== null && Nf(s, a), Ft !== null && (Ft.f & Pn) !== 0 && (t & er) === 0)) {
    var o = (
      /** @type {Derived} */
      Ft
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ql() {
  return Ft !== null && !xa;
}
function no(t) {
  const n = ar(Uo, null);
  return gn(n, Sn), n.teardown = t, n;
}
function At(t) {
  Lf();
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
    return wu(t);
}
function wu(t) {
  return ar(is | zd, t);
}
function If(t) {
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
function Df(t) {
  return ar(ns | gs, t);
}
function Wo(t, n = 0) {
  return ar(Uo | n, t);
}
function F(t, n = [], a = [], r = []) {
  wf(r, n, a, (s) => {
    ar(Uo, () => {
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
function yu(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = nr, r = Ft;
    Pi(!0), ha(null);
    try {
      n.call(null);
    } finally {
      Pi(a), ha(r);
    }
  }
}
function $l(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Ba(() => {
      s.abort($s);
    });
    var r = a.next;
    (a.f & er) !== 0 ? a.parent = null : Xn(a, n), a = r;
  }
}
function Ff(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & fa) === 0 && Xn(n), n = a;
  }
}
function Xn(t, n = !0) {
  var a = !1;
  (n || (t.f & Pd) !== 0) && t.nodes !== null && t.nodes.end !== null && (jf(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= kl, $l(t, n && !a), Xs(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  yu(t), t.f ^= kl, t.f |= na;
  var s = t.parent;
  s !== null && s.first !== null && xu(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function jf(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ to(t);
    t.remove(), t = a;
  }
}
function xu(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function Lr(t, n, a = !0) {
  var r = [];
  ku(t, r, !0);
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
function ku(t, n, a) {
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
        ku(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function Po(t) {
  Su(t, !0);
}
function Su(t, n) {
  if ((t.f & Un) !== 0) {
    t.f ^= Un, (t.f & Sn) === 0 && (gn(t, Mn), vr.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & tr) !== 0 || (a.f & fa) !== 0;
      Su(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function ei(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ to(a);
      n.append(a), a = s;
    }
}
let yo = !1, nr = !1;
function Pi(t) {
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
function Mu(t) {
  Ft !== null && (Fa ??= /* @__PURE__ */ new Set()).add(t);
}
let Kn = null, ta = 0, oa = null;
function Bf(t) {
  oa = t;
}
let Eu = 1, Pr = 0, Nr = Pr;
function zi(t) {
  Nr = t;
}
function Tu() {
  return ++Eu;
}
function ao(t) {
  var n = t.f;
  if ((n & Mn) !== 0)
    return !0;
  if (n & Pn && (t.f &= ~Ir), (n & ka) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ao(
        /** @type {Derived} */
        o
      ) && lu(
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
function Au(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(Fa !== null && Fa.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Pn) !== 0 ? Au(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? gn(o, Mn) : (o.f & Sn) !== 0 && gn(o, ka), Zl(
        /** @type {Effect} */
        o
      ));
    }
}
function Ru(t) {
  var n = Kn, a = ta, r = oa, s = Ft, o = Fa, l = Cn, i = xa, c = Nr, u = t.f;
  Kn = /** @type {null | Value[]} */
  null, ta = 0, oa = null, Ft = (u & (fa | er)) === 0 ? t : null, Fa = null, cs(t.ctx), xa = !1, Nr = ++Pr, t.ac !== null && (Ba(() => {
    t.ac.abort($s);
  }), t.ac = null);
  try {
    t.f |= To;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= Fr;
    var h = t.deps, g = Ot?.is_fork;
    if (Kn !== null) {
      var k;
      if (g || Xs(t, ta), h !== null && ta > 0)
        for (h.length = ta + Kn.length, k = 0; k < Kn.length; k++)
          h[ta + k] = Kn[k];
      else
        t.deps = h = Kn;
      if (Ql() && (t.f & da) !== 0)
        for (k = ta; k < h.length; k++)
          (h[k].reactions ??= []).push(t);
    } else !g && h !== null && ta < h.length && (Xs(t, ta), h.length = ta);
    if (eu() && oa !== null && !xa && h !== null && (t.f & (Pn | ka | Mn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      oa.length; k++)
        Au(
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
    return nu(m);
  } finally {
    t.f ^= To, Kn = n, ta = a, oa = r, Ft = s, Fa = o, cs(l), xa = i, Nr = c;
  }
}
function Hf(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Sd.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & Pn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Kn === null || !Mo.call(Kn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & da) !== 0 && (o.f ^= da, o.f &= ~Ir), o.v !== kn && Gl(o), o.ac !== null && Ba(() => {
      o.ac.abort($s), o.ac = null, gn(o, Mn);
    }), Sf(o), Xs(o, 0);
  }
}
function Xs(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      Hf(t, a[r]);
}
function ds(t) {
  var n = t.f;
  if ((n & na) === 0) {
    gn(t, Sn);
    var a = Ct, r = yo;
    Ct = t, yo = (n & (fa | er)) === 0;
    try {
      (n & (ua | Gc)) !== 0 ? Ff(t) : $l(t), yu(t);
      var s = Ru(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Eu;
      var o;
    } finally {
      yo = r, Ct = a;
    }
  }
}
async function gr() {
  await Promise.resolve(), Ef();
}
function e(t) {
  var n = t.f, a = (n & Pn) !== 0;
  if (Ft !== null && !xa) {
    var r = Ct !== null && (Ct.f & na) !== 0;
    if (!r && (Fa === null || !Fa.has(t))) {
      var s = Ft.deps;
      if ((Ft.f & To) !== 0)
        t.rv < Pr && (t.rv = Pr, Kn === null && s !== null && s[ta] === t ? ta++ : Kn === null ? Kn = [t] : Kn.push(t));
      else {
        Ft.deps ??= [], Mo.call(Ft.deps, t) || Ft.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Ft] : Mo.call(o, Ft) || o.push(Ft);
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
      return ((l.f & Sn) === 0 && l.reactions !== null || zu(l)) && (i = Vl(l)), Cr.set(l, i), i;
    }
    var c = (l.f & da) === 0 && !xa && Ft !== null && (yo || (Ft.f & da) !== 0), u = (l.f & Fr) === 0;
    ao(l) && (c && (l.f |= da), lu(l)), c && !u && (iu(l), Pu(l));
  }
  if (ya?.has(t))
    return ya.get(t);
  if ((t.f & hr) !== 0)
    throw t.v;
  return t.v;
}
function Pu(t) {
  if (t.f |= da, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & Pn) !== 0 && (n.f & da) === 0 && (iu(
        /** @type {Derived} */
        n
      ), Pu(
        /** @type {Derived} */
        n
      ));
}
function zu(t) {
  if (t.v === kn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (Cr.has(n) || (n.f & Pn) !== 0 && zu(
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
const qf = ["touchstart", "touchmove"];
function Yf(t) {
  return qf.includes(t);
}
const js = Symbol("events"), Ou = /* @__PURE__ */ new Set(), Rl = /* @__PURE__ */ new Set();
function Cu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || Pl.call(n, o), !o.cancelBubble)
      return Ba(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? wa(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function Uf(t, n, a, r = {}) {
  var s = Cu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function Tt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = Cu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && no(() => {
    n.removeEventListener(t, l, o);
  });
}
function J(t, n, a) {
  (n[js] ??= {})[t] = a;
}
function Nt(t) {
  for (var n = 0; n < t.length; n++)
    Ou.add(t[n]);
  for (var a of Rl)
    a(t);
}
let Oi = null;
function Pl(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  Oi = t;
  var l = 0, i = Oi === t && t[js];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[js] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    Md(t, "currentTarget", {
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
          var k = o[js]?.[r];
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
      t[js] = n, delete t.currentTarget, ha(d), ja(v);
    }
  }
}
const Wf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Kf(t) {
  return (
    /** @type {string} */
    Wf?.createHTML(t) ?? t
  );
}
function Lu(t) {
  var n = Cf("template");
  return n.innerHTML = Kf(t.replaceAll("<!>", "<!---->")), n.content;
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
  var a = (n & Zc) !== 0, r = (n & af) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Lu(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Ka(s)));
    var l = (
      /** @type {TemplateNode} */
      r || pu ? document.importNode(s, !0) : s.cloneNode(!0)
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
function Gf(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & Zc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Lu(o)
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
  return /* @__PURE__ */ Gf(t, n, "svg");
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
let zl = !0;
function j(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[El] ??= t.nodeValue) && (t[El] = a, t.nodeValue = `${a}`);
}
function Xf(t, n) {
  return Vf(t, n);
}
const co = /* @__PURE__ */ new Map();
function Vf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  zf();
  var c = void 0, u = If(() => {
    var d = a ?? n.appendChild(Za());
    bf(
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
        o && (k.c = o), s && (r.$$events = s), zl = l, c = t(g, r) || {}, zl = !0, zt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var k = 0; k < g.length; k++) {
        var m = g[k];
        if (!v.has(m)) {
          v.add(m);
          var _ = Yf(m);
          for (const O of [n, document]) {
            var S = co.get(O);
            S === void 0 && (S = /* @__PURE__ */ new Map(), co.set(O, S));
            var M = S.get(m);
            M === void 0 ? (O.addEventListener(m, Pl, { passive: _ }), S.set(m, 1)) : S.set(m, M + 1);
          }
        }
      }
    };
    return h(Yo(Ou)), Rl.add(h), () => {
      for (var g of v)
        for (const _ of [n, document]) {
          var k = (
            /** @type {Map<string, number>} */
            co.get(_)
          ), m = (
            /** @type {number} */
            k.get(g)
          );
          --m == 0 ? (_.removeEventListener(g, Pl), k.delete(g), k.size === 0 && co.delete(_)) : k.set(g, m);
        }
      Rl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Jf.set(c, u), c;
}
let Jf = /* @__PURE__ */ new WeakMap();
class Ko {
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
        Po(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Po(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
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
            ei(l, u), u.append(Za()), this.#t.set(o, { effect: l, fragment: u });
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
    ), s = _u();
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
  var r = new Ko(t), s = a ? tr : 0;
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
const Zf = Symbol("NaN");
function Vs(t, n, a) {
  var r = new Ko(t);
  ms(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    Zf), r.ensure(s, a);
  });
}
function _a(t, n) {
  return n;
}
function Qf(t, n, a) {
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
            Ol(t, Yo(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      Of(d), d.append(u), t.items.clear();
    }
    Ol(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ol(t, n, a = !0) {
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
      ei(o, l);
    } else
      Xn(n[s], a);
  }
}
var Ci;
function yt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & Jc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(Za());
  }
  var d = null, v = /* @__PURE__ */ eo(() => {
    var O = a();
    return (
      /** @type {V[]} */
      qo(O) ? O : O == null ? [] : Yo(O)
    );
  }), h, g = /* @__PURE__ */ new Map(), k = !0;
  function m(O) {
    (M.effect.f & na) === 0 && (M.pending.delete(O), M.fallback = d, $f(M, h, l, n, r), d !== null && (h.length === 0 ? (d.f & Da) === 0 ? Po(d) : (d.f ^= Da, Bs(d, null, l)) : Lr(d, () => {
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
    ), A = _u(), z = 0; z < O; z += 1) {
      var N = h[z], I = r(N, z), x = k ? null : i.get(I);
      x ? (x.v && us(x.v, N), x.i && us(x.i, z), A && H.unskip_effect(x.e)) : (x = eh(
        i,
        k ? l : Ci ??= Za(),
        N,
        I,
        z,
        s,
        n,
        a
      ), k || (x.e.f |= Da), i.set(I, x)), C.add(I);
    }
    if (O === 0 && o && !d && (k ? d = ia(() => o(l)) : (d = ia(() => o(Ci ??= Za())), d.f |= Da)), O > C.size && Id(), !k)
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
function $f(t, n, a, r, s) {
  var o = (r & Xd) !== 0, l = n.length, i = t.items, c = Cs(t.effect.first), u, d = null, v, h = [], g = [], k, m, _, S;
  if (o)
    for (S = 0; S < l; S += 1)
      k = n[S], m = s(k, S), _ = /** @type {EachItem} */
      i.get(m).e, (_.f & Da) === 0 && (_.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(_));
  for (S = 0; S < l; S += 1) {
    if (k = n[S], m = s(k, S), _ = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const x of t.outrogroups)
        x.pending.delete(_), x.done.delete(_);
    if ((_.f & Un) !== 0 && (Po(_), o && (_.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & Da) !== 0)
      if (_.f ^= Da, _ === c)
        Bs(_, null, a);
      else {
        var M = d ? d.next : c;
        _ === t.effect.last && (t.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), ir(t, d, _), ir(t, _, M), Bs(_, M, a), d = _, h = [], g = [], c = Cs(d.next);
        continue;
      }
    if (_ !== c) {
      if (u !== void 0 && u.has(_)) {
        if (h.length < g.length) {
          var O = g[0], C;
          d = O.prev;
          var H = h[0], A = h[h.length - 1];
          for (C = 0; C < h.length; C += 1)
            Bs(h[C], O, a);
          for (C = 0; C < g.length; C += 1)
            u.delete(g[C]);
          ir(t, H.prev, A.next), ir(t, d, H), ir(t, A, O), c = O, d = A, S -= 1, h = [], g = [];
        } else
          u.delete(_), Bs(_, c, a), ir(t, _.prev, _.next), ir(t, _, d === null ? t.effect.first : d.next), ir(t, d, _), d = _;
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
      x.pending.size === 0 && (Ol(t, Yo(x.done)), t.outrogroups?.delete(x));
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
      var I = (r & Jc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (S = 0; S < N; S += 1)
          z[S].nodes?.a?.measure();
        for (S = 0; S < N; S += 1)
          z[S].nodes?.a?.fix();
      }
      Qf(t, z, I);
    }
  }
  o && wa(() => {
    if (v !== void 0)
      for (_ of v)
        _.nodes?.a?.apply();
  });
}
function eh(t, n, a, r, s, o, l, i) {
  var c = (l & Kd) !== 0 ? (l & Vd) === 0 ? /* @__PURE__ */ Af(a, !1, !1) : Dr(a) : null, u = (l & Gd) !== 0 ? Dr(s) : null;
  return {
    v: c,
    i: u,
    e: ia(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function Bs(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & Da) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ to(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function ir(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function ro(t, n, ...a) {
  var r = new Ko(t);
  ms(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, tr);
}
function th(t, n, a) {
  var r = new Ko(t);
  ms(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, tr);
}
const nh = () => performance.now(), Ga = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => nh(),
  tasks: /* @__PURE__ */ new Set()
};
function Nu() {
  const t = Ga.now();
  Ga.tasks.forEach((n) => {
    n.c(t) || (Ga.tasks.delete(n), n.f());
  }), Ga.tasks.size !== 0 && Ga.tick(Nu);
}
function ah(t) {
  let n;
  return Ga.tasks.size === 0 && Ga.tick(Nu), {
    promise: new Promise((a) => {
      Ga.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      Ga.tasks.delete(n);
    }
  };
}
function uo(t, n) {
  Ba(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function rh(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Li(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = rh(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const sh = (t) => t;
function oh(t, n, a) {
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
        i = zo(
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
  var s = (t & ef) !== 0, o = (t & tf) !== 0, l = s && o, i = (t & nf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, v = n.style.overflow, h, g;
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
      o || h?.abort(), h = zo(
        n,
        k(),
        g,
        1,
        () => {
          uo(n, "introstart");
        },
        () => {
          uo(n, "introend"), h?.abort(), h = u = void 0, n.style.overflow = v;
        }
      );
    },
    out(O) {
      if (!o) {
        O?.(), u = void 0;
        return;
      }
      n.inert = !0, g = zo(
        n,
        k(),
        h,
        0,
        () => {
          uo(n, "outrostart");
        },
        () => {
          uo(n, "outroend"), O?.();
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
  if ((_.nodes.t ??= []).push(m), s && zl) {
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
function zo(t, n, a, r, s, o) {
  var l = r === 1;
  if (Ad(n)) {
    var i, c = !1;
    return wa(() => {
      if (!c) {
        var S = n({ direction: l ? "in" : "out" });
        i = zo(t, S, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: v, easing: h = sh } = n;
  var g = [];
  if (l && a === void 0 && (v && v(0, 1), d)) {
    var k = Li(d(0, 1));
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
          var N = S + M * h(z / A), I = Li(d(N, 1 - N));
          C.push(I), H ||= I.overflow === "hidden";
        }
      H && (t.style.overflow = "hidden"), m = () => {
        var x = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return S + M * h(x / O);
      }, v && ah(() => {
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
function Iu(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = Iu(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function lh() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = Iu(t)) && (r && (r += " "), r += n);
  return r;
}
function Go(t) {
  return typeof t == "object" ? lh(t) : t ?? "";
}
const Ni = [...` 	
\r\f \v\uFEFF`];
function ih(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ni.includes(r[l - 1])) && (i === r.length || Ni.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Ii(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function ch(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += Ii(r)), s && (a += Ii(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Ve(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[Sl]
  );
  if (l !== a || l === void 0) {
    var i = ih(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[Sl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function al(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Bt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[Ml]
  );
  if (s !== n) {
    var o = ch(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[Ml] = n;
  } else r && (Array.isArray(r) ? (al(t, a?.[0], r[0]), al(t, a?.[1], r[1], "important")) : al(t, a, r));
  return r;
}
function Hs(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!qo(n))
      return of();
    for (var r of t.options)
      r.selected = n.includes(Di(r));
    return;
  }
  for (r of t.options) {
    var s = Di(r);
    if (Pf(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function fo(t) {
  var n = new MutationObserver(() => {
    "__value" in t && Hs(t, t.__value);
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
  }), no(() => {
    n.disconnect();
  });
}
function Di(t) {
  return "__value" in t ? t.__value : t.value;
}
const uh = Symbol("is custom element"), dh = Symbol("is html"), fh = Ld ? "progress" : "PROGRESS";
function Xa(t, n) {
  var a = ti(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== fh) || (t.value = n ?? "");
}
function hh(t, n) {
  var a = ti(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function ue(t, n, a, r) {
  var s = ti(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Cd] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && vh(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function ti(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[Xc] ??= {
      [uh]: t.nodeName.includes("-"),
      [dh]: t.namespaceURI === rf
    }
  );
}
var Fi = /* @__PURE__ */ new Map();
function vh(t) {
  var n = t.getAttribute("is") || t.nodeName, a = Fi.get(n);
  if (a) return a;
  Fi.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Ed(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Wl(s);
  }
  return a;
}
function Js(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  pf(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = rl(t) ? sl(o) : o, a(o), Ot !== null && r.add(Ot), await gr(), o !== (o = n())) {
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
  mn(n) == null && t.value && (a(rl(t) ? sl(t.value) : t.value), Ot !== null && r.add(Ot)), Wo(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Ot
      );
      if (r.has(o))
        return;
    }
    rl(t) && s === sl(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function rl(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function sl(t) {
  return t === "" ? null : +t;
}
class ni {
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
          ni.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var gh = /* @__PURE__ */ new ni({
  box: "border-box"
});
function pr(t, n, a) {
  var r = gh.observe(t, () => a(t[n]));
  ps(() => (mn(() => a(t[n])), r));
}
function ol(t, n) {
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
    return Wo(() => {
      l = i, i = [], mn(() => {
        ol(a(...i), t) || (n(t, ...i), l && ol(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & kl; )
        c = c.parent;
      const u = () => {
        i && ol(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function ph(t, n, a = n) {
  var r = t === "x", s = () => Ba(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Wo(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ps(s), no(() => {
    removeEventListener("scroll", s);
  });
}
function Du(t, n) {
  gf(window, ["resize"], () => Ba(() => n(window[t])));
}
function ae(t, n, a, r) {
  var s = !0, o = (a & Qd) !== 0, l = (a & $d) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Gs(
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
    var h = Or in t || Od in t;
    v = ts(t, n)?.set ?? (h && n in t ? (C) => t[n] = C : void 0);
  }
  var g, k = !1;
  o ? [g, k] = hf(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && r !== void 0 && (g = d(), v && (Hd(), v(g)));
  var m;
  if (m = () => {
    var C = (
      /** @type {V} */
      t[n]
    );
    return C === void 0 ? d() : (c = !0, C);
  }, (a & Zd) === 0)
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
  var S = !1, M = ((a & Jd) !== 0 ? Gs : eo)(() => (S = !1, m()));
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
  Cn === null && Vc(), At(() => {
    const n = mn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function mh(t) {
  Cn === null && Vc(), cn(() => () => mn(t));
}
const bh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(bh);
const as = [768, 1536], Fu = 0.9, vn = globalThis.document?.documentElement.dataset.hosted !== void 0, ji = globalThis.document?.documentElement.dataset.hosted === "out", ai = /* @__PURE__ */ new Set();
function _h(t = []) {
  for (const n of t) ai.add(n);
}
const ri = (t, n) => `/${t}/${n}.webp${ai.has(n) ? "?hidden" : ""}`, $r = (t, n = vn) => n ? `/p/384/${t}` : ri("t", t), Bi = (t, n = vn) => n ? `/p/160/${t}` : ri("t", t), Er = (t) => as.find((n) => t * Fu <= n) ?? as[as.length - 1], Oo = (t, n = 1 / 0, a = vn) => a ? `/p/${Er(n)}/${t}` : ri(Er(n) === as[0] ? "m" : "d", t), wh = (t) => t * Fu > as[as.length - 1], yh = (t, n = vn) => n ? `/p/full/${t}` : `/x/${t}.avif${ai.has(t) ? "?hidden" : ""}`;
function xh(t) {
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
const Cl = (t, n = {}) => t + xh(n);
async function ea(t, n = {}) {
  const a = await fetch(Cl(t, n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && _h(r.hidden), r;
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
function Hi(t) {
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
  counts: (t, n) => ea("/api/triage/counts", { ...Hi(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ea("/api/triage/files"),
  screen: (t, n = {}) => ea("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => ea("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => ea("/api/triage/page", { ...Hi(t), limit: a, ...n || {} }),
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
  // The hosted site's. Its answer has the browser drop every picture it has, unless there is
  // `lock`, for a phone that keeps them: that puts them out of reach, and is done after it.
  /** @param {(() => Promise<void>) | null} lock */
  signOut: async (t) => {
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: t ? { "X-Stay": "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      await t?.().catch(() => {
      }), location.replace("/login");
    } catch (a) {
      throw n.classList.remove("leaving"), a;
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
function kh() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function ju(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const qi = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < qi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${qi[a]}`;
}
function mt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Sh, Mh] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Qa(t, n = "long") {
  return (n === "long" ? Sh : Mh).format(Xo(t));
}
const Eh = new Intl.DateTimeFormat(void 0, { month: "long" }), si = new Intl.DateTimeFormat(void 0, { month: "short" }), Th = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Bu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Xo(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function Ah(t) {
  return t ? { name: si.format(Xo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Rh(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Xo(t);
  return {
    month: si.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Bu.format(a)
  };
}
function Ph(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = Xo(t), s = t.slice(0, 4), o = Th.format(r), l = Bu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? Eh : si).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const oi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Hu = "photos.days";
function zh() {
  const t = localStorage.getItem(Hu);
  return oi.some(({ value: n }) => n === t) ? t : "above";
}
function Oh(t) {
  return localStorage.setItem(Hu, t), t;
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
const Yi = 2e3, la = {
  status: () => Ya(""),
  drives: () => Ya("/drives"),
  shots: () => Ya("/shots"),
  pick: () => Ya("/pick", {}),
  scan: (t) => Ya("/scan", t === void 0 ? {} : { source: t }),
  add: () => Ya("/add", {}),
  stop: () => Ya("/stop", {}),
  drop: () => Ya("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += Yi)
      await Ya("/choose", { [t]: n.slice(a, a + Yi) });
  }
}, Ll = (t) => `/api/import/t/${t.s}.webp`, Ch = (t) => `/api/import/p/${t.s}.webp`, Lh = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Co = (t) => Lh[t.hint], qu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Nl = (t) => t ? Qa(t) : "No reliable date";
function Nh(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function Vo(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Il = (t, n, a = n + "s") => `${mt(t)} ${t === 1 ? n : a}`, Dl = (t, n) => [t && Il(t, "photo"), n && Il(n, "video")].filter(Boolean).join(" and "), Fl = "http://www.w3.org/2000/svg", Tr = {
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
}, Ih = [
  { dark: "tint", light: "tintLight", base: Tr },
  { dark: "sheet", light: "sheetLight", base: Va },
  { dark: "control", light: "controlLight", base: Va },
  { dark: "ink", light: "inkLight", base: Va },
  { dark: "tally", light: "tallyLight", base: Va },
  { dark: "tallyInk", light: "tallyInkLight", base: Va }
], jl = /* @__PURE__ */ new Set();
let ca = { ...Va };
function Dh() {
  return ca;
}
function ll(t) {
  ca = Bh(t), li();
  for (const n of jl) n(ca);
  return ca;
}
function Fh(t) {
  return jl.add(t), () => jl.delete(t);
}
function qs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function jh(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: Rn(qs(t.r, n.r), 0, 255),
    g: Rn(qs(t.g, n.g), 0, 255),
    b: Rn(qs(t.b, n.b), 0, 255),
    a: Rn(qs(t.a, n.a), 0, 1)
  };
}
function Bh(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(Va))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = jh(n[r], s) : a[r] = qs(n[r], s);
  return a;
}
function sa({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${hn(r, 3)})`;
}
function hn(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function Ui(t, n) {
  const a = 0.4 + Rn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Rn(n, 0, 100) / 100) };
}
function Wi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Rn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return Rn(o ** (0.1 + Rn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Hh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function qh(t, n, a) {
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
    const O = hn(Wi(M, a), 3);
    v.push(`rgba(255, 255, 255, ${O}) ${hn(S / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, k, m] of Hh)
    for (let _ = 0; _ <= u; _++) {
      const [S, M] = d[m ? u - _ : _];
      h(g * (i + S), k * (c + M), g * S ** (r - 1), -k * M ** (r - 1));
    }
  return v.push(`rgba(255, 255, 255, ${hn(Wi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function li() {
  const t = ca, n = document.documentElement.style, a = Ui(t.refFresnelRange, t.refFresnelHardness), r = Ui(t.glareRange, t.glareHardness);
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
function Yh(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Uh = 0.75;
function Wh(t, n, a) {
  const r = t / 2, s = n / 2, o = Rn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, g) => Yh(h - r, g - s, r, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, k = Math.asin(Rn(g * g, 0, 1)), m = Math.asin(Rn(Math.sin(k) / c, 0, 1));
    v[h] = Math.tan(k - m) * i;
  }
  return (h, g) => {
    const k = Math.max(-u(h, g), Uh);
    if (k >= i) return null;
    const m = v[Math.round(k / i * d)];
    if (m === 0) return null;
    const _ = 0.75, S = u(h + _, g) - u(h - _, g), M = u(h, g + _) - u(h, g - _), O = Math.hypot(S, M);
    if (O === 0) return null;
    const C = -m / O;
    return { dx: S * C, dy: M * C };
  };
}
function Kh(t, n, a, r) {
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
const il = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function cl(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${hn(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const Gh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Wr = null, Xh = 0;
function Vh() {
  if (Wr) return Wr;
  const t = document.createElementNS(Fl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), Wr = document.createElementNS(Fl, "defs"), t.appendChild(Wr), document.body.appendChild(t), Wr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Gh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Wr;
}
function yn(t) {
  const n = `glass-refract-${++Xh}`, a = document.createElementNS(Fl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Vh().appendChild(a);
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
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", qh(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const H = g(), A = Kh(r, s, o, Wh(r, s, H)), z = H.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + cl(A.scale * (1 + z), il[0], "r") + cl(A.scale, il[1], "g") + cl(A.scale * (1 - z), il[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, h();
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
  const C = Fh(() => {
    k(), c.map((H) => ca[H]).join(" ") !== u ? _() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), C(), S.disconnect(), M.removeEventListener("change", O), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var Jh = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), Zh = /* @__PURE__ */ E("<section><!> <!></section>");
function ii(t, n) {
  let a = ae(n, "title", 3, ""), r = ae(n, "middle", 3, !1);
  var s = Zh();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Jh(), v = f(d);
      F(() => j(v, a())), y(u, d);
    };
    X(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  ro(c, () => n.children), wn(s, (u) => yn?.(u)), F(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(t, s);
}
var Qh = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), $h = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), ev = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), tv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), nv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), av = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), rv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), sv = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), ov = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), lv = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function iv(t, n) {
  Pt(n, !0);
  const a = (i) => {
    var c = Qh(), u = f(c);
    F(
      (d) => {
        ue(c, "title", n.batch.source), j(u, d);
      },
      [() => Vo(n.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => n.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      Dl(e(r).photos, e(r).videos) || "Nothing new"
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
  ii(t, {
    middle: !0,
    children: (i, c) => {
      var u = lv(), d = $e(u);
      let v;
      var h = p(f(d));
      {
        var g = (N) => {
          var I = $h();
          y(N, I);
        }, k = (N) => {
          var I = ev();
          y(N, I);
        };
        X(h, (N) => {
          e(r).complete ? N(g) : N(k, -1);
        });
      }
      var m = p(d, 2);
      {
        var _ = (N) => {
          var I = tv(), x = p($e(I), 2), R = p(f(x));
          a(R), y(N, I);
        }, S = (N) => {
          var I = nv(), x = p($e(I), 2), R = f(x);
          a(R), y(N, I);
        }, M = (N) => {
          var I = sv(), x = p($e(I), 2), R = f(x), D = p(R);
          a(D);
          var G = p(D), W = p(x, 2), ge = f(W);
          yt(ge, 17, () => e(r).problems, (ie) => ie.name + ie.why, (ie, me) => {
            var U = av(), Q = f(U), ne = f(Q), V = p(Q, 2), Se = f(V);
            F(() => {
              j(ne, e(me).name), j(Se, e(me).why);
            }), y(ie, U);
          });
          var te = p(ge, 2);
          {
            var se = (ie) => {
              var me = rv(), U = f(me);
              F((Q) => j(U, `and ${Q ?? ""} more`), [
                () => mt(e(r).problem_count - e(r).problems.length)
              ]), y(ie, me);
            };
            X(te, (ie) => {
              e(r).problem_count > e(r).problems.length && ie(se);
            });
          }
          F(
            (ie) => {
              j(R, `${ie ?? ""} in `), j(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Il(e(r).problem_count, "file")]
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
        var G = ov(), W = f(G), ge = f(W), te = p(W), se = f(te);
        F(() => {
          j(ge, R()), j(se, D());
        }), y(N, G);
      });
      var C = p(O, 2), H = f(C), A = p(H, 2), z = f(A);
      F(() => {
        v = Ve(d, 0, "mark svelte-7wjaef", null, v, { bad: !e(r).complete }), j(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", H, function(...N) {
        n.onread?.apply(this, N);
      }), J("click", A, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), zt();
}
Nt(["click"]);
function Zs(t) {
  const { CloseWatcher: n } = (
    /** @type {any} */
    globalThis
  );
  if (!n || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new n();
  return a.onclose = t, () => a.destroy();
}
const cv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ci(t) {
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
    const [c, u] = cv[t.key] ?? [];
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
function Lo(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function No(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var uv = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), dv = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ui(t, n) {
  Pt(n, !0);
  let a = ae(n, "items", 19, () => []), r = ae(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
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
  }), cn(() => Zs(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = dv();
  Tt("pointerdown", an, (d) => e(s) && !e(s).contains(d.target) && r()()), Tt("scroll", an, () => r()()), Tt("blur", an, () => r()()), Tt("keydown", an, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  yt(c, 21, a, (d) => d.label, (d, v) => {
    var h = uv(), g = f(h), k = f(g);
    F(() => j(k, e(v).label)), J("click", h, () => i(e(v))), y(d, h);
  }), Ln(c, (d) => b(s, d), () => e(s)), wn(c, (d) => yn?.(d)), F(() => u = Bt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    ci?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), Sa(1, c, () => Lo, () => ({ duration: 140 })), Sa(2, c, () => Lo, () => ({ duration: 90 })), y(t, c), zt();
}
Nt(["keydown", "contextmenu", "click"]);
var fv = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), hv = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ul(t, n) {
  Pt(n, !0);
  let a = ae(n, "no", 3, "Keep reviewing"), r = ae(n, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  At(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = hv(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  ro(u, () => n.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (_) => {
      var S = fv(), M = f(S);
      F(() => j(M, a())), J("click", S, function(...O) {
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
  }), J("click", o, (_) => _.target === e(s) && n.onno()), J("keydown", o, (_) => _.stopPropagation()), J("click", g, function(..._) {
    n.onyes?.apply(this, _);
  }), y(t, o), zt();
}
Nt(["click", "keydown"]);
const kr = 236, vv = 300, es = 6, xo = 8, Bl = 12, gv = 42, Ki = 58, Yu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function Uu(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: qu(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function pv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Gi(a, s, r, n)), s = [];
  }, l = Uu(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    a.push({ day: i, top: r, height: Ki, indices: u }), r += Ki;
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
          r = Gi(a, [{ unit: d, items: _, first: !S, last: M }], r, n, m);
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
function Wu(t, n) {
  return rs(t) || rs(n) ? Bl : es;
}
function Sr(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= es * (s.items.length - 1) + (rs(s) ? xo * 2 : 0), o && (a -= Wu(t[o - 1], s));
    for (const l of s.items) r += Yu(l);
  }), r ? a / r : 1 / 0;
}
function Gi(t, n, a, r, s = 0) {
  const o = Sr(n, r), l = s ? Math.min(o, s) : o <= vv ? o : kr, i = Math.round(l), c = n.some(rs), { first: u, last: d } = n[0], v = c && u ? gv : 0, h = d ? xo : es;
  c && t.at(-1)?.panels?.length === 0 && (a += Bl - es);
  const g = [], k = [];
  let m = 0;
  n.forEach((S, M) => {
    M && (m += Wu(n[M - 1], S));
    const O = Math.round(m);
    if (rs(S) && (m += xo), S.items.forEach((C, H) => {
      H && (m += es);
      const A = Math.round(m);
      m += Yu(C) * l, g.push({ index: C.index, twin: C.twin, x: A, y: v, w: Math.round(m) - A, h: i });
    }), rs(S)) {
      m += xo;
      const { g: C, size: H } = S.unit, A = s ? r : Math.round(m) - O;
      k.push({ g: C, size: H, x: O, w: A, h: v + i + h, label: u, last: d });
    }
  });
  const _ = v + i + (c ? h : 0);
  return t.push({ top: a, height: _, tiles: g, panels: k }), a + _ + (c ? d ? Bl : 0 : es);
}
function mv(t, n, a) {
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
function bv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function dl(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const ko = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function Ku(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const _v = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function Xi(t, n, a, r = Ku(n)) {
  const s = n.filter((l) => ko[t].has(l, r, a)), o = Uu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function wv(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function di(t) {
  try {
    const n = Uint8Array.from(atob(t), (D) => D.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, v = r >> 15, h = Math.max(3, v ? c ? 5 : 7 : r & 7), g = Math.max(3, v ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, m = 0;
    const _ = (D, G, W) => {
      const ge = [];
      for (let te = 0; te < G; te++)
        for (let se = te ? 0 : 1; se * G < D * (G - te); se++) {
          const ie = n[k + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          ge.push((ie / 7.5 - 1) * W);
        }
      return ge;
    }, S = _(h, g, i), M = _(3, 3, u * 1.25), O = _(3, 3, d * 1.25), C = h / g, H = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), A = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), z = document.createElement("canvas");
    z.width = H, z.height = A;
    const N = z.getContext("2d", { willReadFrequently: !0 }), I = N.createImageData(H, A), x = [], R = [];
    for (let D = 0, G = 0; D < A; D++)
      for (let W = 0; W < H; W++, G += 4) {
        let ge = s, te = o, se = l;
        for (let Q = 0; Q < h; Q++) x[Q] = Math.cos(Math.PI / H * (W + 0.5) * Q);
        for (let Q = 0; Q < g; Q++) R[Q] = Math.cos(Math.PI / A * (D + 0.5) * Q);
        for (let Q = 0, ne = 0; Q < g; Q++)
          for (let V = Q ? 0 : 1; V * g < h * (g - Q); V++, ne++)
            ge += S[ne] * x[V] * R[Q] * 2;
        for (let Q = 0, ne = 0; Q < 3; Q++)
          for (let V = Q ? 0 : 1; V < 3 - Q; V++, ne++) {
            const Se = x[V] * R[Q] * 2;
            te += M[ne] * Se, se += O[ne] * Se;
          }
        const ie = ge - 2 / 3 * te, me = (3 * ge - ie + se) / 2, U = me - se;
        I.data[G] = Math.max(0, Math.min(255, Math.round(255 * me))), I.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), I.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ie))), I.data[G + 3] = 255;
      }
    return N.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var yv = /* @__PURE__ */ E("<span> </span>"), xv = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), kv = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Sv(t, n) {
  Pt(n, !0);
  const a = /* @__PURE__ */ Y(() => [
    n.best && "Best",
    Co(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = kv();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  yt(c, 20, () => e(a), (g) => g, (g, k) => {
    var m = yv();
    let _;
    var S = f(m);
    F(
      (M) => {
        _ = Ve(m, 1, "svelte-1q5l86f", null, _, M), j(S, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Co(n.shot) })
      ]
    ), y(g, m);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var k = ln("Discard");
      y(g, k);
    }, h = (g) => {
      var k = xv(), m = $e(k), _ = f(m);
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
        "background-image": n.shot.th ? `url(${di(n.shot.th)})` : null
      }),
      () => Ll(n.shot)
    ]
  ), J("contextmenu", r, function(...g) {
    n.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), y(t, r), zt();
}
Nt(["contextmenu", "click"]);
const Gu = "photos.theme", Xu = "dark", Mv = { dark: "#000000", light: "#ffffff" };
function Vu(t) {
  return document.documentElement.dataset.theme = t, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Mv[t]), t;
}
function fi() {
  return document.documentElement.dataset.theme === "light" ? "light" : Xu;
}
function Ev() {
  const t = localStorage.getItem(Gu);
  return Vu(t === "dark" || t === "light" ? t : Xu);
}
function hi(t) {
  return localStorage.setItem(Gu, t), Vu(t);
}
var Tv = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Av = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Rv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Hl(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ ee(It(fi()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Rv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Tv();
      y(u, d);
    }, c = (u) => {
      var d = Av();
      y(u, d);
    };
    X(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    ue(s, "title", e(r)), ue(s, "aria-label", e(r));
  }), J("click", s, () => b(a, hi(e(a) === "dark" ? "light" : "dark"), !0)), y(t, s), zt();
}
Nt(["click"]);
var Pv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), zv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Jo(t, n) {
  Pt(n, !0);
  let a = ae(n, "title", 3, "Add photos"), r = ae(n, "children", 3, void 0), s = ae(n, "wide", 3, !1), o = ae(n, "height", 15, 0);
  var l = zv();
  let i;
  var c = f(l), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  {
    var g = (S) => {
      var M = Gn(), O = $e(M);
      ro(O, r), y(S, M);
    }, k = (S) => {
      var M = Pv(), O = f(M);
      F(() => j(O, a())), y(S, M);
    };
    X(h, (S) => {
      r() ? S(g) : S(k, -1);
    });
  }
  var m = p(v, 2), _ = f(m);
  Hl(_, {}), wn(c, (S) => yn?.(S)), ps(() => pr(c, "clientHeight", o)), F(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), y(t, l), zt();
}
Nt(["click"]);
var Ov = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Cv = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Lv = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Nv = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Iv = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Dv = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), Fv = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), jv = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Bv = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Hv(t, n) {
  Pt(n, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => n.members[n.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? n.group.find((le) => le.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const le = n.members.findIndex((Ae) => Ae.g === e(r).g), _e = n.members.filter((Ae) => Ae.g === e(r).g).length, Xe = _e > a ? n.index : le + Math.floor((_e - 1) / 2), st = Math.max(0, Math.min(Xe - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(st, st + a).map((Ae, Te) => ({ item: Ae, at: st + Te }));
  }), l = /* @__PURE__ */ Y(() => n.members.map((le, _e) => ({ item: le, at: _e })).filter(({ item: le, at: _e }) => Math.abs(_e - n.index) < 2 || le.g === e(r).g && Math.abs(_e - n.index) < 12));
  let i = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(0);
  function u(le) {
    if (!le.w || !le.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / le.w, e(c) / le.h);
    return { w: Math.round(le.w * _e), h: Math.round(le.h * _e) };
  }
  let d = /* @__PURE__ */ ee(null);
  At(() => {
    e(d).showModal(), e(d).focus();
  });
  let v = /* @__PURE__ */ ee(null);
  At(() => {
    n.index, e(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Bv(), g = f(h), k = f(g), m = f(k), _ = p(k, 2), S = f(_), M = p(_, 2);
  {
    var O = (le) => {
      var _e = Ov(), Xe = f(_e);
      F((st) => j(Xe, st), [() => Co(e(r))]), y(le, _e);
    }, C = /* @__PURE__ */ Y(() => Co(e(r)));
    X(M, (le) => {
      e(C) && le(O);
    });
  }
  var H = p(M, 4), A = f(H), z = p(H, 2);
  wn(z, (le) => yn?.(le));
  var N = p(g, 2), I = f(N);
  wn(I, (le) => yn?.(le));
  var x = p(I, 2);
  let R;
  var D = f(x);
  yt(D, 21, () => e(l), ({ item: le, at: _e }) => le.s, (le, _e) => {
    let Xe = () => e(_e).item, st = () => e(_e).at;
    const Ae = /* @__PURE__ */ Y(() => u(Xe()));
    var Te = Cv();
    let Je, Ue;
    F(
      (tt, ot) => {
        ue(Te, "src", tt), Je = Ve(Te, 1, "svelte-nogjv9", null, Je, { now: st() === n.index }), Ue = Bt(Te, "", Ue, ot);
      },
      [
        () => Ch(Xe()),
        () => ({
          width: `${e(Ae).w ?? ""}px`,
          height: `${e(Ae).h ?? ""}px`,
          "background-image": `url(${Ll(Xe()) ?? ""})`
        })
      ]
    ), y(le, Te);
  });
  var G = p(D, 2);
  {
    var W = (le) => {
      var _e = Lv();
      y(le, _e);
    };
    X(G, (le) => {
      e(s) && le(W);
    });
  }
  var ge = p(x, 2);
  {
    var te = (le) => {
      const _e = /* @__PURE__ */ Y(() => u(e(s)));
      var Xe = Nv(), st = f(Xe), Ae = f(st);
      let Te;
      var Je = p(st, 2), Ue = f(Je);
      F(
        (tt) => {
          ue(Ae, "src", `/d/${e(s).s ?? ""}.webp?now`), Te = Bt(Ae, "", Te, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), j(Ue, `Already in your library${tt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Nl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(le, Xe);
    };
    X(ge, (le) => {
      e(s) && le(te);
    });
  }
  var se = p(ge, 2);
  wn(se, (le) => yn?.(le));
  var ie = p(N, 2), me = f(ie);
  yt(me, 21, () => e(o), ({ item: le, at: _e }) => le.s, (le, _e) => {
    let Xe = () => e(_e).item, st = () => e(_e).at;
    var Ae = Iv();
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
      [() => Ll(Xe())]
    ), J("click", Ae, () => n.ongo(st() - n.index)), y(le, Ae);
  }), Ln(me, (le) => b(v, le), () => e(v));
  var U = p(me, 2), Q = f(U);
  {
    var ne = (le) => {
      var _e = Fv(), Xe = f(_e);
      {
        var st = (Te) => {
          var Je = Dv(), Ue = p($e(Je));
          F(() => j(Ue, ` of ${n.group.length ?? ""}`)), y(Te, Je);
        }, Ae = (Te) => {
          var Je = ln();
          F((Ue) => j(Je, `${Ue ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), y(Te, Je);
        };
        X(Xe, (Te) => {
          n.best ? Te(st) : Te(Ae, -1);
        });
      }
      y(le, _e);
    };
    X(Q, (le) => {
      n.group.length > 1 && le(ne);
    });
  }
  var V = p(Q, 2);
  let Se;
  var xe = f(V), de = p(V, 2), Me = f(de), ke = p(Me), Be = f(ke), fe = p(de, 2);
  {
    var Re = (le) => {
      var _e = jv();
      J("click", _e, function(...Xe) {
        n.onbest?.apply(this, Xe);
      }), y(le, _e);
    };
    X(fe, (le) => {
      n.group.length > 1 && le(Re);
    });
  }
  wn(U, (le) => yn?.(le)), Ln(h, (le) => b(d, le), () => e(d)), F(
    (le, _e, Xe, st) => {
      ue(h, "aria-label", e(r).files[0]), j(m, le), j(S, `${_e ?? ""}${Xe ?? ""} · ${st ?? ""}`), j(A, `${n.index + 1} of ${n.members.length ?? ""}`), I.disabled = n.index === 0, R = Ve(x, 1, "svelte-nogjv9", null, R, { out: !n.kept[e(r).s] }), se.disabled = n.index === n.members.length - 1, Se = Ve(V, 1, "state svelte-nogjv9", null, Se, { gone: !n.kept[e(r).s] }), j(xe, n.kept[e(r).s] ? "Keeping" : "Discarded"), j(Me, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), j(Be, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Nl(qu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), Tt("cancel", h, (le) => {
    le.preventDefault(), n.onclose();
  }), Tt("wheel", h, (le) => le.preventDefault()), J("click", z, function(...le) {
    n.onclose?.apply(this, le);
  }), J("click", I, () => n.ongo(-1)), pr(D, "clientWidth", (le) => b(i, le)), pr(D, "clientHeight", (le) => b(c, le)), J("click", se, () => n.ongo(1)), J("click", de, function(...le) {
    n.onflip?.apply(this, le);
  }), y(t, h), zt();
}
Nt(["click"]);
var qv = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Yv = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Uv = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Wv = /* @__PURE__ */ E("<div><!></div>"), Kv = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Gv = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), Xv = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Vv = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), Jv = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Zv = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Vi = /* @__PURE__ */ E("<li> </li>"), Qv = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), $v = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), eg = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), tg = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ng = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ag = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function rg(t, n) {
  Pt(n, !0);
  let a = ae(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(It({})), l = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ ee(!1), k = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ee([]), _ = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ ee(0), M = /* @__PURE__ */ ee(0), O = /* @__PURE__ */ ee(800), C = /* @__PURE__ */ ee(56);
  const H = /* @__PURE__ */ Y(() => Ku(e(s))), A = /* @__PURE__ */ Y(() => new Set([...e(H).values()].filter(($) => $.length > 1).map(($) => dl($).s))), z = /* @__PURE__ */ Y(() => pv(e(u), e(S))), N = /* @__PURE__ */ Y(() => e(z).rows.filter(($) => $.top + $.height > e(M) - r && $.top < e(M) + e(O) + r)), I = /* @__PURE__ */ Y(() => {
    const $ = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? ($.keeping += 1, $.bytes += oe.bytes, oe.k === "video" && ($.videos += 1)) : oe.old || ($.discarding += 1);
    return $;
  }), x = /* @__PURE__ */ Y(() => Dl(e(I).keeping - e(I).videos, e(I).videos)), R = /* @__PURE__ */ Y(() => Object.keys(ko).map(($) => [
    $,
    e(s).reduce((oe, Ce) => oe + (ko[$].has(Ce, e(H), e(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      b(s, _v((await la.shots()).shots)), b(o, Object.fromEntries(e(s).map(($) => [$.s, $.keep])), !0), e(l) ? b(u, Xi(e(c), e(s), e(o))) : await te(W.view ?? e(c)), b(l, !0);
    } catch ($) {
      b(i, $.message, !0);
    }
  }
  const G = "photos.import.places";
  let W = {};
  const ge = () => {
    e(l) && (W = {
      ...W,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(W)));
  };
  cn(() => {
    const $ = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    $.of === n.batch.created_at && (W = $), D();
  });
  async function te($) {
    ge();
    const oe = $ === e(c) && e(l) ? 0 : W[$] ?? 0;
    b(c, $, !0), b(u, Xi($, e(s), e(o), e(H))), b(d, 0), b(v, h = !1, !0), await gr(), scrollTo(0, oe);
  }
  let se = Promise.resolve();
  function ie($) {
    for (const [oe, Ce] of $) e(o)[oe] = Ce;
    se = se.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Ce = $.filter((Ne) => Ne[1] === oe).map((Ne) => Ne[0]);
          Ce.length && await la.choose(oe ? "keep" : "discard", Ce);
        }
        b(i, "");
      } catch (oe) {
        await D(), b(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function me($) {
    const oe = $.filter(([Ce, Ne]) => e(o)[Ce.s] !== Ne).map(([Ce, Ne]) => [Ce.s, Ne]);
    return oe.length ? (b(m, [
      ...e(m),
      oe.map(([Ce, Ne]) => [Ce, !Ne])
    ]), ie(oe), !0) : !1;
  }
  function U() {
    const $ = e(m).at(-1);
    if (!$) return;
    b(m, e(m).slice(0, -1)), ie($);
    const oe = e(u).findIndex((Ce) => Ce.s === $[0][0]);
    oe >= 0 && xe(oe);
  }
  const Q = ($, oe) => me(e(H).get($).map((Ce) => [Ce, oe]));
  function ne($) {
    const oe = dl(e(H).get($));
    me(e(H).get($).map((Ce) => [Ce, Ce === oe])), e(g) && e(u).includes(oe) && xe(e(u).indexOf(oe));
  }
  function V($) {
    b(d, $, !0), h = b(g, !0);
  }
  function Se($) {
    const oe = [
      { label: "Open", run: () => V(e(u).indexOf($)) },
      {
        label: e(o)[$.s] ? "Discard" : "Keep",
        run: () => me([[$, !e(o)[$.s]]])
      }
    ];
    return e(H).get($.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ne($.g)
      },
      { label: "Keep all alike", run: () => Q($.g, !0) },
      { label: "Discard all alike", run: () => Q($.g, !1) }
    ];
  }
  async function xe($) {
    b(d, Math.min(Math.max($, 0), e(u).length - 1), !0), b(v, h = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await gr();
    const oe = de(e(d));
    if (!oe) return;
    const Ce = e(C) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Ce - innerHeight + 90 });
  }
  const de = ($) => e(z).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index === $));
  function Me() {
    const $ = de(e(d)), oe = $ && $.top + e(C) + 30 - scrollY;
    return h && $ && oe + $.height > e(C) && oe < innerHeight;
  }
  function ke($) {
    if (!$.movementX && !$.movementY) return;
    const oe = $.target.closest("[data-shot]");
    oe && (b(d, Number(oe.dataset.at), !0), h = !0, b(v, !1));
  }
  function Be($) {
    if (e(k) || e(_) || !e(u).length || $.altKey || $.metaKey) return;
    const oe = $.key.length === 1 ? $.key.toLowerCase() : $.key, Ce = e(u)[e(d)];
    if ($.ctrlKey) {
      if (oe !== "z") return;
      U();
    } else if (oe === "Escape") b(g, !1);
    else if (oe === "?") b(k, "keys");
    else if (oe === "u") U();
    else {
      if ((oe === "Enter" || oe === " ") && $.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (fe.has(oe)) {
        if (!e(g) && !Me()) xe(le());
        else if (e(g) && (oe === "ArrowUp" || oe === "ArrowDown"))
          xe(bv(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) xe(mv(e(z).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          b(g, !e(g)), b(v, !0);
        else if (oe === "a") Q(Ce.g, !0);
        else if (oe === "b") ne(Ce.g);
        else if (oe === "k") me([[Ce, !0]]);
        else if ((oe === "x" || oe === "Delete") && $.shiftKey) Q(Ce.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Ne = e(o)[Ce.s];
          me([[Ce, !Ne]]), Ne && e(g) && xe(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !$.ctrlKey && oe.length === 1 && b(v, h, !0), $.preventDefault();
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
  function Re($) {
    const oe = $.filter((Ce) => e(u)[Ce].k === "video").length;
    return Dl($.length - oe, oe);
  }
  function le() {
    return e(z).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function _e($) {
    const oe = e(H).get($.g), Ce = oe.filter((nt) => e(o)[nt.s]), Ne = $.size < oe.length ? `${$.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Ne : "Like one you have",
      twin: oe.length > 1 && oe.some((nt) => nt.twin) ? "and like one you have" : "",
      keeping: Ce.length < oe.length ? `keeping ${Ce.length ? mt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === dl(oe),
      all: Ce.length === oe.length,
      none: !Ce.length
    };
  }
  var Xe = ag();
  Tt("keydown", an, Be), Tt("pagehide", an, ge);
  var st = $e(Xe);
  Jo(st, {
    wide: !0,
    get height() {
      return e(C);
    },
    set height($) {
      b(C, $, !0);
    },
    children: ($, oe) => {
      var Ce = Gn(), Ne = $e(Ce);
      yt(Ne, 17, () => e(R), ([nt, ut]) => nt, (nt, ut) => {
        var De = /* @__PURE__ */ Y(() => zr(e(ut), 2));
        let K = () => e(De)[0], be = () => e(De)[1];
        var Ie = Gn(), We = $e(Ie);
        {
          var qe = (He) => {
            var Ze = qv();
            let ft;
            var ze = f(Ze), et = p(ze), bt = f(et);
            F(
              (re) => {
                ft = Ve(Ze, 1, "menu", null, ft, { on: e(c) === K() }), ue(Ze, "aria-pressed", e(c) === K()), j(ze, `${ko[K()].label ?? ""} `), j(bt, re);
              },
              [() => mt(be())]
            ), J("click", Ze, () => te(K())), y(He, Ze);
          };
          X(We, (He) => {
            (be() || K() === "all" || K() === e(c)) && He(qe);
          });
        }
        y(nt, Ie);
      }), y($, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ae = p(st, 2);
  let Te;
  var Je = f(Ae);
  let Ue;
  yt(Je, 21, () => e(N), ($) => $.top, ($, oe) => {
    var Ce = Gn(), Ne = $e(Ce);
    {
      var nt = (De) => {
        var K = Gv();
        let be;
        var Ie = f(K);
        yt(Ie, 17, () => e(oe).panels, (qe) => qe.x, (qe, He) => {
          var Ze = Wv();
          let ft, ze;
          var et = f(Ze);
          {
            var bt = (re) => {
              const we = /* @__PURE__ */ Y(() => _e(e(He)));
              var Ye = Uv(), Ge = $e(Ye), at = f(Ge), ht = f(at), kt = p(at, 2);
              {
                var St = (wt) => {
                  var vt = ln();
                  F((pt) => j(vt, pt), [
                    () => [e(we).twin, e(we).keeping].filter(Boolean).join(", ")
                  ]), y(wt, vt);
                };
                X(kt, (wt) => {
                  e(He).w > 480 && wt(St);
                });
              }
              var _t = p(Ge, 2);
              {
                var dt = (wt) => {
                  var vt = Yv(), pt = $e(vt), qt = p(pt, 2), Ht = p(qt, 2);
                  F(() => {
                    pt.disabled = e(we).best, qt.disabled = e(we).all, Ht.disabled = e(we).none;
                  }), J("click", pt, () => ne(e(He).g)), J("click", qt, () => Q(e(He).g, !0)), J("click", Ht, () => Q(e(He).g, !1)), y(wt, vt);
                };
                X(_t, (wt) => {
                  e(we).several && wt(dt);
                });
              }
              F(() => j(ht, e(we).says)), y(re, Ye);
            };
            X(et, (re) => {
              e(He).label && re(bt);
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
        yt(We, 17, () => e(oe).tiles, (qe) => qe.twin ? `twin ${qe.x}` : e(u)[qe.index].s, (qe, He) => {
          var Ze = Gn(), ft = $e(Ze);
          {
            var ze = (bt) => {
              var re = Kv();
              let we;
              var Ye = f(re);
              F(() => {
                we = Bt(re, "", we, {
                  left: `${e(He).x ?? ""}px`,
                  top: `${e(He).y ?? ""}px`,
                  width: `${e(He).w ?? ""}px`,
                  height: `${e(He).h ?? ""}px`
                }), ue(Ye, "src", `/t/${e(He).twin.s ?? ""}.webp?now`);
              }), y(bt, re);
            }, et = (bt) => {
              const re = /* @__PURE__ */ Y(() => e(u)[e(He).index]);
              {
                let we = /* @__PURE__ */ Y(() => e(A).has(e(re).s)), Ye = /* @__PURE__ */ Y(() => e(v) && e(d) === e(He).index);
                Sv(bt, {
                  get shot() {
                    return e(re);
                  },
                  get box() {
                    return e(He);
                  },
                  get kept() {
                    return e(o)[e(re).s];
                  },
                  get best() {
                    return e(we);
                  },
                  get focused() {
                    return e(Ye);
                  },
                  onopen: () => V(e(He).index),
                  onflip: () => me([[e(re), !e(o)[e(re).s]]]),
                  onmenu: (Ge) => {
                    Ge.preventDefault(), b(d, e(He).index, !0), b(_, { x: Ge.clientX, y: Ge.clientY, shot: e(re) });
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
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), y(De, K);
      }, ut = (De) => {
        var K = Xv();
        let be;
        var Ie = f(K), We = p(Ie), qe = f(We);
        F(
          (He, Ze) => {
            be = Bt(K, "", be, { top: `${e(oe).top ?? ""}px` }), j(Ie, `${He ?? ""} `), j(qe, Ze);
          },
          [
            () => Nl(e(oe).day),
            () => Re(e(oe).indices)
          ]
        ), y(De, K);
      };
      X(Ne, (De) => {
        e(oe).tiles ? De(nt) : De(ut, -1);
      });
    }
    y($, Ce);
  });
  var tt = p(Je, 2);
  {
    var ot = ($) => {
      var oe = Vv(), Ce = f(oe);
      F(() => j(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y($, oe);
    };
    X(tt, ($) => {
      e(l) && !e(u).length && $(ot);
    });
  }
  var xt = p(Ae, 2);
  {
    var Le = ($) => {
      var oe = Zv(), Ce = f(oe);
      {
        var Ne = (bt) => {
          var re = Jv(), we = f(re);
          F(() => j(we, e(i) || a())), y(bt, re);
        };
        X(Ce, (bt) => {
          (e(i) || a()) && bt(Ne);
        });
      }
      var nt = p(Ce, 2), ut = f(nt);
      let De;
      var K = p(f(ut)), be = f(K), Ie = p(K, 4);
      let We;
      var qe = f(Ie), He = p(ut, 2), Ze = p(He, 2), ft = p(Ze, 2), ze = p(ft, 2), et = f(ze);
      wn(nt, (bt) => yn?.(bt)), F(
        (bt, re, we) => {
          De = Bt(ut, "", De, bt), j(be, re), We = Ve(Ie, 1, "svelte-1bn1j5r", null, We, { some: e(I).discarding }), j(qe, we), ft.disabled = !e(m).length, ze.disabled = !e(l), j(et, e(x) ? `Add ${e(x)}` : "Finish");
        },
        [
          () => ({ "--digits": `${mt(e(s).length).length ?? ""}ch` }),
          () => mt(e(I).keeping),
          () => mt(e(I).discarding)
        ]
      ), J("click", He, () => b(k, "cancel")), J("click", Ze, () => b(k, "keys")), J("click", ft, U), J("click", ze, () => b(k, "add")), y($, oe);
    };
    X(xt, ($) => {
      (e(l) || e(i)) && $(Le);
    });
  }
  var Ke = p(xt, 2);
  {
    var he = ($) => {
      {
        let oe = /* @__PURE__ */ Y(() => Se(e(_).shot));
        ui($, {
          get x() {
            return e(_).x;
          },
          get y() {
            return e(_).y;
          },
          get items() {
            return e(oe);
          },
          onclose: () => b(_, null)
        });
      }
    };
    X(Ke, ($) => {
      e(_) && $(he);
    });
  }
  var ve = p(Ke, 2);
  {
    var Pe = ($) => {
      const oe = /* @__PURE__ */ Y(() => e(H).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ Y(() => e(A).has(e(u)[e(d)].s));
        Hv($, {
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
            return e(oe);
          },
          ongo: (Ne) => xe(e(d) + Ne),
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
    X(ve, ($) => {
      e(g) && e(u)[e(d)] && $(Pe);
    });
  }
  var Ee = p(ve, 2);
  {
    var lt = ($) => {
      {
        let oe = /* @__PURE__ */ Y(() => e(x) ? `Add ${e(x)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ Y(() => e(x) ? `Add ${e(x)}` : "Finish");
        ul($, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => b(k, ""),
          onyes: async () => {
            b(k, ""), await se, n.onadd();
          },
          children: (Ne, nt) => {
            var ut = Qv(), De = f(ut);
            {
              var K = (Ze) => {
                var ft = Vi(), ze = f(ft);
                F((et) => j(ze, `${et ?? ""} will be copied into the library.`), [() => In(e(I).bytes)]), y(Ze, ft);
              };
              X(De, (Ze) => {
                e(x) && Ze(K);
              });
            }
            var be = p(De, 2);
            {
              var Ie = (Ze) => {
                var ft = Vi(), ze = f(ft);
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
              [() => Vo(n.batch.source)]
            ), y(Ne, ut);
          },
          $$slots: { default: !0 }
        });
      }
    }, ct = ($) => {
      ul($, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => b(k, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (oe, Ce) => {
          var Ne = $v();
          y(oe, Ne);
        },
        $$slots: { default: !0 }
      });
    }, Mt = ($) => {
      ul($, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => b(k, ""),
        onyes: () => b(k, ""),
        children: (oe, Ce) => {
          var Ne = ng(), nt = $e(Ne);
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
            ([ut, De]) => ut,
            (ut, De) => {
              var K = /* @__PURE__ */ Y(() => zr(De, 2));
              let be = () => e(K)[0], Ie = () => e(K)[1];
              var We = tg(), qe = $e(We);
              yt(qe, 20, () => be().split(" "), (ft) => ft, (ft, ze) => {
                var et = eg(), bt = f(et);
                F(() => j(bt, ze)), y(ft, et);
              });
              var He = p(qe, 2), Ze = f(He);
              F(() => j(Ze, Ie())), y(ut, We);
            }
          ), y(oe, Ne);
        },
        $$slots: { default: !0 }
      });
    };
    X(Ee, ($) => {
      e(k) === "add" ? $(lt) : e(k) === "cancel" ? $(ct, 1) : e(k) === "keys" && $(Mt, 2);
    });
  }
  F(() => {
    Te = Bt(Ae, "", Te, { "padding-top": `${e(C) + 30}px` }), Ue = Bt(Je, "", Ue, { height: `${e(z).height ?? ""}px` });
  }), ph("y", () => e(M), ($) => b(M, $, !0)), Du("innerHeight", ($) => b(O, $, !0)), J("pointermove", Je, ke), pr(Je, "clientWidth", ($) => b(S, $)), y(t, Xe), zt();
}
Nt(["click", "pointermove"]);
var sg = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), og = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), lg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), ig = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function cg(t, n) {
  Pt(n, !0);
  let a = ae(n, "error", 3, ""), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(void 0);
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
  ii(t, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var k = ig(), m = p($e(k), 2);
      yt(
        m,
        17,
        () => e(s) ?? [],
        (x) => x.path,
        (x, R) => {
          var D = sg(), G = p(f(D), 2), W = f(G), ge = f(W), te = p(W, 2), se = f(te), ie = p(G, 2), me = f(ie);
          F(
            (U, Q) => {
              D.disabled = !!e(l), ue(D, "title", e(R).path), j(ge, e(R).label || "Card"), j(se, `${U ?? ""} · ${Q ?? ""} on it`), j(me, e(l) === e(R).path ? "Starting…" : "Find new photos");
            },
            [
              () => Vo(e(R).path, 40),
              () => In(e(R).used)
            ]
          ), J("click", D, () => v(e(R).path)), y(x, D);
        },
        (x) => {
          var R = og(), D = f(R);
          F(() => j(D, e(s) ? "Put a card in and it will show up here." : "")), y(x, R);
        }
      );
      var _ = p(m, 2), S = p(f(_), 2), M = f(S);
      Xl(M);
      var O = p(M, 2), C = f(O), H = p(O, 2);
      let A;
      var z = f(H);
      Ln(H, (x) => b(c, x), () => e(c));
      var N = p(_, 2);
      {
        var I = (x) => {
          var R = lg(), D = f(R);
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
      }), Js(M, () => e(r), (x) => b(r, x)), J("click", O, d), y(h, k);
    },
    $$slots: { default: !0 }
  }), zt();
}
Nt(["click"]);
var ug = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), dg = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), fg = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), hg = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), vg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), gg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), pg = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), mg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), bg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), _g = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function wg(t, n) {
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
  ], s = /* @__PURE__ */ Y(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? In(k) : mt(k), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), v = /* @__PURE__ */ Y(() => e(d) > 0.05 ? Nh(e(l).left) : ""), h = /* @__PURE__ */ Y(() => r.filter(([k]) => k === "new" || n.batch?.counts[k])), g = /* @__PURE__ */ Y(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ Y(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ii(t, {
      get title() {
        return e(k);
      },
      children: (m, _) => {
        var S = _g(), M = $e(S), O = f(M), C = p(M, 2);
        {
          var H = (A) => {
            var z = bg(), N = $e(z);
            Vs(N, () => e(i), (U) => {
              var Q = ug();
              let ne;
              var V = f(Q);
              let Se;
              F(
                (xe) => {
                  ne = Ve(Q, 1, "track svelte-1p70u5a", null, ne, { unknown: n.running && !e(d) }), ue(Q, "aria-label", a[e(o)[e(i)]]), ue(Q, "aria-valuenow", xe), Se = Bt(V, "", Se, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, Q);
            });
            var I = p(N, 2), x = f(I), R = f(x), D = p(x, 2), G = f(D), W = p(I, 2);
            yt(W, 22, () => e(o), (U) => U, (U, Q, ne) => {
              var V = fg();
              let Se;
              var xe = f(V), de = f(xe);
              {
                var Me = (Be) => {
                  var fe = dg();
                  y(Be, fe);
                };
                X(de, (Be) => {
                  e(ne) < e(i) && Be(Me);
                });
              }
              var ke = p(xe);
              F(() => {
                ue(V, "aria-current", e(ne) === e(i) ? "step" : void 0), Se = Ve(V, 1, "svelte-1p70u5a", null, Se, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !n.running
                }), j(ke, ` ${a[Q] ?? ""}`);
              }), y(U, V);
            });
            var ge = p(W, 2);
            {
              var te = (U) => {
                var Q = vg(), ne = f(Q), V = f(ne), Se = f(V), xe = p(V), de = f(xe), Me = p(ne, 2);
                yt(Me, 17, () => e(h), ([ke, Be]) => ke, (ke, Be) => {
                  var fe = /* @__PURE__ */ Y(() => zr(e(Be), 2));
                  let Re = () => e(fe)[0], le = () => e(fe)[1];
                  var _e = hg(), Xe = f(_e), st = f(Xe), Ae = p(Xe), Te = f(Ae);
                  F(
                    (Je) => {
                      Ve(_e, 1, Go(Re()), "svelte-1p70u5a"), j(st, Je), j(Te, le());
                    },
                    [
                      () => n.batch?.files ? mt(n.batch.counts[Re()] ?? 0) : "–"
                    ]
                  ), y(ke, _e);
                }), F(
                  (ke, Be) => {
                    j(Se, ke), j(de, `found${Be ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? mt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${In(n.batch.bytes)}` : ""
                  ]
                ), y(U, Q);
              };
              X(ge, (U) => {
                e(s) || U(te);
              });
            }
            var se = p(ge, 2);
            {
              var ie = (U) => {
                var Q = gg(), ne = p(f(Q), 2);
                J("click", ne, function(...V) {
                  n.onstop?.apply(this, V);
                }), y(U, Q);
              }, me = (U) => {
                var Q = mg(), ne = f(Q);
                let V;
                var Se = f(ne), xe = p(ne, 2);
                {
                  var de = (ke) => {
                    var Be = pg();
                    J("click", Be, function(...fe) {
                      n.oncancel?.apply(this, fe);
                    }), y(ke, Be);
                  };
                  X(xe, (ke) => {
                    e(s) || ke(de);
                  });
                }
                var Me = p(xe, 2);
                F(
                  (ke) => {
                    V = Ve(ne, 1, "svelte-1p70u5a", null, V, ke), j(Se, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), J("click", Me, function(...ke) {
                  n.oncontinue?.apply(this, ke);
                }), y(U, Q);
              };
              X(se, (U) => {
                n.running ? U(ie) : U(me, -1);
              });
            }
            F(
              (U) => {
                j(R, `${U ?? ""} `), j(G, n.running ? e(v) : "");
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
            () => n.batch ? Vo(n.batch.source, 72) : ""
          ]
        ), y(m, S);
      },
      $$slots: { default: !0 }
    });
  }
  zt();
}
Nt(["click"]);
var yg = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), xg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), kg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Sg(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(It(localStorage.getItem(s)));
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
        rg(m, {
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
      var _ = kg(), S = $e(_);
      Jo(S, {});
      var M = p(S, 2), O = f(M);
      {
        var C = (I) => {
          var x = yg(), R = f(x);
          F(() => j(R, e(r) || "Loading…")), y(I, x);
        }, H = (I) => {
          var x = xg();
          y(I, x);
        }, A = (I) => {
          {
            let x = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            cg(I, {
              onscan: (R) => u(() => la.scan(R)),
              get error() {
                return e(x);
              }
            });
          }
        }, z = (I) => {
          iv(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, N = (I) => {
          {
            let x = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), R = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            wg(I, {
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
class Mg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = su(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Eg = /\(.+\)/, Tg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Ag extends Mg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Eg.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Tg.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Uf(s, "change", o)
    );
  }
}
const hs = "G:\\photos", Ji = [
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
function Ju(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = hs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function vi(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Rg(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const Zi = { width: "wide", height: "tall", long_edge: "on the long side" };
function Io(t) {
  const { column: n, op: a, value: r } = t;
  if (n in Zi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Zi[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Pg(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function Zu(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && Pg(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const ho = (t, n = jt, a = jt, r = jt, s = jt) => {
  var o = zg(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  F(
    (g, k) => {
      Ve(l, 1, Go(n()), "svelte-1vgp6n7"), j(i, a()), j(d, g), j(h, k);
    },
    [
      () => r() === void 0 ? "…" : mt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), y(t, o);
};
var zg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Og = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Cg(t, n) {
  Pt(n, !0);
  let a = ae(n, "counts", 3, null), r = ae(n, "files", 3, null), s = ae(n, "filesAt", 3, null), o = ae(n, "stale", 3, !1), l = ae(n, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = Og(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  ho(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(h, 2);
  ho(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = p(u, 2), m = p(f(k), 2), _ = f(m);
  let S;
  var M = f(_);
  ho(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var O = p(M, 2);
  ho(O, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var C = p(_, 2), H = f(C), A = p(m, 2);
  let z;
  var N = f(A);
  {
    var I = (G) => {
      var W = ln("This can take half a minute.");
      y(G, W);
    }, x = (G) => {
      var W = ln("Rules changed since this count. Recounting can take half a minute.");
      y(G, W);
    }, R = (G) => {
      var W = ln();
      F(() => j(W, `Saved rules only, counted at ${s() ?? ""}.`)), y(G, W);
    }, D = (G) => {
      var W = ln("Not counted yet.");
      y(G, W);
    };
    X(N, (G) => {
      e(i) ? G(I) : o() ? G(x, 1) : r() ? G(R, 2) : G(D, -1);
    });
  }
  F(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = Ve(_, 1, "svelte-1vgp6n7", null, S, { outdated: o() || e(i) }), C.disabled = e(i), j(H, e(i) ? "Counting…" : "Recount"), z = Ve(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), J("click", C, function(...G) {
    n.onfiles?.apply(this, G);
  }), y(t, c), zt();
}
Nt(["click"]);
function Qu(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Lg(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Ng(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function $u(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Qi = "";
var Ig = /* @__PURE__ */ E('<span class="badge"> </span>'), Dg = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Fg = /* @__PURE__ */ E('<button class="link">Name people</button>'), jg = /* @__PURE__ */ E('<button class="link">Clear</button>'), Bg = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Hg = /* @__PURE__ */ E('<span class="n"> </span>'), qg = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Yg = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), Ug = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Wg = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function ed(t, n) {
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
  let c = /* @__PURE__ */ ee(It(Qi)), u = /* @__PURE__ */ ee("");
  const d = (C) => r()[C] ?? [], v = /* @__PURE__ */ Y(() => a().find((C) => C.name === e(c)) ?? a().find((C) => d(C.name).length > 0) ?? a().find(({ one: C, options: H }) => !C && H.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ Y(() => (e(v)?.options ?? []).filter((C) => e(h).every((H) => C.label.toLowerCase().includes(H))));
  function k(C) {
    b(c, Qi = C, !0), b(u, "");
  }
  function m(C) {
    C.key !== "Escape" || !e(u) || (C.preventDefault(), C.stopPropagation(), b(u, ""));
  }
  var _ = Wg(), S = f(_);
  yt(S, 23, a, (C) => C.name, (C, H, A, z) => {
    const N = /* @__PURE__ */ Y(() => d(e(H).name).length);
    var I = Dg();
    let x;
    var R = f(I), D = f(R), G = p(R, 2);
    {
      var W = (ge) => {
        var te = Ig(), se = f(te);
        F(() => j(se, e(N))), y(ge, te);
      };
      X(G, (ge) => {
        e(N) && ge(W);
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
    ), J("click", I, () => k(e(H).name)), y(C, I);
  });
  var M = p(S, 2);
  {
    var O = (C) => {
      var H = Ug(), A = f(H), z = f(A), N = f(z), I = p(z, 2);
      {
        var x = (se) => {
          var ie = Fg();
          J("click", ie, () => location.assign("/people")), y(se, ie);
        };
        X(I, (se) => {
          e(v).name === "person" && !vn && se(x);
        });
      }
      var R = p(I, 2);
      {
        var D = (se) => {
          var ie = jg();
          J("click", ie, () => s()(e(v).name, [])), y(se, ie);
        }, G = /* @__PURE__ */ Y(() => d(e(v).name).length);
        X(R, (se) => {
          e(G) && se(D);
        });
      }
      var W = p(A, 2);
      {
        var ge = (se) => {
          var ie = Bg();
          F(() => ue(ie, "aria-label", `Search ${e(v).title ?? ""}`)), J("keydown", ie, m), Js(ie, () => e(u), (me) => b(u, me)), y(se, ie);
        };
        X(W, (se) => {
          e(v).options.length > o && se(ge);
        });
      }
      var te = p(W, 2);
      yt(
        te,
        21,
        () => e(g),
        (se) => se.value,
        (se, ie) => {
          const me = /* @__PURE__ */ Y(() => Lg(e(v), r(), e(ie).value));
          var U = qg();
          let Q;
          var ne = f(U), V = p(ne, 2), Se = f(V), xe = p(V, 2);
          {
            var de = (Me) => {
              var ke = Hg(), Be = f(ke);
              F((fe) => j(Be, fe), [() => mt(e(ie).count)]), y(Me, ke);
            };
            X(xe, (Me) => {
              e(ie).count !== null && Me(de);
            });
          }
          F(() => {
            Q = Ve(U, 1, "item", null, Q, { on: e(me) }), ue(U, "role", e(v).one ? "radio" : "checkbox"), ue(U, "aria-checked", e(me)), ue(U, "title", e(ie).label), Ve(ne, 1, Go(e(v).one ? "tickmark" : "box")), j(Se, e(ie).label);
          }), J("click", U, () => s()(e(v).name, Ng(e(v), r(), e(ie).value))), y(se, U);
        },
        (se) => {
          var ie = Yg(), me = f(ie);
          F((U) => j(me, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(se, ie);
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
const td = "photolib.mix";
function Kg(t, n) {
  return t[n.name] ?? n.start;
}
function Gg(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function nd(t) {
  return Object.keys(t).length > 0;
}
function $i(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function ec(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function Xg(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function Vg() {
  try {
    const t = JSON.parse(localStorage.getItem(td) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function Jg(t) {
  try {
    localStorage.setItem(td, JSON.stringify(t));
  } catch {
  }
  return t;
}
var Zg = /* @__PURE__ */ E('<button class="link">Reset</button>'), Qg = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), $g = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), ep = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function ad(t, n) {
  Pt(n, !0);
  let a = ae(n, "groups", 19, () => []), r = ae(n, "mix", 19, () => ({})), s = ae(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ee(It({ ...r() }));
  const l = ju((S) => s()(S), 220);
  mh(() => l.now(Mi(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((S) => S.sliders));
  function c(S, M) {
    b(o, Gg(e(o), S, M), !0), l(Mi(e(o)));
  }
  function u(S) {
    b(o, S, !0), l.now(S);
  }
  var d = ep(), v = f(d), h = p(f(v), 2), g = p(h, 2);
  {
    var k = (S) => {
      var M = Zg();
      J("click", M, () => u({})), y(S, M);
    }, m = /* @__PURE__ */ Y(() => nd(e(o)));
    X(g, (S) => {
      e(m) && S(k);
    });
  }
  var _ = p(v, 2);
  yt(_, 21, a, (S) => S.title, (S, M) => {
    var O = $g(), C = f(O), H = f(C), A = p(C, 2);
    yt(A, 17, () => e(M).sliders, (z) => z.name, (z, N) => {
      const I = /* @__PURE__ */ Y(() => Kg(e(o), e(N)));
      var x = Qg();
      let R;
      var D = f(x), G = f(D), W = p(D, 2);
      let ge;
      var te = f(W);
      F(
        (se) => {
          ue(x, "title", e(N).about), R = Ve(x, 1, "svelte-1t49skv", null, R, { moved: e(N).name in e(o) }), j(G, e(N).label), ge = Bt(W, "", ge, { "--at": (e(I) + 100) / 200 }), Xa(te, e(I)), ue(te, "aria-label", e(N).label), ue(te, "aria-valuetext", se);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), J("input", te, (se) => c(e(N), se.currentTarget.valueAsNumber)), J("dblclick", te, () => c(e(N), e(N).start)), y(z, x);
    }), F(() => j(H, e(M).title)), y(S, O);
  }), J("click", h, () => u(Xg(e(i)))), y(t, d), zt();
}
Nt(["click", "input", "dblclick"]);
var tp = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ns(t, n) {
  Pt(n, !0);
  let a = ae(n, "left", 3, 0), r = /* @__PURE__ */ ee(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = tp();
  let o;
  var l = f(s);
  ro(l, () => n.children), Ln(s, (i) => b(r, i), () => e(r)), wn(s, (i) => yn?.(i)), F(() => {
    ue(s, "aria-label", n.label), o = Bt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    ci?.apply(this, i);
  }), Sa(1, s, () => Lo, () => ({ duration: 180 })), Sa(2, s, () => Lo, () => ({ duration: 110 })), y(t, s), zt();
}
Nt(["keydown"]);
var np = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), ap = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), rp = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), sp = /* @__PURE__ */ E("<!> <!>", 1), op = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), lp = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function rd(t, n) {
  Pt(n, !0);
  let a = ae(n, "offered", 3, null), r = ae(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(n, "none", 3, !1), o = ae(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ ee(null);
  function u(O) {
    const C = { ...n.stacking, ...O };
    r().photos > 0 ? b(c, C, !0) : o()(C);
  }
  function d(O) {
    O !== e(i) && u({ level: O === a().default ? null : O });
  }
  var v = lp(), h = f(v), g = p(f(h), 2);
  let k;
  var m = p(h, 2);
  {
    var _ = (O) => {
      var C = sp(), H = $e(C);
      {
        var A = (I) => {
          var x = ap(), R = p(f(x), 2);
          yt(R, 21, () => e(l), (W) => W.value, (W, ge) => {
            var te = np();
            let se;
            var ie = f(te);
            F(() => {
              se = Ve(te, 1, "segment", null, se, { on: e(ge).value === e(i) }), ue(te, "aria-checked", e(ge).value === e(i)), j(ie, e(ge).label);
            }), J("click", te, () => d(e(ge).value)), y(W, te);
          });
          var D = p(R, 2), G = f(D);
          F((W) => j(G, W), [
            () => e(l).find((W) => W.value === e(i))?.hint ?? ""
          ]), y(I, x);
        };
        X(H, (I) => {
          e(l).length && I(A);
        });
      }
      var z = p(H, 2);
      {
        var N = (I) => {
          var x = rp();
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
      var C = op(), H = f(C), A = f(H), z = p(H, 2), N = f(z), I = p(N, 2);
      F(
        (x) => j(A, `This clears your selection of ${x ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => mt(r().photos)]
      ), J("click", N, () => b(c, null)), J("click", I, () => {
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
  }), J("click", h, () => u({ on: !n.stacking.on })), y(t, v), zt();
}
Nt(["click"]);
const _n = 4, bs = 220, sd = 380, Do = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, tc = 384, ip = 0.9;
function cp(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= tc ? !1 : Math.max(n, a) * r >= tc * ip;
}
const up = 3;
function od(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (Do[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Zo(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const gi = 28, ql = 34, dp = 24, Fo = 28, ld = 14, nc = 6, fp = 2, hp = 0.375, vp = 0.95, gp = 2e-3, pp = 0.01, mp = 0.12, bp = 960, _p = 0.02, wp = 800, yp = 640, xp = 1.5, kp = 3, pi = 8;
function Ja(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + pi && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const ac = 2 ** 20;
function Sp(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? Ja(t, n - 1, s) : void 0;
  for (let v = n; v < t.length; v++) {
    const h = Math.round(Zo(t[v]) * ac) / ac, g = s ? Ja(t, v, s) : u;
    l[v - n + 1] = l[v - n] + h, i[v - n + 1] = i[v - n] + h * od(r, t[v]), c[v - n + 1] = c[v - n] + (g === u ? 0 : 1), u = g;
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
      const g = d(v + 1, h), k = o ? (Fo + _n) * d(v, h) + ld * g : (gi - _n) * g;
      return (a - _n * (h - v - 1) - k + i[h - n] - i[v - n]) / (l[h - n] - l[v - n]);
    }
  };
}
function Mp(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let m = t, _; m < n; m = _) {
    for (_ = m + 1; _ < n && !l(_); ) _++;
    (s || !l(m) || o(m, _) < a * vp) && u.fill(1, m - t, _ - t);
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
        const z = gp + (_ ? pp : mp) * (1 - a / O);
        m === n && !r ? C = 0 : !s && z < C && ([C, H] = [z, 1]);
      }
      s && !l(M) && i(M + 1, m) && (C += _p);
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
function Ep(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - pi, d = Sp(t, n, a, o, l, i), v = a <= yp && c >= sd, h = v ? a * xp : c / (1 + hp * c / a), g = v ? a * kp : wp, k = a <= bp;
  let m = n, _ = n;
  for (; m < u; ) {
    for (; _ < u && d.wide(m, _) * h < a * nc; ) _++;
    const S = d.wide(m, _) * h < a * nc;
    if (S && !r) break;
    const M = Mp(m, _, h, S, k, d);
    S || (M.length = Math.max(1, M.length - fp));
    for (const O of M) {
      const C = O.short || O.height > g;
      s(O.from, O.to, Math.round(C ? h : O.height), C), m = O.to;
    }
  }
  return m;
}
function So(t, n, a, r, s, o, l = null, i = !1, c = bs) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + _n : 0;
  return Ep(n, a, r, s, (h, g, k, m = !1) => {
    const _ = [];
    for (let M = h; l && M < g; M++) {
      const O = Ja(n, M, l), C = M > 0 ? Ja(n, M - 1, l) : void 0;
      O !== C && _.push({ at: M, day: O, month: C === void 0 || O?.slice(0, 7) !== C?.slice(0, 7) });
    }
    const S = _.length && !i ? ql + (h > 0 ? dp : 0) : 0;
    t.push({ top: d + S, height: k, from: h, to: g, lead: S, loose: m, days: _, beside: i }), d += S + k + _n;
  }, o, l, i, c);
}
function $a(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += Fo + _n + (l > t.from ? ld : 0) : l > t.from && (o += gi - _n));
    const i = od(r, n[l]), c = Math.round(Zo(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + _n;
  }
  return s;
}
function fl(t, n, a, r) {
  if (!t.days.length) return [];
  const s = $a(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - _n - Fo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Fo, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - gi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - ql, height: ql };
  });
}
function Tp(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function Ys(t, n) {
  return Do[t] ? Tp(n, Do[t].steps.length) : [];
}
function mi(t, n, a, r) {
  const { steps: s, lean: o } = Do[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, v = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + up * (u + 1) / n) };
  });
}
function hl(t, n, a, r, s) {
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
const vs = [95, 125, 165, bs, 290, sd], bi = vs.flatMap((t, n) => n ? [Math.round(Math.sqrt(vs[n - 1] * t)), t] : [t]);
function ss(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return bi.reduce((a, r) => n(r) < n(a) ? r : a);
}
const Qs = vs[0], _i = vs[vs.length - 1], id = "photos.zoom";
function Ks(t, n, a = vs) {
  const r = ss(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function cd(t) {
  return 100 * Math.log(t / Qs) / Math.log(_i / Qs);
}
function ud(t) {
  return Math.round(Qs * (_i / Qs) ** (t / 100));
}
function Ap() {
  const t = Number(localStorage.getItem(id));
  return t >= Qs && t <= _i ? t : bs;
}
function Rp(t) {
  return localStorage.setItem(id, String(t)), t;
}
var Pp = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), zp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function rc(t, n) {
  Pt(n, !0);
  const a = (v, h = jt, g = jt, k = jt, m = jt, _ = jt, S = jt, M = jt, O = jt) => {
    const C = /* @__PURE__ */ Y(() => Ks(n.size, h()));
    var H = Pp(), A = f(H), z = f(A);
    F(() => {
      ue(H, "title", k()), ue(H, "aria-label", g()), ue(H, "aria-disabled", e(C) === null), ue(z, "x", m()), ue(z, "y", _()), ue(z, "width", S()), ue(z, "height", M()), ue(z, "rx", O());
    }), J("click", H, () => e(C) !== null && n.onzoom(e(C))), y(v, H);
  }, r = /* @__PURE__ */ Y(() => cd(n.size));
  function s(v) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!h) return;
    v.preventDefault();
    const g = Ks(n.size, h, bi);
    g !== null && n.onzoom(g);
  }
  var o = zp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (v) => {
      c = Bt(i, "", c, { "--at": e(r) / 100 }), ue(u, "aria-valuetext", `${v ?? ""} pixels tall`), Xa(u, e(r));
    },
    [() => ss(n.size)]
  ), J("keydown", u, s), J("input", u, (v) => n.onzoom(ud(v.currentTarget.valueAsNumber))), y(t, o), zt();
}
Nt(["click", "keydown", "input"]);
var Op = /* @__PURE__ */ E('<span class="badge"> </span>'), Cp = /* @__PURE__ */ E("Filters<!>", 1), Lp = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Np = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Ip = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Dp = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Fp = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), jp = /* @__PURE__ */ E("<div><!> <!></div>"), Bp = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Hp = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qp = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), Yp = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Up = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Wp = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Kp = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Gp = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Xp = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Vp = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), Jp = /* @__PURE__ */ E('<button class="menu go"> </button>'), Zp = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Qp = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), $p = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), e1 = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function t1(t, n) {
  Pt(n, !0);
  const a = (ze, et = jt, bt) => {
    let re = /* @__PURE__ */ eo(() => Kl(bt?.(), !1));
    var we = Lp();
    let Ye;
    var Ge = f(we);
    {
      var at = (_t) => {
        var dt = ln();
        F(() => j(dt, e(Me))), y(_t, dt);
      }, ht = (_t) => {
        var dt = ln("Style");
        y(_t, dt);
      }, kt = (_t) => {
        var dt = Cp(), wt = p($e(dt));
        {
          var vt = (pt) => {
            var qt = Op(), Ht = f(qt);
            F(() => j(Ht, e(ke))), y(pt, qt);
          };
          X(wt, (pt) => {
            e(ke) && pt(vt);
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
      Ye = Ve(we, 1, "menu svelte-zne36e", null, Ye, { open: e(me) === et(), on: e(re) }), ue(we, "aria-expanded", e(me) === et());
    }), J("click", we, (_t) => Ae(et(), _t)), y(ze, we);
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
  }), G = ae(n, "onstackthese", 3, null), W = ae(n, "ontakeout", 3, null), ge = ae(n, "seeingOut", 3, !1), te = ae(n, "fixing", 3, !1), se = ae(n, "ontriage", 3, () => {
  }), ie = ae(n, "onsignout", 3, null), me = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ ee(null), Q = /* @__PURE__ */ ee(0), ne = /* @__PURE__ */ ee(null);
  const V = /* @__PURE__ */ Y(() => u() ?? c()), Se = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), xe = /* @__PURE__ */ Y(() => Qu(r(), s())), de = /* @__PURE__ */ Y(() => r()?.sorts ?? []), Me = /* @__PURE__ */ Y(() => e(de).find((ze) => ze.value === o())?.label ?? o()), ke = /* @__PURE__ */ Y(() => Object.values(s()).reduce((ze, et) => ze + et.length, 0)), Be = /* @__PURE__ */ Y(() => $u(e(xe), s()));
  function fe(ze) {
    m()(ze.dimension, s()[ze.dimension].filter((et) => et !== ze.value));
  }
  let Re = /* @__PURE__ */ ee(!1);
  const le = /* @__PURE__ */ Y(() => e(me) === "filters" ? e(Re) : e(Be).length > 0), _e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Xe = /* @__PURE__ */ Y(() => Math.min(_e[e(me)] ?? 0, e(Q))), st = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(ne)?.offsetLeft ?? 0) - 13, e(Q) - e(Xe))));
  function Ae(ze, et) {
    b(ne, et.currentTarget, !0), b(Re, e(Be).length > 0), b(me, e(me) === ze ? "" : ze, !0);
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
  var ot = e1();
  Tt("keydown", an, Je), Tt("pointerdown", an, Ue), Tt("focusin", an, tt);
  var xt = $e(ot), Le = f(xt), Ke = f(Le);
  let he;
  var ve = f(Ke), Pe = f(ve), Ee = f(Pe), lt = p(Pe, 2), ct = f(lt), Mt = p(lt, 2);
  {
    var $ = (ze) => {
      var et = Np(), bt = p($e(et), 2), re = f(bt), we = p(bt, 2), Ye = f(we);
      F(
        (Ge) => {
          j(re, Ge), j(Ye, e(Se) === 1 ? "stack" : "stacks");
        },
        [() => mt(e(Se))]
      ), y(ze, et);
    };
    X(Mt, (ze) => {
      e(Se) && ze($);
    });
  }
  wn(Ke, (ze) => yn?.(ze));
  var oe = p(Le, 2), Ce = f(oe);
  let Ne;
  var nt = f(Ce);
  {
    var ut = (ze) => {
      var et = Ip(), bt = $e(et), re = f(bt), we = p(bt, 2), Ye = f(we), Ge = p(Ye, 2), at = f(Ge), ht = p(Ge, 2), kt = p(we, 2), St = f(kt);
      a(St, () => "stacks", () => !i().on);
      var _t = p(St, 2);
      rc(_t, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var dt = p(_t, 2);
      Hl(dt, {}), F(
        (wt, vt, pt) => {
          ue(Ye, "title", wt), Ye.disabled = !h().previous, j(at, vt), ue(ht, "title", pt), ht.disabled = !h().next;
        },
        [
          () => h().previous ? Qa(h().previous) : "No earlier photos",
          () => Qa(h().day),
          () => h().next ? Qa(h().next) : "No later photos"
        ]
      ), J("click", re, () => I()()), J("click", Ye, () => N()(h().previous)), J("click", ht, () => N()(h().next)), y(ze, et);
    }, De = (ze) => {
      var et = Bp(), bt = $e(et), re = f(bt);
      a(re, () => "sort");
      var we = p(re, 2);
      {
        var Ye = (Ht) => {
          {
            let Kt = /* @__PURE__ */ Y(() => nd(M()));
            a(Ht, () => "mix", () => e(Kt));
          }
        };
        X(we, (Ht) => {
          S() && Ht(Ye);
        });
      }
      var Ge = p(we, 2);
      a(Ge, () => "filters", () => e(ke) > 0);
      var at = p(Ge, 2);
      a(at, () => "stacks", () => !i().on);
      var ht = p(at, 2);
      let kt;
      var St = p(ht, 2);
      {
        var _t = (Ht) => {
          var Kt = jp();
          let un;
          var Dt = f(Kt);
          yt(Dt, 17, () => e(Be), (xn) => xn.dimension + " " + xn.value, (xn, $t) => {
            var Fn = Dp(), Ma = f(Fn), aa = f(Ma);
            F(() => {
              ue(Fn, "title", `${e($t).title ?? ""}: ${e($t).label ?? ""}`), ue(Fn, "aria-label", `Remove ${e($t).title ?? ""}: ${e($t).label ?? ""}`), j(aa, e($t).label);
            }), J("click", Fn, () => fe(e($t))), y(xn, Fn);
          });
          var rn = p(Dt, 2);
          {
            var Dn = (xn) => {
              var $t = Fp();
              J("click", $t, () => z()()), y(xn, $t);
            };
            X(rn, (xn) => {
              e(Be).length > 1 && xn(Dn);
            });
          }
          F(() => un = Ve(Kt, 1, "chips svelte-zne36e", null, un, { waiting: !e(le) })), y(Ht, Kt);
        };
        X(St, (Ht) => {
          (e(Be).length || e(le)) && Ht(_t);
        });
      }
      var dt = p(bt, 2), wt = f(dt);
      rc(wt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var vt = p(wt, 2);
      Hl(vt, {});
      var pt = p(vt, 2);
      let qt;
      F(() => {
        kt = Ve(ht, 1, "menu svelte-zne36e", null, kt, { on: g() }), ue(ht, "aria-checked", g()), qt = Ve(pt, 1, "menu round svelte-zne36e", null, qt, { open: e(me) === "more" }), ue(pt, "aria-expanded", e(me) === "more");
      }), J("click", ht, () => x()(!g())), J("click", pt, (Ht) => Ae("more", Ht)), y(ze, et);
    };
    X(nt, (ze) => {
      h() ? ze(ut) : ze(De, -1);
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
          var re = Up(), we = $e(re);
          yt(we, 23, () => e(de), (at) => at.value, (at, ht, kt) => {
            var St = Hp();
            let _t;
            var dt = f(St), wt = f(dt);
            F(() => {
              _t = Ve(St, 1, "item svelte-zne36e", null, _t, {
                pair: e(kt) > 0 && e(kt) % 2 === 0,
                on: e(ht).value === o()
              }), ue(St, "aria-checked", e(ht).value === o()), ue(St, "data-current", e(ht).value === o()), j(wt, e(ht).label);
            }), J("click", St, () => {
              _()(e(ht).value), Te();
            }), y(at, St);
          });
          var Ye = p(we, 2);
          {
            var Ge = (at) => {
              var ht = Yp(), kt = p(f(ht), 2);
              yt(kt, 21, () => oi, (St) => St.value, (St, _t) => {
                var dt = qp();
                let wt;
                var vt = f(dt);
                F(() => {
                  wt = Ve(dt, 1, "segment", null, wt, { on: e(_t).value === l() }), ue(dt, "aria-checked", e(_t).value === l()), j(vt, e(_t).label);
                }), J("click", dt, () => C()(e(_t).value)), y(St, dt);
              }), y(at, ht);
            };
            X(Ye, (at) => {
              l() !== null && at(Ge);
            });
          }
          y(et, re);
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
          ad(et, {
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
          ed(et, {
            get dimensions() {
              return e(xe);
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
            let re = /* @__PURE__ */ Y(() => r()?.stacking), we = /* @__PURE__ */ Y(() => !v() && c() !== null && c() === u());
            rd(et, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(re);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(we);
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
          var re = Gp(), we = f(re);
          {
            var Ye = (at) => {
              var ht = Wp();
              J("click", ht, () => ie()()), y(at, ht);
            }, Ge = (at) => {
              var ht = Kp(), kt = $e(ht), St = p(kt, 2), _t = p(St, 2), dt = p(_t, 2);
              J("click", kt, () => location.assign("/add")), J("click", St, () => location.assign("/people")), J("click", _t, () => se()()), J("click", dt, () => location.assign("/out")), y(at, ht);
            };
            X(we, (at) => {
              ie() ? at(Ye) : at(Ge, -1);
            });
          }
          y(et, re);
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
      var et = $p(), bt = f(et);
      {
        var re = (Ye) => {
          var Ge = Zp(), at = $e(Ge), ht = f(at), kt = f(ht), St = p(ht, 2), _t = f(St), dt = p(St, 2);
          {
            var wt = (Dt) => {
              var rn = Xp(), Dn = p($e(rn), 2), xn = f(Dn), $t = p(Dn, 2), Fn = f($t);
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
              var rn = Vp();
              F(() => rn.disabled = te()), J("click", rn, () => G()()), y(Dt, rn);
            };
            X(vt, (Dt) => {
              G() && Dt(pt);
            });
          }
          var qt = p(vt, 2);
          {
            var Ht = (Dt) => {
              var rn = Jp(), Dn = f(rn);
              F(() => {
                rn.disabled = te(), j(Dn, ge() ? "Put back" : "Take out");
              }), J("click", rn, () => W()()), y(Dt, rn);
            };
            X(qt, (Dt) => {
              W() && Dt(Ht);
            });
          }
          var Kt = p(qt, 2), un = p(Kt, 2);
          F(
            (Dt) => {
              j(kt, Dt), j(_t, k().photos === 1 ? "photo" : "photos");
            },
            [() => mt(k().photos)]
          ), J("click", Kt, () => R()()), J("click", un, () => D()()), y(Ye, Ge);
        }, we = (Ye) => {
          var Ge = Qp(), at = p($e(Ge), 2);
          J("click", at, () => x()(!1)), y(Ye, Ge);
        };
        X(bt, (Ye) => {
          k().photos ? Ye(re) : Ye(we, -1);
        });
      }
      wn(et, (Ye) => yn?.(Ye)), Sa(1, et, () => No, () => ({ duration: 180 })), Sa(2, et, () => No, () => ({ duration: 120 })), y(ze, et);
    };
    X(Ze, (ze) => {
      g() && !h() && ze(ft);
    });
  }
  F(
    (ze) => {
      he = Ve(Ke, 1, "glass lifts tally svelte-zne36e", null, he, { paired: i().on, loading: v() }), ue(Ke, "aria-busy", v()), j(Ee, ze), j(ct, e(V) === 1 ? "photo" : "photos"), Ne = Ve(Ce, 1, "glass lifts bar svelte-zne36e", null, Ne, { chipped: e(le) });
    },
    [() => e(V) === null ? "…" : mt(e(V))]
  ), pr(oe, "clientWidth", (ze) => b(Q, ze)), y(t, ot), zt();
}
Nt(["click"]);
function n1(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function a1(t, { delay: n = 0, duration: a = 400, easing: r = n1, axis: s = "y" } = {}) {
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
var r1 = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var r = r1(), s = f(r);
  F(() => ue(s, "d", a[n.name])), y(t, r);
}
const s1 = "X-Keep", Qo = 1 / 0, wi = (t) => t === Qo ? "full" : String(t), o1 = (t) => t === "full" ? Qo : Number(t), l1 = (t) => t <= 384 ? 64 : t <= 768 ? 32 : t <= 1536 ? 12 : 4;
function i1(t, n) {
  const a = [];
  for (let r = 0; r < t.length; r += n) a.push(t.slice(r, r + n));
  return a;
}
function c1(t, n) {
  const a = new Set(t), r = n.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: t.filter((o) => !s.has(o)) };
}
function u1({ photos: t, bytes: n, full: a }) {
  const r = Object.keys(n).map((o) => ({ edge: Number(o), bytes: n[o], photos: t })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: Qo, bytes: a.bytes, photos: t.filter((o) => !s.has(o)) }];
}
function d1(t) {
  let n = 0;
  return t.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: n += r })).slice(1);
}
var f1 = /* @__PURE__ */ E('<span class="n"> </span>'), h1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), v1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), g1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), p1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function m1(t, n) {
  Pt(n, !0), cn(() => n.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [Qo]: ["Everything", "Zoomed all the way in as well"]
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
  var i = p1(), c = f(i);
  yt(c, 21, () => e(r), (v) => v.edge, (v, h) => {
    var g = h1();
    let k;
    var m = f(g), _ = f(m), S = p(_), M = f(S), O = p(m, 2);
    {
      var C = (H) => {
        var A = f1(), z = f(A);
        F((N) => j(z, N), [() => In(e(h).bytes)]), y(H, A);
      };
      X(O, (H) => {
        e(h).bytes && H(C);
      });
    }
    F(() => {
      k = Ve(g, 1, "item svelte-1rx2grp", null, k, { on: e(h).edge === n.keeping.level }), ue(g, "aria-checked", e(h).edge === n.keeping.level), j(_, e(h).name), j(M, e(h).hint);
    }), J("click", g, () => e(h).edge !== n.keeping.level && n.onkeep(e(h).edge)), y(v, g);
  });
  var u = p(c, 2);
  {
    var d = (v) => {
      var h = g1(), g = f(h);
      {
        var k = (S) => {
          var M = v1(), O = f(M);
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
var b1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function Kr(t, n) {
  Pt(n, !0);
  let a = ae(n, "slim", 3, !1), r = /* @__PURE__ */ ee(null);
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
  var o = b1();
  let l;
  var i = f(o);
  ro(i, () => n.children), Ln(o, (c) => b(r, c), () => e(r)), wn(o, (c) => yn?.(c)), F(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ue(o, "aria-label", n.label);
  }), J("keydown", o, function(...c) {
    ci?.apply(this, c);
  }), Sa(1, o, () => s, () => ({ duration: 240 })), Sa(2, o, () => s, () => ({ duration: 120 })), y(t, o), zt();
}
Nt(["keydown"]);
var _1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function w1(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ ee(!1);
  const r = /* @__PURE__ */ Y(() => cd(n.size) / 100);
  function s(m) {
    const _ = Ks(n.size, m);
    _ !== null && n.onzoom(_);
  }
  function o(m) {
    const _ = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    _ && (m.preventDefault(), m.stopPropagation(), s(_));
  }
  var l = _1();
  let i, c;
  var u = f(l), d = f(u);
  os(d, { name: "smaller" });
  var v = p(u, 2), h = p(f(v), 4), g = p(v, 2), k = f(g);
  os(k, { name: "larger" }), F(
    (m, _) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Bt(l, "", c, { "--at": e(r) }), u.disabled = m, ue(h, "aria-valuetext", `${n.size ?? ""} pixels tall`), Xa(h, e(r) * 100), g.disabled = _;
    },
    [
      () => Ks(n.size, -1) === null,
      () => Ks(n.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", h, (m) => n.onzoom(ud(m.currentTarget.valueAsNumber))), J("keydown", h, o), J("pointerdown", h, () => b(a, !0)), J("pointerup", h, () => b(a, !1)), Tt("pointercancel", h, () => b(a, !1)), J("change", h, () => b(a, !1)), J("click", g, () => s(1)), y(t, l), zt();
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
  let o = /* @__PURE__ */ eo(() => Kl(s?.(), !1));
  var l = k1(), i = f(l);
  os(i, {
    get name() {
      return n();
    }
  }), F(() => {
    ue(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(t, l);
}, sc = (t, n = jt, a = jt, r = jt, s = jt) => {
  var o = E1();
  yt(o, 21, a, (l) => l.value, (l, i) => {
    var c = M1();
    let u;
    var d = f(c);
    F(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ue(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => ue(o, "aria-label", n())), y(t, o);
};
var y1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), x1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), k1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), S1 = /* @__PURE__ */ E("<!> <!> <!>", 1), M1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), E1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), T1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), A1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), R1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), P1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), z1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), O1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), C1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), L1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), N1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), I1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), D1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), F1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), j1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), B1 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), H1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), q1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Y1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), U1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), W1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), K1 = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), G1 = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), X1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), V1 = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function J1(t, n) {
  Pt(n, !0);
  const a = (re, we = jt, Ye = jt, Ge = jt, at) => {
    let ht = /* @__PURE__ */ eo(() => Kl(at?.(), 0));
    var kt = x1();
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
        var pt = y1(), qt = f(pt);
        F(() => j(qt, e(ht))), y(vt, pt);
      };
      X(dt, (vt) => {
        e(ht) && vt(wt);
      });
    }
    F(() => {
      St = Ve(kt, 1, "tool svelte-cmxzsd", null, St, { on: e(Q) === we() }), ue(kt, "aria-label", Ge()), ue(kt, "aria-expanded", e(Q) === we());
    }), J("click", kt, (vt) => Ue(we(), vt)), y(re, kt);
  }, r = (re) => {
    var we = S1(), Ye = $e(we);
    a(Ye, () => "stacks", () => "stacks", () => "Stacks");
    var Ge = p(Ye, 2);
    a(Ge, () => "zoom", () => "zoom", () => "Zoom");
    var at = p(Ge, 2);
    Gr(at, () => e(xe) === "dark" ? "sun" : "moon", () => e(xe) === "dark" ? "White background" : "Black background", () => () => b(xe, hi(e(xe) === "dark" ? "light" : "dark"), !0)), y(re, we);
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
  }), G = ae(n, "onstackthese", 3, null), W = ae(n, "ontakeout", 3, null), ge = ae(n, "seeingOut", 3, !1), te = ae(n, "fixing", 3, !1), se = ae(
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
  }), Q = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), ne = /* @__PURE__ */ ee(0), V = null, Se = /* @__PURE__ */ ee(null), xe = /* @__PURE__ */ ee(It(fi())), de = /* @__PURE__ */ ee(
    !1
    // the corner's icon has opened into its words
  );
  const Me = /* @__PURE__ */ Y(() => d() ?? u()), ke = /* @__PURE__ */ Y(() => c().on ? v() ?? 0 : 0), Be = /* @__PURE__ */ Y(() => Qu(s(), o())), fe = /* @__PURE__ */ Y(() => $u(e(Be), o())), Re = /* @__PURE__ */ Y(() => k() && !g()), le = (re, we) => `${mt(re)} ${re === 1 ? we : we + "s"}`, _e = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Xe = /* @__PURE__ */ Y(() => s()?.sorts ?? []), st = /* @__PURE__ */ Y(() => e(Xe).flatMap((re, we) => we % 2 ? [] : [
    {
      name: _e[re.value] ?? re.label,
      ways: e(Xe).slice(we, we + 2)
    }
  ])), Ae = /* @__PURE__ */ Y(() => e(st).find(({ ways: re }) => re.some((we) => we.value === l()))), Te = /* @__PURE__ */ Y(() => e(Xe).find((re) => re.value === l())?.label ?? "");
  function Je(re) {
    _()(re.dimension, o()[re.dimension].filter((we) => we !== re.value));
  }
  function Ue(re, we) {
    V = we.currentTarget;
    const { left: Ye, width: Ge } = V.getBoundingClientRect();
    b(ne, Ye + Ge / 2), b(Q, e(Q) === re ? "" : re, !0);
  }
  At(() => e(Q) ? Zs(() => b(Q, "")) : void 0), At(() => e(Re) && !e(Q) ? Zs(() => R()(!1)) : void 0);
  function tt(re) {
    re.key !== "Escape" || !e(Q) || (b(Q, ""), V?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(de) && se()(), b(de, !e(de));
  }
  At(() => {
    if (!e(de)) return;
    const re = setTimeout(() => b(de, !1), 5e3);
    return () => clearTimeout(re);
  });
  function xt(re) {
    re.target.closest(".out") || b(de, !1), !(!e(Q) || re.target.closest(".popover, .pill, .corner")) && (re.preventDefault(), re.stopPropagation(), b(Q, ""));
  }
  At(() => {
    g()?.day, e(Re), b(Q, "");
  }), At(() => document.documentElement.style.setProperty("--rail", e(Q) ? "hidden" : "visible"));
  const Le = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const re = document.documentElement.style, we = new ResizeObserver(() => re.setProperty("--header-h", `calc(${e(Se).offsetHeight}px - var(--header-top))`));
    we.observe(e(Se));
    for (const [Ye, Ge] of Object.entries(Le)) re.setProperty(Ye, Ge);
    return () => {
      we.disconnect();
      for (const Ye in Le) re.removeProperty(Ye);
    };
  });
  var Ke = V1();
  Tt("keydown", an, tt), Tt("click", an, xt, !0);
  var he = $e(Ke), ve = f(he);
  let Pe;
  var Ee = f(ve), lt = p(ve, 2), ct = f(lt), Mt = p(lt, 2);
  {
    var $ = (re) => {
      var we = T1();
      let Ye;
      var Ge = f(we);
      os(Ge, { name: "keep" }), F(() => {
        Ye = Ve(we, 1, "corner svelte-cmxzsd", null, Ye, { away: e(de) }), ue(we, "aria-expanded", e(Q) === "keep");
      }), J("click", we, (at) => Ue("keep", at)), y(re, we);
    };
    X(Mt, (re) => {
      ie() && !g() && re($);
    });
  }
  var oe = p(Mt, 2);
  {
    var Ce = (re) => {
      var we = A1();
      let Ye;
      var Ge = f(we);
      os(Ge, { name: "out" }), F(() => {
        Ye = Ve(we, 1, "out svelte-cmxzsd", null, Ye, { open: e(de) }), ue(we, "aria-expanded", e(de));
      }), J("click", we, ot), y(re, we);
    };
    X(oe, (re) => {
      se() && !g() && re(Ce);
    });
  }
  var Ne = p(oe, 2);
  {
    var nt = (re) => {
      var we = P1();
      yt(we, 21, () => e(fe), (Ye) => Ye.dimension + " " + Ye.value, (Ye, Ge) => {
        var at = R1(), ht = f(at), kt = f(ht);
        F(() => {
          ue(at, "aria-label", `Remove ${e(Ge).title ?? ""}: ${e(Ge).label ?? ""}`), j(kt, e(Ge).label);
        }), J("click", at, () => Je(e(Ge))), y(Ye, at);
      }), y(re, we);
    };
    X(Ne, (re) => {
      e(fe).length && !g() && re(nt);
    });
  }
  Ln(he, (re) => b(Se, re), () => e(Se));
  var ut = p(he, 2);
  let De;
  var K = f(ut);
  {
    var be = (re) => {
      var we = D1(), Ye = $e(we);
      Gr(Ye, () => "close", () => "Stop selecting", () => () => R()(!1));
      var Ge = p(Ye, 2), at = f(Ge);
      {
        var ht = (dt) => {
          var wt = O1(), vt = $e(wt), pt = f(vt), qt = p(vt, 2);
          {
            var Ht = (Kt) => {
              var un = z1(), Dt = f(un);
              F((rn) => j(Dt, rn), [() => le(m().stacks, "stack")]), y(Kt, un);
            };
            X(qt, (Kt) => {
              m().stacks && Kt(Ht);
            });
          }
          F((Kt) => j(pt, Kt), [() => le(m().photos, "photo")]), y(dt, wt);
        }, kt = (dt) => {
          var wt = C1();
          y(dt, wt);
        };
        X(at, (dt) => {
          m().photos ? dt(ht) : dt(kt, -1);
        });
      }
      var St = p(Ge, 2);
      {
        var _t = (dt) => {
          var wt = I1(), vt = $e(wt), pt = p(vt, 2);
          {
            var qt = (un) => {
              var Dt = L1();
              F(() => Dt.disabled = te()), J("click", Dt, () => G()()), y(un, Dt);
            };
            X(pt, (un) => {
              G() && un(qt);
            });
          }
          var Ht = p(pt, 2);
          {
            var Kt = (un) => {
              var Dt = N1(), rn = f(Dt);
              F(() => {
                Dt.disabled = te(), j(rn, ge() ? "Put back" : "Take out");
              }), J("click", Dt, () => W()()), y(un, Dt);
            };
            X(Ht, (un) => {
              W() && un(Kt);
            });
          }
          J("click", vt, () => D()()), y(dt, wt);
        };
        X(St, (dt) => {
          m().photos && dt(_t);
        });
      }
      y(re, we);
    }, Ie = (re) => {
      var we = F1(), Ye = $e(we);
      Gr(Ye, () => "close", () => "Back to all photos", () => () => x()());
      var Ge = p(Ye, 2);
      Gr(Ge, () => "back", () => "Previous day", () => () => I()(g().previous), () => !g().previous);
      var at = p(Ge, 2);
      Gr(at, () => "next", () => "Next day", () => () => I()(g().next), () => !g().next);
      var ht = p(at, 2);
      r(ht), y(re, we);
    }, We = (re) => {
      var we = j1(), Ye = $e(we);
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
      Gr(St, () => "select", () => "Select", () => () => R()(!0)), y(re, we);
    };
    X(K, (re) => {
      e(Re) ? re(be) : g() ? re(Ie, 1) : re(We, -1);
    });
  }
  wn(ut, (re) => yn?.(re));
  var qe = p(ut, 2);
  {
    var He = (re) => {
      Kr(re, {
        label: "Filters",
        get from() {
          return e(ne);
        },
        children: (we, Ye) => {
          var Ge = H1(), at = $e(Ge), ht = p(f(at), 2);
          {
            var kt = (dt) => {
              var wt = B1(), vt = $e(wt), pt = f(vt), qt = p(vt, 2);
              F((Ht) => j(pt, Ht), [
                () => e(Me) === null ? "" : le(e(Me), "photo")
              ]), J("click", qt, () => N()()), y(dt, wt);
            };
            X(ht, (dt) => {
              e(fe).length && dt(kt);
            });
          }
          var St = p(at, 2), _t = f(St);
          ed(_t, {
            get dimensions() {
              return e(Be);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return _();
            }
          }), y(we, Ge);
        },
        $$slots: { default: !0 }
      });
    }, Ze = (re) => {
      Kr(re, {
        label: "Sort",
        get from() {
          return e(ne);
        },
        children: (we, Ye) => {
          var Ge = W1(), at = p($e(Ge), 2), ht = f(at);
          yt(ht, 21, () => e(st), (wt) => wt.name, (wt, vt) => {
            var pt = q1();
            let qt;
            var Ht = f(pt), Kt = f(Ht);
            F(() => {
              qt = Ve(pt, 1, "item svelte-cmxzsd", null, qt, { on: e(vt) === e(Ae) }), ue(pt, "aria-checked", e(vt) === e(Ae)), j(Kt, e(vt).name);
            }), J("click", pt, () => e(vt) !== e(Ae) && S()(e(vt).ways[0].value)), y(wt, pt);
          });
          var kt = p(ht, 2);
          {
            var St = (wt) => {
              var vt = Y1(), pt = f(vt);
              sc(pt, () => "Order", () => e(Ae).ways, l, S), y(wt, vt);
            };
            X(kt, (wt) => {
              e(Ae) && wt(St);
            });
          }
          var _t = p(kt, 2);
          {
            var dt = (wt) => {
              var vt = U1(), pt = p(f(vt), 2);
              sc(pt, () => "Dates", () => oi, i, H), Sa(3, vt, () => a1, () => ({ duration: 200 })), y(wt, vt);
            };
            X(_t, (wt) => {
              i() !== null && wt(dt);
            });
          }
          y(we, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ft = (re) => {
      Kr(re, {
        label: "Style",
        get from() {
          return e(ne);
        },
        children: (we, Ye) => {
          var Ge = K1(), at = f(Ge);
          ad(at, {
            get groups() {
              return M();
            },
            get mix() {
              return O();
            },
            get onmix() {
              return C();
            }
          }), y(we, Ge);
        },
        $$slots: { default: !0 }
      });
    }, ze = (re) => {
      Kr(re, {
        label: "Stacks",
        get from() {
          return e(ne);
        },
        children: (we, Ye) => {
          var Ge = G1(), at = f(Ge);
          {
            let ht = /* @__PURE__ */ Y(() => s()?.stacking), kt = /* @__PURE__ */ Y(() => !h() && u() !== null && u() === d());
            rd(at, {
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
          y(we, Ge);
        },
        $$slots: { default: !0 }
      });
    }, et = (re) => {
      Kr(re, {
        label: "Keep on this phone",
        get from() {
          return e(ne);
        },
        children: (we, Ye) => {
          var Ge = X1(), at = p($e(Ge), 2);
          m1(at, {
            get keeping() {
              return ie();
            },
            get onkeep() {
              return me();
            },
            get onlook() {
              return U();
            }
          }), y(we, Ge);
        },
        $$slots: { default: !0 }
      });
    }, bt = (re) => {
      Kr(re, {
        label: "Zoom",
        get from() {
          return e(ne);
        },
        slim: !0,
        children: (we, Ye) => {
          w1(we, {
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
    X(qe, (re) => {
      e(Q) === "filters" ? re(He) : e(Q) === "sort" ? re(Ze, 1) : e(Q) === "mix" && M() ? re(ft, 2) : e(Q) === "stacks" ? re(ze, 3) : e(Q) === "keep" && ie() ? re(et, 4) : e(Q) === "zoom" && re(bt, 5);
    });
  }
  F(
    (re, we) => {
      ue(ve, "aria-busy", h()), Pe = Ve(ve, 1, "svelte-cmxzsd", null, Pe, { loading: h() }), j(Ee, re), j(ct, we), De = Ve(ut, 1, "glass pill svelte-cmxzsd", null, De, { picking: e(Re) });
    },
    [
      () => g() ? Qa(g().day, "short") : e(Me) === null ? "Photos" : le(e(Me), "photo"),
      () => [
        g() ? e(Me) !== null && le(e(Me), "photo") : e(Te),
        e(ke) > 0 && le(e(ke), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(t, Ke), zt();
}
Nt(["click"]);
function Z1(t) {
  const n = [];
  for (let a = 0; a + 4 <= t.length; ) {
    const r = t[a] * 16777216 + t[a + 1] * 65536 + t[a + 2] * 256 + t[a + 3];
    a += 4, n.push(r && a + r <= t.length ? [a, a + r] : null), a += r;
  }
  return n;
}
const yi = "index.json", Q1 = /^pictures-(\d+|full)$/, xi = () => navigator.storage.getDirectory();
async function $1() {
  const t = [];
  for await (
    const n of
    /** @type {any} */
    (await xi()).keys()
  ) {
    const a = Q1.exec(n)?.[1];
    a && t.push(o1(a));
  }
  return t;
}
async function em(t, { create: n = !1 } = {}) {
  const a = await (await xi()).getDirectoryHandle(`pictures-${wi(t)}`, { create: n });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(yi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const tm = async (t) => (await xi()).removeEntry(`pictures-${wi(t)}`, { recursive: !0 });
async function dd(t, n, a) {
  const r = await (await t.getFileHandle(n, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const nm = dd, oc = (t, n) => dd(t, yi, JSON.stringify(n));
async function am(t) {
  const n = /* @__PURE__ */ new Set();
  for await (const a of t.keys()) a !== yi && n.add(a);
  return n;
}
async function rm(t, n) {
  for (const a of n) await t.removeEntry(a);
}
const fd = "photos.keep", vo = "photos.keep.views", sm = 4, om = 3e4, lm = 5 * 6e4, im = 3e3, cm = 3e7, Is = () => Math.max(0, Number(localStorage.getItem(fd)) || 0), um = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Ds extends Error {
}
function dm({ onState: t, onSaid: n, views: a }) {
  const r = { level: Is(), offers: null, state: "", done: 0, total: 0 };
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
      R.onmessage = ({ data: G }) => x(G), v().postMessage({ ask: "check" }, [D]);
    });
  }
  async function k() {
    if (!v()) return;
    l = Date.now();
    const x = await g();
    if (n(x), !x.signedOut) {
      if (!x.offline) return _(x.mark);
      l = 0, Is() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function m(x) {
    const R = await fetch("/api/pictures", { signal: x });
    if (!R.ok) throw new Error(`/api/pictures ${R.status}`);
    const D = u1(await R.json());
    return u({ offers: d1(D) }), D;
  }
  function _(x = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: R } = s;
    c = !1;
    const D = () => navigator.locks.request("keep", { signal: R }, () => S(R, x));
    return o = o.then(D).catch((G) => {
      if (R.aborted) return;
      const W = G?.name === "QuotaExceededError";
      u({ state: W ? "full" : G instanceof Ds ? "wifi" : "offline" }), !W && !(G instanceof Ds) && (i = setTimeout(() => _(x), om));
    }), o;
  }
  async function S(x, R) {
    if (x.aborted) return;
    const D = Is();
    u({ level: D });
    for (const V of await $1()) V > D && await tm(V);
    if (h(), !D) return u({ state: "", done: 0, total: 0 });
    const G = await m(x), W = [];
    let ge = 0, te = 0;
    for (const { edge: V, bytes: Se, photos: xe } of G) {
      if (V > D || !xe.length) continue;
      const { folder: de, packs: Me } = await em(V, { create: !0 }), ke = await am(de), { good: Be, missing: fe } = c1(xe, Me.filter(({ name: _e }) => ke.has(_e)));
      Be.length < Me.length && await oc(de, Be);
      for (const { name: _e } of Be) ke.delete(_e);
      await rm(de, ke);
      const Re = { folder: de, packs: Be }, le = Se / xe.length;
      te += Se, ge += le * (xe.length - fe.length);
      for (const _e of i1(fe, l1(V))) W.push({ size: Re, edge: V, list: _e, each: le });
    }
    if (h(), x.aborted) return;
    const se = te - ge, ie = new Set(W.map(({ size: V }) => V));
    let me = performance.now();
    if (u({ done: ge, total: te, state: W.length ? "working" : "kept" }), d()) {
      if (W.length) throw new Ds();
      c = A(R);
      return;
    }
    const { quota: U = 1 / 0, usage: Q = 0 } = await navigator.storage?.estimate?.() ?? {};
    if (se > U - Q) return u({ state: "full" });
    const ne = se > cm ? await N() : null;
    try {
      await z(x, R);
      const V = new AbortController(), Se = AbortSignal.any([x, V.signal]), xe = async () => {
        for (let ke; !Se.aborted && (ke = W.shift()); ) {
          if (d()) throw new Ds();
          if (Is() !== D) return void _();
          await C(ke, Se), ge += ke.each * ke.list.length, Se.aborted || u({ done: ge }), !(performance.now() - me < im) && (me = performance.now(), await M(ke.size));
        }
      };
      let de = null;
      const Me = (ke) => {
        de ??= ke, V.abort();
      };
      await Promise.all(Array.from({ length: sm }, () => xe().catch(Me)));
      for (const ke of ie) await M(ke).catch(() => {
      });
      if (de) throw de;
    } finally {
      ne?.release().catch(() => {
      });
    }
    x.aborted || u({ state: "kept", done: te });
  }
  async function M({ folder: x, packs: R }) {
    await oc(x, R), h();
  }
  let O = 0;
  async function C({ edge: x, size: R, list: D }, G) {
    const W = await fetch(`/many/${wi(x)}/${D.join(",")}`, { signal: G });
    if (!W.ok) throw new Error(`/many ${W.status}`);
    const ge = new Uint8Array(await W.arrayBuffer()), te = Z1(ge);
    if (te.length !== D.length) throw new Error("/many was cut short");
    const se = te.flatMap((me, U) => me ? [{ s: D[U], bytes: ge.subarray(...me) }] : []);
    if (!se.length || G.aborted) return;
    const ie = `${Date.now().toString(36)}-${O++}`;
    await nm(R.folder, ie, new Blob(se.map(({ bytes: me }) => me))), R.packs.push({ name: ie, ids: se.map(({ s: me }) => me), sizes: se.map(({ bytes: me }) => me.length) });
  }
  const H = (x) => `${x} ${JSON.stringify(a().map((R) => R(null)))}`, A = (x) => !!x && localStorage.getItem(vo) !== H(x);
  async function z(x, R) {
    if (!A(R)) return;
    const D = H(R);
    for (const G of a())
      for (let W = null; ; ) {
        if (d()) throw new Ds();
        const ge = await fetch(G(W), { signal: x, priority: "low", headers: { [s1]: "1" } });
        if (!ge.ok) throw new Error(`the lists ${ge.status}`);
        if (W = (await ge.json()).next, !W) break;
      }
    localStorage.setItem(vo, D);
  }
  async function N() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > lm) && k();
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
      return localStorage.setItem(fd, String(x)), localStorage.removeItem(vo), x && navigator.storage?.persist?.(), u({ level: x, state: x ? "working" : "" }), v() && x ? k() : _();
    },
    /** After a sign-out that did not go through. */
    resume: k,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures are kept here. */
    halt() {
      return s.abort(), Is() > 0;
    },
    /** Once signed out. The pictures stay for the next time, and what shows them goes: with no
     * `sw.js` and no page of it here, there is only the server's, which asks for the password. */
    async lock() {
      s.abort(), localStorage.removeItem(vo), await (await navigator.serviceWorker.getRegistration())?.unregister();
      for (const x of await caches.keys()) await caches.delete(x);
    }
  };
}
const fm = [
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
], lc = "That photo is no longer in the library.", ic = "The file for that photo is not where it should be.", hm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": lc,
  "/api/reveal 404": lc,
  "/api/reveal 403": ic,
  "/api/reveal 409": ic
};
function vm(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = fm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: hm[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function gm(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function pm(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = gm } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = mm(t), h = t.clientWidth / a.width / v, g = t.clientHeight / a.height / v, k = n.left + n.width * u, m = n.top + n.height * d, _ = a.left + a.width * u, S = a.top + a.height * d, M = (k - _) * h, O = (m - S) * g, C = n.width / a.width, H = n.height / a.height;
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
function mm(t) {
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
function bm(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function _m(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function wm(t) {
  return { action: "remove", photos: [t.s] };
}
function ym(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function xm(t) {
  return t?.endsWith("-alone") ?? !1;
}
const km = 25;
function cc(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Zo(o) * a;
    s + _n + l > n && (r.push([]), s = -_n), r.at(-1).push(l), s += _n + l;
  }
  return r;
}
function uc(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(Zo)));
  const o = (d) => {
    const v = cc(t, n, d).length;
    return v * d + _n * (v - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < km && r < s; d++) {
    const v = (r + s) / 2;
    o(v) ? r = v : s = v;
  }
  const l = cc(t, n, r), i = (d) => d.reduce((v, h) => v + h, 0) + _n * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - _n * (l.length - 1)) / 2;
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
function dc(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function Sm(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Zr = { scale: 1, x: 0, y: 0 }, Mm = 8, Em = 2, Tm = 2e-3, Am = 0.01, Rm = 33, Pm = (t, n, a) => Math.max(Mm, Em * n / (Math.max(t.w, t.h, 1) * a)), zm = ({ deltaY: t, deltaMode: n, ctrlKey: a }) => Math.exp(-t * (n === 1 ? Rm : 1) * (a && Math.abs(t) < 50 ? Am : Tm));
function fc(t, n, a, r) {
  const s = Math.max(0, (n - a) / 2);
  return Math.min(Math.max(t, Math.min(0, -s - r)), Math.max(0, s - r));
}
function hd(t, n, a, r, s) {
  return t.scale <= 1 ? Zr : {
    scale: t.scale,
    x: fc(t.x + n, r.w * t.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: fc(t.y + a, r.h * t.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Om(t, n, a, r, s, o) {
  const l = Math.min(Math.max(t.scale * n, 1), o), i = l / t.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return hd({ ...t, scale: l }, (c - t.x) * (1 - i), (u - t.y) * (1 - i), r, s);
}
const vl = (t) => {
  var n = Cm();
  y(t, n);
};
var Cm = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Lm = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Nm = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Im = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Dm = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), Fm = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), jm = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Bm = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Hm = /* @__PURE__ */ E("<div><!> <!></div>"), qm = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Ym = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Um = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Wm = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Km = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), Gm = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), Xm = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Vm(t, n) {
  Pt(n, !0);
  const a = (B, je = jt, Qe = jt, Lt = jt) => {
    var en = Nm(), Jt = $e(en), pn = p(Jt, 2);
    let pa;
    var Ea = p(pn, 2);
    {
      var br = (Jn) => {
        var Zt = Lm();
        F((sn) => ue(Zt, "src", sn), [() => yh(je().s)]), Tt("load", Zt, (sn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            sn.currentTarget
          );
          jn.classList.add("loaded"), b(Be, Math.max(jn.naturalWidth, jn.naturalHeight), !0);
        }), y(Jn, Zt);
      };
      X(Ea, (Jn) => {
        je().id === e(Re) && Jn(br);
      });
    }
    F(
      (Jn, Zt, sn) => {
        ue(Jt, "src", Jn), ue(Jt, "decoding", vn && !Lt() ? "async" : "sync"), ue(pn, "src", Zt), ue(pn, "decoding", e(U) >= 0 ? "sync" : "async"), pa = Ve(pn, 1, "svelte-5g1i2z", null, pa, sn);
      },
      [
        () => $r(je().s),
        () => Oo(je().s, Math.max(Qe().w, Qe().h) * devicePixelRatio),
        () => ({ loaded: e(ge).has(je().id) })
      ]
    ), Tt("load", pn, () => b(ge, new Set(e(ge)).add(je().id), !0)), y(B, en);
  };
  let r = ae(n, "frames", 19, () => []), s = ae(n, "cover", 3, null), o = ae(n, "origin", 3, null), l = ae(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(n, "caption", 3, async () => null), c = ae(n, "onsameday", 3, null), u = ae(n, "name", 3, null), d = ae(n, "onfix", 3, () => {
  }), v = ae(n, "fixing", 3, !1), h = ae(n, "still", 3, !1), g = ae(n, "back", 3, !1), k = ae(n, "forward", 3, !1), m = ae(n, "onstep", 3, () => {
  }), _ = ae(n, "onreveal", 3, null), S = ae(n, "ontakeout", 3, null), M = ae(n, "seeingOut", 3, !1), O = ae(n, "onclose", 3, () => {
  }), C = /* @__PURE__ */ ee(It(document.documentElement.clientWidth)), H = /* @__PURE__ */ ee(It(document.documentElement.clientHeight));
  const A = 84, z = 44, N = /* @__PURE__ */ Y(() => e(C) < 640), I = /* @__PURE__ */ Y(() => e(N) ? 64 : 28), x = /* @__PURE__ */ Y(() => e(N) ? 12 : 72), R = /* @__PURE__ */ Y(() => r().length > 1), D = /* @__PURE__ */ Y(() => e(R) ? `${r().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ Y(() => r().findIndex((B) => B.id === s()));
  let W = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ Y(() => Math.max(0, e(C) - e(x) * 2)), se = /* @__PURE__ */ Y(() => Math.max(0, e(H) - e(I) - A)), ie = /* @__PURE__ */ Y(() => uc(r(), e(te), e(se)));
  let me = /* @__PURE__ */ ee(null);
  const U = /* @__PURE__ */ Y(() => Sm(r(), e(me))), Q = /* @__PURE__ */ Y(() => e(ie).map((B, je) => je === e(U) ? uc([r()[je]], e(te), e(se))[0] : B)), ne = /* @__PURE__ */ Y(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), V = /* @__PURE__ */ Y(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(G))]), Se = 200, xe = /* @__PURE__ */ Y(() => e(R) ? e(U) : 0);
  let de = /* @__PURE__ */ ee(Zr), Me = /* @__PURE__ */ ee(
    1
    // the browser's own zoom, which a touch screen has
  ), ke = /* @__PURE__ */ ee(
    ""
    // and where in the page that is, which a finger moves
  ), Be = /* @__PURE__ */ ee(
    0
    // the longer side of the photograph at its own size, once it is here
  ), fe = /* @__PURE__ */ ee(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), Re = /* @__PURE__ */ ee(null);
  const le = /* @__PURE__ */ Y(() => ({ w: e(C), h: e(H) })), _e = (B) => ({
    ...e(Q)[B],
    x: e(Q)[B].x + e(x),
    y: e(Q)[B].y + e(I)
  });
  function Xe(B) {
    if (e(xe) < 0 || e(qe) || (B.preventDefault(), e(fe))) return;
    $();
    const je = _e(e(xe)), Qe = Pm(je, e(Je) === e(Re) ? e(Be) : 0, devicePixelRatio);
    b(de, Om(e(de), zm(B), { x: B.clientX, y: B.clientY }, je, e(le), Qe));
  }
  function st(B) {
    e(de).scale <= 1 || B.pointerType === "touch" || b(fe, { x: B.clientX, y: B.clientY, gone: !1 }, !0);
  }
  function Ae(B) {
    if (!e(fe)) return;
    const [je, Qe] = [B.clientX - e(fe).x, B.clientY - e(fe).y];
    !e(fe).gone && Math.hypot(je, Qe) < 4 || (b(de, hd(e(de), je, Qe, _e(e(xe)), e(le))), b(fe, { x: B.clientX, y: B.clientY, gone: !0 }, !0));
  }
  function Te() {
    if (e(fe)?.gone) {
      const B = (je) => je.stopPropagation();
      window.addEventListener("click", B, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", B, { capture: !0 }));
    }
    b(fe, null);
  }
  const Je = /* @__PURE__ */ Y(() => r()[e(xe)]?.id);
  At(() => {
    e(Je), b(de, Zr), b(fe, null);
  });
  function Ue() {
    const B = window.visualViewport, je = B.offsetLeft + B.width / 2, Qe = B.offsetTop + B.height / 2, Lt = (en) => {
      const Jt = _e(en);
      return Math.hypot(Jt.x + Jt.w / 2 - je, Jt.y + Jt.h / 2 - Qe);
    };
    return r().reduce((en, Jt, pn) => Lt(pn) < Lt(en) ? pn : en, 0);
  }
  At(() => {
    const B = e(de).scale * e(Me);
    if (e(xe) < 0 && e(ke), e(qe) || (e(xe) < 0 || vn) && B <= 1.01) return;
    const je = setTimeout(
      () => {
        const Qe = e(xe) < 0 ? Ue() : e(xe);
        if (!e(Q)[Qe]) return;
        const Lt = Math.max(e(Q)[Qe].w, e(Q)[Qe].h) * devicePixelRatio * B;
        !wh(Lt) || e(Re) === r()[Qe].id || (b(Be, 0), b(Re, r()[Qe].id, !0));
      },
      Se
    );
    return () => clearTimeout(je);
  }), cn(() => {
    const B = window.visualViewport, je = () => {
      b(Me, B.scale, !0), b(ke, `${B.offsetLeft} ${B.offsetTop}`);
    };
    je();
    for (const Qe of ["resize", "scroll"]) B.addEventListener(Qe, je);
    return () => {
      for (const Qe of ["resize", "scroll"]) B.removeEventListener(Qe, je);
    };
  });
  function tt(B, je, Qe) {
    const Lt = B.id === s() || Qe === e(U) ? o() : l().get(B.id);
    return Lt ? dc(
      {
        x: Lt.left - e(x),
        y: Lt.top - e(xt) - e(I),
        w: Lt.width,
        h: Lt.height
      },
      je
    ) : null;
  }
  let ot = window.scrollY, xt = /* @__PURE__ */ ee(0);
  At(() => {
    o(), ot = window.scrollY;
  });
  let Le = /* @__PURE__ */ ee(null);
  const Ke = /* @__PURE__ */ Y(() => e(V)?.id);
  At(() => {
    const B = e(Ke);
    let je = !0;
    const Qe = setTimeout(
      async () => {
        const Lt = await i()(B);
        je && b(Le, Lt, !0);
      },
      90
    );
    return () => {
      je = !1, clearTimeout(Qe);
    };
  });
  const he = 220, ve = 110, Pe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ee = /* @__PURE__ */ ee(null), lt = null, ct = 0;
  const Mt = (B) => e(W)?.querySelectorAll(".frame")[B];
  function $() {
    lt?.cancel(), lt = null, b(Ee, null);
  }
  async function oe(B, je) {
    const Qe = e(W).querySelector(".frames").getBoundingClientRect(), Lt = Mt(B).getBoundingClientRect();
    if ($(), b(me, je, !0), Pe() || (b(Ee, r()[B].id, !0), await gr(), !e(
      W
      // closed meanwhile
    ))) return;
    const en = {
      x: Lt.left - Qe.left,
      y: Lt.top - Qe.top,
      w: Lt.width,
      h: Lt.height
    }, Jt = Mt(B)?.animate({ transform: [dc(en, e(Q)[B]) ?? "none", "none"] }, {
      duration: he,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return $();
    lt = Jt, Jt.onfinish = () => lt === Jt && $();
  }
  let Ce = !1;
  function Ne(B, je) {
    e(qe) || (Ce = je, oe(B, { id: r()[B].id, at: B }), e(W).focus({ preventScroll: !0 }));
  }
  async function nt() {
    const B = e(U);
    b(de, Zr), await oe(B, null), Ce && e(W) && Mt(B)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ut(B) {
    const je = e(U) + B;
    je < 0 || je >= r().length || ($(), b(me, { id: r()[je].id, at: je }, !0));
  }
  At(() => {
    e(U), r().length < 2 && b(me, null), gr().then(() => {
      document.activeElement === document.body && e(W)?.focus({ preventScroll: !0 });
    });
  });
  const De = 1600;
  let K = /* @__PURE__ */ ee(!1), be = 0;
  function Ie() {
    b(K, !1), clearTimeout(be), be = setTimeout(() => b(K, !0), De);
  }
  const We = 220;
  let qe = /* @__PURE__ */ ee(!1), He = 0;
  function Ze() {
    e(qe) || ($(), b(de, Zr), b(xt, window.scrollY - ot), b(qe, !0), He = setTimeout(O(), We));
  }
  function ft(B, je = !1) {
    if (e(qe)) return;
    if (e(U) < 0) {
      m()(B, je);
      return;
    }
    const Qe = performance.now();
    je && Qe - ct < ve || (ct = Qe, ut(B));
  }
  function ze(B) {
    const je = [...e(W).querySelectorAll("button:not(:disabled)")].filter((en) => en.checkVisibility({ visibilityProperty: !0 })), Qe = je.indexOf(document.activeElement), Lt = Qe >= 0 || document.activeElement === e(W);
    (B.shiftKey ? Qe > 0 : Lt && Qe < je.length - 1) || (B.preventDefault(), je.at(B.shiftKey ? -1 : 0)?.focus());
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
      if ((B.key === "Enter" || B.key === " ") && B.target === e(W)) {
        if (B.preventDefault(), B.repeat || !e(R)) return;
        e(U) >= 0 ? nt() : Ne(Math.max(0, e(G)), !1);
        return;
      }
      B.key !== "ArrowLeft" && B.key !== "ArrowRight" || (B.preventDefault(), ft(B.key === "ArrowLeft" ? -1 : 1, B.repeat));
    }
  }
  function bt(B) {
    B.button !== 0 || !e(W).contains(B.target) || (B.target.closest(".frame.near") && st(B), B.target.closest(".frame, .lane, .actions") || Ze());
  }
  cn(() => Zs(Ze)), At(() => e(U) >= 0 ? Zs(() => !e(qe) && nt()) : void 0), cn(() => (e(W)?.focus(), Ie(), () => {
    lt?.cancel(), clearTimeout(be), clearTimeout(He);
  }));
  var re = Xm();
  Tt("keydown", an, et), Tt("pointerdown", an, bt), Tt("pointermove", an, (B) => (Ie(), Ae(B))), Tt("pointerup", an, Te), Tt("pointercancel", an, Te);
  let we;
  Bt(re, "", {}, { "--leave": "220ms" });
  var Ye = f(re);
  let Ge, at;
  yt(Ye, 31, r, (B) => B.id, (B, je, Qe) => {
    var Lt = Hm();
    let en, Jt;
    var pn = f(Lt);
    {
      var pa = (Zt) => {
        var sn = Im(), jn = f(sn);
        a(jn, () => e(je), () => e(Q)[e(Qe)], () => e(Qe) === e(G)), F(() => ue(sn, "aria-label", e(Qe) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(Qe) + 1} of ${r().length}${e(Qe) === e(G) ? ", the cover" : ""}`)), J("click", sn, (sr) => e(Qe) === e(U) ? nt() : Ne(e(Qe), sr.detail === 0)), y(Zt, sn);
      }, Ea = (Zt) => {
        var sn = Dm(), jn = f(sn);
        a(jn, () => e(je), () => e(Q)[e(Qe)], () => !0), y(Zt, sn);
      };
      X(pn, (Zt) => {
        e(R) ? Zt(pa) : Zt(Ea, -1);
      });
    }
    var br = p(pn, 2);
    {
      var Jn = (Zt) => {
        var sn = Bm();
        let jn;
        var sr = f(sn);
        {
          var _r = (Bn) => {
            var Nn = Fm(), wr = f(Nn);
            vl(wr), y(Bn, Nn);
          }, _s = (Bn) => {
            var Nn = jm(), wr = f(Nn);
            vl(wr), J("click", Nn, () => d()("cover", e(je))), y(Bn, Nn);
          };
          X(sr, (Bn) => {
            e(Qe) === e(G) ? Bn(_r) : Bn(_s, -1);
          });
        }
        var Ta = p(sr, 2);
        F(() => jn = Ve(sn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(Q)[e(Qe)].w < 264,
          tiny: e(Q)[e(Qe)].w < 130
        })), J("click", Ta, () => d()("remove", e(je))), y(Zt, sn);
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
          cover: e(Qe) === e(G),
          large: e(Qe) === e(U),
          top: e(je).id === e(Ee),
          near: e(Qe) === e(xe) && e(de).scale > 1,
          held: e(Qe) === e(xe) && e(fe) !== null,
          flies: e(Qe) === e(G) || l().has(e(je).id) || e(qe) && e(Qe) === e(U)
        }),
        () => ({
          left: `${e(Q)[e(Qe)].x ?? ""}px`,
          top: `${e(Q)[e(Qe)].y ?? ""}px`,
          width: `${e(Q)[e(Qe)].w ?? ""}px`,
          height: `${e(Q)[e(Qe)].h ?? ""}px`,
          "--flight": tt(e(je), e(Q)[e(Qe)], e(Qe)),
          scale: e(Qe) === e(xe) && e(de).scale > 1 ? e(de).scale : null,
          translate: e(Qe) === e(xe) && e(de).scale > 1 ? `${e(de).x}px ${e(de).y}px` : null
        })
      ]
    ), oh(Lt, () => pm, () => ({ duration: e(U) >= 0 || Pe() ? 0 : 220 })), y(B, Lt);
  });
  var ht = p(Ye, 2);
  let kt;
  var St = f(ht);
  {
    var _t = (B) => {
      var je = qm(), Qe = f(je);
      F(() => j(Qe, e(ne))), y(B, je);
    };
    X(St, (B) => {
      e(R) && B(_t);
    });
  }
  var dt = p(St, 2), wt = f(dt), vt = p(dt, 2);
  {
    var pt = (B) => {
      var je = Ym(), Qe = $e(je);
      let Lt;
      var en = f(Qe);
      vl(en);
      var Jt = p(en, 1, !0), pn = p(Qe, 2), pa = f(pn);
      F(() => {
        Lt = Ve(Qe, 1, "crown svelte-5g1i2z", null, Lt, { on: e(U) === e(G) }), ue(Qe, "aria-disabled", e(U) === e(G)), j(Jt, e(U) === e(G) ? "Cover" : "Make cover"), j(pa, e(N) ? "Take out" : "Take out of stack");
      }), J("click", Qe, () => e(U) !== e(G) && d()("cover", e(V))), J("click", pn, () => d()("remove", e(V))), y(B, je);
    }, qt = (B) => {
      var je = Um(), Qe = p(f(je)), Lt = f(Qe);
      F(
        (en) => {
          je.disabled = !e(Le)?.day, j(Lt, en);
        },
        [() => e(Le)?.day ? mt(e(Le).count) : ""]
      ), J("click", je, () => c()(s())), y(B, je);
    };
    X(vt, (B) => {
      e(U) >= 0 && u() ? B(pt) : c() && B(qt, 1);
    });
  }
  var Ht = p(vt, 2);
  {
    var Kt = (B) => {
      var je = Wm();
      F(() => ue(je, "title", e(R) && e(U) < 0 ? "Show the cover in its folder" : null)), J("click", je, () => _()(e(V))), y(B, je);
    };
    X(Ht, (B) => {
      _() && !(e(N) && e(U) >= 0) && B(Kt);
    });
  }
  var un = p(Ht, 2);
  {
    var Dt = (B) => {
      var je = Km(), Qe = f(je);
      F(() => j(Qe, M() ? "Put back" : "Take out")), J("click", je, () => S()(e(V))), y(B, je);
    };
    X(un, (B) => {
      S() && (!e(R) || e(U) >= 0) && B(Dt);
    });
  }
  var rn = p(un, 2);
  {
    var Dn = (B) => {
      var je = Gm(), Qe = f(je);
      F(() => j(Qe, e(R) ? "Reset stack" : "Put back in stack")), J("click", je, () => d()("reset")), y(B, je);
    }, xn = /* @__PURE__ */ Y(() => e(U) < 0 && u() && (e(R) || xm(u())));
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
  wn(ra, (B) => yn?.(B)), Ln(re, (B) => b(W, B), () => e(W)), F(
    (B) => {
      we = Ve(re, 1, "glass pane svelte-5g1i2z", null, we, {
        resting: e(K),
        leaving: e(qe),
        still: h(),
        fixing: v()
      }), ue(re, "aria-label", e(D)), Ge = Ve(Ye, 1, "frames svelte-5g1i2z", null, Ge, { one: e(U) >= 0, moving: e(Ee) !== null }), at = Bt(Ye, "", at, { inset: `${e(I) ?? ""}px ${e(x) ?? ""}px 84px` }), kt = Ve(ht, 1, "glass actions svelte-5g1i2z", null, kt, { narrow: e(N) }), j(wt, B), Fn = Ve($t, 1, "lane svelte-5g1i2z", null, Fn, { narrow: e(N) }), Ma = Bt($t, "", Ma, {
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
  ), Tt("wheel", re, Xe), J("click", aa, () => ft(-1)), J("click", zn, () => ft(1)), J("click", ra, Ze), pr(re, "clientWidth", (B) => b(C, B)), pr(re, "clientHeight", (B) => b(H, B)), y(t, re), zt();
}
Nt(["click"]);
var Jm = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), Zm = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), Qm = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), $m = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function e0(t, n) {
  Pt(n, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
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
  var l = $m(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = Jm(), k = f(g);
      F(() => j(k, e(s))), y(h, g);
    }, v = (h) => {
      var g = Gn(), k = $e(g);
      {
        var m = (S) => {
          var M = Zm(), O = f(M);
          F(
            (C) => j(O, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${C ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(S, M);
        }, _ = (S) => {
          var M = Qm(), O = f(M), C = f(O), H = p(O, 2), A = f(H);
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
  }), J("click", i, o), y(t, l), zt();
}
Nt(["click"]);
var t0 = /* @__PURE__ */ E("<button> </button>"), n0 = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), a0 = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), r0 = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), s0 = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), o0 = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), l0 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), i0 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), c0 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), u0 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function d0(t, n) {
  Pt(n, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((V) => V.state === "failed"));
  At(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function v() {
    try {
      const V = await Wt.rebuildStatus();
      b(r, V, !0), b(o, null), V.state === "done" && V.started_at !== e(i) && (b(i, V.started_at, !0), n.oncomplete?.());
    } catch (V) {
      b(o, String(V), !0);
    }
  }
  cn(() => {
    v();
  }), At(() => {
    if (!e(c)) return;
    const V = setInterval(v, 700);
    return () => clearInterval(V);
  });
  async function h() {
    b(s, !0), b(o, null);
    try {
      b(r, await Wt.rebuild(), !0);
    } catch (V) {
      b(o, String(V), !0);
    }
  }
  var g = u0(), k = $e(g), m = f(k), _ = f(m), S = p(m, 2);
  {
    var M = (V) => {
      var Se = t0();
      let xe;
      var de = f(Se);
      F(() => {
        xe = Ve(Se, 1, "link svelte-1xjbga", null, xe, { bad: e(r).state === "failed" }), j(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", Se, () => b(s, !0)), y(V, Se);
    };
    X(S, (V) => {
      e(r) && e(r).state !== "idle" && V(M);
    });
  }
  var O = p(k, 2), C = f(O), H = f(C), A = f(H), z = p(H, 2);
  {
    var N = (V) => {
      var Se = n0(), xe = f(Se);
      F(() => j(xe, e(o))), y(V, Se);
    };
    X(z, (V) => {
      e(o) && V(N);
    });
  }
  var I = p(z, 2), x = f(I);
  {
    var R = (V) => {
      var Se = ln();
      F(() => j(Se, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(V, Se);
    }, D = (V) => {
      var Se = ln("The grid now matches your rules.");
      y(V, Se);
    }, G = (V) => {
      var Se = ln("This can take a few minutes. You can close this and it carries on.");
      y(V, Se);
    };
    X(x, (V) => {
      e(r)?.state === "failed" ? V(R) : e(r)?.state === "done" ? V(D, 1) : e(c) && V(G, 2);
    });
  }
  var W = p(I, 2);
  {
    var ge = (V) => {
      var Se = a0(), xe = f(Se);
      F(() => j(xe, e(r).error)), y(V, Se);
    };
    X(W, (V) => {
      e(r)?.state === "failed" && V(ge);
    });
  }
  var te = p(W, 2);
  yt(te, 21, () => e(r)?.steps ?? [], _a, (V, Se) => {
    var xe = i0(), de = f(xe), Me = f(de), ke = f(Me);
    {
      var Be = (tt) => {
        var ot = r0();
        y(tt, ot);
      }, fe = (tt) => {
        var ot = s0();
        y(tt, ot);
      }, Re = (tt) => {
        var ot = o0();
        F(() => ue(ot, "r", e(Se).state === "running" ? 4 : 2)), y(tt, ot);
      };
      X(ke, (tt) => {
        e(Se).state === "done" ? tt(Be) : e(Se).state === "failed" ? tt(fe, 1) : tt(Re, -1);
      });
    }
    var le = p(de, 2), _e = f(le), Xe = p(_e), st = f(Xe), Ae = p(le, 2), Te = f(Ae), Je = p(Ae, 2);
    {
      var Ue = (tt) => {
        var ot = l0(), xt = p(f(ot), 2), Le = f(xt);
        F(
          (Ke) => {
            ot.open = e(Se).state === "failed", j(Le, Ke);
          },
          [() => e(Se).log.join(`
`)]
        ), y(tt, ot);
      };
      X(Je, (tt) => {
        e(Se).log.length && tt(Ue);
      });
    }
    F(() => {
      Ve(xe, 1, Go(e(Se).state), "svelte-1xjbga"), j(_e, a[e(Se).name] ?? e(Se).name), j(st, `, ${e(Se).state ?? ""}`), j(Te, e(Se).seconds === null ? "" : e(Se).seconds + " s");
    }), y(V, xe);
  });
  var se = p(te, 2);
  {
    var ie = (V) => {
      var Se = c0(), xe = p(f(Se), 6), de = f(xe);
      F(() => j(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(V, Se);
    };
    X(se, (V) => {
      e(u) && V(ie);
    });
  }
  var me = p(se, 2), U = f(me), Q = f(U), ne = p(U, 2);
  Xl(ne), Ln(O, (V) => b(l, V), () => e(l)), F(() => {
    m.disabled = e(c), j(_, e(c) ? "Applying…" : "Apply to grid"), j(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(Q, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", m, h), Tt("close", O, () => b(s, !1)), J("click", O, (V) => V.target === e(l) && b(s, !1)), J("click", ne, () => b(s, !1)), y(t, g), zt();
}
Nt(["click"]);
var f0 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), hc = /* @__PURE__ */ E("<option> </option>"), h0 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), v0 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function g0(t, n) {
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
      var H = f0(), A = f(H), z = f(A), N = p(A, 2);
      F((I) => j(z, `Showing ${I ?? ""}.`), [() => Io(a()).toLowerCase()]), J("click", N, function(...I) {
        n.onclear?.apply(this, I);
      }), y(C, H);
    }, O = (C) => {
      var H = v0(), A = f(H), z = f(A), N = f(z);
      N.value = N.__value = "exclude";
      var I = p(N);
      I.value = I.__value = "include";
      var x;
      fo(z);
      var R = p(z, 2);
      yt(R, 21, () => l, _a, (fe, Re) => {
        var le = hc(), _e = f(le), Xe = {};
        F(() => {
          j(_e, c[e(Re)]), Xe !== (Xe = e(Re)) && (le.value = (le.__value = e(Re)) ?? "");
        }), y(fe, le);
      });
      var D;
      fo(R);
      var G = p(R, 2);
      yt(G, 21, () => e(v), _a, (fe, Re) => {
        var le = hc(), _e = f(le), Xe = {};
        F(() => {
          j(_e, u[e(Re)]), Xe !== (Xe = e(Re)) && (le.value = (le.__value = e(Re)) ?? "");
        }), y(fe, le);
      });
      var W;
      fo(G);
      var ge = p(G, 2);
      {
        var te = (fe) => {
          var Re = h0();
          F(() => Xa(Re, a().value ?? "")), J("input", Re, (le) => m("value", le.currentTarget.value)), y(fe, Re);
        };
        X(ge, (fe) => {
          e(h) && fe(te);
        });
      }
      var se = p(ge, 2), ie = f(se);
      ie.value = ie.__value = "end";
      var me = p(ie);
      me.value = me.__value = "0";
      var U;
      fo(se);
      var Q = p(A, 2), ne = f(Q), V = f(ne), Se = f(V), xe = p(V, 2), de = f(xe), Me = p(ne, 2), ke = f(Me), Be = p(Me, 2);
      F(
        (fe, Re, le) => {
          x !== (x = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", Hs(z, a().decision ?? "exclude")), D !== (D = a().column) && (R.value = (R.__value = a().column) ?? "", Hs(R, a().column)), W !== (W = a().op) && (G.value = (G.__value = a().op) ?? "", Hs(G, a().op)), U !== (U = fe) && (se.value = (se.__value = fe) ?? "", Hs(se, fe)), j(Se, e(k)), ue(xe, "title", Re), j(de, le), Me.disabled = r(), j(ke, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Rg(a()),
          () => Io(a())
        ]
      ), J("change", z, (fe) => m("decision", fe.currentTarget.value)), J("change", R, (fe) => m("column", fe.currentTarget.value)), J("change", G, (fe) => m("op", fe.currentTarget.value)), J("change", se, (fe) => m("at", fe.currentTarget.value)), J("click", Me, function(...fe) {
        n.onconfirm?.apply(this, fe);
      }), J("click", Be, function(...fe) {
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
var p0 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), m0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), b0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), _0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function w0(t, n) {
  Pt(n, !0);
  let a = ae(n, "rules", 19, () => []), r = ae(n, "unmatched", 3, null), s = ae(n, "busy", 3, !1);
  var o = _0(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var _ = p0(), S = f(_);
      F(() => j(S, a().length)), y(m, _);
    };
    X(i, (m) => {
      a().length && m(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  yt(h, 19, a, (m) => m.id, (m, _, S) => {
    var M = m0(), O = f(M), C = f(O), H = p(O, 2), A = f(H), z = p(H, 2);
    let N;
    var I = f(z), x = p(z, 2), R = f(x), D = p(x, 2), G = f(D), W = p(G, 2), ge = p(W, 2);
    F(
      (te, se, ie) => {
        j(C, e(S) + 1), ue(H, "title", e(_).predicate), j(A, te), N = Ve(z, 1, "dec svelte-aof9c2", null, N, { exclude: e(_).decision === "exclude" }), j(I, e(_).decision === "exclude" ? "Exclude" : "Keep"), j(R, `${se ?? ""} files · ${ie ?? ""}`), G.disabled = s() || e(S) === 0, ue(G, "aria-label", `Move rule ${e(S) + 1} up`), W.disabled = s() || e(S) === a().length - 1, ue(W, "aria-label", `Move rule ${e(S) + 1} down`), ge.disabled = s(), ue(ge, "aria-label", `Delete rule ${e(S) + 1}`);
      },
      [
        () => Io(e(_).term),
        () => mt(e(_).paths),
        () => In(e(_).bytes)
      ]
    ), J("click", G, () => n.onmove(e(_), e(S) - 1)), J("click", W, () => n.onmove(e(_), e(S) + 1)), J("click", ge, () => n.ondelete(e(_))), y(m, M);
  });
  var g = p(h, 2);
  {
    var k = (m) => {
      var _ = b0(), S = p(f(_), 6), M = f(S);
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
function jo(t) {
  return t.k ?? t.s;
}
function Xr(t) {
  const n = t.m ?? [t];
  return {
    key: jo(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function y0(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || x0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function x0(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function vc(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function gl(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function k0(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function S0(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${vd(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function vd(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function M0(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return S0(t) + `
` + a;
}
function E0() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, g = !1, k = bs) {
      (!(u === r && d === s && h === o && g === l && k === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = h, l = g, i = k), t = c, !(r <= 0) && (a = So(n, t, a, r, v, s, o, l, i));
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
    rowOf: (c) => n[gd(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = On(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => T0({ rows: n, items: t, width: r, look: s }, c, u, d, v)
  };
}
function gd(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function T0({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = gd(t, s);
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
function A0(t, n, a, r = null) {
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
function pl({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var R0 = /* @__PURE__ */ E("<b> </b>"), P0 = /* @__PURE__ */ E("<div><span> </span> <!></div>"), z0 = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function O0(t, n) {
  Pt(n, !0);
  let a = ae(n, "months", 19, () => []), r = ae(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ee(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ee(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ee(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ee(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ Y(() => A0(a(), e(v), e(l), e(d))), g = /* @__PURE__ */ Y(() => e(h).rungs), k = /* @__PURE__ */ Y(() => e(i) === null || !e(g).length ? null : pl(e(h), e(i))), m = /* @__PURE__ */ Y(() => {
    const R = Array.from({ length: 12 }, (D, G) => Ah(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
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
    R.button !== 0 || !e(g).length || (R.preventDefault(), R.currentTarget.setPointerCapture(R.pointerId), b(c, !0), b(i, O(R), !0), S(pl(e(h), e(i))));
  }
  function H(R) {
    const D = e(i);
    b(i, O(R), !0), e(c) && e(i) !== D && S(pl(e(h), e(i)));
  }
  function A(R) {
    b(c, !1), b(i, null), R.pointerType !== "mouse" && b(u, !1);
  }
  function z() {
    e(c) || (b(u, !1), b(i, null));
  }
  var N = z0();
  let I, x;
  yt(N, 21, () => a().length > 1 ? e(g) : [], (R) => R.year, (R, D) => {
    const G = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(D).year));
    var W = P0();
    let ge, te;
    var se = f(W);
    let ie;
    var me = f(se), U = p(se, 2);
    yt(U, 17, () => e(D).slots, _a, (Q, ne, V) => {
      var Se = R0();
      let xe;
      Bt(Se, "", {}, { "--slot": V + 1 });
      var de = f(Se);
      F(
        (Me) => {
          xe = Ve(Se, 1, "svelte-13u5rpl", null, xe, Me), j(de, e(ne) ? e(m)[V] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(G) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(k)?.day
          })
        ]
      ), y(Q, Se);
    }), F(
      (Q, ne) => {
        ge = Ve(W, 1, "rung svelte-13u5rpl", null, ge, { open: e(h).named && e(D).year === e(d) }), te = Bt(W, "", te, { "--y": `${e(D).y ?? ""}px` }), ie = Ve(se, 1, "svelte-13u5rpl", null, ie, Q), j(me, ne);
      },
      [
        () => ({
          here: e(G),
          aim: e(k)?.day.startsWith(e(D).year)
        }),
        () => e(D).year.slice(2)
      ]
    ), y(R, W);
  }), F(() => {
    I = Ve(N, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ue(N, "hidden", r()), x = Bt(N, "", x, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Tt("pointerenter", N, () => b(u, !0)), J("pointerdown", N, C), J("pointermove", N, H), J("pointerup", N, A), Tt("pointercancel", N, A), Tt("pointerleave", N, z), pr(N, "clientHeight", (R) => b(l, R)), y(t, N), zt();
}
Nt(["pointerdown", "pointermove", "pointerup"]);
const Ar = 640, C0 = Ar * Ar / 2, Ua = 32, gc = 24, pc = 8, L0 = 3, N0 = 15e3, I0 = 2, D0 = 4, F0 = 80;
function j0(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), m = 0, _ = 0, S = 0, M = 0, O = !1, C = !1;
  function H(D) {
    if (!C) {
      v = D.slice(0, Ua * (O ? s.length : gc)), h = new Set(v);
      for (let G = v.length - 1; G >= 0; G--) {
        const W = o.get(v[G]);
        W !== void 0 && (o.delete(v[G]), o.set(v[G], W));
      }
      A();
    }
  }
  function A() {
    const D = performance.now();
    for (; !C && S < L0 && u.length < pc * 2; ) {
      const G = [];
      for (const W of v)
        if (!(o.has(W) || i.has(W) || D - (c.get(W) ?? -1 / 0) < N0) && G.push(W) === pc)
          break;
      if (!G.length) return;
      for (const W of G) i.add(W);
      z(G);
    }
  }
  async function z(D) {
    S++;
    try {
      const G = await fetch("/g?l=" + D.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const W = new Uint8Array(await G.arrayBuffer());
      let ge = D.length;
      D.forEach((te, se) => {
        if (W[se] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        u.push({ hash: te, data: W.subarray(ge, ge += C0) });
      });
    } catch {
      for (const G of D)
        c.set(G, performance.now()), i.delete(G);
    }
    S--, !C && (u.length && !M && (M = requestAnimationFrame(x)), A());
  }
  function N() {
    for (; !O; ) I();
    if (l.length) return l.pop();
    for (const [D, G] of o)
      if (!(h.has(D) || g.has(D)))
        return o.delete(D), G;
    return null;
  }
  function I() {
    const D = t.createTexture();
    if (t.bindTexture(r, D), t.texStorage3D(r, 1, n, Ar, Ar, Ua), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(D), O = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const G = s.push(D) * Ua - Ua;
    for (let W = Ua - 1; W >= 0; W--) l.push(G + W);
    O = s.length === gc;
  }
  function x() {
    if (M = 0, C) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < D0 && performance.now() < D; ) {
      for (let G = 0; G < I0 && u.length; ) {
        const { hash: W, data: ge } = u.shift();
        if (i.delete(W), !h.has(W)) continue;
        const te = N();
        if (te === null) {
          c.set(W, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(te / Ua)]), t.compressedTexSubImage3D(r, 0, 0, 0, te % Ua, Ar, Ar, 1, n, ge), o.set(W, te), k.add(W), G++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (M = requestAnimationFrame(x)), k.size && !_ && (_ = setTimeout(R, Math.max(0, m + F0 - performance.now()))), A();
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
      const G = o.get(D);
      return G === void 0 ? null : { texture: s[Math.floor(G / Ua)], layer: G % Ua };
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
const ur = 256, mc = ur * ur / 2, B0 = 0.9, Vr = 256, H0 = 128, q0 = 64, bc = 2, Y0 = 2, U0 = 5e3, W0 = 8, K0 = 16, G0 = 4, X0 = 5, _c = 1, wc = [4, 4, 4, 4, 3, 2], ml = 21, ki = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, V0 = 12, J0 = `#version 300 es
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
}`, Z0 = `#version 300 es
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
function Yl(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function yc(t, n, { x: a, y: r, w: s, h: o }) {
  return mi(t, n, s, o).map(({ rest: l }) => {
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
const Ul = (t) => t > ur * B0;
function Q0(t, n, a, r, s) {
  const o = s ? a - n * (1 + _c) : n * _c;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function $0(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, J0], [t.FRAGMENT_SHADER, Z0]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function eb(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? $0(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, k = !1, m = !1;
  r.useProgram(o);
  const _ = (Le) => r.getUniformLocation(o, Le), S = _("size"), M = _("from"), O = _("to"), C = _("turn"), H = _("spread"), A = _("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Le of wc.keys())
    r.enableVertexAttribArray(Le), r.vertexAttribDivisor(Le, 1);
  r.enable(r.BLEND);
  const N = j0(r, l, (Le) => {
    for (const Ke of Le) ke.has(Ke) && (fe = !0);
    fe && n.arrived();
  }), I = [];
  let x = 0, R = !1, D = 0, G = 0;
  function W() {
    for (; !m && !k && !R && x < bc && x + I.length < bc + Y0; ) {
      const Le = n.next(q0);
      if (!Le.length) break;
      for (const Ke of Le) d.add(Ke);
      te(Le);
    }
    m || x || I.length || (v.size && !k && !G && D < W0 && (G = setTimeout(ge, U0 * 2 ** Math.min(D++, 4))), n.idle());
  }
  function ge() {
    clearTimeout(G), G = 0, R = !1;
    for (const Le of v) d.delete(Le);
    v.clear(), W();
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
    x--, !m && (I.length && me(), W());
  }
  const se = [];
  let ie = 0;
  function me() {
    !ie && !m && (ie = requestAnimationFrame(U));
  }
  function U() {
    if (ie = 0, m) return;
    for (; se.length && r.getSyncParameter(se[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(se.shift());
    const Le = performance.now() + 2;
    let Ke = !1;
    for (; I.length && !k && se.length < G0 && performance.now() < Le; ) {
      const he = I[0], ve = g % Vr;
      if (ve === 0 && !Q()) break;
      const Pe = Math.min(K0, he.hashes.length, Vr - ve);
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
        he.data.subarray(0, Pe * mc)
      );
      for (const Ee of he.hashes.splice(0, Pe))
        u.set(Ee, g++), Me.has(Ee) && (fe = !0);
      he.data = he.data.subarray(Pe * mc), he.hashes.length || I.shift(), se.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ke = !0;
    }
    k && (I.length = 0), Ke && n.arrived(), I.length && me(), W();
  }
  function Q() {
    if (h.length >= H0)
      return k = !0, !1;
    const Le = r.createTexture();
    return r.bindTexture(i, Le), r.texStorage3D(i, 1, l, ur, ur, Vr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Le), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Le), !0);
  }
  let ne = 0, V = 0, Se = 0, xe = 0, de = !0;
  const Me = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Set();
  let Be = /* @__PURE__ */ new Set(), fe = !1, Re = "";
  function le() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Re && !de) return !1;
    Re = Le;
    const { rim: Ke, ink: he, drops: ve, shine: Pe, dim: Ee } = ki[Re];
    return r.uniform1f(_("px"), xe), r.uniform4fv(_("rim"), Ke), r.uniform3fv(_("shadow"), he), r.uniform3fv(_("drops"), ve), r.uniform1f(_("shine"), Pe), r.uniform1f(_("dim"), Ee), !0;
  }
  function _e(Le, Ke, he) {
    Ke === V && Le === Se && he === xe || (V = Ke, Se = Le, xe = he, a.width = Math.round(Le * he), a.height = Math.round(Ke * he), a.style.width = Le + "px", a.style.height = Ke + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(S, a.width, a.height), de = !0);
  }
  function Xe({ rows: Le, items: Ke, width: he, look: ve, top: Pe, upward: Ee, vh: lt, whole: ct, between: Mt }) {
    if (m || he <= 0) return;
    const $ = window.devicePixelRatio || 1, oe = Math.min(lt * X0, Math.ceil(ct), Math.floor(c / $));
    if (a.hidden = oe <= 0, a.hidden) return;
    _e(he, oe, $), le() && (de = !0);
    const Ce = Q0(Pe, lt, V, ct, Ee), Ne = Pe - ne < lt * (Ee ? 2 : 0.25) && ne > 0 || ne + V - Pe - lt < lt * (Ee ? 0.25 : 2) && ne + V < ct;
    if (!de && (!Ne || Ce === ne)) return;
    de = !1, ne = Ce, a.style.transform = "translateY(" + ne + "px)";
    const nt = [], ut = Mt(ne, ne + V);
    for (let K = ut ? ut[0] : 0; ut && K <= ut[1]; K++) {
      const { top: be, height: Ie } = Le[K];
      for (const { index: We, x: qe, w: He, dy: Ze } of $a(Le[K], Ke, he, ve)) {
        const ft = { x: qe, y: be + Ze, w: He, h: Ie - Ze };
        nt.push({ index: We, a: ft, b: ft, fade: 0 });
      }
    }
    const De = st(nt, Ke, ve, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, De.data, r.STREAM_DRAW), Ae(De);
  }
  function st(Le, Ke, he, ve, Pe) {
    const Ee = xe;
    Me.clear(), ke.clear(), Be = /* @__PURE__ */ new Set(), fe = !1;
    const lt = [[], []];
    let ct = 0;
    const Mt = (Ne, nt, ut, De, K, be, Ie) => {
      let We = u.get(Ne.s);
      We === void 0 && (Me.add(Ne.s), We = u.get(nt.s), Ne = nt);
      let qe = We === void 0 ? null : h[Math.floor(We / Vr)], He = We === void 0 ? -1 : We % Vr;
      const Ze = Ul(Math.max(De.w, De.h, K.w, K.h) * Ee);
      if (be <= 0 && (Ze || We === void 0)) {
        const Ye = N.find(Ne.s);
        Ye && ({ texture: qe, layer: He } = Ye), Ze && (Ye ? Be : ke).add(Ne.s);
      }
      const [ft, ze] = Yl(Ne, De.w, De.h), [et, bt] = De === K ? [ft, ze] : Yl(Ne, K.w, K.h), re = lt[Ie ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let we = re.get(qe);
      we || re.set(qe, we = []), we.push(
        De.x * Ee,
        (De.y - ve) * Ee,
        De.w * Ee,
        De.h * Ee,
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
        Math.min(De.shown ?? De.h, De.h) * Ee,
        Math.min(K.shown ?? K.h, K.h) * Ee
      ), ct++;
    };
    for (const { index: Ne, a: nt, b: ut, fade: De } of Le) {
      const K = Ke[Ne], be = u.has(K.s) ? [0, 0, 0] : n.colour(K);
      if (!be) {
        Me.add(K.s);
        continue;
      }
      const Ie = Ys(he, K);
      if (Mt(K, K, be, nt, ut, Ie.length ? 0 : -1, De), !Ie.length) continue;
      const We = yc(he, Ie.length, nt), qe = nt === ut ? We : yc(he, Ie.length, ut);
      Ie.forEach((He, Ze) => Mt(He, K, be, We[Ze], qe[Ze], Ze + 1, De));
    }
    for (const Ne of lt) Ne.reverse();
    const $ = new Float32Array(ct * ml);
    let oe = 0;
    for (const Ne of lt.flat())
      for (const nt of Ne?.values() ?? [])
        $.set(nt, oe), oe += nt.length;
    const Ce = lt.map(
      (Ne) => Ne.filter(Boolean).map(
        (nt) => [...nt].map(([ut, De]) => ({ texture: ut, floats: De.length }))
      )
    );
    return { data: $, passes: Ce };
  }
  function Ae({ passes: Le }) {
    let Ke = 0;
    for (const he of Le)
      for (const ve of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(H, V0 * xe), Te(Ke, ve.reduce((Pe, { floats: Ee }) => Pe + Ee, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(H, 0);
        for (const { texture: Pe, floats: Ee } of ve)
          r.bindTexture(i, Pe), r.uniform1f(A, h.includes(Pe) ? ur : N.SIDE), Te(Ke, Ee), Ke += Ee;
      }
  }
  function Te(Le, Ke) {
    let he = Le * 4;
    wc.forEach((ve, Pe) => {
      r.vertexAttribPointer(Pe, ve, r.FLOAT, !1, ml * 4, he), he += ve * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ke / ml);
  }
  const Je = r.createBuffer();
  let Ue = null;
  function tt(Le, Ke, he, { width: ve, top: Pe, vh: Ee }) {
    if (m) return;
    const lt = window.devicePixelRatio || 1;
    a.hidden = !1, _e(ve, Math.max(V, Ee), lt), (Pe < ne || Pe + Ee > ne + V) && (ne = Pe < ne ? Pe : Pe + Ee - V, a.style.transform = "translateY(" + ne + "px)"), le(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Je), (Ue?.near !== Le.near || fe) && (Ue = { near: Le.near, set: st(Le.near, Le.items, Le.look, ...Le.down) }, r.bufferData(r.ARRAY_BUFFER, Ue.set.data, r.STATIC_DRAW), N.pin(Be)), r.uniform1f(M, (Ke[0] + Pe - ne) * lt), r.uniform1f(O, (Ke[1] + Pe - ne) * lt), r.uniform1f(C, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + V - Pe - Ee) * lt), a.width, Math.ceil(Ee * lt) + 1), Ae(Ue.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ue = null, N.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(C, 0), de = !0;
  }
  function xt() {
    m = !0, clearTimeout(G), cancelAnimationFrame(ie), I.length = 0, u.clear(), N.stop(), a.remove();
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
    clear: (Le) => Be.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => d.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, R ? ge() : W();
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
const bn = 8, Mr = 18, cr = 5, Bo = 24, tb = 3, nb = 380, xc = 50, ab = 16, pd = (t, n, a) => t + (n - t) * a;
function bl(t, n, a, r, s = () => 0) {
  return mi(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = pd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const ls = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, kc = /* @__PURE__ */ new Map();
function rb(t, n) {
  const a = `${t} ${n}`;
  let r = kc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = ki[t];
  r = document.createElement("canvas"), r.width = Math.round((Bo * 2 + 1) * n), r.height = Math.round((bn * 2 + Mr + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect(bn - u, bn - u, Bo * 2 + 1 - (bn - u) * 2, 200, cr + u);
  };
  c(0), i.fillStyle = ls(o);
  for (const [u, d, v] of [l.slice(3), l.slice(0, 3)])
    v && (i.shadowColor = ls(o, v), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = ls(s, s[3]), i.fill(), kc.set(a, r), r;
}
function sb({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set();
  let h = 0;
  function g(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const x of d) x.draw(z);
      const N = performance.now() + tb, I = [...u].map((x) => ({ one: x, near: a(x.el) }));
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
    let I = null, x = !1, R = 0, D = 0, G = [], W = [];
    const ge = { el: A, came: te, draw: se };
    function te(U) {
      N.delete(U), N.size || g(ge);
    }
    function se(U, Q = !1) {
      if (!I) return;
      const { frames: ne, w: V, h: Se, look: xe, tint: de } = I;
      let Me = !1;
      W = ne.map((Te, Je) => {
        const Ue = Math.min(1, Math.max(0, (U - D - xc - (Je + 1) * ab) / nb));
        return Me ||= Ue < 1 && G[Je] !== R, pd(G[Je] ?? 0, R, 1 - (1 - Ue) ** 3);
      }), Me ? d.add(ge) : d.delete(ge);
      const ke = window.devicePixelRatio || 1, Be = bl(xe, ne.length, V, Se, () => 1), fe = Math.ceil(bn - Be[Be.length - 1].y), Re = Math.round((V + bn * 2) * ke), le = Math.round((fe + Mr) * ke);
      (A.width !== Re || A.height !== le) && (A.width = Re, A.height = le, A.style.width = V + bn * 2 + "px", A.style.height = fe + Mr + "px", A.style.top = -fe + "px", A.style.left = -bn + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Xe = x ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Re, le), z.setTransform(ke, 0, 0, ke, bn * ke, fe * ke);
      const st = bl(xe, ne.length, V, Se, (Te) => W[Te]);
      for (let Te = st.length - 1; Te >= 0; Te--)
        ie(st[Te], ne[Te], de, Te + 1, _e, ke, Xe, Q);
      if (Q) return;
      const Ae = z.createLinearGradient(0, cr - 1, 0, Mr);
      Ae.addColorStop(0, "rgb(0 0 0 / 0)"), Ae.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ae, z.fillRect(-bn, cr - 1, V + bn * 2, Mr), z.globalCompositeOperation = "source-over";
    }
    function ie({ x: U, y: Q, w: ne, h: V }, Se, xe, de, Me, ke, Be, fe) {
      const { shine: Re, dim: le, rim: _e } = ki[Me];
      if (fe) {
        const tt = (ot, xt) => {
          z.beginPath(), z.roundRect(U - ot, Q - ot, ne + ot * 2, Mr - Q + cr * 2, cr + ot), z.fillStyle = xt, z.fill();
        };
        tt(1, ls(_e, _e[3])), tt(0, ls(xe.map((ot) => ot * (1 - le * de))));
        return;
      }
      const Xe = rb(Me, ke), st = Math.min(Bo, ne / 2 + bn) * ke, Ae = Math.min(V, Mr - Q), Te = (tt, ot, xt, Le, Ke) => z.drawImage(Xe, tt, 0, ot, Ke * ke, xt, Q - bn, Le, Ke);
      Te(0, st, U - bn, st / ke, bn + Ae), Te(Bo * ke, ke, U - bn + st / ke, ne + bn * 2 - st * 2 / ke, bn + 1), Te(Xe.width - st, st, U + ne + bn - st / ke, st / ke, bn + Ae);
      const Je = (tt = 0) => z.roundRect(U, Q + tt, ne, Ae + cr, [cr, cr, 0, 0]);
      z.save(), z.beginPath(), Je(), z.fillStyle = ls(xe), z.fill(), z.clip();
      const Ue = s.get(Se.s);
      if (Ue) {
        const [tt, ot] = Yl({ w: Ue.width, h: Ue.height }, ne, V), [xt, Le] = [Ue.width * tt, Ue.height * ot], [Ke, he] = [(Ue.width - xt) / 2, (Ue.height - Le) / 2];
        z.drawImage(Ue, Ke, he, xt, Le * Ae / V, U, Q, ne, Ae);
      }
      z.globalAlpha = Be ? 0.5 : le * de, z.fillStyle = Be || "#000", z.fillRect(U, Q, ne, Ae), Re && (z.beginPath(), Je(), Je(1), z.globalAlpha = Re, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function me() {
      for (const U of N) C(U, ge);
      N.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, Q, ne, V, Se, xe = null) {
        me(), I = { frames: U, w: Q, h: ne, look: V, tint: Se ?? [0.12, 0.12, 0.14] }, A.hidden = !1, v.add(ge), [R, D, G] = [0, 0, U.map(() => 0)];
        for (const de of O(U.map(({ s: Me }) => Me), ge, xe)) N.add(de);
        se(performance.now(), N.size > 0);
      },
      /** The cover is another size. */
      resize(U, Q) {
        I && (Object.assign(I, { w: U, h: Q }), se(performance.now()));
      },
      hide() {
        I && (me(), I = null, x = !1, A.hidden = !0, v.delete(ge), u.delete(ge), d.delete(ge));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !I || R === Number(U) || ([G, R, D] = [W, Number(U), performance.now()], U || (D -= xc), d.add(ge), g(ge));
      },
      /** Selected, or not any more. */
      wash(U) {
        x !== U && (x = U, I && g(ge));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const U = bl(I.look, I.frames.length, I.w, I.h, (Q) => W[Q]);
        return new Map(I.frames.map(({ id: Q }, ne) => [Q, U[ne]]));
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
const ob = 1.35, lb = 1.55, ib = 1.1, cb = 25, ub = 15;
function db({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? cb : ub, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: v };
}
function Sc(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = bi.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? lb : ob));
  return a ? l.find((i) => s(a(i), a(t)) >= ib) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Mc = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function fb(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function hb({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function vb(t, n, a, r) {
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
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = pb(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), v = [], h = ({ x: m, w: _ }) => m + _ <= 0 || m >= t.width, g = (m, [_, S]) => m.top + m.height >= _ && m.top <= S;
  for (const [m, _] of u) {
    if (!g(t.rows[m], a) && !g(n.rows[_], r)) continue;
    const S = s(t, m), M = s(n, _), O = Math.max(S[0].index, M[0].index), C = Math.min(S[S.length - 1].index, M[M.length - 1].index), H = (A, z) => A[z - A[0].index];
    for (const A of S) {
      const { index: z } = A, N = z >= O && z <= C, I = z < O ? O : C, x = N ? H(M, z) : Ec(A, H(S, I), H(M, I));
      v.push({ index: z, a: A, b: x, only: N ? 0 : -1, fade: N || h(x) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: z } = A;
      if (z >= O && z <= C) continue;
      const N = z < O ? O : C, I = Ec(A, H(M, N), H(S, N));
      v.push({ index: z, a: I, b: A, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const k = (m, _, S, M, O) => {
    const [C, H] = Ho(m.rows, i, c);
    for (let A = C; A <= H; A++) {
      if (M.has(A) || !g(m.rows[A], S)) continue;
      const z = mb(m, _, M, A);
      for (const N of s(m, A)) {
        const I = z(N);
        v.push({ index: N.index, a: O < 0 ? N : I, b: O < 0 ? I : N, only: O, fade: O });
      }
    }
  };
  return k(t, n, a, u, -1), k(n, t, r, d, 1), v;
}
function Ho(t, n, a) {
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
function gb(t, n, a) {
  let [r] = Ho(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function pb(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Ho(t, a, r), [c, u] = Ho(n, a, r), d = [];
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
function Ec(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function mb(t, n, a, r) {
  const s = n.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = r + h; t.rows[g] && Math.abs(g - r) < 12; g += h)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(n.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - i, top: h.top + v - i });
}
const Tc = 2500, bb = 6e4, _b = 1500, Ac = 2, wb = 200, Rc = 0.5, yb = 2, xb = 2, kb = 3e3, Sb = 4, Pc = 1, _l = 2, zc = 4, Mb = 3e7, go = 1.2, po = 110, Eb = 40, Tb = 2200, Oc = 120, Ab = 450, Rb = 4, Pb = 80, Cc = 150, zb = 900, Ob = 4, Cb = 400, Jr = 8, Lb = 12, Nb = 4, Ib = 48, Lc = 4, Nc = 1, Db = 200, fn = /* @__PURE__ */ new WeakMap();
function Fb(t) {
  return fn.get(t).photo.getBoundingClientRect();
}
function jb(t) {
  const { cards: n, photo: a, deck: r } = fn.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Bb(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const v = sb({
    address: Bi,
    online: vn,
    seen: (w) => Ze.has(Number(w.parentElement?.dataset.index)),
    most: vn ? 1200 : 400
  });
  let h = 0, g = a.look ?? "plain", k = g, m = a.order ?? null, _ = a.beside ?? !1, S = a.tall ?? bs, M = ss(S), O = 0, C = null, H = null, A = null, z = null, N = !1, I = !1, x = 0, R = 0, D = 0, G = a.onState || (() => {
  }), W = !0, ge = 0, te = !1, se = !1, ie = null, me = !1;
  function U(w) {
    if (x <= 0) return;
    const T = s.length, L = B ? B.began : M;
    if (h = So(s, r, h, x, w, g, m, _, L), s.length > T) {
      const q = s[s.length - 1];
      O = q.top + q.height + _n;
      for (const Z of s.slice(T)) o.push(...fl(Z, r, x, g));
    }
    ne();
  }
  function Q() {
    if (H === null || N || x <= 0 || h >= H) return 0;
    const w = s.length ? h / s.length : Math.max(1, x / M), T = s.length ? O / s.length : M + _n, L = Math.round((H - h) / w * T);
    return Math.max(0, Math.min(L, Mb - O));
  }
  function ne() {
    t.style.height = O + Q() + "px", n.style.top = Math.max(0, O - 1) + "px";
  }
  function V() {
    return window.scrollY - t.offsetTop;
  }
  function Se(w) {
    for (const Z of [c, i])
      for (let pe = Z.length - 1; pe >= 0; pe--)
        if (Z[pe].classList.contains("stacked") === w) return Z.splice(pe, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const q = document.createElement("img");
    return q.decoding = "async", q.draggable = !1, q.addEventListener("load", () => {
      fn.get(T).thumbed = !0, Ue(T);
    }), q.addEventListener("error", () => T.classList.add("missing")), L.appendChild(q), T.appendChild(L), fn.set(T, { img: q, photo: L, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function xe(w, T, L = !1) {
    const q = fn.get(T);
    for (const Z of [q.img, ...q.cards.map((pe) => pe.firstChild)])
      Z.complete || Z.removeAttribute("src");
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
  function Me(w, T) {
    const L = fn.get(w);
    for (!d && !L.deck && (L.deck = v.create(), w.insertBefore(L.deck.el, L.photo)); d && L.cards.length < T; ) {
      const q = document.createElement("div");
      q.className = "print", q.hidden = !0;
      const Z = document.createElement("img");
      Z.decoding = "async", Z.draggable = !1, Z.fetchPriority = "low", Z.addEventListener("load", () => {
        q.classList.add("in"), de(w);
      }), Z.addEventListener("error", () => de(w)), q.appendChild(Z), w.insertBefore(q, w.firstChild), q.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(q);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function ke(w, T, L, q, Z, pe) {
    const ye = fn.get(w);
    L.length && Me(w, L.length), w.classList.remove("dealt"), ye.frames = d ? L : [], ye.w = q, ye.h = Z, !d && L.length && ye.deck.show(L, q, Z, g, oe(T), pe && !Ee ? null : () => at(Number(w.dataset.index)));
    for (const Fe of ye.cards)
      Fe.hidden || (Fe.hidden = !0, Fe.className = "print");
    ye.tally && (ye.tally.firstChild.data = String(T.n));
  }
  function Be(w, T) {
    const L = mi(g, w.frames.length, w.w, w.h);
    w.frames.forEach((q, Z) => {
      const pe = w.cards[Z];
      pe.dataset.id = String(q.id), pe.className = T ? "print" : "print prompt", pe.style.setProperty("--rest", Le(L[Z].rest)), pe.style.setProperty("--open", Le(L[Z].open)), pe.hidden = !1, pe.firstChild.src = Bi(q.s);
    });
  }
  const fe = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Map();
  let le = 0;
  const _e = (w, T) => a.sharp && !fe.has(w.s) && cp(w, T.w, T.h, devicePixelRatio);
  function Xe(w = V(), T = window.innerHeight) {
    if (!a.sharp || !W || B || d && Ee >= go) return;
    const L = d ? 0 : Math.min(T, Ee * Cc) * (te ? -1 : 1), q = [];
    for (const [Z, pe] of l) {
      const ye = fn.get(pe), Fe = r[Z];
      if (!ye.edge && !_e(Fe, ye)) continue;
      const it = ye.y + ye.h / 2 - w - T / 2, rt = Math.abs(it - L) - ye.h / 2, Et = Math.max(ye.w, ye.h) * devicePixelRatio;
      ye.edge && rt > T * 2 ? (Je(ye), Ue(pe)) : Er(Et) > ye.edge && rt < T && q.push({ el: pe, item: Fe, away: rt, long: Et });
    }
    q.sort((Z, pe) => Z.away - pe.away);
    for (const { el: Z, item: pe, long: ye } of q.slice(0, Rb - le)) st(Z, pe.s, ye);
  }
  async function st(w, T, L) {
    const q = fn.get(w), Z = new Image();
    Te(q), q.coming = Z;
    const pe = new Promise((ye, Fe) => q.halt = Fe);
    q.edge = Er(L), Z.alt = "", Z.draggable = !1, Z.src = Oo(T, L), le++;
    try {
      const ye = Z.decode().catch((Fe) => {
        if (q.coming !== Z || vn || q.edge === Er(1 / 0)) throw Fe;
        return q.edge = Er(1 / 0), Z.src = Oo(T), Z.decode();
      });
      await Promise.race([ye, pe]), q.coming === Z && Ae(q, T, Z);
    } catch {
      q.coming === Z && (q.coming = null, q.sharp || (q.edge = 0, fe.add(T)));
    }
    Ue(w), le--, Xe(lt.top, lt.vh);
  }
  function Ae(w, T, L) {
    w.sharp?.remove(), w.sharp = L, w.coming = null, w.img.after(L), Re.delete(T), Re.set(T, { img: L, edge: w.edge }), Re.size > Pb && Re.delete(Re.keys().next().value);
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
    const q = !T.sharp && w.classList.contains("backed") && d?.clear(L.s) && _e(L, T);
    w.classList.toggle("loaded", !q);
  }
  let tt = null, ot = 0;
  function xt(w, T) {
    if (!d) return;
    const L = Ee === 0;
    if (clearTimeout(ot), L || (ot = setTimeout(() => {
      !W || B || (Ee = 0, xt(V(), window.innerHeight));
    }, po)), tt && tt.tall === M && tt.still === L && tt.count === s.length && Math.abs(tt.top - w) < T / 4) return;
    tt = { top: w, tall: M, still: L, count: s.length };
    const Z = te ? -1 : 1, pe = w + T / 2 + Ee * Cc * Z, [ye, Fe] = te ? [Lc, Nc] : [Nc, Lc], it = On(s, pe - T * (0.5 + ye), pe + T * (0.5 + Fe));
    if (!it) return d.want([]);
    const rt = [];
    for (let Yt = it[0]; Yt <= it[1]; Yt++) {
      const Qn = s[Yt], $n = (Qn.top + Qn.height / 2 - pe) * Z;
      rt.push({ row: Qn, away: $n < 0 ? -$n * 2 : $n });
    }
    rt.sort((Yt, Qn) => Yt.away - Qn.away);
    const Et = [];
    for (const { row: Yt } of rt)
      for (const { index: Qn, w: $n } of $a(Yt, r, x, g))
        (Ul(Math.max($n, Yt.height) * devicePixelRatio) || L && Et.length < Db) && Et.push(r[Qn].s);
    d.want(Et);
  }
  const Le = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ke = 0;
  function he(w = V()) {
    if (clearTimeout(Ke), Ke = 0, g === "plain" || !W || !d) return;
    const T = window.innerHeight, L = w - T / 2, q = On(s, L, L + T * 2);
    if (q)
      for (let Z = s[q[0]].from; Z < s[q[1]].to; Z++) {
        const pe = fn.get(l.get(Z));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const ye = l.get(Z).classList.contains("backed");
        Be(pe, Ee === 0 && !pe.kept && !ye && Ze.has(Z));
      }
  }
  let ve = 0, Pe = 0, Ee = 0, lt = { top: 0, vh: window.innerHeight };
  function ct({ top: w, vh: T }) {
    Ee < go ? (he(w), Xe(w, T)) : (d || Xe(w, T), clearTimeout(Ke), Ke = setTimeout(() => {
      Ee = 0, he(), Xe();
    }, po));
  }
  function Mt(w, T, L, q, Z, pe) {
    let ye = l.get(w);
    const Fe = r[w];
    if (He.delete(w)) {
      const it = fn.get(ye);
      it.w = q, it.h = Z, it.deck?.resize(q, Z), ye.classList.contains("loaded") || u.push(w);
    }
    if (!ye) {
      const it = Ys(g, Fe);
      ye = Se(it.length > 0), ye.dataset.index = String(w);
      const rt = fn.get(ye).img;
      ke(ye, Fe, it, q, Z, pe), rt.fetchPriority = pe ? "high" : "low", ye.classList.remove("loaded", "missing"), rt.src = $r(Fe.s), rt.complete && rt.naturalWidth && (fn.get(ye).thumbed = !0, ye.classList.add("loaded"));
      const Et = d?.has(Fe.s) ?? !1;
      ye.classList.toggle("backed", Et);
      const Yt = _e(Fe, fn.get(ye)) ? Re.get(Fe.s) : null;
      Yt && !Yt.img.isConnected && Yt.edge >= Er(Math.max(q, Z) * devicePixelRatio) && (fn.get(ye).edge = Yt.edge, Ae(fn.get(ye), Fe.s, Yt.img)), Et || u.push(w), a.fill && a.fill(ye, Fe), $(ye), ye.isConnected || t.appendChild(ye), l.set(w, ye);
    }
    fn.get(ye).y = L, ye.style.width = q + "px", ye.style.height = Z + "px", ye.style.transform = "translate(" + T + "px," + L + "px)";
  }
  function $(w) {
    fn.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function oe(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Ce(w, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (fn.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ne() {
    D = 0;
    const w = performance.now() + Sb, T = [];
    for (const q of u) {
      const Z = l.get(q);
      Z && !Z.classList.contains("loaded") && T.push(q);
    }
    T.sort((q, Z) => Number(Ze.has(Z)) - Number(Ze.has(q)));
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
  let De = "";
  function K(w, T) {
    const L = o.length ? On(o, w - T, w + T * 2) : null, q = L ? L.join() : "";
    if (q !== De) {
      De = q;
      for (const [Z, pe] of nt)
        L && Z >= L[0] && Z <= L[1] || (nt.delete(Z), pe.remove(), ut.push(pe));
      for (let Z = L?.[0] ?? 0; L && Z <= L[1]; Z++) {
        if (nt.has(Z)) continue;
        const pe = o[Z], ye = ut.pop() ?? a.makeHead();
        ye.dataset.head = String(Z), be(ye, pe), t.appendChild(ye), nt.set(Z, ye);
      }
    }
  }
  function be(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, We(T.at));
  }
  function Ie() {
    for (const w of nt.values())
      w.remove(), ut.push(w);
    nt.clear(), o.length = 0, De = "";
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
    const q = L ? 1 / 0 : performance.now() + xb, Z = s[w[0]].from, pe = s[w[1]].to, ye = [];
    for (const Ut of l.keys()) (Ut < Z || Ut >= pe) && ye.push(Ut);
    const Fe = [];
    for (let Ut = w[0]; Ut <= w[1]; Ut++) Fe.push(Ut);
    const it = window.innerHeight, rt = (Ut) => Ut.top < T + it && Ut.top + Ut.height > T, Et = (Ut) => rt(Ut) ? 0 : Ut.top < T === te ? 1 : 2;
    Fe.sort((Ut, En) => Et(s[Ut]) - Et(s[En]) || (te ? En - Ut : Ut - En)), Ze.clear();
    for (const Ut of Fe) {
      if (!rt(s[Ut])) break;
      for (let En = s[Ut].from; En < s[Ut].to; En++) Ze.add(En);
    }
    let Yt = !1, Qn = 0;
    const $n = !kt(T, it);
    for (const Ut of Fe) {
      const En = s[Ut];
      if (!(!He.size && l.has(En.from) && l.has(En.to - 1))) {
        if (!($n && rt(En)) && q < 1 / 0 && (Yt = Qn++ >= yb || performance.now() > q))
          break;
        for (let As = En.from; As < En.to && ye.length; As++) {
          const Rs = ye.pop();
          xe(Rs, l.get(Rs), !0);
        }
        bt(En, rt(En));
      }
    }
    for (const Ut of c) Ut.remove();
    for (i.push(...c.splice(0)); ye.length && !(Yt ||= performance.now() > q); ) {
      const Ut = ye.pop();
      xe(Ut, l.get(Ut));
    }
    Yt && (ft = requestAnimationFrame(() => re())), u.length && !D && (D = requestAnimationFrame(Ne));
  }
  function bt(w, T) {
    for (const L of $a(w, r, x, g))
      Mt(L.index, L.x, w.top + L.dy, L.w, w.height - L.dy, T);
  }
  function re(w = !1) {
    if (!W || B) return;
    const T = window.innerHeight, L = window.scrollY, q = L - t.offsetTop, Z = performance.now();
    if (lt = { top: q, vh: T }, L !== ve) {
      te = L > 0 && L < ve;
      const rt = Math.max(1, Z - Pe);
      Ee += (Math.abs(L - ve) / rt - Ee) * (1 - Math.exp(-rt / Eb)), ve = ge = L, Pe = Z;
    } else Z - Pe >= po && (Ee = 0);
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
    const pe = kt(q, T), ye = pe ? Rc : te ? _l : Pc, Fe = pe ? Rc : te ? Pc : _l, it = On(s, q - T * ye, q + T * (1 + Fe));
    if (it) {
      if (L !== qe && (qe = L, $t = te ? Math.max(0, s[it[0]].from - wb) : s[it[0]].from), clearTimeout(ze), !w && Ee >= go && pe) {
        clearTimeout(Ke), ze = setTimeout(re, po);
        return;
      }
      Ee && ht(it, T), et(it, q, w), Ye(it, T), Ee || ht(it, T), ct(lt);
    }
  }
  const we = /* @__PURE__ */ new Map();
  function Ye(w, T) {
    if (d || !a.readAhead || Ee < go) return;
    const L = te ? -1 : 1, q = Math.min(Ee * zb, T * Ob), Z = s[te ? w[0] : w[1]];
    for (let pe = (te ? w[0] : w[1]) + L; s[pe] && !(Math.abs(s[pe].top - Z.top) > q); pe += L)
      for (let ye = s[pe].from; ye < s[pe].to; ye++) {
        const { s: Fe } = r[ye];
        if (we.has(Fe)) continue;
        const it = new Image();
        it.fetchPriority = "low", it.src = $r(Fe), we.set(Fe, it);
      }
    for (const [pe, ye] of we) {
      if (we.size <= Cb) break;
      ye.complete || ye.removeAttribute("src"), we.delete(pe);
    }
  }
  let Ge = -1;
  function at(w) {
    const T = w - w % Jr;
    return r.slice(T, T + Jr).flatMap((L) => Ys(g, L).map(({ s: q }) => q));
  }
  function ht(w, T) {
    if (d || !a.readAhead || g === "plain") return;
    const L = te ? w[0] : w[1];
    if (L === Ge) return;
    Ge = L;
    const q = (rt) => {
      const [Et, Yt] = On(s, lt.top - T * rt, lt.top + T * (1 + rt)) ?? w;
      return [Math.floor(s[Et].from / Jr), Math.ceil(s[Yt].to / Jr)];
    }, [Z, pe] = q(Lb), ye = q(Nb), Fe = Math.floor(s[L].from / Jr), it = [];
    for (let rt = Z; rt < pe; rt++) {
      const Et = (rt - Fe) * (te ? -1 : 1);
      it.push({ k: rt, away: Et < 0 ? -Et * 2 : Et, close: rt >= ye[0] && rt < ye[1] });
    }
    it.sort((rt, Et) => rt.away - Et.away), it.length = Math.min(it.length, Ib), v.ahead(it.map(({ k: rt, close: Et }) => ({ list: at(rt * Jr), close: Et })), Ee > 0);
  }
  function kt(w, T) {
    const L = d && On(s, w, w + T);
    if (!L) return !1;
    const q = s[L[0]].from, Z = s[L[1]].to;
    let pe = 0;
    for (let ye = q; ye < Z; ye++) d.has(r[ye].s) || pe++;
    return pe <= (Z - q) * 0.1;
  }
  function St(w = V()) {
    return x <= 0 || !W ? !1 : O - (w + window.innerHeight) < Tc;
  }
  function _t() {
    return a.readAhead && W && x > 0 && !N && r.length < bb;
  }
  function dt() {
    _t() ? pt(!0) : d ? d.load() : wt();
  }
  function wt() {
    for (let w = 0; w < Ac; w++) va();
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
    C = w.next, N = C === null, qt(w), U(N), d?.spoil(), re(), d?.load(), G({ loading: !T, count: r.length, exhausted: N, total: H, tiles: A, stacked: z });
  }
  async function Kt() {
    const w = R, T = ie;
    let L = !1;
    G({ loading: !0, exhausted: !1 });
    try {
      const q = await a.fetchPage(null);
      if (w !== R) return;
      const Z = [];
      So(Z, q.photos, 0, x, q.next === null, g, T.order, T.beside, M);
      const pe = Z.findIndex((Fe) => Fe.top > window.innerHeight - t.offsetTop), ye = q.photos.slice(0, Z[pe < 0 ? Z.length - 1 : pe]?.to ?? 0);
      if (await un(ye, T.pictures), w !== R) return;
      Dt(T.order, T.beside), Ht(q, !1);
    } catch (q) {
      if (L = !0, w !== R) return;
      Dt(T.order, T.beside), G({ error: String(q) });
    } finally {
      w === R && (I = !1, G({ loading: !1, count: r.length, exhausted: N, total: H, tiles: A, stacked: z }), !L && !N && St() ? pt() : L || dt());
    }
  }
  function un(w, T) {
    const L = w.filter(({ s: q }) => !d?.has(q)).map(({ s: q }) => {
      const Z = new Image();
      return T.push(Z), Z.fetchPriority = "high", Z.src = $r(q), Z.decode().catch(() => {
      });
    });
    return d || L.push(v.ready(w.flatMap((q) => Ys(g, q).map(({ s: Z }) => Z)))), Promise.race([Promise.all(L), new Promise((q) => setTimeout(q, _b))]);
  }
  function Dt(w, T) {
    ie = null, Ta(), m = w, _ = T;
    for (const [L, q] of Array.from(l)) xe(L, q);
    v.ahead([]), Ge = -1, r.length = 0, s.length = 0, Ie(), u.length = 0, h = 0, O = 0, zn = je = null, C = null, H = null, A = null, z = null, N = !1, t.style.height = "0px", d?.spoil(), ge = 0, W && window.scrollTo(0, 0);
  }
  async function rn(w) {
    const T = R;
    let L = !1;
    G({ loading: !w, count: r.length, exhausted: N, total: H, tiles: A, stacked: z });
    try {
      do {
        const q = await a.fetchPage(C);
        if (T !== R) return;
        Ht(q, w);
      } while (!N && St());
    } catch (q) {
      L = !0, T === R && G({ error: String(q) });
    } finally {
      T === R && (I = !1, G({ loading: !1, count: r.length, exhausted: N, total: H, tiles: A, stacked: z }), L || dt());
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
    const T = /* @__PURE__ */ new Set(), L = ({ s: pe }) => !T.has(pe) && !d.asked(pe), q = (pe) => L(pe) ? pe.s : null, Z = (pe) => Ys(g, pe).find(L)?.s;
    for (const pe of [q, Z])
      for (let ye; T.size < w && (ye = Fn(pe)); ) T.add(ye);
    return [...T];
  }
  async function va() {
    if (!a.readAhead || a.sparing || xn >= Ac) return;
    xn++;
    let w = 0;
    for (let T; W && !I && w < 3 && (T = Ma()) !== null; ) {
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
    W && (ge = window.scrollY, !ga && (ga = requestAnimationFrame(() => {
      ga = 0;
      const w = V();
      re(), Qt && lr(), St(w) && pt();
    })));
  }
  let zn = null;
  function rr() {
    const w = On(s, V(), V() + window.innerHeight), T = [];
    if (w)
      for (const L of s.slice(w[0], w[1] + 1))
        for (let q = L.from; q < L.to; q++)
          T.push({ id: r[q].id, at: q, offset: L.top - V() });
    return T;
  }
  function Ha() {
    if (zn?.y === window.scrollY) return [zn.anchor];
    const w = rr(), T = w.filter((L) => L.offset >= t.offsetTop);
    return T.length ? T : w;
  }
  function ra(w, T = null) {
    Ta(), je = tt = null;
    const L = T ?? rr(), q = !d && !w && g === k;
    k = g;
    for (const [Fe, it] of Array.from(l))
      q && !it.classList.contains("backed") ? He.add(Fe) : xe(Fe, it);
    s.length = 0, Ie(), u.length = 0, h = 0, O = 0, d?.spoil();
    const Z = L.find((Fe) => Fe.offset >= t.offsetTop) ?? L[0];
    let pe = zn && zn.y === window.scrollY ? zn.anchor : Z;
    if (w) {
      w();
      const Fe = new Map(r.flatMap((rt, Et) => (rt.m ?? [rt]).map((Yt) => [Yt.id, Et]))), it = L.filter((rt) => Fe.has(rt.id)).map((rt) => ({ ...rt, at: Fe.get(rt.id), by: Math.abs(Fe.get(rt.id) - rt.at) }));
      pe = it.reduce((rt, Et) => Et.by < rt.by ? Et : rt, it[0]);
    }
    U(N);
    const ye = pe && s.find((Fe) => Fe.to > pe.at);
    ye && window.scrollY > 0 ? (window.scrollTo(0, ye.top + t.offsetTop - pe.offset), zn = { anchor: pe, y: window.scrollY }) : zn = null, re(!0);
    for (const Fe of He) xe(Fe, l.get(Fe));
    a.laid?.(), St() && pt();
  }
  let B = null, je = null;
  const Qe = () => W && d !== null && kt(V(), window.innerHeight);
  function Lt(w, T) {
    const L = w.rows.find((q) => q.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : L.top + L.height / 2, w;
  }
  function en(w) {
    const T = -Ea(w), L = On(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: q } = w.rows[L[0]], { to: Z } = w.rows[L[1]];
    return (pe) => gb(Jt(pe).rows, q, Z);
  }
  function Jt(w) {
    let T = B.views.get(w);
    if (T) return T;
    T = w === B.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= So(T.rows, r, 0, x, N, g, m, _, w);
    const L = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: x, look: g, whole: L.top + L.height + _n }), B.views.set(w, Lt(T, B.anchor)), T;
  }
  function pn() {
    const w = window.scrollY;
    if (!B && je?.y === w) return je.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [L] = On(s, V() + T, V() + T), q = (pe) => Math.abs(pe.x + pe.w / 2 - x / 2), { index: Z } = $a(s[L], r, x, g).reduce((pe, ye) => q(ye) < q(pe) ? ye : pe);
    return { at: Z, y: s[L].top + s[L].height / 2 - V() };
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
    B.dragged = T - B.since < Oc, B.since = T, S = w, M = ss(w);
  }
  const Ea = (w) => hb({
    middle: w.middle,
    y: B.anchor.y,
    whole: w.whole,
    head: B.head,
    foot: N ? B.foot : 1 / 0,
    vh: window.innerHeight
  });
  function br(w) {
    const T = B.dragged && w - B.since < Oc;
    let L = T ? S : M;
    if (B.b && !T) {
      const { a: { size: q }, b: { size: Z } } = B;
      if (L > Math.min(q, Z) && L < Math.max(q, Z)) {
        const pe = en(B.a);
        L = Mc(pe(M), pe(q), pe(Z)) < 0.5 ? q : Z;
      }
    }
    for (Object.assign(B, db(B, L, Math.min(40, w - B.then), T), { then: w }); ; ) {
      if (!B.b) {
        const { size: Z, a: pe } = B;
        if (Z === pe.size) return 0;
        const ye = Z > pe.size ? Math.max(Z, L) : Math.min(Z, L), Fe = Sc(pe.size, ye, T ? en(pe) : null);
        if (Fe === null) return 0;
        B.b = Jt(Fe);
      }
      const q = Mc(B.size, B.a.size, B.b.size);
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
    const q = br(w), { a: Z } = B, pe = B.b ?? Z, ye = [Z, pe].map(Ea), Fe = (Et) => Et?.a === Z && Et.b === pe && Et.spans.every(([Yt, Qn], $n) => -ye[$n] >= Yt && T - ye[$n] <= Qn);
    Fe(B.near) ? B.b && jn(T) : (B.near = Fe(B.ahead) ? B.ahead : Zt(Z, pe, T), B.ahead = null, sn(B.near, T), sr());
    const { near: it } = B, rt = L - B.head;
    t.classList.add("zooming"), d.glide(it, ye.map((Et, Yt) => Et + it.down[Yt]), q, { width: x, top: rt, vh: T }), _s(ye, q, rt), !B.b && B.size === M && w - B.since > Ab ? Bn() : B.frame = requestAnimationFrame(Jn);
  }
  function Zt(w, T, L) {
    const q = L * 0.4, Z = [w, T].map(Ea).map((Fe) => [-Fe - q, L - Fe + q]), pe = vb(w, T, Z[0], Z[1]), ye = _r(T, 1, pe);
    return w !== T && ye.push(..._r(w, 0, pe)), { a: w, b: T, near: pe, items: r, look: g, down: Z.map(([Fe]) => Fe), spans: Z, signs: ye };
  }
  function sn(w, T) {
    const [{ down: L }, q] = [w, T / 2 + T * 0.4], Z = [];
    for (const { index: pe, a: ye, b: Fe } of w.near)
      Ul(Math.max(ye.w, ye.h, Fe.w, Fe.h) * devicePixelRatio) && Z.push({ s: r[pe].s, away: Math.abs(Fe.y + Fe.h / 2 - L[1] - q) });
    tt = null, d.want(Z.sort((pe, ye) => pe.away - ye.away).map(({ s: pe }) => pe));
  }
  function jn(w) {
    if (B.ahead) return;
    const { a: T, b: L } = B, q = L.size > T.size ? 1 / 0 : 0;
    let Z = !1;
    const pe = en(L), ye = Sc(L.size, q, (Fe) => B.views.has(Fe) ? pe(Fe) : Z ? q : (Z = !0, pe(Fe)));
    ye !== null && !Z && (B.ahead = Zt(L, Jt(ye), w));
  }
  function sr() {
    for (const { el: w } of B.signs) w.remove();
    B.signs = B.near.signs, t.append(...B.signs.map(({ el: w }) => w));
  }
  function _r(w, T, L) {
    const q = /* @__PURE__ */ new Map();
    for (const it of L)
      (T ? it.only >= 0 : it.only < 0) && q.set(it.index, it);
    const Z = [];
    if (!q.size) return Z;
    const pe = Math.max(...q.keys()), ye = Math.min(...q.keys()), Fe = w.rows.filter((it) => it.to > ye && it.from <= pe);
    for (const it of Fe.flatMap((rt) => fl(rt, r, x, g))) {
      const rt = q.get(it.at);
      if (!rt) continue;
      const Et = a.makeHead();
      Et.classList.add("adrift"), be(Et, it);
      const Yt = T ? rt.b : rt.a;
      Z.push({ el: Et, box: rt, right: it.x - Yt.x, down: it.top - Yt.top });
    }
    return Z;
  }
  function _s(w, T, L) {
    for (const { el: q, box: Z, right: pe, down: ye } of B.signs) {
      const Fe = Z.a.top + w[0], it = Z.a.x + (Z.b.x - Z.a.x) * T + pe, rt = Fe + (Z.b.top + w[1] - Fe) * T + ye + L;
      q.style.transform = "translate(" + it.toFixed(2) + "px," + rt.toFixed(2) + "px)", Z.only && (q.style.opacity = fb(Z.only, T).toFixed(3));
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
      for (const [q, Z] of Array.from(l)) xe(q, Z);
      Ie(), u.length = 0, s.length = 0;
      for (const q of w.rows) {
        s.push(q);
        for (const Z of fl(q, r, x, g)) o.push(Z);
      }
      h = w.packed, O = w.whole, U(N);
    }
    if (zn = null, !W) {
      ge = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), ve = ge = window.scrollY, Pe = performance.now(), Ee = 0, je = { anchor: T, y: window.scrollY }, re(), a.laid?.(), St() && pt();
  }
  function Nn() {
    B && (B.a = Jt(M), Bn());
  }
  async function wr() {
    const w = ++R;
    I = !0, G({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const Fe = On(s, V(), V() + window.innerHeight * (1 + _l));
      return Fe ? s[Fe[1]].to : 0;
    }, L = [], q = /* @__PURE__ */ new Map(), Z = () => {
      if (!me || window.scrollY <= 0) return L.length >= T();
      const Fe = Ha(), it = Fe.filter((rt) => q.has(rt.id)).map((rt) => q.get(rt.id));
      return it.length * 2 > Fe.length && L.length >= Math.max(...it) + 2 * rr().length;
    };
    let pe = null, ye = !1;
    try {
      do {
        const it = await a.fetchPage(pe);
        if (w !== R) return;
        for (const rt of it.photos) {
          if (me) for (const Et of rt.m ?? [rt]) q.set(Et.id, L.length);
          L.push(rt);
        }
        pe = it.next, qt(it);
      } while (pe !== null && !Z());
      const Fe = me ? Ha() : null;
      me = !1, I = !1, C = pe, N = pe === null, ra(() => {
        r.length = 0;
        for (const it of L) r.push(it);
      }, Fe);
    } catch (Fe) {
      ye = !0, w === R && G({ error: String(Fe) });
    } finally {
      w === R && (ye && (I = !1), G({ loading: !1, count: r.length, exhausted: N, total: H, tiles: A, stacked: z }), ye || dt());
    }
  }
  function so() {
    if (!W) return;
    const w = t.clientWidth;
    w === x || w <= 0 || (x = w, ra());
  }
  let oo = !1, Qt = null, or = 0, Zn = null, jr = !1;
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
      if (Math.abs(w - Qt.ax) < zc && Math.abs(T - Qt.ay) < zc) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const L = {
      left: Math.min(Qt.ax, w),
      right: Math.max(Qt.ax, w),
      top: Math.min(Qt.ay, T),
      bottom: Math.max(Qt.ay, T)
    };
    ws(L), a.sweepMove(hl(s, r, x, L, g).map((q) => r[q]));
  }
  function xr(w) {
    if (Nn(), jr = !1, !oo || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: L } = yr(w.clientX, w.clientY), Z = hl(s, r, x, { left: T, top: L, right: T, bottom: L }, g);
    Qt = {
      ax: T,
      ay: L,
      cx: w.clientX,
      cy: w.clientY,
      index: Z.length ? Z[0] : null,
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
    const { x: L, y: q } = yr(w.clientX, w.clientY), [Z] = hl(s, r, x, { left: L, top: q, right: L, bottom: q }, g);
    return Z === void 0 ? null : (re(!0), l.get(Z) ?? null);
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
    const q = Number(L.dataset.index), Z = r[q];
    Z && a.activate && a.activate(Z, w, L, q);
  }
  t.addEventListener("click", Hr);
  let xs = null;
  const $o = matchMedia("(prefers-reduced-motion: reduce)");
  function qr(w) {
    const T = fn.get(w.target.closest(".tile"));
    for (const q of T?.cards ?? []) q.classList.remove("prompt");
    const L = w.type === "pointerover" && w.pointerType === "mouse" && !$o.matches ? T?.deck : null;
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
  const lo = new ResizeObserver(() => {
    clearTimeout(Ms), Ms = setTimeout(so, 100);
  });
  lo.observe(t);
  const Es = new IntersectionObserver(
    (w) => {
      W && w.some((T) => T.isIntersecting) && pt();
    },
    { rootMargin: "0px 0px " + Tc + "px 0px" }
  );
  Es.observe(n);
  let el = 3, Yr = 0;
  function Ts() {
    !a.readAhead || a.sparing || el-- <= 0 || (tt = null, d = eb(t, {
      next: (w) => W ? aa(w) : [],
      colour: oe,
      arrived: () => {
        d.freshen() && re();
      },
      idle: wt,
      lost: () => {
        d = null, Ta(), ra(), dt(), Yr = setTimeout(() => {
          Ts(), dt();
        }, kb);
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
        ie = { order: w, beside: T, pictures: [] }, I = !0, vt = Kt();
        return;
      }
      I = !1, Dt(w, T), re(), pt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== H && (H = T, ne(), G({ total: H }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of nt) a.fillHead(T, o[w], We(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), $(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = S, L = m, q = _) {
      ie && (Object.assign(ie, { order: L, beside: q }), [L, q] = [m, _]);
      const Z = w === g && L === m && q === _;
      if (!(Z && T === S)) {
        if (Z && (B || Qe())) {
          pa(T);
          return;
        }
        g = w, S = T, M = ss(T), m = L, _ = q, x = t.clientWidth, ra(), dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== W && (W = w, Nn(), clearTimeout(Ke), w && (window.scrollTo(0, ge), so(), re(!0), se ? this.refresh() : St() ? pt() : dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return se = !W, se ? Promise.resolve() : (ie ? this.reset(ie.order, ie.beside) : vt = wr(), vt);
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
      const T = (q) => q.id === w || q.m?.some((Z) => Z.id === w);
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
      B && (Nn(), re(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Tb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (Nn(); w >= h && !N; ) {
        const Z = h;
        if (await pt(), h === Z) break;
      }
      const T = s.find((Z) => Z.to > w);
      if (!T) return null;
      const L = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - L)), re(!0);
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
      oo = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = R, L = Ja(r, w, m);
      let q = w;
      for (; q > 0 && Ja(r, q - 1, m) === L; ) q--;
      for (; ; ) {
        const Z = We(q), pe = r.length;
        if (N || q + Z.length < pe - pi) return { from: q, day: L, items: Z };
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
      R++, W = !1, t.removeEventListener("click", Hr), t.removeEventListener("pointerover", qr), t.removeEventListener("pointerleave", qr), ks.disconnect(), v.destroy(), t.removeEventListener("contextmenu", Ss), clearTimeout(Ke), t.removeEventListener("pointerdown", xr), window.removeEventListener("pointermove", Br), window.removeEventListener("pointerup", Aa), window.removeEventListener("pointercancel", Aa), window.removeEventListener("scroll", mr), lo.disconnect(), Es.disconnect(), clearTimeout(Ms), clearTimeout(ze), clearTimeout(Yr), cancelAnimationFrame(ft), cancelAnimationFrame(D), Ta(), d?.destroy(), cancelAnimationFrame(or), Zn?.remove();
    }
  };
}
var Hb = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Ic(t, n) {
  Pt(n, !0);
  let a = ae(n, "key", 3, ""), r = ae(n, "grouped", 3, ""), s = ae(n, "total", 3, null), o = ae(n, "triage", 3, !1), l = ae(n, "look", 3, "plain"), i = ae(n, "tall", 3, bs), c = ae(n, "active", 3, !0), u = ae(n, "dated", 3, null), d = ae(n, "dates", 3, "above"), v = ae(n, "excludedDirs", 19, () => []), h = ae(n, "selecting", 3, !1), g = ae(n, "selectedKeys", 19, () => []), k = ae(n, "onActivate", 3, () => {
  }), m = ae(n, "onMenu", 3, null), _ = ae(n, "onDay", 3, () => {
  }), S = ae(n, "onOverride", 3, async () => null), M = ae(n, "onExcludeFolder", 3, () => {
  }), O = ae(n, "onState", 3, () => {
  }), C = ae(n, "onSweepStart", 3, () => {
  }), H = ae(n, "onSweepMove", 3, () => {
  }), A = ae(n, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(null), I = /* @__PURE__ */ ee(null), x = null, R = "", D = "";
  const G = /* @__PURE__ */ Y(() => new Set(g())), W = { null: "exclude", exclude: "include", include: "clear" };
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
  function se(K, be) {
    const Ie = K.querySelector(".tile-path");
    Ie && (Ie.textContent = be.p ? ge(be.p) : "");
    const We = K.querySelector(".dirchip");
    if (We) {
      const He = Ju(be.p ?? ""), Ze = He !== "" && vi(v(), He);
      We.hidden = He === "", We.disabled = Ze, We.dataset.state = Ze ? "exclude" : "none", We.title = Ze ? `Already excluded: ${He}` : `Exclude everything in ${He}, subfolders too`;
    }
    const qe = K.querySelector(".chip");
    qe && (qe.dataset.state = be.o || "none", qe.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", qe.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ie = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), me = /* @__PURE__ */ Y(() => d() === "beside"), U = E0();
  let Q = !0, ne = !1;
  function V() {
    if (Q && e(z).clientWidth > 0) {
      const K = ss(i());
      U.update(x.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ne, e(ie), e(me), K), Q = !1;
    }
    return U;
  }
  const Se = (K) => c() ? V().dayAt(K) : void 0;
  let xe = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    Q = !0, e(ie) && requestIdleCallback(() => {
      e(z) && e(ie) && b(xe, V() && ne ? U.months() : []);
    });
  }
  let Me = null;
  function ke(K) {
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
    const We = V().step(Ie, K.key, window.innerHeight - e(z).offsetTop, Me);
    We && (K.preventDefault(), Me = We.goal, We.at !== Ie && Be(We.at));
  }
  async function Be(K) {
    fe(K), x.at(K).tile || await x.walkTo(K), x.focus(K);
  }
  function fe(K) {
    const { top: be, height: Ie, lead: We } = U.rowOf(K), qe = be - We, He = Ie + We, Ze = h() ? 78 : 14, ft = qe + He + e(z).offsetTop + Ze - window.innerHeight;
    window.scrollY > qe ? window.scrollTo(0, qe) : window.scrollY < ft && window.scrollTo(0, ft);
  }
  function Re() {
    x.finishZoom();
    const K = V().firstBelow(window.scrollY);
    K >= 0 && Be(K);
  }
  function le(K) {
    const be = K.target.closest(".tile"), Ie = be && x.at(Number(be.dataset.index)).item;
    if (!Ie) return;
    const We = Ie.d ? Qa(Ie.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Ie.n > 1 ? `${We}, stack of ${Ie.n}` : We);
  }
  function _e() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Re), e(z).addEventListener("keydown", ke), e(z).addEventListener("pointerdown", () => Me = null), e(z).addEventListener("focusin", le);
  }
  function Xe(K) {
    const be = document.createElement("span");
    be.className = "tick", K.appendChild(be);
  }
  function st(K, be) {
    K.dataset.selected = e(G).has(jo(be)) ? "on" : "off";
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
    const qe = Rh(be, Ie);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((He) => {
      const Ze = document.createElement("span");
      return Ze.className = He, Ze.textContent = qe[He], Ze;
    })), K.classList.toggle("first", Ie), K.classList.toggle("leads", We);
  }
  function Je(K, { day: be, month: Ie, w: We, beside: qe, leads: He }, Ze) {
    K.classList.toggle("beside", qe === !0);
    const [ft, ze] = K.children;
    qe ? Te(ft, be, Ie, He) : ft.replaceChildren(...Ph(be, Ie, We).flatMap(([we, Ye], Ge) => {
      const at = document.createElement("strong");
      return at.textContent = we, [Ge ? " · " : "", at, Ye && " " + Ye];
    }));
    const et = be ? Qa(be) : "No date";
    ft.title = h() || !be ? "" : `See only ${et}`;
    const bt = h() ? Ze.filter((we) => e(G).has(jo(we))).length : 0, re = bt ? bt === Ze.length ? "all" : "some" : "none";
    ze.dataset.state = re, ze.title = re === "all" ? "Deselect the whole day" : "Select the whole day", ze.setAttribute("aria-label", `Select the whole day, ${et}`), ze.setAttribute("aria-pressed", re === "some" ? "mixed" : String(re === "all"));
  }
  cn(() => (x = Bb(e(z), e(N), {
    fetchPage: (K) => n.fetchPage(K),
    thumbHash: di,
    average: wv,
    readAhead: !o(),
    sparing: vn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : Xe,
    fill: o() ? se : st,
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
      const qe = W[K.o ?? "null"];
      K.o = await S()(K, qe), se(Ie, K);
    }
  }), R = a(), D = r(), x.setSweeping(h()), x.setActive(c()), o() || _e(), () => x?.destroy())), At(() => {
    x?.setSweeping(h());
  }), At(() => {
    const K = a(), be = r(), Ie = s(), We = c(), qe = l(), He = i(), Ze = e(ie), ft = e(me);
    x && (x.setActive(We), We && (Q = !0, K !== R ? (R = K, b(xe, []), x.setLook(qe, He), x.reset(Ze, ft)) : (x.setLook(qe, He, Ze, ft), be !== D && x.regroup()), D = be, Ie !== null && x.setTotal(Ie)));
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
  }, $ = Hb();
  Tt("resize", an, () => Q = !0);
  var oe = $e($);
  {
    var Ce = (K) => {
      {
        let be = /* @__PURE__ */ Y(() => !c());
        O0(K, {
          dayAt: Se,
          get months() {
            return e(xe);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    X(oe, (K) => {
      e(ie) && K(Ce);
    });
  }
  var Ne = p(oe, 2);
  Ln(Ne, (K) => b(I, K), () => e(I));
  var nt = p(Ne, 2);
  let ut;
  var De = f(nt);
  return Ln(De, (K) => b(N, K), () => e(N)), Ln(nt, (K) => b(z, K), () => e(z)), F(() => {
    ue(Ne, "hidden", !c()), ut = Ve(nt, 1, "canvas", null, ut, { selecting: h() }), ue(nt, "hidden", !c());
  }), y(t, $), zt(Mt);
}
const md = "photos.stack", Dc = { on: !0, level: null };
function qb(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...Dc };
  }
  return n === null || typeof n != "object" ? { ...Dc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function Yb() {
  return qb(localStorage.getItem(md));
}
function Fc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(md, JSON.stringify(a)), a;
}
function Ub(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function wl(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Wb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Kb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Gb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Xb = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Vb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Jb = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), Zb = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), Qb = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), $b = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function e_(t, n) {
  Pt(n, !0);
  let a = ae(n, "rows", 19, () => []), r = ae(n, "rules", 19, () => []), s = ae(n, "root", 3, null), o = ae(n, "picked", 3, null), l = ae(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => n.screen.rule !== !1);
  function c(k) {
    const m = n.screen.id === 0 && r().find((_) => _.predicate === k.key)?.term;
    return m ? Io(m) : n.screen.label ? n.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((k) => [
    k.key,
    n.screen.rule === !1 ? null : Zu(r(), n.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Gn(), h = $e(v);
  {
    var g = (k) => {
      var m = $b(), _ = f(m), S = f(_), M = f(S);
      {
        var O = (I) => {
          var x = Wb();
          y(I, x);
        };
        X(M, (I) => {
          e(i) && I(O);
        });
      }
      var C = p(M), H = f(C), A = p(C, 3);
      {
        var z = (I) => {
          var x = Kb(), R = f(x);
          F(() => j(R, n.screen.heading[1])), y(I, x);
        };
        X(A, (I) => {
          n.screen.heading[1] && I(z);
        });
      }
      var N = p(_);
      yt(N, 21, a, _a, (I, x, R) => {
        const D = /* @__PURE__ */ Y(() => e(u).get(e(x).key));
        var G = Qb();
        let W;
        var ge = f(G);
        {
          var te = (fe) => {
            const Re = /* @__PURE__ */ Y(() => l().has(e(x).key));
            var le = Xb(), _e = f(le);
            let Xe;
            var st = f(_e);
            {
              var Ae = (Te) => {
                var Je = Gb();
                y(Te, Je);
              };
              X(st, (Te) => {
                e(Re) && Te(Ae);
              });
            }
            F(
              (Te) => {
                Xe = Ve(_e, 1, "check svelte-1v3p82v", null, Xe, { on: e(Re) }), ue(_e, "aria-checked", e(Re)), ue(_e, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => c(e(x))]
            ), J("click", _e, (Te) => {
              Te.stopPropagation(), n.oncheck(e(x), R, Te.shiftKey);
            }), y(fe, le);
          };
          X(ge, (fe) => {
            e(i) && fe(te);
          });
        }
        var se = p(ge), ie = f(se), me = f(ie);
        {
          var U = (fe) => {
            var Re = Vb(), le = f(Re);
            F(() => {
              ue(Re, "aria-label", d[e(D)]), ue(le, "d", e(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(fe, Re);
          };
          X(me, (fe) => {
            e(D) && fe(U);
          });
        }
        var Q = p(ie, 2);
        {
          var ne = (fe) => {
            var Re = Jb(), le = f(Re);
            F(
              (_e) => {
                ue(Re, "aria-pressed", o() === e(x).key), j(le, _e);
              },
              [() => c(e(x))]
            ), y(fe, Re);
          }, V = (fe) => {
            var Re = ln();
            F((le) => j(Re, le), [() => c(e(x))]), y(fe, Re);
          };
          X(Q, (fe) => {
            n.screen.sheet !== !1 ? fe(ne) : fe(V, -1);
          });
        }
        var Se = p(se), xe = f(Se), de = p(Se), Me = f(de), ke = p(de);
        {
          var Be = (fe) => {
            var Re = Zb(), le = f(Re);
            F(() => j(le, e(x).detail ?? "")), y(fe, Re);
          };
          X(ke, (fe) => {
            n.screen.heading[1] && fe(Be);
          });
        }
        F(
          (fe, Re) => {
            W = Ve(G, 1, "svelte-1v3p82v", null, W, {
              picked: o() === e(x).key,
              clickable: n.screen.sheet !== !1
            }), Ve(ie, 1, `mark ${e(D) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(ie, "title", d[e(D)] ?? ""), j(xe, fe), j(Me, Re);
          },
          [() => mt(e(x).paths), () => In(e(x).bytes)]
        ), J("click", G, () => n.onpick(e(x))), y(I, G);
      }), F(() => j(H, n.screen.heading[0] ?? "")), y(k, m);
    };
    X(h, (k) => {
      a().length && k(g);
    });
  }
  y(t, v), zt();
}
Nt(["click"]);
var t_ = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), n_ = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), a_ = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), r_ = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function jc(t, n) {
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
  var u = r_();
  let d;
  var v = f(u);
  {
    var h = (O) => {
      var C = t_();
      y(O, C);
    };
    X(v, (O) => {
      a() && O(h);
    });
  }
  var g = p(v, 2), k = f(g), m = p(g, 2);
  {
    var _ = (O) => {
      var C = n_(), H = f(C);
      F(() => j(H, r().label)), J("click", C, () => {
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
      var C = a_();
      J("click", C, () => s()()), y(O, C);
    };
    X(S, (O) => {
      a() && O(M);
    });
  }
  wn(u, (O) => yn?.(O)), F(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(k, n.text);
  }), Tt("pointerenter", u, i), Tt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Sa(1, u, () => No, () => ({ duration: 180 })), Sa(2, u, () => No, () => ({ duration: 120 })), y(t, u), zt();
}
Nt(["focusin", "focusout", "click"]);
var s_ = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), o_ = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), l_ = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), i_ = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), c_ = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), u_ = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), d_ = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), f_ = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), h_ = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), v_ = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), g_ = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function p_(t, n) {
  Pt(n, !0);
  let a = ae(n, "version", 3, 0), r = ae(n, "excludedDirs", 19, () => []), s = ae(n, "picked", 3, null), o = ae(n, "busy", 3, !1), l = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Set()));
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
      const D = e(l).get(A), G = e(i).has(A);
      if (S.push({
        key: A,
        name: z,
        depth: N,
        paths: I,
        bytes: x,
        deeper: R,
        expanded: G,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: vi(r(), A)
      }), !(!G || !D))
        for (const W of D.children)
          M(W.path, W.name, N + 1, W.paths, W.bytes, W.deeper);
    }, O = e(l).get(n.root), C = O ? O.children.reduce((A, z) => A + z.paths, 0) + O.here.paths : 0, H = O ? O.children.reduce((A, z) => A + z.bytes, 0) + O.here.bytes : 0;
    return M(n.root, n.root, 0, C, H, !0), S;
  }), k = 8;
  var m = g_(), _ = p(f(m), 2);
  yt(_, 17, () => e(g), (S) => S.key, (S, M) => {
    var O = v_(), C = $e(O);
    let H;
    var A = f(C);
    let z;
    var N = p(A, 2);
    {
      var I = (de) => {
        var Me = o_(), ke = f(Me);
        {
          var Be = (Re) => {
            var le = ln("…");
            y(Re, le);
          }, fe = (Re) => {
            var le = s_(), _e = f(le);
            F(() => ue(_e, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Re, le);
          };
          X(ke, (Re) => {
            e(M).loading ? Re(Be) : Re(fe, -1);
          });
        }
        F(() => {
          ue(Me, "aria-expanded", e(M).expanded), ue(Me, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ue(Me, "title", e(M).expanded ? "Close" : "Open");
        }), J("click", Me, () => v(e(M).key)), y(de, Me);
      }, x = (de) => {
        var Me = l_();
        y(de, Me);
      };
      X(N, (de) => {
        e(M).deeper ? de(I) : de(x, -1);
      });
    }
    var R = p(N, 2);
    {
      var D = (de) => {
        var Me = i_(), ke = f(Me);
        F(() => j(ke, e(M).key)), y(de, Me);
      }, G = (de) => {
        var Me = c_(), ke = f(Me);
        F(() => {
          ue(Me, "title", `Show the kept files in ${e(M).key ?? ""}`), j(ke, e(M).name);
        }), J("click", Me, () => n.onpick(e(M))), y(de, Me);
      };
      X(R, (de) => {
        e(M).depth === 0 ? de(D) : de(G, -1);
      });
    }
    var W = p(R, 2), ge = f(W), te = p(W, 2), se = f(te), ie = p(te, 2), me = f(ie);
    {
      var U = (de) => {
        var Me = u_();
        F(() => {
          Me.disabled = o() || e(M).excluded, ue(Me, "aria-label", `Exclude ${e(M).name ?? ""}`), ue(Me, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), J("click", Me, () => n.onexclude(e(M))), y(de, Me);
      };
      X(me, (de) => {
        e(M).depth > 0 && de(U);
      });
    }
    var Q = p(C, 2);
    {
      var ne = (de) => {
        var Me = d_();
        let ke;
        F((Be) => ke = Bt(Me, "", ke, Be), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), y(de, Me);
      }, V = (de) => {
        var Me = f_();
        let ke;
        var Be = f(Me);
        F(
          (fe, Re, le) => {
            ke = Bt(Me, "", ke, fe), j(Be, `${Re ?? ""} files directly inside · ${le ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
            }),
            () => mt(e(M).here.paths),
            () => In(e(M).here.bytes)
          ]
        ), y(de, Me);
      };
      X(Q, (de) => {
        e(M).expanded && e(M).failed ? de(ne) : e(M).expanded && e(M).here && e(M).here.paths > 0 && de(V, 1);
      });
    }
    var Se = p(Q, 2);
    {
      var xe = (de) => {
        var Me = h_();
        let ke;
        F((Be) => ke = Bt(Me, "", ke, Be), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), y(de, Me);
      };
      X(Se, (de) => {
        e(M).truncated && de(xe);
      });
    }
    F(
      (de, Me, ke) => {
        H = Ve(C, 1, "row svelte-pucy57", null, H, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = Bt(A, "", z, de), j(ge, Me), j(se, ke);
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
var m_ = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), b_ = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), __ = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), w_ = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), y_ = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), x_ = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), k_ = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), S_ = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function M_(t, n) {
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
  let i = /* @__PURE__ */ ee(It(Dh())), c = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(It(fi())), v = /* @__PURE__ */ ee(It(window.innerWidth));
  const h = (D) => e(d) === "light" ? D.light : D.dark, g = (D) => D in Tr ? Tr : Va, k = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, m = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const D = localStorage.getItem(a);
    if (D)
      try {
        b(i, ll(JSON.parse(D)), !0);
        return;
      } catch {
      }
    li();
  });
  function _(D) {
    b(i, ll({ ...e(i), ...D }), !0), localStorage.setItem(a, JSON.stringify(e(i))), b(u, !1);
  }
  function S(D) {
    b(i, ll(D), !0), localStorage.setItem(a, JSON.stringify(e(i))), b(u, !1);
  }
  function M(D) {
    _({ [D]: g(D)[D] });
  }
  function O() {
    b(d, hi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(e(m)), b(u, !0);
  }
  var H = S_();
  let A;
  var z = f(H), N = p(f(z), 4), I = f(N), x = p(z, 2);
  {
    var R = (D) => {
      var G = k_();
      {
        const Xe = (Ae, Te = jt, Je = jt, Ue = jt) => {
          var tt = m_();
          let ot;
          F(() => {
            ot = Ve(tt, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Je() }), ue(tt, "aria-label", `Reset ${Te() ?? ""}`);
          }), J("click", tt, function(...xt) {
            Ue()?.apply(this, xt);
          }), y(Ae, tt);
        };
        var W = p(f(G), 2);
        yt(W, 17, () => r, _a, (Ae, Te) => {
          var Je = __(), Ue = f(Je), tt = f(Ue), ot = p(Ue, 2), xt = f(ot), Le = p(ot, 2);
          yt(Le, 17, () => e(Te).rows, _a, (Ke, he) => {
            var ve = /* @__PURE__ */ Y(() => zr(e(he), 5));
            let Pe = () => e(ve)[0], Ee = () => e(ve)[1], lt = () => e(ve)[2], ct = () => e(ve)[3], Mt = () => e(ve)[4];
            const $ = /* @__PURE__ */ Y(() => e(i)[Pe()] !== g(Pe())[Pe()]), oe = /* @__PURE__ */ Y(() => typeof ct() == "function" ? ct()(e(v)) : ct());
            var Ce = b_();
            let Ne;
            var nt = f(Ce), ut = f(nt), De = p(nt, 2), K = p(De, 2), be = p(K, 2);
            Xe(be, Ee, () => e($), () => () => M(Pe())), F(() => {
              Ne = Ve(Ce, 1, "row svelte-1hh0fwb", null, Ne, { moved: e($) }), j(ut, Ee()), ue(De, "min", lt()), ue(De, "max", e(oe)), ue(De, "step", Mt()), ue(De, "aria-label", Ee()), Xa(De, e(i)[Pe()]), ue(K, "min", lt()), ue(K, "max", e(oe)), ue(K, "step", Mt()), ue(K, "aria-label", `${Ee() ?? ""} value`), Xa(K, e(i)[Pe()]);
            }), J("input", De, (Ie) => _({ [Pe()]: Number(Ie.currentTarget.value) })), J("input", K, (Ie) => _({ [Pe()]: Number(Ie.currentTarget.value) })), y(Ke, Ce);
          }), F(() => {
            j(tt, e(Te).title), j(xt, e(Te).note);
          }), y(Ae, Je);
        });
        var ge = p(W, 2), te = f(ge), se = p(ge, 2), ie = f(se), me = p(se, 2);
        yt(me, 17, () => Ih, _a, (Ae, Te) => {
          const Je = /* @__PURE__ */ Y(() => h(e(Te))), Ue = /* @__PURE__ */ Y(() => e(i)[e(Je)]), tt = /* @__PURE__ */ Y(() => e(Te).base[e(Je)]);
          var ot = y_(), xt = f(ot), Le = f(xt), Ke = p(Le), he = f(Ke), ve = p(xt, 2), Pe = f(ve), Ee = p(ve, 2);
          yt(Ee, 17, () => o, _a, ($, oe) => {
            var Ce = /* @__PURE__ */ Y(() => zr(e(oe), 3));
            let Ne = () => e(Ce)[0], nt = () => e(Ce)[1], ut = () => e(Ce)[2];
            const De = /* @__PURE__ */ Y(() => e(Ue)[Ne()] !== e(tt)[Ne()]);
            var K = w_();
            let be;
            var Ie = f(K), We = f(Ie), qe = p(Ie, 2), He = p(qe, 2), Ze = p(He, 2);
            Xe(Ze, nt, () => e(De), () => () => _({
              [e(Je)]: { ...e(Ue), [Ne()]: e(tt)[Ne()] }
            })), F(() => {
              be = Ve(K, 1, "row svelte-1hh0fwb", null, be, { moved: e(De) }), j(We, nt()), ue(qe, "max", ut()), ue(qe, "step", ut() === 1 ? 0.01 : 1), ue(qe, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${nt() ?? ""}`), Xa(qe, e(Ue)[Ne()]), ue(He, "max", ut()), ue(He, "step", ut() === 1 ? 0.01 : 1), ue(He, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${nt() ?? ""} value`), Xa(He, e(Ue)[Ne()]);
            }), J("input", qe, (ft) => _({
              [e(Je)]: {
                ...e(Ue),
                [Ne()]: Number(ft.currentTarget.value)
              }
            })), J("input", He, (ft) => _({
              [e(Je)]: {
                ...e(Ue),
                [Ne()]: Number(ft.currentTarget.value)
              }
            })), y($, K);
          });
          var lt = p(Ee, 2);
          let ct;
          var Mt = f(lt);
          F(
            ($, oe) => {
              j(Le, `${s[e(Te).dark].title ?? ""} `), j(he, e(d)), j(Pe, s[e(Te).dark].note), ct = Bt(lt, "", ct, $), j(Mt, oe);
            },
            [
              () => ({ background: k(e(Ue)) }),
              () => k(e(Ue))
            ]
          ), y(Ae, ot);
        });
        var U = p(me, 2), Q = p(f(U), 4);
        let st;
        var ne = f(Q), V = f(ne), Se = p(ne, 2);
        Xe(Se, () => "Blur at the edge", () => e(i).blurEdge !== Tr.blurEdge, () => () => M("blurEdge"));
        var xe = p(U, 2), de = p(f(xe), 4);
        yt(de, 21, () => l, _a, (Ae, Te) => {
          var Je = /* @__PURE__ */ Y(() => zr(e(Te), 2));
          let Ue = () => e(Je)[0], tt = () => e(Je)[1];
          var ot = x_(), xt = f(ot), Le = f(xt), Ke = p(xt);
          F(() => {
            j(Le, Ue()), j(Ke, ` — ${tt() ?? ""}`);
          }), y(Ae, ot);
        });
        var Me = p(xe, 2), ke = p(f(Me), 4), Be = f(ke), fe = p(Be, 2), Re = p(fe, 2), le = f(Re), _e = p(ke, 2);
        F(() => {
          j(te, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(ie, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), st = Ve(Q, 1, "row toggle svelte-1hh0fwb", null, st, { moved: e(i).blurEdge !== Tr.blurEdge }), hh(V, e(i).blurEdge), j(le, e(u) ? "Copied" : "Copy"), Xa(_e, e(m));
        }), J("click", se, O), J("change", V, (Ae) => _({ blurEdge: Ae.currentTarget.checked })), J("click", Be, () => S(Va)), J("click", fe, () => S(Tr)), J("click", Re, C);
      }
      y(D, G);
    };
    X(x, (D) => {
      e(c) && D(R);
    });
  }
  F(() => {
    A = Ve(H, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), ue(N, "title", e(c) ? "Fold away" : "Open"), j(I, e(c) ? "–" : "+");
  }), Du("innerWidth", (D) => b(v, D, !0)), J("click", N, () => b(c, !e(c))), y(t, H), zt();
}
Nt(["click", "input", "change"]);
function yl(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var E_ = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), T_ = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), A_ = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), R_ = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), P_ = /* @__PURE__ */ E("<h2> </h2>"), z_ = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), O_ = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), C_ = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), L_ = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), N_ = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), I_ = /* @__PURE__ */ E("<!> <!> <!>", 1), D_ = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), F_ = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), j_ = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), B_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), H_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), q_ = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), Y_ = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), U_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), W_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), K_ = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), G_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), X_ = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), V_ = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function J_(t, n) {
  Pt(n, !0);
  const a = location.pathname === "/tune", r = new Ag("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? J1 : t1);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ee(It([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), v = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(null), m = /* @__PURE__ */ ee(null), _ = /* @__PURE__ */ ee(null), S = /* @__PURE__ */ ee(!1), M = /* @__PURE__ */ ee(!1), O = /* @__PURE__ */ ee(!1), C = /* @__PURE__ */ ee(!1), H = /* @__PURE__ */ ee(It({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ ee(null), z = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(null), I = /* @__PURE__ */ ee(0);
  function x() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let R = /* @__PURE__ */ ee(null), D = /* @__PURE__ */ ee(It(x())), G = /* @__PURE__ */ ee("newest");
  const W = /* @__PURE__ */ Y(() => e(G) === "newest" || e(G) === "oldest");
  let ge = /* @__PURE__ */ ee(It(
    Vg()
    // how much each style counts in Best photos, remembered too
  ));
  const te = /* @__PURE__ */ Y(() => e(R)?.mix?.sorts.includes(e(G)) ? e(R).mix.groups : null);
  let se = /* @__PURE__ */ ee(It(
    zh()
    // "above" their days, "beside" them, or "off"
  )), ie = /* @__PURE__ */ ee(It(Yb())), me = /* @__PURE__ */ ee(It(
    Ap()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ ee(null), Q = /* @__PURE__ */ ee(null), ne = /* @__PURE__ */ ee(null), V = /* @__PURE__ */ ee(null), Se = /* @__PURE__ */ ee(It({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const xe = /* @__PURE__ */ Y(() => e(ne) ? e(V) : e(Q)), de = /* @__PURE__ */ Y(() => e(ne) ? e(Se) : e(H)), Me = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(ne) && e(H).total === null ? e(z) : null);
  let ke = /* @__PURE__ */ ee(null), Be = /* @__PURE__ */ ee(!1), fe = /* @__PURE__ */ ee(It([])), Re = /* @__PURE__ */ ee(null), le = null;
  const _e = /* @__PURE__ */ Y(() => Ji[e(l)]), Xe = /* @__PURE__ */ Y(() => e(_e).table !== !1), st = /* @__PURE__ */ Y(() => e(Xe) || e(_e).tree === !0), Ae = /* @__PURE__ */ Y(() => e(_e).sheet !== !1 && (e(d) !== null || !e(st))), Te = /* @__PURE__ */ Y(() => ({
    sort: e(G),
    ...e(te) && { mix: ec($i(e(ge), e(te))) },
    ...Object.fromEntries(Object.entries(e(D)).filter(([, P]) => P.length > 0))
  })), Je = /* @__PURE__ */ Y(() => ({ ...e(Te), ...wl(e(ie)) })), Ue = /* @__PURE__ */ Y(() => e(D).kind?.length ? { kind: e(D).kind } : {}), tt = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ue) })), ot = /* @__PURE__ */ Y(() => ({ ...e(tt), ...wl(e(ie)) })), xt = /* @__PURE__ */ Y(() => e(ie).on ? "deck" : "plain"), Le = /* @__PURE__ */ Y(() => e(fe).map((P) => P.key)), Ke = /* @__PURE__ */ Y(() => k0(e(fe))), he = /* @__PURE__ */ Y(() => vd(e(ie)));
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
  const ve = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Pe = /* @__PURE__ */ Y(() => ve(e(Te))), Ee = /* @__PURE__ */ Y(() => ve(e(Je))), lt = /* @__PURE__ */ Y(() => e(_e).rule === !1 || e(v).size === 0 ? [] : e(c).filter((P) => e(v).has(P.key)).map((P) => e(_e).toRule(P, e(i))).filter((P) => P && Zu(e(g)?.rules ?? [], P) !== "exclude")), ct = /* @__PURE__ */ Y(() => (e(g)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Mt = kh();
  function $(P, ce = null) {
    const { text: Oe, again: gt, soon: Rt } = vm(P, vn);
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
  function oe() {
    const { retries: P } = e(A);
    b(A, null);
    for (const ce of P) ce();
  }
  function Ce() {
    for (const P of e(z).retries) P();
  }
  At(() => {
    if (!e(Me)?.soon) return;
    const P = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(P);
  });
  async function Ne(P, ce = null) {
    try {
      return e(A)?.retries.size || b(A, null), await P();
    } catch (Oe) {
      return $(Oe, ce), null;
    }
  }
  function nt(P, { undo: ce = null } = {}) {
    b(N, { text: P, undo: ce }, !0);
  }
  const ut = () => e(xe)?.refresh();
  async function De(P) {
    const ce = await P;
    return e(A)?.retries.has(ut) && b(A, null), ce;
  }
  function K({ error: P, ...ce }) {
    return P && $(P, ut), ce;
  }
  const be = ju(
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
    const ce = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (ce.live = "1");
    const Oe = await Ne(() => Wt.screen(e(_e).name, ce));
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
      const ce = Ub(e(ie), P);
      ce !== e(ie) && b(ie, Fc(ce), !0);
    });
  });
  function Ze(P, ce) {
    b(D, { ...e(D), [P]: ce }, !0);
  }
  function ft(P) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        b(u, P.key, !0), b(
          d,
          {
            ...e(_e).toRule(P, null),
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
          ...e(_e).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function ze(P, ce, Oe) {
    const gt = new Set(e(v)), Rt = !gt.has(P.key), tn = Oe && e(h) !== null ? e(c).findIndex((Gt) => Gt.key === e(h)) : -1, [nn, Xt] = tn < 0 ? [ce, ce] : tn < ce ? [tn, ce] : [ce, tn];
    for (let Gt = nn; Gt <= Xt; Gt++)
      Rt ? gt.add(e(c)[Gt].key) : gt.delete(e(c)[Gt].key);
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
  function re(P = !1) {
    b(d, null), b(u, null), P && b(i, null), be.now();
  }
  async function we() {
    b(
      S,
      !0
      // the distinct-content number now says so on its face
    ), hu(I), await We(), be.now();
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
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      P
    ));
    b(O, !1), ce && (b(d, null), b(u, null), await we());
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
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    b(O, !1), et(), b(d, null), b(u, null), await we();
  }
  async function at(P) {
    if (!P || vi(e(ct), P)) return;
    b(O, !0);
    const ce = await Ne(() => Wt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    b(O, !1), ce && await we();
  }
  const ht = (P) => at(Ju(P.p ?? "")), kt = (P) => at(P.key);
  async function St(P) {
    b(O, !0), await Ne(() => Wt.deleteRule(P.id)), b(O, !1), await we();
  }
  async function _t(P, ce) {
    b(O, !0), await Ne(() => Wt.moveRule(P.id, ce)), b(O, !1), await we();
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
  let vt = /* @__PURE__ */ ee(null);
  const pt = 15e3;
  let qt = !1;
  const Ht = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Kt = vn && um() && (Ht || navigator.serviceWorker.controller) ? dm({
    onState: (P) => b(vt, P, !0),
    onSaid: Dt,
    views: un
  }) : null;
  function un() {
    const P = wl(e(ie)), ce = (Oe) => ({
      sort: Oe,
      ...e(R)?.mix?.sorts.includes(Oe) && { mix: ec($i(e(ge), e(R).mix.groups)) }
    });
    return [
      () => Cl("/api/facets"),
      ...[
        { ...ce("newest"), ...P },
        { ...ce("oldest"), ...P },
        { ...ce("best"), ...P },
        ...e(ie).on ? [ce("newest")] : []
      ].map((Oe) => (gt) => Cl("/api/photos", $t(Oe, gt)))
    ];
  }
  function Dt({ signedOut: P, released: ce, changed: Oe }) {
    P ? Kt.lock().finally(() => location.replace("/login")) : ce && performance.now() < pt && !e(U) && !e(ke) && !e(Be) && !e(ne) && !window.scrollY ? location.reload() : Oe && (qt = !0, rn());
  }
  async function rn() {
    !qt || e(U) || (qt = !1, e(ne) && e(Q)?.refresh(), e(xe)?.refresh(), b(R, await Wt.facets().catch(() => null) ?? e(R), !0));
  }
  At(() => {
    e(U) || mn(rn);
  });
  let Dn = !1;
  At(() => {
    Dn || !Kt || !e(R) || e(H).total === null || (Dn = !0, Kt.start(Ht).catch(() => {
    }));
  });
  async function xn() {
    const P = Kt?.halt() ? Kt.lock : null;
    await Ne(() => Wt.signOut(P)) === null && Kt?.resume();
  }
  const $t = (P, ce) => ({ limit: ce ? 1e3 : 200, ...P, ...ce || {} });
  async function Fn(P) {
    if (e(o) !== "grid") return Wt.page(e(d), P);
    const ce = e(Ee), Oe = await De(Wt.photos($t(e(Je), P)));
    return e(fe).length && ce === e(Ee) && b(fe, y0(e(fe), Oe.photos.map(Xr)), !0), Oe;
  }
  const Ma = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function aa(P, ce, Oe, gt = !1) {
    if (e(o) === "grid") {
      if (e(Be) && !e(ne)) {
        if (gt && e(Re) !== null) {
          const Rt = e(Q)?.itemsBetween(e(Re), Oe) ?? [];
          b(fe, gl(e(fe), Rt.map(Xr), !ga(P)), !0);
        } else
          b(fe, vc(e(fe), Xr(P)), !0);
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
        origin: ce && Fb(ce),
        prints: ce ? jb(ce) : /* @__PURE__ */ new Map(),
        at: Oe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ga = (P) => e(fe).some((ce) => ce.key === jo(P));
  function mr(P, ce) {
    le = {
      from: e(fe),
      adding: P === null || !ga(P)
    }, ce !== null && b(Re, ce, !0);
  }
  function zn(P) {
    b(fe, gl(le.from, P.map(Xr), le.adding), !0);
  }
  function rr() {
    le = null;
  }
  function Ha() {
    b(fe, [], !0), b(Re, null);
  }
  function ra() {
    const P = e(fe);
    Ha(), !(P.length < 2) && nt("Selection cleared", {
      undo: () => {
        b(Be, !0), b(fe, P, !0);
      }
    });
  }
  function B(P, ce) {
    b(Be, !0), b(fe, vc(e(fe), Xr(P)), !0), b(Re, ce, !0);
  }
  async function je(P, ce = !1) {
    const Oe = e(Ee), { from: gt, items: Rt } = await e(Q)?.dayAround(P) ?? { from: P, items: [] };
    !Rt.length || Oe !== e(Ee) || (b(Be, !0), b(fe, gl(e(fe), Rt.map(Xr), ce || !Rt.every(ga)), !0), b(Re, gt, !0));
  }
  function Qe(P, ce) {
    e(Be) ? je(ce) : P && xr({ day: P }, ce);
  }
  const Lt = /* @__PURE__ */ Y(() => e(U) !== null && yl(e(U).at, -1, e(de).count, e(de).exhausted) !== null), en = /* @__PURE__ */ Y(() => e(U) !== null && yl(e(U).at, 1, e(de).count, e(de).exhausted) !== null), Jt = 120;
  let pn = !1, pa = 0;
  async function Ea(P, ce = !1) {
    const Oe = performance.now();
    if (!e(U) || pn || ce && Oe - pa < Jt) return;
    const gt = yl(e(U).at, P, e(de).count, e(de).exhausted);
    if (gt !== null) {
      pa = Oe, pn = !0;
      try {
        const Rt = await e(xe)?.walkTo(gt);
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
          const gt = Oe >= 0 && Oe < e(de).count ? e(xe)?.tileAt(Oe)?.item : null;
          gt && !(vn && gt.m) && (new Image().src = Oo(gt.s));
        }
      },
      200
    );
    return () => clearTimeout(ce);
  });
  async function br() {
    const P = e(U)?.at ?? null;
    b(U, null), await gr(), P !== null && e(xe)?.focusTile(P);
  }
  function Jn(P) {
    Ne(() => Wt.revealPhoto(P.id));
  }
  let Zt = /* @__PURE__ */ ee(!1);
  const sn = (P) => jn(() => Wt.fixStack(P));
  async function jn(P) {
    if (e(Zt)) return !1;
    b(Zt, !0);
    try {
      return await Ne(async () => (await P(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(Q)?.refresh(), await e(xe)?.refresh(), !0) : !1;
    } finally {
      b(Zt, !1);
    }
  }
  async function sr(P, ce) {
    const { frames: Oe, cover: gt, taken: Rt } = e(U), tn = P === "cover" ? _m(Oe, ce) : P === "remove" ? wm(ce) : ym(Oe, Rt);
    if (!await sn(tn)) return;
    nt(P === "reset" && Oe.length === 1 ? "Put back in its stack" : _s[P]);
    const nn = P === "remove" ? Oe.filter((Gt) => Gt.id !== ce.id) : Oe, Xt = P === "cover" ? ce : nn.find((Gt) => Gt.id === gt) ?? nn[0];
    await _r(Xt) && (e(U).taken = P === "remove" ? [...Rt, ce.s] : P === "reset" ? [] : Rt);
  }
  async function _r(P) {
    if (!e(U)) return !1;
    const ce = P ? await e(xe)?.indexOf(P.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (ce < 0)
      return b(U, null), !1;
    const { item: Oe, tile: gt } = e(xe).tileAt(ce);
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
  async function so(P) {
    const { frames: ce, cover: Oe } = e(U);
    if (!await Nn([P.s], !e(Bn))) return;
    const gt = ce.filter((Rt) => Rt.id !== P.id);
    await _r(gt.find((Rt) => Rt.id === Oe) ?? gt[0]);
  }
  async function oo() {
    const [P] = e(fe)[0].ids, { photos: ce } = e(Ke);
    if (!await sn(bm(e(fe)))) return;
    Ha(), nt(`Stacked ${mt(ce)} photos`);
    const Oe = await e(Q)?.indexOf(P) ?? -1;
    Oe >= 0 && e(Q).flash(Oe);
  }
  function Qt(P, ce, Oe, gt, Rt) {
    b(ke, { item: P, tile: ce, at: Oe, x: gt, y: Rt }, !0);
  }
  function or() {
    const P = e(ke)?.at ?? null;
    b(ke, null), P !== null && e(xe)?.focusTile(P);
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
      ...e(Be) && !e(ne) && e(W) && e(se) !== "off" ? [{ label: "Select whole day", run: () => je(Oe, !0) }] : []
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
      Q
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
    b(U, null), b(ke, null), e(ne) && (b(ne, null), await gr(), lr !== null && e(Q)?.flash(lr), lr = null);
  }
  async function Hr() {
    const P = new URLSearchParams(location.search).get("day"), ce = P ? await ws({ day: P }, Hr) : null;
    if (!ce) {
      ys();
      return;
    }
    b(U, null), b(ke, null), b(ne, { ...ce, photo: history.state?.photo ?? null }, !0);
  }
  cn(Hr), At(() => {
    const P = e(ne)?.photo, ce = e(V);
    !P || !ce || mn(async () => {
      const Oe = await ce.indexOf(P);
      Oe < 0 || e(ne)?.photo !== P || (await ce.walkTo(Oe), ce.flash(Oe));
    });
  });
  const xs = (P) => De(Wt.photos({ limit: 500, ...e(ot), ...P || {} }));
  async function $o() {
    const { photos: P } = e(Ke);
    try {
      await navigator.clipboard.writeText(M0(
        {
          stacking: e(ie),
          sort: e(G),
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
    P.key !== "Escape" || e(o) !== "grid" || e(U) || e(ke) || document.querySelector(".popover") || (e(ne) ? Aa() : e(fe).length ? ra() : b(Be, !1));
  }
  At(() => {
    document.title = e(ne) ? `${Qa(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var ks = V_();
  Tt("popstate", an, Hr), Tt("keydown", an, qr, !0);
  var Ss = $e(ks);
  {
    var Ms = (P) => {
      var ce = A_(), Oe = f(ce);
      {
        var gt = (nn) => {
          var Xt = E_();
          y(nn, Xt);
        }, Rt = (nn) => {
          var Xt = T_(), Gt = $e(Xt), Vt = f(Gt), Ra = p(Gt, 2);
          F(() => j(Vt, e(Me).text)), J("click", Ra, Ce), y(nn, Xt);
        };
        X(Oe, (nn) => {
          e(Me).soon ? nn(gt) : nn(Rt, -1);
        });
      }
      var tn = p(Oe, 2);
      J("click", tn, xn), y(P, ce);
    }, lo = (P) => {
      var ce = Gn(), Oe = $e(ce);
      {
        let gt = /* @__PURE__ */ Y(() => e(W) ? e(se) : null), Rt = /* @__PURE__ */ Y(() => !vn && e(ie).on && e(fe).length > 1 ? oo : null), tn = /* @__PURE__ */ Y(() => ji ? wr : null), nn = /* @__PURE__ */ Y(() => vn ? xn : null);
        th(Oe, () => e(s), (Xt, Gt) => {
          Gt(Xt, {
            get facets() {
              return e(R);
            },
            get filters() {
              return e(D);
            },
            get sort() {
              return e(G);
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
              return e(Be);
            },
            get selectedTally() {
              return e(Ke);
            },
            onfilter: Ze,
            onsort: (Vt) => b(G, Vt, !0),
            get mixes() {
              return e(te);
            },
            get mix() {
              return e(ge);
            },
            onmix: (Vt) => b(ge, Jg(Vt), !0),
            ondates: (Vt) => b(se, Oh(Vt), !0),
            onstack: (Vt) => b(ie, Fc(Vt), !0),
            get size() {
              return e(me);
            },
            onzoom: (Vt) => b(me, Rp(Vt), !0),
            onclear: () => b(D, {}, !0),
            onselecting: (Vt) => {
              b(Be, Vt, !0), Vt || ra();
            },
            oncopy: $o,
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
            onkeep: (Vt) => Kt.keep(Vt),
            onlookkeep: () => Kt.look()
          });
        });
      }
      y(P, ce);
    };
    X(Ss, (P) => {
      e(Me) ? P(Ms) : e(o) === "grid" && P(lo, 1);
    });
  }
  var Es = p(Ss, 2);
  {
    var el = (P) => {
      M_(P, {});
    };
    X(Es, (P) => {
      a && P(el);
    });
  }
  var Yr = p(Es, 2);
  let Ts;
  var w = f(Yr);
  {
    var T = (P) => {
      var ce = D_(), Oe = f(ce), gt = p(Oe, 4);
      yt(gt, 21, () => Ji, _a, (dn, Tn, za) => {
        var on = R_();
        let Wn;
        var ma = f(on), qa = f(ma), An = p(ma, 1, !0);
        F(() => {
          Wn = Ve(on, 1, "nav svelte-1n46o8q", null, Wn, { on: za === e(l) }), ue(on, "aria-current", za === e(l) ? "page" : void 0), j(qa, e(Tn).id), j(An, e(Tn).title);
        }), J("click", on, () => b(l, za, !0)), y(dn, on);
      });
      var Rt = p(gt, 2);
      {
        var tn = (dn) => {
          var Tn = P_(), za = f(Tn);
          F(() => j(za, e(_e).picker)), y(dn, Tn);
        };
        X(Rt, (dn) => {
          e(_e).picker && dn(tn);
        });
      }
      var nn = p(Rt, 2);
      {
        var Xt = (dn) => {
          var Tn = I_(), za = $e(Tn);
          {
            var on = (An) => {
              var Hn = L_(), qn = f(Hn);
              {
                var ba = (Ca) => {
                  var La = z_(), Yn = $e(La), Na = /* @__PURE__ */ Y(() => re.bind(null, !0)), Ps = p(Yn, 2), zs = f(Ps);
                  F(() => j(zs, `in ${e(i) ?? ""}`)), J("click", Yn, function(...Os) {
                    e(Na)?.apply(this, Os);
                  }), y(Ca, La);
                }, Oa = (Ca) => {
                  var La = C_(), Yn = $e(La), Na = f(Yn), Ps = p(Yn, 2);
                  {
                    var zs = (Os) => {
                      var kd = O_();
                      y(Os, kd);
                    };
                    X(Ps, (Os) => {
                      e(c)[0]?.scope === "whole inventory" && Os(zs);
                    });
                  }
                  F(() => j(Na, e(_e).relive)), J("click", Yn, () => We(!0)), y(Ca, La);
                };
                X(qn, (Ca) => {
                  e(_e).drill && e(i) ? Ca(ba) : Ca(Oa, -1);
                });
              }
              y(An, Hn);
            };
            X(za, (An) => {
              (e(_e).drill && e(i) || e(_e).relive) && An(on);
            });
          }
          var Wn = p(za, 2);
          {
            var ma = (An) => {
              var Hn = N_();
              y(An, Hn);
            };
            X(Wn, (An) => {
              e(C) && An(ma);
            });
          }
          var qa = p(Wn, 2);
          {
            let An = /* @__PURE__ */ Y(() => e(g)?.rules ?? []);
            e_(qa, {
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
      var Gt = p(nn, 2);
      {
        var Vt = (dn) => {
          p_(dn, {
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
        X(Gt, (dn) => {
          e(_e).tree && dn(Vt);
        });
      }
      var Ra = p(Gt, 2);
      {
        let dn = /* @__PURE__ */ Y(() => e(g)?.rules ?? []), Tn = /* @__PURE__ */ Y(() => e(g)?.unmatched ?? null);
        w0(Ra, {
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
      d0(Pa, { oncomplete: dt }), J("click", Oe, () => b(o, "grid")), y(P, ce);
    };
    X(w, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var L = p(w, 2), q = f(L);
  {
    var Z = (P) => {
      var ce = Y_(), Oe = $e(ce), gt = f(Oe), Rt = p(Oe, 2), tn = f(Rt), nn = p(Rt, 2);
      Cg(nn, {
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
        var Gt = (on) => {
          e0(on, {});
        };
        X(Xt, (on) => {
          e(_e).name === "dimensions" && on(Gt);
        });
      }
      var Vt = p(Xt, 2);
      {
        var Ra = (on) => {
          var Wn = F_(), ma = f(Wn), qa = f(ma), An = p(ma, 2), Hn = f(An);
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
          ), J("click", Oa, Ge), J("click", La, et), y(on, Wn);
        };
        X(Vt, (on) => {
          e(v).size && on(Ra);
        });
      }
      var Pa = p(Vt, 2);
      {
        let on = /* @__PURE__ */ Y(() => e(k) === e(d) ? e(g) : null);
        g0(Pa, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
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
          onclear: re
        });
      }
      var dn = p(Pa, 2);
      {
        var Tn = (on) => {
          var Wn = j_(), ma = f(Wn), qa = f(ma);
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
          var Wn = q_(), ma = f(Wn);
          {
            var qa = (Hn) => {
              var qn = B_();
              y(Hn, qn);
            }, An = (Hn) => {
              var qn = H_(), ba = $e(qn), Oa = f(ba), Ca = p(ba, 2), La = f(Ca);
              F(() => {
                j(Oa, `${e(_e).prompt ?? ""} on the left`), j(La, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Hn, qn);
            };
            X(ma, (Hn) => {
              e(_e).sheet === !1 ? Hn(qa) : Hn(An, -1);
            });
          }
          y(on, Wn);
        };
        X(dn, (on) => {
          e(Ae) ? on(Tn) : on(za, -1);
        });
      }
      F(() => {
        j(gt, e(_e).title), j(tn, e(_e).blurb);
      }), y(P, ce);
    };
    X(q, (P) => {
      e(o) === "triage" && P(Z);
    });
  }
  var pe = p(q, 2);
  {
    var ye = (P) => {
      var ce = Gn(), Oe = $e(ce);
      Vs(Oe, () => e(o), (gt) => {
        {
          let Rt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(he) : ""), tn = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), nn = /* @__PURE__ */ Y(() => e(o) === "triage"), Xt = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Be)), Gt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(xt) : "plain"), Vt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(me) : void 0), Ra = /* @__PURE__ */ Y(() => !e(ne)), Pa = /* @__PURE__ */ Y(() => e(o) === "grid" && e(W) ? e(G) : null), dn = /* @__PURE__ */ Y(() => e(o) === "grid" ? Qt : null);
          Ln(
            Ic(gt, {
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
                return e(Gt);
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
                return e(se);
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
            (Tn) => b(Q, Tn, !0),
            () => e(Q)
          );
        }
      }), y(P, ce);
    };
    X(pe, (P) => {
      (e(Ae) || e(o) === "grid") && P(ye);
    });
  }
  var Fe = p(pe, 2);
  {
    var it = (P) => {
      var ce = X_(), Oe = f(ce);
      {
        var gt = (Xt) => {
          var Gt = U_(), Vt = p($e(Gt), 2);
          J("click", Vt, Aa), y(Xt, Gt);
        }, Rt = (Xt) => {
          var Gt = W_(), Vt = p($e(Gt), 2);
          J("click", Vt, () => b(D, {}, !0)), y(Xt, Gt);
        }, tn = /* @__PURE__ */ Y(() => Object.values(e(D)).some((Xt) => Xt.length)), nn = (Xt) => {
          var Gt = G_(), Vt = p($e(Gt), 2);
          {
            var Ra = (Pa) => {
              var dn = K_();
              J("click", dn, () => location.assign("/add")), y(Pa, dn);
            };
            X(Vt, (Pa) => {
              vn || Pa(Ra);
            });
          }
          y(Xt, Gt);
        };
        X(Oe, (Xt) => {
          e(ne) ? Xt(gt) : e(tn) ? Xt(Rt, 1) : Xt(nn, -1);
        });
      }
      y(P, ce);
    };
    X(Fe, (P) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && P(it);
    });
  }
  var rt = p(Fe, 2);
  {
    var Et = (P) => {
      {
        let ce = /* @__PURE__ */ Y(() => JSON.stringify(e(tt)));
        Ln(
          Ic(P, {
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
            onState: (Oe) => b(Se, { ...e(Se), ...K(Oe) }, !0)
          }),
          (Oe) => b(V, Oe, !0),
          () => e(V)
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
        let ce = /* @__PURE__ */ Y(() => vn ? null : e(U).name), Oe = /* @__PURE__ */ Y(() => e(ne) ? null : (tn) => xr({ photo: tn }, e(U).at)), gt = /* @__PURE__ */ Y(() => vn ? null : Jn), Rt = /* @__PURE__ */ Y(() => ji ? so : null);
        Vm(P, {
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
        let ce = /* @__PURE__ */ Y(() => Zn(e(ke)));
        ui(P, {
          get x() {
            return e(ke).x;
          },
          get y() {
            return e(ke).y;
          },
          get items() {
            return e(ce);
          },
          onclose: or
        });
      }
    };
    X($n, (P) => {
      e(ke) && P(Ut);
    });
  }
  var En = p($n, 2);
  let As;
  var Rs = f(En);
  {
    var wd = (P) => {
      {
        let ce = /* @__PURE__ */ Y(() => e(A)?.text), Oe = /* @__PURE__ */ Y(() => e(A)?.retries.size ? { label: "Try again", run: oe } : null);
        jc(P, {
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
      e(A) && P(wd);
    });
  }
  var yd = p(Rs, 2);
  {
    var xd = (P) => {
      var ce = Gn(), Oe = $e(ce);
      Vs(Oe, () => e(N), (gt) => {
        {
          let Rt = /* @__PURE__ */ Y(() => e(N)?.text), tn = /* @__PURE__ */ Y(() => e(N)?.undo ? { label: "Undo", run: e(N).undo } : null);
          jc(gt, {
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
    X(yd, (P) => {
      e(N) && P(xd);
    });
  }
  F(() => {
    Ts = Ve(Yr, 1, "shell", null, Ts, { bare: e(o) === "grid" }), As = Ve(En, 1, "status", null, As, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(Be) && !e(ne))
    });
  }), y(t, ks), zt();
}
Nt(["click"]);
const mo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Bc(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function Z_(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function Hc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function Q_(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const $_ = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, qc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var ew = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), tw = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), nw = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), aw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), rw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), sw = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), ow = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), lw = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), iw = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), cw = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), uw = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), dw = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), fw = /* @__PURE__ */ E("<button><!> <!></button>"), hw = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), vw = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), gw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), pw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), mw = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), bw = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), _w = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function ww(t, n) {
  Pt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ ee((() => {
    const he = new URLSearchParams(location.search).get("list");
    return mo.find((ve) => ve.list === he) ?? mo[0];
  })()), o = /* @__PURE__ */ ee([]), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(""), d = null, v = /* @__PURE__ */ ee(null), h = 0, g = /* @__PURE__ */ ee(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, m = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(!1), S = /* @__PURE__ */ ee([]), M = /* @__PURE__ */ ee(""), O = /* @__PURE__ */ ee(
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
    history.replaceState(null, "", he === mo[0] ? "/out" : `/out?list=${he.list}`), b(s, he), b(o, []), b(l, null), d = null, b(S, []), D(), scrollTo(0, 0), H();
  }
  async function z(he, ve) {
    D();
    const Pe = he.shiftKey ? d : null;
    if (e(C)) {
      b(S, Z_(e(S), Bc(e(o), ve, Pe))), d = ve;
      return;
    }
    const Ee = Pe === null ? !e(o)[ve].hidden : e(o)[Pe].hidden, lt = Bc(e(o), ve, Pe);
    d = ve;
    try {
      const ct = await Wt.hide(lt, Ee);
      b(o, Q_(e(o), ct.photos, ct.hidden)), b(i, { ...e(i), marked: ct.marked }), b(u, "");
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
          src: Hc(ve, { large: !0, show: e(m) }),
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
  var G = _w();
  Tt("scroll", an, D), Tt("blur", an, x), Tt("visibilitychange", gu, () => document.hidden && x());
  var W = $e(G);
  Jo(W, { title: "Triaged out" });
  var ge = p(W, 2), te = f(ge), se = f(te);
  yt(se, 17, () => mo, (he) => he.list, (he, ve) => {
    var Pe = tw(), Ee = f(Pe), lt = p(Ee);
    {
      var ct = (Mt) => {
        var $ = ew(), oe = f($);
        F((Ce) => j(oe, Ce), [() => mt(e(i)[e(ve).list])]), y(Mt, $);
      };
      X(lt, (Mt) => {
        e(i) && Mt(ct);
      });
    }
    F(() => {
      ue(Pe, "aria-pressed", e(ve) === e(s)), j(Ee, e(ve).title);
    }), J("click", Pe, () => A(e(ve))), y(he, Pe);
  });
  var ie = p(se, 2), me = f(ie);
  {
    var U = (he) => {
      var ve = nw();
      F(() => ue(ve, "aria-pressed", e(_))), J("click", ve, () => I(!e(_))), y(he, ve);
    };
    X(me, (he) => {
      e(s).list !== "rules" && he(U);
    });
  }
  var Q = p(me, 2), ne = f(Q), V = p(te, 2), Se = f(V), xe = p(Se);
  {
    var de = (he) => {
      var ve = ln();
      F((Pe) => j(ve, `Another ${Pe ?? ""} have no preview to show.`), [() => mt(e(i).no_preview)]), y(he, ve);
    };
    X(xe, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(de);
    });
  }
  var Me = p(V, 2);
  {
    var ke = (he) => {
      var ve = aw();
      y(he, ve);
    }, Be = (he) => {
      var ve = rw();
      y(he, ve);
    };
    X(Me, (he) => {
      e(C) ? he(ke) : e(s).list === "picked" && he(Be, 1);
    });
  }
  var fe = p(Me, 2);
  {
    var Re = (he) => {
      var ve = sw();
      y(he, ve);
    };
    X(fe, (he) => {
      e(m) && he(Re);
    });
  }
  var le = p(fe, 2);
  {
    var _e = (he) => {
      var ve = ow(), Pe = f(ve);
      F(() => j(Pe, `That did not work: ${e(u) ?? ""}`)), y(he, ve);
    };
    X(le, (he) => {
      e(u) && he(_e);
    });
  }
  var Xe = p(le, 2);
  yt(Xe, 23, () => e(o), (he) => he.s, (he, ve, Pe) => {
    var Ee = fw();
    let lt, ct;
    var Mt = f(Ee);
    {
      var $ = (De) => {
        var K = lw(), be = p(f(K), 2);
        {
          var Ie = (We) => {
            var qe = ln("Hidden from Claude");
            y(We, qe);
          };
          X(be, (We) => {
            e(s).list !== "rules" && We(Ie);
          });
        }
        y(De, K);
      }, oe = (De) => {
        var K = cw(), be = $e(K), Ie = p(be, 2);
        {
          var We = (qe) => {
            var He = iw();
            y(qe, He);
          };
          X(Ie, (qe) => {
            e(ve).hidden && e(s).list !== "rules" && qe(We);
          });
        }
        F((qe) => ue(be, "src", qe), [() => Hc(e(ve), { show: e(m) })]), y(De, K);
      }, Ce = (De) => {
        var K = uw(), be = f(K);
        F(() => j(be, e(ve).name ?? "No preview")), y(De, K);
      };
      X(Mt, (De) => {
        e(ve).hidden && !e(m) ? De($) : e(ve).th ? De(oe, 1) : De(Ce, -1);
      });
    }
    var Ne = p(Mt, 2);
    {
      var nt = (De) => {
        var K = dw(), be = f(K);
        F((Ie) => j(be, Ie), [() => qc(e(ve))]), y(De, K);
      }, ut = /* @__PURE__ */ Y(() => qc(e(ve)));
      X(Ne, (De) => {
        e(ut) && De(nt);
      });
    }
    F(
      (De, K, be) => {
        lt = Ve(Ee, 1, "photo svelte-g686va", null, lt, De), ue(Ee, "aria-pressed", K), ue(Ee, "aria-label", `${e(ve).name ?? "Unnamed" ?? ""}${e(ve).hidden ? ", hidden from Claude" : ""}`), ue(Ee, "title", e(ve).name), ct = Bt(Ee, "", ct, be);
      },
      [
        () => ({
          hidden: e(ve).hidden,
          selected: e(S).includes(e(ve).s)
        }),
        () => e(C) ? e(S).includes(e(ve).s) : e(ve).hidden,
        () => ({
          "--shape": $_(e(ve)),
          "background-image": e(ve).hidden && !e(m) && e(ve).th ? `url(${di(e(ve).th)})` : null
        })
      ]
    ), J("click", Ee, (De) => z(De, e(Pe))), Tt("pointerenter", Ee, (De) => R(De, e(ve))), Tt("pointerleave", Ee, D), J("contextmenu", Ee, (De) => {
      De.preventDefault(), D(), b(O, { x: De.clientX, y: De.clientY, s: e(ve).s });
    }), y(he, Ee);
  });
  var st = p(Xe, 2);
  {
    var Ae = (he) => {
      var ve = hw();
      y(he, ve);
    }, Te = (he) => {
      var ve = vw(), Pe = f(ve);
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
      Vs(Pe, () => e(O), (Ee) => {
        {
          let lt = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ct) => () => N([ct]))(e(O).s)
            }
          ]);
          ui(Ee, {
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
      var ve = mw(), Pe = f(ve);
      {
        var Ee = (ct) => {
          var Mt = gw(), $ = f(Mt);
          F(() => j($, e(M))), y(ct, Mt);
        }, lt = (ct) => {
          var Mt = pw(), $ = $e(Mt), oe = f($), Ce = p($, 2), Ne = f(Ce), nt = p(Ce, 2);
          F(
            (ut) => {
              j(oe, `${ut ?? ""} selected`), j(Ne, `Copy ${e(S).length === 1 ? "ID" : "IDs"}`);
            },
            [() => mt(e(S).length)]
          ), J("click", Ce, () => N(e(S))), J("click", nt, () => b(S, [])), y(ct, Mt);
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
      var ve = bw();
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
    ue(Q, "aria-pressed", e(m)), j(ne, e(m) ? "Blur hidden photos" : "Show hidden photos"), j(Se, `${e(s).about ?? ""} `);
  }), J("click", Q, () => e(m) ? x() : b(m, !0)), y(t, G), zt();
}
Nt(["click", "contextmenu"]);
var yw = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), xw = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), kw = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function bd(t, n) {
  Pt(n, !0);
  let a = ae(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = ae(n, "onpress", 3, () => {
  }), s = ae(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ee(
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
  var d = kw();
  Tt("scroll", an, u);
  var v = $e(d);
  yt(v, 23, () => n.faces, (k) => k.id, (k, m, _) => {
    var S = yw();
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
    ), J("click", S, () => r()(e(m))), Tt("pointerenter", S, (C) => c(C, e(m))), Tt("pointerleave", S, u), y(k, S);
  });
  var h = p(v, 2);
  {
    var g = (k) => {
      var m = xw();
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
const Yc = 40;
function Sw(t) {
  return {
    likely: t.filter((n) => n.friend && !n.animal),
    pets: t.filter((n) => n.friend && n.animal),
    others: t.filter((n) => !n.friend)
  };
}
const fr = (t) => t.trim().split(/\s+/).join(" ");
function Mw(t, n, a, r) {
  return r.size ? { action: "name", name: fr(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: fr(t), grp: n.grp };
}
const Ew = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Tw(t) {
  return Ew.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function _d(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Aw = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Rw = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Pw = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Uc(t, n) {
  Pt(n, !0);
  let a = ae(n, "busy", 3, !1), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ee(It(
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
    A.preventDefault(), fr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Mw(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = Pw(), u = f(c);
  yt(u, 20, () => n.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var N = Aw();
    F(() => ue(N, "src", `/f/${z ?? ""}`)), y(A, N);
  });
  var d = p(u, 2), v = f(d), h = p(v, 2), g = p(d, 2), k = f(g), m = f(k), _ = p(k, 2), S = f(_), M = p(_, 2), O = f(M), C = p(g, 2);
  {
    var H = (A) => {
      var z = Rw(), N = f(z), I = f(N), x = p(N, 2);
      bd(x, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => b(o, _d(e(o), R.id), !0)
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
  ), Tt("submit", d, i), Js(v, () => e(r), (A) => b(r, A)), J("click", _, l), J("click", M, () => n.onanswer({ action: "nobody", grp: n.group.grp })), y(t, c), zt();
}
Nt(["click"]);
var zw = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Ow = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Cw = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), Lw = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), Nw = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Iw = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Dw = /* @__PURE__ */ E("<button> </button>"), Fw = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), jw = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Bw = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Hw(t, n) {
  Pt(n, !0);
  let a = ae(n, "busy", 3, !1), r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(It(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ee(""), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(!1);
  At(() => {
    n.version;
    const x = n.person.id;
    let R = !0;
    return Wt.faces({ person: x }).then(
      (D) => {
        if (!R) return;
        b(r, D.faces);
        const G = new Set(e(r).map((W) => W.id));
        b(s, new Set([...e(s)].filter((W) => G.has(W))), !0);
      },
      (D) => R && n.onfail(D)
    ), () => R = !1;
  });
  const c = /* @__PURE__ */ Y(() => Tw(e(r) ?? [])), u = (x) => b(s, _d(e(s), x.id), !0);
  async function d(x) {
    await n.onanswer(x) && (b(s, /* @__PURE__ */ new Set(), !0), b(o, ""));
  }
  async function v(x) {
    x.preventDefault();
    const R = fr(e(l));
    if (!R || R === n.person.name) return b(i, !1);
    const D = n.people.find((G) => G.id !== n.person.id && G.name.toLowerCase() === R.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${n.person.name} and ${D.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: R }) && b(i, !1);
  }
  function h() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const g = (x) => n.onanswer({ action: "yes", person: n.person.id, faces: x });
  var k = Bw(), m = $e(k), _ = f(m);
  {
    var S = (x) => {
      var R = zw(), D = f(R);
      Xl(D);
      var G = p(D, 2), W = p(G, 2);
      F(() => G.disabled = a()), Tt("submit", R, v), Js(D, () => e(l), (ge) => b(l, ge)), J("click", W, () => b(i, !1)), y(x, R);
    }, M = (x) => {
      var R = Ow(), D = $e(R), G = f(D), W = p(D, 2), ge = f(W), te = p(W, 2), se = p(te, 2);
      F(
        (ie) => {
          j(G, n.person.name), j(ge, `See ${ie ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), se.disabled = a();
        },
        [() => mt(n.person.photos)]
      ), J("click", W, () => location.assign(`/?person=${n.person.id}`)), J("click", te, () => (b(l, n.person.name, !0), b(i, !0))), J("click", se, h), y(x, R);
    };
    X(_, (x) => {
      e(i) ? x(S) : x(M, -1);
    });
  }
  var O = p(m, 2);
  {
    var C = (x) => {
      var R = Cw();
      y(x, R);
    }, H = (x) => {
      var R = Lw(), D = f(R);
      F(() => j(D, `No faces are ${n.person.name ?? ""}’s any more.`)), y(x, R);
    }, A = (x) => {
      var R = Iw(), D = $e(R);
      yt(D, 21, () => e(c), (ge) => ge.level, (ge, te) => {
        var se = Nw(), ie = f(se), me = p(ie), U = f(me);
        F(
          (Q) => {
            j(ie, `${e(te).title ?? ""} `), j(U, Q);
          },
          [() => mt(e(te).faces.length)]
        ), J("click", se, () => document.getElementById(e(te).level)?.scrollIntoView({ behavior: "smooth" })), y(ge, se);
      });
      var G = p(D, 2), W = f(G);
      F(() => j(W, `Press the ones that are not ${n.person.name ?? ""}.`)), y(x, R);
    };
    X(O, (x) => {
      e(r) === null ? x(C) : e(c).length ? x(A, -1) : x(H, 1);
    });
  }
  var z = p(O, 2);
  yt(z, 17, () => e(c), (x) => x.level, (x, R) => {
    const D = /* @__PURE__ */ Y(() => e(R).faces.filter((ne) => !e(s).has(ne.id)).map((ne) => ne.id));
    var G = Fw(), W = f(G), ge = f(W), te = f(ge), se = p(ge, 2);
    {
      var ie = (ne) => {
        var V = Dw(), Se = f(V);
        F(() => {
          V.disabled = a() || !e(D).length, j(Se, e(D).length < e(R).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", V, () => g(e(D))), y(ne, V);
      };
      X(se, (ne) => {
        e(R).level !== "said" && ne(ie);
      });
    }
    var me = p(W, 2), U = f(me), Q = p(me, 2);
    bd(Q, {
      get faces() {
        return e(R).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      ue(G, "id", e(R).level), j(te, e(R).title), j(U, e(R).about);
    }), y(x, G);
  });
  var N = p(z, 2);
  {
    var I = (x) => {
      var R = jw(), D = f(R), G = f(D), W = p(D, 2), ge = f(W), te = p(W, 2), se = p(te, 2), ie = p(se, 2);
      F(
        (me, U) => {
          j(G, me), W.disabled = a(), j(ge, `Not ${n.person.name ?? ""}`), se.disabled = U;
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
      }), J("click", W, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), Js(te, () => e(o), (me) => b(o, me)), J("click", ie, () => b(s, /* @__PURE__ */ new Set(), !0)), y(x, R);
    };
    X(N, (x) => {
      e(s).size && x(I);
    });
  }
  y(t, k), zt();
}
Nt(["click"]);
var qw = /* @__PURE__ */ E("<option></option>"), Yw = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), Uw = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Ww = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), Kw = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Gw = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Xw = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Vw = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Jw = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Zw = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Qw = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), $w = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), ey = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), ty = /* @__PURE__ */ E("<button>Show more</button>"), ny = /* @__PURE__ */ E("<button> </button>"), ay = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), ry = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function sy(t, n) {
  Pt(n, !0);
  const a = 4;
  let r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(""), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(It(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ ee(It(Yc)), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(!1);
  const v = /* @__PURE__ */ Y(() => e(r)?.people.find((te) => te.id === e(i)) ?? null), h = /* @__PURE__ */ Y(() => Sw(e(r)?.groups ?? [])), g = /* @__PURE__ */ Y(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = (te) => b(s, te.message, !0);
  let m = 0;
  async function _() {
    clearTimeout(m);
    try {
      b(r, await Wt.people()), hu(l);
    } catch (te) {
      k(te);
    }
    e(r)?.matching && (m = setTimeout(_, 1200));
  }
  async function S(te) {
    if (e(o)) return !1;
    b(o, !0), b(s, "");
    try {
      const { person: se } = await Wt.name(te);
      return await _(), te.action === "rename" && M(se, !0), !0;
    } catch (se) {
      return k(se), !1;
    } finally {
      b(o, !1);
    }
  }
  function M(te, se = !1) {
    const ie = te ? `/people?who=${te}` : "/people";
    se ? history.replaceState(null, "", ie) : history.pushState(null, "", ie), b(i, te, !0), scrollTo(0, 0);
  }
  cn(() => (_(), () => clearTimeout(m))), At(() => {
    document.title = e(v) ? `${e(v).name} · People` : "People";
  });
  var O = ry();
  Tt("popstate", an, () => b(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var C = $e(O);
  Jo(C, { title: "People" });
  var H = p(C, 2);
  yt(H, 21, () => e(r)?.people ?? [], (te) => te.id, (te, se) => {
    var ie = qw(), me = {};
    F(() => {
      me !== (me = e(se).name) && (ie.value = (ie.__value = e(se).name) ?? "");
    }), y(te, ie);
  });
  var A = p(H, 2), z = f(A);
  {
    var N = (te) => {
      var se = Yw(), ie = f(se);
      F(() => j(ie, `That did not work: ${e(s) ?? ""}`)), y(te, se);
    };
    X(z, (te) => {
      e(s) && te(N);
    });
  }
  var I = p(z, 2);
  {
    var x = (te) => {
      var se = Uw();
      y(te, se);
    };
    X(I, (te) => {
      e(r)?.failed && te(x);
    });
  }
  var R = p(I, 2);
  {
    var D = (te) => {
      var se = Gn(), ie = $e(se);
      {
        var me = (U) => {
          var Q = Ww();
          y(U, Q);
        };
        X(ie, (U) => {
          e(s) || U(me);
        });
      }
      y(te, se);
    }, G = (te) => {
      var se = Kw();
      y(te, se);
    }, W = (te) => {
      var se = Gw(), ie = $e(se), me = p(ie, 2);
      Vs(me, () => e(v).id, (U) => {
        Hw(U, {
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
      }), J("click", ie, () => M(null)), y(te, se);
    }, ge = (te) => {
      var se = ay(), ie = $e(se);
      {
        var me = (Ae) => {
          var Te = Qw();
          yt(Te, 21, () => e(r).people, (Je) => Je.id, (Je, Ue) => {
            var tt = Zw(), ot = f(tt);
            {
              var xt = (ct) => {
                var Mt = Xw();
                F(() => ue(Mt, "src", `/f/${e(Ue).face ?? ""}`)), y(ct, Mt);
              }, Le = (ct) => {
                var Mt = Vw();
                y(ct, Mt);
              };
              X(ot, (ct) => {
                e(Ue).face ? ct(xt) : ct(Le, -1);
              });
            }
            var Ke = p(ot, 2), he = f(Ke), ve = p(Ke, 2), Pe = f(ve), Ee = p(ve, 2);
            {
              var lt = (ct) => {
                var Mt = Jw(), $ = f(Mt);
                F((oe) => j($, `${oe ?? ""} to check`), [() => mt(e(Ue).unsure)]), y(ct, Mt);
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
            ), J("click", tt, () => M(e(Ue).id)), y(Je, tt);
          }), y(Ae, Te);
        };
        X(ie, (Ae) => {
          e(r).people.length && Ae(me);
        });
      }
      var U = p(ie, 2);
      {
        var Q = (Ae) => {
          var Te = ey(), Je = p(f(Te), 4);
          yt(Je, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (ot) => ot.grp, (ot, xt) => {
            Uc(ot, {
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
              var xt = $w(), Le = f(xt), Ke = f(Le);
              F((he) => j(Ke, `Show all ${he ?? ""}`), [() => mt(e(h).pets.length)]), J("click", Le, () => b(d, !0)), y(ot, xt);
            };
            X(Ue, (ot) => {
              e(h).pets.length > a && !e(d) && ot(tt);
            });
          }
          y(Ae, Te);
        };
        X(U, (Ae) => {
          e(h).pets.length && Ae(Q);
        });
      }
      var ne = p(U, 2), V = f(ne), Se = f(V), xe = p(V, 2), de = f(xe);
      {
        var Me = (Ae) => {
          var Te = ln("Finding more photos of the people you named…");
          y(Ae, Te);
        }, ke = (Ae) => {
          var Te = ln();
          F((Je) => j(Te, `${Je ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => mt(e(h).likely.length)]), y(Ae, Te);
        }, Be = (Ae) => {
          var Te = ln("Everybody you seem to know has a name.");
          y(Ae, Te);
        };
        X(de, (Ae) => {
          e(r).matching ? Ae(Me) : e(h).likely.length ? Ae(ke, 1) : Ae(Be, -1);
        });
      }
      var fe = p(xe, 2);
      yt(fe, 17, () => e(g).slice(0, e(c)), (Ae) => Ae.grp, (Ae, Te) => {
        Uc(Ae, {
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
      var Re = p(fe, 2), le = f(Re);
      {
        var _e = (Ae) => {
          var Te = ty();
          J("click", Te, () => b(c, e(c) + Yc)), y(Ae, Te);
        };
        X(le, (Ae) => {
          e(g).length > e(c) && Ae(_e);
        });
      }
      var Xe = p(le, 2);
      {
        var st = (Ae) => {
          var Te = ny(), Je = f(Te);
          F((Ue) => j(Je, `Include ${Ue ?? ""} who look like strangers`), [() => mt(e(h).others.length)]), J("click", Te, () => b(u, !0)), y(Ae, Te);
        };
        X(Xe, (Ae) => {
          e(h).others.length && !e(u) && Ae(st);
        });
      }
      F(() => j(Se, e(r).people.length ? "Who else is here" : "Who is here")), y(te, se);
    };
    X(R, (te) => {
      e(r) === null ? te(D) : e(r).ready ? e(v) ? te(W, 2) : te(ge, -1) : te(G, 1);
    });
  }
  y(t, O), zt();
}
Nt(["click"]);
Ev();
li();
const oy = { "/add": Sg, "/people": sy, "/out": ww };
Xf(oy[location.pathname] ?? J_, { target: document.getElementById("app") });
