var yo = Array.isArray, ju = Array.prototype.indexOf, ao = Array.prototype.includes, xo = Array.from, Bu = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, Hu = Object.getOwnPropertyDescriptors, vc = Object.prototype, qu = Array.prototype, xl = Object.getPrototypeOf, Jl = Object.isExtensible;
function Yu(t) {
  return typeof t == "function";
}
const Ct = () => {
};
function Uu(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function hc() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function kl(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function nr(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const fn = 2, zr = 4, ko = 8, gc = 1 << 24, qn = 16, Un = 32, Ea = 64, el = 128, Yn = 512, on = 1024, ln = 2048, ea = 4096, xn = 8192, Nn = 16384, cr = 32768, tl = 1 << 25, Ta = 65536, ro = 1 << 17, Wu = 1 << 18, Fr = 1 << 19, Ku = 1 << 20, ia = 1 << 25, lr = 65536, so = 1 << 21, Tr = 1 << 22, Ba = 1 << 23, ar = Symbol("$state"), Gu = Symbol("legacy props"), Vu = Symbol(""), pc = Symbol("attributes"), nl = Symbol("class"), al = Symbol("style"), rl = Symbol("text"), Xs = Symbol("form reset"), ks = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Xu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function mc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Zu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Ju(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Qu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function $u() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ed(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function td() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function nd(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ad() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function rd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function sd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function od() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ld = 1, id = 2, _c = 4, cd = 8, ud = 16, dd = 1, fd = 4, vd = 8, hd = 16, gd = 1, pd = 2, md = 4, bc = 1, _d = 2, rn = Symbol("uninitialized"), bd = "http://www.w3.org/1999/xhtml";
function wd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function yd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function xd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function wc(t) {
  return t === this.v;
}
function kd(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function yc(t) {
  return !kd(t, this.v);
}
const Sd = [];
function Ql(t, n = !1, a = !1) {
  return Zs(t, /* @__PURE__ */ new Map(), "", Sd, null, a);
}
function Zs(t, n, a, r, s = null, o = !1) {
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
    if (yo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = Zs(u, n, a, r, null, o));
      }
      return i;
    }
    if (xl(t) === vc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Zs(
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
      return Zs(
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
let pn = null;
function Cr(t) {
  pn = t;
}
function xt(t, n = !1, a) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Tt
    ),
    l: null
  };
}
function kt(t) {
  var n = (
    /** @type {ComponentContext} */
    pn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      qc(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, pn = n.p, t ?? /** @type {T} */
  {};
}
function xc() {
  return !0;
}
let er = [];
function kc() {
  var t = er;
  er = [], Uu(t);
}
function Jn(t) {
  if (er.length === 0 && !hs) {
    var n = er;
    queueMicrotask(() => {
      n === er && kc();
    });
  }
  er.push(t);
}
function Md() {
  for (; er.length > 0; )
    kc();
}
function Sc(t) {
  var n = Tt;
  if (n === null)
    return zt.f |= Ba, t;
  if ((n.f & cr) === 0 && (n.f & zr) === 0)
    throw t;
  Fa(t, n);
}
function Fa(t, n) {
  if (!(n !== null && (n.f & Nn) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & el) !== 0) {
        if ((n.f & cr) === 0)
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
const Ed = -7169;
function Jt(t, n) {
  t.f = t.f & Ed | n;
}
function Sl(t) {
  (t.f & Yn) !== 0 || t.deps === null ? Jt(t, on) : Jt(t, ea);
}
function Mc(t) {
  if (t !== null)
    for (const n of t)
      (n.f & fn) === 0 || (n.f & lr) === 0 || (n.f ^= lr, Mc(
        /** @type {Derived} */
        n.deps
      ));
}
function Ec(t, n, a) {
  (t.f & ln) !== 0 ? n.add(t) : (t.f & ea) !== 0 && a.add(t), Mc(t.deps), Jt(t, on);
}
let Hs = !1;
function Td(t) {
  var n = Hs;
  try {
    return Hs = !1, [t(), Hs];
  } finally {
    Hs = n;
  }
}
function Ml(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, Jn(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let $l = !1;
function Ad() {
  $l || ($l = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Xs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Rd(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  Es(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function da(t) {
  var n = zt, a = Tt;
  Wn(null), ua(null);
  try {
    return t();
  } finally {
    Wn(n), ua(a);
  }
}
function Pd(t, n, a, r = a) {
  t.addEventListener(n, () => da(a));
  const s = (
    /** @type {any} */
    t[Xs]
  );
  s ? t[Xs] = () => {
    s(), r(!0);
  } : t[Xs] = () => r(!0), Ad();
}
function Tc(t) {
  let n = 0, a = ir(0), r;
  return () => {
    Rl() && (e(a), So(() => (n === 0 && (r = en(() => t(() => gs(a)))), n += 1, () => {
      Jn(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, gs(a));
      });
    })));
  };
}
var zd = Ta | Fr;
function Cd(t, n, a, r) {
  new Od(t, n, a, r);
}
class Od {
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
  #_ = Tc(() => (this.#d = ir(this.#g), () => {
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
        Tt
      );
      l.b = this, l.f |= el, r(o);
    }, this.parent = /** @type {Effect} */
    Tt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Br(() => {
      this.#v();
    }, zd);
  }
  #m() {
    try {
      this.#o = Bn(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(n);
    Jn(s), a && (this.#i = Bn(() => {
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
        xd();
        return;
      }
      a = !0, r && od(), this.#i !== null && sr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        Fa(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = Bn(() => n(this.#e)), Jn(() => {
      var a = this.#s = document.createDocumentFragment(), r = ka();
      a.append(r), this.#o = this.#h(() => Bn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, sr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Et
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        zl(this.#o, n);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Bn(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Et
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
    Ec(n, this.#f, this.#p);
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
  #h(n) {
    var a = Tt, r = zt, s = pn;
    ua(this.#r), Wn(this.#r), Cr(this.#r.ctx);
    try {
      return Ha.ensure(), n();
    } catch (o) {
      return Sc(o), null;
    } finally {
      ua(a), Wn(r), Cr(s);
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
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && sr(this.#a, () => {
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
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
      this.#u = !1, this.#d && Or(this.#d, this.#g);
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
    Et?.is_fork ? (this.#o && Et.skip_effect(this.#o), this.#a && Et.skip_effect(this.#a), this.#i && Et.skip_effect(this.#i), Et.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (An(this.#o), this.#o = null), this.#a && (An(this.#a), this.#a = null), this.#i && (An(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              Tt
            );
            i.b = this, i.f |= el, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Fa(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Jn(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        Fa(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Fa(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Ld(t, n, a, r) {
  const s = ms;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Tt
  ), c = Nd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (k) {
        Fa(k, i);
      }
      oo();
    }
  }
  var m = Ac();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function h() {
    Promise.all(a.map((g) => /* @__PURE__ */ Id(g))).then(d).catch((g) => Fa(g, i)).finally(m);
  }
  u ? u.then(() => {
    c(), h(), oo();
  }) : h();
}
function Nd() {
  var t = (
    /** @type {Effect} */
    Tt
  ), n = zt, a = pn, r = (
    /** @type {Batch} */
    Et
  );
  return function(o = !0) {
    ua(t), Wn(n), Cr(a), o && (t.f & Nn) === 0 && (r?.activate(), r?.apply());
  };
}
function oo(t = !0) {
  ua(null), Wn(null), Cr(null), t && Et?.deactivate();
}
function Ac() {
  var t = (
    /** @type {Effect} */
    Tt
  ), n = t.b, a = (
    /** @type {Batch} */
    Et
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function ms(t) {
  var n = fn | ln;
  return Tt !== null && (Tt.f |= Fr), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: wc,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      rn
    ),
    wv: 0,
    parent: Tt,
    ac: null
  };
}
const is = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Id(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Tt
  );
  r === null && Zu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ir(
    /** @type {V} */
    rn
  ), l = !zt, i = /* @__PURE__ */ new Set();
  return Jd(() => {
    var c = (
      /** @type {Effect} */
      Tt
    ), u = hc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== ks && u.reject(g);
      }).finally(oo);
    } catch (g) {
      u.reject(g), oo();
    }
    var d = (
      /** @type {Batch} */
      Et
    );
    if (l) {
      if ((c.f & cr) !== 0)
        var m = Ac();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(is);
      else
        for (const g of i.values())
          g.reject(is);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, k = void 0) => {
      m?.(), i.delete(u), k !== is && (d.activate(), k ? (o.f |= Ba, Or(o, k)) : ((o.f & Ba) !== 0 && (o.f ^= Ba), Or(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), Es(() => {
    for (const c of i)
      c.reject(is);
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
function W(t) {
  const n = /* @__PURE__ */ ms(t);
  return Gc(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ss(t) {
  const n = /* @__PURE__ */ ms(t);
  return n.equals = yc, n;
}
function Dd(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      An(
        /** @type {Effect} */
        n[a]
      );
  }
}
function El(t) {
  var n, a = Tt, r = t.parent;
  if (!Aa && r !== null && t.v !== rn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Nn | xn)) !== 0)
    return wd(), t.v;
  ua(r);
  try {
    t.f &= ~lr, Dd(t), n = Jc(t);
  } finally {
    ua(a);
  }
  return n;
}
function Rc(t) {
  var n = El(t);
  if (!t.equals(n) && (t.wv = Xc(), (!Et?.is_fork || t.deps === null) && (Et !== null ? (Et.capture(t, n, !0), sl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    Jt(t, on);
    return;
  }
  Aa || (Qn !== null ? (Rl() || Et?.is_fork) && Qn.set(t, n) : Sl(t));
}
function Fd(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && da(() => {
        n.ac.abort(ks), n.ac = null;
      }), n.fn !== null && (n.teardown = Ct), _s(n, 0), Pl(n));
}
function Pc(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Lr(n);
}
let Lo = null, mr = null, Et = null, sl = null, Qn = null, ol = null, hs = !1, No = !1, kr = null, Js = null;
var ei = 0;
let jd = 1;
class Ha {
  id = jd++;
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
    mr === null ? Lo = mr = this : (mr.#t = this, this.#n = mr), mr = this;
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
        Jt(s, ln), a(s);
      for (s of r.m)
        Jt(s, ea), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, ei++ > 1e3 && (this.#h(), Hd());
    for (const c of this.#c)
      this.#u.delete(c), Jt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Jt(c, ea), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = kr = [], r = [], s = Js = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Oc(c), this.#_() || this.discard(), u;
      }
    if (Et = null, s.length > 0) {
      var o = Ha.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (kr = null, Js = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Cc(c, u);
      s.length > 0 && /** @type {unknown} */
      Et.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), sl = this, ti(r), ti(a), sl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Et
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
  #y(n, a, r) {
    n.f ^= on;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (Un | Ea)) !== 0, i = l && (o & on) !== 0, c = i || (o & xn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= on : (o & zr) !== 0 ? a.push(s) : Ts(s) && ((o & qn) !== 0 && this.#u.add(s), Lr(s));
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
      if (s !== null && !((r.f & fn) !== 0 && (r.f & (ln | ea)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & fn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Tr | qn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Jt(l, ln), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#h(), Et = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(n) {
    for (var a = 0; a < n.length; a += 1)
      Ec(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== rn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Ba) === 0 && (this.current.set(n, [a, r]), Qn?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    Et = this;
  }
  deactivate() {
    Et = null, Qn = null;
  }
  flush() {
    try {
      No = !0, Et = this, this.#m();
    } finally {
      ei = 0, ol = null, kr = null, Js = null, No = !1, Et = null, Qn = null, rr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(is);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let m = Lo; m !== null; m = m.#t) {
      var n = m.id < this.id, a = [];
      for (const [h, [g, k]] of this.current) {
        if (m.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(h)[0]
          );
          if (n && g !== r)
            m.current.set(h, [g, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (n)
        for (const [h, g] of this.async_deriveds) {
          const k = m.async_deriveds.get(h);
          k && g.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...m.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        m.current.get(h)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          n && m.discard();
        else if (a.length > 0) {
          if (n)
            for (const h of this.#p)
              m.unskip_effect(h, (g) => {
                (g.f & (qn | Tr)) !== 0 ? m.schedule(g) : m.#v([g]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            zc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([h, g]) => {
            const k = this.current.get(h);
            return k ? k[0] !== g[0] || k[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Nn | xn | ro)) === 0 && Tl(h, u, i) && ((h.f & (Tr | qn)) !== 0 ? (Jt(h, ln), m.schedule(h)) : m.#c.add(h));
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
    this.#d || (this.#d = !0, Jn(() => {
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
    return (this.#i ??= hc()).promise;
  }
  static ensure() {
    if (Et === null) {
      const n = Et = new Ha();
      !No && !hs && Jn(() => {
        n.#e || n.flush();
      });
    }
    return Et;
  }
  apply() {
    {
      Qn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (ol = n, n.b?.is_pending && (n.f & (zr | ko | gc)) !== 0 && (n.f & cr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (kr !== null && a === Tt && (zt === null || (zt.f & fn) === 0))
        return;
      if ((r & (Ea | Un)) !== 0) {
        if ((r & on) === 0)
          return;
        a.f ^= on;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? Lo = a : n.#t = a, a === null ? mr = n : a.#n = n, this.linked = !1;
    }
  }
}
function Bd(t) {
  var n = hs;
  hs = !0;
  try {
    for (var a; ; ) {
      if (Md(), Et === null)
        return (
          /** @type {T} */
          a
        );
      Et.flush();
    }
  } finally {
    hs = n;
  }
}
function Hd() {
  try {
    td();
  } catch (t) {
    Fa(t, ol);
  }
}
let ma = null;
function ti(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (Nn | xn)) === 0 && Ts(r) && (ma = /* @__PURE__ */ new Set(), Lr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Uc(r), ma?.size > 0)) {
        rr.clear();
        for (const s of ma) {
          if ((s.f & (Nn | xn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ma.has(l) && (ma.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Nn | xn)) === 0 && Lr(c);
          }
        }
        ma.clear();
      }
    }
    ma = null;
  }
}
function zc(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & fn) !== 0 ? zc(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (Tr | qn)) !== 0 && (o & ln) === 0 && Tl(s, n, r) && (Jt(s, ln), Al(
        /** @type {Effect} */
        s
      ));
    }
}
function Tl(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (ao.call(n, s))
        return !0;
      if ((s.f & fn) !== 0 && Tl(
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
function Al(t) {
  Et.schedule(t);
}
function Cc(t, n) {
  if (!((t.f & Un) !== 0 && (t.f & on) !== 0)) {
    (t.f & ln) !== 0 ? n.d.push(t) : (t.f & ea) !== 0 && n.m.push(t), Jt(t, on);
    for (var a = t.first; a !== null; )
      Cc(a, n), a = a.next;
  }
}
function Oc(t) {
  Jt(t, on);
  for (var n = t.first; n !== null; )
    Oc(n), n = n.next;
}
let lo = /* @__PURE__ */ new Set();
const rr = /* @__PURE__ */ new Map();
let Lc = !1;
function ir(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: wc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function ee(t, n) {
  const a = ir(t);
  return Gc(a), a;
}
// @__NO_SIDE_EFFECTS__
function qd(t, n = !1, a = !0) {
  const r = ir(t);
  return n || (r.equals = yc), r;
}
function y(t, n, a = !1) {
  zt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (zt.f & ro) !== 0) && xc() && (zt.f & (fn | qn | Tr | ro)) !== 0 && (ca === null || !ca.has(t)) && sd();
  let r = a ? At(n) : n;
  return Or(t, r, Js);
}
function Or(t, n, a = null) {
  if (!t.equals(n)) {
    rr.set(t, Aa ? n : t.v);
    var r = Ha.ensure();
    if (r.capture(t, n), (t.f & fn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & ln) !== 0 && El(s), Qn === null && Sl(s);
    }
    t.wv = Xc(), Ic(t, ln, a), Tt !== null && (Tt.f & on) !== 0 && (Tt.f & (Un | Ea)) === 0 && (Fn === null ? ef([t]) : Fn.push(t)), !r.is_fork && lo.size > 0 && !Lc && Yd();
  }
  return n;
}
function Yd() {
  Lc = !1;
  for (const t of lo) {
    (t.f & on) !== 0 && Jt(t, ea);
    let n;
    try {
      n = Ts(t);
    } catch {
      n = !0;
    }
    n && Lr(t);
  }
  lo.clear();
}
function Nc(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return y(t, a), r;
}
function gs(t) {
  y(t, t.v + 1);
}
function Ic(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & ln) === 0;
      if (c && Jt(l, n), (i & ro) !== 0)
        lo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & fn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & lr) === 0 && (i & Yn && (Tt === null || (Tt.f & so) === 0) && (l.f |= lr), Ic(u, ea, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & qn) !== 0 && ma !== null && ma.add(d), a !== null ? a.push(d) : Al(d);
      }
    }
}
function At(t) {
  if (typeof t != "object" || t === null || ar in t)
    return t;
  const n = xl(t);
  if (n !== vc && n !== qu)
    return t;
  var a = /* @__PURE__ */ new Map(), r = yo(t), s = /* @__PURE__ */ ee(0), o = or, l = (i) => {
    if (or === o)
      return i();
    var c = zt, u = or;
    Wn(null), ri(o);
    var d = i();
    return Wn(c), ri(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && ad();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var m = /* @__PURE__ */ ee(u.value);
          return a.set(c, m), m;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ee(rn));
            a.set(c, d), gs(s);
          }
        } else
          y(u, rn), gs(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ar)
          return t;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || Er(i, c)?.writable) && (d = l(() => {
          var g = At(m ? i[c] : rn), k = /* @__PURE__ */ ee(g);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === rn ? void 0 : h;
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
          if (m !== void 0 && h !== rn)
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
        if (c === ar)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== rn || Reflect.has(i, c);
        if (u !== void 0 || Tt !== null && (!d || Er(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? At(i[c]) : rn, g = /* @__PURE__ */ ee(h);
            return g;
          }), a.set(c, u));
          var m = e(u);
          if (m === rn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), h = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          m.v; g += 1) {
            var k = a.get(g + "");
            k !== void 0 ? y(k, rn) : g in i && (k = l(() => /* @__PURE__ */ ee(rn)), a.set(g + "", k));
          }
        if (m === void 0)
          (!h || Er(i, c)?.writable) && (m = l(() => /* @__PURE__ */ ee(void 0)), y(m, At(u)), a.set(c, m));
        else {
          h = m.v !== rn;
          var _ = l(() => At(u));
          y(m, _);
        }
        var w = Reflect.getOwnPropertyDescriptor(i, c);
        if (w?.set && w.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var S = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= S.v && y(S, E + 1);
          }
          gs(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var h = a.get(m);
          return h === void 0 || h.v !== rn;
        });
        for (var [u, d] of a)
          d.v !== rn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        rd();
      }
    }
  );
}
function ni(t) {
  try {
    if (t !== null && typeof t == "object" && ar in t)
      return t[ar];
  } catch {
  }
  return t;
}
function Ud(t, n) {
  return Object.is(ni(t), ni(n));
}
var Gt, Dc, Fc, jc, Bc;
function Wd() {
  if (Gt === void 0) {
    Gt = window, Dc = document, Fc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    jc = Er(n, "firstChild").get, Bc = Er(n, "nextSibling").get, Jl(t) && (t[nl] = void 0, t[pc] = null, t[al] = void 0, t.__e = void 0), Jl(a) && (a[rl] = void 0);
  }
}
function ka(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function _a(t) {
  return (
    /** @type {TemplateNode | null} */
    jc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Ms(t) {
  return (
    /** @type {TemplateNode | null} */
    Bc.call(t)
  );
}
function v(t, n) {
  return /* @__PURE__ */ _a(t);
}
function Ve(t, n = !1) {
  {
    var a = /* @__PURE__ */ _a(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Ms(a) : a;
  }
}
function p(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Ms(r);
  return r;
}
function Kd(t) {
  t.textContent = "";
}
function Hc() {
  return !1;
}
function Gd(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Vd(t) {
  Tt === null && (zt === null && ed(), $u()), Aa && Qu();
}
function Xd(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function Ra(t, n) {
  var a = Tt;
  a !== null && (a.f & xn) !== 0 && (t |= xn);
  var r = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: t | ln | Yn,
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
  Et?.register_created_effect(r);
  var s = r;
  if ((t & zr) !== 0)
    kr !== null ? kr.push(r) : Ha.ensure().schedule(r);
  else if (n !== null) {
    try {
      Lr(r);
    } catch (l) {
      throw An(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fr) === 0 && (s = s.first, (t & qn) !== 0 && (t & Ta) !== 0 && s !== null && (s.f |= Ta));
  }
  if (s !== null && (s.parent = a, a !== null && Xd(s, a), zt !== null && (zt.f & fn) !== 0 && (t & Ea) === 0)) {
    var o = (
      /** @type {Derived} */
      zt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Rl() {
  return zt !== null && !$n;
}
function Es(t) {
  const n = Ra(ko, null);
  return Jt(n, on), n.teardown = t, n;
}
function Rt(t) {
  Vd();
  var n = (
    /** @type {Effect} */
    Tt.f
  ), a = !zt && (n & Un) !== 0 && pn !== null && !pn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      pn
    );
    (r.e ??= []).push(t);
  } else
    return qc(t);
}
function qc(t) {
  return Ra(zr | Ku, t);
}
function Zd(t) {
  Ha.ensure();
  const n = Ra(Ea | Fr, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? sr(n, () => {
      An(n), r(void 0);
    }) : (An(n), r(void 0));
  });
}
function jr(t) {
  return Ra(zr, t);
}
function Jd(t) {
  return Ra(Tr | Fr, t);
}
function So(t, n = 0) {
  return Ra(ko | n, t);
}
function H(t, n = [], a = [], r = []) {
  Ld(r, n, a, (s) => {
    Ra(ko, () => {
      t(...s.map(e));
    });
  });
}
function Br(t, n = 0) {
  var a = Ra(qn | n, t);
  return a;
}
function Bn(t) {
  return Ra(Un | Fr, t);
}
function Yc(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = Aa, r = zt;
    ai(!0), Wn(null);
    try {
      n.call(null);
    } finally {
      ai(a), Wn(r);
    }
  }
}
function Pl(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && da(() => {
      s.abort(ks);
    });
    var r = a.next;
    (a.f & Ea) !== 0 ? a.parent = null : An(a, n), a = r;
  }
}
function Qd(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & Un) === 0 && An(n), n = a;
  }
}
function An(t, n = !0) {
  var a = !1;
  (n || (t.f & Wu) !== 0) && t.nodes !== null && t.nodes.end !== null && ($d(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= tl, Pl(t, n && !a), _s(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Yc(t), t.f ^= tl, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && Uc(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function $d(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ Ms(t);
    t.remove(), t = a;
  }
}
function Uc(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function sr(t, n, a = !0) {
  var r = [];
  Wc(t, r, !0);
  var s = () => {
    a && An(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Wc(t, n, a) {
  if ((t.f & xn) === 0) {
    t.f ^= xn;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ea) === 0) {
        var l = (s.f & Ta) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (t.f & qn) !== 0;
        Wc(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function io(t) {
  Kc(t, !0);
}
function Kc(t, n) {
  if ((t.f & xn) !== 0) {
    t.f ^= xn, (t.f & on) === 0 && (Jt(t, ln), Ha.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & Ta) !== 0 || (a.f & Un) !== 0;
      Kc(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function zl(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Ms(a);
      n.append(a), a = s;
    }
}
let Qs = !1, Aa = !1;
function ai(t) {
  Aa = t;
}
let zt = null, $n = !1;
function Wn(t) {
  zt = t;
}
let Tt = null;
function ua(t) {
  Tt = t;
}
let ca = null;
function Gc(t) {
  zt !== null && (ca ??= /* @__PURE__ */ new Set()).add(t);
}
let En = null, Ln = 0, Fn = null;
function ef(t) {
  Fn = t;
}
let Vc = 1, tr = 0, or = tr;
function ri(t) {
  or = t;
}
function Xc() {
  return ++Vc;
}
function Ts(t) {
  var n = t.f;
  if ((n & ln) !== 0)
    return !0;
  if (n & fn && (t.f &= ~lr), (n & ea) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ts(
        /** @type {Derived} */
        o
      ) && Rc(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Jt(t, on);
  }
  return !1;
}
function Zc(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(ca !== null && ca.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & fn) !== 0 ? Zc(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? Jt(o, ln) : (o.f & on) !== 0 && Jt(o, ea), Al(
        /** @type {Effect} */
        o
      ));
    }
}
function Jc(t) {
  var n = En, a = Ln, r = Fn, s = zt, o = ca, l = pn, i = $n, c = or, u = t.f;
  En = /** @type {null | Value[]} */
  null, Ln = 0, Fn = null, zt = (u & (Un | Ea)) === 0 ? t : null, ca = null, Cr(t.ctx), $n = !1, or = ++tr, t.ac !== null && (da(() => {
    t.ac.abort(ks);
  }), t.ac = null);
  try {
    t.f |= so;
    var d = (
      /** @type {Function} */
      t.fn
    ), m = d();
    t.f |= cr;
    var h = t.deps, g = Et?.is_fork;
    if (En !== null) {
      var k;
      if (g || _s(t, Ln), h !== null && Ln > 0)
        for (h.length = Ln + En.length, k = 0; k < En.length; k++)
          h[Ln + k] = En[k];
      else
        t.deps = h = En;
      if (Rl() && (t.f & Yn) !== 0)
        for (k = Ln; k < h.length; k++)
          (h[k].reactions ??= []).push(t);
    } else !g && h !== null && Ln < h.length && (_s(t, Ln), h.length = Ln);
    if (xc() && Fn !== null && !$n && h !== null && (t.f & (fn | ea | ln)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Fn.length; k++)
        Zc(
          Fn[k],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (tr++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = tr;
      if (n !== null)
        for (const _ of n)
          _.rv = tr;
      Fn !== null && (r === null ? r = Fn : r.push(.../** @type {Source[]} */
      Fn));
    }
    return (t.f & Ba) !== 0 && (t.f ^= Ba), m;
  } catch (_) {
    return Sc(_);
  } finally {
    t.f ^= so, En = n, Ln = a, Fn = r, zt = s, ca = o, Cr(l), $n = i, or = c;
  }
}
function tf(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = ju.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & fn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !ao.call(En, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~lr), o.v !== rn && Sl(o), o.ac !== null && da(() => {
      o.ac.abort(ks), o.ac = null, Jt(o, ln);
    }), Fd(o), _s(o, 0);
  }
}
function _s(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      tf(t, a[r]);
}
function Lr(t) {
  var n = t.f;
  if ((n & Nn) === 0) {
    Jt(t, on);
    var a = Tt, r = Qs;
    Tt = t, Qs = (n & (Un | Ea)) === 0;
    try {
      (n & (qn | gc)) !== 0 ? Qd(t) : Pl(t), Yc(t);
      var s = Jc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Vc;
      var o;
    } finally {
      Qs = r, Tt = a;
    }
  }
}
async function qa() {
  await Promise.resolve(), Bd();
}
function e(t) {
  var n = t.f, a = (n & fn) !== 0;
  if (zt !== null && !$n) {
    var r = Tt !== null && (Tt.f & Nn) !== 0;
    if (!r && (ca === null || !ca.has(t))) {
      var s = zt.deps;
      if ((zt.f & so) !== 0)
        t.rv < tr && (t.rv = tr, En === null && s !== null && s[Ln] === t ? Ln++ : En === null ? En = [t] : En.push(t));
      else {
        zt.deps ??= [], ao.call(zt.deps, t) || zt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [zt] : ao.call(o, zt) || o.push(zt);
      }
    }
  }
  if (Aa && rr.has(t))
    return rr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Aa) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || $c(l)) && (i = El(l)), rr.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && zt !== null && (Qs || (zt.f & Yn) !== 0), u = (l.f & cr) === 0;
    Ts(l) && (c && (l.f |= Yn), Rc(l)), c && !u && (Pc(l), Qc(l));
  }
  if (Qn?.has(t))
    return Qn.get(t);
  if ((t.f & Ba) !== 0)
    throw t.v;
  return t.v;
}
function Qc(t) {
  if (t.f |= Yn, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & fn) !== 0 && (n.f & Yn) === 0 && (Pc(
        /** @type {Derived} */
        n
      ), Qc(
        /** @type {Derived} */
        n
      ));
}
function $c(t) {
  if (t.v === rn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (rr.has(n) || (n.f & fn) !== 0 && $c(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function en(t) {
  var n = $n;
  try {
    return $n = !0, t();
  } finally {
    $n = n;
  }
}
const nf = ["touchstart", "touchmove"];
function af(t) {
  return nf.includes(t);
}
const cs = Symbol("events"), eu = /* @__PURE__ */ new Set(), ll = /* @__PURE__ */ new Set();
function tu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || il.call(n, o), !o.cancelBubble)
      return da(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Jn(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function rf(t, n, a, r = {}) {
  var s = tu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function wt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = tu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Es(() => {
    n.removeEventListener(t, l, o);
  });
}
function Z(t, n, a) {
  (n[cs] ??= {})[t] = a;
}
function Pt(t) {
  for (var n = 0; n < t.length; n++)
    eu.add(t[n]);
  for (var a of ll)
    a(t);
}
let si = null;
function il(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  si = t;
  var l = 0, i = si === t && t[cs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[cs] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    Bu(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = zt, m = Tt;
    Wn(null), ua(null);
    try {
      for (var h, g = []; o !== null && o !== n; ) {
        try {
          var k = o[cs]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && k.call(o, t);
        } catch (_) {
          h ? g.push(_) : h = _;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let _ of g)
          queueMicrotask(() => {
            throw _;
          });
        throw h;
      }
    } finally {
      t[cs] = n, delete t.currentTarget, Wn(d), ua(m);
    }
  }
}
const sf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function of(t) {
  return (
    /** @type {string} */
    sf?.createHTML(t) ?? t
  );
}
function nu(t) {
  var n = Gd("template");
  return n.innerHTML = of(t.replaceAll("<!>", "<!---->")), n.content;
}
function Nr(t, n) {
  var a = (
    /** @type {Effect} */
    Tt
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(t, n) {
  var a = (n & bc) !== 0, r = (n & _d) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = nu(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ _a(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Fc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _a(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Nr(i, c);
    } else
      Nr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function lf(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & bc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        nu(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ _a(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ _a(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ _a(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ _a(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _a(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Nr(d, m);
    } else
      Nr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Rn(t, n) {
  return /* @__PURE__ */ lf(t, n, "svg");
}
function Ut(t = "") {
  {
    var n = ka(t + "");
    return Nr(n, n), n;
  }
}
function Tn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = ka();
  return t.append(n, a), Nr(n, a), t;
}
function x(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let cl = !0;
function q(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[rl] ??= t.nodeValue) && (t[rl] = a, t.nodeValue = `${a}`);
}
function cf(t, n) {
  return uf(t, n);
}
const qs = /* @__PURE__ */ new Map();
function uf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Wd();
  var c = void 0, u = Zd(() => {
    var d = a ?? n.appendChild(ka());
    Cd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        xt({});
        var k = (
          /** @type {ComponentContext} */
          pn
        );
        o && (k.c = o), s && (r.$$events = s), cl = l, c = t(g, r) || {}, cl = !0, kt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), h = (g) => {
      for (var k = 0; k < g.length; k++) {
        var _ = g[k];
        if (!m.has(_)) {
          m.add(_);
          var w = af(_);
          for (const C of [n, document]) {
            var S = qs.get(C);
            S === void 0 && (S = /* @__PURE__ */ new Map(), qs.set(C, S));
            var E = S.get(_);
            E === void 0 ? (C.addEventListener(_, il, { passive: w }), S.set(_, 1)) : S.set(_, E + 1);
          }
        }
      }
    };
    return h(xo(eu)), ll.add(h), () => {
      for (var g of m)
        for (const w of [n, document]) {
          var k = (
            /** @type {Map<string, number>} */
            qs.get(w)
          ), _ = (
            /** @type {number} */
            k.get(g)
          );
          --_ == 0 ? (w.removeEventListener(g, il), k.delete(g), k.size === 0 && qs.delete(w)) : k.set(g, _);
        }
      ll.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return df.set(c, u), c;
}
let df = /* @__PURE__ */ new WeakMap();
class Mo {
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
        io(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (io(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (An(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            zl(l, u), u.append(ka()), this.#t.set(o, { effect: l, fragment: u });
          } else
            An(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), sr(l, i, !1)) : i();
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
      a.includes(r) || (An(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      Et
    ), s = Hc();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = ka();
        o.append(l), this.#t.set(n, {
          effect: Bn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          Bn(() => a(this.anchor))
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
function V(t, n, a = !1) {
  var r = new Mo(t), s = a ? Ta : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Br(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const ff = Symbol("NaN");
function bs(t, n, a) {
  var r = new Mo(t);
  Br(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    ff), r.ensure(s, a);
  });
}
function Zn(t, n) {
  return n;
}
function vf(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let m = n[i];
    sr(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            ul(t, xo(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      Kd(d), d.append(u), t.items.clear();
    }
    ul(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ul(t, n, a = !0) {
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
      o.f |= ia;
      const l = document.createDocumentFragment();
      zl(o, l);
    } else
      An(n[s], a);
  }
}
var oi;
function pt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & _c) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(ka());
  }
  var d = null, m = /* @__PURE__ */ Ss(() => {
    var C = a();
    return (
      /** @type {V[]} */
      yo(C) ? C : C == null ? [] : xo(C)
    );
  }), h, g = /* @__PURE__ */ new Map(), k = !0;
  function _(C) {
    (E.effect.f & Nn) === 0 && (E.pending.delete(C), E.fallback = d, hf(E, h, l, n, r), d !== null && (h.length === 0 ? (d.f & ia) === 0 ? io(d) : (d.f ^= ia, us(d, null, l)) : sr(d, () => {
      d = null;
    })));
  }
  function w(C) {
    E.pending.delete(C);
  }
  var S = Br(() => {
    h = /** @type {V[]} */
    e(m);
    for (var C = h.length, L = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Et
    ), P = Hc(), z = 0; z < C; z += 1) {
      var F = h[z], N = r(F, z), T = k ? null : i.get(N);
      T ? (T.v && Or(T.v, F), T.i && Or(T.i, z), P && I.unskip_effect(T.e)) : (T = gf(
        i,
        k ? l : oi ??= ka(),
        F,
        N,
        z,
        s,
        n,
        a
      ), k || (T.e.f |= ia), i.set(N, T)), L.add(N);
    }
    if (C === 0 && o && !d && (k ? d = Bn(() => o(l)) : (d = Bn(() => o(oi ??= ka())), d.f |= ia)), C > L.size && Ju(), !k)
      if (g.set(I, L), P) {
        for (const [D, j] of i)
          L.has(D) || I.skip_effect(j.e);
        I.oncommit(_), I.ondiscard(w);
      } else
        _(I);
    e(m);
  }), E = { effect: S, items: i, pending: g, outrogroups: null, fallback: d };
  k = !1;
}
function rs(t) {
  for (; t !== null && (t.f & Un) === 0; )
    t = t.next;
  return t;
}
function hf(t, n, a, r, s) {
  var o = (r & cd) !== 0, l = n.length, i = t.items, c = rs(t.effect.first), u, d = null, m, h = [], g = [], k, _, w, S;
  if (o)
    for (S = 0; S < l; S += 1)
      k = n[S], _ = s(k, S), w = /** @type {EachItem} */
      i.get(_).e, (w.f & ia) === 0 && (w.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(w));
  for (S = 0; S < l; S += 1) {
    if (k = n[S], _ = s(k, S), w = /** @type {EachItem} */
    i.get(_).e, t.outrogroups !== null)
      for (const T of t.outrogroups)
        T.pending.delete(w), T.done.delete(w);
    if ((w.f & xn) !== 0 && (io(w), o && (w.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & ia) !== 0)
      if (w.f ^= ia, w === c)
        us(w, null, a);
      else {
        var E = d ? d.next : c;
        w === t.effect.last && (t.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Na(t, d, w), Na(t, w, E), us(w, E, a), d = w, h = [], g = [], c = rs(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (h.length < g.length) {
          var C = g[0], L;
          d = C.prev;
          var I = h[0], P = h[h.length - 1];
          for (L = 0; L < h.length; L += 1)
            us(h[L], C, a);
          for (L = 0; L < g.length; L += 1)
            u.delete(g[L]);
          Na(t, I.prev, P.next), Na(t, d, I), Na(t, P, C), c = C, d = P, S -= 1, h = [], g = [];
        } else
          u.delete(w), us(w, c, a), Na(t, w.prev, w.next), Na(t, w, d === null ? t.effect.first : d.next), Na(t, d, w), d = w;
        continue;
      }
      for (h = [], g = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = rs(c.next);
      if (c === null)
        continue;
    }
    (w.f & ia) === 0 && h.push(w), d = w, c = rs(w.next);
  }
  if (t.outrogroups !== null) {
    for (const T of t.outrogroups)
      T.pending.size === 0 && (ul(t, xo(T.done)), t.outrogroups?.delete(T));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (w of u)
        (w.f & xn) === 0 && z.push(w);
    for (; c !== null; )
      (c.f & xn) === 0 && c !== t.fallback && z.push(c), c = rs(c.next);
    var F = z.length;
    if (F > 0) {
      var N = (r & _c) !== 0 && l === 0 ? a : null;
      if (o) {
        for (S = 0; S < F; S += 1)
          z[S].nodes?.a?.measure();
        for (S = 0; S < F; S += 1)
          z[S].nodes?.a?.fix();
      }
      vf(t, z, N);
    }
  }
  o && Jn(() => {
    if (m !== void 0)
      for (w of m)
        w.nodes?.a?.apply();
  });
}
function gf(t, n, a, r, s, o, l, i) {
  var c = (l & ld) !== 0 ? (l & ud) === 0 ? /* @__PURE__ */ qd(a, !1, !1) : ir(a) : null, u = (l & id) !== 0 ? ir(s) : null;
  return {
    v: c,
    i: u,
    e: Bn(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function us(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & ia) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ms(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Na(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function As(t, n, ...a) {
  var r = new Mo(t);
  Br(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ta);
}
function pf(t, n, a) {
  var r = new Mo(t);
  Br(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ta);
}
const mf = () => performance.now(), ba = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => mf(),
  tasks: /* @__PURE__ */ new Set()
};
function au() {
  const t = ba.now();
  ba.tasks.forEach((n) => {
    n.c(t) || (ba.tasks.delete(n), n.f());
  }), ba.tasks.size !== 0 && ba.tick(au);
}
function _f(t) {
  let n;
  return ba.tasks.size === 0 && ba.tick(au), {
    promise: new Promise((a) => {
      ba.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      ba.tasks.delete(n);
    }
  };
}
function Ys(t, n) {
  da(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function bf(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function li(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = bf(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const wf = (t) => t;
function yf(t, n, a) {
  var r = (
    /** @type {Effect} */
    Tt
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
        i = co(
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
        var { position: u, width: d, height: m } = getComputedStyle(t);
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
          }, h.position = "absolute", h.width = d, h.height = m;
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
function ta(t, n, a, r) {
  var s = (t & gd) !== 0, o = (t & pd) !== 0, l = s && o, i = (t & md) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, m = n.style.overflow, h, g;
  function k() {
    return da(() => u ??= a()(n, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = co(
        n,
        k(),
        g,
        1,
        () => {
          Ys(n, "introstart");
        },
        () => {
          Ys(n, "introend"), h?.abort(), h = u = void 0, n.style.overflow = m;
        }
      );
    },
    out(C) {
      if (!o) {
        C?.(), u = void 0;
        return;
      }
      n.inert = !0, g = co(
        n,
        k(),
        h,
        0,
        () => {
          Ys(n, "outrostart");
        },
        () => {
          Ys(n, "outroend"), C?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, w = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Tt
  );
  if ((w.nodes.t ??= []).push(_), s && cl) {
    var S = i;
    if (!S) {
      for (var E = (
        /** @type {Effect | null} */
        w.parent
      ); E && (E.f & Ta) !== 0; )
        for (; (E = E.parent) && (E.f & qn) === 0; )
          ;
      S = !E || (E.f & cr) !== 0;
    }
    S && jr(() => {
      en(() => _.in());
    });
  }
}
function co(t, n, a, r, s, o) {
  var l = r === 1;
  if (Yu(n)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var S = n({ direction: l ? "in" : "out" });
        i = co(t, S, a, r, s, o);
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
      abort: Ct,
      deactivate: Ct,
      reset: Ct,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: m, easing: h = wf } = n;
  var g = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var k = li(d(0, 1));
    g.push(k, k);
  }
  var _ = () => 1 - r, w = t.animate(g, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var S = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - S, C = (
      /** @type {number} */
      n.duration * Math.abs(E)
    ), L = [];
    if (C > 0) {
      var I = !1;
      if (d)
        for (var P = Math.ceil(C / 16.666666666666668), z = 0; z <= P; z += 1) {
          var F = S + E * h(z / P), N = li(d(F, 1 - F));
          L.push(N), I ||= N.overflow === "hidden";
        }
      I && (t.style.overflow = "hidden"), _ = () => {
        var T = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return S + E * h(T / C);
      }, m && _f(() => {
        if (w.playState !== "running") return !1;
        var T = _();
        return m(T, 1 - T), !0;
      });
    }
    w = t.animate(L, { duration: C, fill: "forwards" }), w.onfinish = () => {
      _ = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Ct);
    },
    deactivate: () => {
      o = Ct;
    },
    reset: () => {
      r === 0 && m?.(1, 0);
    },
    t: () => _()
  };
}
function nn(t, n, a) {
  jr(() => {
    var r = en(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function ru(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = ru(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function xf() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = ru(t)) && (r && (r += " "), r += n);
  return r;
}
function Eo(t) {
  return typeof t == "object" ? xf(t) : t ?? "";
}
const ii = [...` 	
\r\f \v\uFEFF`];
function kf(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ii.includes(r[l - 1])) && (i === r.length || ii.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function ci(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Sf(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += ci(r)), s && (a += ci(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function We(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[nl]
  );
  if (l !== a || l === void 0) {
    var i = kf(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[nl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function Io(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Ot(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[al]
  );
  if (s !== n) {
    var o = Sf(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[al] = n;
  } else r && (Array.isArray(r) ? (Io(t, a?.[0], r[0]), Io(t, a?.[1], r[1], "important")) : Io(t, a, r));
  return r;
}
function ds(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!yo(n))
      return yd();
    for (var r of t.options)
      r.selected = n.includes(ui(r));
    return;
  }
  for (r of t.options) {
    var s = ui(r);
    if (Ud(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function Us(t) {
  var n = new MutationObserver(() => {
    "__value" in t && ds(t, t.__value);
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
  }), Es(() => {
    n.disconnect();
  });
}
function ui(t) {
  return "__value" in t ? t.__value : t.value;
}
const Mf = Symbol("is custom element"), Ef = Symbol("is html"), Tf = Xu ? "progress" : "PROGRESS";
function wa(t, n) {
  var a = Cl(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== Tf) || (t.value = n ?? "");
}
function Af(t, n) {
  var a = Cl(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function he(t, n, a, r) {
  var s = Cl(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Vu] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && Rf(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function Cl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[pc] ??= {
      [Mf]: t.nodeName.includes("-"),
      [Ef]: t.namespaceURI === bd
    }
  );
}
var di = /* @__PURE__ */ new Map();
function Rf(t) {
  var n = t.getAttribute("is") || t.nodeName, a = di.get(n);
  if (a) return a;
  di.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Hu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = xl(s);
  }
  return a;
}
function ws(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Pd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Do(t) ? Fo(o) : o, a(o), Et !== null && r.add(Et), await qa(), o !== (o = n())) {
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
  en(n) == null && t.value && (a(Do(t) ? Fo(t.value) : t.value), Et !== null && r.add(Et)), So(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Et
      );
      if (r.has(o))
        return;
    }
    Do(t) && s === Fo(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Do(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function Fo(t) {
  return t === "" ? null : +t;
}
class Ol {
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
          Ol.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Pf = /* @__PURE__ */ new Ol({
  box: "border-box"
});
function Ya(t, n, a) {
  var r = Pf.observe(t, () => a(t[n]));
  jr(() => (en(() => a(t[n])), r));
}
function jo(t, n) {
  return t === n || t?.[ar] === n;
}
function mn(t = {}, n, a, r) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    Tt
  );
  return jr(() => {
    var l, i;
    return So(() => {
      l = i, i = [], en(() => {
        jo(a(...i), t) || (n(t, ...i), l && jo(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & tl; )
        c = c.parent;
      const u = () => {
        i && jo(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function zf(t, n, a = n) {
  var r = t === "x", s = () => da(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  So(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), jr(s), Es(() => {
    removeEventListener("scroll", s);
  });
}
function su(t, n) {
  Rd(window, ["resize"], () => da(() => n(window[t])));
}
function le(t, n, a, r) {
  var s = !0, o = (a & vd) !== 0, l = (a & hd) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ms(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let m;
  if (o) {
    var h = ar in t || Gu in t;
    m = Er(t, n)?.set ?? (h && n in t ? (L) => t[n] = L : void 0);
  }
  var g, k = !1;
  o ? [g, k] = Td(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && r !== void 0 && (g = d(), m && (nd(), m(g)));
  var _;
  if (_ = () => {
    var L = (
      /** @type {V} */
      t[n]
    );
    return L === void 0 ? d() : (c = !0, L);
  }, (a & fd) === 0)
    return _;
  if (m) {
    var w = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(L, I) {
        return arguments.length > 0 ? ((!I || w || k) && m(I ? _() : L), L) : _();
      })
    );
  }
  var S = !1, E = ((a & dd) !== 0 ? ms : Ss)(() => (S = !1, _()));
  o && e(E);
  var C = (
    /** @type {Effect} */
    Tt
  );
  return (
    /** @type {() => V} */
    (function(L, I) {
      if (arguments.length > 0) {
        const P = I ? e(E) : o ? At(L) : L;
        return y(E, P), S = !0, i !== void 0 && (i = P), L;
      }
      return Aa && S || (C.f & Nn) !== 0 ? E.v : e(E);
    })
  );
}
function cn(t) {
  pn === null && mc(), Rt(() => {
    const n = en(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function Cf(t) {
  pn === null && mc(), cn(() => () => en(t));
}
const Of = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Of);
const $s = [768, 1536], Lf = 0.9, sn = globalThis.document?.documentElement.dataset.hosted !== void 0, ou = /* @__PURE__ */ new Set();
function Nf(t = []) {
  for (const n of t) ou.add(n);
}
const Ll = (t, n) => `/${t}/${n}.webp${ou.has(n) ? "?hidden" : ""}`, Sr = (t, n = sn) => n ? `/p/384/${t}` : Ll("t", t), fi = (t, n = sn) => n ? `/p/160/${t}` : Ll("t", t), Ja = (t) => $s.find((n) => t * Lf <= n) ?? $s[$s.length - 1], uo = (t, n = 1 / 0, a = sn) => a ? `/p/${Ja(n)}/${t}` : Ll(Ja(n) === $s[0] ? "m" : "d", t);
function If(t) {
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
async function On(t, n = {}) {
  const a = await fetch(t + If(n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Nf(r.hidden), r;
}
async function ha(t, n) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function vi(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Lt = {
  // --- reads
  photos: (t) => On("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => On("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => On("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => On("/api/triage/counts", { ...vi(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => On("/api/triage/files"),
  screen: (t, n = {}) => On("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => On("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => On("/api/triage/page", { ...vi(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => On("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => ha("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => ha("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => ha("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => ha("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => On("/api/people"),
  faces: (t) => On("/api/people/faces", t),
  name: (t) => ha("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => On("/api/out", t),
  hide: (t, n) => ha("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => ha("/api/stack", t),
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
  revealPhoto: (t) => ha("/api/reveal", { id: t }),
  revealOrigin: (t) => ha("/api/reveal", { origin: t }),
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
  rebuildStatus: () => On("/api/triage/rebuild")
};
function Df() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function lu(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const hi = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < hi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${hi[a]}`;
}
function gt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Ff, jf] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Sa(t, n = "long") {
  return (n === "long" ? Ff : jf).format(To(t));
}
const Bf = new Intl.DateTimeFormat(void 0, { month: "long" }), Nl = new Intl.DateTimeFormat(void 0, { month: "short" }), Hf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), iu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function To(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function qf(t) {
  return t ? { name: Nl.format(To(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Yf(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = To(t);
  return {
    month: Nl.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: iu.format(a)
  };
}
function Uf(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = To(t), s = t.slice(0, 4), o = Hf.format(r), l = iu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? Bf : Nl).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const Il = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], cu = "photos.days";
function Wf() {
  const t = localStorage.getItem(cu);
  return Il.some(({ value: n }) => n === t) ? t : "above";
}
function Kf(t) {
  return localStorage.setItem(cu, t), t;
}
async function ga(t, n) {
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
const gi = 2e3, jn = {
  status: () => ga(""),
  drives: () => ga("/drives"),
  shots: () => ga("/shots"),
  pick: () => ga("/pick", {}),
  scan: (t) => ga("/scan", t === void 0 ? {} : { source: t }),
  add: () => ga("/add", {}),
  stop: () => ga("/stop", {}),
  drop: () => ga("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += gi)
      await ga("/choose", { [t]: n.slice(a, a + gi) });
  }
}, dl = (t) => `/api/import/t/${t.s}.webp`, Gf = (t) => `/api/import/p/${t.s}.webp`, Vf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, fo = (t) => Vf[t.hint], uu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", fl = (t) => t ? Sa(t) : "No reliable date";
function Xf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function Ao(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const vl = (t, n, a = n + "s") => `${gt(t)} ${t === 1 ? n : a}`, hl = (t, n) => [t && vl(t, "photo"), n && vl(n, "video")].filter(Boolean).join(" and "), gl = "http://www.w3.org/2000/svg", Qa = {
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
}, ya = {
  ...Qa,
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
}, Zf = [
  { dark: "tint", light: "tintLight", base: Qa },
  { dark: "sheet", light: "sheetLight", base: ya },
  { dark: "control", light: "controlLight", base: ya },
  { dark: "ink", light: "inkLight", base: ya },
  { dark: "tally", light: "tallyLight", base: ya },
  { dark: "tallyInk", light: "tallyInkLight", base: ya }
], pl = /* @__PURE__ */ new Set();
let Hn = { ...ya };
function Jf() {
  return Hn;
}
function Bo(t) {
  Hn = ev(t), Dl();
  for (const n of pl) n(Hn);
  return Hn;
}
function Qf(t) {
  return pl.add(t), () => pl.delete(t);
}
function fs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function $f(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: dn(fs(t.r, n.r), 0, 255),
    g: dn(fs(t.g, n.g), 0, 255),
    b: dn(fs(t.b, n.b), 0, 255),
    a: dn(fs(t.a, n.a), 0, 1)
  };
}
function ev(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(ya))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = $f(n[r], s) : a[r] = fs(n[r], s);
  return a;
}
function Dn({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${Zt(r, 3)})`;
}
function Zt(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function pi(t, n) {
  const a = 0.4 + dn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - dn(n, 0, 100) / 100) };
}
function mi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? dn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return dn(o ** (0.1 + dn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const tv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function nv(t, n, a) {
  const r = dn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const k = g / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const m = [], h = (g, k, _, w) => {
    let S = Math.atan2(g, -k);
    S < 0 && (S += Math.PI * 2);
    let E = Math.atan2(w, _);
    E < 0 && (E += Math.PI * 2);
    const C = Zt(mi(E, a), 3);
    m.push(`rgba(255, 255, 255, ${C}) ${Zt(S / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, k, _] of tv)
    for (let w = 0; w <= u; w++) {
      const [S, E] = d[_ ? u - w : w];
      h(g * (i + S), k * (c + E), g * S ** (r - 1), -k * E ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Zt(mi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Dl() {
  const t = Hn, n = document.documentElement.style, a = pi(t.refFresnelRange, t.refFresnelHardness), r = pi(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${Zt(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${Zt(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Dn(t.tint)), n.setProperty("--glass-tint-light", Dn(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Dn(t.sheet)), n.setProperty("--glass-tint-sheet-light", Dn(t.sheetLight)), n.setProperty("--glass-ctl-dark", Dn(t.control)), n.setProperty("--glass-ctl-light", Dn(t.controlLight)), n.setProperty("--glass-text-dark", Dn(t.ink)), n.setProperty("--glass-text-light", Dn(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Dn(t.tally)), n.setProperty("--glass-tint-tally-light", Dn(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Dn(t.tallyInk)), n.setProperty("--glass-text-tally-light", Dn(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${Zt(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${Zt(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${Zt(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${Zt(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${Zt(t.shadowX)}px ${Zt(-t.shadowY)}px ${Zt(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(Zt(dn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${Zt(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(Zt(Math.log2(dn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${Zt(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${Zt(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Zt(dn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${Zt(r.width)}px`), n.setProperty("--glass-glare-blur", `${Zt(r.blur)}px`);
}
function dn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function av(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const rv = 0.75;
function sv(t, n, a) {
  const r = t / 2, s = n / 2, o = dn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, g) => av(h - r, g - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, k = Math.asin(dn(g * g, 0, 1)), _ = Math.asin(dn(Math.sin(k) / c, 0, 1));
    m[h] = Math.tan(k - _) * i;
  }
  return (h, g) => {
    const k = Math.max(-u(h, g), rv);
    if (k >= i) return null;
    const _ = m[Math.round(k / i * d)];
    if (_ === 0) return null;
    const w = 0.75, S = u(h + w, g) - u(h - w, g), E = u(h, g + w) - u(h, g - w), C = Math.hypot(S, E);
    if (C === 0) return null;
    const L = -_ / C;
    return { dx: S * L, dy: E * L };
  };
}
function ov(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let _ = 0; _ < o; _++)
    for (let w = 0; w < s; w++) {
      const S = r((w + 0.5) / a, (_ + 0.5) / a);
      if (!S) continue;
      const E = _ * s + w;
      m[E] = S.dx, h[E] = S.dy;
      const C = Math.hypot(S.dx, S.dy);
      C > g && (g = C);
    }
  const k = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const w = _ * 4;
    u[w] = 128 + dn(Math.round(m[_] * k), -127, 127), u[w + 1] = 128 + dn(Math.round(h[_] * k), -127, 127), u[w + 2] = 128, u[w + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Ho = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function qo(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Zt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const lv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _r = null, iv = 0;
function cv() {
  if (_r) return _r;
  const t = document.createElementNS(gl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), _r = document.createElementNS(gl, "defs"), t.appendChild(_r), document.body.appendChild(t), _r.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${lv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _r;
}
function an(t) {
  const n = `glass-refract-${++iv}`, a = document.createElementNS(gl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), cv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function h() {
    t.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), t.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function g() {
    const I = getComputedStyle(t), P = I.borderTopLeftRadius, z = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...Hn,
      shapeRadius: P.endsWith("px") ? Number.parseFloat(P) : Hn.shapeRadius,
      shapeRoundness: z ? 2 ** z : Hn.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", nv(r, s, g()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const I = g(), P = ov(r, s, o, sv(r, s, I)), z = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${P.url}" result="map"/>` + qo(P.scale * (1 + z), Ho[0], "r") + qo(P.scale, Ho[1], "g") + qo(P.scale * (1 - z), Ho[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, h();
    const F = getComputedStyle(t).backdropFilter.includes("url(");
    F || (d = "", h()), t.classList.toggle("bends", F), u = c.map((N) => Hn[N]).join(" ");
  }
  function w() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const S = new ResizeObserver(([I]) => {
    const P = I.borderBoxSize?.[0], z = P ? { w: Math.round(P.inlineSize), h: Math.round(P.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), w());
  });
  S.observe(t);
  let E = null;
  function C() {
    E?.removeEventListener("change", C), o = devicePixelRatio, E = matchMedia(`(resolution: ${o}dppx)`), E.addEventListener("change", C), w();
  }
  C();
  const L = Qf(() => {
    k(), c.map((I) => Hn[I]).join(" ") !== u ? w() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), L(), S.disconnect(), E.removeEventListener("change", C), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var uv = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), dv = /* @__PURE__ */ R("<section><!> <!></section>");
function Fl(t, n) {
  let a = le(n, "title", 3, ""), r = le(n, "middle", 3, !1);
  var s = dv();
  let o;
  var l = v(s);
  {
    var i = (u) => {
      var d = uv(), m = v(d);
      H(() => q(m, a())), x(u, d);
    };
    V(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  As(c, () => n.children), nn(s, (u) => an?.(u)), H(() => o = We(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), x(t, s);
}
var fv = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), vv = /* @__PURE__ */ Rn('<path d="m15 25 6.5 6.5L34 18"></path>'), hv = /* @__PURE__ */ Rn('<path d="M24 14v13M24 33.5v.1"></path>'), gv = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), pv = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), mv = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), _v = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), bv = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), wv = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), yv = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function xv(t, n) {
  xt(n, !0);
  const a = (i) => {
    var c = fv(), u = v(c);
    H(
      (d) => {
        he(c, "title", n.batch.source), q(u, d);
      },
      [() => Ao(n.batch.source)]
    ), x(i, c);
  }, r = /* @__PURE__ */ W(() => n.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      hl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && In(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && gt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && gt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && gt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && gt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && gt(e(s))
    ]
  ].filter((i) => i[1]));
  Fl(t, {
    middle: !0,
    children: (i, c) => {
      var u = yv(), d = Ve(u);
      let m;
      var h = p(v(d));
      {
        var g = (F) => {
          var N = vv();
          x(F, N);
        }, k = (F) => {
          var N = hv();
          x(F, N);
        };
        V(h, (F) => {
          e(r).complete ? F(g) : F(k, -1);
        });
      }
      var _ = p(d, 2);
      {
        var w = (F) => {
          var N = gv(), T = p(Ve(N), 2), D = p(v(T));
          a(D), x(F, N);
        }, S = (F) => {
          var N = pv(), T = p(Ve(N), 2), D = v(T);
          a(D), x(F, N);
        }, E = (F) => {
          var N = bv(), T = p(Ve(N), 2), D = v(T), j = p(D);
          a(j);
          var K = p(j), Y = p(T, 2), fe = v(Y);
          pt(fe, 17, () => e(r).problems, (Q) => Q.name + Q.why, (Q, Se) => {
            var se = mv(), ce = v(se), ne = v(ce), te = p(ce, 2), Te = v(te);
            H(() => {
              q(ne, e(Se).name), q(Te, e(Se).why);
            }), x(Q, se);
          });
          var ie = p(fe, 2);
          {
            var ae = (Q) => {
              var Se = _v(), se = v(Se);
              H((ce) => q(se, `and ${ce ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), x(Q, Se);
            };
            V(ie, (Q) => {
              e(r).problem_count > e(r).problems.length && Q(ae);
            });
          }
          H(
            (Q) => {
              q(D, `${Q ?? ""} in `), q(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => vl(e(r).problem_count, "file")]
          ), x(F, N);
        };
        V(_, (F) => {
          e(r).complete ? F(w) : e(r).checked ? F(E, -1) : F(S, 1);
        });
      }
      var C = p(_, 2);
      pt(C, 21, () => e(l), ([F, N]) => F, (F, N) => {
        var T = /* @__PURE__ */ W(() => nr(e(N), 2));
        let D = () => e(T)[0], j = () => e(T)[1];
        var K = wv(), Y = v(K), fe = v(Y), ie = p(Y), ae = v(ie);
        H(() => {
          q(fe, D()), q(ae, j());
        }), x(F, K);
      });
      var L = p(C, 2), I = v(L), P = p(I, 2), z = v(P);
      H(() => {
        m = We(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), q(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Z("click", I, function(...F) {
        n.onread?.apply(this, F);
      }), Z("click", P, () => {
        n.onread(), location.assign("/");
      }), x(i, u);
    },
    $$slots: { default: !0 }
  }), kt();
}
Pt(["click"]);
const kv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function jl(t) {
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
  const o = ss(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = kv[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = ss(d)[ss(d).indexOf(n) + u];
    else if (d) {
      const m = ss(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], h = m[m.indexOf(s) + u], g = h ? ss(h) : [];
      i = g.find((k) => k.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function ss(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function vo(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ho(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Sv = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Mv = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Bl(t, n) {
  xt(n, !0);
  let a = le(n, "items", 19, () => []), r = le(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
  Rt(() => {
    y(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), cn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    r()(), d.run();
  }
  var c = Mv();
  wt("pointerdown", Gt, (d) => e(s) && !e(s).contains(d.target) && r()()), wt("scroll", Gt, () => r()()), wt("blur", Gt, () => r()()), wt("keydown", Gt, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  pt(c, 21, a, (d) => d.label, (d, m) => {
    var h = Sv(), g = v(h), k = v(g);
    H(() => q(k, e(m).label)), Z("click", h, () => i(e(m))), x(d, h);
  }), mn(c, (d) => y(s, d), () => e(s)), nn(c, (d) => an?.(d)), H(() => u = Ot(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    jl?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), ta(1, c, () => vo, () => ({ duration: 140 })), ta(2, c, () => vo, () => ({ duration: 90 })), x(t, c), kt();
}
Pt(["keydown", "contextmenu", "click"]);
var Ev = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), Tv = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Yo(t, n) {
  xt(n, !0);
  let a = le(n, "no", 3, "Keep reviewing"), r = le(n, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  Rt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Tv(), l = v(o), i = v(l), c = v(i), u = p(i, 2);
  As(u, () => n.children);
  var d = p(u, 2), m = v(d);
  {
    var h = (w) => {
      var S = Ev(), E = v(S);
      H(() => q(E, a())), Z("click", S, function(...C) {
        n.onno?.apply(this, C);
      }), x(w, S);
    };
    V(m, (w) => {
      a() && w(h);
    });
  }
  var g = p(m, 2);
  let k;
  var _ = v(g);
  nn(o, (w) => an?.(w)), mn(o, (w) => y(s, w), () => e(s)), H(() => {
    he(o, "aria-label", n.title), q(c, n.title), k = We(g, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), q(_, n.yes);
  }), wt("cancel", o, (w) => {
    w.preventDefault(), n.onno();
  }), Z("click", o, (w) => w.target === e(s) && n.onno()), Z("keydown", o, (w) => w.stopPropagation()), Z("click", g, function(...w) {
    n.onyes?.apply(this, w);
  }), x(t, o), kt();
}
Pt(["click", "keydown"]);
const Va = 236, Av = 300, Mr = 6, eo = 8, ml = 12, Rv = 42, _i = 58, du = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function fu(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: uu(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Pv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = bi(a, s, r, n)), s = [];
  }, l = fu(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: _i, indices: u }), r += _i;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xa([m], n) < Va * 0.8) {
        o();
        const k = [[]];
        for (const w of d.items)
          Xa([{ unit: d, items: k.at(-1) }], n) <= Va && k.push([]), k.at(-1).push(w);
        const _ = Xa([{ unit: d, items: k[0] }], n);
        k.forEach((w, S) => {
          const E = S === k.length - 1;
          r = bi(a, [{ unit: d, items: w, first: !S, last: E }], r, n, _);
        });
        continue;
      }
      const h = Xa(s, n), g = Xa([...s, m], n);
      s.length && g < Va && Va / g > h / Va && o(), s.push(m), Xa(s, n) <= Va && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ar = (t) => t.unit.items.length > 1;
function vu(t, n) {
  return Ar(t) || Ar(n) ? ml : Mr;
}
function Xa(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= Mr * (s.items.length - 1) + (Ar(s) ? eo * 2 : 0), o && (a -= vu(t[o - 1], s));
    for (const l of s.items) r += du(l);
  }), r ? a / r : 1 / 0;
}
function bi(t, n, a, r, s = 0) {
  const o = Xa(n, r), l = s ? Math.min(o, s) : o <= Av ? o : Va, i = Math.round(l), c = n.some(Ar), { first: u, last: d } = n[0], m = c && u ? Rv : 0, h = d ? eo : Mr;
  c && t.at(-1)?.panels?.length === 0 && (a += ml - Mr);
  const g = [], k = [];
  let _ = 0;
  n.forEach((S, E) => {
    E && (_ += vu(n[E - 1], S));
    const C = Math.round(_);
    if (Ar(S) && (_ += eo), S.items.forEach((L, I) => {
      I && (_ += Mr);
      const P = Math.round(_);
      _ += du(L) * l, g.push({ index: L.index, twin: L.twin, x: P, y: m, w: Math.round(_) - P, h: i });
    }), Ar(S)) {
      _ += eo;
      const { g: L, size: I } = S.unit, P = s ? r : Math.round(_) - C;
      k.push({ g: L, size: I, x: C, w: P, h: m + i + h, label: u, last: d });
    }
  });
  const w = m + i + (c ? h : 0);
  return t.push({ top: a, height: w, tiles: g, panels: k }), a + w + (c ? d ? ml : 0 : Mr);
}
function zv(t, n, a) {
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
function Cv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Uo(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const to = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function hu(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Ov = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function wi(t, n, a, r = hu(n)) {
  const s = n.filter((l) => to[t].has(l, r, a)), o = fu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Lv(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Hl(t) {
  try {
    const n = Uint8Array.from(atob(t), (j) => j.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, h = Math.max(3, m ? c ? 5 : 7 : r & 7), g = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, _ = 0;
    const w = (j, K, Y) => {
      const fe = [];
      for (let ie = 0; ie < K; ie++)
        for (let ae = ie ? 0 : 1; ae * K < j * (K - ie); ae++) {
          const Q = n[k + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          fe.push((Q / 7.5 - 1) * Y);
        }
      return fe;
    }, S = w(h, g, i), E = w(3, 3, u * 1.25), C = w(3, 3, d * 1.25), L = h / g, I = Math.max(1, Math.round(L > 1 ? 32 : 32 * L)), P = Math.max(1, Math.round(L > 1 ? 32 / L : 32)), z = document.createElement("canvas");
    z.width = I, z.height = P;
    const F = z.getContext("2d", { willReadFrequently: !0 }), N = F.createImageData(I, P), T = [], D = [];
    for (let j = 0, K = 0; j < P; j++)
      for (let Y = 0; Y < I; Y++, K += 4) {
        let fe = s, ie = o, ae = l;
        for (let ce = 0; ce < h; ce++) T[ce] = Math.cos(Math.PI / I * (Y + 0.5) * ce);
        for (let ce = 0; ce < g; ce++) D[ce] = Math.cos(Math.PI / P * (j + 0.5) * ce);
        for (let ce = 0, ne = 0; ce < g; ce++)
          for (let te = ce ? 0 : 1; te * g < h * (g - ce); te++, ne++)
            fe += S[ne] * T[te] * D[ce] * 2;
        for (let ce = 0, ne = 0; ce < 3; ce++)
          for (let te = ce ? 0 : 1; te < 3 - ce; te++, ne++) {
            const Te = T[te] * D[ce] * 2;
            ie += E[ne] * Te, ae += C[ne] * Te;
          }
        const Q = fe - 2 / 3 * ie, Se = (3 * fe - Q + ae) / 2, se = Se - ae;
        N.data[K] = Math.max(0, Math.min(255, Math.round(255 * Se))), N.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * se))), N.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * Q))), N.data[K + 3] = 255;
      }
    return F.putImageData(N, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Nv = /* @__PURE__ */ R("<span> </span>"), Iv = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Dv = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Fv(t, n) {
  xt(n, !0);
  const a = /* @__PURE__ */ W(() => [
    n.best && "Best",
    fo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Dv();
  let s, o;
  var l = v(r), i = v(l), c = p(l, 2);
  pt(c, 20, () => e(a), (g) => g, (g, k) => {
    var _ = Nv();
    let w;
    var S = v(_);
    H(
      (E) => {
        w = We(_, 1, "svelte-1q5l86f", null, w, E), q(S, k);
      },
      [
        () => ({ best: k === "Best", hint: k === fo(n.shot) })
      ]
    ), x(g, _);
  });
  var u = p(c, 2), d = v(u);
  {
    var m = (g) => {
      var k = Ut("Discard");
      x(g, k);
    }, h = (g) => {
      var k = Iv(), _ = Ve(k), w = v(_);
      H(() => q(w, n.shot.old ? "Turned down before" : "Discarded")), x(g, k);
    };
    V(d, (g) => {
      n.kept ? g(m) : g(h, -1);
    });
  }
  H(
    (g, k) => {
      s = We(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), he(r, "data-shot", n.shot.s), he(r, "data-at", n.box.index), o = Ot(r, "", o, g), he(l, "aria-label", n.shot.files[0]), he(i, "src", k), he(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Hl(n.shot.th)})` : null
      }),
      () => dl(n.shot)
    ]
  ), Z("contextmenu", r, function(...g) {
    n.onmenu?.apply(this, g);
  }), Z("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), Z("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), x(t, r), kt();
}
Pt(["contextmenu", "click"]);
const gu = "photos.theme", pu = "dark";
function ql() {
  return document.documentElement.dataset.theme === "light" ? "light" : pu;
}
function jv() {
  const t = localStorage.getItem(gu), n = t === "dark" || t === "light" ? t : pu;
  return document.documentElement.dataset.theme = n, n;
}
function Yl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(gu, t), t;
}
var Bv = /* @__PURE__ */ Rn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Hv = /* @__PURE__ */ Rn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), qv = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function _l(t, n) {
  xt(n, !0);
  let a = /* @__PURE__ */ ee(At(ql()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = qv(), o = v(s), l = v(o);
  {
    var i = (u) => {
      var d = Bv();
      x(u, d);
    }, c = (u) => {
      var d = Hv();
      x(u, d);
    };
    V(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  H(() => {
    he(s, "title", e(r)), he(s, "aria-label", e(r));
  }), Z("click", s, () => y(a, Yl(e(a) === "dark" ? "light" : "dark"), !0)), x(t, s), kt();
}
Pt(["click"]);
var Yv = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67"> </h1>'), Uv = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ro(t, n) {
  xt(n, !0);
  let a = le(n, "title", 3, "Add photos"), r = le(n, "children", 3, void 0), s = le(n, "wide", 3, !1), o = le(n, "height", 15, 0);
  var l = Uv();
  let i;
  var c = v(l), u = v(c), d = v(u), m = p(u, 2), h = v(m);
  {
    var g = (S) => {
      var E = Tn(), C = Ve(E);
      As(C, r), x(S, E);
    }, k = (S) => {
      var E = Yv(), C = v(E);
      H(() => q(C, a())), x(S, E);
    };
    V(h, (S) => {
      r() ? S(g) : S(k, -1);
    });
  }
  var _ = p(m, 2), w = v(_);
  _l(w, {}), nn(c, (S) => an?.(S)), jr(() => Ya(c, "clientHeight", o)), H(() => i = We(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Z("click", d, () => location.assign("/")), x(t, l), kt();
}
Pt(["click"]);
var Wv = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), Kv = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Gv = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Vv = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Xv = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Zv = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), Jv = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Qv = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), $v = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function eh(t, n) {
  xt(n, !0);
  const a = 15, r = /* @__PURE__ */ W(() => n.members[n.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? n.group.find((X) => X.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const X = n.members.findIndex((Ke) => Ke.g === e(r).g), ve = n.members.filter((Ke) => Ke.g === e(r).g).length, He = ve > a ? n.index : X + Math.floor((ve - 1) / 2), Xe = Math.max(0, Math.min(He - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(Xe, Xe + a).map((Ke, je) => ({ item: Ke, at: Xe + je }));
  }), l = /* @__PURE__ */ W(() => n.members.map((X, ve) => ({ item: X, at: ve })).filter(({ item: X, at: ve }) => Math.abs(ve - n.index) < 2 || X.g === e(r).g && Math.abs(ve - n.index) < 12));
  let i = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(0);
  function u(X) {
    if (!X.w || !X.h) return { w: e(i), h: e(c) };
    const ve = Math.min(e(i) / X.w, e(c) / X.h);
    return { w: Math.round(X.w * ve), h: Math.round(X.h * ve) };
  }
  let d = /* @__PURE__ */ ee(null);
  Rt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ ee(null);
  Rt(() => {
    n.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = $v(), g = v(h), k = v(g), _ = v(k), w = p(k, 2), S = v(w), E = p(w, 2);
  {
    var C = (X) => {
      var ve = Wv(), He = v(ve);
      H((Xe) => q(He, Xe), [() => fo(e(r))]), x(X, ve);
    }, L = /* @__PURE__ */ W(() => fo(e(r)));
    V(E, (X) => {
      e(L) && X(C);
    });
  }
  var I = p(E, 4), P = v(I), z = p(I, 2);
  nn(z, (X) => an?.(X));
  var F = p(g, 2), N = v(F);
  nn(N, (X) => an?.(X));
  var T = p(N, 2);
  let D;
  var j = v(T);
  pt(j, 21, () => e(l), ({ item: X, at: ve }) => X.s, (X, ve) => {
    let He = () => e(ve).item, Xe = () => e(ve).at;
    const Ke = /* @__PURE__ */ W(() => u(He()));
    var je = Kv();
    let rt, Qe;
    H(
      ($e, it) => {
        he(je, "src", $e), rt = We(je, 1, "svelte-nogjv9", null, rt, { now: Xe() === n.index }), Qe = Ot(je, "", Qe, it);
      },
      [
        () => Gf(He()),
        () => ({
          width: `${e(Ke).w ?? ""}px`,
          height: `${e(Ke).h ?? ""}px`,
          "background-image": `url(${dl(He()) ?? ""})`
        })
      ]
    ), x(X, je);
  });
  var K = p(j, 2);
  {
    var Y = (X) => {
      var ve = Gv();
      x(X, ve);
    };
    V(K, (X) => {
      e(s) && X(Y);
    });
  }
  var fe = p(T, 2);
  {
    var ie = (X) => {
      const ve = /* @__PURE__ */ W(() => u(e(s)));
      var He = Vv(), Xe = v(He), Ke = v(Xe);
      let je;
      var rt = p(Xe, 2), Qe = v(rt);
      H(
        ($e) => {
          he(Ke, "src", `/d/${e(s).s ?? ""}.webp?now`), je = Ot(Ke, "", je, {
            width: `${e(ve).w ?? ""}px`,
            height: `${e(ve).h ?? ""}px`
          }), q(Qe, `Already in your library${$e ?? ""}`);
        },
        [
          () => e(s).t ? `, ${fl(e(s).t.slice(0, 10))}` : ""
        ]
      ), x(X, He);
    };
    V(fe, (X) => {
      e(s) && X(ie);
    });
  }
  var ae = p(fe, 2);
  nn(ae, (X) => an?.(X));
  var Q = p(F, 2), Se = v(Q);
  pt(Se, 21, () => e(o), ({ item: X, at: ve }) => X.s, (X, ve) => {
    let He = () => e(ve).item, Xe = () => e(ve).at;
    var Ke = Xv();
    let je;
    var rt = v(Ke);
    H(
      (Qe) => {
        je = We(Ke, 1, "small svelte-nogjv9", null, je, {
          now: Xe() === n.index,
          out: !n.kept[He().s],
          linked: Xe() > 0 && n.members[Xe() - 1].g === He().g
        }), he(Ke, "aria-label", He().files[0]), he(rt, "src", Qe);
      },
      [() => dl(He())]
    ), Z("click", Ke, () => n.ongo(Xe() - n.index)), x(X, Ke);
  }), mn(Se, (X) => y(m, X), () => e(m));
  var se = p(Se, 2), ce = v(se);
  {
    var ne = (X) => {
      var ve = Jv(), He = v(ve);
      {
        var Xe = (je) => {
          var rt = Zv(), Qe = p(Ve(rt));
          H(() => q(Qe, ` of ${n.group.length ?? ""}`)), x(je, rt);
        }, Ke = (je) => {
          var rt = Ut();
          H((Qe) => q(rt, `${Qe ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), x(je, rt);
        };
        V(He, (je) => {
          n.best ? je(Xe) : je(Ke, -1);
        });
      }
      x(X, ve);
    };
    V(ce, (X) => {
      n.group.length > 1 && X(ne);
    });
  }
  var te = p(ce, 2);
  let Te;
  var Re = v(te), xe = p(te, 2), Ee = v(xe), Pe = p(Ee), Ue = v(Pe), ge = p(xe, 2);
  {
    var Ae = (X) => {
      var ve = Qv();
      Z("click", ve, function(...He) {
        n.onbest?.apply(this, He);
      }), x(X, ve);
    };
    V(ge, (X) => {
      n.group.length > 1 && X(Ae);
    });
  }
  nn(se, (X) => an?.(X)), mn(h, (X) => y(d, X), () => e(d)), H(
    (X, ve, He, Xe) => {
      he(h, "aria-label", e(r).files[0]), q(_, X), q(S, `${ve ?? ""}${He ?? ""} · ${Xe ?? ""}`), q(P, `${n.index + 1} of ${n.members.length ?? ""}`), N.disabled = n.index === 0, D = We(T, 1, "svelte-nogjv9", null, D, { out: !n.kept[e(r).s] }), ae.disabled = n.index === n.members.length - 1, Te = We(te, 1, "state svelte-nogjv9", null, Te, { gone: !n.kept[e(r).s] }), q(Re, n.kept[e(r).s] ? "Keeping" : "Discarded"), q(Ee, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), q(Ue, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => fl(uu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), wt("cancel", h, (X) => {
    X.preventDefault(), n.onclose();
  }), wt("wheel", h, (X) => X.preventDefault()), Z("click", z, function(...X) {
    n.onclose?.apply(this, X);
  }), Z("click", N, () => n.ongo(-1)), Ya(j, "clientWidth", (X) => y(i, X)), Ya(j, "clientHeight", (X) => y(c, X)), Z("click", ae, () => n.ongo(1)), Z("click", xe, function(...X) {
    n.onflip?.apply(this, X);
  }), x(t, h), kt();
}
Pt(["click"]);
var th = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), nh = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), ah = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), rh = /* @__PURE__ */ R("<div><!></div>"), sh = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), oh = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), lh = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), ih = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), ch = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), uh = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), yi = /* @__PURE__ */ R("<li> </li>"), dh = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), fh = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), vh = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), hh = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), gh = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ph = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function mh(t, n) {
  xt(n, !0);
  let a = le(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(At({})), l = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ ee(!1), k = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ ee([]), w = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ ee(0), E = /* @__PURE__ */ ee(0), C = /* @__PURE__ */ ee(800), L = /* @__PURE__ */ ee(56);
  const I = /* @__PURE__ */ W(() => hu(e(s))), P = /* @__PURE__ */ W(() => new Set([...e(I).values()].filter((G) => G.length > 1).map((G) => Uo(G).s))), z = /* @__PURE__ */ W(() => Pv(e(u), e(S))), F = /* @__PURE__ */ W(() => e(z).rows.filter((G) => G.top + G.height > e(E) - r && G.top < e(E) + e(C) + r)), N = /* @__PURE__ */ W(() => {
    const G = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? (G.keeping += 1, G.bytes += oe.bytes, oe.k === "video" && (G.videos += 1)) : oe.old || (G.discarding += 1);
    return G;
  }), T = /* @__PURE__ */ W(() => hl(e(N).keeping - e(N).videos, e(N).videos)), D = /* @__PURE__ */ W(() => Object.keys(to).map((G) => [
    G,
    e(s).reduce((oe, ze) => oe + (to[G].has(ze, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function j() {
    try {
      y(s, Ov((await jn.shots()).shots)), y(o, Object.fromEntries(e(s).map((G) => [G.s, G.keep])), !0), e(l) ? y(u, wi(e(c), e(s), e(o))) : await ie(Y.view ?? e(c)), y(l, !0);
    } catch (G) {
      y(i, G.message, !0);
    }
  }
  const K = "photos.import.places";
  let Y = {};
  const fe = () => {
    e(l) && (Y = {
      ...Y,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(Y)));
  };
  cn(() => {
    const G = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    G.of === n.batch.created_at && (Y = G), j();
  });
  async function ie(G) {
    fe();
    const oe = G === e(c) && e(l) ? 0 : Y[G] ?? 0;
    y(c, G, !0), y(u, wi(G, e(s), e(o), e(I))), y(d, 0), y(m, h = !1, !0), await qa(), scrollTo(0, oe);
  }
  let ae = Promise.resolve();
  function Q(G) {
    for (const [oe, ze] of G) e(o)[oe] = ze;
    ae = ae.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const ze = G.filter((Ce) => Ce[1] === oe).map((Ce) => Ce[0]);
          ze.length && await jn.choose(oe ? "keep" : "discard", ze);
        }
        y(i, "");
      } catch (oe) {
        await j(), y(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function Se(G) {
    const oe = G.filter(([ze, Ce]) => e(o)[ze.s] !== Ce).map(([ze, Ce]) => [ze.s, Ce]);
    return oe.length ? (y(_, [
      ...e(_),
      oe.map(([ze, Ce]) => [ze, !Ce])
    ]), Q(oe), !0) : !1;
  }
  function se() {
    const G = e(_).at(-1);
    if (!G) return;
    y(_, e(_).slice(0, -1)), Q(G);
    const oe = e(u).findIndex((ze) => ze.s === G[0][0]);
    oe >= 0 && Re(oe);
  }
  const ce = (G, oe) => Se(e(I).get(G).map((ze) => [ze, oe]));
  function ne(G) {
    const oe = Uo(e(I).get(G));
    Se(e(I).get(G).map((ze) => [ze, ze === oe])), e(g) && e(u).includes(oe) && Re(e(u).indexOf(oe));
  }
  function te(G) {
    y(d, G, !0), h = y(g, !0);
  }
  function Te(G) {
    const oe = [
      { label: "Open", run: () => te(e(u).indexOf(G)) },
      {
        label: e(o)[G.s] ? "Discard" : "Keep",
        run: () => Se([[G, !e(o)[G.s]]])
      }
    ];
    return e(I).get(G.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ne(G.g)
      },
      { label: "Keep all alike", run: () => ce(G.g, !0) },
      { label: "Discard all alike", run: () => ce(G.g, !1) }
    ];
  }
  async function Re(G) {
    y(d, Math.min(Math.max(G, 0), e(u).length - 1), !0), y(m, h = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await qa();
    const oe = xe(e(d));
    if (!oe) return;
    const ze = e(L) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + ze > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + ze - innerHeight + 90 });
  }
  const xe = (G) => e(z).rows.find((oe) => oe.tiles?.some((ze) => ze.index === G));
  function Ee() {
    const G = xe(e(d)), oe = G && G.top + e(L) + 30 - scrollY;
    return h && G && oe + G.height > e(L) && oe < innerHeight;
  }
  function Pe(G) {
    if (!G.movementX && !G.movementY) return;
    const oe = G.target.closest("[data-shot]");
    oe && (y(d, Number(oe.dataset.at), !0), h = !0, y(m, !1));
  }
  function Ue(G) {
    if (e(k) || e(w) || !e(u).length || G.altKey || G.metaKey) return;
    const oe = G.key.length === 1 ? G.key.toLowerCase() : G.key, ze = e(u)[e(d)];
    if (G.ctrlKey) {
      if (oe !== "z") return;
      se();
    } else if (oe === "Escape") y(g, !1);
    else if (oe === "?") y(k, "keys");
    else if (oe === "u") se();
    else {
      if ((oe === "Enter" || oe === " ") && G.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(oe)) {
        if (!e(g) && !Ee()) Re(X());
        else if (e(g) && (oe === "ArrowUp" || oe === "ArrowDown"))
          Re(Cv(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) Re(zv(e(z).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          y(g, !e(g)), y(m, !0);
        else if (oe === "a") ce(ze.g, !0);
        else if (oe === "b") ne(ze.g);
        else if (oe === "k") Se([[ze, !0]]);
        else if ((oe === "x" || oe === "Delete") && G.shiftKey) ce(ze.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Ce = e(o)[ze.s];
          Se([[ze, !Ce]]), Ce && e(g) && Re(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !G.ctrlKey && oe.length === 1 && y(m, h, !0), G.preventDefault();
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
  function Ae(G) {
    const oe = G.filter((ze) => e(u)[ze].k === "video").length;
    return hl(G.length - oe, oe);
  }
  function X() {
    return e(z).rows.find((oe) => oe.tiles?.some((ze) => ze.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function ve(G) {
    const oe = e(I).get(G.g), ze = oe.filter((ot) => e(o)[ot.s]), Ce = G.size < oe.length ? `${G.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Ce : "Like one you have",
      twin: oe.length > 1 && oe.some((ot) => ot.twin) ? "and like one you have" : "",
      keeping: ze.length < oe.length ? `keeping ${ze.length ? gt(ze.length) : "none"}` : "",
      best: ze.length === 1 && ze[0] === Uo(oe),
      all: ze.length === oe.length,
      none: !ze.length
    };
  }
  var He = ph();
  wt("keydown", Gt, Ue), wt("pagehide", Gt, fe);
  var Xe = Ve(He);
  Ro(Xe, {
    wide: !0,
    get height() {
      return e(L);
    },
    set height(G) {
      y(L, G, !0);
    },
    children: (G, oe) => {
      var ze = Tn(), Ce = Ve(ze);
      pt(Ce, 17, () => e(D), ([ot, ut]) => ot, (ot, ut) => {
        var Ie = /* @__PURE__ */ W(() => nr(e(ut), 2));
        let U = () => e(Ie)[0], _e = () => e(Ie)[1];
        var Le = Tn(), re = Ve(Le);
        {
          var me = (ye) => {
            var J = th();
            let we;
            var et = v(J), st = p(et), lt = v(st);
            H(
              (Be) => {
                we = We(J, 1, "menu", null, we, { on: e(c) === U() }), he(J, "aria-pressed", e(c) === U()), q(et, `${to[U()].label ?? ""} `), q(lt, Be);
              },
              [() => gt(_e())]
            ), Z("click", J, () => ie(U())), x(ye, J);
          };
          V(re, (ye) => {
            (_e() || U() === "all" || U() === e(c)) && ye(me);
          });
        }
        x(ot, Le);
      }), x(G, ze);
    },
    $$slots: { default: !0 }
  });
  var Ke = p(Xe, 2);
  let je;
  var rt = v(Ke);
  let Qe;
  pt(rt, 21, () => e(F), (G) => G.top, (G, oe) => {
    var ze = Tn(), Ce = Ve(ze);
    {
      var ot = (Ie) => {
        var U = oh();
        let _e;
        var Le = v(U);
        pt(Le, 17, () => e(oe).panels, (me) => me.x, (me, ye) => {
          var J = rh();
          let we, et;
          var st = v(J);
          {
            var lt = (Be) => {
              const Ye = /* @__PURE__ */ W(() => ve(e(ye)));
              var tt = ah(), Ze = Ve(tt), ft = v(Ze), _t = v(ft), vt = p(ft, 2);
              {
                var ht = (Nt) => {
                  var jt = Ut();
                  H((pe) => q(jt, pe), [
                    () => [e(Ye).twin, e(Ye).keeping].filter(Boolean).join(", ")
                  ]), x(Nt, jt);
                };
                V(vt, (Nt) => {
                  e(ye).w > 480 && Nt(ht);
                });
              }
              var It = p(Ze, 2);
              {
                var Dt = (Nt) => {
                  var jt = nh(), pe = Ve(jt), qe = p(pe, 2), at = p(qe, 2);
                  H(() => {
                    pe.disabled = e(Ye).best, qe.disabled = e(Ye).all, at.disabled = e(Ye).none;
                  }), Z("click", pe, () => ne(e(ye).g)), Z("click", qe, () => ce(e(ye).g, !0)), Z("click", at, () => ce(e(ye).g, !1)), x(Nt, jt);
                };
                V(It, (Nt) => {
                  e(Ye).several && Nt(Dt);
                });
              }
              H(() => q(_t, e(Ye).says)), x(Be, tt);
            };
            V(st, (Be) => {
              e(ye).label && Be(lt);
            });
          }
          H(() => {
            we = We(J, 1, "panel svelte-1bn1j5r", null, we, { first: e(ye).label, last: e(ye).last }), et = Ot(J, "", et, {
              left: `${e(ye).x ?? ""}px`,
              width: `${e(ye).w ?? ""}px`,
              height: `${e(ye).h ?? ""}px`
            });
          }), x(me, J);
        });
        var re = p(Le, 2);
        pt(re, 17, () => e(oe).tiles, (me) => me.twin ? `twin ${me.x}` : e(u)[me.index].s, (me, ye) => {
          var J = Tn(), we = Ve(J);
          {
            var et = (lt) => {
              var Be = sh();
              let Ye;
              var tt = v(Be);
              H(() => {
                Ye = Ot(Be, "", Ye, {
                  left: `${e(ye).x ?? ""}px`,
                  top: `${e(ye).y ?? ""}px`,
                  width: `${e(ye).w ?? ""}px`,
                  height: `${e(ye).h ?? ""}px`
                }), he(tt, "src", `/t/${e(ye).twin.s ?? ""}.webp?now`);
              }), x(lt, Be);
            }, st = (lt) => {
              const Be = /* @__PURE__ */ W(() => e(u)[e(ye).index]);
              {
                let Ye = /* @__PURE__ */ W(() => e(P).has(e(Be).s)), tt = /* @__PURE__ */ W(() => e(m) && e(d) === e(ye).index);
                Fv(lt, {
                  get shot() {
                    return e(Be);
                  },
                  get box() {
                    return e(ye);
                  },
                  get kept() {
                    return e(o)[e(Be).s];
                  },
                  get best() {
                    return e(Ye);
                  },
                  get focused() {
                    return e(tt);
                  },
                  onopen: () => te(e(ye).index),
                  onflip: () => Se([[e(Be), !e(o)[e(Be).s]]]),
                  onmenu: (Ze) => {
                    Ze.preventDefault(), y(d, e(ye).index, !0), y(w, { x: Ze.clientX, y: Ze.clientY, shot: e(Be) });
                  }
                });
              }
            };
            V(we, (lt) => {
              e(ye).twin ? lt(et) : lt(st, -1);
            });
          }
          x(me, J);
        }), H(() => _e = Ot(U, "", _e, {
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), x(Ie, U);
      }, ut = (Ie) => {
        var U = lh();
        let _e;
        var Le = v(U), re = p(Le), me = v(re);
        H(
          (ye, J) => {
            _e = Ot(U, "", _e, { top: `${e(oe).top ?? ""}px` }), q(Le, `${ye ?? ""} `), q(me, J);
          },
          [
            () => fl(e(oe).day),
            () => Ae(e(oe).indices)
          ]
        ), x(Ie, U);
      };
      V(Ce, (Ie) => {
        e(oe).tiles ? Ie(ot) : Ie(ut, -1);
      });
    }
    x(G, ze);
  });
  var $e = p(rt, 2);
  {
    var it = (G) => {
      var oe = ih(), ze = v(oe);
      H(() => q(ze, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(G, oe);
    };
    V($e, (G) => {
      e(l) && !e(u).length && G(it);
    });
  }
  var mt = p(Ke, 2);
  {
    var Fe = (G) => {
      var oe = uh(), ze = v(oe);
      {
        var Ce = (lt) => {
          var Be = ch(), Ye = v(Be);
          H(() => q(Ye, e(i) || a())), x(lt, Be);
        };
        V(ze, (lt) => {
          (e(i) || a()) && lt(Ce);
        });
      }
      var ot = p(ze, 2), ut = v(ot);
      let Ie;
      var U = p(v(ut)), _e = v(U), Le = p(U, 4);
      let re;
      var me = v(Le), ye = p(ut, 2), J = p(ye, 2), we = p(J, 2), et = p(we, 2), st = v(et);
      nn(ot, (lt) => an?.(lt)), H(
        (lt, Be, Ye) => {
          Ie = Ot(ut, "", Ie, lt), q(_e, Be), re = We(Le, 1, "svelte-1bn1j5r", null, re, { some: e(N).discarding }), q(me, Ye), we.disabled = !e(_).length, et.disabled = !e(l), q(st, e(T) ? `Add ${e(T)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(N).keeping),
          () => gt(e(N).discarding)
        ]
      ), Z("click", ye, () => y(k, "cancel")), Z("click", J, () => y(k, "keys")), Z("click", we, se), Z("click", et, () => y(k, "add")), x(G, oe);
    };
    V(mt, (G) => {
      (e(l) || e(i)) && G(Fe);
    });
  }
  var Ge = p(mt, 2);
  {
    var ue = (G) => {
      {
        let oe = /* @__PURE__ */ W(() => Te(e(w).shot));
        Bl(G, {
          get x() {
            return e(w).x;
          },
          get y() {
            return e(w).y;
          },
          get items() {
            return e(oe);
          },
          onclose: () => y(w, null)
        });
      }
    };
    V(Ge, (G) => {
      e(w) && G(ue);
    });
  }
  var de = p(Ge, 2);
  {
    var ke = (G) => {
      const oe = /* @__PURE__ */ W(() => e(I).get(e(u)[e(d)].g));
      {
        let ze = /* @__PURE__ */ W(() => e(P).has(e(u)[e(d)].s));
        eh(G, {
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
            return e(oe);
          },
          ongo: (Ce) => Re(e(d) + Ce),
          onflip: () => Se([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ne(e(u)[e(d)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    V(de, (G) => {
      e(g) && e(u)[e(d)] && G(ke);
    });
  }
  var Me = p(de, 2);
  {
    var ct = (G) => {
      {
        let oe = /* @__PURE__ */ W(() => e(T) ? `Add ${e(T)}?` : "Finish without adding any?"), ze = /* @__PURE__ */ W(() => e(T) ? `Add ${e(T)}` : "Finish");
        Yo(G, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(ze);
          },
          onno: () => y(k, ""),
          onyes: async () => {
            y(k, ""), await ae, n.onadd();
          },
          children: (Ce, ot) => {
            var ut = dh(), Ie = v(ut);
            {
              var U = (J) => {
                var we = yi(), et = v(we);
                H((st) => q(et, `${st ?? ""} will be copied into the library.`), [() => In(e(N).bytes)]), x(J, we);
              };
              V(Ie, (J) => {
                e(T) && J(U);
              });
            }
            var _e = p(Ie, 2);
            {
              var Le = (J) => {
                var we = yi(), et = v(we);
                H((st) => q(et, `The ${st ?? ""} discarded will be remembered as turned down.`), [() => gt(e(N).discarding)]), x(J, we);
              };
              V(_e, (J) => {
                e(N).discarding && J(Le);
              });
            }
            var re = p(_e, 2), me = p(v(re)), ye = v(me);
            H(
              (J) => {
                he(me, "title", n.batch.source), q(ye, J);
              },
              [() => Ao(n.batch.source)]
            ), x(Ce, ut);
          },
          $$slots: { default: !0 }
        });
      }
    }, dt = (G) => {
      Yo(G, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(k, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (oe, ze) => {
          var Ce = fh();
          x(oe, Ce);
        },
        $$slots: { default: !0 }
      });
    }, St = (G) => {
      Yo(G, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(k, ""),
        onyes: () => y(k, ""),
        children: (oe, ze) => {
          var Ce = gh(), ot = Ve(Ce);
          pt(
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
            ([ut, Ie]) => ut,
            (ut, Ie) => {
              var U = /* @__PURE__ */ W(() => nr(Ie, 2));
              let _e = () => e(U)[0], Le = () => e(U)[1];
              var re = hh(), me = Ve(re);
              pt(me, 20, () => _e().split(" "), (we) => we, (we, et) => {
                var st = vh(), lt = v(st);
                H(() => q(lt, et)), x(we, st);
              });
              var ye = p(me, 2), J = v(ye);
              H(() => q(J, Le())), x(ut, re);
            }
          ), x(oe, Ce);
        },
        $$slots: { default: !0 }
      });
    };
    V(Me, (G) => {
      e(k) === "add" ? G(ct) : e(k) === "cancel" ? G(dt, 1) : e(k) === "keys" && G(St, 2);
    });
  }
  H(() => {
    je = Ot(Ke, "", je, { "padding-top": `${e(L) + 30}px` }), Qe = Ot(rt, "", Qe, { height: `${e(z).height ?? ""}px` });
  }), zf("y", () => e(E), (G) => y(E, G, !0)), su("innerHeight", (G) => y(C, G, !0)), Z("pointermove", rt, Pe), Ya(rt, "clientWidth", (G) => y(S, G)), x(t, He), kt();
}
Pt(["click", "pointermove"]);
var _h = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), bh = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), wh = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), yh = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function xh(t, n) {
  xt(n, !0);
  let a = le(n, "error", 3, ""), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(void 0);
  async function u() {
    y(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  cn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    y(o, !0), y(i, "");
    try {
      const h = (await jn.pick()).path;
      h && (y(r, h, !0), await qa(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      y(i, h.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function m(h) {
    y(l, h, !0), y(i, ""), await n.onscan(h), y(l, "");
  }
  Fl(t, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var k = yh(), _ = p(Ve(k), 2);
      pt(
        _,
        17,
        () => e(s) ?? [],
        (T) => T.path,
        (T, D) => {
          var j = _h(), K = p(v(j), 2), Y = v(K), fe = v(Y), ie = p(Y, 2), ae = v(ie), Q = p(K, 2), Se = v(Q);
          H(
            (se, ce) => {
              j.disabled = !!e(l), he(j, "title", e(D).path), q(fe, e(D).label || "Card"), q(ae, `${se ?? ""} · ${ce ?? ""} on it`), q(Se, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ao(e(D).path, 40),
              () => In(e(D).used)
            ]
          ), Z("click", j, () => m(e(D).path)), x(T, j);
        },
        (T) => {
          var D = bh(), j = v(D);
          H(() => q(j, e(s) ? "Put a card in and it will show up here." : "")), x(T, D);
        }
      );
      var w = p(_, 2), S = p(v(w), 2), E = v(S);
      Ml(E);
      var C = p(E, 2), L = v(C), I = p(C, 2);
      let P;
      var z = v(I);
      mn(I, (T) => y(c, T), () => e(c));
      var F = p(w, 2);
      {
        var N = (T) => {
          var D = wh(), j = v(D);
          H(() => q(j, e(i) || a())), x(T, D);
        };
        V(F, (T) => {
          (e(i) || a()) && T(N);
        });
      }
      H(
        (T, D) => {
          he(E, "title", e(r)), C.disabled = e(o), q(L, e(o) ? "Choosing…" : "Choose…"), P = We(I, 1, "menu", null, P, T), I.disabled = D, q(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), wt("submit", w, (T) => {
        T.preventDefault(), m(e(r));
      }), ws(E, () => e(r), (T) => y(r, T)), Z("click", C, d), x(h, k);
    },
    $$slots: { default: !0 }
  }), kt();
}
Pt(["click"]);
var kh = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Sh = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Mh = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Eh = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Th = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Ah = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Rh = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), Ph = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), zh = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ch = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Oh(t, n) {
  xt(n, !0);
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
  ], s = /* @__PURE__ */ W(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? In(k) : gt(k), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ W(() => e(d) > 0.05 ? Xf(e(l).left) : ""), h = /* @__PURE__ */ W(() => r.filter(([k]) => k === "new" || n.batch?.counts[k])), g = /* @__PURE__ */ W(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ W(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Fl(t, {
      get title() {
        return e(k);
      },
      children: (_, w) => {
        var S = Ch(), E = Ve(S), C = v(E), L = p(E, 2);
        {
          var I = (P) => {
            var z = zh(), F = Ve(z);
            bs(F, () => e(i), (se) => {
              var ce = kh();
              let ne;
              var te = v(ce);
              let Te;
              H(
                (Re) => {
                  ne = We(ce, 1, "track svelte-1p70u5a", null, ne, { unknown: n.running && !e(d) }), he(ce, "aria-label", a[e(o)[e(i)]]), he(ce, "aria-valuenow", Re), Te = Ot(te, "", Te, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), x(se, ce);
            });
            var N = p(F, 2), T = v(N), D = v(T), j = p(T, 2), K = v(j), Y = p(N, 2);
            pt(Y, 22, () => e(o), (se) => se, (se, ce, ne) => {
              var te = Mh();
              let Te;
              var Re = v(te), xe = v(Re);
              {
                var Ee = (Ue) => {
                  var ge = Sh();
                  x(Ue, ge);
                };
                V(xe, (Ue) => {
                  e(ne) < e(i) && Ue(Ee);
                });
              }
              var Pe = p(Re);
              H(() => {
                he(te, "aria-current", e(ne) === e(i) ? "step" : void 0), Te = We(te, 1, "svelte-1p70u5a", null, Te, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !n.running
                }), q(Pe, ` ${a[ce] ?? ""}`);
              }), x(se, te);
            });
            var fe = p(Y, 2);
            {
              var ie = (se) => {
                var ce = Th(), ne = v(ce), te = v(ne), Te = v(te), Re = p(te), xe = v(Re), Ee = p(ne, 2);
                pt(Ee, 17, () => e(h), ([Pe, Ue]) => Pe, (Pe, Ue) => {
                  var ge = /* @__PURE__ */ W(() => nr(e(Ue), 2));
                  let Ae = () => e(ge)[0], X = () => e(ge)[1];
                  var ve = Eh(), He = v(ve), Xe = v(He), Ke = p(He), je = v(Ke);
                  H(
                    (rt) => {
                      We(ve, 1, Eo(Ae()), "svelte-1p70u5a"), q(Xe, rt), q(je, X());
                    },
                    [
                      () => n.batch?.files ? gt(n.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), x(Pe, ve);
                }), H(
                  (Pe, Ue) => {
                    q(Te, Pe), q(xe, `found${Ue ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? gt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${In(n.batch.bytes)}` : ""
                  ]
                ), x(se, ce);
              };
              V(fe, (se) => {
                e(s) || se(ie);
              });
            }
            var ae = p(fe, 2);
            {
              var Q = (se) => {
                var ce = Ah(), ne = p(v(ce), 2);
                Z("click", ne, function(...te) {
                  n.onstop?.apply(this, te);
                }), x(se, ce);
              }, Se = (se) => {
                var ce = Ph(), ne = v(ce);
                let te;
                var Te = v(ne), Re = p(ne, 2);
                {
                  var xe = (Pe) => {
                    var Ue = Rh();
                    Z("click", Ue, function(...ge) {
                      n.oncancel?.apply(this, ge);
                    }), x(Pe, Ue);
                  };
                  V(Re, (Pe) => {
                    e(s) || Pe(xe);
                  });
                }
                var Ee = p(Re, 2);
                H(
                  (Pe) => {
                    te = We(ne, 1, "svelte-1p70u5a", null, te, Pe), q(Te, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), Z("click", Ee, function(...Pe) {
                  n.oncontinue?.apply(this, Pe);
                }), x(se, ce);
              };
              V(ae, (se) => {
                n.running ? se(Q) : se(Se, -1);
              });
            }
            H(
              (se) => {
                q(D, `${se ?? ""} `), q(K, n.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), x(P, z);
          };
          V(L, (P) => {
            n.running !== "drop" && P(I);
          });
        }
        H(
          (P) => {
            he(E, "title", n.batch?.source), q(C, `${P ?? ""} `);
          },
          [
            () => n.batch ? Ao(n.batch.source, 72) : ""
          ]
        ), x(_, S);
      },
      $$slots: { default: !0 }
    });
  }
  kt();
}
Pt(["click"]);
var Lh = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Nh = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Ih = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Dh(t, n) {
  xt(n, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(At(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      y(a, await jn.status(), !0), y(r, "");
    } catch (_) {
      y(r, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (w) {
      await c(), y(r, w.message, !0);
    }
  }
  Rt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], w = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = _ ? `${_}…` : w ?? "Add photos";
  }), cn(() => {
    let _ = 0;
    const w = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), _ = setTimeout(w, e(a)?.running ? 600 : 5e3);
    };
    return w(), () => clearTimeout(_);
  });
  function d() {
    y(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var m = Tn(), h = Ve(m);
  {
    var g = (_) => {
      {
        let w = /* @__PURE__ */ W(() => e(a).error || e(r));
        mh(_, {
          get batch() {
            return e(l);
          },
          onadd: () => u(jn.add),
          oncancel: () => u(jn.drop),
          get error() {
            return e(w);
          }
        });
      }
    }, k = (_) => {
      var w = Ih(), S = Ve(w);
      Ro(S, {});
      var E = p(S, 2), C = v(E);
      {
        var L = (N) => {
          var T = Lh(), D = v(T);
          H(() => q(D, e(r) || "Loading…")), x(N, T);
        }, I = (N) => {
          var T = Nh();
          x(N, T);
        }, P = (N) => {
          {
            let T = /* @__PURE__ */ W(() => e(r) || e(a).error);
            xh(N, {
              onscan: (D) => u(() => jn.scan(D)),
              get error() {
                return e(T);
              }
            });
          }
        }, z = (N) => {
          xv(N, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (N) => {
          {
            let T = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Oh(N, {
              get batch() {
                return e(T);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(D);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => e(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        V(C, (N) => {
          e(a) === null ? N(L) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? N(P, 2) : e(i) === "done" && !e(a).running ? N(z, 3) : N(F, -1) : N(I, 1);
        });
      }
      x(_, w);
    };
    V(h, (_) => {
      e(i) === "review" && !e(a).running ? _(g) : _(k, -1);
    });
  }
  x(t, m), kt();
}
class Fh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = Tc(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const jh = /\(.+\)/, Bh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Hh extends Fh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = jh.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Bh.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => rf(s, "change", o)
    );
  }
}
const Ir = "G:\\photos", xi = [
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
      value: n ? `${Ir}\\${n}\\${t.key}` : `${Ir}\\${t.key}`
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
function mu(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = Ir.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ul(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function qh(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const ki = { width: "wide", height: "tall", long_edge: "on the long side" };
function go(t) {
  const { column: n, op: a, value: r } = t;
  if (n in ki)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${ki[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Yh(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function _u(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && Yh(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const Ws = (t, n = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = Uh(), l = v(o), i = v(l), c = p(l, 2), u = v(c), d = v(u), m = p(u, 2), h = v(m);
  H(
    (g, k) => {
      We(l, 1, Eo(n()), "svelte-1vgp6n7"), q(i, a()), q(d, g), q(h, k);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), x(t, o);
};
var Uh = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Wh = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Kh(t, n) {
  xt(n, !0);
  let a = le(n, "counts", 3, null), r = le(n, "files", 3, null), s = le(n, "filesAt", 3, null), o = le(n, "stale", 3, !1), l = le(n, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var c = Wh(), u = v(c);
  let d;
  var m = p(v(u), 2), h = v(m);
  Ws(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(h, 2);
  Ws(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = p(u, 2), _ = p(v(k), 2), w = v(_);
  let S;
  var E = v(w);
  Ws(E, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var C = p(E, 2);
  Ws(C, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var L = p(w, 2), I = v(L), P = p(_, 2);
  let z;
  var F = v(P);
  {
    var N = (K) => {
      var Y = Ut("This can take half a minute.");
      x(K, Y);
    }, T = (K) => {
      var Y = Ut("Rules changed since this count. Recounting can take half a minute.");
      x(K, Y);
    }, D = (K) => {
      var Y = Ut();
      H(() => q(Y, `Saved rules only, counted at ${s() ?? ""}.`)), x(K, Y);
    }, j = (K) => {
      var Y = Ut("Not counted yet.");
      x(K, Y);
    };
    V(F, (K) => {
      e(i) ? K(N) : o() ? K(T, 1) : r() ? K(D, 2) : K(j, -1);
    });
  }
  H(() => {
    d = We(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = We(w, 1, "svelte-1vgp6n7", null, S, { outdated: o() || e(i) }), L.disabled = e(i), q(I, e(i) ? "Counting…" : "Recount"), z = We(P, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), Z("click", L, function(...K) {
    n.onfiles?.apply(this, K);
  }), x(t, c), kt();
}
Pt(["click"]);
function bu(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Gh(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Vh(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function wu(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Si = "";
var Xh = /* @__PURE__ */ R('<span class="badge"> </span>'), Zh = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Jh = /* @__PURE__ */ R('<button class="link">Name people</button>'), Qh = /* @__PURE__ */ R('<button class="link">Clear</button>'), $h = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), eg = /* @__PURE__ */ R('<span class="n"> </span>'), tg = /* @__PURE__ */ R('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ng = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), ag = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), rg = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function yu(t, n) {
  xt(n, !0);
  let a = le(n, "dimensions", 19, () => []), r = le(n, "filters", 19, () => ({})), s = le(n, "onfilter", 3, () => {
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
  }, i = (L) => {
    const [I, P] = [
      l[a()[L - 1]?.name],
      l[a()[L].name]
    ];
    return I !== void 0 && P !== void 0 && I !== P;
  };
  let c = /* @__PURE__ */ ee(At(Si)), u = /* @__PURE__ */ ee("");
  const d = (L) => r()[L] ?? [], m = /* @__PURE__ */ W(() => a().find((L) => L.name === e(c)) ?? a().find((L) => d(L.name).length > 0) ?? a().find(({ one: L, options: I }) => !L && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ W(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ W(() => (e(m)?.options ?? []).filter((L) => e(h).every((I) => L.label.toLowerCase().includes(I))));
  function k(L) {
    y(c, Si = L, !0), y(u, "");
  }
  function _(L) {
    L.key !== "Escape" || !e(u) || (L.preventDefault(), L.stopPropagation(), y(u, ""));
  }
  var w = rg(), S = v(w);
  pt(S, 23, a, (L) => L.name, (L, I, P, z) => {
    const F = /* @__PURE__ */ W(() => d(e(I).name).length);
    var N = Zh();
    let T;
    var D = v(N), j = v(D), K = p(D, 2);
    {
      var Y = (fe) => {
        var ie = Xh(), ae = v(ie);
        H(() => q(ae, e(F))), x(fe, ie);
      };
      V(K, (fe) => {
        e(F) && fe(Y);
      });
    }
    H(
      (fe) => {
        T = We(N, 1, "item kind svelte-19tg5h7", null, T, fe), he(N, "aria-selected", e(I) === e(m)), he(N, "data-current", e(I) === e(m)), q(j, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(m),
          starts: i(e(P))
        })
      ]
    ), Z("click", N, () => k(e(I).name)), x(L, N);
  });
  var E = p(S, 2);
  {
    var C = (L) => {
      var I = ag(), P = v(I), z = v(P), F = v(z), N = p(z, 2);
      {
        var T = (ae) => {
          var Q = Jh();
          Z("click", Q, () => location.assign("/people")), x(ae, Q);
        };
        V(N, (ae) => {
          e(m).name === "person" && !sn && ae(T);
        });
      }
      var D = p(N, 2);
      {
        var j = (ae) => {
          var Q = Qh();
          Z("click", Q, () => s()(e(m).name, [])), x(ae, Q);
        }, K = /* @__PURE__ */ W(() => d(e(m).name).length);
        V(D, (ae) => {
          e(K) && ae(j);
        });
      }
      var Y = p(P, 2);
      {
        var fe = (ae) => {
          var Q = $h();
          H(() => he(Q, "aria-label", `Search ${e(m).title ?? ""}`)), Z("keydown", Q, _), ws(Q, () => e(u), (Se) => y(u, Se)), x(ae, Q);
        };
        V(Y, (ae) => {
          e(m).options.length > o && ae(fe);
        });
      }
      var ie = p(Y, 2);
      pt(
        ie,
        21,
        () => e(g),
        (ae) => ae.value,
        (ae, Q) => {
          const Se = /* @__PURE__ */ W(() => Gh(e(m), r(), e(Q).value));
          var se = tg();
          let ce;
          var ne = v(se), te = p(ne, 2), Te = v(te), Re = p(te, 2);
          {
            var xe = (Ee) => {
              var Pe = eg(), Ue = v(Pe);
              H((ge) => q(Ue, ge), [() => gt(e(Q).count)]), x(Ee, Pe);
            };
            V(Re, (Ee) => {
              e(Q).count !== null && Ee(xe);
            });
          }
          H(() => {
            ce = We(se, 1, "item", null, ce, { on: e(Se) }), he(se, "role", e(m).one ? "radio" : "checkbox"), he(se, "aria-checked", e(Se)), he(se, "title", e(Q).label), We(ne, 1, Eo(e(m).one ? "tickmark" : "box")), q(Te, e(Q).label);
          }), Z("click", se, () => s()(e(m).name, Vh(e(m), r(), e(Q).value))), x(ae, se);
        },
        (ae) => {
          var Q = ng(), Se = v(Q);
          H((se) => q(Se, se), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), x(ae, Q);
        }
      ), H(() => {
        he(I, "aria-label", e(m).title), q(F, e(m).title), he(ie, "role", e(m).one ? "radiogroup" : null), he(ie, "aria-label", e(m).one ? e(m).title : null);
      }), x(L, I);
    };
    V(E, (L) => {
      e(m) && L(C);
    });
  }
  x(t, w), kt();
}
Pt(["click", "keydown"]);
const xu = "photolib.mix";
function sg(t, n) {
  return t[n.name] ?? n.start;
}
function og(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function ku(t) {
  return Object.keys(t).length > 0;
}
function lg(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function ig(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function cg(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function ug() {
  try {
    const t = JSON.parse(localStorage.getItem(xu) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function dg(t) {
  try {
    localStorage.setItem(xu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var fg = /* @__PURE__ */ R('<button class="link">Reset</button>'), vg = /* @__PURE__ */ R('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), hg = /* @__PURE__ */ R('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), gg = /* @__PURE__ */ R('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Su(t, n) {
  xt(n, !0);
  let a = le(n, "groups", 19, () => []), r = le(n, "mix", 19, () => ({})), s = le(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ee(At({ ...r() }));
  const l = lu((S) => s()(S), 220);
  Cf(() => l.now(Ql(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((S) => S.sliders));
  function c(S, E) {
    y(o, og(e(o), S, E), !0), l(Ql(e(o)));
  }
  function u(S) {
    y(o, S, !0), l.now(S);
  }
  var d = gg(), m = v(d), h = p(v(m), 2), g = p(h, 2);
  {
    var k = (S) => {
      var E = fg();
      Z("click", E, () => u({})), x(S, E);
    }, _ = /* @__PURE__ */ W(() => ku(e(o)));
    V(g, (S) => {
      e(_) && S(k);
    });
  }
  var w = p(m, 2);
  pt(w, 21, a, (S) => S.title, (S, E) => {
    var C = hg(), L = v(C), I = v(L), P = p(L, 2);
    pt(P, 17, () => e(E).sliders, (z) => z.name, (z, F) => {
      const N = /* @__PURE__ */ W(() => sg(e(o), e(F)));
      var T = vg();
      let D;
      var j = v(T), K = v(j), Y = p(j, 2);
      let fe;
      var ie = v(Y);
      H(
        (ae) => {
          he(T, "title", e(F).about), D = We(T, 1, "svelte-1t49skv", null, D, { moved: e(F).name in e(o) }), q(K, e(F).label), fe = Ot(Y, "", fe, { "--at": (e(N) + 100) / 200 }), wa(ie, e(N)), he(ie, "aria-label", e(F).label), he(ie, "aria-valuetext", ae);
        },
        [
          () => e(N) === 0 ? "Not counted" : `${Math.abs(e(N))}% ${e(N) < 0 ? "less" : "more"}`
        ]
      ), Z("input", ie, (ae) => c(e(F), ae.currentTarget.valueAsNumber)), Z("dblclick", ie, () => c(e(F), e(F).start)), x(z, T);
    }), H(() => q(I, e(E).title)), x(S, C);
  }), Z("click", h, () => u(cg(e(i)))), x(t, d), kt();
}
Pt(["click", "input", "dblclick"]);
var pg = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function os(t, n) {
  xt(n, !0);
  let a = le(n, "left", 3, 0), r = /* @__PURE__ */ ee(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = pg();
  let o;
  var l = v(s);
  As(l, () => n.children), mn(s, (i) => y(r, i), () => e(r)), nn(s, (i) => an?.(i)), H(() => {
    he(s, "aria-label", n.label), o = Ot(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    jl?.apply(this, i);
  }), ta(1, s, () => vo, () => ({ duration: 180 })), ta(2, s, () => vo, () => ({ duration: 110 })), x(t, s), kt();
}
Pt(["keydown"]);
var mg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), _g = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), bg = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), wg = /* @__PURE__ */ R("<!> <!>", 1), yg = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), xg = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Mu(t, n) {
  xt(n, !0);
  let a = le(n, "offered", 3, null), r = le(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(n, "none", 3, !1), o = le(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ ee(null);
  function u(C) {
    const L = { ...n.stacking, ...C };
    r().photos > 0 ? y(c, L, !0) : o()(L);
  }
  function d(C) {
    C !== e(i) && u({ level: C === a().default ? null : C });
  }
  var m = xg(), h = v(m), g = p(v(h), 2);
  let k;
  var _ = p(h, 2);
  {
    var w = (C) => {
      var L = wg(), I = Ve(L);
      {
        var P = (N) => {
          var T = _g(), D = p(v(T), 2);
          pt(D, 21, () => e(l), (Y) => Y.value, (Y, fe) => {
            var ie = mg();
            let ae;
            var Q = v(ie);
            H(() => {
              ae = We(ie, 1, "segment", null, ae, { on: e(fe).value === e(i) }), he(ie, "aria-checked", e(fe).value === e(i)), q(Q, e(fe).label);
            }), Z("click", ie, () => d(e(fe).value)), x(Y, ie);
          });
          var j = p(D, 2), K = v(j);
          H((Y) => q(K, Y), [
            () => e(l).find((Y) => Y.value === e(i))?.hint ?? ""
          ]), x(N, T);
        };
        V(I, (N) => {
          e(l).length && N(P);
        });
      }
      var z = p(I, 2);
      {
        var F = (N) => {
          var T = bg();
          x(N, T);
        };
        V(z, (N) => {
          s() && N(F);
        });
      }
      x(C, L);
    };
    V(_, (C) => {
      n.stacking.on && C(w);
    });
  }
  var S = p(_, 2);
  {
    var E = (C) => {
      var L = yg(), I = v(L), P = v(I), z = p(I, 2), F = v(z), N = p(F, 2);
      H(
        (T) => q(P, `This clears your selection of ${T ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), Z("click", F, () => y(c, null)), Z("click", N, () => {
        const T = e(c);
        y(c, null), o()(T);
      }), x(C, L);
    };
    V(S, (C) => {
      e(c) && C(E);
    });
  }
  H(() => {
    he(h, "aria-checked", n.stacking.on), k = We(g, 1, "switch", null, k, { on: n.stacking.on });
  }), Z("click", h, () => u({ on: !n.stacking.on })), x(t, m), kt();
}
Pt(["click"]);
const tn = 4, Hr = 220, Eu = 380, po = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Mi = 384, kg = 0.9;
function Sg(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= Mi ? !1 : Math.max(n, a) * r >= Mi * kg;
}
const Mg = 3;
function Tu(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (po[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Po(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Wl = 28, bl = 34, Eg = 24, mo = 28, Au = 14, Ei = 6, Tg = 2, Ag = 0.375, Rg = 0.95, Pg = 2e-3, zg = 0.01, Cg = 0.12, Og = 960, Lg = 0.02, Ng = 800, Ig = 640, Dg = 1.5, Fg = 3, Kl = 8;
function xa(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + Kl && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ti = 2 ** 20;
function jg(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? xa(t, n - 1, s) : void 0;
  for (let m = n; m < t.length; m++) {
    const h = Math.round(Po(t[m]) * Ti) / Ti, g = s ? xa(t, m, s) : u;
    l[m - n + 1] = l[m - n] + h, i[m - n + 1] = i[m - n] + h * Tu(r, t[m]), c[m - n + 1] = c[m - n] + (g === u ? 0 : 1), u = g;
  }
  const d = (m, h) => c[h - n] - c[m - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (m, h) => l[h - n] - l[m - n],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (m) => d(m, m + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(m, h) {
      const g = d(m + 1, h), k = o ? (mo + tn) * d(m, h) + Au * g : (Wl - tn) * g;
      return (a - tn * (h - m - 1) - k + i[h - n] - i[m - n]) / (l[h - n] - l[m - n]);
    }
  };
}
function Bg(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let _ = t, w; _ < n; _ = w) {
    for (w = _ + 1; w < n && !l(w); ) w++;
    (s || !l(_) || o(_, w) < a * Rg) && u.fill(1, _ - t, w - t);
  }
  const d = (_) => _ === t || _ === n || l(_) || u[_ - t] === 1, m = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  m[0] = 0;
  for (let _ = t + 1; _ <= n; _++) {
    if (!d(_)) continue;
    const w = _ === n ? r : l(_), S = u[_ - 1 - t];
    for (let E = _ - 1; E >= t && !(u[E - t] !== S || S && !s && i(E + 1, _)); E--) {
      if (!d(E)) continue;
      const C = o(E, _);
      let L = Math.log(C / a) ** 2;
      if (C < a && L >= m[_ - t]) break;
      let I = 0;
      if (C > a) {
        const z = Pg + (w ? zg : Cg) * (1 - a / C);
        _ === n && !r ? L = 0 : !s && z < L && ([L, I] = [z, 1]);
      }
      s && !l(E) && i(E + 1, _) && (L += Lg);
      const P = m[E - t] + L;
      P < m[_ - t] && (m[_ - t] = P, h[_ - t] = E, g[_ - t] = I);
    }
  }
  const k = [];
  for (let _ = n; _ > t; _ = k[0].from) {
    const w = h[_ - t];
    k.unshift({ from: w, to: _, height: o(w, _), short: g[_ - t] === 1 });
  }
  return k;
}
function Hg(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - Kl, d = jg(t, n, a, o, l, i), m = a <= Ig && c >= Eu, h = m ? a * Dg : c / (1 + Ag * c / a), g = m ? a * Fg : Ng, k = a <= Og;
  let _ = n, w = n;
  for (; _ < u; ) {
    for (; w < u && d.wide(_, w) * h < a * Ei; ) w++;
    const S = d.wide(_, w) * h < a * Ei;
    if (S && !r) break;
    const E = Bg(_, w, h, S, k, d);
    S || (E.length = Math.max(1, E.length - Tg));
    for (const C of E) {
      const L = C.short || C.height > g;
      s(C.from, C.to, Math.round(L ? h : C.height), L), _ = C.to;
    }
  }
  return _;
}
function no(t, n, a, r, s, o, l = null, i = !1, c = Hr) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Hg(n, a, r, s, (h, g, k, _ = !1) => {
    const w = [];
    for (let E = h; l && E < g; E++) {
      const C = xa(n, E, l), L = E > 0 ? xa(n, E - 1, l) : void 0;
      C !== L && w.push({ at: E, day: C, month: L === void 0 || C?.slice(0, 7) !== L?.slice(0, 7) });
    }
    const S = w.length && !i ? bl + (h > 0 ? Eg : 0) : 0;
    t.push({ top: d + S, height: k, from: h, to: g, lead: S, loose: _, days: w, beside: i }), d += S + k + tn;
  }, o, l, i, c);
}
function Ma(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += mo + tn + (l > t.from ? Au : 0) : l > t.from && (o += Wl - tn));
    const i = Tu(r, n[l]), c = Math.round(Po(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Wo(t, n, a, r) {
  if (!t.days.length) return [];
  const s = Ma(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - tn - mo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: mo, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - Wl / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - bl, height: bl };
  });
}
function qg(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function vs(t, n) {
  return po[t] ? qg(n, po[t].steps.length) : [];
}
function Gl(t, n, a, r) {
  const { steps: s, lean: o } = po[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + Mg * (u + 1) / n) };
  });
}
function Ko(t, n, a, r, s) {
  const o = gn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Ma(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function gn(t, n, a) {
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
const Dr = [95, 125, 165, Hr, 290, Eu], Vl = Dr.flatMap((t, n) => n ? [Math.round(Math.sqrt(Dr[n - 1] * t)), t] : [t]);
function Rr(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return Vl.reduce((a, r) => n(r) < n(a) ? r : a);
}
const ys = Dr[0], Xl = Dr[Dr.length - 1], Ru = "photos.zoom";
function ps(t, n, a = Dr) {
  const r = Rr(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Pu(t) {
  return 100 * Math.log(t / ys) / Math.log(Xl / ys);
}
function zu(t) {
  return Math.round(ys * (Xl / ys) ** (t / 100));
}
function Yg() {
  const t = Number(localStorage.getItem(Ru));
  return t >= ys && t <= Xl ? t : Hr;
}
function Ug(t) {
  return localStorage.setItem(Ru, String(t)), t;
}
var Wg = /* @__PURE__ */ R('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Kg = /* @__PURE__ */ R('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ai(t, n) {
  xt(n, !0);
  const a = (m, h = Ct, g = Ct, k = Ct, _ = Ct, w = Ct, S = Ct, E = Ct, C = Ct) => {
    const L = /* @__PURE__ */ W(() => ps(n.size, h()));
    var I = Wg(), P = v(I), z = v(P);
    H(() => {
      he(I, "title", k()), he(I, "aria-label", g()), he(I, "aria-disabled", e(L) === null), he(z, "x", _()), he(z, "y", w()), he(z, "width", S()), he(z, "height", E()), he(z, "rx", C());
    }), Z("click", I, () => e(L) !== null && n.onzoom(e(L))), x(m, I);
  }, r = /* @__PURE__ */ W(() => Pu(n.size));
  function s(m) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!h) return;
    m.preventDefault();
    const g = ps(n.size, h, Vl);
    g !== null && n.onzoom(g);
  }
  var o = Kg(), l = v(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(v(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(
    (m) => {
      c = Ot(i, "", c, { "--at": e(r) / 100 }), he(u, "aria-valuetext", `${m ?? ""} pixels tall`), wa(u, e(r));
    },
    [() => Rr(n.size)]
  ), Z("keydown", u, s), Z("input", u, (m) => n.onzoom(zu(m.currentTarget.valueAsNumber))), x(t, o), kt();
}
Pt(["click", "keydown", "input"]);
var Gg = /* @__PURE__ */ R('<span class="badge"> </span>'), Vg = /* @__PURE__ */ R("Filters<!>", 1), Xg = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Zg = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Jg = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Qg = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), $g = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), ep = /* @__PURE__ */ R("<div><!> <!></div>"), tp = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), np = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ap = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), rp = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), sp = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), op = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Sign out</span></button>'), lp = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), ip = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><!></div>'), cp = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), up = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), dp = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), fp = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), vp = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), hp = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function gp(t, n) {
  xt(n, !0);
  const a = (J, we = Ct, et) => {
    let st = /* @__PURE__ */ Ss(() => kl(et?.(), !1));
    var lt = Xg();
    let Be;
    var Ye = v(lt);
    {
      var tt = (vt) => {
        var ht = Ut();
        H(() => q(ht, e(Re))), x(vt, ht);
      }, Ze = (vt) => {
        var ht = Ut("Style");
        x(vt, ht);
      }, ft = (vt) => {
        var ht = Vg(), It = p(Ve(ht));
        {
          var Dt = (Nt) => {
            var jt = Gg(), pe = v(jt);
            H(() => q(pe, e(xe))), x(Nt, jt);
          };
          V(It, (Nt) => {
            e(xe) && Nt(Dt);
          });
        }
        x(vt, ht);
      }, _t = (vt) => {
        var ht = Ut();
        H(() => q(ht, i().on ? "Stacks" : "Stacks off")), x(vt, ht);
      };
      V(Ye, (vt) => {
        we() === "sort" ? vt(tt) : we() === "mix" ? vt(Ze, 1) : we() === "filters" ? vt(ft, 2) : vt(_t, -1);
      });
    }
    H(() => {
      Be = We(lt, 1, "menu svelte-zne36e", null, Be, { open: e(ae) === we(), on: e(st) }), he(lt, "aria-expanded", e(ae) === we());
    }), Z("click", lt, (vt) => He(we(), vt)), x(J, lt);
  };
  let r = le(n, "facets", 3, null), s = le(n, "filters", 19, () => ({})), o = le(n, "sort", 3, "newest"), l = le(n, "dates", 3, null), i = le(n, "stacking", 19, () => ({ on: !1, level: null })), c = le(n, "total", 3, null), u = le(n, "tiles", 3, null), d = le(n, "stacked", 3, null), m = le(n, "loading", 3, !1), h = le(n, "day", 3, null), g = le(n, "selecting", 3, !1), k = le(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = le(n, "onfilter", 3, () => {
  }), w = le(n, "onsort", 3, () => {
  }), S = le(n, "mixes", 3, null), E = le(n, "mix", 19, () => ({})), C = le(n, "onmix", 3, () => {
  }), L = le(n, "ondates", 3, () => {
  }), I = le(n, "onstack", 3, () => {
  }), P = le(n, "onzoom", 3, () => {
  }), z = le(n, "onclear", 3, () => {
  }), F = le(n, "onday", 3, () => {
  }), N = le(n, "onleaveday", 3, () => {
  }), T = le(n, "onselecting", 3, () => {
  }), D = le(n, "oncopy", 3, () => {
  }), j = le(n, "ondeselect", 3, () => {
  }), K = le(n, "onstackthese", 3, null), Y = le(n, "fixing", 3, !1), fe = le(n, "ontriage", 3, () => {
  }), ie = le(n, "onsignout", 3, null), ae = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), Q = /* @__PURE__ */ ee(null), Se = /* @__PURE__ */ ee(0), se = /* @__PURE__ */ ee(null);
  const ce = /* @__PURE__ */ W(() => u() ?? c()), ne = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), te = /* @__PURE__ */ W(() => bu(r(), s())), Te = /* @__PURE__ */ W(() => r()?.sorts ?? []), Re = /* @__PURE__ */ W(() => e(Te).find((J) => J.value === o())?.label ?? o()), xe = /* @__PURE__ */ W(() => Object.values(s()).reduce((J, we) => J + we.length, 0)), Ee = /* @__PURE__ */ W(() => wu(e(te), s()));
  function Pe(J) {
    _()(J.dimension, s()[J.dimension].filter((we) => we !== J.value));
  }
  let Ue = /* @__PURE__ */ ee(!1);
  const ge = /* @__PURE__ */ W(() => e(ae) === "filters" ? e(Ue) : e(Ee).length > 0), Ae = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, X = /* @__PURE__ */ W(() => Math.min(Ae[e(ae)] ?? 0, e(Se))), ve = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(se)?.offsetLeft ?? 0) - 13, e(Se) - e(X))));
  function He(J, we) {
    y(se, we.currentTarget, !0), y(Ue, e(Ee).length > 0), y(ae, e(ae) === J ? "" : J, !0);
  }
  function Xe() {
    y(ae, ""), e(se)?.focus({ preventScroll: !0 });
  }
  function Ke(J) {
    J.key === "Escape" && e(ae) && Xe();
  }
  function je(J) {
    e(ae) && !J.target.closest(".popover, [aria-haspopup]") && y(ae, "");
  }
  function rt(J) {
    e(ae) && !J.target.closest(".popover, [aria-haspopup]") && y(ae, "");
  }
  Rt(() => {
    h()?.day, y(ae, "");
  }), cn(() => {
    const J = new ResizeObserver(([we]) => {
      const et = Math.round(we.borderBoxSize?.[0]?.blockSize ?? we.contentRect.height);
      document.documentElement.style.setProperty("--header-h", et + "px");
    });
    return J.observe(e(Q)), () => {
      J.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Qe = hp();
  wt("keydown", Gt, Ke), wt("pointerdown", Gt, je), wt("focusin", Gt, rt);
  var $e = Ve(Qe), it = v($e), mt = v(it);
  let Fe;
  var Ge = v(mt), ue = v(Ge), de = v(ue), ke = p(ue, 2), Me = v(ke), ct = p(ke, 2);
  {
    var dt = (J) => {
      var we = Zg(), et = p(Ve(we), 2), st = v(et), lt = p(et, 2), Be = v(lt);
      H(
        (Ye) => {
          q(st, Ye), q(Be, e(ne) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(ne))]
      ), x(J, we);
    };
    V(ct, (J) => {
      e(ne) && J(dt);
    });
  }
  nn(mt, (J) => an?.(J));
  var St = p(it, 2), G = v(St);
  let oe;
  var ze = v(G);
  {
    var Ce = (J) => {
      var we = Jg(), et = Ve(we), st = v(et), lt = p(et, 2), Be = v(lt), Ye = p(Be, 2), tt = v(Ye), Ze = p(Ye, 2), ft = p(lt, 2), _t = v(ft);
      a(_t, () => "stacks", () => !i().on);
      var vt = p(_t, 2);
      Ai(vt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return P();
        }
      });
      var ht = p(vt, 2);
      _l(ht, {}), H(
        (It, Dt, Nt) => {
          he(Be, "title", It), Be.disabled = !h().previous, q(tt, Dt), he(Ze, "title", Nt), Ze.disabled = !h().next;
        },
        [
          () => h().previous ? Sa(h().previous) : "No earlier photos",
          () => Sa(h().day),
          () => h().next ? Sa(h().next) : "No later photos"
        ]
      ), Z("click", st, () => N()()), Z("click", Be, () => F()(h().previous)), Z("click", Ze, () => F()(h().next)), x(J, we);
    }, ot = (J) => {
      var we = tp(), et = Ve(we), st = v(et);
      a(st, () => "sort");
      var lt = p(st, 2);
      {
        var Be = (pe) => {
          {
            let qe = /* @__PURE__ */ W(() => ku(E()));
            a(pe, () => "mix", () => e(qe));
          }
        };
        V(lt, (pe) => {
          S() && pe(Be);
        });
      }
      var Ye = p(lt, 2);
      a(Ye, () => "filters", () => e(xe) > 0);
      var tt = p(Ye, 2);
      a(tt, () => "stacks", () => !i().on);
      var Ze = p(tt, 2);
      let ft;
      var _t = p(Ze, 2);
      {
        var vt = (pe) => {
          var qe = ep();
          let at;
          var yt = v(qe);
          pt(yt, 17, () => e(Ee), (Ht) => Ht.dimension + " " + Ht.value, (Ht, qt) => {
            var vn = Qg(), Pn = v(vn), Kn = v(Pn);
            H(() => {
              he(vn, "title", `${e(qt).title ?? ""}: ${e(qt).label ?? ""}`), he(vn, "aria-label", `Remove ${e(qt).title ?? ""}: ${e(qt).label ?? ""}`), q(Kn, e(qt).label);
            }), Z("click", vn, () => Pe(e(qt))), x(Ht, vn);
          });
          var Vt = p(yt, 2);
          {
            var Wt = (Ht) => {
              var qt = $g();
              Z("click", qt, () => z()()), x(Ht, qt);
            };
            V(Vt, (Ht) => {
              e(Ee).length > 1 && Ht(Wt);
            });
          }
          H(() => at = We(qe, 1, "chips svelte-zne36e", null, at, { waiting: !e(ge) })), x(pe, qe);
        };
        V(_t, (pe) => {
          (e(Ee).length || e(ge)) && pe(vt);
        });
      }
      var ht = p(et, 2), It = v(ht);
      Ai(It, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return P();
        }
      });
      var Dt = p(It, 2);
      _l(Dt, {});
      var Nt = p(Dt, 2);
      let jt;
      H(() => {
        ft = We(Ze, 1, "menu svelte-zne36e", null, ft, { on: g() }), he(Ze, "aria-checked", g()), jt = We(Nt, 1, "menu round svelte-zne36e", null, jt, { open: e(ae) === "more" }), he(Nt, "aria-expanded", e(ae) === "more");
      }), Z("click", Ze, () => T()(!g())), Z("click", Nt, (pe) => He("more", pe)), x(J, we);
    };
    V(ze, (J) => {
      h() ? J(Ce) : J(ot, -1);
    });
  }
  nn(G, (J) => an?.(J));
  var ut = p(G, 2);
  {
    var Ie = (J) => {
      os(J, {
        label: "Sort",
        get left() {
          return e(ve);
        },
        get width() {
          return e(X);
        },
        children: (we, et) => {
          var st = sp(), lt = Ve(st);
          pt(lt, 23, () => e(Te), (tt) => tt.value, (tt, Ze, ft) => {
            var _t = np();
            let vt;
            var ht = v(_t), It = v(ht);
            H(() => {
              vt = We(_t, 1, "item svelte-zne36e", null, vt, {
                pair: e(ft) > 0 && e(ft) % 2 === 0,
                on: e(Ze).value === o()
              }), he(_t, "aria-checked", e(Ze).value === o()), he(_t, "data-current", e(Ze).value === o()), q(It, e(Ze).label);
            }), Z("click", _t, () => {
              w()(e(Ze).value), Xe();
            }), x(tt, _t);
          });
          var Be = p(lt, 2);
          {
            var Ye = (tt) => {
              var Ze = rp(), ft = p(v(Ze), 2);
              pt(ft, 21, () => Il, (_t) => _t.value, (_t, vt) => {
                var ht = ap();
                let It;
                var Dt = v(ht);
                H(() => {
                  It = We(ht, 1, "segment", null, It, { on: e(vt).value === l() }), he(ht, "aria-checked", e(vt).value === l()), q(Dt, e(vt).label);
                }), Z("click", ht, () => L()(e(vt).value)), x(_t, ht);
              }), x(tt, Ze);
            };
            V(Be, (tt) => {
              l() !== null && tt(Ye);
            });
          }
          x(we, st);
        },
        $$slots: { default: !0 }
      });
    }, U = (J) => {
      os(J, {
        label: "Style",
        get left() {
          return e(ve);
        },
        get width() {
          return e(X);
        },
        children: (we, et) => {
          Su(we, {
            get groups() {
              return S();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return C();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, _e = (J) => {
      os(J, {
        label: "Filters",
        get left() {
          return e(ve);
        },
        get width() {
          return e(X);
        },
        children: (we, et) => {
          yu(we, {
            get dimensions() {
              return e(te);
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
    }, Le = (J) => {
      os(J, {
        label: "Stacks",
        get left() {
          return e(ve);
        },
        get width() {
          return e(X);
        },
        children: (we, et) => {
          {
            let st = /* @__PURE__ */ W(() => r()?.stacking), lt = /* @__PURE__ */ W(() => !m() && c() !== null && c() === u());
            Mu(we, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(st);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(lt);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, re = (J) => {
      os(J, {
        label: "More",
        get left() {
          return e(ve);
        },
        get width() {
          return e(X);
        },
        children: (we, et) => {
          var st = ip(), lt = v(st);
          {
            var Be = (tt) => {
              var Ze = op();
              Z("click", Ze, () => ie()()), x(tt, Ze);
            }, Ye = (tt) => {
              var Ze = lp(), ft = Ve(Ze), _t = p(ft, 2), vt = p(_t, 2), ht = p(vt, 2);
              Z("click", ft, () => location.assign("/add")), Z("click", _t, () => location.assign("/people")), Z("click", vt, () => fe()()), Z("click", ht, () => location.assign("/out")), x(tt, Ze);
            };
            V(lt, (tt) => {
              ie() ? tt(Be) : tt(Ye, -1);
            });
          }
          x(we, st);
        },
        $$slots: { default: !0 }
      });
    };
    V(ut, (J) => {
      e(ae) === "sort" ? J(Ie) : e(ae) === "mix" && S() ? J(U, 1) : e(ae) === "filters" ? J(_e, 2) : e(ae) === "stacks" ? J(Le, 3) : e(ae) === "more" && J(re, 4);
    });
  }
  mn($e, (J) => y(Q, J), () => e(Q));
  var me = p($e, 2);
  {
    var ye = (J) => {
      var we = vp(), et = v(we);
      {
        var st = (Be) => {
          var Ye = dp(), tt = Ve(Ye), Ze = v(tt), ft = v(Ze), _t = p(Ze, 2), vt = v(_t), ht = p(_t, 2);
          {
            var It = (qe) => {
              var at = cp(), yt = p(Ve(at), 2), Vt = v(yt), Wt = p(yt, 2), Ht = v(Wt);
              H(
                (qt) => {
                  q(Vt, qt), q(Ht, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(k().stacks)]
              ), x(qe, at);
            };
            V(ht, (qe) => {
              k().stacks && qe(It);
            });
          }
          var Dt = p(tt, 2);
          {
            var Nt = (qe) => {
              var at = up();
              H(() => at.disabled = Y()), Z("click", at, () => K()()), x(qe, at);
            };
            V(Dt, (qe) => {
              K() && qe(Nt);
            });
          }
          var jt = p(Dt, 2), pe = p(jt, 2);
          H(
            (qe) => {
              q(ft, qe), q(vt, k().photos === 1 ? "photo" : "photos");
            },
            [() => gt(k().photos)]
          ), Z("click", jt, () => D()()), Z("click", pe, () => j()()), x(Be, Ye);
        }, lt = (Be) => {
          var Ye = fp(), tt = p(Ve(Ye), 2);
          Z("click", tt, () => T()(!1)), x(Be, Ye);
        };
        V(et, (Be) => {
          k().photos ? Be(st) : Be(lt, -1);
        });
      }
      nn(we, (Be) => an?.(Be)), ta(1, we, () => ho, () => ({ duration: 180 })), ta(2, we, () => ho, () => ({ duration: 120 })), x(J, we);
    };
    V(me, (J) => {
      g() && !h() && J(ye);
    });
  }
  H(
    (J) => {
      Fe = We(mt, 1, "glass lifts tally svelte-zne36e", null, Fe, { paired: i().on, loading: m() }), he(mt, "aria-busy", m()), q(de, J), q(Me, e(ce) === 1 ? "photo" : "photos"), oe = We(G, 1, "glass lifts bar svelte-zne36e", null, oe, { chipped: e(ge) });
    },
    [() => e(ce) === null ? "…" : gt(e(ce))]
  ), Ya(St, "clientWidth", (J) => y(Se, J)), x(t, Qe), kt();
}
Pt(["click"]);
function pp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function mp(t, { delay: n = 0, duration: a = 400, easing: r = pp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (S) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${S[0].toUpperCase()}${S.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), w = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (S) => `overflow: hidden;opacity: ${Math.min(S * 20, 1) * l};${i}: ${S * c}px;padding-${u[0]}: ${S * m}px;padding-${u[1]}: ${S * h}px;margin-${u[0]}: ${S * g}px;margin-${u[1]}: ${S * k}px;border-${u[0]}-width: ${S * _}px;border-${u[1]}-width: ${S * w}px;min-${i}: 0`
  };
}
var _p = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function xs(t, n) {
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
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = _p(), s = v(r);
  H(() => he(s, "d", a[n.name])), x(t, r);
}
var bp = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><!></div>');
function ls(t, n) {
  xt(n, !0);
  let a = le(n, "slim", 3, !1), r = /* @__PURE__ */ ee(null);
  cn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (m) => {
        const h = (1 - m) ** 3;
        return `opacity: ${Math.min(1, m * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = bp();
  let l;
  var i = v(o);
  As(i, () => n.children), mn(o, (c) => y(r, c), () => e(r)), nn(o, (c) => an?.(c)), H(() => {
    l = We(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), he(o, "aria-label", n.label);
  }), Z("keydown", o, function(...c) {
    jl?.apply(this, c);
  }), ta(1, o, () => s, () => ({ duration: 240 })), ta(2, o, () => s, () => ({ duration: 120 })), x(t, o), kt();
}
Pt(["keydown"]);
var wp = /* @__PURE__ */ R('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function yp(t, n) {
  xt(n, !0);
  let a = /* @__PURE__ */ ee(!1);
  const r = /* @__PURE__ */ W(() => Pu(n.size) / 100);
  function s(_) {
    const w = ps(n.size, _);
    w !== null && n.onzoom(w);
  }
  function o(_) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    w && (_.preventDefault(), _.stopPropagation(), s(w));
  }
  var l = wp();
  let i, c;
  var u = v(l), d = v(u);
  xs(d, { name: "smaller" });
  var m = p(u, 2), h = p(v(m), 4), g = p(m, 2), k = v(g);
  xs(k, { name: "larger" }), H(
    (_, w) => {
      i = We(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Ot(l, "", c, { "--at": e(r) }), u.disabled = _, he(h, "aria-valuetext", `${n.size ?? ""} pixels tall`), wa(h, e(r) * 100), g.disabled = w;
    },
    [
      () => ps(n.size, -1) === null,
      () => ps(n.size, 1) === null
    ]
  ), Z("click", u, () => s(-1)), Z("input", h, (_) => n.onzoom(zu(_.currentTarget.valueAsNumber))), Z("keydown", h, o), Z("pointerdown", h, () => y(a, !0)), Z("pointerup", h, () => y(a, !1)), wt("pointercancel", h, () => y(a, !1)), Z("change", h, () => y(a, !1)), Z("click", g, () => s(1)), x(t, l), kt();
}
Pt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const br = (t, n = Ct, a = Ct, r = Ct, s) => {
  let o = /* @__PURE__ */ Ss(() => kl(s?.(), !1));
  var l = Sp(), i = v(l);
  xs(i, {
    get name() {
      return n();
    }
  }), H(() => {
    he(l, "aria-label", a()), l.disabled = e(o);
  }), Z("click", l, function(...c) {
    r()?.apply(this, c);
  }), x(t, l);
}, Ri = (t, n = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = Tp();
  pt(o, 21, a, (l) => l.value, (l, i) => {
    var c = Ep();
    let u;
    var d = v(c);
    H(() => {
      u = We(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), he(c, "aria-checked", e(i).value === r()), q(d, e(i).label);
    }), Z("click", c, () => s()(e(i).value)), x(l, c);
  }), H(() => he(o, "aria-label", n())), x(t, o);
};
var xp = /* @__PURE__ */ R('<span class="badge svelte-cmxzsd"> </span>'), kp = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <!></button>'), Sp = /* @__PURE__ */ R('<button class="tool svelte-cmxzsd"><!></button>'), Mp = /* @__PURE__ */ R("<!> <!> <!>", 1), Ep = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Tp = /* @__PURE__ */ R('<div class="segments" role="radiogroup" data-row=""></div>'), Ap = /* @__PURE__ */ R('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Rp = /* @__PURE__ */ R('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Pp = /* @__PURE__ */ R('<div class="chips svelte-cmxzsd"></div>'), zp = /* @__PURE__ */ R('<small class="svelte-cmxzsd"> </small>'), Cp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Op = /* @__PURE__ */ R('<strong class="svelte-cmxzsd">Tap photos</strong>'), Lp = /* @__PURE__ */ R('<button class="word go svelte-cmxzsd">Stack</button>'), Np = /* @__PURE__ */ R('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Ip = /* @__PURE__ */ R('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Dp = /* @__PURE__ */ R("<!> <!> <!> <!>", 1), Fp = /* @__PURE__ */ R("<!> <!> <!> <!> <!>", 1), jp = /* @__PURE__ */ R('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Bp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Hp = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><!></section>'), Yp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Up = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Wp = /* @__PURE__ */ R('<div class="styles svelte-cmxzsd"><!></div>'), Kp = /* @__PURE__ */ R('<div class="stacks svelte-cmxzsd"><!></div>'), Gp = /* @__PURE__ */ R('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Vp(t, n) {
  xt(n, !0);
  const a = (re, me = Ct, ye = Ct, J = Ct, we) => {
    let et = /* @__PURE__ */ Ss(() => kl(we?.(), 0));
    var st = kp();
    let lt;
    var Be = v(st);
    xs(Be, {
      get name() {
        return ye();
      }
    });
    var Ye = p(Be, 2);
    {
      var tt = (Ze) => {
        var ft = xp(), _t = v(ft);
        H(() => q(_t, e(et))), x(Ze, ft);
      };
      V(Ye, (Ze) => {
        e(et) && Ze(tt);
      });
    }
    H(() => {
      lt = We(st, 1, "tool svelte-cmxzsd", null, lt, { on: e(ie) === me() }), he(st, "aria-label", J()), he(st, "aria-expanded", e(ie) === me());
    }), Z("click", st, (Ze) => He(me(), Ze)), x(re, st);
  }, r = (re) => {
    var me = Mp(), ye = Ve(me);
    a(ye, () => "stacks", () => "stacks", () => "Stacks");
    var J = p(ye, 2);
    a(J, () => "zoom", () => "zoom", () => "Zoom");
    var we = p(J, 2);
    br(we, () => e(se) === "dark" ? "sun" : "moon", () => e(se) === "dark" ? "White background" : "Black background", () => () => y(se, Yl(e(se) === "dark" ? "light" : "dark"), !0)), x(re, me);
  };
  let s = le(n, "facets", 3, null), o = le(n, "filters", 19, () => ({})), l = le(n, "sort", 3, "newest"), i = le(n, "dates", 3, null), c = le(n, "stacking", 19, () => ({ on: !1, level: null })), u = le(n, "total", 3, null), d = le(n, "tiles", 3, null), m = le(n, "stacked", 3, null), h = le(n, "loading", 3, !1), g = le(n, "day", 3, null), k = le(n, "selecting", 3, !1), _ = le(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = le(n, "onfilter", 3, () => {
  }), S = le(n, "onsort", 3, () => {
  }), E = le(n, "mixes", 3, null), C = le(n, "mix", 19, () => ({})), L = le(n, "onmix", 3, () => {
  }), I = le(n, "ondates", 3, () => {
  }), P = le(n, "onstack", 3, () => {
  }), z = le(n, "onzoom", 3, () => {
  }), F = le(n, "onclear", 3, () => {
  }), N = le(n, "onday", 3, () => {
  }), T = le(n, "onleaveday", 3, () => {
  }), D = le(n, "onselecting", 3, () => {
  }), j = le(n, "oncopy", 3, () => {
  }), K = le(n, "onstackthese", 3, null), Y = le(n, "fixing", 3, !1), fe = le(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ie = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ae = /* @__PURE__ */ ee(0), Q = null, Se = /* @__PURE__ */ ee(null), se = /* @__PURE__ */ ee(At(ql())), ce = /* @__PURE__ */ ee(
    !1
    // the corner's icon has opened into its words
  );
  const ne = /* @__PURE__ */ W(() => d() ?? u()), te = /* @__PURE__ */ W(() => c().on ? m() ?? 0 : 0), Te = /* @__PURE__ */ W(() => bu(s(), o())), Re = /* @__PURE__ */ W(() => wu(e(Te), o())), xe = /* @__PURE__ */ W(() => k() && !g()), Ee = (re, me) => `${gt(re)} ${re === 1 ? me : me + "s"}`, Pe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ue = /* @__PURE__ */ W(() => s()?.sorts ?? []), ge = /* @__PURE__ */ W(() => e(Ue).flatMap((re, me) => me % 2 ? [] : [
    {
      name: Pe[re.value] ?? re.label,
      ways: e(Ue).slice(me, me + 2)
    }
  ])), Ae = /* @__PURE__ */ W(() => e(ge).find(({ ways: re }) => re.some((me) => me.value === l()))), X = /* @__PURE__ */ W(() => e(Ue).find((re) => re.value === l())?.label ?? "");
  function ve(re) {
    w()(re.dimension, o()[re.dimension].filter((me) => me !== re.value));
  }
  function He(re, me) {
    Q = me.currentTarget;
    const { left: ye, width: J } = Q.getBoundingClientRect();
    y(ae, ye + J / 2), y(ie, e(ie) === re ? "" : re, !0);
  }
  function Xe(re) {
    re.key !== "Escape" || !e(ie) || (y(ie, ""), Q?.focus({ preventScroll: !0 }));
  }
  function Ke() {
    e(ce) && fe()(), y(ce, !e(ce));
  }
  Rt(() => {
    if (!e(ce)) return;
    const re = setTimeout(() => y(ce, !1), 5e3);
    return () => clearTimeout(re);
  });
  function je(re) {
    re.target.closest(".out") || y(ce, !1), !(!e(ie) || re.target.closest(".popover, .pill")) && (re.preventDefault(), re.stopPropagation(), y(ie, ""));
  }
  Rt(() => {
    g()?.day, e(xe), y(ie, "");
  }), Rt(() => document.documentElement.style.setProperty("--rail", e(ie) ? "hidden" : "visible"));
  const rt = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const re = document.documentElement.style, me = new ResizeObserver(() => re.setProperty("--header-h", `calc(${e(Se).offsetHeight}px - var(--header-top))`));
    me.observe(e(Se));
    for (const [ye, J] of Object.entries(rt)) re.setProperty(ye, J);
    return () => {
      me.disconnect();
      for (const ye in rt) re.removeProperty(ye);
    };
  });
  var Qe = Gp();
  wt("keydown", Gt, Xe), wt("click", Gt, je, !0);
  var $e = Ve(Qe), it = v($e);
  let mt;
  var Fe = v(it), Ge = p(it, 2), ue = v(Ge), de = p(Ge, 2);
  {
    var ke = (re) => {
      var me = Ap();
      let ye;
      var J = v(me);
      xs(J, { name: "out" }), H(() => {
        ye = We(me, 1, "out svelte-cmxzsd", null, ye, { open: e(ce) }), he(me, "aria-expanded", e(ce));
      }), Z("click", me, Ke), x(re, me);
    };
    V(de, (re) => {
      fe() && !g() && re(ke);
    });
  }
  var Me = p(de, 2);
  {
    var ct = (re) => {
      var me = Pp();
      pt(me, 21, () => e(Re), (ye) => ye.dimension + " " + ye.value, (ye, J) => {
        var we = Rp(), et = v(we), st = v(et);
        H(() => {
          he(we, "aria-label", `Remove ${e(J).title ?? ""}: ${e(J).label ?? ""}`), q(st, e(J).label);
        }), Z("click", we, () => ve(e(J))), x(ye, we);
      }), x(re, me);
    };
    V(Me, (re) => {
      e(Re).length && !g() && re(ct);
    });
  }
  mn($e, (re) => y(Se, re), () => e(Se));
  var dt = p($e, 2);
  let St;
  var G = v(dt);
  {
    var oe = (re) => {
      var me = Ip(), ye = Ve(me);
      br(ye, () => "close", () => "Stop selecting", () => () => D()(!1));
      var J = p(ye, 2), we = v(J);
      {
        var et = (Ye) => {
          var tt = Cp(), Ze = Ve(tt), ft = v(Ze), _t = p(Ze, 2);
          {
            var vt = (ht) => {
              var It = zp(), Dt = v(It);
              H((Nt) => q(Dt, Nt), [() => Ee(_().stacks, "stack")]), x(ht, It);
            };
            V(_t, (ht) => {
              _().stacks && ht(vt);
            });
          }
          H((ht) => q(ft, ht), [() => Ee(_().photos, "photo")]), x(Ye, tt);
        }, st = (Ye) => {
          var tt = Op();
          x(Ye, tt);
        };
        V(we, (Ye) => {
          _().photos ? Ye(et) : Ye(st, -1);
        });
      }
      var lt = p(J, 2);
      {
        var Be = (Ye) => {
          var tt = Np(), Ze = Ve(tt), ft = p(Ze, 2);
          {
            var _t = (vt) => {
              var ht = Lp();
              H(() => ht.disabled = Y()), Z("click", ht, () => K()()), x(vt, ht);
            };
            V(ft, (vt) => {
              K() && vt(_t);
            });
          }
          Z("click", Ze, () => j()()), x(Ye, tt);
        };
        V(lt, (Ye) => {
          _().photos && Ye(Be);
        });
      }
      x(re, me);
    }, ze = (re) => {
      var me = Dp(), ye = Ve(me);
      br(ye, () => "close", () => "Back to all photos", () => () => T()());
      var J = p(ye, 2);
      br(J, () => "back", () => "Previous day", () => () => N()(g().previous), () => !g().previous);
      var we = p(J, 2);
      br(we, () => "next", () => "Next day", () => () => N()(g().next), () => !g().next);
      var et = p(we, 2);
      r(et), x(re, me);
    }, Ce = (re) => {
      var me = Fp(), ye = Ve(me);
      a(ye, () => "filters", () => "filter", () => "Filters", () => e(Re).length);
      var J = p(ye, 2);
      a(J, () => "sort", () => "sort", () => "Sort");
      var we = p(J, 2);
      {
        var et = (Be) => {
          a(Be, () => "mix", () => "mix", () => "Style");
        };
        V(we, (Be) => {
          E() && Be(et);
        });
      }
      var st = p(we, 2);
      r(st);
      var lt = p(st, 2);
      br(lt, () => "select", () => "Select", () => () => D()(!0)), x(re, me);
    };
    V(G, (re) => {
      e(xe) ? re(oe) : g() ? re(ze, 1) : re(Ce, -1);
    });
  }
  nn(dt, (re) => an?.(re));
  var ot = p(dt, 2);
  {
    var ut = (re) => {
      ls(re, {
        label: "Filters",
        get from() {
          return e(ae);
        },
        children: (me, ye) => {
          var J = Bp(), we = Ve(J), et = p(v(we), 2);
          {
            var st = (Ye) => {
              var tt = jp(), Ze = Ve(tt), ft = v(Ze), _t = p(Ze, 2);
              H((vt) => q(ft, vt), [
                () => e(ne) === null ? "" : Ee(e(ne), "photo")
              ]), Z("click", _t, () => F()()), x(Ye, tt);
            };
            V(et, (Ye) => {
              e(Re).length && Ye(st);
            });
          }
          var lt = p(we, 2), Be = v(lt);
          yu(Be, {
            get dimensions() {
              return e(Te);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), x(me, J);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (re) => {
      ls(re, {
        label: "Sort",
        get from() {
          return e(ae);
        },
        children: (me, ye) => {
          var J = Up(), we = p(Ve(J), 2), et = v(we);
          pt(et, 21, () => e(ge), (tt) => tt.name, (tt, Ze) => {
            var ft = Hp();
            let _t;
            var vt = v(ft), ht = v(vt);
            H(() => {
              _t = We(ft, 1, "item svelte-cmxzsd", null, _t, { on: e(Ze) === e(Ae) }), he(ft, "aria-checked", e(Ze) === e(Ae)), q(ht, e(Ze).name);
            }), Z("click", ft, () => e(Ze) !== e(Ae) && S()(e(Ze).ways[0].value)), x(tt, ft);
          });
          var st = p(et, 2);
          {
            var lt = (tt) => {
              var Ze = qp(), ft = v(Ze);
              Ri(ft, () => "Order", () => e(Ae).ways, l, S), x(tt, Ze);
            };
            V(st, (tt) => {
              e(Ae) && tt(lt);
            });
          }
          var Be = p(st, 2);
          {
            var Ye = (tt) => {
              var Ze = Yp(), ft = p(v(Ze), 2);
              Ri(ft, () => "Dates", () => Il, i, I), ta(3, Ze, () => mp, () => ({ duration: 200 })), x(tt, Ze);
            };
            V(Be, (tt) => {
              i() !== null && tt(Ye);
            });
          }
          x(me, J);
        },
        $$slots: { default: !0 }
      });
    }, U = (re) => {
      ls(re, {
        label: "Style",
        get from() {
          return e(ae);
        },
        children: (me, ye) => {
          var J = Wp(), we = v(J);
          Su(we, {
            get groups() {
              return E();
            },
            get mix() {
              return C();
            },
            get onmix() {
              return L();
            }
          }), x(me, J);
        },
        $$slots: { default: !0 }
      });
    }, _e = (re) => {
      ls(re, {
        label: "Stacks",
        get from() {
          return e(ae);
        },
        children: (me, ye) => {
          var J = Kp(), we = v(J);
          {
            let et = /* @__PURE__ */ W(() => s()?.stacking), st = /* @__PURE__ */ W(() => !h() && u() !== null && u() === d());
            Mu(we, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(et);
              },
              get selected() {
                return _();
              },
              get none() {
                return e(st);
              },
              get onstack() {
                return P();
              }
            });
          }
          x(me, J);
        },
        $$slots: { default: !0 }
      });
    }, Le = (re) => {
      ls(re, {
        label: "Zoom",
        get from() {
          return e(ae);
        },
        slim: !0,
        children: (me, ye) => {
          yp(me, {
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
    V(ot, (re) => {
      e(ie) === "filters" ? re(ut) : e(ie) === "sort" ? re(Ie, 1) : e(ie) === "mix" && E() ? re(U, 2) : e(ie) === "stacks" ? re(_e, 3) : e(ie) === "zoom" && re(Le, 4);
    });
  }
  H(
    (re, me) => {
      he(it, "aria-busy", h()), mt = We(it, 1, "svelte-cmxzsd", null, mt, { loading: h() }), q(Fe, re), q(ue, me), St = We(dt, 1, "glass pill svelte-cmxzsd", null, St, { picking: e(xe) });
    },
    [
      () => g() ? Sa(g().day, "short") : e(ne) === null ? "Photos" : Ee(e(ne), "photo"),
      () => [
        g() ? e(ne) !== null && Ee(e(ne), "photo") : e(X),
        e(te) > 0 && Ee(e(te), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(t, Qe), kt();
}
Pt(["click"]);
const Xp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Pi = "That photo is no longer in the library.", zi = "The file for that photo is not where it should be.", Zp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Pi,
  "/api/reveal 404": Pi,
  "/api/reveal 403": zi,
  "/api/reveal 409": zi
};
function Jp(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Xp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Zp[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Qp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function $p(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: l = Qp } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var m = e1(t), h = t.clientWidth / a.width / m, g = t.clientHeight / a.height / m, k = n.left + n.width * u, _ = n.top + n.height * d, w = a.left + a.width * u, S = a.top + a.height * d, E = (k - w) * h, C = (_ - S) * g, L = n.width / a.width, I = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + C * C)) : o,
    easing: l,
    css: (P, z) => {
      var F = z * E, N = z * C, T = P + z * L, D = P + z * I;
      return `transform: ${c} translate(${F}px, ${N}px) scale(${T}, ${D});`;
    }
  };
}
function e1(t) {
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
function t1(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function n1(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function a1(t) {
  return { action: "remove", photos: [t.s] };
}
function r1(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function s1(t) {
  return t?.endsWith("-alone") ?? !1;
}
const o1 = 25;
function Ci(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Po(o) * a;
    s + tn + l > n && (r.push([]), s = -tn), r.at(-1).push(l), s += tn + l;
  }
  return r;
}
function Oi(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(Po)));
  const o = (d) => {
    const m = Ci(t, n, d).length;
    return m * d + tn * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < o1 && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = Ci(t, n, r), i = (d) => d.reduce((m, h) => m + h, 0) + tn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - tn * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let h = c;
    return d.map((g) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + m * (r + tn)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return h += g + tn, k;
    });
  });
}
function Li(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function l1(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Go = (t) => {
  var n = i1();
  x(t, n);
};
var i1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), c1 = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), u1 = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), d1 = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), f1 = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), v1 = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), h1 = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), g1 = /* @__PURE__ */ R("<div><!> <!></div>"), p1 = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), m1 = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), _1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), b1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), w1 = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), y1 = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function x1(t, n) {
  xt(n, !0);
  const a = (pe, qe = Ct, at = Ct, yt = Ct) => {
    var Vt = c1(), Wt = Ve(Vt), Ht = p(Wt, 2);
    let qt;
    H(
      (vn, Pn, Kn) => {
        he(Wt, "src", vn), he(Wt, "decoding", sn && !yt() ? "async" : "sync"), he(Ht, "src", Pn), he(Ht, "decoding", e(Q) >= 0 ? "sync" : "async"), qt = We(Ht, 1, "svelte-5g1i2z", null, qt, Kn);
      },
      [
        () => Sr(qe().s),
        () => uo(qe().s, Math.max(at().w, at().h) * devicePixelRatio),
        () => ({ loaded: e(K).has(qe().id) })
      ]
    ), wt("load", Ht, () => y(K, new Set(e(K)).add(qe().id), !0)), x(pe, Vt);
  };
  let r = le(n, "frames", 19, () => []), s = le(n, "cover", 3, null), o = le(n, "origin", 3, null), l = le(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = le(n, "caption", 3, async () => null), c = le(n, "onsameday", 3, null), u = le(n, "name", 3, null), d = le(n, "onfix", 3, () => {
  }), m = le(n, "fixing", 3, !1), h = le(n, "still", 3, !1), g = le(n, "back", 3, !1), k = le(n, "forward", 3, !1), _ = le(n, "onstep", 3, () => {
  }), w = le(n, "onreveal", 3, null), S = le(n, "onclose", 3, () => {
  }), E = /* @__PURE__ */ ee(At(document.documentElement.clientWidth)), C = /* @__PURE__ */ ee(At(document.documentElement.clientHeight));
  const L = 84, I = 44, P = /* @__PURE__ */ W(() => e(E) < 640), z = /* @__PURE__ */ W(() => e(P) ? 64 : 28), F = /* @__PURE__ */ W(() => e(P) ? 12 : 72), N = /* @__PURE__ */ W(() => r().length > 1), T = /* @__PURE__ */ W(() => e(N) ? `${r().length} photos in this stack` : "One photo"), D = /* @__PURE__ */ W(() => r().findIndex((pe) => pe.id === s()));
  let j = /* @__PURE__ */ ee(null), K = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Set()));
  const Y = /* @__PURE__ */ W(() => Math.max(0, e(E) - e(F) * 2)), fe = /* @__PURE__ */ W(() => Math.max(0, e(C) - e(z) - L)), ie = /* @__PURE__ */ W(() => Oi(r(), e(Y), e(fe)));
  let ae = /* @__PURE__ */ ee(null);
  const Q = /* @__PURE__ */ W(() => l1(r(), e(ae))), Se = /* @__PURE__ */ W(() => e(ie).map((pe, qe) => qe === e(Q) ? Oi([r()[qe]], e(Y), e(fe))[0] : pe)), se = /* @__PURE__ */ W(() => e(Q) >= 0 ? `${e(Q) + 1} of ${r().length}` : `${r().length} photos`), ce = /* @__PURE__ */ W(() => r()[e(Q) >= 0 ? e(Q) : Math.max(0, e(D))]);
  function ne(pe, qe, at) {
    const yt = pe.id === s() || at === e(Q) ? o() : l().get(pe.id);
    return yt ? Li(
      {
        x: yt.left - e(F),
        y: yt.top - e(Te) - e(z),
        w: yt.width,
        h: yt.height
      },
      qe
    ) : null;
  }
  let te = window.scrollY, Te = /* @__PURE__ */ ee(0);
  Rt(() => {
    o(), te = window.scrollY;
  });
  let Re = /* @__PURE__ */ ee(null);
  const xe = /* @__PURE__ */ W(() => e(ce)?.id);
  Rt(() => {
    const pe = e(xe);
    let qe = !0;
    const at = setTimeout(
      async () => {
        const yt = await i()(pe);
        qe && y(Re, yt, !0);
      },
      90
    );
    return () => {
      qe = !1, clearTimeout(at);
    };
  });
  const Ee = 220, Pe = 110, Ue = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ge = /* @__PURE__ */ ee(null), Ae = null, X = 0;
  const ve = (pe) => e(j)?.querySelectorAll(".frame")[pe];
  function He() {
    Ae?.cancel(), Ae = null, y(ge, null);
  }
  async function Xe(pe, qe) {
    const at = e(j).querySelector(".frames").getBoundingClientRect(), yt = ve(pe).getBoundingClientRect();
    if (He(), y(ae, qe, !0), Ue() || (y(ge, r()[pe].id, !0), await qa(), !e(
      j
      // closed meanwhile
    ))) return;
    const Vt = {
      x: yt.left - at.left,
      y: yt.top - at.top,
      w: yt.width,
      h: yt.height
    }, Wt = ve(pe)?.animate({ transform: [Li(Vt, e(Se)[pe]) ?? "none", "none"] }, {
      duration: Ee,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Wt) return He();
    Ae = Wt, Wt.onfinish = () => Ae === Wt && He();
  }
  let Ke = !1;
  function je(pe, qe) {
    e(ue) || (Ke = qe, Xe(pe, { id: r()[pe].id, at: pe }), e(j).focus({ preventScroll: !0 }));
  }
  async function rt() {
    const pe = e(Q);
    await Xe(pe, null), Ke && e(j) && ve(pe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Qe(pe) {
    const qe = e(Q) + pe;
    qe < 0 || qe >= r().length || (He(), y(ae, { id: r()[qe].id, at: qe }, !0));
  }
  Rt(() => {
    e(Q), r().length < 2 && y(ae, null), qa().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const $e = 1600;
  let it = /* @__PURE__ */ ee(!1), mt = 0;
  function Fe() {
    y(it, !1), clearTimeout(mt), mt = setTimeout(() => y(it, !0), $e);
  }
  const Ge = 220;
  let ue = /* @__PURE__ */ ee(!1), de = 0;
  function ke() {
    e(ue) || (He(), y(Te, window.scrollY - te), y(ue, !0), de = setTimeout(S(), Ge));
  }
  function Me(pe, qe = !1) {
    if (e(ue)) return;
    if (e(Q) < 0) {
      _()(pe, qe);
      return;
    }
    const at = performance.now();
    qe && at - X < Pe || (X = at, Qe(pe));
  }
  function ct(pe) {
    const qe = [...e(j).querySelectorAll("button:not(:disabled)")].filter((Vt) => Vt.checkVisibility({ visibilityProperty: !0 })), at = qe.indexOf(document.activeElement), yt = at >= 0 || document.activeElement === e(j);
    (pe.shiftKey ? at > 0 : yt && at < qe.length - 1) || (pe.preventDefault(), qe.at(pe.shiftKey ? -1 : 0)?.focus());
  }
  function dt(pe) {
    if (!(pe.altKey || pe.ctrlKey || pe.metaKey)) {
      if (pe.key === "Tab") {
        ct(pe);
        return;
      }
      if (pe.key === "Escape") {
        e(Q) >= 0 && !e(ue) ? rt() : ke();
        return;
      }
      if ((pe.key === "Enter" || pe.key === " ") && pe.target === e(j)) {
        if (pe.preventDefault(), pe.repeat || !e(N)) return;
        e(Q) >= 0 ? rt() : je(Math.max(0, e(D)), !1);
        return;
      }
      pe.key !== "ArrowLeft" && pe.key !== "ArrowRight" || (pe.preventDefault(), Me(pe.key === "ArrowLeft" ? -1 : 1, pe.repeat));
    }
  }
  function St(pe) {
    pe.button !== 0 || !e(j).contains(pe.target) || pe.target.closest(".frame, .lane, .actions") || ke();
  }
  cn(() => (e(j)?.focus(), Fe(), () => {
    Ae?.cancel(), clearTimeout(mt), clearTimeout(de);
  }));
  var G = y1();
  wt("keydown", Gt, dt), wt("pointerdown", Gt, St), wt("pointermove", Gt, Fe);
  let oe;
  Ot(G, "", {}, { "--leave": "220ms" });
  var ze = v(G);
  let Ce, ot;
  pt(ze, 31, r, (pe) => pe.id, (pe, qe, at) => {
    var yt = g1();
    let Vt, Wt;
    var Ht = v(yt);
    {
      var qt = (_n) => {
        var hn = u1(), na = v(hn);
        a(na, () => e(qe), () => e(Se)[e(at)], () => e(at) === e(D)), H(() => he(hn, "aria-label", e(at) === e(Q) ? "Back to the whole stack" : `Enlarge photo ${e(at) + 1} of ${r().length}${e(at) === e(D) ? ", the cover" : ""}`)), Z("click", hn, (aa) => e(at) === e(Q) ? rt() : je(e(at), aa.detail === 0)), x(_n, hn);
      }, vn = (_n) => {
        var hn = d1(), na = v(hn);
        a(na, () => e(qe), () => e(Se)[e(at)], () => !0), x(_n, hn);
      };
      V(Ht, (_n) => {
        e(N) ? _n(qt) : _n(vn, -1);
      });
    }
    var Pn = p(Ht, 2);
    {
      var Kn = (_n) => {
        var hn = h1();
        let na;
        var aa = v(hn);
        {
          var Pa = (Gn) => {
            var Sn = f1(), Ne = v(Sn);
            Go(Ne), x(Gn, Sn);
          }, kn = (Gn) => {
            var Sn = v1(), Ne = v(Sn);
            Go(Ne), Z("click", Sn, () => d()("cover", e(qe))), x(Gn, Sn);
          };
          V(aa, (Gn) => {
            e(at) === e(D) ? Gn(Pa) : Gn(kn, -1);
          });
        }
        var Ua = p(aa, 2);
        H(() => na = We(hn, 1, "tools svelte-5g1i2z", null, na, {
          small: e(Se)[e(at)].w < 264,
          tiny: e(Se)[e(at)].w < 130
        })), Z("click", Ua, () => d()("remove", e(qe))), x(_n, hn);
      };
      V(Pn, (_n) => {
        e(N) && u() && _n(Kn);
      });
    }
    H(
      (_n, hn) => {
        Vt = We(yt, 1, "frame svelte-5g1i2z", null, Vt, _n), Wt = Ot(yt, "", Wt, hn);
      },
      [
        () => ({
          cover: e(at) === e(D),
          large: e(at) === e(Q),
          top: e(qe).id === e(ge),
          flies: e(at) === e(D) || l().has(e(qe).id) || e(ue) && e(at) === e(Q)
        }),
        () => ({
          left: `${e(Se)[e(at)].x ?? ""}px`,
          top: `${e(Se)[e(at)].y ?? ""}px`,
          width: `${e(Se)[e(at)].w ?? ""}px`,
          height: `${e(Se)[e(at)].h ?? ""}px`,
          "--flight": ne(e(qe), e(Se)[e(at)], e(at))
        })
      ]
    ), yf(yt, () => $p, () => ({ duration: e(Q) >= 0 || Ue() ? 0 : 220 })), x(pe, yt);
  });
  var ut = p(ze, 2);
  let Ie;
  var U = v(ut);
  {
    var _e = (pe) => {
      var qe = p1(), at = v(qe);
      H(() => q(at, e(se))), x(pe, qe);
    };
    V(U, (pe) => {
      e(N) && pe(_e);
    });
  }
  var Le = p(U, 2), re = v(Le), me = p(Le, 2);
  {
    var ye = (pe) => {
      var qe = m1(), at = Ve(qe);
      let yt;
      var Vt = v(at);
      Go(Vt);
      var Wt = p(Vt, 1, !0), Ht = p(at, 2), qt = v(Ht);
      H(() => {
        yt = We(at, 1, "crown svelte-5g1i2z", null, yt, { on: e(Q) === e(D) }), he(at, "aria-disabled", e(Q) === e(D)), q(Wt, e(Q) === e(D) ? "Cover" : "Make cover"), q(qt, e(P) ? "Take out" : "Take out of stack");
      }), Z("click", at, () => e(Q) !== e(D) && d()("cover", e(ce))), Z("click", Ht, () => d()("remove", e(ce))), x(pe, qe);
    }, J = (pe) => {
      var qe = _1(), at = p(v(qe)), yt = v(at);
      H(
        (Vt) => {
          qe.disabled = !e(Re)?.day, q(yt, Vt);
        },
        [() => e(Re)?.day ? gt(e(Re).count) : ""]
      ), Z("click", qe, () => c()(s())), x(pe, qe);
    };
    V(me, (pe) => {
      e(Q) >= 0 && u() ? pe(ye) : c() && pe(J, 1);
    });
  }
  var we = p(me, 2);
  {
    var et = (pe) => {
      var qe = b1();
      H(() => he(qe, "title", e(N) && e(Q) < 0 ? "Show the cover in its folder" : null)), Z("click", qe, () => w()(e(ce))), x(pe, qe);
    };
    V(we, (pe) => {
      w() && !(e(P) && e(Q) >= 0) && pe(et);
    });
  }
  var st = p(we, 2);
  {
    var lt = (pe) => {
      var qe = w1(), at = v(qe);
      H(() => q(at, e(N) ? "Reset stack" : "Put back in stack")), Z("click", qe, () => d()("reset")), x(pe, qe);
    }, Be = /* @__PURE__ */ W(() => e(Q) < 0 && u() && (e(N) || s1(u())));
    V(st, (pe) => {
      e(Be) && pe(lt);
    });
  }
  nn(ut, (pe) => an?.(pe));
  var Ye = p(ut, 2);
  let tt, Ze;
  var ft = v(Ye);
  nn(ft, (pe) => an?.(pe));
  var _t = p(Ye, 2);
  let vt, ht;
  var It = v(_t);
  nn(It, (pe) => an?.(pe));
  var Dt = p(_t, 2);
  let Nt;
  var jt = v(Dt);
  nn(jt, (pe) => an?.(pe)), mn(G, (pe) => y(j, pe), () => e(j)), H(
    (pe) => {
      oe = We(G, 1, "glass pane svelte-5g1i2z", null, oe, {
        resting: e(it),
        leaving: e(ue),
        still: h(),
        fixing: m()
      }), he(G, "aria-label", e(T)), Ce = We(ze, 1, "frames svelte-5g1i2z", null, Ce, { one: e(Q) >= 0, moving: e(ge) !== null }), ot = Ot(ze, "", ot, { inset: `${e(z) ?? ""}px ${e(F) ?? ""}px 84px` }), Ie = We(ut, 1, "glass actions svelte-5g1i2z", null, Ie, { narrow: e(P) }), q(re, pe), tt = We(Ye, 1, "lane svelte-5g1i2z", null, tt, { narrow: e(P) }), Ze = Ot(Ye, "", Ze, {
        width: "44px",
        left: `${(e(P) ? e(F) : (e(F) - I) / 2) ?? ""}px`
      }), he(ft, "title", `${e(Q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(ft, "aria-label", e(Q) >= 0 ? "Previous in this stack" : "Previous"), ft.disabled = e(Q) >= 0 ? e(Q) === 0 : !g(), vt = We(_t, 1, "lane svelte-5g1i2z", null, vt, { narrow: e(P) }), ht = Ot(_t, "", ht, {
        width: "44px",
        right: `${(e(P) ? e(F) : (e(F) - I) / 2) ?? ""}px`
      }), he(It, "title", `${e(Q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(It, "aria-label", e(Q) >= 0 ? "Next in this stack" : "Next"), It.disabled = e(Q) >= 0 ? e(Q) === r().length - 1 : !k(), Nt = Ot(Dt, "", Nt, {
        width: "44px",
        right: `${(e(P) ? e(F) : (e(F) - I) / 2) ?? ""}px`
      }), he(jt, "title", e(Q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(Re)?.day ? Sa(e(Re).day, e(P) ? "short" : "long") : ""
    ]
  ), Z("click", ft, () => Me(-1)), Z("click", It, () => Me(1)), Z("click", jt, ke), Ya(G, "clientWidth", (pe) => y(E, pe)), Ya(G, "clientHeight", (pe) => y(C, pe)), x(t, G), kt();
}
Pt(["click"]);
var k1 = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), S1 = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), M1 = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), E1 = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function T1(t, n) {
  xt(n, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    y(r, !0), y(s, null);
    try {
      y(a, await Lt.probe(), !0);
    } catch (h) {
      y(s, String(h), !0);
    } finally {
      y(r, !1);
    }
  }
  var l = E1(), i = v(l), c = v(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = k1(), k = v(g);
      H(() => q(k, e(s))), x(h, g);
    }, m = (h) => {
      var g = Tn(), k = Ve(g);
      {
        var _ = (S) => {
          var E = S1(), C = v(E);
          H(
            (L) => q(C, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${L ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), x(S, E);
        }, w = (S) => {
          var E = M1(), C = v(E), L = v(C), I = p(C, 2), P = v(I);
          H(
            (z) => {
              q(L, z), q(P, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), x(S, E);
        };
        V(k, (S) => {
          e(a).worklist === 0 ? S(_) : S(w, -1);
        });
      }
      x(h, g);
    };
    V(u, (h) => {
      e(s) ? h(d) : e(a) && h(m, 1);
    });
  }
  H(() => {
    i.disabled = e(r), q(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), x(t, l), kt();
}
Pt(["click"]);
var A1 = /* @__PURE__ */ R("<button> </button>"), R1 = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), P1 = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), z1 = /* @__PURE__ */ Rn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), C1 = /* @__PURE__ */ Rn('<path d="m4 4 8 8M12 4l-8 8"></path>'), O1 = /* @__PURE__ */ Rn('<circle cx="8" cy="8"></circle>'), L1 = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), N1 = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), I1 = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), D1 = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function F1(t, n) {
  xt(n, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null);
  const c = /* @__PURE__ */ W(() => e(r)?.state === "running"), u = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((te) => te.state === "failed"));
  Rt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const te = await Lt.rebuildStatus();
      y(r, te, !0), y(o, null), te.state === "done" && te.started_at !== e(i) && (y(i, te.started_at, !0), n.oncomplete?.());
    } catch (te) {
      y(o, String(te), !0);
    }
  }
  cn(() => {
    m();
  }), Rt(() => {
    if (!e(c)) return;
    const te = setInterval(m, 700);
    return () => clearInterval(te);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(r, await Lt.rebuild(), !0);
    } catch (te) {
      y(o, String(te), !0);
    }
  }
  var g = D1(), k = Ve(g), _ = v(k), w = v(_), S = p(_, 2);
  {
    var E = (te) => {
      var Te = A1();
      let Re;
      var xe = v(Te);
      H(() => {
        Re = We(Te, 1, "link svelte-1xjbga", null, Re, { bad: e(r).state === "failed" }), q(xe, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", Te, () => y(s, !0)), x(te, Te);
    };
    V(S, (te) => {
      e(r) && e(r).state !== "idle" && te(E);
    });
  }
  var C = p(k, 2), L = v(C), I = v(L), P = v(I), z = p(I, 2);
  {
    var F = (te) => {
      var Te = R1(), Re = v(Te);
      H(() => q(Re, e(o))), x(te, Te);
    };
    V(z, (te) => {
      e(o) && te(F);
    });
  }
  var N = p(z, 2), T = v(N);
  {
    var D = (te) => {
      var Te = Ut();
      H(() => q(Te, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(te, Te);
    }, j = (te) => {
      var Te = Ut("The grid now matches your rules.");
      x(te, Te);
    }, K = (te) => {
      var Te = Ut("This can take a few minutes. You can close this and it carries on.");
      x(te, Te);
    };
    V(T, (te) => {
      e(r)?.state === "failed" ? te(D) : e(r)?.state === "done" ? te(j, 1) : e(c) && te(K, 2);
    });
  }
  var Y = p(N, 2);
  {
    var fe = (te) => {
      var Te = P1(), Re = v(Te);
      H(() => q(Re, e(r).error)), x(te, Te);
    };
    V(Y, (te) => {
      e(r)?.state === "failed" && te(fe);
    });
  }
  var ie = p(Y, 2);
  pt(ie, 21, () => e(r)?.steps ?? [], Zn, (te, Te) => {
    var Re = N1(), xe = v(Re), Ee = v(xe), Pe = v(Ee);
    {
      var Ue = ($e) => {
        var it = z1();
        x($e, it);
      }, ge = ($e) => {
        var it = C1();
        x($e, it);
      }, Ae = ($e) => {
        var it = O1();
        H(() => he(it, "r", e(Te).state === "running" ? 4 : 2)), x($e, it);
      };
      V(Pe, ($e) => {
        e(Te).state === "done" ? $e(Ue) : e(Te).state === "failed" ? $e(ge, 1) : $e(Ae, -1);
      });
    }
    var X = p(xe, 2), ve = v(X), He = p(ve), Xe = v(He), Ke = p(X, 2), je = v(Ke), rt = p(Ke, 2);
    {
      var Qe = ($e) => {
        var it = L1(), mt = p(v(it), 2), Fe = v(mt);
        H(
          (Ge) => {
            it.open = e(Te).state === "failed", q(Fe, Ge);
          },
          [() => e(Te).log.join(`
`)]
        ), x($e, it);
      };
      V(rt, ($e) => {
        e(Te).log.length && $e(Qe);
      });
    }
    H(() => {
      We(Re, 1, Eo(e(Te).state), "svelte-1xjbga"), q(ve, a[e(Te).name] ?? e(Te).name), q(Xe, `, ${e(Te).state ?? ""}`), q(je, e(Te).seconds === null ? "" : e(Te).seconds + " s");
    }), x(te, Re);
  });
  var ae = p(ie, 2);
  {
    var Q = (te) => {
      var Te = I1(), Re = p(v(Te), 6), xe = v(Re);
      H(() => q(xe, `python -m photolib.restore_state ${e(u) ?? ""}`)), x(te, Te);
    };
    V(ae, (te) => {
      e(u) && te(Q);
    });
  }
  var Se = p(ae, 2), se = v(Se), ce = v(se), ne = p(se, 2);
  Ml(ne), mn(C, (te) => y(l, te), () => e(l)), H(() => {
    _.disabled = e(c), q(w, e(c) ? "Applying…" : "Apply to grid"), q(P, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), q(ce, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", _, h), wt("close", C, () => y(s, !1)), Z("click", C, (te) => te.target === e(l) && y(s, !1)), Z("click", ne, () => y(s, !1)), x(t, g), kt();
}
Pt(["click"]);
var j1 = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ni = /* @__PURE__ */ R("<option> </option>"), B1 = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), H1 = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function q1(t, n) {
  xt(n, !0);
  let a = le(n, "candidate", 3, null), r = le(n, "saving", 3, !1), s = le(n, "counts", 3, null), o = le(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const L = s().candidate_excluded_paths - s().excluded_paths, I = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!L) return "Changes nothing with your current rules.";
    const P = `${gt(Math.abs(L))} ${Math.abs(L) === 1 ? "file" : "files"} (${I})`;
    return L > 0 ? `Excludes ${P} more.` : `Brings back ${P}.`;
  });
  function _(L, I) {
    const P = { ...a(), [L]: I };
    if (L === "column") {
      const z = i[I] ?? ["="];
      z.includes(P.op) || (P.op = z[0]), P.value = d.has(I) ? 0 : "";
    }
    L === "op" && I === "is null" && (P.value = null), L === "value" && d.has(P.column) && (P.value = Number(I) || 0), n.onedit(P);
  }
  var w = Tn(), S = Ve(w);
  {
    var E = (L) => {
      var I = j1(), P = v(I), z = v(P), F = p(P, 2);
      H((N) => q(z, `Showing ${N ?? ""}.`), [() => go(a()).toLowerCase()]), Z("click", F, function(...N) {
        n.onclear?.apply(this, N);
      }), x(L, I);
    }, C = (L) => {
      var I = H1(), P = v(I), z = v(P), F = v(z);
      F.value = F.__value = "exclude";
      var N = p(F);
      N.value = N.__value = "include";
      var T;
      Us(z);
      var D = p(z, 2);
      pt(D, 21, () => l, Zn, (ge, Ae) => {
        var X = Ni(), ve = v(X), He = {};
        H(() => {
          q(ve, c[e(Ae)]), He !== (He = e(Ae)) && (X.value = (X.__value = e(Ae)) ?? "");
        }), x(ge, X);
      });
      var j;
      Us(D);
      var K = p(D, 2);
      pt(K, 21, () => e(m), Zn, (ge, Ae) => {
        var X = Ni(), ve = v(X), He = {};
        H(() => {
          q(ve, u[e(Ae)]), He !== (He = e(Ae)) && (X.value = (X.__value = e(Ae)) ?? "");
        }), x(ge, X);
      });
      var Y;
      Us(K);
      var fe = p(K, 2);
      {
        var ie = (ge) => {
          var Ae = B1();
          H(() => wa(Ae, a().value ?? "")), Z("input", Ae, (X) => _("value", X.currentTarget.value)), x(ge, Ae);
        };
        V(fe, (ge) => {
          e(h) && ge(ie);
        });
      }
      var ae = p(fe, 2), Q = v(ae);
      Q.value = Q.__value = "end";
      var Se = p(Q);
      Se.value = Se.__value = "0";
      var se;
      Us(ae);
      var ce = p(P, 2), ne = v(ce), te = v(ne), Te = v(te), Re = p(te, 2), xe = v(Re), Ee = p(ne, 2), Pe = v(Ee), Ue = p(Ee, 2);
      H(
        (ge, Ae, X) => {
          T !== (T = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", ds(z, a().decision ?? "exclude")), j !== (j = a().column) && (D.value = (D.__value = a().column) ?? "", ds(D, a().column)), Y !== (Y = a().op) && (K.value = (K.__value = a().op) ?? "", ds(K, a().op)), se !== (se = ge) && (ae.value = (ae.__value = ge) ?? "", ds(ae, ge)), q(Te, e(k)), he(Re, "title", Ae), q(xe, X), Ee.disabled = r(), q(Pe, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => qh(a()),
          () => go(a())
        ]
      ), Z("change", z, (ge) => _("decision", ge.currentTarget.value)), Z("change", D, (ge) => _("column", ge.currentTarget.value)), Z("change", K, (ge) => _("op", ge.currentTarget.value)), Z("change", ae, (ge) => _("at", ge.currentTarget.value)), Z("click", Ee, function(...ge) {
        n.onconfirm?.apply(this, ge);
      }), Z("click", Ue, function(...ge) {
        n.onclear?.apply(this, ge);
      }), x(L, I);
    };
    V(S, (L) => {
      a() && n.screen.rule === !1 ? L(E) : a() && L(C, 1);
    });
  }
  x(t, w), kt();
}
Pt(["click", "change", "input"]);
var Y1 = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), U1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), W1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), K1 = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function G1(t, n) {
  xt(n, !0);
  let a = le(n, "rules", 19, () => []), r = le(n, "unmatched", 3, null), s = le(n, "busy", 3, !1);
  var o = K1(), l = v(o), i = p(v(l));
  {
    var c = (_) => {
      var w = Y1(), S = v(w);
      H(() => q(S, a().length)), x(_, w);
    };
    V(i, (_) => {
      a().length && _(c);
    });
  }
  var u = p(l, 2), d = v(u), m = p(u, 2), h = v(m);
  pt(h, 19, a, (_) => _.id, (_, w, S) => {
    var E = U1(), C = v(E), L = v(C), I = p(C, 2), P = v(I), z = p(I, 2);
    let F;
    var N = v(z), T = p(z, 2), D = v(T), j = p(T, 2), K = v(j), Y = p(K, 2), fe = p(Y, 2);
    H(
      (ie, ae, Q) => {
        q(L, e(S) + 1), he(I, "title", e(w).predicate), q(P, ie), F = We(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(w).decision === "exclude" }), q(N, e(w).decision === "exclude" ? "Exclude" : "Keep"), q(D, `${ae ?? ""} files · ${Q ?? ""}`), K.disabled = s() || e(S) === 0, he(K, "aria-label", `Move rule ${e(S) + 1} up`), Y.disabled = s() || e(S) === a().length - 1, he(Y, "aria-label", `Move rule ${e(S) + 1} down`), fe.disabled = s(), he(fe, "aria-label", `Delete rule ${e(S) + 1}`);
      },
      [
        () => go(e(w).term),
        () => gt(e(w).paths),
        () => In(e(w).bytes)
      ]
    ), Z("click", K, () => n.onmove(e(w), e(S) - 1)), Z("click", Y, () => n.onmove(e(w), e(S) + 1)), Z("click", fe, () => n.ondelete(e(w))), x(_, E);
  });
  var g = p(h, 2);
  {
    var k = (_) => {
      var w = W1(), S = p(v(w), 6), E = v(S);
      H((C, L) => q(E, `${C ?? ""} files · ${L ?? ""}`), [
        () => gt(r().paths),
        () => In(r().bytes)
      ]), x(_, w);
    };
    V(g, (_) => {
      r() && _(k);
    });
  }
  H(() => q(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(t, o), kt();
}
Pt(["click"]);
function _o(t) {
  return t.k ?? t.s;
}
function wr(t) {
  const n = t.m ?? [t];
  return {
    key: _o(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function V1(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || X1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function X1(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Ii(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function Vo(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function Z1(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function J1(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Cu(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Cu(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Q1(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return J1(t) + `
` + a;
}
function $1() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, m, h = null, g = !1, k = Hr) {
      (!(u === r && d === s && h === o && g === l && k === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = h, l = g, i = k), t = c, !(r <= 0) && (a = no(n, t, a, r, m, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = gn(n, c, c);
      return u ? xa(t, n[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[Ou(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = gn(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, m) => em({ rows: n, items: t, width: r, look: s }, c, u, d, m)
  };
}
function Ou(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function em({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ou(t, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, w(t[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, w(t[d].top + l));
  else return null;
  const h = Ma(t[d], n, a, r)[s - t[d].from], g = i ?? h.x + h.w / 2;
  if (m < 0 || m >= t.length) return { at: s, goal: g };
  const k = (S) => Math.max(S.x - g, g - S.x - S.w, 0);
  return { at: Ma(t[m], n, a, r).reduce(
    (S, E) => k(E) < k(S) ? E : S
  ).index, goal: g };
  function w(S) {
    return gn(t, S, S)[0];
  }
}
function tm(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: _, top: w }, S) => {
    if (!_) return;
    const E = _.slice(0, 4);
    s.at(-1)?.year !== E && s.push({ year: E, held: [] }), s.at(-1).held.push({ day: _, top: w, end: Math.max(w, Math.min(n, t[S + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const m = d ? s.find((_) => _.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((_) => {
    const w = { year: _.year, y: g, tall: u + (_ === m ? 12 * c : 0), slots: Array(12).fill(null) }, S = _ === m ? c : Math.max(0, u - c) / 12;
    for (const E of _.held) {
      const C = Number(E.day.slice(5, 7)) - 1, L = l ? 11 - C : C;
      w.slots[L] = { ...E, y: g + c + L * S, tall: S };
    }
    return g += w.tall, w;
  }), pitch: c, named: d, newest: l };
}
function Xo({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var nm = /* @__PURE__ */ R("<b> </b>"), am = /* @__PURE__ */ R("<div><span> </span> <!></div>"), rm = /* @__PURE__ */ R('<div role="presentation" aria-hidden="true"></div>');
function sm(t, n) {
  xt(n, !0);
  let a = le(n, "months", 19, () => []), r = le(n, "hidden", 3, !1);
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
  const m = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ W(() => tm(a(), e(m), e(l), e(d))), g = /* @__PURE__ */ W(() => e(h).rungs), k = /* @__PURE__ */ W(() => e(i) === null || !e(g).length ? null : Xo(e(h), e(i))), _ = /* @__PURE__ */ W(() => {
    const D = Array.from({ length: 12 }, (j, K) => qf(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? D.reverse() : D;
  });
  Rt(() => {
    const D = e(o)?.slice(0, 4);
    if (e(c) || !D) return;
    const j = setTimeout(() => y(d, D, !0), s);
    return () => clearTimeout(j);
  });
  let w = null;
  Rt(() => {
    r() || !a().length || (w = null, en(E));
  });
  function S({ day: D, top: j }) {
    window.scrollTo(0, j), w = { day: D, y: window.scrollY }, E();
  }
  function E() {
    w?.y !== window.scrollY && (w = null);
    const D = w ? w.day : n.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && y(o, D, !0), e(o) && y(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Rt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), cn(() => (window.addEventListener("scroll", E, { passive: !0 }), () => window.removeEventListener("scroll", E)));
  const C = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function L(D) {
    D.button !== 0 || !e(g).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), y(c, !0), y(i, C(D), !0), S(Xo(e(h), e(i))));
  }
  function I(D) {
    const j = e(i);
    y(i, C(D), !0), e(c) && e(i) !== j && S(Xo(e(h), e(i)));
  }
  function P(D) {
    y(c, !1), y(i, null), D.pointerType !== "mouse" && y(u, !1);
  }
  function z() {
    e(c) || (y(u, !1), y(i, null));
  }
  var F = rm();
  let N, T;
  pt(F, 21, () => a().length > 1 ? e(g) : [], (D) => D.year, (D, j) => {
    const K = /* @__PURE__ */ W(() => e(o)?.startsWith(e(j).year));
    var Y = am();
    let fe, ie;
    var ae = v(Y);
    let Q;
    var Se = v(ae), se = p(ae, 2);
    pt(se, 17, () => e(j).slots, Zn, (ce, ne, te) => {
      var Te = nm();
      let Re;
      Ot(Te, "", {}, { "--slot": te + 1 });
      var xe = v(Te);
      H(
        (Ee) => {
          Re = We(Te, 1, "svelte-13u5rpl", null, Re, Ee), q(xe, e(ne) ? e(_)[te] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(K) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(k)?.day
          })
        ]
      ), x(ce, Te);
    }), H(
      (ce, ne) => {
        fe = We(Y, 1, "rung svelte-13u5rpl", null, fe, { open: e(h).named && e(j).year === e(d) }), ie = Ot(Y, "", ie, { "--y": `${e(j).y ?? ""}px` }), Q = We(ae, 1, "svelte-13u5rpl", null, Q, ce), q(Se, ne);
      },
      [
        () => ({
          here: e(K),
          aim: e(k)?.day.startsWith(e(j).year)
        }),
        () => e(j).year.slice(2)
      ]
    ), x(D, Y);
  }), H(() => {
    N = We(F, 1, "edge svelte-13u5rpl", null, N, { using: e(u) }), he(F, "hidden", r()), T = Ot(F, "", T, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), wt("pointerenter", F, () => y(u, !0)), Z("pointerdown", F, L), Z("pointermove", F, I), Z("pointerup", F, P), wt("pointercancel", F, P), wt("pointerleave", F, z), Ya(F, "clientHeight", (D) => y(l, D)), x(t, F), kt();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const $a = 640, om = $a * $a / 2, pa = 32, Di = 24, Fi = 8, lm = 3, im = 15e3, cm = 2, um = 4, dm = 80;
function fm(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), _ = 0, w = 0, S = 0, E = 0, C = !1, L = !1;
  function I(j) {
    if (!L) {
      m = j.slice(0, pa * (C ? s.length : Di)), h = new Set(m);
      for (let K = m.length - 1; K >= 0; K--) {
        const Y = o.get(m[K]);
        Y !== void 0 && (o.delete(m[K]), o.set(m[K], Y));
      }
      P();
    }
  }
  function P() {
    const j = performance.now();
    for (; !L && S < lm && u.length < Fi * 2; ) {
      const K = [];
      for (const Y of m)
        if (!(o.has(Y) || i.has(Y) || j - (c.get(Y) ?? -1 / 0) < im) && K.push(Y) === Fi)
          break;
      if (!K.length) return;
      for (const Y of K) i.add(Y);
      z(K);
    }
  }
  async function z(j) {
    S++;
    try {
      const K = await fetch("/g?l=" + j.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const Y = new Uint8Array(await K.arrayBuffer());
      let fe = j.length;
      j.forEach((ie, ae) => {
        if (Y[ae] !== 1) {
          c.set(ie, performance.now()), i.delete(ie);
          return;
        }
        u.push({ hash: ie, data: Y.subarray(fe, fe += om) });
      });
    } catch {
      for (const K of j)
        c.set(K, performance.now()), i.delete(K);
    }
    S--, !L && (u.length && !E && (E = requestAnimationFrame(T)), P());
  }
  function F() {
    for (; !C; ) N();
    if (l.length) return l.pop();
    for (const [j, K] of o)
      if (!(h.has(j) || g.has(j)))
        return o.delete(j), K;
    return null;
  }
  function N() {
    const j = t.createTexture();
    if (t.bindTexture(r, j), t.texStorage3D(r, 1, n, $a, $a, pa), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(j), C = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const K = s.push(j) * pa - pa;
    for (let Y = pa - 1; Y >= 0; Y--) l.push(K + Y);
    C = s.length === Di;
  }
  function T() {
    if (E = 0, L) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const j = performance.now() + 2;
    for (; u.length && d.length < um && performance.now() < j; ) {
      for (let K = 0; K < cm && u.length; ) {
        const { hash: Y, data: fe } = u.shift();
        if (i.delete(Y), !h.has(Y)) continue;
        const ie = F();
        if (ie === null) {
          c.set(Y, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(ie / pa)]), t.compressedTexSubImage3D(r, 0, 0, 0, ie % pa, $a, $a, 1, n, fe), o.set(Y, ie), k.add(Y), K++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (E = requestAnimationFrame(T)), k.size && !w && (w = setTimeout(D, Math.max(0, _ + dm - performance.now()))), P();
  }
  function D() {
    w = 0, _ = performance.now();
    const j = k;
    k = /* @__PURE__ */ new Set(), a(j);
  }
  return {
    SIDE: $a,
    want: I,
    /** Where a photograph's is, or null. */
    find(j) {
      const K = o.get(j);
      return K === void 0 ? null : { texture: s[Math.floor(K / pa)], layer: K % pa };
    },
    /** These stay where they are until something else is pinned. */
    pin(j) {
      g = j;
    },
    stop() {
      L = !0, cancelAnimationFrame(E), clearTimeout(w), u.length = 0, o.clear();
    }
  };
}
const Da = 256, ji = Da * Da / 2, vm = 0.9, yr = 256, hm = 128, gm = 64, Bi = 2, pm = 2, mm = 5e3, _m = 8, bm = 16, wm = 4, ym = 5, Hi = 1, qi = [4, 4, 4, 4, 3, 2], Zo = 21, Zl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, xm = 12, km = `#version 300 es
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
}`, Sm = `#version 300 es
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
function wl(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Yi(t, n, { x: a, y: r, w: s, h: o }) {
  return Gl(t, n, s, o).map(({ rest: l }) => {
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
const yl = (t) => t > Da * vm;
function Mm(t, n, a, r, s) {
  const o = s ? a - n * (1 + Hi) : n * Hi;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function Em(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, km], [t.FRAGMENT_SHADER, Sm]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function Tm(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Em(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [];
  let g = 0, k = !1, _ = !1;
  r.useProgram(o);
  const w = (Fe) => r.getUniformLocation(o, Fe), S = w("size"), E = w("from"), C = w("to"), L = w("turn"), I = w("spread"), P = w("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Fe of qi.keys())
    r.enableVertexAttribArray(Fe), r.vertexAttribDivisor(Fe, 1);
  r.enable(r.BLEND);
  const F = fm(r, l, (Fe) => {
    for (const Ge of Fe) Pe.has(Ge) && (ge = !0);
    ge && n.arrived();
  }), N = [];
  let T = 0, D = !1, j = 0, K = 0;
  function Y() {
    for (; !_ && !k && !D && T < Bi && T + N.length < Bi + pm; ) {
      const Fe = n.next(gm);
      if (!Fe.length) break;
      for (const Ge of Fe) d.add(Ge);
      ie(Fe);
    }
    _ || T || N.length || (m.size && !k && !K && j < _m && (K = setTimeout(fe, mm * 2 ** Math.min(j++, 4))), n.idle());
  }
  function fe() {
    clearTimeout(K), K = 0, D = !1;
    for (const Fe of m) d.delete(Fe);
    m.clear(), Y();
  }
  async function ie(Fe) {
    T++;
    try {
      const Ge = await fetch("/g?s=" + Fe.join("."));
      if (!Ge.ok) throw new Error(String(Ge.status));
      const ue = new Uint8Array(await Ge.arrayBuffer()), de = Fe.filter((ke, Me) => ue[Me] === 1);
      de.length && (N.push({ hashes: de, data: ue.subarray(Fe.length) }), j = 0), Fe.forEach((ke, Me) => ue[Me] === 1 || m.add(ke));
    } catch {
      for (const Ge of Fe) m.add(Ge);
      D = !0;
    }
    T--, !_ && (N.length && Se(), Y());
  }
  const ae = [];
  let Q = 0;
  function Se() {
    !Q && !_ && (Q = requestAnimationFrame(se));
  }
  function se() {
    if (Q = 0, _) return;
    for (; ae.length && r.getSyncParameter(ae[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(ae.shift());
    const Fe = performance.now() + 2;
    let Ge = !1;
    for (; N.length && !k && ae.length < wm && performance.now() < Fe; ) {
      const ue = N[0], de = g % yr;
      if (de === 0 && !ce()) break;
      const ke = Math.min(bm, ue.hashes.length, yr - de);
      r.bindTexture(i, h[Math.floor(g / yr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        de,
        Da,
        Da,
        ke,
        l,
        ue.data.subarray(0, ke * ji)
      );
      for (const Me of ue.hashes.splice(0, ke))
        u.set(Me, g++), Ee.has(Me) && (ge = !0);
      ue.data = ue.data.subarray(ke * ji), ue.hashes.length || N.shift(), ae.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ge = !0;
    }
    k && (N.length = 0), Ge && n.arrived(), N.length && Se(), Y();
  }
  function ce() {
    if (h.length >= hm)
      return k = !0, !1;
    const Fe = r.createTexture();
    return r.bindTexture(i, Fe), r.texStorage3D(i, 1, l, Da, Da, yr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Fe), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Fe), !0);
  }
  let ne = 0, te = 0, Te = 0, Re = 0, xe = !0;
  const Ee = /* @__PURE__ */ new Set(), Pe = /* @__PURE__ */ new Set();
  let Ue = /* @__PURE__ */ new Set(), ge = !1, Ae = "";
  function X() {
    const Fe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Fe === Ae && !xe) return !1;
    Ae = Fe;
    const { rim: Ge, ink: ue, drops: de, shine: ke, dim: Me } = Zl[Ae];
    return r.uniform1f(w("px"), Re), r.uniform4fv(w("rim"), Ge), r.uniform3fv(w("shadow"), ue), r.uniform3fv(w("drops"), de), r.uniform1f(w("shine"), ke), r.uniform1f(w("dim"), Me), !0;
  }
  function ve(Fe, Ge, ue) {
    Ge === te && Fe === Te && ue === Re || (te = Ge, Te = Fe, Re = ue, a.width = Math.round(Fe * ue), a.height = Math.round(Ge * ue), a.style.width = Fe + "px", a.style.height = Ge + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(S, a.width, a.height), xe = !0);
  }
  function He({ rows: Fe, items: Ge, width: ue, look: de, top: ke, upward: Me, vh: ct, whole: dt, between: St }) {
    if (_ || ue <= 0) return;
    const G = window.devicePixelRatio || 1, oe = Math.min(ct * ym, Math.ceil(dt), Math.floor(c / G));
    if (a.hidden = oe <= 0, a.hidden) return;
    ve(ue, oe, G), X() && (xe = !0);
    const ze = Mm(ke, ct, te, dt, Me), Ce = ke - ne < ct * (Me ? 2 : 0.25) && ne > 0 || ne + te - ke - ct < ct * (Me ? 0.25 : 2) && ne + te < dt;
    if (!xe && (!Ce || ze === ne)) return;
    xe = !1, ne = ze, a.style.transform = "translateY(" + ne + "px)";
    const ot = [], ut = St(ne, ne + te);
    for (let U = ut ? ut[0] : 0; ut && U <= ut[1]; U++) {
      const { top: _e, height: Le } = Fe[U];
      for (const { index: re, x: me, w: ye, dy: J } of Ma(Fe[U], Ge, ue, de)) {
        const we = { x: me, y: _e + J, w: ye, h: Le - J };
        ot.push({ index: re, a: we, b: we, fade: 0 });
      }
    }
    const Ie = Xe(ot, Ge, de, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, Ie.data, r.STREAM_DRAW), Ke(Ie);
  }
  function Xe(Fe, Ge, ue, de, ke) {
    const Me = Re;
    Ee.clear(), Pe.clear(), Ue = /* @__PURE__ */ new Set(), ge = !1;
    const ct = [[], []];
    let dt = 0;
    const St = (Ce, ot, ut, Ie, U, _e, Le) => {
      let re = u.get(Ce.s);
      re === void 0 && (Ee.add(Ce.s), re = u.get(ot.s), Ce = ot);
      let me = re === void 0 ? null : h[Math.floor(re / yr)], ye = re === void 0 ? -1 : re % yr;
      const J = yl(Math.max(Ie.w, Ie.h, U.w, U.h) * Me);
      if (_e <= 0 && (J || re === void 0)) {
        const tt = F.find(Ce.s);
        tt && ({ texture: me, layer: ye } = tt), J && (tt ? Ue : Pe).add(Ce.s);
      }
      const [we, et] = wl(Ce, Ie.w, Ie.h), [st, lt] = Ie === U ? [we, et] : wl(Ce, U.w, U.h), Be = ct[Le ? 0 : 1][Math.max(0, _e)] ??= /* @__PURE__ */ new Map();
      let Ye = Be.get(me);
      Ye || Be.set(me, Ye = []), Ye.push(
        Ie.x * Me,
        (Ie.y - de) * Me,
        Ie.w * Me,
        Ie.h * Me,
        U.x * Me,
        (U.y - ke) * Me,
        U.w * Me,
        U.h * Me,
        we,
        et,
        st,
        lt,
        ye,
        (_e < 0 ? 3 : 5) * Me,
        _e,
        Le,
        ut[0],
        ut[1],
        ut[2],
        Math.min(Ie.shown ?? Ie.h, Ie.h) * Me,
        Math.min(U.shown ?? U.h, U.h) * Me
      ), dt++;
    };
    for (const { index: Ce, a: ot, b: ut, fade: Ie } of Fe) {
      const U = Ge[Ce], _e = u.has(U.s) ? [0, 0, 0] : n.colour(U);
      if (!_e) {
        Ee.add(U.s);
        continue;
      }
      const Le = vs(ue, U);
      if (St(U, U, _e, ot, ut, Le.length ? 0 : -1, Ie), !Le.length) continue;
      const re = Yi(ue, Le.length, ot), me = ot === ut ? re : Yi(ue, Le.length, ut);
      Le.forEach((ye, J) => St(ye, U, _e, re[J], me[J], J + 1, Ie));
    }
    for (const Ce of ct) Ce.reverse();
    const G = new Float32Array(dt * Zo);
    let oe = 0;
    for (const Ce of ct.flat())
      for (const ot of Ce?.values() ?? [])
        G.set(ot, oe), oe += ot.length;
    const ze = ct.map(
      (Ce) => Ce.filter(Boolean).map(
        (ot) => [...ot].map(([ut, Ie]) => ({ texture: ut, floats: Ie.length }))
      )
    );
    return { data: G, passes: ze };
  }
  function Ke({ passes: Fe }) {
    let Ge = 0;
    for (const ue of Fe)
      for (const de of ue) {
        ue.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, xm * Re), je(Ge, de.reduce((ke, { floats: Me }) => ke + Me, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: ke, floats: Me } of de)
          r.bindTexture(i, ke), r.uniform1f(P, h.includes(ke) ? Da : F.SIDE), je(Ge, Me), Ge += Me;
      }
  }
  function je(Fe, Ge) {
    let ue = Fe * 4;
    qi.forEach((de, ke) => {
      r.vertexAttribPointer(ke, de, r.FLOAT, !1, Zo * 4, ue), ue += de * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ge / Zo);
  }
  const rt = r.createBuffer();
  let Qe = null;
  function $e(Fe, Ge, ue, { width: de, top: ke, vh: Me }) {
    if (_) return;
    const ct = window.devicePixelRatio || 1;
    a.hidden = !1, ve(de, Math.max(te, Me), ct), (ke < ne || ke + Me > ne + te) && (ne = ke < ne ? ke : ke + Me - te, a.style.transform = "translateY(" + ne + "px)"), X(), xe = !0, r.bindBuffer(r.ARRAY_BUFFER, rt), (Qe?.near !== Fe.near || ge) && (Qe = { near: Fe.near, set: Xe(Fe.near, Fe.items, Fe.look, ...Fe.down) }, r.bufferData(r.ARRAY_BUFFER, Qe.set.data, r.STATIC_DRAW), F.pin(Ue)), r.uniform1f(E, (Ge[0] + ke - ne) * ct), r.uniform1f(C, (Ge[1] + ke - ne) * ct), r.uniform1f(L, ue), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + te - ke - Me) * ct), a.width, Math.ceil(Me * ct) + 1), Ke(Qe.set), r.disable(r.SCISSOR_TEST);
  }
  function it() {
    Qe = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(E, 0), r.uniform1f(L, 0), xe = !0;
  }
  function mt() {
    _ = !0, clearTimeout(K), cancelAnimationFrame(Q), N.length = 0, u.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (mt(), n.lost());
  }), t.prepend(a), {
    paint: He,
    glide: $e,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: it,
    /** Whether a photograph's picture is here to draw. */
    has: (Fe) => u.has(Fe),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Fe) => Ue.has(Fe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Fe) => d.has(Fe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      j = 0, D ? fe() : Y();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      xe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (xe = !0), ge;
    },
    destroy() {
      mt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Za = 18, Ia = 5, bo = 24, Am = 3, Rm = 380, Ui = 50, Pm = 16, Lu = (t, n, a) => t + (n - t) * a;
function Jo(t, n, a, r, s = () => 0) {
  return Gl(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = Lu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Pr = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Wi = /* @__PURE__ */ new Map();
function zm(t, n) {
  const a = `${t} ${n}`;
  let r = Wi.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Zl[t];
  r = document.createElement("canvas"), r.width = Math.round((bo * 2 + 1) * n), r.height = Math.round(($t * 2 + Za + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, bo * 2 + 1 - ($t - u) * 2, 200, Ia + u);
  };
  c(0), i.fillStyle = Pr(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = Pr(o, m), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pr(s, s[3]), i.fill(), Wi.set(a, r), r;
}
function Cm({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = 0;
  function g(P) {
    P && u.add(P), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const T of d) T.draw(z);
      const F = performance.now() + Am, N = [...u].map((T) => ({ one: T, near: a(T.el) }));
      N.sort((T, D) => Number(D.near) - Number(T.near));
      for (const { one: T, near: D } of N) {
        if (!D && performance.now() > F) break;
        u.delete(T), T.draw(z);
      }
      (u.size || d.size) && g();
    });
  }
  function k(P, z) {
    s.set(P, z), s.size > r && s.delete(s.keys().next().value);
  }
  function _(P) {
    const z = o.get(P);
    o.delete(P);
    for (const F of z ?? []) F.came(P);
  }
  function w() {
    if (i || c || !n) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: P }) => {
      for (const [z, F] of P)
        F ? k(z, F) : o.has(z) && S(z), s.has(z) && _(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const P of [...o.keys()])
        S(P), s.has(P) && _(P);
    }, i;
  }
  function S(P) {
    if (l.has(P)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = t(P), z.complete && z.naturalWidth) {
      k(P, z);
      return;
    }
    l.set(P, z);
    const F = (N) => {
      l.get(P) === z && (l.delete(P), N && k(P, z), _(P));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function E(P) {
    const z = s.get(P);
    return z ? (s.delete(P), s.set(P, z), !0) : !1;
  }
  function C(P, z, F = null) {
    let N = P.filter((D) => !E(D));
    const T = N.length && F ? w() : null;
    T || N.forEach(S), N = N.filter((D) => !s.has(D));
    for (const D of N)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(z);
    return T && T.postMessage({ need: N, list: F() }), N;
  }
  function L(P, z) {
    const F = o.get(P);
    F?.delete(z), !(!F || F.size) && (o.delete(P), l.get(P)?.removeAttribute("src"), l.delete(P));
  }
  function I() {
    const P = document.createElement("canvas");
    P.className = "deck", P.setAttribute("aria-hidden", "true"), P.hidden = !0;
    const z = P.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let N = null, T = !1, D = 0, j = 0, K = [], Y = [];
    const fe = { el: P, came: ie, draw: ae };
    function ie(se) {
      F.delete(se), F.size || g(fe);
    }
    function ae(se, ce = !1) {
      if (!N) return;
      const { frames: ne, w: te, h: Te, look: Re, tint: xe } = N;
      let Ee = !1;
      Y = ne.map((je, rt) => {
        const Qe = Math.min(1, Math.max(0, (se - j - Ui - (rt + 1) * Pm) / Rm));
        return Ee ||= Qe < 1 && K[rt] !== D, Lu(K[rt] ?? 0, D, 1 - (1 - Qe) ** 3);
      }), Ee ? d.add(fe) : d.delete(fe);
      const Pe = window.devicePixelRatio || 1, Ue = Jo(Re, ne.length, te, Te, () => 1), ge = Math.ceil($t - Ue[Ue.length - 1].y), Ae = Math.round((te + $t * 2) * Pe), X = Math.round((ge + Za) * Pe);
      (P.width !== Ae || P.height !== X) && (P.width = Ae, P.height = X, P.style.width = te + $t * 2 + "px", P.style.height = ge + Za + "px", P.style.top = -ge + "px", P.style.left = -$t + "px");
      const ve = document.documentElement.dataset.theme === "light" ? "light" : "dark", He = T ? getComputedStyle(P).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Ae, X), z.setTransform(Pe, 0, 0, Pe, $t * Pe, ge * Pe);
      const Xe = Jo(Re, ne.length, te, Te, (je) => Y[je]);
      for (let je = Xe.length - 1; je >= 0; je--)
        Q(Xe[je], ne[je], xe, je + 1, ve, Pe, He, ce);
      if (ce) return;
      const Ke = z.createLinearGradient(0, Ia - 1, 0, Za);
      Ke.addColorStop(0, "rgb(0 0 0 / 0)"), Ke.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ke, z.fillRect(-$t, Ia - 1, te + $t * 2, Za), z.globalCompositeOperation = "source-over";
    }
    function Q({ x: se, y: ce, w: ne, h: te }, Te, Re, xe, Ee, Pe, Ue, ge) {
      const { shine: Ae, dim: X, rim: ve } = Zl[Ee];
      if (ge) {
        const $e = (it, mt) => {
          z.beginPath(), z.roundRect(se - it, ce - it, ne + it * 2, Za - ce + Ia * 2, Ia + it), z.fillStyle = mt, z.fill();
        };
        $e(1, Pr(ve, ve[3])), $e(0, Pr(Re.map((it) => it * (1 - X * xe))));
        return;
      }
      const He = zm(Ee, Pe), Xe = Math.min(bo, ne / 2 + $t) * Pe, Ke = Math.min(te, Za - ce), je = ($e, it, mt, Fe, Ge) => z.drawImage(He, $e, 0, it, Ge * Pe, mt, ce - $t, Fe, Ge);
      je(0, Xe, se - $t, Xe / Pe, $t + Ke), je(bo * Pe, Pe, se - $t + Xe / Pe, ne + $t * 2 - Xe * 2 / Pe, $t + 1), je(He.width - Xe, Xe, se + ne + $t - Xe / Pe, Xe / Pe, $t + Ke);
      const rt = ($e = 0) => z.roundRect(se, ce + $e, ne, Ke + Ia, [Ia, Ia, 0, 0]);
      z.save(), z.beginPath(), rt(), z.fillStyle = Pr(Re), z.fill(), z.clip();
      const Qe = s.get(Te.s);
      if (Qe) {
        const [$e, it] = wl({ w: Qe.width, h: Qe.height }, ne, te), [mt, Fe] = [Qe.width * $e, Qe.height * it], [Ge, ue] = [(Qe.width - mt) / 2, (Qe.height - Fe) / 2];
        z.drawImage(Qe, Ge, ue, mt, Fe * Ke / te, se, ce, ne, Ke);
      }
      z.globalAlpha = Ue ? 0.5 : X * xe, z.fillStyle = Ue || "#000", z.fillRect(se, ce, ne, Ke), Ae && (z.beginPath(), rt(), rt(1), z.globalAlpha = Ae, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function Se() {
      for (const se of F) L(se, fe);
      F.clear();
    }
    return {
      el: P,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(se, ce, ne, te, Te, Re = null) {
        Se(), N = { frames: se, w: ce, h: ne, look: te, tint: Te ?? [0.12, 0.12, 0.14] }, P.hidden = !1, m.add(fe), [D, j, K] = [0, 0, se.map(() => 0)];
        for (const xe of C(se.map(({ s: Ee }) => Ee), fe, Re)) F.add(xe);
        ae(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(se, ce) {
        N && (Object.assign(N, { w: se, h: ce }), ae(performance.now()));
      },
      hide() {
        N && (Se(), N = null, T = !1, P.hidden = !0, m.delete(fe), u.delete(fe), d.delete(fe));
      },
      /** Pointed at, or not any more. */
      open(se) {
        !N || D === Number(se) || ([K, D, j] = [Y, Number(se), performance.now()], se || (j -= Ui), d.add(fe), g(fe));
      },
      /** Selected, or not any more. */
      wash(se) {
        T !== se && (T = se, N && g(fe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!N) return /* @__PURE__ */ new Map();
        const se = Jo(N.look, N.frames.length, N.w, N.h, (ce) => Y[ce]);
        return new Map(N.frames.map(({ id: ce }, ne) => [ce, se[ne]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(P, z = !1) {
      if (!P.length && !i) return;
      const N = P.flatMap((T) => T.close ? T.list : []).slice(0, r / 2).reverse().filter((T) => !E(T)).reverse();
      w()?.postMessage({ lists: P.map(({ list: T }) => T), needs: N, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(P) {
      return new Promise((z) => {
        const F = /* @__PURE__ */ new Set(), N = {
          came(T) {
            F.delete(T), F.size || z();
          }
        };
        for (const T of C(P, N)) F.add(T);
        F.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const P of m) g(P);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const Om = 1.35, Lm = 1.55, Nm = 1.1, Im = 25, Dm = 15;
function Fm({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? Im : Dm, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function Ki(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = Vl.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? Lm : Om));
  return a ? l.find((i) => s(a(i), a(t)) >= Nm) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Gi = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function jm(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Bm({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function Hm(t, n, a, r) {
  const s = (_, w) => {
    const S = _.rows[w];
    return Ma(S, _.items, _.width, _.look).map(({ index: E, x: C, w: L, dy: I }) => ({
      index: E,
      x: C,
      y: S.top + I,
      w: L,
      h: S.height - I,
      top: S.top
    }));
  }, o = gn(t.rows, ...a), l = gn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = Ym(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), m = [], h = ({ x: _, w }) => _ + w <= 0 || _ >= t.width, g = (_, [w, S]) => _.top + _.height >= w && _.top <= S;
  for (const [_, w] of u) {
    if (!g(t.rows[_], a) && !g(n.rows[w], r)) continue;
    const S = s(t, _), E = s(n, w), C = Math.max(S[0].index, E[0].index), L = Math.min(S[S.length - 1].index, E[E.length - 1].index), I = (P, z) => P[z - P[0].index];
    for (const P of S) {
      const { index: z } = P, F = z >= C && z <= L, N = z < C ? C : L, T = F ? I(E, z) : Vi(P, I(S, N), I(E, N));
      m.push({ index: z, a: P, b: T, only: F ? 0 : -1, fade: F || h(T) ? 0 : -1 });
    }
    for (const P of E) {
      const { index: z } = P;
      if (z >= C && z <= L) continue;
      const F = z < C ? C : L, N = Vi(P, I(E, F), I(S, F));
      m.push({ index: z, a: N, b: P, only: 1, fade: h(N) ? 0 : 1 });
    }
  }
  const k = (_, w, S, E, C) => {
    const [L, I] = wo(_.rows, i, c);
    for (let P = L; P <= I; P++) {
      if (E.has(P) || !g(_.rows[P], S)) continue;
      const z = Um(_, w, E, P);
      for (const F of s(_, P)) {
        const N = z(F);
        m.push({ index: F.index, a: C < 0 ? F : N, b: C < 0 ? N : F, only: C, fade: C });
      }
    }
  };
  return k(t, n, a, u, -1), k(n, t, r, d, 1), m;
}
function wo(t, n, a) {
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
function qm(t, n, a) {
  let [r] = wo(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function Ym(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = wo(t, a, r), [c, u] = wo(n, a, r), d = [];
  for (let g = l, k = c; g <= i && k <= u; ) {
    const _ = Math.min(t[g].to, n[k].to) - Math.max(t[g].from, n[k].from), w = Math.abs(t[g].top + t[g].height / 2 - s);
    _ > 0 && d.push({ i: g, j: k, worth: _ / (1 + 2 * w / o) }), t[g].to < n[k].to ? g++ : k++;
  }
  d.sort((g, k) => k.worth - g.worth);
  const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: k } of d)
    m.has(g) || h.has(k) || (m.set(g, k), h.set(k, g));
  return { ofA: m, ofB: h };
}
function Vi(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function Um(t, n, a, r) {
  const s = n.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = r + h; t.rows[g] && Math.abs(g - r) < 12; g += h)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(n.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + m - i, top: h.top + m - i });
}
const Xi = 2500, Wm = 6e4, Km = 1500, Zi = 2, Gm = 200, Ji = 0.5, Vm = 2, Xm = 2, Zm = 3e3, Jm = 4, Qi = 1, Qo = 2, $i = 4, Qm = 3e7, Ks = 1.2, Gs = 110, $m = 40, e0 = 2200, ec = 120, t0 = 450, n0 = 4, a0 = 80, tc = 150, r0 = 900, s0 = 4, o0 = 400, xr = 8, l0 = 12, i0 = 4, c0 = 48, nc = 4, ac = 1, u0 = 200, Xt = /* @__PURE__ */ new WeakMap();
function d0(t) {
  return Xt.get(t).photo.getBoundingClientRect();
}
function f0(t) {
  const { cards: n, photo: a, deck: r } = Xt.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function v0(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = Cm({
    address: fi,
    online: sn,
    seen: (b) => J.has(Number(b.parentElement?.dataset.index)),
    most: sn ? 1200 : 400
  });
  let h = 0, g = a.look ?? "plain", k = g, _ = a.order ?? null, w = a.beside ?? !1, S = a.tall ?? Hr, E = Rr(S), C = 0, L = null, I = null, P = null, z = null, F = !1, N = !1, T = 0, D = 0, j = 0, K = a.onState || (() => {
  }), Y = !0, fe = 0, ie = !1, ae = !1, Q = null, Se = !1;
  function se(b) {
    if (T <= 0) return;
    const A = s.length, O = Ne ? Ne.began : E;
    if (h = no(s, r, h, T, b, g, _, w, O), s.length > A) {
      const f = s[s.length - 1];
      C = f.top + f.height + tn;
      for (const M of s.slice(A)) o.push(...Wo(M, r, T, g));
    }
    ne();
  }
  function ce() {
    if (I === null || F || T <= 0 || h >= I) return 0;
    const b = s.length ? h / s.length : Math.max(1, T / E), A = s.length ? C / s.length : E + tn, O = Math.round((I - h) / b * A);
    return Math.max(0, Math.min(O, Qm - C));
  }
  function ne() {
    t.style.height = C + ce() + "px", n.style.top = Math.max(0, C - 1) + "px";
  }
  function te() {
    return window.scrollY - t.offsetTop;
  }
  function Te(b) {
    for (const M of [c, i])
      for (let B = M.length - 1; B >= 0; B--)
        if (M[B].classList.contains("stacked") === b) return M.splice(B, 1)[0];
    const A = document.createElement("div");
    A.className = b ? "tile stacked" : "tile", A.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const f = document.createElement("img");
    return f.decoding = "async", f.draggable = !1, f.addEventListener("load", () => {
      Xt.get(A).thumbed = !0, Qe(A);
    }), f.addEventListener("error", () => A.classList.add("missing")), O.appendChild(f), A.appendChild(O), Xt.set(A, { img: f, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Re(b, A, O = !1) {
    const f = Xt.get(A);
    for (const M of [f.img, ...f.cards.map((B) => B.firstChild)])
      M.complete || M.removeAttribute("src");
    if (rt(f), f.deck?.hide(), f.asked = f.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), f.photo.style.backgroundImage = "", l.delete(b), ye.delete(b), f.kept = O && !A.contains(document.activeElement), f.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function xe(b) {
    const A = Xt.get(b);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((f) => f.firstChild.complete) && b.classList.add("dealt");
  }
  function Ee(b, A) {
    const O = Xt.get(b);
    for (!d && !O.deck && (O.deck = m.create(), b.insertBefore(O.deck.el, O.photo)); d && O.cards.length < A; ) {
      const f = document.createElement("div");
      f.className = "print", f.hidden = !0;
      const M = document.createElement("img");
      M.decoding = "async", M.draggable = !1, M.fetchPriority = "low", M.addEventListener("load", () => {
        f.classList.add("in"), xe(b);
      }), M.addEventListener("error", () => xe(b)), f.appendChild(M), b.insertBefore(f, b.firstChild), f.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(f);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Pe(b, A, O, f, M, B) {
    const $ = Xt.get(b);
    O.length && Ee(b, O.length), b.classList.remove("dealt"), $.frames = d ? O : [], $.w = f, $.h = M, !d && O.length && $.deck.show(O, f, M, g, oe(A), B && !Me ? null : () => ft(Number(b.dataset.index)));
    for (const be of $.cards)
      be.hidden || (be.hidden = !0, be.className = "print");
    $.tally && ($.tally.firstChild.data = String(A.n));
  }
  function Ue(b, A) {
    const O = Gl(g, b.frames.length, b.w, b.h);
    b.frames.forEach((f, M) => {
      const B = b.cards[M];
      B.dataset.id = String(f.id), B.className = A ? "print" : "print prompt", B.style.setProperty("--rest", Fe(O[M].rest)), B.style.setProperty("--open", Fe(O[M].open)), B.hidden = !1, B.firstChild.src = fi(f.s);
    });
  }
  const ge = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Map();
  let X = 0;
  const ve = (b, A) => a.sharp && !ge.has(b.s) && Sg(b, A.w, A.h, devicePixelRatio);
  function He(b = te(), A = window.innerHeight) {
    if (!a.sharp || !Y || Ne || d && Me >= Ks) return;
    const O = d ? 0 : Math.min(A, Me * tc) * (ie ? -1 : 1), f = [];
    for (const [M, B] of l) {
      const $ = Xt.get(B), be = r[M];
      if (!$.edge && !ve(be, $)) continue;
      const De = $.y + $.h / 2 - b - A / 2, Oe = Math.abs(De - O) - $.h / 2, Je = Math.max($.w, $.h) * devicePixelRatio;
      $.edge && Oe > A * 2 ? (rt($), Qe(B)) : Ja(Je) > $.edge && Oe < A && f.push({ el: B, item: be, away: Oe, long: Je });
    }
    f.sort((M, B) => M.away - B.away);
    for (const { el: M, item: B, long: $ } of f.slice(0, n0 - X)) Xe(M, B.s, $);
  }
  async function Xe(b, A, O) {
    const f = Xt.get(b), M = new Image();
    je(f), f.coming = M;
    const B = new Promise(($, be) => f.halt = be);
    f.edge = Ja(O), M.alt = "", M.draggable = !1, M.src = uo(A, O), X++;
    try {
      const $ = M.decode().catch((be) => {
        if (f.coming !== M || sn || f.edge === Ja(1 / 0)) throw be;
        return f.edge = Ja(1 / 0), M.src = uo(A), M.decode();
      });
      await Promise.race([$, B]), f.coming === M && Ke(f, A, M);
    } catch {
      f.coming === M && (f.coming = null, f.sharp || (f.edge = 0, ge.add(A)));
    }
    Qe(b), X--, He(ct.top, ct.vh);
  }
  function Ke(b, A, O) {
    b.sharp?.remove(), b.sharp = O, b.coming = null, b.img.after(O), Ae.delete(A), Ae.set(A, { img: O, edge: b.edge }), Ae.size > a0 && Ae.delete(Ae.keys().next().value);
  }
  function je(b) {
    b.coming?.removeAttribute("src"), b.coming = null, b.halt?.();
  }
  function rt(b) {
    b.sharp?.remove(), je(b), b.sharp = null, b.edge = 0;
  }
  function Qe(b) {
    const A = Xt.get(b), O = r[Number(b.dataset.index)];
    if (!O || !A.thumbed) return;
    const f = !A.sharp && b.classList.contains("backed") && d?.clear(O.s) && ve(O, A);
    b.classList.toggle("loaded", !f);
  }
  let $e = null, it = 0;
  function mt(b, A) {
    if (!d) return;
    const O = Me === 0;
    if (clearTimeout(it), O || (it = setTimeout(() => {
      !Y || Ne || (Me = 0, mt(te(), window.innerHeight));
    }, Gs)), $e && $e.tall === E && $e.still === O && $e.count === s.length && Math.abs($e.top - b) < A / 4) return;
    $e = { top: b, tall: E, still: O, count: s.length };
    const M = ie ? -1 : 1, B = b + A / 2 + Me * tc * M, [$, be] = ie ? [nc, ac] : [ac, nc], De = gn(s, B - A * (0.5 + $), B + A * (0.5 + be));
    if (!De) return d.want([]);
    const Oe = [];
    for (let nt = De[0]; nt <= De[1]; nt++) {
      const Ft = s[nt], Kt = (Ft.top + Ft.height / 2 - B) * M;
      Oe.push({ row: Ft, away: Kt < 0 ? -Kt * 2 : Kt });
    }
    Oe.sort((nt, Ft) => nt.away - Ft.away);
    const Je = [];
    for (const { row: nt } of Oe)
      for (const { index: Ft, w: Kt } of Ma(nt, r, T, g))
        (yl(Math.max(Kt, nt.height) * devicePixelRatio) || O && Je.length < u0) && Je.push(r[Ft].s);
    d.want(Je);
  }
  const Fe = ({ y: b, s: A }) => `translateY(${b.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Ge = 0;
  function ue(b = te()) {
    if (clearTimeout(Ge), Ge = 0, g === "plain" || !Y || !d) return;
    const A = window.innerHeight, O = b - A / 2, f = gn(s, O, O + A * 2);
    if (f)
      for (let M = s[f[0]].from; M < s[f[1]].to; M++) {
        const B = Xt.get(l.get(M));
        if (!B || B.asked || (B.asked = !0, !B.frames.length)) continue;
        const $ = l.get(M).classList.contains("backed");
        Ue(B, Me === 0 && !B.kept && !$ && J.has(M));
      }
  }
  let de = 0, ke = 0, Me = 0, ct = { top: 0, vh: window.innerHeight };
  function dt({ top: b, vh: A }) {
    Me < Ks ? (ue(b), He(b, A)) : (d || He(b, A), clearTimeout(Ge), Ge = setTimeout(() => {
      Me = 0, ue(), He();
    }, Gs));
  }
  function St(b, A, O, f, M, B) {
    let $ = l.get(b);
    const be = r[b];
    if (ye.delete(b)) {
      const De = Xt.get($);
      De.w = f, De.h = M, De.deck?.resize(f, M), $.classList.contains("loaded") || u.push(b);
    }
    if (!$) {
      const De = vs(g, be);
      $ = Te(De.length > 0), $.dataset.index = String(b);
      const Oe = Xt.get($).img;
      Pe($, be, De, f, M, B), Oe.fetchPriority = B ? "high" : "low", $.classList.remove("loaded", "missing"), Oe.src = Sr(be.s), Oe.complete && Oe.naturalWidth && (Xt.get($).thumbed = !0, $.classList.add("loaded"));
      const Je = d?.has(be.s) ?? !1;
      $.classList.toggle("backed", Je);
      const nt = ve(be, Xt.get($)) ? Ae.get(be.s) : null;
      nt && !nt.img.isConnected && nt.edge >= Ja(Math.max(f, M) * devicePixelRatio) && (Xt.get($).edge = nt.edge, Ke(Xt.get($), be.s, nt.img)), Je || u.push(b), a.fill && a.fill($, be), G($), $.isConnected || t.appendChild($), l.set(b, $);
    }
    Xt.get($).y = O, $.style.width = f + "px", $.style.height = M + "px", $.style.transform = "translate(" + A + "px," + O + "px)";
  }
  function G(b) {
    Xt.get(b).deck?.wash(b.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function oe(b) {
    return b.tint === void 0 && (b.tint = b.th ? a.average(b.th) : null), b.tint;
  }
  function ze(b, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (Xt.get(b).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Ce() {
    j = 0;
    const b = performance.now() + Jm, A = [];
    for (const f of u) {
      const M = l.get(f);
      M && !M.classList.contains("loaded") && A.push(f);
    }
    A.sort((f, M) => Number(J.has(M)) - Number(J.has(f)));
    let O = 0;
    for (; O < A.length && performance.now() < b; ) {
      const f = A[O++];
      ze(l.get(f), r[f]);
    }
    u.length = 0;
    for (const f of A.slice(O)) u.push(f);
    u.length && (j = requestAnimationFrame(Ce));
  }
  const ot = /* @__PURE__ */ new Map(), ut = [];
  let Ie = "";
  function U(b, A) {
    const O = o.length ? gn(o, b - A, b + A * 2) : null, f = O ? O.join() : "";
    if (f !== Ie) {
      Ie = f;
      for (const [M, B] of ot)
        O && M >= O[0] && M <= O[1] || (ot.delete(M), B.remove(), ut.push(B));
      for (let M = O?.[0] ?? 0; O && M <= O[1]; M++) {
        if (ot.has(M)) continue;
        const B = o[M], $ = ut.pop() ?? a.makeHead();
        $.dataset.head = String(M), _e($, B), t.appendChild($), ot.set(M, $);
      }
    }
  }
  function _e(b, A) {
    b.style.width = A.w + "px", b.style.height = A.height + "px", b.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(b, A, re(A.at));
  }
  function Le() {
    for (const b of ot.values())
      b.remove(), ut.push(b);
    ot.clear(), o.length = 0, Ie = "";
  }
  function re(b) {
    const A = xa(r, b, _);
    let O = b + 1;
    for (; O < r.length && xa(r, O, _) === A; ) O++;
    return r.slice(b, O);
  }
  let me = 0;
  const ye = /* @__PURE__ */ new Set(), J = /* @__PURE__ */ new Set();
  let we = 0, et = 0;
  function st(b, A, O) {
    cancelAnimationFrame(we), we = 0;
    const f = O ? 1 / 0 : performance.now() + Xm, M = s[b[0]].from, B = s[b[1]].to, $ = [];
    for (const bt of l.keys()) (bt < M || bt >= B) && $.push(bt);
    const be = [];
    for (let bt = b[0]; bt <= b[1]; bt++) be.push(bt);
    const De = window.innerHeight, Oe = (bt) => bt.top < A + De && bt.top + bt.height > A, Je = (bt) => Oe(bt) ? 0 : bt.top < A === ie ? 1 : 2;
    be.sort((bt, Mt) => Je(s[bt]) - Je(s[Mt]) || (ie ? Mt - bt : bt - Mt)), J.clear();
    for (const bt of be) {
      if (!Oe(s[bt])) break;
      for (let Mt = s[bt].from; Mt < s[bt].to; Mt++) J.add(Mt);
    }
    let nt = !1, Ft = 0;
    const Kt = !vt(A, De);
    for (const bt of be) {
      const Mt = s[bt];
      if (!(!ye.size && l.has(Mt.from) && l.has(Mt.to - 1))) {
        if (!(Kt && Oe(Mt)) && f < 1 / 0 && (nt = Ft++ >= Vm || performance.now() > f))
          break;
        for (let Qt = Mt.from; Qt < Mt.to && $.length; Qt++) {
          const Cn = $.pop();
          Re(Cn, l.get(Cn), !0);
        }
        lt(Mt, Oe(Mt));
      }
    }
    for (const bt of c) bt.remove();
    for (i.push(...c.splice(0)); $.length && !(nt ||= performance.now() > f); ) {
      const bt = $.pop();
      Re(bt, l.get(bt));
    }
    nt && (we = requestAnimationFrame(() => Be())), u.length && !j && (j = requestAnimationFrame(Ce));
  }
  function lt(b, A) {
    for (const O of Ma(b, r, T, g))
      St(O.index, O.x, b.top + O.dy, O.w, b.height - O.dy, A);
  }
  function Be(b = !1) {
    if (!Y || Ne) return;
    const A = window.innerHeight, O = window.scrollY, f = O - t.offsetTop, M = performance.now();
    if (ct = { top: f, vh: A }, O !== de) {
      ie = O > 0 && O < de;
      const Oe = Math.max(1, M - ke);
      Me += (Math.abs(O - de) / Oe - Me) * (1 - Math.exp(-Oe / $m)), de = fe = O, ke = M;
    } else M - ke >= Gs && (Me = 0);
    d?.paint({
      rows: s,
      items: r,
      width: T,
      look: g,
      top: f,
      upward: ie,
      vh: A,
      whole: C,
      between: (Oe, Je) => gn(s, Oe, Je)
    }), mt(f, A), U(f, A);
    const B = vt(f, A), $ = B ? Ji : ie ? Qo : Qi, be = B ? Ji : ie ? Qi : Qo, De = gn(s, f - A * $, f + A * (1 + be));
    if (De) {
      if (O !== me && (me = O, Pn = ie ? Math.max(0, s[De[0]].from - Gm) : s[De[0]].from), clearTimeout(et), !b && Me >= Ks && B) {
        clearTimeout(Ge), et = setTimeout(Be, Gs);
        return;
      }
      Me && _t(De, A), st(De, f, b), tt(De, A), Me || _t(De, A), dt(ct);
    }
  }
  const Ye = /* @__PURE__ */ new Map();
  function tt(b, A) {
    if (d || !a.readAhead || Me < Ks) return;
    const O = ie ? -1 : 1, f = Math.min(Me * r0, A * s0), M = s[ie ? b[0] : b[1]];
    for (let B = (ie ? b[0] : b[1]) + O; s[B] && !(Math.abs(s[B].top - M.top) > f); B += O)
      for (let $ = s[B].from; $ < s[B].to; $++) {
        const { s: be } = r[$];
        if (Ye.has(be)) continue;
        const De = new Image();
        De.fetchPriority = "low", De.src = Sr(be), Ye.set(be, De);
      }
    for (const [B, $] of Ye) {
      if (Ye.size <= o0) break;
      $.complete || $.removeAttribute("src"), Ye.delete(B);
    }
  }
  let Ze = -1;
  function ft(b) {
    const A = b - b % xr;
    return r.slice(A, A + xr).flatMap((O) => vs(g, O).map(({ s: f }) => f));
  }
  function _t(b, A) {
    if (d || !a.readAhead || g === "plain") return;
    const O = ie ? b[0] : b[1];
    if (O === Ze) return;
    Ze = O;
    const f = (Oe) => {
      const [Je, nt] = gn(s, ct.top - A * Oe, ct.top + A * (1 + Oe)) ?? b;
      return [Math.floor(s[Je].from / xr), Math.ceil(s[nt].to / xr)];
    }, [M, B] = f(l0), $ = f(i0), be = Math.floor(s[O].from / xr), De = [];
    for (let Oe = M; Oe < B; Oe++) {
      const Je = (Oe - be) * (ie ? -1 : 1);
      De.push({ k: Oe, away: Je < 0 ? -Je * 2 : Je, close: Oe >= $[0] && Oe < $[1] });
    }
    De.sort((Oe, Je) => Oe.away - Je.away), De.length = Math.min(De.length, c0), m.ahead(De.map(({ k: Oe, close: Je }) => ({ list: ft(Oe * xr), close: Je })), Me > 0);
  }
  function vt(b, A) {
    const O = d && gn(s, b, b + A);
    if (!O) return !1;
    const f = s[O[0]].from, M = s[O[1]].to;
    let B = 0;
    for (let $ = f; $ < M; $++) d.has(r[$].s) || B++;
    return B <= (M - f) * 0.1;
  }
  function ht(b = te()) {
    return T <= 0 || !Y ? !1 : C - (b + window.innerHeight) < Xi;
  }
  function It() {
    return a.readAhead && Y && T > 0 && !F && r.length < Wm;
  }
  function Dt() {
    It() ? pe(!0) : d ? d.load() : Nt();
  }
  function Nt() {
    for (let b = 0; b < Zi; b++) na();
  }
  let jt = Promise.resolve();
  function pe(b = !1) {
    return N || F || Se || (N = !0, jt = Ht(b)), jt;
  }
  function qe(b) {
    typeof b.stacks == "number" ? (I = b.stacks, P = typeof b.total == "number" ? b.total : null, z = b.stacked ?? null) : typeof b.total == "number" && (I = b.total);
  }
  function at(b, A) {
    for (const O of b.photos) r.push(O);
    L = b.next, F = L === null, qe(b), se(F), d?.spoil(), Be(), d?.load(), K({ loading: !A, count: r.length, exhausted: F, total: I, tiles: P, stacked: z });
  }
  async function yt() {
    const b = D, A = Q;
    let O = !1;
    K({ loading: !0, exhausted: !1 });
    try {
      const f = await a.fetchPage(null);
      if (b !== D) return;
      const M = [];
      no(M, f.photos, 0, T, f.next === null, g, A.order, A.beside, E);
      const B = M.findIndex((be) => be.top > window.innerHeight - t.offsetTop), $ = f.photos.slice(0, M[B < 0 ? M.length - 1 : B]?.to ?? 0);
      if (await Vt($, A.pictures), b !== D) return;
      Wt(A.order, A.beside), at(f, !1);
    } catch (f) {
      if (O = !0, b !== D) return;
      Wt(A.order, A.beside), K({ error: String(f) });
    } finally {
      b === D && (N = !1, K({ loading: !1, count: r.length, exhausted: F, total: I, tiles: P, stacked: z }), !O && !F && ht() ? pe() : O || Dt());
    }
  }
  function Vt(b, A) {
    const O = b.filter(({ s: f }) => !d?.has(f)).map(({ s: f }) => {
      const M = new Image();
      return A.push(M), M.fetchPriority = "high", M.src = Sr(f), M.decode().catch(() => {
      });
    });
    return d || O.push(m.ready(b.flatMap((f) => vs(g, f).map(({ s: M }) => M)))), Promise.race([Promise.all(O), new Promise((f) => setTimeout(f, Km))]);
  }
  function Wt(b, A) {
    Q = null, Ka(), _ = b, w = A;
    for (const [O, f] of Array.from(l)) Re(O, f);
    m.ahead([]), Ze = -1, r.length = 0, s.length = 0, Le(), u.length = 0, h = 0, C = 0, kn = za = null, L = null, I = null, P = null, z = null, F = !1, t.style.height = "0px", d?.spoil(), fe = 0, Y && window.scrollTo(0, 0);
  }
  async function Ht(b) {
    const A = D;
    let O = !1;
    K({ loading: !b, count: r.length, exhausted: F, total: I, tiles: P, stacked: z });
    try {
      do {
        const f = await a.fetchPage(L);
        if (A !== D) return;
        at(f, b);
      } while (!F && ht());
    } catch (f) {
      O = !0, A === D && K({ error: String(f) });
    } finally {
      A === D && (N = !1, K({ loading: !1, count: r.length, exhausted: F, total: I, tiles: P, stacked: z }), O || Dt());
    }
  }
  const qt = /* @__PURE__ */ new Set();
  let vn = 0, Pn = 0;
  function Kn(b) {
    for (let A = 0; A < r.length; A++) {
      Pn >= r.length && (Pn = 0);
      const O = b(r[Pn]);
      if (O) return O;
      Pn++;
    }
    return null;
  }
  const _n = () => Kn(({ s: b }) => qt.has(b) || d?.has(b) ? null : b);
  function hn(b) {
    const A = /* @__PURE__ */ new Set(), O = ({ s: B }) => !A.has(B) && !d.asked(B), f = (B) => O(B) ? B.s : null, M = (B) => vs(g, B).find(O)?.s;
    for (const B of [f, M])
      for (let $; A.size < b && ($ = Kn(B)); ) A.add($);
    return [...A];
  }
  async function na() {
    if (!a.readAhead || a.sparing || vn >= Zi) return;
    vn++;
    let b = 0;
    for (let A; Y && !N && b < 3 && (A = _n()) !== null; ) {
      qt.add(A);
      try {
        await (await fetch(Sr(A), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, qt.delete(A), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    vn--;
  }
  let aa = 0;
  function Pa() {
    Y && (fe = window.scrollY, !aa && (aa = requestAnimationFrame(() => {
      aa = 0;
      const b = te();
      Be(), Bt && Vr(), ht(b) && pe();
    })));
  }
  let kn = null;
  function Ua() {
    const b = gn(s, te(), te() + window.innerHeight), A = [];
    if (b)
      for (const O of s.slice(b[0], b[1] + 1))
        for (let f = O.from; f < O.to; f++)
          A.push({ id: r[f].id, at: f, offset: O.top - te() });
    return A;
  }
  function Gn() {
    if (kn?.y === window.scrollY) return [kn.anchor];
    const b = Ua(), A = b.filter((O) => O.offset >= t.offsetTop);
    return A.length ? A : b;
  }
  function Sn(b, A = null) {
    Ka(), za = $e = null;
    const O = A ?? Ua(), f = !d && !b && g === k;
    k = g;
    for (const [be, De] of Array.from(l))
      f && !De.classList.contains("backed") ? ye.add(be) : Re(be, De);
    s.length = 0, Le(), u.length = 0, h = 0, C = 0, d?.spoil();
    const M = O.find((be) => be.offset >= t.offsetTop) ?? O[0];
    let B = kn && kn.y === window.scrollY ? kn.anchor : M;
    if (b) {
      b();
      const be = new Map(r.flatMap((Oe, Je) => (Oe.m ?? [Oe]).map((nt) => [nt.id, Je]))), De = O.filter((Oe) => be.has(Oe.id)).map((Oe) => ({ ...Oe, at: be.get(Oe.id), by: Math.abs(be.get(Oe.id) - Oe.at) }));
      B = De.reduce((Oe, Je) => Je.by < Oe.by ? Je : Oe, De[0]);
    }
    se(F);
    const $ = B && s.find((be) => be.to > B.at);
    $ && window.scrollY > 0 ? (window.scrollTo(0, $.top + t.offsetTop - B.offset), kn = { anchor: B, y: window.scrollY }) : kn = null, Be(!0);
    for (const be of ye) Re(be, l.get(be));
    a.laid?.(), ht() && pe();
  }
  let Ne = null, za = null;
  const zo = () => Y && d !== null && vt(te(), window.innerHeight);
  function Rs(b, A) {
    const O = b.rows.find((f) => f.to > A.at) ?? b.rows[b.rows.length - 1];
    return b.middle = A.at < 0 ? 0 : O.top + O.height / 2, b;
  }
  function qr(b) {
    const A = -ur(b), O = gn(b.rows, A, A + window.innerHeight) ?? [0, 0], { from: f } = b.rows[O[0]], { to: M } = b.rows[O[1]];
    return (B) => qm(Ca(B).rows, f, M);
  }
  function Ca(b) {
    let A = Ne.views.get(b);
    if (A) return A;
    A = b === Ne.began ? { rows: s, packed: h } : { rows: [] }, A.packed ??= no(A.rows, r, 0, T, F, g, _, w, b);
    const O = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: b, items: r, width: T, look: g, whole: O.top + O.height + tn }), Ne.views.set(b, Rs(A, Ne.anchor)), A;
  }
  function Ps() {
    const b = window.scrollY;
    if (!Ne && za?.y === b) return za.anchor;
    if (b <= 0) return { at: -1, y: t.offsetTop };
    const A = (t.offsetTop + window.innerHeight) / 2, [O] = gn(s, te() + A, te() + A), f = (B) => Math.abs(B.x + B.w / 2 - T / 2), { index: M } = Ma(s[O], r, T, g).reduce((B, $) => f($) < f(B) ? $ : B);
    return { at: M, y: s[O].top + s[O].height / 2 - te() };
  }
  function Co(b) {
    const A = performance.now();
    if (!Ne) {
      const O = Ps(), f = t.offsetTop;
      Ne = {
        began: E,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: E,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: f,
        foot: document.documentElement.scrollHeight - f - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(dr)
      }, Ne.a = Ca(E), clearTimeout(et), clearTimeout(Ge), cancelAnimationFrame(we);
    }
    Ne.dragged = A - Ne.since < ec, Ne.since = A, S = b, E = Rr(b);
  }
  const ur = (b) => Bm({
    middle: b.middle,
    y: Ne.anchor.y,
    whole: b.whole,
    head: Ne.head,
    foot: F ? Ne.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Yr(b) {
    const A = Ne.dragged && b - Ne.since < ec;
    let O = A ? S : E;
    if (Ne.b && !A) {
      const { a: { size: f }, b: { size: M } } = Ne;
      if (O > Math.min(f, M) && O < Math.max(f, M)) {
        const B = qr(Ne.a);
        O = Gi(B(E), B(f), B(M)) < 0.5 ? f : M;
      }
    }
    for (Object.assign(Ne, Fm(Ne, O, Math.min(40, b - Ne.then), A), { then: b }); ; ) {
      if (!Ne.b) {
        const { size: M, a: B } = Ne;
        if (M === B.size) return 0;
        const $ = M > B.size ? Math.max(M, O) : Math.min(M, O), be = Ki(B.size, $, A ? qr(B) : null);
        if (be === null) return 0;
        Ne.b = Ca(be);
      }
      const f = Gi(Ne.size, Ne.a.size, Ne.b.size);
      if (f > 0 && f < 1) return f;
      f >= 1 && (Ne.a = Ne.b), Ne.b = null;
    }
  }
  function dr() {
    const b = performance.now(), A = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - Ne.y) > A) {
      Ne.anchor = Ps();
      for (const Je of Ne.views.values()) Rs(Je, Ne.anchor);
      Ne.near = Ne.ahead = null;
    } else O !== Ne.y && (Ne.anchor = { ...Ne.anchor, y: Ne.anchor.y - (O - Ne.y) });
    Ne.y = O;
    const f = Yr(b), { a: M } = Ne, B = Ne.b ?? M, $ = [M, B].map(ur), be = (Je) => Je?.a === M && Je.b === B && Je.spans.every(([nt, Ft], Kt) => -$[Kt] >= nt && A - $[Kt] <= Ft);
    be(Ne.near) ? Ne.b && zs(A) : (Ne.near = be(Ne.ahead) ? Ne.ahead : Wa(M, B, A), Ne.ahead = null, fr(Ne.near, A), Ur());
    const { near: De } = Ne, Oe = O - Ne.head;
    t.classList.add("zooming"), d.glide(De, $.map((Je, nt) => Je + De.down[nt]), f, { width: T, top: Oe, vh: A }), Kr($, f, Oe), !Ne.b && Ne.size === E && b - Ne.since > t0 ? Cs() : Ne.frame = requestAnimationFrame(dr);
  }
  function Wa(b, A, O) {
    const f = O * 0.4, M = [b, A].map(ur).map((be) => [-be - f, O - be + f]), B = Hm(b, A, M[0], M[1]), $ = Wr(A, 1, B);
    return b !== A && $.push(...Wr(b, 0, B)), { a: b, b: A, near: B, items: r, look: g, down: M.map(([be]) => be), spans: M, signs: $ };
  }
  function fr(b, A) {
    const [{ down: O }, f] = [b, A / 2 + A * 0.4], M = [];
    for (const { index: B, a: $, b: be } of b.near)
      yl(Math.max($.w, $.h, be.w, be.h) * devicePixelRatio) && M.push({ s: r[B].s, away: Math.abs(be.y + be.h / 2 - O[1] - f) });
    $e = null, d.want(M.sort((B, $) => B.away - $.away).map(({ s: B }) => B));
  }
  function zs(b) {
    if (Ne.ahead) return;
    const { a: A, b: O } = Ne, f = O.size > A.size ? 1 / 0 : 0;
    let M = !1;
    const B = qr(O), $ = Ki(O.size, f, (be) => Ne.views.has(be) ? B(be) : M ? f : (M = !0, B(be)));
    $ !== null && !M && (Ne.ahead = Wa(O, Ca($), b));
  }
  function Ur() {
    for (const { el: b } of Ne.signs) b.remove();
    Ne.signs = Ne.near.signs, t.append(...Ne.signs.map(({ el: b }) => b));
  }
  function Wr(b, A, O) {
    const f = /* @__PURE__ */ new Map();
    for (const De of O)
      (A ? De.only >= 0 : De.only < 0) && f.set(De.index, De);
    const M = [];
    if (!f.size) return M;
    const B = Math.max(...f.keys()), $ = Math.min(...f.keys()), be = b.rows.filter((De) => De.to > $ && De.from <= B);
    for (const De of be.flatMap((Oe) => Wo(Oe, r, T, g))) {
      const Oe = f.get(De.at);
      if (!Oe) continue;
      const Je = a.makeHead();
      Je.classList.add("adrift"), _e(Je, De);
      const nt = A ? Oe.b : Oe.a;
      M.push({ el: Je, box: Oe, right: De.x - nt.x, down: De.top - nt.top });
    }
    return M;
  }
  function Kr(b, A, O) {
    for (const { el: f, box: M, right: B, down: $ } of Ne.signs) {
      const be = M.a.top + b[0], De = M.a.x + (M.b.x - M.a.x) * A + B, Oe = be + (M.b.top + b[1] - be) * A + $ + O;
      f.style.transform = "translate(" + De.toFixed(2) + "px," + Oe.toFixed(2) + "px)", M.only && (f.style.opacity = jm(M.only, A).toFixed(3));
    }
  }
  function Ka() {
    if (Ne) {
      cancelAnimationFrame(Ne.frame);
      for (const { el: b } of Ne.signs) b.remove();
      Ne = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Cs() {
    const { a: b, anchor: A } = Ne, O = Math.round(Ne.head - ur(b));
    if (Ka(), b.rows !== s) {
      for (const [f, M] of Array.from(l)) Re(f, M);
      Le(), u.length = 0, s.length = 0;
      for (const f of b.rows) {
        s.push(f);
        for (const M of Wo(f, r, T, g)) o.push(M);
      }
      h = b.packed, C = b.whole, se(F);
    }
    if (kn = null, !Y) {
      fe = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), de = fe = window.scrollY, ke = performance.now(), Me = 0, za = { anchor: A, y: window.scrollY }, Be(), a.laid?.(), ht() && pe();
  }
  function Ga() {
    Ne && (Ne.a = Ca(E), Cs());
  }
  async function Os() {
    const b = ++D;
    N = !0, K({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const be = gn(s, te(), te() + window.innerHeight * (1 + Qo));
      return be ? s[be[1]].to : 0;
    }, O = [], f = /* @__PURE__ */ new Map(), M = () => {
      if (!Se || window.scrollY <= 0) return O.length >= A();
      const be = Gn(), De = be.filter((Oe) => f.has(Oe.id)).map((Oe) => f.get(Oe.id));
      return De.length * 2 > be.length && O.length >= Math.max(...De) + 2 * Ua().length;
    };
    let B = null, $ = !1;
    try {
      do {
        const De = await a.fetchPage(B);
        if (b !== D) return;
        for (const Oe of De.photos) {
          if (Se) for (const Je of Oe.m ?? [Oe]) f.set(Je.id, O.length);
          O.push(Oe);
        }
        B = De.next, qe(De);
      } while (B !== null && !M());
      const be = Se ? Gn() : null;
      Se = !1, N = !1, L = B, F = B === null, Sn(() => {
        r.length = 0;
        for (const De of O) r.push(De);
      }, be);
    } catch (be) {
      $ = !0, b === D && K({ error: String(be) });
    } finally {
      b === D && ($ && (N = !1), K({ loading: !1, count: r.length, exhausted: F, total: I, tiles: P, stacked: z }), $ || Dt());
    }
  }
  function Gr() {
    if (!Y) return;
    const b = t.clientWidth;
    b === T || b <= 0 || (T = b, Sn());
  }
  let Ls = !1, Bt = null, fa = 0, zn = null, Oa = !1;
  function vr(b, A) {
    const O = t.getBoundingClientRect();
    return { x: b - O.left, y: A - O.top };
  }
  function Ns(b) {
    zn || (zn = document.createElement("div"), zn.className = "marquee", t.appendChild(zn)), zn.hidden = !1, zn.style.width = b.right - b.left + "px", zn.style.height = b.bottom - b.top + "px", zn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Vr() {
    if (!Bt) return;
    const { x: b, y: A } = vr(Bt.cx, Bt.cy);
    if (!Bt.live) {
      if (Math.abs(b - Bt.ax) < $i && Math.abs(A - Bt.ay) < $i) return;
      Bt.live = !0, a.sweepStart(Bt.index === null ? null : r[Bt.index], Bt.index);
    }
    const O = {
      left: Math.min(Bt.ax, b),
      right: Math.max(Bt.ax, b),
      top: Math.min(Bt.ay, A),
      bottom: Math.max(Bt.ay, A)
    };
    Ns(O), a.sweepMove(Ko(s, r, T, O, g).map((f) => r[f]));
  }
  function Is(b) {
    if (Ga(), Oa = !1, !Ls || b.button !== 0 || b.shiftKey) return;
    const { x: A, y: O } = vr(b.clientX, b.clientY), M = Ko(s, r, T, { left: A, top: O, right: A, bottom: O }, g);
    Bt = {
      ax: A,
      ay: O,
      cx: b.clientX,
      cy: b.clientY,
      index: M.length ? M[0] : null,
      live: !1
    }, window.addEventListener("pointermove", hr), window.addEventListener("pointerup", La), window.addEventListener("pointercancel", La);
  }
  function hr(b) {
    Bt && (Bt.cx = b.clientX, Bt.cy = b.clientY, !fa && (fa = requestAnimationFrame(() => {
      fa = 0, Vr();
    })));
  }
  function La(b) {
    if (!Bt) return;
    window.removeEventListener("pointermove", hr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), cancelAnimationFrame(fa), fa = 0, Bt.cx = b.clientX, Bt.cy = b.clientY, Vr();
    const A = Bt.live;
    Bt = null, zn && (zn.hidden = !0), A && (Oa = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Is);
  function Xr(b) {
    const A = b.target.closest(".tile");
    if (A || !d) return A;
    const { x: O, y: f } = vr(b.clientX, b.clientY), [M] = Ko(s, r, T, { left: O, top: f, right: O, bottom: f }, g);
    return M === void 0 ? null : (Be(!0), l.get(M) ?? null);
  }
  function Ds(b) {
    if (Oa) {
      Oa = !1;
      return;
    }
    const A = b.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], b);
      return;
    }
    const O = Xr(b);
    if (!O || !t.contains(O)) return;
    const f = Number(O.dataset.index), M = r[f];
    M && a.activate && a.activate(M, b, O, f);
  }
  t.addEventListener("click", Ds);
  let gr = null;
  const Oo = matchMedia("(prefers-reduced-motion: reduce)");
  function pr(b) {
    const A = Xt.get(b.target.closest(".tile"));
    for (const f of A?.cards ?? []) f.classList.remove("prompt");
    const O = b.type === "pointerover" && b.pointerType === "mouse" && !Oo.matches ? A?.deck : null;
    O !== gr && (gr?.open(!1), O?.open(!0), gr = O);
  }
  t.addEventListener("pointerover", pr), t.addEventListener("pointerleave", pr);
  const Fs = new MutationObserver(m.redraw);
  Fs.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Zr(b) {
    const A = a.menu && Xr(b);
    if (!A) return;
    const O = Number(A.dataset.index);
    r[O] && a.menu(r[O], b, A, O);
  }
  t.addEventListener("contextmenu", Zr), window.addEventListener("scroll", Pa, { passive: !0 });
  let Jr = 0;
  const Qr = new ResizeObserver(() => {
    clearTimeout(Jr), Jr = setTimeout(Gr, 100);
  });
  Qr.observe(t);
  const js = new IntersectionObserver(
    (b) => {
      Y && b.some((A) => A.isIntersecting) && pe();
    },
    { rootMargin: "0px 0px " + Xi + "px 0px" }
  );
  js.observe(n);
  let Bs = 3, $r = 0;
  function es() {
    !a.readAhead || a.sparing || Bs-- <= 0 || ($e = null, d = Tm(t, {
      next: (b) => Y ? hn(b) : [],
      colour: oe,
      arrived: () => {
        d.freshen() && Be();
      },
      idle: Nt,
      lost: () => {
        d = null, Ka(), Sn(), Dt(), $r = setTimeout(() => {
          es(), Dt();
        }, Zm);
      }
    }));
  }
  return T = t.clientWidth, pe(), es(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, A = !1) {
      D++, Se = !1;
      for (const O of Q?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (a.readAhead && r.length) {
        Q = { order: b, beside: A, pictures: [] }, N = !0, jt = yt();
        return;
      }
      N = !1, Wt(b, A), Be(), pe();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const A = typeof b == "number" ? b : null;
      A !== I && (I = A, ne(), K({ total: I }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, A] of ot) a.fillHead(A, o[b], re(o[b].at));
      if (a.fill)
        for (const [b, A] of l)
          a.fill(A, r[b]), G(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, A = S, O = _, f = w) {
      Q && (Object.assign(Q, { order: O, beside: f }), [O, f] = [_, w]);
      const M = b === g && O === _ && f === w;
      if (!(M && A === S)) {
        if (M && (Ne || zo())) {
          Co(A);
          return;
        }
        g = b, S = A, E = Rr(A), _ = O, w = f, T = t.clientWidth, Sn(), Dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== Y && (Y = b, Ga(), clearTimeout(Ge), b && (window.scrollTo(0, fe), Gr(), Be(!0), ae ? this.refresh() : ht() ? pe() : Dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ae = !Y, ae ? Promise.resolve() : (Q ? this.reset(Q.order, Q.beside) : jt = Os(), jt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return Se = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: r[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const A = (f) => f.id === b || f.m?.some((M) => M.id === b);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (A(r[O])) return O;
        if (F) return -1;
        const f = r.length;
        if (await pe(), r.length === f) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      Ne && (Ga(), Be(!0));
      const A = l.get(b);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), e0));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (Ga(); b >= h && !F; ) {
        const M = h;
        if (await pe(), h === M) break;
      }
      const A = s.find((M) => M.to > b);
      if (!A) return null;
      const O = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + A.top - O)), Be(!0);
      const f = l.get(b);
      return f ? { item: r[b], tile: f } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Ga,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Ls = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const A = D, O = xa(r, b, _);
      let f = b;
      for (; f > 0 && xa(r, f - 1, _) === O; ) f--;
      for (; ; ) {
        const M = re(f), B = r.length;
        if (F || f + M.length < B - Kl) return { from: f, day: O, items: M };
        if (await pe(), A !== D || r.length === B) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, A) {
      return r.slice(Math.min(b, A), Math.max(b, A) + 1);
    },
    destroy() {
      D++, Y = !1, t.removeEventListener("click", Ds), t.removeEventListener("pointerover", pr), t.removeEventListener("pointerleave", pr), Fs.disconnect(), m.destroy(), t.removeEventListener("contextmenu", Zr), clearTimeout(Ge), t.removeEventListener("pointerdown", Is), window.removeEventListener("pointermove", hr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), window.removeEventListener("scroll", Pa), Qr.disconnect(), js.disconnect(), clearTimeout(Jr), clearTimeout(et), clearTimeout($r), cancelAnimationFrame(we), cancelAnimationFrame(j), Ka(), d?.destroy(), cancelAnimationFrame(fa), zn?.remove();
    }
  };
}
var h0 = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function rc(t, n) {
  xt(n, !0);
  let a = le(n, "key", 3, ""), r = le(n, "grouped", 3, ""), s = le(n, "total", 3, null), o = le(n, "triage", 3, !1), l = le(n, "look", 3, "plain"), i = le(n, "tall", 3, Hr), c = le(n, "active", 3, !0), u = le(n, "dated", 3, null), d = le(n, "dates", 3, "above"), m = le(n, "excludedDirs", 19, () => []), h = le(n, "selecting", 3, !1), g = le(n, "selectedKeys", 19, () => []), k = le(n, "onActivate", 3, () => {
  }), _ = le(n, "onMenu", 3, null), w = le(n, "onDay", 3, () => {
  }), S = le(n, "onOverride", 3, async () => null), E = le(n, "onExcludeFolder", 3, () => {
  }), C = le(n, "onState", 3, () => {
  }), L = le(n, "onSweepStart", 3, () => {
  }), I = le(n, "onSweepMove", 3, () => {
  }), P = le(n, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ ee(null), F = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(null), T = null, D = "", j = "";
  const K = /* @__PURE__ */ W(() => new Set(g())), Y = { null: "exclude", exclude: "include", include: "clear" };
  function fe(U) {
    const _e = U.toLowerCase().startsWith(Ir.toLowerCase()) ? U.slice(Ir.length + 1) : U;
    return _e.length > 64 ? "…" + _e.slice(-64) : _e;
  }
  function ie(U) {
    const _e = document.createElement("div");
    _e.className = "tile-path", U.appendChild(_e);
    const Le = document.createElement("button");
    Le.className = "chip", Le.type = "button", U.appendChild(Le);
    const re = document.createElement("button");
    re.className = "dirchip", re.type = "button", re.textContent = "Exclude folder", U.appendChild(re);
  }
  function ae(U, _e) {
    const Le = U.querySelector(".tile-path");
    Le && (Le.textContent = _e.p ? fe(_e.p) : "");
    const re = U.querySelector(".dirchip");
    if (re) {
      const ye = mu(_e.p ?? ""), J = ye !== "" && Ul(m(), ye);
      re.hidden = ye === "", re.disabled = J, re.dataset.state = J ? "exclude" : "none", re.title = J ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const me = U.querySelector(".chip");
    me && (me.dataset.state = _e.o || "none", me.textContent = _e.o === "exclude" ? "Excluded" : _e.o === "include" ? "Kept" : "Exclude this file", me.title = _e.o === "exclude" ? "You excluded this file. Click to keep it" : _e.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const Q = /* @__PURE__ */ W(() => d() === "off" ? null : u()), Se = /* @__PURE__ */ W(() => d() === "beside"), se = $1();
  let ce = !0, ne = !1;
  function te() {
    if (ce && e(z).clientWidth > 0) {
      const U = Rr(i());
      se.update(T.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ne, e(Q), e(Se), U), ce = !1;
    }
    return se;
  }
  const Te = (U) => c() ? te().dayAt(U) : void 0;
  let Re = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function xe() {
    ce = !0, e(Q) && requestIdleCallback(() => {
      e(z) && e(Q) && y(Re, te() && ne ? se.months() : []);
    });
  }
  let Ee = null;
  function Pe(U) {
    const _e = U.target.closest(".tile");
    if (!_e || U.ctrlKey || U.altKey || U.metaKey) return;
    const Le = Number(_e.dataset.index);
    if (U.key === "Tab" && U.shiftKey) {
      e(N).tabIndex = -1, setTimeout(() => e(N).tabIndex = 0);
      return;
    }
    if (U.key === "Enter" || U.key === " " && h()) {
      U.preventDefault(), U.repeat || k()(T.at(Le).item, _e, Le, U.shiftKey);
      return;
    }
    const re = te().step(Le, U.key, window.innerHeight - e(z).offsetTop, Ee);
    re && (U.preventDefault(), Ee = re.goal, re.at !== Le && Ue(re.at));
  }
  async function Ue(U) {
    ge(U), T.at(U).tile || await T.walkTo(U), T.focus(U);
  }
  function ge(U) {
    const { top: _e, height: Le, lead: re } = se.rowOf(U), me = _e - re, ye = Le + re, J = h() ? 78 : 14, we = me + ye + e(z).offsetTop + J - window.innerHeight;
    window.scrollY > me ? window.scrollTo(0, me) : window.scrollY < we && window.scrollTo(0, we);
  }
  function Ae() {
    T.finishZoom();
    const U = te().firstBelow(window.scrollY);
    U >= 0 && Ue(U);
  }
  function X(U) {
    const _e = U.target.closest(".tile"), Le = _e && T.at(Number(_e.dataset.index)).item;
    if (!Le) return;
    const re = Le.d ? Sa(Le.d) : "No date";
    _e.setAttribute("role", "button"), _e.setAttribute("aria-label", Le.n > 1 ? `${re}, stack of ${Le.n}` : re);
  }
  function ve() {
    e(N).tabIndex = 0, e(N).addEventListener("focus", Ae), e(z).addEventListener("keydown", Pe), e(z).addEventListener("pointerdown", () => Ee = null), e(z).addEventListener("focusin", X);
  }
  function He(U) {
    const _e = document.createElement("span");
    _e.className = "tick", U.appendChild(_e);
  }
  function Xe(U, _e) {
    U.dataset.selected = e(K).has(_o(_e)) ? "on" : "off";
  }
  function Ke() {
    const U = document.createElement("div");
    U.className = "day", U.setAttribute("role", "heading"), U.setAttribute("aria-level", "2");
    const _e = document.createElement("button");
    _e.type = "button", _e.className = "day-name", _e.tabIndex = -1;
    const Le = document.createElement("button");
    return Le.type = "button", Le.className = "day-all", Le.tabIndex = -1, U.append(_e, Le), U;
  }
  function je(U, _e, Le, re) {
    const me = Yf(_e, Le);
    U.replaceChildren(...["date", "weekday", "month", "year"].map((ye) => {
      const J = document.createElement("span");
      return J.className = ye, J.textContent = me[ye], J;
    })), U.classList.toggle("first", Le), U.classList.toggle("leads", re);
  }
  function rt(U, { day: _e, month: Le, w: re, beside: me, leads: ye }, J) {
    U.classList.toggle("beside", me === !0);
    const [we, et] = U.children;
    me ? je(we, _e, Le, ye) : we.replaceChildren(...Uf(_e, Le, re).flatMap(([Ye, tt], Ze) => {
      const ft = document.createElement("strong");
      return ft.textContent = Ye, [Ze ? " · " : "", ft, tt && " " + tt];
    }));
    const st = _e ? Sa(_e) : "No date";
    we.title = h() || !_e ? "" : `See only ${st}`;
    const lt = h() ? J.filter((Ye) => e(K).has(_o(Ye))).length : 0, Be = lt ? lt === J.length ? "all" : "some" : "none";
    et.dataset.state = Be, et.title = Be === "all" ? "Deselect the whole day" : "Select the whole day", et.setAttribute("aria-label", `Select the whole day, ${st}`), et.setAttribute("aria-pressed", Be === "some" ? "mixed" : String(Be === "all"));
  }
  cn(() => (T = v0(e(z), e(F), {
    fetchPage: (U) => n.fetchPage(U),
    thumbHash: Hl,
    average: Lv,
    readAhead: !o(),
    sparing: sn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ie : He,
    fill: o() ? ae : Xe,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => e(Q)),
    beside: en(() => e(Se)),
    makeHead: Ke,
    fillHead: rt,
    head: ({ day: U, at: _e }, Le) => {
      Le.target.closest(".day-all, .day-name") && w()(U, _e);
    },
    laid: xe,
    menu: _() ? (U, _e, Le, re) => {
      _e.preventDefault(), _()(U, Le, re, _e.clientX, _e.clientY);
    } : null,
    onState: (U) => {
      ne = U.exhausted ?? ne, xe(), C()(U);
    },
    sweepStart: (U, _e) => L()(U, _e),
    sweepMove: (U) => I()(U),
    sweepEnd: () => P()(),
    activate: async (U, _e, Le, re) => {
      if (_e.target.closest(".dirchip")) {
        E()(U);
        return;
      }
      if (!_e.target.closest(".chip")) {
        k()(U, Le, re, _e.shiftKey);
        return;
      }
      const me = Y[U.o ?? "null"];
      U.o = await S()(U, me), ae(Le, U);
    }
  }), D = a(), j = r(), T.setSweeping(h()), T.setActive(c()), o() || ve(), () => T?.destroy())), Rt(() => {
    T?.setSweeping(h());
  }), Rt(() => {
    const U = a(), _e = r(), Le = s(), re = c(), me = l(), ye = i(), J = e(Q), we = e(Se);
    T && (T.setActive(re), re && (ce = !0, U !== D ? (D = U, y(Re, []), T.setLook(me, ye), T.reset(J, we)) : (T.setLook(me, ye, J, we), _e !== j && T.regroup()), j = _e, Le !== null && T.setTotal(Le)));
  });
  function Qe() {
    T?.finishZoom();
  }
  function $e(U) {
    return T?.walkTo(U);
  }
  function it() {
    return T?.refresh();
  }
  function mt(U) {
    return T?.at(U);
  }
  function Fe(U) {
    T?.focus(U);
  }
  async function Ge(U) {
    return await T?.indexOf(U) ?? -1;
  }
  function ue(U) {
    T?.flash(U);
  }
  function de(U, _e) {
    return T?.itemsBetween(U, _e) ?? [];
  }
  async function ke(U) {
    return await T?.dayAround(U) ?? { from: U, day: null, items: [] };
  }
  let Me = "";
  Rt(() => {
    const U = m().join(`
`);
    !T || U === Me || (Me = U, T.refill());
  });
  let ct = null, dt = !1;
  Rt(() => {
    const U = g(), _e = h();
    !T || U === ct && _e === dt || (ct = U, dt = _e, T.refill());
  });
  var St = {
    finishZoom: Qe,
    walkTo: $e,
    refresh: it,
    tileAt: mt,
    focusTile: Fe,
    indexOf: Ge,
    flash: ue,
    itemsBetween: de,
    dayAround: ke
  }, G = h0();
  wt("resize", Gt, () => ce = !0);
  var oe = Ve(G);
  {
    var ze = (U) => {
      {
        let _e = /* @__PURE__ */ W(() => !c());
        sm(U, {
          dayAt: Te,
          get months() {
            return e(Re);
          },
          get hidden() {
            return e(_e);
          }
        });
      }
    };
    V(oe, (U) => {
      e(Q) && U(ze);
    });
  }
  var Ce = p(oe, 2);
  mn(Ce, (U) => y(N, U), () => e(N));
  var ot = p(Ce, 2);
  let ut;
  var Ie = v(ot);
  return mn(Ie, (U) => y(F, U), () => e(F)), mn(ot, (U) => y(z, U), () => e(z)), H(() => {
    he(Ce, "hidden", !c()), ut = We(ot, 1, "canvas", null, ut, { selecting: h() }), he(ot, "hidden", !c());
  }), x(t, G), kt(St);
}
const Nu = "photos.stack", sc = { on: !0, level: null };
function g0(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...sc };
  }
  return n === null || typeof n != "object" ? { ...sc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function p0() {
  return g0(localStorage.getItem(Nu));
}
function oc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(Nu, JSON.stringify(a)), a;
}
function m0(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function lc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var _0 = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), b0 = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), w0 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), y0 = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), x0 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), k0 = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), S0 = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), M0 = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), E0 = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function T0(t, n) {
  xt(n, !0);
  let a = le(n, "rows", 19, () => []), r = le(n, "rules", 19, () => []), s = le(n, "root", 3, null), o = le(n, "picked", 3, null), l = le(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => n.screen.rule !== !1);
  function c(k) {
    const _ = n.screen.id === 0 && r().find((w) => w.predicate === k.key)?.term;
    return _ ? go(_) : n.screen.label ? n.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ W(() => new Map(a().map((k) => [
    k.key,
    n.screen.rule === !1 ? null : _u(r(), n.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = Tn(), h = Ve(m);
  {
    var g = (k) => {
      var _ = E0(), w = v(_), S = v(w), E = v(S);
      {
        var C = (N) => {
          var T = _0();
          x(N, T);
        };
        V(E, (N) => {
          e(i) && N(C);
        });
      }
      var L = p(E), I = v(L), P = p(L, 3);
      {
        var z = (N) => {
          var T = b0(), D = v(T);
          H(() => q(D, n.screen.heading[1])), x(N, T);
        };
        V(P, (N) => {
          n.screen.heading[1] && N(z);
        });
      }
      var F = p(w);
      pt(F, 21, a, Zn, (N, T, D) => {
        const j = /* @__PURE__ */ W(() => e(u).get(e(T).key));
        var K = M0();
        let Y;
        var fe = v(K);
        {
          var ie = (ge) => {
            const Ae = /* @__PURE__ */ W(() => l().has(e(T).key));
            var X = y0(), ve = v(X);
            let He;
            var Xe = v(ve);
            {
              var Ke = (je) => {
                var rt = w0();
                x(je, rt);
              };
              V(Xe, (je) => {
                e(Ae) && je(Ke);
              });
            }
            H(
              (je) => {
                He = We(ve, 1, "check svelte-1v3p82v", null, He, { on: e(Ae) }), he(ve, "aria-checked", e(Ae)), he(ve, "aria-label", `Tick ${je ?? ""}`);
              },
              [() => c(e(T))]
            ), Z("click", ve, (je) => {
              je.stopPropagation(), n.oncheck(e(T), D, je.shiftKey);
            }), x(ge, X);
          };
          V(fe, (ge) => {
            e(i) && ge(ie);
          });
        }
        var ae = p(fe), Q = v(ae), Se = v(Q);
        {
          var se = (ge) => {
            var Ae = x0(), X = v(Ae);
            H(() => {
              he(Ae, "aria-label", d[e(j)]), he(X, "d", e(j) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(ge, Ae);
          };
          V(Se, (ge) => {
            e(j) && ge(se);
          });
        }
        var ce = p(Q, 2);
        {
          var ne = (ge) => {
            var Ae = k0(), X = v(Ae);
            H(
              (ve) => {
                he(Ae, "aria-pressed", o() === e(T).key), q(X, ve);
              },
              [() => c(e(T))]
            ), x(ge, Ae);
          }, te = (ge) => {
            var Ae = Ut();
            H((X) => q(Ae, X), [() => c(e(T))]), x(ge, Ae);
          };
          V(ce, (ge) => {
            n.screen.sheet !== !1 ? ge(ne) : ge(te, -1);
          });
        }
        var Te = p(ae), Re = v(Te), xe = p(Te), Ee = v(xe), Pe = p(xe);
        {
          var Ue = (ge) => {
            var Ae = S0(), X = v(Ae);
            H(() => q(X, e(T).detail ?? "")), x(ge, Ae);
          };
          V(Pe, (ge) => {
            n.screen.heading[1] && ge(Ue);
          });
        }
        H(
          (ge, Ae) => {
            Y = We(K, 1, "svelte-1v3p82v", null, Y, {
              picked: o() === e(T).key,
              clickable: n.screen.sheet !== !1
            }), We(Q, 1, `mark ${e(j) ?? "" ?? ""}`, "svelte-1v3p82v"), he(Q, "title", d[e(j)] ?? ""), q(Re, ge), q(Ee, Ae);
          },
          [() => gt(e(T).paths), () => In(e(T).bytes)]
        ), Z("click", K, () => n.onpick(e(T))), x(N, K);
      }), H(() => q(I, n.screen.heading[0] ?? "")), x(k, _);
    };
    V(h, (k) => {
      a().length && k(g);
    });
  }
  x(t, m), kt();
}
Pt(["click"]);
var A0 = /* @__PURE__ */ Rn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), R0 = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), P0 = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), z0 = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ic(t, n) {
  xt(n, !0);
  let a = le(n, "error", 3, !1), r = le(n, "action", 3, null), s = le(n, "onclose", 3, () => {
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
  var u = z0();
  let d;
  var m = v(u);
  {
    var h = (C) => {
      var L = A0();
      x(C, L);
    };
    V(m, (C) => {
      a() && C(h);
    });
  }
  var g = p(m, 2), k = v(g), _ = p(g, 2);
  {
    var w = (C) => {
      var L = R0(), I = v(L);
      H(() => q(I, r().label)), Z("click", L, () => {
        r().run(), s()();
      }), x(C, L);
    };
    V(_, (C) => {
      r() && C(w);
    });
  }
  var S = p(_, 2);
  {
    var E = (C) => {
      var L = P0();
      Z("click", L, () => s()()), x(C, L);
    };
    V(S, (C) => {
      a() && C(E);
    });
  }
  nn(u, (C) => an?.(C)), H(() => {
    d = We(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), q(k, n.text);
  }), wt("pointerenter", u, i), wt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), ta(1, u, () => ho, () => ({ duration: 180 })), ta(2, u, () => ho, () => ({ duration: 120 })), x(t, u), kt();
}
Pt(["focusin", "focusout", "click"]);
var C0 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), O0 = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), L0 = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), N0 = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), I0 = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), D0 = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), F0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), j0 = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), B0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), H0 = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), q0 = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Y0(t, n) {
  xt(n, !0);
  let a = le(n, "version", 3, 0), r = le(n, "excludedDirs", 19, () => []), s = le(n, "picked", 3, null), o = le(n, "busy", 3, !1), l = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Set()));
  async function d(S) {
    y(c, new Set(e(c)).add(S), !0);
    const E = await n.onload(S), C = new Map(e(l)), L = new Set(e(u));
    E ? (C.set(S, E), L.delete(S)) : L.add(S), y(l, C, !0), y(u, L, !0), y(c, new Set([...e(c)].filter((I) => I !== S)), !0);
  }
  function m(S) {
    if (e(i).has(S)) {
      y(i, new Set([...e(i)].filter((E) => E !== S)), !0);
      return;
    }
    y(i, new Set(e(i)).add(S), !0), e(l).has(S) || d(S);
  }
  let h = -1;
  Rt(() => {
    const S = a();
    if (S !== h) {
      h = S, e(i).has(n.root) || y(i, new Set(e(i)).add(n.root), !0);
      for (const E of e(i)) d(E);
    }
  });
  const g = /* @__PURE__ */ W(() => {
    const S = [], E = (P, z, F, N, T, D) => {
      const j = e(l).get(P), K = e(i).has(P);
      if (S.push({
        key: P,
        name: z,
        depth: F,
        paths: N,
        bytes: T,
        deeper: D,
        expanded: K,
        here: j?.here ?? null,
        truncated: !!j?.truncated,
        loading: e(c).has(P),
        failed: e(u).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ul(r(), P)
      }), !(!K || !j))
        for (const Y of j.children)
          E(Y.path, Y.name, F + 1, Y.paths, Y.bytes, Y.deeper);
    }, C = e(l).get(n.root), L = C ? C.children.reduce((P, z) => P + z.paths, 0) + C.here.paths : 0, I = C ? C.children.reduce((P, z) => P + z.bytes, 0) + C.here.bytes : 0;
    return E(n.root, n.root, 0, L, I, !0), S;
  }), k = 8;
  var _ = q0(), w = p(v(_), 2);
  pt(w, 17, () => e(g), (S) => S.key, (S, E) => {
    var C = H0(), L = Ve(C);
    let I;
    var P = v(L);
    let z;
    var F = p(P, 2);
    {
      var N = (xe) => {
        var Ee = O0(), Pe = v(Ee);
        {
          var Ue = (Ae) => {
            var X = Ut("…");
            x(Ae, X);
          }, ge = (Ae) => {
            var X = C0(), ve = v(X);
            H(() => he(ve, "d", e(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Ae, X);
          };
          V(Pe, (Ae) => {
            e(E).loading ? Ae(Ue) : Ae(ge, -1);
          });
        }
        H(() => {
          he(Ee, "aria-expanded", e(E).expanded), he(Ee, "aria-label", `${e(E).expanded ? "Close" : "Open"} ${e(E).name ?? ""}`), he(Ee, "title", e(E).expanded ? "Close" : "Open");
        }), Z("click", Ee, () => m(e(E).key)), x(xe, Ee);
      }, T = (xe) => {
        var Ee = L0();
        x(xe, Ee);
      };
      V(F, (xe) => {
        e(E).deeper ? xe(N) : xe(T, -1);
      });
    }
    var D = p(F, 2);
    {
      var j = (xe) => {
        var Ee = N0(), Pe = v(Ee);
        H(() => q(Pe, e(E).key)), x(xe, Ee);
      }, K = (xe) => {
        var Ee = I0(), Pe = v(Ee);
        H(() => {
          he(Ee, "title", `Show the kept files in ${e(E).key ?? ""}`), q(Pe, e(E).name);
        }), Z("click", Ee, () => n.onpick(e(E))), x(xe, Ee);
      };
      V(D, (xe) => {
        e(E).depth === 0 ? xe(j) : xe(K, -1);
      });
    }
    var Y = p(D, 2), fe = v(Y), ie = p(Y, 2), ae = v(ie), Q = p(ie, 2), Se = v(Q);
    {
      var se = (xe) => {
        var Ee = D0();
        H(() => {
          Ee.disabled = o() || e(E).excluded, he(Ee, "aria-label", `Exclude ${e(E).name ?? ""}`), he(Ee, "title", e(E).excluded ? "Already excluded" : `Exclude everything in ${e(E).key}, subfolders included. Saved at once.`);
        }), Z("click", Ee, () => n.onexclude(e(E))), x(xe, Ee);
      };
      V(Se, (xe) => {
        e(E).depth > 0 && xe(se);
      });
    }
    var ce = p(L, 2);
    {
      var ne = (xe) => {
        var Ee = F0();
        let Pe;
        H((Ue) => Pe = Ot(Ee, "", Pe, Ue), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
          })
        ]), x(xe, Ee);
      }, te = (xe) => {
        var Ee = j0();
        let Pe;
        var Ue = v(Ee);
        H(
          (ge, Ae, X) => {
            Pe = Ot(Ee, "", Pe, ge), q(Ue, `${Ae ?? ""} files directly inside · ${X ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
            }),
            () => gt(e(E).here.paths),
            () => In(e(E).here.bytes)
          ]
        ), x(xe, Ee);
      };
      V(ce, (xe) => {
        e(E).expanded && e(E).failed ? xe(ne) : e(E).expanded && e(E).here && e(E).here.paths > 0 && xe(te, 1);
      });
    }
    var Te = p(ce, 2);
    {
      var Re = (xe) => {
        var Ee = B0();
        let Pe;
        H((Ue) => Pe = Ot(Ee, "", Pe, Ue), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
          })
        ]), x(xe, Ee);
      };
      V(Te, (xe) => {
        e(E).truncated && xe(Re);
      });
    }
    H(
      (xe, Ee, Pe) => {
        I = We(L, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(E).key,
          gone: e(E).excluded
        }), z = Ot(P, "", z, xe), q(fe, Ee), q(ae, Pe);
      },
      [
        () => ({ width: `${Math.min(e(E).depth, k) * 11}px` }),
        () => gt(e(E).paths),
        () => In(e(E).bytes)
      ]
    ), x(S, C);
  }), x(t, _), kt();
}
Pt(["click"]);
var U0 = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), W0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), K0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), G0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), V0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), X0 = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), Z0 = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), J0 = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Q0(t, n) {
  xt(n, !0);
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
        ["headerSide", "Sides", 0, (j) => Math.floor(j / 2), 1],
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
  let i = /* @__PURE__ */ ee(At(Jf())), c = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(At(ql())), m = /* @__PURE__ */ ee(At(window.innerWidth));
  const h = (j) => e(d) === "light" ? j.light : j.dark, g = (j) => j in Qa ? Qa : ya, k = (j) => `rgba(${j.r}, ${j.g}, ${j.b}, ${j.a})`, _ = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const j = localStorage.getItem(a);
    if (j)
      try {
        y(i, Bo(JSON.parse(j)), !0);
        return;
      } catch {
      }
    Dl();
  });
  function w(j) {
    y(i, Bo({ ...e(i), ...j }), !0), localStorage.setItem(a, JSON.stringify(e(i))), y(u, !1);
  }
  function S(j) {
    y(i, Bo(j), !0), localStorage.setItem(a, JSON.stringify(e(i))), y(u, !1);
  }
  function E(j) {
    w({ [j]: g(j)[j] });
  }
  function C() {
    y(d, Yl(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function L() {
    await navigator.clipboard.writeText(e(_)), y(u, !0);
  }
  var I = J0();
  let P;
  var z = v(I), F = p(v(z), 4), N = v(F), T = p(z, 2);
  {
    var D = (j) => {
      var K = Z0();
      {
        const He = (Ke, je = Ct, rt = Ct, Qe = Ct) => {
          var $e = U0();
          let it;
          H(() => {
            it = We($e, 1, "undo svelte-1hh0fwb", null, it, { idle: !rt() }), he($e, "aria-label", `Reset ${je() ?? ""}`);
          }), Z("click", $e, function(...mt) {
            Qe()?.apply(this, mt);
          }), x(Ke, $e);
        };
        var Y = p(v(K), 2);
        pt(Y, 17, () => r, Zn, (Ke, je) => {
          var rt = K0(), Qe = v(rt), $e = v(Qe), it = p(Qe, 2), mt = v(it), Fe = p(it, 2);
          pt(Fe, 17, () => e(je).rows, Zn, (Ge, ue) => {
            var de = /* @__PURE__ */ W(() => nr(e(ue), 5));
            let ke = () => e(de)[0], Me = () => e(de)[1], ct = () => e(de)[2], dt = () => e(de)[3], St = () => e(de)[4];
            const G = /* @__PURE__ */ W(() => e(i)[ke()] !== g(ke())[ke()]), oe = /* @__PURE__ */ W(() => typeof dt() == "function" ? dt()(e(m)) : dt());
            var ze = W0();
            let Ce;
            var ot = v(ze), ut = v(ot), Ie = p(ot, 2), U = p(Ie, 2), _e = p(U, 2);
            He(_e, Me, () => e(G), () => () => E(ke())), H(() => {
              Ce = We(ze, 1, "row svelte-1hh0fwb", null, Ce, { moved: e(G) }), q(ut, Me()), he(Ie, "min", ct()), he(Ie, "max", e(oe)), he(Ie, "step", St()), he(Ie, "aria-label", Me()), wa(Ie, e(i)[ke()]), he(U, "min", ct()), he(U, "max", e(oe)), he(U, "step", St()), he(U, "aria-label", `${Me() ?? ""} value`), wa(U, e(i)[ke()]);
            }), Z("input", Ie, (Le) => w({ [ke()]: Number(Le.currentTarget.value) })), Z("input", U, (Le) => w({ [ke()]: Number(Le.currentTarget.value) })), x(Ge, ze);
          }), H(() => {
            q($e, e(je).title), q(mt, e(je).note);
          }), x(Ke, rt);
        });
        var fe = p(Y, 2), ie = v(fe), ae = p(fe, 2), Q = v(ae), Se = p(ae, 2);
        pt(Se, 17, () => Zf, Zn, (Ke, je) => {
          const rt = /* @__PURE__ */ W(() => h(e(je))), Qe = /* @__PURE__ */ W(() => e(i)[e(rt)]), $e = /* @__PURE__ */ W(() => e(je).base[e(rt)]);
          var it = V0(), mt = v(it), Fe = v(mt), Ge = p(Fe), ue = v(Ge), de = p(mt, 2), ke = v(de), Me = p(de, 2);
          pt(Me, 17, () => o, Zn, (G, oe) => {
            var ze = /* @__PURE__ */ W(() => nr(e(oe), 3));
            let Ce = () => e(ze)[0], ot = () => e(ze)[1], ut = () => e(ze)[2];
            const Ie = /* @__PURE__ */ W(() => e(Qe)[Ce()] !== e($e)[Ce()]);
            var U = G0();
            let _e;
            var Le = v(U), re = v(Le), me = p(Le, 2), ye = p(me, 2), J = p(ye, 2);
            He(J, ot, () => e(Ie), () => () => w({
              [e(rt)]: { ...e(Qe), [Ce()]: e($e)[Ce()] }
            })), H(() => {
              _e = We(U, 1, "row svelte-1hh0fwb", null, _e, { moved: e(Ie) }), q(re, ot()), he(me, "max", ut()), he(me, "step", ut() === 1 ? 0.01 : 1), he(me, "aria-label", `${e(d) ?? ""} ${s[e(je).dark].title ?? ""} ${ot() ?? ""}`), wa(me, e(Qe)[Ce()]), he(ye, "max", ut()), he(ye, "step", ut() === 1 ? 0.01 : 1), he(ye, "aria-label", `${e(d) ?? ""} ${s[e(je).dark].title ?? ""} ${ot() ?? ""} value`), wa(ye, e(Qe)[Ce()]);
            }), Z("input", me, (we) => w({
              [e(rt)]: {
                ...e(Qe),
                [Ce()]: Number(we.currentTarget.value)
              }
            })), Z("input", ye, (we) => w({
              [e(rt)]: {
                ...e(Qe),
                [Ce()]: Number(we.currentTarget.value)
              }
            })), x(G, U);
          });
          var ct = p(Me, 2);
          let dt;
          var St = v(ct);
          H(
            (G, oe) => {
              q(Fe, `${s[e(je).dark].title ?? ""} `), q(ue, e(d)), q(ke, s[e(je).dark].note), dt = Ot(ct, "", dt, G), q(St, oe);
            },
            [
              () => ({ background: k(e(Qe)) }),
              () => k(e(Qe))
            ]
          ), x(Ke, it);
        });
        var se = p(Se, 2), ce = p(v(se), 4);
        let Xe;
        var ne = v(ce), te = v(ne), Te = p(ne, 2);
        He(Te, () => "Blur at the edge", () => e(i).blurEdge !== Qa.blurEdge, () => () => E("blurEdge"));
        var Re = p(se, 2), xe = p(v(Re), 4);
        pt(xe, 21, () => l, Zn, (Ke, je) => {
          var rt = /* @__PURE__ */ W(() => nr(e(je), 2));
          let Qe = () => e(rt)[0], $e = () => e(rt)[1];
          var it = X0(), mt = v(it), Fe = v(mt), Ge = p(mt);
          H(() => {
            q(Fe, Qe()), q(Ge, ` — ${$e() ?? ""}`);
          }), x(Ke, it);
        });
        var Ee = p(Re, 2), Pe = p(v(Ee), 4), Ue = v(Pe), ge = p(Ue, 2), Ae = p(ge, 2), X = v(Ae), ve = p(Pe, 2);
        H(() => {
          q(ie, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), q(Q, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Xe = We(ce, 1, "row toggle svelte-1hh0fwb", null, Xe, { moved: e(i).blurEdge !== Qa.blurEdge }), Af(te, e(i).blurEdge), q(X, e(u) ? "Copied" : "Copy"), wa(ve, e(_));
        }), Z("click", ae, C), Z("change", te, (Ke) => w({ blurEdge: Ke.currentTarget.checked })), Z("click", Ue, () => S(ya)), Z("click", ge, () => S(Qa)), Z("click", Ae, L);
      }
      x(j, K);
    };
    V(T, (j) => {
      e(c) && j(D);
    });
  }
  H(() => {
    P = We(I, 1, "tuner svelte-1hh0fwb", null, P, { folded: !e(c) }), he(F, "title", e(c) ? "Fold away" : "Open"), q(N, e(c) ? "–" : "+");
  }), su("innerWidth", (j) => y(m, j, !0)), Z("click", F, () => y(c, !e(c))), x(t, I), kt();
}
Pt(["click", "input", "change"]);
function $o(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var $0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), e_ = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), t_ = /* @__PURE__ */ R('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), n_ = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), a_ = /* @__PURE__ */ R("<h2> </h2>"), r_ = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), s_ = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), o_ = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), l_ = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), i_ = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), c_ = /* @__PURE__ */ R("<!> <!> <!>", 1), u_ = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), d_ = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), f_ = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), v_ = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), h_ = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), g_ = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), p_ = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), m_ = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), __ = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), b_ = /* @__PURE__ */ R('<button class="svelte-1n46o8q">Add photos</button>'), w_ = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), y_ = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), x_ = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function k_(t, n) {
  xt(n, !0);
  const a = location.pathname === "/tune", r = new Hh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? Vp : gp);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ee(At([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), m = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(null), _ = /* @__PURE__ */ ee(null), w = /* @__PURE__ */ ee(null), S = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee(!1), C = /* @__PURE__ */ ee(!1), L = /* @__PURE__ */ ee(!1), I = /* @__PURE__ */ ee(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ ee(null), z = /* @__PURE__ */ ee(null), F = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(0);
  function T() {
    const f = new URLSearchParams(location.search).get("person");
    return !f || !/^[1-9][0-9]*$/.test(f) ? {} : (history.replaceState(null, "", location.pathname), { person: [f] });
  }
  let D = /* @__PURE__ */ ee(null), j = /* @__PURE__ */ ee(At(T())), K = /* @__PURE__ */ ee("newest");
  const Y = /* @__PURE__ */ W(() => e(K) === "newest" || e(K) === "oldest");
  let fe = /* @__PURE__ */ ee(At(
    ug()
    // how much each style counts in Best photos, remembered too
  ));
  const ie = /* @__PURE__ */ W(() => e(D)?.mix?.sorts.includes(e(K)) ? e(D).mix.groups : null);
  let ae = /* @__PURE__ */ ee(At(
    Wf()
    // "above" their days, "beside" them, or "off"
  )), Q = /* @__PURE__ */ ee(At(p0())), Se = /* @__PURE__ */ ee(At(
    Yg()
    // how large the photographs are drawn, remembered too
  )), se = /* @__PURE__ */ ee(null), ce = /* @__PURE__ */ ee(null), ne = /* @__PURE__ */ ee(null), te = /* @__PURE__ */ ee(null), Te = /* @__PURE__ */ ee(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Re = /* @__PURE__ */ W(() => e(ne) ? e(te) : e(ce)), xe = /* @__PURE__ */ W(() => e(ne) ? e(Te) : e(I)), Ee = /* @__PURE__ */ W(() => e(o) === "grid" && !e(ne) && e(I).total === null ? e(z) : null);
  let Pe = /* @__PURE__ */ ee(null), Ue = /* @__PURE__ */ ee(!1), ge = /* @__PURE__ */ ee(At([])), Ae = /* @__PURE__ */ ee(null), X = null;
  const ve = /* @__PURE__ */ W(() => xi[e(l)]), He = /* @__PURE__ */ W(() => e(ve).table !== !1), Xe = /* @__PURE__ */ W(() => e(He) || e(ve).tree === !0), Ke = /* @__PURE__ */ W(() => e(ve).sheet !== !1 && (e(d) !== null || !e(Xe))), je = /* @__PURE__ */ W(() => ({
    sort: e(K),
    ...e(ie) && { mix: ig(lg(e(fe), e(ie))) },
    ...Object.fromEntries(Object.entries(e(j)).filter(([, f]) => f.length > 0))
  })), rt = /* @__PURE__ */ W(() => ({ ...e(je), ...lc(e(Q)) })), Qe = /* @__PURE__ */ W(() => e(j).kind?.length ? { kind: e(j).kind } : {}), $e = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Qe) })), it = /* @__PURE__ */ W(() => ({ ...e($e), ...lc(e(Q)) })), mt = /* @__PURE__ */ W(() => e(Q).on ? "deck" : "plain"), Fe = /* @__PURE__ */ W(() => e(ge).map((f) => f.key)), Ge = /* @__PURE__ */ W(() => Z1(e(ge))), ue = /* @__PURE__ */ W(() => Cu(e(Q)));
  Rt(() => {
    e(ue), en(() => {
      y(ge, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && y(F, null);
    });
  }), Rt(() => {
    e(rt), en(() => {
      y(Ae, null);
    });
  });
  const de = (f) => e(o) === "grid" ? `grid:${JSON.stringify(f)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, ke = /* @__PURE__ */ W(() => de(e(je))), Me = /* @__PURE__ */ W(() => de(e(rt))), ct = /* @__PURE__ */ W(() => e(ve).rule === !1 || e(m).size === 0 ? [] : e(c).filter((f) => e(m).has(f.key)).map((f) => e(ve).toRule(f, e(i))).filter((f) => f && _u(e(g)?.rules ?? [], f) !== "exclude")), dt = /* @__PURE__ */ W(() => (e(g)?.rules ?? []).filter((f) => f.decision === "exclude" && f.term?.column === "dir_under").map((f) => String(f.term.value).replace(/[\\/]+$/, "").toLowerCase())), St = Df();
  function G(f, M = null) {
    const { text: B, again: $, soon: be } = Jp(f, sn);
    if (sn && M && $ && e(o) === "grid" && !e(ne) && e(I).total === null) {
      const Oe = String(f).includes("/api/") ? "Your photos did not load" : B;
      y(
        z,
        {
          text: Oe,
          soon: be,
          retries: new Set(e(z)?.retries).add(M)
        },
        !0
      );
      return;
    }
    const De = new Set(e(P)?.retries);
    M && $ && De.add(M), y(P, { text: B, retries: De }, !0);
  }
  function oe() {
    const { retries: f } = e(P);
    y(P, null);
    for (const M of f) M();
  }
  function ze() {
    for (const f of e(z).retries) f();
  }
  Rt(() => {
    if (!e(Ee)?.soon) return;
    const f = setInterval(() => document.hidden || ze(), 2e4);
    return () => clearInterval(f);
  });
  async function Ce(f, M = null) {
    try {
      return e(P)?.retries.size || y(P, null), await f();
    } catch (B) {
      return G(B, M), null;
    }
  }
  function ot(f, { undo: M = null } = {}) {
    y(F, { text: f, undo: M }, !0);
  }
  const ut = () => e(Re)?.refresh();
  async function Ie(f) {
    const M = await f;
    return e(P)?.retries.has(ut) && y(P, null), M;
  }
  function U({ error: f, ...M }) {
    return f && G(f, ut), M;
  }
  const _e = lu(
    () => {
      y(E, !0), Ce(async () => {
        const f = e(d), M = f?.at === "end" || f?.at === void 0 ? void 0 : 0, { stale: B, value: $ } = await St(() => Lt.counts(f, M));
        B || (y(g, $, !0), y(k, f, !0));
      }).finally(() => {
        y(E, !1);
      });
    },
    220
  );
  async function Le() {
    y(_, "loading");
    const f = await Ce(() => Lt.files());
    y(_, f, !0), y(S, !1), y(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function re(f = !1) {
    if (e(o) !== "triage" || !e(He)) {
      y(c, [], !0);
      return;
    }
    y(L, !0);
    const M = e(ve).name === "source_folder" && e(i) ? { root: e(i) } : {};
    f && (M.live = "1");
    const B = await Ce(() => Lt.screen(e(ve).name, M));
    y(c, B?.rows ?? [], !0), y(L, !1);
  }
  let me = !1;
  Rt(() => {
    e(l), e(o), en(() => {
      y(u, null), y(d, null), y(i, null), st(), e(o) === "triage" && (re(), _e.now(), me || (me = !0, Le()));
    });
  }), Rt(() => {
    e(i), en(() => {
      e(o) === "triage" && (st(), re());
    });
  });
  async function ye() {
    await Ce(
      async () => {
        y(D, await Lt.facets(), !0);
      },
      ye
    );
  }
  cn(ye), Rt(() => {
    if (!e(D)) return;
    const f = e(D).stacking?.levels ?? [];
    en(() => {
      const M = m0(e(Q), f);
      M !== e(Q) && y(Q, oc(M), !0);
    });
  });
  function J(f, M) {
    y(j, { ...e(j), [f]: M }, !0);
  }
  function we(f) {
    if (e(ve).sheet !== !1) {
      if (e(ve).drill && !e(i)) {
        y(u, f.key, !0), y(
          d,
          {
            ...e(ve).toRule(f, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, f.key, !0), _e();
        return;
      }
      y(u, f.key, !0), y(
        d,
        {
          ...e(ve).toRule(f, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), _e();
    }
  }
  function et(f, M, B) {
    const $ = new Set(e(m)), be = !$.has(f.key), De = B && e(h) !== null ? e(c).findIndex((nt) => nt.key === e(h)) : -1, [Oe, Je] = De < 0 ? [M, M] : De < M ? [De, M] : [M, De];
    for (let nt = Oe; nt <= Je; nt++)
      be ? $.add(e(c)[nt].key) : $.delete(e(c)[nt].key);
    y(m, $, !0), y(h, f.key, !0);
  }
  function st() {
    y(m, /* @__PURE__ */ new Set(), !0), y(h, null);
  }
  function lt(f) {
    y(d, f, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), _e();
  }
  function Be(f = !1) {
    y(d, null), y(u, null), f && y(i, null), _e.now();
  }
  async function Ye() {
    y(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Nc(N), await re(), _e.now();
  }
  async function tt() {
    if (!e(d)) return;
    y(C, !0);
    const f = e(d).at === "end" ? void 0 : 0, M = await Ce(() => Lt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ve).id} ${e(ve).title}`
      },
      f
    ));
    y(C, !1), M && (y(d, null), y(u, null), await Ye());
  }
  async function Ze() {
    const f = e(ct);
    if (!f.length) {
      st();
      return;
    }
    y(C, !0);
    for (const M of f)
      if (!await Ce(() => Lt.addRule({
        column: M.column,
        op: M.op,
        value: M.value,
        decision: "exclude",
        note: `screen ${e(ve).id} ${e(ve).title}`
      }))) break;
    y(C, !1), st(), y(d, null), y(u, null), await Ye();
  }
  async function ft(f) {
    if (!f || Ul(e(dt), f)) return;
    y(C, !0);
    const M = await Ce(() => Lt.addRule({
      column: "dir_under",
      op: "=",
      value: f,
      decision: "exclude",
      note: `screen ${e(ve).id} ${e(ve).title}`
    }));
    y(C, !1), M && await Ye();
  }
  const _t = (f) => ft(mu(f.p ?? "")), vt = (f) => ft(f.key);
  async function ht(f) {
    y(C, !0), await Ce(() => Lt.deleteRule(f.id)), y(C, !1), await Ye();
  }
  async function It(f, M) {
    y(C, !0), await Ce(() => Lt.moveRule(f.id, M)), y(C, !1), await Ye();
  }
  async function Dt() {
    await Ce(async () => {
      y(D, await Lt.facets(), !0);
    });
  }
  async function Nt(f, M) {
    const B = await Ce(() => Lt.override(f.s, M));
    return B ? (y(S, !0), _e(), B.decision) : f.o ?? null;
  }
  async function jt(f) {
    if (e(o) !== "grid") return Lt.page(e(d), f);
    const M = e(Me), B = f ? 1e3 : 200, $ = await Ie(Lt.photos({ limit: B, ...e(rt), ...f || {} }));
    return e(ge).length && M === e(Me) && y(ge, V1(e(ge), $.photos.map(wr)), !0), $;
  }
  const pe = (f) => f.m ?? [{ id: f.id, s: f.s, w: f.w, h: f.h }];
  function qe(f, M, B, $ = !1) {
    if (e(o) === "grid") {
      if (e(Ue) && !e(ne)) {
        if ($ && e(Ae) !== null) {
          const be = e(ce)?.itemsBetween(e(Ae), B) ?? [];
          y(ge, Vo(e(ge), be.map(wr), !yt(f)), !0);
        } else
          y(ge, Ii(e(ge), wr(f)), !0);
        y(Ae, B, !0);
        return;
      }
      at(f, M, B);
      return;
    }
    Ce(() => Lt.revealOrigin(f.id));
  }
  function at(f, M, B) {
    y(
      se,
      {
        name: f.k ?? null,
        frames: pe(f),
        cover: f.id,
        origin: M && d0(M),
        prints: M ? f0(M) : /* @__PURE__ */ new Map(),
        at: B,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const yt = (f) => e(ge).some((M) => M.key === _o(f));
  function Vt(f, M) {
    X = {
      from: e(ge),
      adding: f === null || !yt(f)
    }, M !== null && y(Ae, M, !0);
  }
  function Wt(f) {
    y(ge, Vo(X.from, f.map(wr), X.adding), !0);
  }
  function Ht() {
    X = null;
  }
  function qt() {
    y(ge, [], !0), y(Ae, null);
  }
  function vn() {
    const f = e(ge);
    qt(), !(f.length < 2) && ot("Selection cleared", {
      undo: () => {
        y(Ue, !0), y(ge, f, !0);
      }
    });
  }
  function Pn(f, M) {
    y(Ue, !0), y(ge, Ii(e(ge), wr(f)), !0), y(Ae, M, !0);
  }
  async function Kn(f, M = !1) {
    const B = e(Me), { from: $, items: be } = await e(ce)?.dayAround(f) ?? { from: f, items: [] };
    !be.length || B !== e(Me) || (y(Ue, !0), y(ge, Vo(e(ge), be.map(wr), M || !be.every(yt)), !0), y(Ae, $, !0));
  }
  function _n(f, M) {
    e(Ue) ? Kn(M) : f && fr({ day: f }, M);
  }
  const hn = /* @__PURE__ */ W(() => e(se) !== null && $o(e(se).at, -1, e(xe).count, e(xe).exhausted) !== null), na = /* @__PURE__ */ W(() => e(se) !== null && $o(e(se).at, 1, e(xe).count, e(xe).exhausted) !== null), aa = 120;
  let Pa = !1, kn = 0;
  async function Ua(f, M = !1) {
    const B = performance.now();
    if (!e(se) || Pa || M && B - kn < aa) return;
    const $ = $o(e(se).at, f, e(xe).count, e(xe).exhausted);
    if ($ !== null) {
      kn = B, Pa = !0;
      try {
        const be = await e(Re)?.walkTo($);
        if (!be || !e(se)) return;
        at(be.item, be.tile, $), e(se).still = !0;
      } finally {
        Pa = !1;
      }
    }
  }
  Rt(() => {
    const f = e(se)?.at;
    if (f === void 0 || sn && !e(se).still) return;
    const M = setTimeout(
      () => {
        for (const B of [f + 1, f - 1]) {
          const $ = B >= 0 && B < e(xe).count ? e(Re)?.tileAt(B)?.item : null;
          $ && !(sn && $.m) && (new Image().src = uo($.s));
        }
      },
      200
    );
    return () => clearTimeout(M);
  });
  async function Gn() {
    const f = e(se)?.at ?? null;
    y(se, null), await qa(), f !== null && e(Re)?.focusTile(f);
  }
  function Sn(f) {
    Ce(() => Lt.revealPhoto(f.id));
  }
  let Ne = /* @__PURE__ */ ee(!1);
  async function za(f) {
    if (e(Ne)) return !1;
    y(Ne, !0);
    try {
      return await Ce(async () => (await Lt.fixStack(f), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(ce)?.refresh(), await e(Re)?.refresh(), !0) : !1;
    } finally {
      y(Ne, !1);
    }
  }
  async function zo(f, M) {
    const { frames: B, cover: $, taken: be } = e(se), De = f === "cover" ? n1(B, M) : f === "remove" ? a1(M) : r1(B, be);
    if (!await za(De) || (ot(f === "reset" && B.length === 1 ? "Put back in its stack" : Rs[f]), !e(se))) return;
    const Oe = f === "remove" ? B.filter((bt) => bt.id !== M.id) : B, Je = f === "cover" ? M : Oe.find((bt) => bt.id === $) ?? Oe[0], nt = await e(Re)?.indexOf(Je.id) ?? -1;
    if (!e(se)) return;
    if (nt < 0) {
      y(se, null);
      return;
    }
    const { item: Ft, tile: Kt } = e(Re).tileAt(nt);
    at(Ft, Kt, nt), e(se).still = !0, e(se).taken = f === "remove" ? [...be, M.s] : f === "reset" ? [] : be;
  }
  const Rs = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function qr() {
    const [f] = e(ge)[0].ids, { photos: M } = e(Ge);
    if (!await za(t1(e(ge)))) return;
    qt(), ot(`Stacked ${gt(M)} photos`);
    const B = await e(ce)?.indexOf(f) ?? -1;
    B >= 0 && e(ce).flash(B);
  }
  function Ca(f, M, B, $, be) {
    y(Pe, { item: f, tile: M, at: B, x: $, y: be }, !0);
  }
  function Ps() {
    const f = e(Pe)?.at ?? null;
    y(Pe, null), f !== null && e(Re)?.focusTile(f);
  }
  function Co({ item: f, tile: M, at: B }) {
    return [
      {
        label: f.m?.length > 1 ? "Open stack" : "Open",
        run: () => at(f, M, B)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => fr({ photo: f.id }, B)
        }
      ],
      ...sn ? [] : [{ label: "Show in folder", run: () => Sn(f) }],
      ...e(ne) ? [] : [
        {
          label: yt(f) ? "Deselect" : "Select",
          run: () => Pn(f, B)
        }
      ],
      ...e(Ue) && !e(ne) && e(Y) && e(ae) !== "off" ? [{ label: "Select whole day", run: () => Kn(B, !0) }] : []
    ];
  }
  const ur = (f) => Lt.day({ photo: f, ...e(Qe) }).catch(() => null), Yr = (f) => location.pathname + (f ? `?day=${f}` : "");
  async function dr(f, M) {
    const B = await Ce(() => Lt.day({ ...f, ...e(Qe) }), M);
    return B && !B.day && ot("That photo has no date, so it is not in any day"), B?.day ? B : null;
  }
  let Wa = null;
  async function fr(f, M) {
    const B = await dr(f, () => fr(f, M));
    if (!B || e(ne)) return;
    const $ = f.photo ?? null;
    y(se, null), Wa = M, e(
      ce
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: $, entered: !0 }, "", Yr(B.day)), y(ne, { ...B, photo: $ }, !0);
  }
  async function zs(f) {
    const M = await dr({ day: f }, () => zs(f));
    !M || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", Yr(M.day)), y(ne, { ...M, photo: null }, !0));
  }
  function Ur() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), Wr();
  }
  async function Wr() {
    y(se, null), y(Pe, null), e(ne) && (y(ne, null), await qa(), Wa !== null && e(ce)?.flash(Wa), Wa = null);
  }
  async function Kr() {
    const f = new URLSearchParams(location.search).get("day"), M = f ? await dr({ day: f }, Kr) : null;
    if (!M) {
      Wr();
      return;
    }
    y(se, null), y(Pe, null), y(ne, { ...M, photo: history.state?.photo ?? null }, !0);
  }
  cn(Kr), Rt(() => {
    const f = e(ne)?.photo, M = e(te);
    !f || !M || en(async () => {
      const B = await M.indexOf(f);
      B < 0 || e(ne)?.photo !== f || (await M.walkTo(B), M.flash(B));
    });
  });
  const Ka = (f) => Ie(Lt.photos({ limit: 500, ...e(it), ...f || {} }));
  async function Cs() {
    const { photos: f } = e(Ge);
    try {
      await navigator.clipboard.writeText(Q1(
        {
          stacking: e(Q),
          sort: e(K),
          filters: e(j)
        },
        e(ge)
      )), ot(`Copied the ${f === 1 ? "id" : "ids"} of ${gt(f)} ${f === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        P,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ga(f) {
    f.key !== "Escape" || e(o) !== "grid" || e(se) || e(Pe) || document.querySelector(".popover") || (e(ne) ? Ur() : e(ge).length ? vn() : y(Ue, !1));
  }
  Rt(() => {
    document.title = e(ne) ? `${Sa(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Os = x_();
  wt("popstate", Gt, Kr), wt("keydown", Gt, Ga, !0);
  var Gr = Ve(Os);
  {
    var Ls = (f) => {
      var M = t_(), B = v(M);
      {
        var $ = (Oe) => {
          var Je = $0();
          x(Oe, Je);
        }, be = (Oe) => {
          var Je = e_(), nt = Ve(Je), Ft = v(nt), Kt = p(nt, 2);
          H(() => q(Ft, e(Ee).text)), Z("click", Kt, ze), x(Oe, Je);
        };
        V(B, (Oe) => {
          e(Ee).soon ? Oe($) : Oe(be, -1);
        });
      }
      var De = p(B, 2);
      Z("click", De, () => Ce(Lt.signOut)), x(f, M);
    }, Bt = (f) => {
      var M = Tn(), B = Ve(M);
      {
        let $ = /* @__PURE__ */ W(() => e(Y) ? e(ae) : null), be = /* @__PURE__ */ W(() => !sn && e(Q).on && e(ge).length > 1 ? qr : null), De = /* @__PURE__ */ W(() => sn ? () => Ce(Lt.signOut) : null);
        pf(B, () => e(s), (Oe, Je) => {
          Je(Oe, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(j);
            },
            get sort() {
              return e(K);
            },
            get dates() {
              return e($);
            },
            get stacking() {
              return e(Q);
            },
            get total() {
              return e(xe).total;
            },
            get tiles() {
              return e(xe).tiles;
            },
            get stacked() {
              return e(xe).stacked;
            },
            get loading() {
              return e(xe).loading;
            },
            get day() {
              return e(ne);
            },
            onday: zs,
            onleaveday: Ur,
            get selecting() {
              return e(Ue);
            },
            get selectedTally() {
              return e(Ge);
            },
            onfilter: J,
            onsort: (nt) => y(K, nt, !0),
            get mixes() {
              return e(ie);
            },
            get mix() {
              return e(fe);
            },
            onmix: (nt) => y(fe, dg(nt), !0),
            ondates: (nt) => y(ae, Kf(nt), !0),
            onstack: (nt) => y(Q, oc(nt), !0),
            get size() {
              return e(Se);
            },
            onzoom: (nt) => y(Se, Ug(nt), !0),
            onclear: () => y(j, {}, !0),
            onselecting: (nt) => {
              y(Ue, nt, !0), nt || vn();
            },
            oncopy: Cs,
            get onstackthese() {
              return e(be);
            },
            get fixing() {
              return e(Ne);
            },
            ondeselect: vn,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return e(De);
            }
          });
        });
      }
      x(f, M);
    };
    V(Gr, (f) => {
      e(Ee) ? f(Ls) : e(o) === "grid" && f(Bt, 1);
    });
  }
  var fa = p(Gr, 2);
  {
    var zn = (f) => {
      Q0(f, {});
    };
    V(fa, (f) => {
      a && f(zn);
    });
  }
  var Oa = p(fa, 2);
  let vr;
  var Ns = v(Oa);
  {
    var Vr = (f) => {
      var M = u_(), B = v(M), $ = p(B, 4);
      pt($, 21, () => xi, Zn, (Mt, Qt, Cn) => {
        var Yt = n_();
        let Mn;
        var Vn = v(Yt), va = v(Vn), un = p(Vn, 1, !0);
        H(() => {
          Mn = We(Yt, 1, "nav svelte-1n46o8q", null, Mn, { on: Cn === e(l) }), he(Yt, "aria-current", Cn === e(l) ? "page" : void 0), q(va, e(Qt).id), q(un, e(Qt).title);
        }), Z("click", Yt, () => y(l, Cn, !0)), x(Mt, Yt);
      });
      var be = p($, 2);
      {
        var De = (Mt) => {
          var Qt = a_(), Cn = v(Qt);
          H(() => q(Cn, e(ve).picker)), x(Mt, Qt);
        };
        V(be, (Mt) => {
          e(ve).picker && Mt(De);
        });
      }
      var Oe = p(be, 2);
      {
        var Je = (Mt) => {
          var Qt = c_(), Cn = Ve(Qt);
          {
            var Yt = (un) => {
              var bn = l_(), wn = v(bn);
              {
                var Xn = (sa) => {
                  var oa = r_(), yn = Ve(oa), la = /* @__PURE__ */ W(() => Be.bind(null, !0)), ts = p(yn, 2), ns = v(ts);
                  H(() => q(ns, `in ${e(i) ?? ""}`)), Z("click", yn, function(...as) {
                    e(la)?.apply(this, as);
                  }), x(sa, oa);
                }, ra = (sa) => {
                  var oa = o_(), yn = Ve(oa), la = v(yn), ts = p(yn, 2);
                  {
                    var ns = (as) => {
                      var Fu = s_();
                      x(as, Fu);
                    };
                    V(ts, (as) => {
                      e(c)[0]?.scope === "whole inventory" && as(ns);
                    });
                  }
                  H(() => q(la, e(ve).relive)), Z("click", yn, () => re(!0)), x(sa, oa);
                };
                V(wn, (sa) => {
                  e(ve).drill && e(i) ? sa(Xn) : sa(ra, -1);
                });
              }
              x(un, bn);
            };
            V(Cn, (un) => {
              (e(ve).drill && e(i) || e(ve).relive) && un(Yt);
            });
          }
          var Mn = p(Cn, 2);
          {
            var Vn = (un) => {
              var bn = i_();
              x(un, bn);
            };
            V(Mn, (un) => {
              e(L) && un(Vn);
            });
          }
          var va = p(Mn, 2);
          {
            let un = /* @__PURE__ */ W(() => e(g)?.rules ?? []);
            T0(va, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ve);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(m);
              },
              get rules() {
                return e(un);
              },
              get picked() {
                return e(u);
              },
              onpick: we,
              oncheck: et
            });
          }
          x(Mt, Qt);
        };
        V(Oe, (Mt) => {
          e(He) && Mt(Je);
        });
      }
      var nt = p(Oe, 2);
      {
        var Ft = (Mt) => {
          Y0(Mt, {
            get root() {
              return Ir;
            },
            get version() {
              return e(N);
            },
            get excludedDirs() {
              return e(dt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(C);
            },
            onload: (Qt) => Ce(() => Lt.tree(Qt)),
            onpick: we,
            onexclude: vt
          });
        };
        V(nt, (Mt) => {
          e(ve).tree && Mt(Ft);
        });
      }
      var Kt = p(nt, 2);
      {
        let Mt = /* @__PURE__ */ W(() => e(g)?.rules ?? []), Qt = /* @__PURE__ */ W(() => e(g)?.unmatched ?? null);
        G1(Kt, {
          get rules() {
            return e(Mt);
          },
          get unmatched() {
            return e(Qt);
          },
          get busy() {
            return e(C);
          },
          ondelete: ht,
          onmove: It
        });
      }
      var bt = p(Kt, 2);
      F1(bt, { oncomplete: Dt }), Z("click", B, () => y(o, "grid")), x(f, M);
    };
    V(Ns, (f) => {
      e(o) === "triage" && f(Vr);
    });
  }
  var Is = p(Ns, 2), hr = v(Is);
  {
    var La = (f) => {
      var M = p_(), B = Ve(M), $ = v(B), be = p(B, 2), De = v(be), Oe = p(be, 2);
      Kh(Oe, {
        get counts() {
          return e(g);
        },
        get files() {
          return e(_);
        },
        get filesAt() {
          return e(w);
        },
        get stale() {
          return e(S);
        },
        get busy() {
          return e(E);
        },
        onfiles: Le
      });
      var Je = p(Oe, 2);
      {
        var nt = (Yt) => {
          T1(Yt, {});
        };
        V(Je, (Yt) => {
          e(ve).name === "dimensions" && Yt(nt);
        });
      }
      var Ft = p(Je, 2);
      {
        var Kt = (Yt) => {
          var Mn = d_(), Vn = v(Mn), va = v(Vn), un = p(Vn, 2), bn = v(un);
          {
            var wn = (yn) => {
              var la = Ut("Already excluded.");
              x(yn, la);
            }, Xn = (yn) => {
              var la = Ut();
              H(
                (ts, ns) => q(la, `Saves ${ts ?? ""} exclude ${e(ct).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ns ?? ""}`),
                [
                  () => gt(e(ct).length),
                  () => e(ct).length < e(m).size ? ` ${gt(e(m).size - e(ct).length)} already excluded.` : ""
                ]
              ), x(yn, la);
            };
            V(bn, (yn) => {
              e(ct).length ? yn(Xn, -1) : yn(wn);
            });
          }
          var ra = p(un, 2), sa = v(ra), oa = p(ra, 2);
          H(
            (yn, la) => {
              q(va, `${yn ?? ""} ticked`), ra.disabled = e(C) || !e(ct).length, q(sa, la), oa.disabled = e(C);
            },
            [
              () => gt(e(m).size),
              () => e(C) ? "Saving…" : `Exclude ${gt(e(ct).length)}`
            ]
          ), Z("click", ra, Ze), Z("click", oa, st), x(Yt, Mn);
        };
        V(Ft, (Yt) => {
          e(m).size && Yt(Kt);
        });
      }
      var bt = p(Ft, 2);
      {
        let Yt = /* @__PURE__ */ W(() => e(k) === e(d) ? e(g) : null);
        q1(bt, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ve);
          },
          get saving() {
            return e(C);
          },
          get counts() {
            return e(Yt);
          },
          get busy() {
            return e(E);
          },
          onedit: lt,
          onconfirm: tt,
          onclear: Be
        });
      }
      var Mt = p(bt, 2);
      {
        var Qt = (Yt) => {
          var Mn = f_(), Vn = v(Mn), va = v(Vn);
          {
            var un = (wn) => {
              var Xn = Ut("No kept files match.");
              x(wn, Xn);
            }, bn = (wn) => {
              var Xn = Ut();
              H((ra) => q(Xn, `${ra ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => gt(e(I).total ?? e(I).count)]), x(wn, Xn);
            };
            V(va, (wn) => {
              e(I).exhausted && !e(I).count ? wn(un) : wn(bn, -1);
            });
          }
          x(Yt, Mn);
        }, Cn = (Yt) => {
          var Mn = g_(), Vn = v(Mn);
          {
            var va = (bn) => {
              var wn = v_();
              x(bn, wn);
            }, un = (bn) => {
              var wn = h_(), Xn = Ve(wn), ra = v(Xn), sa = p(Xn, 2), oa = v(sa);
              H(() => {
                q(ra, `${e(ve).prompt ?? ""} on the left`), q(oa, `Its files appear here${e(ve).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(bn, wn);
            };
            V(Vn, (bn) => {
              e(ve).sheet === !1 ? bn(va) : bn(un, -1);
            });
          }
          x(Yt, Mn);
        };
        V(Mt, (Yt) => {
          e(Ke) ? Yt(Qt) : Yt(Cn, -1);
        });
      }
      H(() => {
        q($, e(ve).title), q(De, e(ve).blurb);
      }), x(f, M);
    };
    V(hr, (f) => {
      e(o) === "triage" && f(La);
    });
  }
  var Xr = p(hr, 2);
  {
    var Ds = (f) => {
      var M = Tn(), B = Ve(M);
      bs(B, () => e(o), ($) => {
        {
          let be = /* @__PURE__ */ W(() => e(o) === "grid" ? e(ue) : ""), De = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), Oe = /* @__PURE__ */ W(() => e(o) === "triage"), Je = /* @__PURE__ */ W(() => e(o) === "grid" && e(Ue)), nt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(mt) : "plain"), Ft = /* @__PURE__ */ W(() => e(o) === "grid" ? e(Se) : void 0), Kt = /* @__PURE__ */ W(() => !e(ne)), bt = /* @__PURE__ */ W(() => e(o) === "grid" && e(Y) ? e(K) : null), Mt = /* @__PURE__ */ W(() => e(o) === "grid" ? Ca : null);
          mn(
            rc($, {
              get key() {
                return e(ke);
              },
              get grouped() {
                return e(be);
              },
              fetchPage: jt,
              get total() {
                return e(De);
              },
              get triage() {
                return e(Oe);
              },
              get excludedDirs() {
                return e(dt);
              },
              get selecting() {
                return e(Je);
              },
              get selectedKeys() {
                return e(Fe);
              },
              get look() {
                return e(nt);
              },
              get tall() {
                return e(Ft);
              },
              get active() {
                return e(Kt);
              },
              get dated() {
                return e(bt);
              },
              get dates() {
                return e(ae);
              },
              onDay: _n,
              get onMenu() {
                return e(Mt);
              },
              onActivate: qe,
              onOverride: Nt,
              onExcludeFolder: _t,
              onSweepStart: Vt,
              onSweepMove: Wt,
              onSweepEnd: Ht,
              onState: (Qt) => y(I, { ...e(I), ...U(Qt) }, !0)
            }),
            (Qt) => y(ce, Qt, !0),
            () => e(ce)
          );
        }
      }), x(f, M);
    };
    V(Xr, (f) => {
      (e(Ke) || e(o) === "grid") && f(Ds);
    });
  }
  var gr = p(Xr, 2);
  {
    var Oo = (f) => {
      var M = y_(), B = v(M);
      {
        var $ = (Je) => {
          var nt = m_(), Ft = p(Ve(nt), 2);
          Z("click", Ft, Ur), x(Je, nt);
        }, be = (Je) => {
          var nt = __(), Ft = p(Ve(nt), 2);
          Z("click", Ft, () => y(j, {}, !0)), x(Je, nt);
        }, De = /* @__PURE__ */ W(() => Object.values(e(j)).some((Je) => Je.length)), Oe = (Je) => {
          var nt = w_(), Ft = p(Ve(nt), 2);
          {
            var Kt = (bt) => {
              var Mt = b_();
              Z("click", Mt, () => location.assign("/add")), x(bt, Mt);
            };
            V(Ft, (bt) => {
              sn || bt(Kt);
            });
          }
          x(Je, nt);
        };
        V(B, (Je) => {
          e(ne) ? Je($) : e(De) ? Je(be, 1) : Je(Oe, -1);
        });
      }
      x(f, M);
    };
    V(gr, (f) => {
      e(o) === "grid" && e(xe).total === 0 && !e(xe).loading && f(Oo);
    });
  }
  var pr = p(gr, 2);
  {
    var Fs = (f) => {
      {
        let M = /* @__PURE__ */ W(() => JSON.stringify(e($e)));
        mn(
          rc(f, {
            get key() {
              return e(M);
            },
            get grouped() {
              return e(ue);
            },
            fetchPage: Ka,
            get look() {
              return e(mt);
            },
            get tall() {
              return e(Se);
            },
            onMenu: Ca,
            onActivate: qe,
            onState: (B) => y(Te, { ...e(Te), ...U(B) }, !0)
          }),
          (B) => y(te, B, !0),
          () => e(te)
        );
      }
    };
    V(pr, (f) => {
      e(ne) && f(Fs);
    });
  }
  var Zr = p(Oa, 2);
  {
    var Jr = (f) => {
      {
        let M = /* @__PURE__ */ W(() => sn ? null : e(se).name), B = /* @__PURE__ */ W(() => e(ne) ? null : (be) => fr({ photo: be }, e(se).at)), $ = /* @__PURE__ */ W(() => sn ? null : Sn);
        x1(f, {
          get frames() {
            return e(se).frames;
          },
          get cover() {
            return e(se).cover;
          },
          get origin() {
            return e(se).origin;
          },
          get prints() {
            return e(se).prints;
          },
          get name() {
            return e(M);
          },
          get still() {
            return e(se).still;
          },
          get fixing() {
            return e(Ne);
          },
          onfix: zo,
          caption: ur,
          get onsameday() {
            return e(B);
          },
          get back() {
            return e(hn);
          },
          get forward() {
            return e(na);
          },
          onstep: Ua,
          get onreveal() {
            return e($);
          },
          onclose: Gn
        });
      }
    };
    V(Zr, (f) => {
      e(se) && f(Jr);
    });
  }
  var Qr = p(Zr, 2);
  {
    var js = (f) => {
      {
        let M = /* @__PURE__ */ W(() => Co(e(Pe)));
        Bl(f, {
          get x() {
            return e(Pe).x;
          },
          get y() {
            return e(Pe).y;
          },
          get items() {
            return e(M);
          },
          onclose: Ps
        });
      }
    };
    V(Qr, (f) => {
      e(Pe) && f(js);
    });
  }
  var Bs = p(Qr, 2);
  let $r;
  var es = v(Bs);
  {
    var b = (f) => {
      {
        let M = /* @__PURE__ */ W(() => e(P)?.text), B = /* @__PURE__ */ W(() => e(P)?.retries.size ? { label: "Try again", run: oe } : null);
        ic(f, {
          error: !0,
          get text() {
            return e(M);
          },
          get action() {
            return e(B);
          },
          onclose: () => y(P, null)
        });
      }
    };
    V(es, (f) => {
      e(P) && f(b);
    });
  }
  var A = p(es, 2);
  {
    var O = (f) => {
      var M = Tn(), B = Ve(M);
      bs(B, () => e(F), ($) => {
        {
          let be = /* @__PURE__ */ W(() => e(F)?.text), De = /* @__PURE__ */ W(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          ic($, {
            get text() {
              return e(be);
            },
            get action() {
              return e(De);
            },
            onclose: () => y(F, null)
          });
        }
      }), x(f, M);
    };
    V(A, (f) => {
      e(F) && f(O);
    });
  }
  H(() => {
    vr = We(Oa, 1, "shell", null, vr, { bare: e(o) === "grid" }), $r = We(Bs, 1, "status", null, $r, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(se) || e(Ue) && !e(ne))
    });
  }), x(t, Os), kt();
}
Pt(["click"]);
const Vs = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function cc(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function S_(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function uc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function M_(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const E_ = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, dc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var T_ = /* @__PURE__ */ R('<span class="svelte-g686va"> </span>'), A_ = /* @__PURE__ */ R('<button class="svelte-g686va"> <!></button>'), R_ = /* @__PURE__ */ R('<button class="svelte-g686va">Select</button>'), P_ = /* @__PURE__ */ R('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), z_ = /* @__PURE__ */ R('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), C_ = /* @__PURE__ */ R('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), O_ = /* @__PURE__ */ R('<p class="failed svelte-g686va" role="alert"> </p>'), L_ = /* @__PURE__ */ R('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), N_ = /* @__PURE__ */ R('<span class="told svelte-g686va">Hidden from Claude</span>'), I_ = /* @__PURE__ */ R('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), D_ = /* @__PURE__ */ R('<span class="none svelte-g686va"> </span>'), F_ = /* @__PURE__ */ R('<span class="badge svelte-g686va"> </span>'), j_ = /* @__PURE__ */ R("<button><!> <!></button>"), B_ = /* @__PURE__ */ R('<p class="svelte-g686va">Loading…</p>'), H_ = /* @__PURE__ */ R('<p class="svelte-g686va"> </p>'), q_ = /* @__PURE__ */ R('<strong class="svelte-g686va"> </strong>'), Y_ = /* @__PURE__ */ R('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), U_ = /* @__PURE__ */ R('<div class="foot svelte-g686va" role="status"><!></div>'), W_ = /* @__PURE__ */ R('<img class="large svelte-g686va" alt=""/>'), K_ = /* @__PURE__ */ R('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function G_(t, n) {
  xt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ ee((() => {
    const ue = new URLSearchParams(location.search).get("list");
    return Vs.find((de) => de.list === ue) ?? Vs[0];
  })()), o = /* @__PURE__ */ ee([]), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(""), d = null, m = /* @__PURE__ */ ee(null), h = 0, g = /* @__PURE__ */ ee(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, _ = /* @__PURE__ */ ee(!1), w = /* @__PURE__ */ ee(!1), S = /* @__PURE__ */ ee([]), E = /* @__PURE__ */ ee(""), C = /* @__PURE__ */ ee(
    null
    // `{x, y, s}`
  );
  const L = /* @__PURE__ */ W(() => e(w) || e(s).list === "rules");
  async function I(ue = !1) {
    if (ue && (e(c) || !e(l))) return;
    const de = ue ? h : ++h;
    y(c, !0), y(u, "");
    try {
      const ke = await Lt.out({ list: e(s).list, ...ue ? e(l) : {} });
      if (de !== h) return;
      y(o, ue ? [...e(o), ...ke.photos] : ke.photos), y(l, ke.next), ke.counts && y(i, ke.counts);
    } catch (ke) {
      de === h && y(u, ke.message, !0);
    } finally {
      de === h && y(c, !1);
    }
  }
  function P(ue) {
    history.replaceState(null, "", ue === Vs[0] ? "/out" : `/out?list=${ue.list}`), y(s, ue), y(o, []), y(l, null), d = null, y(S, []), j(), scrollTo(0, 0), I();
  }
  async function z(ue, de) {
    j();
    const ke = ue.shiftKey ? d : null;
    if (e(L)) {
      y(S, S_(e(S), cc(e(o), de, ke))), d = de;
      return;
    }
    const Me = ke === null ? !e(o)[de].hidden : e(o)[ke].hidden, ct = cc(e(o), de, ke);
    d = de;
    try {
      const dt = await Lt.hide(ct, Me);
      y(o, M_(e(o), dt.photos, dt.hidden)), y(i, { ...e(i), marked: dt.marked }), y(u, "");
    } catch (dt) {
      y(u, dt.message, !0);
    }
  }
  async function F(ue) {
    try {
      await navigator.clipboard.writeText(ue.join(`
`)), y(E, ue.length === 1 ? "ID copied" : `${gt(ue.length)} IDs copied`, !0), setTimeout(() => y(E, ""), 2e3);
    } catch (de) {
      y(u, de.message, !0);
    }
  }
  function N(ue) {
    y(w, ue, !0), y(S, []), d = null;
  }
  function T() {
    y(_, !1), j();
  }
  function D(ue, de) {
    if (ue.pointerType !== "mouse" || de.hidden && !e(_) || !de.th) return;
    const ke = ue.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Me = ke.right + 540 < document.documentElement.clientWidth;
        y(g, {
          src: uc(de, { large: !0, show: e(_) }),
          x: Me ? ke.right + 10 : Math.max(10, ke.left - 530),
          y: Math.max(10, Math.min(ke.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function j() {
    clearTimeout(k), y(g, null);
  }
  cn(() => (document.title = "Triaged out", I(), j)), Rt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const ue = new IntersectionObserver(([de]) => de.isIntersecting && I(!0), { rootMargin: "1200px" });
    return ue.observe(e(m)), () => ue.disconnect();
  });
  var K = K_();
  wt("scroll", Gt, j), wt("blur", Gt, T), wt("visibilitychange", Dc, () => document.hidden && T());
  var Y = Ve(K);
  Ro(Y, { title: "Triaged out" });
  var fe = p(Y, 2), ie = v(fe), ae = v(ie);
  pt(ae, 17, () => Vs, (ue) => ue.list, (ue, de) => {
    var ke = A_(), Me = v(ke), ct = p(Me);
    {
      var dt = (St) => {
        var G = T_(), oe = v(G);
        H((ze) => q(oe, ze), [() => gt(e(i)[e(de).list])]), x(St, G);
      };
      V(ct, (St) => {
        e(i) && St(dt);
      });
    }
    H(() => {
      he(ke, "aria-pressed", e(de) === e(s)), q(Me, e(de).title);
    }), Z("click", ke, () => P(e(de))), x(ue, ke);
  });
  var Q = p(ae, 2), Se = v(Q);
  {
    var se = (ue) => {
      var de = R_();
      H(() => he(de, "aria-pressed", e(w))), Z("click", de, () => N(!e(w))), x(ue, de);
    };
    V(Se, (ue) => {
      e(s).list !== "rules" && ue(se);
    });
  }
  var ce = p(Se, 2), ne = v(ce), te = p(ie, 2), Te = v(te), Re = p(Te);
  {
    var xe = (ue) => {
      var de = Ut();
      H((ke) => q(de, `Another ${ke ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), x(ue, de);
    };
    V(Re, (ue) => {
      e(s).list === "rules" && e(i)?.no_preview && ue(xe);
    });
  }
  var Ee = p(te, 2);
  {
    var Pe = (ue) => {
      var de = P_();
      x(ue, de);
    }, Ue = (ue) => {
      var de = z_();
      x(ue, de);
    };
    V(Ee, (ue) => {
      e(L) ? ue(Pe) : e(s).list === "picked" && ue(Ue, 1);
    });
  }
  var ge = p(Ee, 2);
  {
    var Ae = (ue) => {
      var de = C_();
      x(ue, de);
    };
    V(ge, (ue) => {
      e(_) && ue(Ae);
    });
  }
  var X = p(ge, 2);
  {
    var ve = (ue) => {
      var de = O_(), ke = v(de);
      H(() => q(ke, `That did not work: ${e(u) ?? ""}`)), x(ue, de);
    };
    V(X, (ue) => {
      e(u) && ue(ve);
    });
  }
  var He = p(X, 2);
  pt(He, 23, () => e(o), (ue) => ue.s, (ue, de, ke) => {
    var Me = j_();
    let ct, dt;
    var St = v(Me);
    {
      var G = (Ie) => {
        var U = L_(), _e = p(v(U), 2);
        {
          var Le = (re) => {
            var me = Ut("Hidden from Claude");
            x(re, me);
          };
          V(_e, (re) => {
            e(s).list !== "rules" && re(Le);
          });
        }
        x(Ie, U);
      }, oe = (Ie) => {
        var U = I_(), _e = Ve(U), Le = p(_e, 2);
        {
          var re = (me) => {
            var ye = N_();
            x(me, ye);
          };
          V(Le, (me) => {
            e(de).hidden && e(s).list !== "rules" && me(re);
          });
        }
        H((me) => he(_e, "src", me), [() => uc(e(de), { show: e(_) })]), x(Ie, U);
      }, ze = (Ie) => {
        var U = D_(), _e = v(U);
        H(() => q(_e, e(de).name ?? "No preview")), x(Ie, U);
      };
      V(St, (Ie) => {
        e(de).hidden && !e(_) ? Ie(G) : e(de).th ? Ie(oe, 1) : Ie(ze, -1);
      });
    }
    var Ce = p(St, 2);
    {
      var ot = (Ie) => {
        var U = F_(), _e = v(U);
        H((Le) => q(_e, Le), [() => dc(e(de))]), x(Ie, U);
      }, ut = /* @__PURE__ */ W(() => dc(e(de)));
      V(Ce, (Ie) => {
        e(ut) && Ie(ot);
      });
    }
    H(
      (Ie, U, _e) => {
        ct = We(Me, 1, "photo svelte-g686va", null, ct, Ie), he(Me, "aria-pressed", U), he(Me, "aria-label", `${e(de).name ?? "Unnamed" ?? ""}${e(de).hidden ? ", hidden from Claude" : ""}`), he(Me, "title", e(de).name), dt = Ot(Me, "", dt, _e);
      },
      [
        () => ({
          hidden: e(de).hidden,
          selected: e(S).includes(e(de).s)
        }),
        () => e(L) ? e(S).includes(e(de).s) : e(de).hidden,
        () => ({
          "--shape": E_(e(de)),
          "background-image": e(de).hidden && !e(_) && e(de).th ? `url(${Hl(e(de).th)})` : null
        })
      ]
    ), Z("click", Me, (Ie) => z(Ie, e(ke))), wt("pointerenter", Me, (Ie) => D(Ie, e(de))), wt("pointerleave", Me, j), Z("contextmenu", Me, (Ie) => {
      Ie.preventDefault(), j(), y(C, { x: Ie.clientX, y: Ie.clientY, s: e(de).s });
    }), x(ue, Me);
  });
  var Xe = p(He, 2);
  {
    var Ke = (ue) => {
      var de = B_();
      x(ue, de);
    }, je = (ue) => {
      var de = H_(), ke = v(de);
      H(() => q(ke, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), x(ue, de);
    };
    V(Xe, (ue) => {
      e(c) ? ue(Ke) : !e(o).length && !e(u) && ue(je, 1);
    });
  }
  var rt = p(Xe, 2);
  mn(rt, (ue) => y(m, ue), () => e(m));
  var Qe = p(fe, 2);
  {
    var $e = (ue) => {
      var de = Tn(), ke = Ve(de);
      bs(ke, () => e(C), (Me) => {
        {
          let ct = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((dt) => () => F([dt]))(e(C).s)
            }
          ]);
          Bl(Me, {
            get x() {
              return e(C).x;
            },
            get y() {
              return e(C).y;
            },
            get items() {
              return e(ct);
            },
            onclose: () => y(C, null)
          });
        }
      }), x(ue, de);
    };
    V(Qe, (ue) => {
      e(C) && ue($e);
    });
  }
  var it = p(Qe, 2);
  {
    var mt = (ue) => {
      var de = U_(), ke = v(de);
      {
        var Me = (dt) => {
          var St = q_(), G = v(St);
          H(() => q(G, e(E))), x(dt, St);
        }, ct = (dt) => {
          var St = Y_(), G = Ve(St), oe = v(G), ze = p(G, 2), Ce = v(ze), ot = p(ze, 2);
          H(
            (ut) => {
              q(oe, `${ut ?? ""} selected`), q(Ce, `Copy ${e(S).length === 1 ? "ID" : "IDs"}`);
            },
            [() => gt(e(S).length)]
          ), Z("click", ze, () => F(e(S))), Z("click", ot, () => y(S, [])), x(dt, St);
        };
        V(ke, (dt) => {
          e(E) ? dt(Me) : dt(ct, -1);
        });
      }
      x(ue, de);
    };
    V(it, (ue) => {
      (e(S).length || e(E)) && ue(mt);
    });
  }
  var Fe = p(it, 2);
  {
    var Ge = (ue) => {
      var de = W_();
      let ke;
      H(() => {
        he(de, "src", e(g).src), ke = Ot(de, "", ke, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), x(ue, de);
    };
    V(Fe, (ue) => {
      e(g) && ue(Ge);
    });
  }
  H(() => {
    he(ce, "aria-pressed", e(_)), q(ne, e(_) ? "Blur hidden photos" : "Show hidden photos"), q(Te, `${e(s).about ?? ""} `);
  }), Z("click", ce, () => e(_) ? T() : y(_, !0)), x(t, K), kt();
}
Pt(["click", "contextmenu"]);
var V_ = /* @__PURE__ */ R('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), X_ = /* @__PURE__ */ R('<img class="whole svelte-1v0n1ex" alt=""/>'), Z_ = /* @__PURE__ */ R('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Iu(t, n) {
  xt(n, !0);
  let a = le(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = le(n, "onpress", 3, () => {
  }), s = le(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ee(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(k, _) {
    if (k.pointerType !== "mouse") return;
    const w = k.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const S = w.right + 340 < document.documentElement.clientWidth;
        y(
          l,
          {
            s: _.s,
            x: S ? w.right + 10 : w.left - 330,
            y: Math.max(10, Math.min(w.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), y(l, null);
  }
  Rt(() => () => clearTimeout(i));
  var d = Z_();
  wt("scroll", Gt, u);
  var m = Ve(d);
  pt(m, 23, () => n.faces, (k) => k.id, (k, _, w) => {
    var S = V_();
    let E;
    var C = v(S);
    H(
      (L, I, P) => {
        he(S, "aria-pressed", L), he(S, "aria-label", `Face ${e(w) + 1}${I ?? ""}`), E = We(S, 1, "svelte-1v0n1ex", null, E, P), he(C, "src", `/f/${e(_).id ?? ""}`);
      },
      [
        () => a().has(e(_).id),
        () => a().has(e(_).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(_).id) })
      ]
    ), Z("click", S, () => r()(e(_))), wt("pointerenter", S, (L) => c(L, e(_))), wt("pointerleave", S, u), x(k, S);
  });
  var h = p(m, 2);
  {
    var g = (k) => {
      var _ = X_();
      let w;
      H(
        (S) => {
          he(_, "src", S), w = Ot(_, "", w, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Sr(e(l).s)]
      ), x(k, _);
    };
    V(h, (k) => {
      e(l) && k(g);
    });
  }
  x(t, d), kt();
}
Pt(["click"]);
const fc = 40;
function J_(t) {
  return {
    likely: t.filter((n) => n.friend),
    others: t.filter((n) => !n.friend)
  };
}
const ja = (t) => t.trim().split(/\s+/).join(" ");
function Q_(t, n, a, r) {
  return r.size ? { action: "name", name: ja(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: ja(t), grp: n.grp };
}
const $_ = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function eb(t) {
  return $_.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function Du(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var tb = /* @__PURE__ */ R('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), nb = /* @__PURE__ */ R('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), ab = /* @__PURE__ */ R('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function rb(t, n) {
  xt(n, !0);
  let a = le(n, "busy", 3, !1), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ee(At(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      y(s, null), y(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      y(s, (await Lt.faces({ grp: n.group.grp })).faces, !0);
    } catch (I) {
      n.onfail(I);
    }
  }
  function i(I) {
    I.preventDefault(), ja(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Q_(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = ab(), u = v(c);
  pt(u, 20, () => n.group.faces.slice(0, 8), (I) => I, (I, P) => {
    var z = tb();
    H(() => he(z, "src", `/f/${P ?? ""}`)), x(I, z);
  });
  var d = p(u, 2), m = v(d), h = p(m, 2), g = p(d, 2), k = v(g), _ = v(k), w = p(k, 2), S = v(w), E = p(w, 2), C = p(g, 2);
  {
    var L = (I) => {
      var P = nb(), z = v(P), F = v(z), N = p(z, 2);
      Iu(N, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (T) => y(o, Du(e(o), T.id), !0)
      }), H((T) => q(F, T), [
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), x(I, P);
    };
    V(C, (I) => {
      e(s) && I(L);
    });
  }
  H(
    (I, P) => {
      he(m, "aria-label", `Name of this person, in ${n.group.photos ?? ""} photos`), h.disabled = I, q(_, `${P ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), he(w, "aria-expanded", e(s) !== null), q(S, e(s) ? "Hide faces" : "See all faces"), E.disabled = a();
    },
    [
      () => a() || !ja(e(r)),
      () => gt(n.group.photos)
    ]
  ), wt("submit", d, i), ws(m, () => e(r), (I) => y(r, I)), Z("click", w, l), Z("click", E, () => n.onanswer({ action: "nobody", grp: n.group.grp })), x(t, c), kt();
}
Pt(["click"]);
var sb = /* @__PURE__ */ R('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), ob = /* @__PURE__ */ R('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), lb = /* @__PURE__ */ R('<p class="svelte-16n09hc">Loading…</p>'), ib = /* @__PURE__ */ R('<p class="svelte-16n09hc"> </p>'), cb = /* @__PURE__ */ R('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), ub = /* @__PURE__ */ R('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), db = /* @__PURE__ */ R("<button> </button>"), fb = /* @__PURE__ */ R('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), vb = /* @__PURE__ */ R('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), hb = /* @__PURE__ */ R('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function gb(t, n) {
  xt(n, !0);
  let a = le(n, "busy", 3, !1), r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(At(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ee(""), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(!1);
  Rt(() => {
    n.version;
    const T = n.person.id;
    let D = !0;
    return Lt.faces({ person: T }).then(
      (j) => {
        if (!D) return;
        y(r, j.faces);
        const K = new Set(e(r).map((Y) => Y.id));
        y(s, new Set([...e(s)].filter((Y) => K.has(Y))), !0);
      },
      (j) => D && n.onfail(j)
    ), () => D = !1;
  });
  const c = /* @__PURE__ */ W(() => eb(e(r) ?? [])), u = (T) => y(s, Du(e(s), T.id), !0);
  async function d(T) {
    await n.onanswer(T) && (y(s, /* @__PURE__ */ new Set(), !0), y(o, ""));
  }
  async function m(T) {
    T.preventDefault();
    const D = ja(e(l));
    if (!D || D === n.person.name) return y(i, !1);
    const j = n.people.find((K) => K.id !== n.person.id && K.name.toLowerCase() === D.toLowerCase());
    j && !confirm(`${j.name} is already here. Make ${n.person.name} and ${j.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: D }) && y(i, !1);
  }
  function h() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const g = (T) => n.onanswer({ action: "yes", person: n.person.id, faces: T });
  var k = hb(), _ = Ve(k), w = v(_);
  {
    var S = (T) => {
      var D = sb(), j = v(D);
      Ml(j);
      var K = p(j, 2), Y = p(K, 2);
      H(() => K.disabled = a()), wt("submit", D, m), ws(j, () => e(l), (fe) => y(l, fe)), Z("click", Y, () => y(i, !1)), x(T, D);
    }, E = (T) => {
      var D = ob(), j = Ve(D), K = v(j), Y = p(j, 2), fe = v(Y), ie = p(Y, 2), ae = p(ie, 2);
      H(
        (Q) => {
          q(K, n.person.name), q(fe, `See ${Q ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), ae.disabled = a();
        },
        [() => gt(n.person.photos)]
      ), Z("click", Y, () => location.assign(`/?person=${n.person.id}`)), Z("click", ie, () => (y(l, n.person.name, !0), y(i, !0))), Z("click", ae, h), x(T, D);
    };
    V(w, (T) => {
      e(i) ? T(S) : T(E, -1);
    });
  }
  var C = p(_, 2);
  {
    var L = (T) => {
      var D = lb();
      x(T, D);
    }, I = (T) => {
      var D = ib(), j = v(D);
      H(() => q(j, `No faces are ${n.person.name ?? ""}’s any more.`)), x(T, D);
    }, P = (T) => {
      var D = ub(), j = Ve(D);
      pt(j, 21, () => e(c), (fe) => fe.level, (fe, ie) => {
        var ae = cb(), Q = v(ae), Se = p(Q), se = v(Se);
        H(
          (ce) => {
            q(Q, `${e(ie).title ?? ""} `), q(se, ce);
          },
          [() => gt(e(ie).faces.length)]
        ), Z("click", ae, () => document.getElementById(e(ie).level)?.scrollIntoView({ behavior: "smooth" })), x(fe, ae);
      });
      var K = p(j, 2), Y = v(K);
      H(() => q(Y, `Press the ones that are not ${n.person.name ?? ""}.`)), x(T, D);
    };
    V(C, (T) => {
      e(r) === null ? T(L) : e(c).length ? T(P, -1) : T(I, 1);
    });
  }
  var z = p(C, 2);
  pt(z, 17, () => e(c), (T) => T.level, (T, D) => {
    const j = /* @__PURE__ */ W(() => e(D).faces.filter((ne) => !e(s).has(ne.id)).map((ne) => ne.id));
    var K = fb(), Y = v(K), fe = v(Y), ie = v(fe), ae = p(fe, 2);
    {
      var Q = (ne) => {
        var te = db(), Te = v(te);
        H(() => {
          te.disabled = a() || !e(j).length, q(Te, e(j).length < e(D).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Z("click", te, () => g(e(j))), x(ne, te);
      };
      V(ae, (ne) => {
        e(D).level !== "said" && ne(Q);
      });
    }
    var Se = p(Y, 2), se = v(Se), ce = p(Se, 2);
    Iu(ce, {
      get faces() {
        return e(D).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), H(() => {
      he(K, "id", e(D).level), q(ie, e(D).title), q(se, e(D).about);
    }), x(T, K);
  });
  var F = p(z, 2);
  {
    var N = (T) => {
      var D = vb(), j = v(D), K = v(j), Y = p(j, 2), fe = v(Y), ie = p(Y, 2), ae = p(ie, 2), Q = p(ae, 2);
      H(
        (Se, se) => {
          q(K, Se), Y.disabled = a(), q(fe, `Not ${n.person.name ?? ""}`), ae.disabled = se;
        },
        [
          () => gt(e(s).size),
          () => a() || !ja(e(o))
        ]
      ), wt("submit", D, (Se) => {
        Se.preventDefault(), ja(e(o)) && d({
          action: "name",
          name: ja(e(o)),
          faces: [...e(s)]
        });
      }), Z("click", Y, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), ws(ie, () => e(o), (Se) => y(o, Se)), Z("click", Q, () => y(s, /* @__PURE__ */ new Set(), !0)), x(T, D);
    };
    V(F, (T) => {
      e(s).size && T(N);
    });
  }
  x(t, k), kt();
}
Pt(["click"]);
var pb = /* @__PURE__ */ R("<option></option>"), mb = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert"> </p>'), _b = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), bb = /* @__PURE__ */ R('<p class="svelte-1rro77u">Loading…</p>'), wb = /* @__PURE__ */ R('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), yb = /* @__PURE__ */ R('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), xb = /* @__PURE__ */ R('<img alt="" draggable="false" class="svelte-1rro77u"/>'), kb = /* @__PURE__ */ R('<span class="blank svelte-1rro77u"></span>'), Sb = /* @__PURE__ */ R('<span class="unsure svelte-1rro77u"> </span>'), Mb = /* @__PURE__ */ R('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Eb = /* @__PURE__ */ R('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Tb = /* @__PURE__ */ R("<button>Show more</button>"), Ab = /* @__PURE__ */ R("<button> </button>"), Rb = /* @__PURE__ */ R('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Pb = /* @__PURE__ */ R('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function zb(t, n) {
  xt(n, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(At(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ ee(At(fc)), c = /* @__PURE__ */ ee(!1);
  const u = /* @__PURE__ */ W(() => e(a)?.people.find((Y) => Y.id === e(l)) ?? null), d = /* @__PURE__ */ W(() => J_(e(a)?.groups ?? [])), m = /* @__PURE__ */ W(() => e(c) ? [...e(d).likely, ...e(d).others] : e(d).likely), h = (Y) => y(r, Y.message, !0);
  let g = 0;
  async function k() {
    clearTimeout(g);
    try {
      y(a, await Lt.people()), Nc(o);
    } catch (Y) {
      h(Y);
    }
    e(a)?.matching && (g = setTimeout(k, 1200));
  }
  async function _(Y) {
    if (e(s)) return !1;
    y(s, !0), y(r, "");
    try {
      const { person: fe } = await Lt.name(Y);
      return await k(), Y.action === "rename" && w(fe, !0), !0;
    } catch (fe) {
      return h(fe), !1;
    } finally {
      y(s, !1);
    }
  }
  function w(Y, fe = !1) {
    const ie = Y ? `/people?who=${Y}` : "/people";
    fe ? history.replaceState(null, "", ie) : history.pushState(null, "", ie), y(l, Y, !0), scrollTo(0, 0);
  }
  cn(() => (k(), () => clearTimeout(g))), Rt(() => {
    document.title = e(u) ? `${e(u).name} · People` : "People";
  });
  var S = Pb();
  wt("popstate", Gt, () => y(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var E = Ve(S);
  Ro(E, { title: "People" });
  var C = p(E, 2);
  pt(C, 21, () => e(a)?.people ?? [], (Y) => Y.id, (Y, fe) => {
    var ie = pb(), ae = {};
    H(() => {
      ae !== (ae = e(fe).name) && (ie.value = (ie.__value = e(fe).name) ?? "");
    }), x(Y, ie);
  });
  var L = p(C, 2), I = v(L);
  {
    var P = (Y) => {
      var fe = mb(), ie = v(fe);
      H(() => q(ie, `That did not work: ${e(r) ?? ""}`)), x(Y, fe);
    };
    V(I, (Y) => {
      e(r) && Y(P);
    });
  }
  var z = p(I, 2);
  {
    var F = (Y) => {
      var fe = _b();
      x(Y, fe);
    };
    V(z, (Y) => {
      e(a)?.failed && Y(F);
    });
  }
  var N = p(z, 2);
  {
    var T = (Y) => {
      var fe = Tn(), ie = Ve(fe);
      {
        var ae = (Q) => {
          var Se = bb();
          x(Q, Se);
        };
        V(ie, (Q) => {
          e(r) || Q(ae);
        });
      }
      x(Y, fe);
    }, D = (Y) => {
      var fe = wb();
      x(Y, fe);
    }, j = (Y) => {
      var fe = yb(), ie = Ve(fe), ae = p(ie, 2);
      bs(ae, () => e(u).id, (Q) => {
        gb(Q, {
          get person() {
            return e(u);
          },
          get people() {
            return e(a).people;
          },
          get version() {
            return e(o);
          },
          get busy() {
            return e(s);
          },
          onanswer: _,
          onfail: h
        });
      }), Z("click", ie, () => w(null)), x(Y, fe);
    }, K = (Y) => {
      var fe = Rb(), ie = Ve(fe);
      {
        var ae = (X) => {
          var ve = Eb();
          pt(ve, 21, () => e(a).people, (He) => He.id, (He, Xe) => {
            var Ke = Mb(), je = v(Ke);
            {
              var rt = (de) => {
                var ke = xb();
                H(() => he(ke, "src", `/f/${e(Xe).face ?? ""}`)), x(de, ke);
              }, Qe = (de) => {
                var ke = kb();
                x(de, ke);
              };
              V(je, (de) => {
                e(Xe).face ? de(rt) : de(Qe, -1);
              });
            }
            var $e = p(je, 2), it = v($e), mt = p($e, 2), Fe = v(mt), Ge = p(mt, 2);
            {
              var ue = (de) => {
                var ke = Sb(), Me = v(ke);
                H((ct) => q(Me, `${ct ?? ""} to check`), [() => gt(e(Xe).unsure)]), x(de, ke);
              };
              V(Ge, (de) => {
                e(Xe).unsure && de(ue);
              });
            }
            H(
              (de) => {
                q(it, e(Xe).name), q(Fe, `${de ?? ""} ${e(Xe).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e(Xe).photos)]
            ), Z("click", Ke, () => w(e(Xe).id)), x(He, Ke);
          }), x(X, ve);
        };
        V(ie, (X) => {
          e(a).people.length && X(ae);
        });
      }
      var Q = p(ie, 2), Se = v(Q), se = v(Se), ce = p(Se, 2), ne = v(ce);
      {
        var te = (X) => {
          var ve = Ut("Finding more photos of the people you named…");
          x(X, ve);
        }, Te = (X) => {
          var ve = Ut();
          H((He) => q(ve, `${He ?? ""} ${e(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(d).likely.length)]), x(X, ve);
        }, Re = (X) => {
          var ve = Ut("Everybody you seem to know has a name.");
          x(X, ve);
        };
        V(ne, (X) => {
          e(a).matching ? X(te) : e(d).likely.length ? X(Te, 1) : X(Re, -1);
        });
      }
      var xe = p(ce, 2);
      pt(xe, 17, () => e(m).slice(0, e(i)), (X) => X.grp, (X, ve) => {
        rb(X, {
          get group() {
            return e(ve);
          },
          get busy() {
            return e(s);
          },
          onanswer: _,
          onfail: h
        });
      });
      var Ee = p(xe, 2), Pe = v(Ee);
      {
        var Ue = (X) => {
          var ve = Tb();
          Z("click", ve, () => y(i, e(i) + fc)), x(X, ve);
        };
        V(Pe, (X) => {
          e(m).length > e(i) && X(Ue);
        });
      }
      var ge = p(Pe, 2);
      {
        var Ae = (X) => {
          var ve = Ab(), He = v(ve);
          H((Xe) => q(He, `Include ${Xe ?? ""} who look like strangers`), [() => gt(e(d).others.length)]), Z("click", ve, () => y(c, !0)), x(X, ve);
        };
        V(ge, (X) => {
          e(d).others.length && !e(c) && X(Ae);
        });
      }
      H(() => q(se, e(a).people.length ? "Who else is here" : "Who is here")), x(Y, fe);
    };
    V(N, (Y) => {
      e(a) === null ? Y(T) : e(a).ready ? e(u) ? Y(j, 2) : Y(K, -1) : Y(D, 1);
    });
  }
  x(t, S), kt();
}
Pt(["click"]);
jv();
Dl();
const Cb = { "/add": Dh, "/people": zb, "/out": G_ };
cf(Cb[location.pathname] ?? k_, { target: document.getElementById("app") });
