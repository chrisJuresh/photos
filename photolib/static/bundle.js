var yo = Array.isArray, Iu = Array.prototype.indexOf, no = Array.prototype.includes, xo = Array.from, Du = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, Fu = Object.getOwnPropertyDescriptors, uc = Object.prototype, ju = Array.prototype, xl = Object.getPrototypeOf, Zl = Object.isExtensible;
function Bu(t) {
  return typeof t == "function";
}
const Pt = () => {
};
function qu(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function dc() {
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
const fn = 2, zr = 4, ko = 8, fc = 1 << 24, Hn = 16, Un = 32, Ea = 64, el = 128, Yn = 512, on = 1024, ln = 2048, ea = 4096, xn = 8192, Nn = 16384, cr = 32768, tl = 1 << 25, Ta = 65536, ao = 1 << 17, Hu = 1 << 18, Fr = 1 << 19, Yu = 1 << 20, ia = 1 << 25, lr = 65536, ro = 1 << 21, Tr = 1 << 22, Ba = 1 << 23, ar = Symbol("$state"), Uu = Symbol("legacy props"), Wu = Symbol(""), hc = Symbol("attributes"), nl = Symbol("class"), al = Symbol("style"), rl = Symbol("text"), Vs = Symbol("form reset"), xs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Ku = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function vc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Gu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Vu(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Xu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Zu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ju(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Qu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function $u(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function ed() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function td() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function nd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ad() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const rd = 1, sd = 2, gc = 4, od = 8, ld = 16, id = 1, cd = 4, ud = 8, dd = 16, fd = 1, hd = 2, vd = 4, pc = 1, gd = 2, rn = Symbol("uninitialized"), pd = "http://www.w3.org/1999/xhtml";
function md() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function bd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function _d() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function mc(t) {
  return t === this.v;
}
function wd(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function bc(t) {
  return !wd(t, this.v);
}
const yd = [];
function Jl(t, n = !1, a = !1) {
  return Xs(t, /* @__PURE__ */ new Map(), "", yd, null, a);
}
function Xs(t, n, a, r, s = null, o = !1) {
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
        c in t && (i[c] = Xs(u, n, a, r, null, o));
      }
      return i;
    }
    if (xl(t) === uc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Xs(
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
      return Xs(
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
function yt(t, n = !1, a) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Mt
    ),
    l: null
  };
}
function xt(t) {
  var n = (
    /** @type {ComponentContext} */
    pn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      Fc(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, pn = n.p, t ?? /** @type {T} */
  {};
}
function _c() {
  return !0;
}
let er = [];
function wc() {
  var t = er;
  er = [], qu(t);
}
function Jn(t) {
  if (er.length === 0 && !vs) {
    var n = er;
    queueMicrotask(() => {
      n === er && wc();
    });
  }
  er.push(t);
}
function xd() {
  for (; er.length > 0; )
    wc();
}
function yc(t) {
  var n = Mt;
  if (n === null)
    return Rt.f |= Ba, t;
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
const kd = -7169;
function Zt(t, n) {
  t.f = t.f & kd | n;
}
function Sl(t) {
  (t.f & Yn) !== 0 || t.deps === null ? Zt(t, on) : Zt(t, ea);
}
function xc(t) {
  if (t !== null)
    for (const n of t)
      (n.f & fn) === 0 || (n.f & lr) === 0 || (n.f ^= lr, xc(
        /** @type {Derived} */
        n.deps
      ));
}
function kc(t, n, a) {
  (t.f & ln) !== 0 ? n.add(t) : (t.f & ea) !== 0 && a.add(t), xc(t.deps), Zt(t, on);
}
let Bs = !1;
function Sd(t) {
  var n = Bs;
  try {
    return Bs = !1, [t(), Bs];
  } finally {
    Bs = n;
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
let Ql = !1;
function Md() {
  Ql || (Ql = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Vs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ed(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  Ms(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function da(t) {
  var n = Rt, a = Mt;
  Wn(null), ua(null);
  try {
    return t();
  } finally {
    Wn(n), ua(a);
  }
}
function Td(t, n, a, r = a) {
  t.addEventListener(n, () => da(a));
  const s = (
    /** @type {any} */
    t[Vs]
  );
  s ? t[Vs] = () => {
    s(), r(!0);
  } : t[Vs] = () => r(!0), Md();
}
function Sc(t) {
  let n = 0, a = ir(0), r;
  return () => {
    Rl() && (e(a), So(() => (n === 0 && (r = en(() => t(() => gs(a)))), n += 1, () => {
      Jn(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, gs(a));
      });
    })));
  };
}
var Ad = Ta | Fr;
function Rd(t, n, a, r) {
  new Pd(t, n, a, r);
}
class Pd {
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
  #b = Sc(() => (this.#d = ir(this.#g), () => {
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
        Mt
      );
      l.b = this, l.f |= el, r(o);
    }, this.parent = /** @type {Effect} */
    Mt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Br(() => {
      this.#h();
    }, Ad);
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
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(n);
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
  #_(n) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        _d();
        return;
      }
      a = !0, r && ad(), this.#i !== null && sr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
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
      a.append(r), this.#o = this.#v(() => Bn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, sr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        St
      ));
    }));
  }
  #h() {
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
          St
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
    kc(n, this.#f, this.#p);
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
    var a = Mt, r = Rt, s = pn;
    ua(this.#r), Wn(this.#r), Cr(this.#r.ctx);
    try {
      return qa.ensure(), n();
    } catch (o) {
      return yc(o), null;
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
    return this.#b(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    St?.is_fork ? (this.#o && St.skip_effect(this.#o), this.#a && St.skip_effect(this.#a), this.#i && St.skip_effect(this.#i), St.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Tn(this.#o), this.#o = null), this.#a && (Tn(this.#a), this.#a = null), this.#i && (Tn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              Mt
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
function zd(t, n, a, r) {
  const s = ms;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Mt
  ), c = Cd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (k) {
        Fa(k, i);
      }
      so();
    }
  }
  var p = Mc();
  if (a.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function v() {
    Promise.all(a.map((g) => /* @__PURE__ */ Od(g))).then(d).catch((g) => Fa(g, i)).finally(p);
  }
  u ? u.then(() => {
    c(), v(), so();
  }) : v();
}
function Cd() {
  var t = (
    /** @type {Effect} */
    Mt
  ), n = Rt, a = pn, r = (
    /** @type {Batch} */
    St
  );
  return function(o = !0) {
    ua(t), Wn(n), Cr(a), o && (t.f & Nn) === 0 && (r?.activate(), r?.apply());
  };
}
function so(t = !0) {
  ua(null), Wn(null), Cr(null), t && St?.deactivate();
}
function Mc() {
  var t = (
    /** @type {Effect} */
    Mt
  ), n = t.b, a = (
    /** @type {Batch} */
    St
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function ms(t) {
  var n = fn | ln;
  return Mt !== null && (Mt.f |= Fr), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: mc,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      rn
    ),
    wv: 0,
    parent: Mt,
    ac: null
  };
}
const is = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Od(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Mt
  );
  r === null && Gu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ir(
    /** @type {V} */
    rn
  ), l = !Rt, i = /* @__PURE__ */ new Set();
  return Vd(() => {
    var c = (
      /** @type {Effect} */
      Mt
    ), u = dc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== xs && u.reject(g);
      }).finally(so);
    } catch (g) {
      u.reject(g), so();
    }
    var d = (
      /** @type {Batch} */
      St
    );
    if (l) {
      if ((c.f & cr) !== 0)
        var p = Mc();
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
    const v = (g, k = void 0) => {
      p?.(), i.delete(u), k !== is && (d.activate(), k ? (o.f |= Ba, Or(o, k)) : ((o.f & Ba) !== 0 && (o.f ^= Ba), Or(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Ms(() => {
    for (const c of i)
      c.reject(is);
  }), new Promise((c) => {
    function u(d) {
      function p() {
        d === s ? c(o) : u(s);
      }
      d.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function W(t) {
  const n = /* @__PURE__ */ ms(t);
  return Yc(n), n;
}
// @__NO_SIDE_EFFECTS__
function ks(t) {
  const n = /* @__PURE__ */ ms(t);
  return n.equals = bc, n;
}
function Ld(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      Tn(
        /** @type {Effect} */
        n[a]
      );
  }
}
function El(t) {
  var n, a = Mt, r = t.parent;
  if (!Aa && r !== null && t.v !== rn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Nn | xn)) !== 0)
    return md(), t.v;
  ua(r);
  try {
    t.f &= ~lr, Ld(t), n = Gc(t);
  } finally {
    ua(a);
  }
  return n;
}
function Ec(t) {
  var n = El(t);
  if (!t.equals(n) && (t.wv = Wc(), (!St?.is_fork || t.deps === null) && (St !== null ? (St.capture(t, n, !0), sl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    Zt(t, on);
    return;
  }
  Aa || (Qn !== null ? (Rl() || St?.is_fork) && Qn.set(t, n) : Sl(t));
}
function Nd(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && da(() => {
        n.ac.abort(xs), n.ac = null;
      }), n.fn !== null && (n.teardown = Pt), bs(n, 0), Pl(n));
}
function Tc(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Lr(n);
}
let Lo = null, mr = null, St = null, sl = null, Qn = null, ol = null, vs = !1, No = !1, kr = null, Zs = null;
var $l = 0;
let Id = 1;
class qa {
  id = Id++;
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
        Zt(s, ln), a(s);
      for (s of r.m)
        Zt(s, ea), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, $l++ > 1e3 && (this.#v(), Fd());
    for (const c of this.#c)
      this.#u.delete(c), Zt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Zt(c, ea), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = kr = [], r = [], s = Zs = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Pc(c), this.#b() || this.discard(), u;
      }
    if (St = null, s.length > 0) {
      var o = qa.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (kr = null, Zs = null, this.#b()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Rc(c, u);
      s.length > 0 && /** @type {unknown} */
      St.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), sl = this, ei(r), ei(a), sl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      St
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
    n.f ^= on;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (Un | Ea)) !== 0, i = l && (o & on) !== 0, c = i || (o & xn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= on : (o & zr) !== 0 ? a.push(s) : Es(s) && ((o & Hn) !== 0 && this.#u.add(s), Lr(s));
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
            o & (Tr | Hn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Zt(l, ln), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#v(), St = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(n) {
    for (var a = 0; a < n.length; a += 1)
      kc(n[a], this.#c, this.#u);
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
    St = this;
  }
  deactivate() {
    St = null, Qn = null;
  }
  flush() {
    try {
      No = !0, St = this, this.#m();
    } finally {
      $l = 0, ol = null, kr = null, Zs = null, No = !1, St = null, Qn = null, rr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(is);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let p = Lo; p !== null; p = p.#t) {
      var n = p.id < this.id, a = [];
      for (const [v, [g, k]] of this.current) {
        if (p.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(v)[0]
          );
          if (n && g !== r)
            p.current.set(v, [g, k]);
          else
            continue;
        }
        a.push(v);
      }
      if (n)
        for (const [v, g] of this.async_deriveds) {
          const k = p.async_deriveds.get(v);
          k && g.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...p.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        p.current.get(v)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          n && p.discard();
        else if (a.length > 0) {
          if (n)
            for (const v of this.#p)
              p.unskip_effect(v, (g) => {
                (g.f & (Hn | Tr)) !== 0 ? p.schedule(g) : p.#h([g]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ac(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([v, g]) => {
            const k = this.current.get(v);
            return k ? k[0] !== g[0] || k[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (Nn | xn | ao)) === 0 && Tl(v, u, i) && ((v.f & (Tr | Hn)) !== 0 ? (Zt(v, ln), p.schedule(v)) : p.#c.add(v));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var d of p.#s)
              p.#y(d, [], []);
            p.#s = [];
          }
          p.deactivate();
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
    return (this.#i ??= dc()).promise;
  }
  static ensure() {
    if (St === null) {
      const n = St = new qa();
      !No && !vs && Jn(() => {
        n.#e || n.flush();
      });
    }
    return St;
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
    if (ol = n, n.b?.is_pending && (n.f & (zr | ko | fc)) !== 0 && (n.f & cr) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (kr !== null && a === Mt && (Rt === null || (Rt.f & fn) === 0))
        return;
      if ((r & (Ea | Un)) !== 0) {
        if ((r & on) === 0)
          return;
        a.f ^= on;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? Lo = a : n.#t = a, a === null ? mr = n : a.#n = n, this.linked = !1;
    }
  }
}
function Dd(t) {
  var n = vs;
  vs = !0;
  try {
    for (var a; ; ) {
      if (xd(), St === null)
        return (
          /** @type {T} */
          a
        );
      St.flush();
    }
  } finally {
    vs = n;
  }
}
function Fd() {
  try {
    Qu();
  } catch (t) {
    Fa(t, ol);
  }
}
let ma = null;
function ei(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (Nn | xn)) === 0 && Es(r) && (ma = /* @__PURE__ */ new Set(), Lr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Bc(r), ma?.size > 0)) {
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
function Ac(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & fn) !== 0 ? Ac(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (Tr | Hn)) !== 0 && (o & ln) === 0 && Tl(s, n, r) && (Zt(s, ln), Al(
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
      if (no.call(n, s))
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
  St.schedule(t);
}
function Rc(t, n) {
  if (!((t.f & Un) !== 0 && (t.f & on) !== 0)) {
    (t.f & ln) !== 0 ? n.d.push(t) : (t.f & ea) !== 0 && n.m.push(t), Zt(t, on);
    for (var a = t.first; a !== null; )
      Rc(a, n), a = a.next;
  }
}
function Pc(t) {
  Zt(t, on);
  for (var n = t.first; n !== null; )
    Pc(n), n = n.next;
}
let oo = /* @__PURE__ */ new Set();
const rr = /* @__PURE__ */ new Map();
let zc = !1;
function ir(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: mc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function te(t, n) {
  const a = ir(t);
  return Yc(a), a;
}
// @__NO_SIDE_EFFECTS__
function jd(t, n = !1, a = !0) {
  const r = ir(t);
  return n || (r.equals = bc), r;
}
function y(t, n, a = !1) {
  Rt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (Rt.f & ao) !== 0) && _c() && (Rt.f & (fn | Hn | Tr | ao)) !== 0 && (ca === null || !ca.has(t)) && nd();
  let r = a ? Et(n) : n;
  return Or(t, r, Zs);
}
function Or(t, n, a = null) {
  if (!t.equals(n)) {
    rr.set(t, Aa ? n : t.v);
    var r = qa.ensure();
    if (r.capture(t, n), (t.f & fn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & ln) !== 0 && El(s), Qn === null && Sl(s);
    }
    t.wv = Wc(), Oc(t, ln, a), Mt !== null && (Mt.f & on) !== 0 && (Mt.f & (Un | Ea)) === 0 && (Fn === null ? Jd([t]) : Fn.push(t)), !r.is_fork && oo.size > 0 && !zc && Bd();
  }
  return n;
}
function Bd() {
  zc = !1;
  for (const t of oo) {
    (t.f & on) !== 0 && Zt(t, ea);
    let n;
    try {
      n = Es(t);
    } catch {
      n = !0;
    }
    n && Lr(t);
  }
  oo.clear();
}
function Cc(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return y(t, a), r;
}
function gs(t) {
  y(t, t.v + 1);
}
function Oc(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & ln) === 0;
      if (c && Zt(l, n), (i & ao) !== 0)
        oo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & fn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & lr) === 0 && (i & Yn && (Mt === null || (Mt.f & ro) === 0) && (l.f |= lr), Oc(u, ea, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Hn) !== 0 && ma !== null && ma.add(d), a !== null ? a.push(d) : Al(d);
      }
    }
}
function Et(t) {
  if (typeof t != "object" || t === null || ar in t)
    return t;
  const n = xl(t);
  if (n !== uc && n !== ju)
    return t;
  var a = /* @__PURE__ */ new Map(), r = yo(t), s = /* @__PURE__ */ te(0), o = or, l = (i) => {
    if (or === o)
      return i();
    var c = Rt, u = or;
    Wn(null), ai(o);
    var d = i();
    return Wn(c), ai(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ te(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && ed();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ te(u.value);
          return a.set(c, p), p;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ te(rn));
            a.set(c, d), gs(s);
          }
        } else
          y(u, rn), gs(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ar)
          return t;
        var d = a.get(c), p = c in i;
        if (d === void 0 && (!p || Er(i, c)?.writable) && (d = l(() => {
          var g = Et(p ? i[c] : rn), k = /* @__PURE__ */ te(g);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === rn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var p = a.get(c), v = p?.v;
          if (p !== void 0 && v !== rn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === ar)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== rn || Reflect.has(i, c);
        if (u !== void 0 || Mt !== null && (!d || Er(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Et(i[c]) : rn, g = /* @__PURE__ */ te(v);
            return g;
          }), a.set(c, u));
          var p = e(u);
          if (p === rn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = a.get(c), v = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          p.v; g += 1) {
            var k = a.get(g + "");
            k !== void 0 ? y(k, rn) : g in i && (k = l(() => /* @__PURE__ */ te(rn)), a.set(g + "", k));
          }
        if (p === void 0)
          (!v || Er(i, c)?.writable) && (p = l(() => /* @__PURE__ */ te(void 0)), y(p, Et(u)), a.set(c, p));
        else {
          v = p.v !== rn;
          var b = l(() => Et(u));
          y(p, b);
        }
        var w = Reflect.getOwnPropertyDescriptor(i, c);
        if (w?.set && w.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var S = (
              /** @type {Source<number>} */
              a.get("length")
            ), T = Number(c);
            Number.isInteger(T) && T >= S.v && y(S, T + 1);
          }
          gs(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var v = a.get(p);
          return v === void 0 || v.v !== rn;
        });
        for (var [u, d] of a)
          d.v !== rn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        td();
      }
    }
  );
}
function ti(t) {
  try {
    if (t !== null && typeof t == "object" && ar in t)
      return t[ar];
  } catch {
  }
  return t;
}
function qd(t, n) {
  return Object.is(ti(t), ti(n));
}
var Jt, Lc, Nc, Ic;
function Hd() {
  if (Jt === void 0) {
    Jt = window, Lc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    Nc = Er(n, "firstChild").get, Ic = Er(n, "nextSibling").get, Zl(t) && (t[nl] = void 0, t[hc] = null, t[al] = void 0, t.__e = void 0), Zl(a) && (a[rl] = void 0);
  }
}
function ka(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function ba(t) {
  return (
    /** @type {TemplateNode | null} */
    Nc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Ss(t) {
  return (
    /** @type {TemplateNode | null} */
    Ic.call(t)
  );
}
function h(t, n) {
  return /* @__PURE__ */ ba(t);
}
function Je(t, n = !1) {
  {
    var a = /* @__PURE__ */ ba(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Ss(a) : a;
  }
}
function m(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Ss(r);
  return r;
}
function Yd(t) {
  t.textContent = "";
}
function Dc() {
  return !1;
}
function Ud(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Wd(t) {
  Mt === null && (Rt === null && Ju(), Zu()), Aa && Xu();
}
function Kd(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function Ra(t, n) {
  var a = Mt;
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
  St?.register_created_effect(r);
  var s = r;
  if ((t & zr) !== 0)
    kr !== null ? kr.push(r) : qa.ensure().schedule(r);
  else if (n !== null) {
    try {
      Lr(r);
    } catch (l) {
      throw Tn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fr) === 0 && (s = s.first, (t & Hn) !== 0 && (t & Ta) !== 0 && s !== null && (s.f |= Ta));
  }
  if (s !== null && (s.parent = a, a !== null && Kd(s, a), Rt !== null && (Rt.f & fn) !== 0 && (t & Ea) === 0)) {
    var o = (
      /** @type {Derived} */
      Rt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Rl() {
  return Rt !== null && !$n;
}
function Ms(t) {
  const n = Ra(ko, null);
  return Zt(n, on), n.teardown = t, n;
}
function Tt(t) {
  Wd();
  var n = (
    /** @type {Effect} */
    Mt.f
  ), a = !Rt && (n & Un) !== 0 && pn !== null && !pn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      pn
    );
    (r.e ??= []).push(t);
  } else
    return Fc(t);
}
function Fc(t) {
  return Ra(zr | Yu, t);
}
function Gd(t) {
  qa.ensure();
  const n = Ra(Ea | Fr, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? sr(n, () => {
      Tn(n), r(void 0);
    }) : (Tn(n), r(void 0));
  });
}
function jr(t) {
  return Ra(zr, t);
}
function Vd(t) {
  return Ra(Tr | Fr, t);
}
function So(t, n = 0) {
  return Ra(ko | n, t);
}
function q(t, n = [], a = [], r = []) {
  zd(r, n, a, (s) => {
    Ra(ko, () => {
      t(...s.map(e));
    });
  });
}
function Br(t, n = 0) {
  var a = Ra(Hn | n, t);
  return a;
}
function Bn(t) {
  return Ra(Un | Fr, t);
}
function jc(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = Aa, r = Rt;
    ni(!0), Wn(null);
    try {
      n.call(null);
    } finally {
      ni(a), Wn(r);
    }
  }
}
function Pl(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && da(() => {
      s.abort(xs);
    });
    var r = a.next;
    (a.f & Ea) !== 0 ? a.parent = null : Tn(a, n), a = r;
  }
}
function Xd(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & Un) === 0 && Tn(n), n = a;
  }
}
function Tn(t, n = !0) {
  var a = !1;
  (n || (t.f & Hu) !== 0) && t.nodes !== null && t.nodes.end !== null && (Zd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= tl, Pl(t, n && !a), bs(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  jc(t), t.f ^= tl, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && Bc(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Zd(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ Ss(t);
    t.remove(), t = a;
  }
}
function Bc(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function sr(t, n, a = !0) {
  var r = [];
  qc(t, r, !0);
  var s = () => {
    a && Tn(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function qc(t, n, a) {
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
        (s.f & Un) !== 0 && (t.f & Hn) !== 0;
        qc(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function lo(t) {
  Hc(t, !0);
}
function Hc(t, n) {
  if ((t.f & xn) !== 0) {
    t.f ^= xn, (t.f & on) === 0 && (Zt(t, ln), qa.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & Ta) !== 0 || (a.f & Un) !== 0;
      Hc(a, s ? n : !1), a = r;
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
      var s = a === r ? null : /* @__PURE__ */ Ss(a);
      n.append(a), a = s;
    }
}
let Js = !1, Aa = !1;
function ni(t) {
  Aa = t;
}
let Rt = null, $n = !1;
function Wn(t) {
  Rt = t;
}
let Mt = null;
function ua(t) {
  Mt = t;
}
let ca = null;
function Yc(t) {
  Rt !== null && (ca ??= /* @__PURE__ */ new Set()).add(t);
}
let En = null, On = 0, Fn = null;
function Jd(t) {
  Fn = t;
}
let Uc = 1, tr = 0, or = tr;
function ai(t) {
  or = t;
}
function Wc() {
  return ++Uc;
}
function Es(t) {
  var n = t.f;
  if ((n & ln) !== 0)
    return !0;
  if (n & fn && (t.f &= ~lr), (n & ea) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Es(
        /** @type {Derived} */
        o
      ) && Ec(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Zt(t, on);
  }
  return !1;
}
function Kc(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(ca !== null && ca.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & fn) !== 0 ? Kc(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? Zt(o, ln) : (o.f & on) !== 0 && Zt(o, ea), Al(
        /** @type {Effect} */
        o
      ));
    }
}
function Gc(t) {
  var n = En, a = On, r = Fn, s = Rt, o = ca, l = pn, i = $n, c = or, u = t.f;
  En = /** @type {null | Value[]} */
  null, On = 0, Fn = null, Rt = (u & (Un | Ea)) === 0 ? t : null, ca = null, Cr(t.ctx), $n = !1, or = ++tr, t.ac !== null && (da(() => {
    t.ac.abort(xs);
  }), t.ac = null);
  try {
    t.f |= ro;
    var d = (
      /** @type {Function} */
      t.fn
    ), p = d();
    t.f |= cr;
    var v = t.deps, g = St?.is_fork;
    if (En !== null) {
      var k;
      if (g || bs(t, On), v !== null && On > 0)
        for (v.length = On + En.length, k = 0; k < En.length; k++)
          v[On + k] = En[k];
      else
        t.deps = v = En;
      if (Rl() && (t.f & Yn) !== 0)
        for (k = On; k < v.length; k++)
          (v[k].reactions ??= []).push(t);
    } else !g && v !== null && On < v.length && (bs(t, On), v.length = On);
    if (_c() && Fn !== null && !$n && v !== null && (t.f & (fn | ea | ln)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Fn.length; k++)
        Kc(
          Fn[k],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (tr++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = tr;
      if (n !== null)
        for (const b of n)
          b.rv = tr;
      Fn !== null && (r === null ? r = Fn : r.push(.../** @type {Source[]} */
      Fn));
    }
    return (t.f & Ba) !== 0 && (t.f ^= Ba), p;
  } catch (b) {
    return yc(b);
  } finally {
    t.f ^= ro, En = n, On = a, Fn = r, Rt = s, ca = o, Cr(l), $n = i, or = c;
  }
}
function Qd(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Iu.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & fn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !no.call(En, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~lr), o.v !== rn && Sl(o), o.ac !== null && da(() => {
      o.ac.abort(xs), o.ac = null, Zt(o, ln);
    }), Nd(o), bs(o, 0);
  }
}
function bs(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      Qd(t, a[r]);
}
function Lr(t) {
  var n = t.f;
  if ((n & Nn) === 0) {
    Zt(t, on);
    var a = Mt, r = Js;
    Mt = t, Js = (n & (Un | Ea)) === 0;
    try {
      (n & (Hn | fc)) !== 0 ? Xd(t) : Pl(t), jc(t);
      var s = Gc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Uc;
      var o;
    } finally {
      Js = r, Mt = a;
    }
  }
}
async function Ha() {
  await Promise.resolve(), Dd();
}
function e(t) {
  var n = t.f, a = (n & fn) !== 0;
  if (Rt !== null && !$n) {
    var r = Mt !== null && (Mt.f & Nn) !== 0;
    if (!r && (ca === null || !ca.has(t))) {
      var s = Rt.deps;
      if ((Rt.f & ro) !== 0)
        t.rv < tr && (t.rv = tr, En === null && s !== null && s[On] === t ? On++ : En === null ? En = [t] : En.push(t));
      else {
        Rt.deps ??= [], no.call(Rt.deps, t) || Rt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Rt] : no.call(o, Rt) || o.push(Rt);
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
      return ((l.f & on) === 0 && l.reactions !== null || Xc(l)) && (i = El(l)), rr.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && Rt !== null && (Js || (Rt.f & Yn) !== 0), u = (l.f & cr) === 0;
    Es(l) && (c && (l.f |= Yn), Ec(l)), c && !u && (Tc(l), Vc(l));
  }
  if (Qn?.has(t))
    return Qn.get(t);
  if ((t.f & Ba) !== 0)
    throw t.v;
  return t.v;
}
function Vc(t) {
  if (t.f |= Yn, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & fn) !== 0 && (n.f & Yn) === 0 && (Tc(
        /** @type {Derived} */
        n
      ), Vc(
        /** @type {Derived} */
        n
      ));
}
function Xc(t) {
  if (t.v === rn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (rr.has(n) || (n.f & fn) !== 0 && Xc(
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
const $d = ["touchstart", "touchmove"];
function ef(t) {
  return $d.includes(t);
}
const cs = Symbol("events"), Zc = /* @__PURE__ */ new Set(), ll = /* @__PURE__ */ new Set();
function Jc(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || il.call(n, o), !o.cancelBubble)
      return da(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Jn(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function tf(t, n, a, r = {}) {
  var s = Jc(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function wt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = Jc(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Ms(() => {
    n.removeEventListener(t, l, o);
  });
}
function J(t, n, a) {
  (n[cs] ??= {})[t] = a;
}
function At(t) {
  for (var n = 0; n < t.length; n++)
    Zc.add(t[n]);
  for (var a of ll)
    a(t);
}
let ri = null;
function il(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ri = t;
  var l = 0, i = ri === t && t[cs];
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
    Du(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Rt, p = Mt;
    Wn(null), ua(null);
    try {
      for (var v, g = []; o !== null && o !== n; ) {
        try {
          var k = o[cs]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && k.call(o, t);
        } catch (b) {
          v ? g.push(b) : v = b;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let b of g)
          queueMicrotask(() => {
            throw b;
          });
        throw v;
      }
    } finally {
      t[cs] = n, delete t.currentTarget, Wn(d), ua(p);
    }
  }
}
const nf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function af(t) {
  return (
    /** @type {string} */
    nf?.createHTML(t) ?? t
  );
}
function Qc(t) {
  var n = Ud("template");
  return n.innerHTML = af(t.replaceAll("<!>", "<!---->")), n.content;
}
function Nr(t, n) {
  var a = (
    /** @type {Effect} */
    Mt
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(t, n) {
  var a = (n & pc) !== 0, r = (n & gd) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Qc(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ba(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Lc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ba(l)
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
function rf(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & pc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Qc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ ba(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ ba(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ba(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ ba(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ba(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Nr(d, p);
    } else
      Nr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function An(t, n) {
  return /* @__PURE__ */ rf(t, n, "svg");
}
function Kt(t = "") {
  {
    var n = ka(t + "");
    return Nr(n, n), n;
  }
}
function Ln() {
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
function H(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[rl] ??= t.nodeValue) && (t[rl] = a, t.nodeValue = `${a}`);
}
function sf(t, n) {
  return of(t, n);
}
const qs = /* @__PURE__ */ new Map();
function of(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Hd();
  var c = void 0, u = Gd(() => {
    var d = a ?? n.appendChild(ka());
    Rd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        yt({});
        var k = (
          /** @type {ComponentContext} */
          pn
        );
        o && (k.c = o), s && (r.$$events = s), cl = l, c = t(g, r) || {}, cl = !0, xt();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), v = (g) => {
      for (var k = 0; k < g.length; k++) {
        var b = g[k];
        if (!p.has(b)) {
          p.add(b);
          var w = ef(b);
          for (const C of [n, document]) {
            var S = qs.get(C);
            S === void 0 && (S = /* @__PURE__ */ new Map(), qs.set(C, S));
            var T = S.get(b);
            T === void 0 ? (C.addEventListener(b, il, { passive: w }), S.set(b, 1)) : S.set(b, T + 1);
          }
        }
      }
    };
    return v(xo(Zc)), ll.add(v), () => {
      for (var g of p)
        for (const w of [n, document]) {
          var k = (
            /** @type {Map<string, number>} */
            qs.get(w)
          ), b = (
            /** @type {number} */
            k.get(g)
          );
          --b == 0 ? (w.removeEventListener(g, il), k.delete(g), k.size === 0 && qs.delete(w)) : k.set(g, b);
        }
      ll.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return lf.set(c, u), c;
}
let lf = /* @__PURE__ */ new WeakMap();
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
        lo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (lo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Tn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            zl(l, u), u.append(ka()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Tn(l);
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
      a.includes(r) || (Tn(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      St
    ), s = Dc();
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
function Q(t, n, a = !1) {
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
const cf = Symbol("NaN");
function io(t, n, a) {
  var r = new Mo(t);
  Br(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    cf), r.ensure(s, a);
  });
}
function Zn(t, n) {
  return n;
}
function uf(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let p = n[i];
    sr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            ul(t, xo(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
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
      Yd(d), d.append(u), t.items.clear();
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
      Tn(n[s], a);
  }
}
var si;
function gt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & gc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(ka());
  }
  var d = null, p = /* @__PURE__ */ ks(() => {
    var C = a();
    return (
      /** @type {V[]} */
      yo(C) ? C : C == null ? [] : xo(C)
    );
  }), v, g = /* @__PURE__ */ new Map(), k = !0;
  function b(C) {
    (T.effect.f & Nn) === 0 && (T.pending.delete(C), T.fallback = d, df(T, v, l, n, r), d !== null && (v.length === 0 ? (d.f & ia) === 0 ? lo(d) : (d.f ^= ia, us(d, null, l)) : sr(d, () => {
      d = null;
    })));
  }
  function w(C) {
    T.pending.delete(C);
  }
  var S = Br(() => {
    v = /** @type {V[]} */
    e(p);
    for (var C = v.length, L = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      St
    ), P = Dc(), z = 0; z < C; z += 1) {
      var F = v[z], N = r(F, z), E = k ? null : i.get(N);
      E ? (E.v && Or(E.v, F), E.i && Or(E.i, z), P && I.unskip_effect(E.e)) : (E = ff(
        i,
        k ? l : si ??= ka(),
        F,
        N,
        z,
        s,
        n,
        a
      ), k || (E.e.f |= ia), i.set(N, E)), L.add(N);
    }
    if (C === 0 && o && !d && (k ? d = Bn(() => o(l)) : (d = Bn(() => o(si ??= ka())), d.f |= ia)), C > L.size && Vu(), !k)
      if (g.set(I, L), P) {
        for (const [D, B] of i)
          L.has(D) || I.skip_effect(B.e);
        I.oncommit(b), I.ondiscard(w);
      } else
        b(I);
    e(p);
  }), T = { effect: S, items: i, pending: g, outrogroups: null, fallback: d };
  k = !1;
}
function rs(t) {
  for (; t !== null && (t.f & Un) === 0; )
    t = t.next;
  return t;
}
function df(t, n, a, r, s) {
  var o = (r & od) !== 0, l = n.length, i = t.items, c = rs(t.effect.first), u, d = null, p, v = [], g = [], k, b, w, S;
  if (o)
    for (S = 0; S < l; S += 1)
      k = n[S], b = s(k, S), w = /** @type {EachItem} */
      i.get(b).e, (w.f & ia) === 0 && (w.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(w));
  for (S = 0; S < l; S += 1) {
    if (k = n[S], b = s(k, S), w = /** @type {EachItem} */
    i.get(b).e, t.outrogroups !== null)
      for (const E of t.outrogroups)
        E.pending.delete(w), E.done.delete(w);
    if ((w.f & xn) !== 0 && (lo(w), o && (w.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & ia) !== 0)
      if (w.f ^= ia, w === c)
        us(w, null, a);
      else {
        var T = d ? d.next : c;
        w === t.effect.last && (t.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Na(t, d, w), Na(t, w, T), us(w, T, a), d = w, v = [], g = [], c = rs(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (v.length < g.length) {
          var C = g[0], L;
          d = C.prev;
          var I = v[0], P = v[v.length - 1];
          for (L = 0; L < v.length; L += 1)
            us(v[L], C, a);
          for (L = 0; L < g.length; L += 1)
            u.delete(g[L]);
          Na(t, I.prev, P.next), Na(t, d, I), Na(t, P, C), c = C, d = P, S -= 1, v = [], g = [];
        } else
          u.delete(w), us(w, c, a), Na(t, w.prev, w.next), Na(t, w, d === null ? t.effect.first : d.next), Na(t, d, w), d = w;
        continue;
      }
      for (v = [], g = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = rs(c.next);
      if (c === null)
        continue;
    }
    (w.f & ia) === 0 && v.push(w), d = w, c = rs(w.next);
  }
  if (t.outrogroups !== null) {
    for (const E of t.outrogroups)
      E.pending.size === 0 && (ul(t, xo(E.done)), t.outrogroups?.delete(E));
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
      var N = (r & gc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (S = 0; S < F; S += 1)
          z[S].nodes?.a?.measure();
        for (S = 0; S < F; S += 1)
          z[S].nodes?.a?.fix();
      }
      uf(t, z, N);
    }
  }
  o && Jn(() => {
    if (p !== void 0)
      for (w of p)
        w.nodes?.a?.apply();
  });
}
function ff(t, n, a, r, s, o, l, i) {
  var c = (l & rd) !== 0 ? (l & ld) === 0 ? /* @__PURE__ */ jd(a, !1, !1) : ir(a) : null, u = (l & sd) !== 0 ? ir(s) : null;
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
        /* @__PURE__ */ Ss(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Na(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function Ts(t, n, ...a) {
  var r = new Mo(t);
  Br(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ta);
}
function hf(t, n, a) {
  var r = new Mo(t);
  Br(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ta);
}
const vf = () => performance.now(), _a = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => vf(),
  tasks: /* @__PURE__ */ new Set()
};
function $c() {
  const t = _a.now();
  _a.tasks.forEach((n) => {
    n.c(t) || (_a.tasks.delete(n), n.f());
  }), _a.tasks.size !== 0 && _a.tick($c);
}
function gf(t) {
  let n;
  return _a.tasks.size === 0 && _a.tick($c), {
    promise: new Promise((a) => {
      _a.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      _a.tasks.delete(n);
    }
  };
}
function Hs(t, n) {
  da(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function pf(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function oi(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = pf(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const mf = (t) => t;
function bf(t, n, a) {
  var r = (
    /** @type {Effect} */
    Mt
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
        var { position: u, width: d, height: p } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = p;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var k = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${k}` : k;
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
  var s = (t & fd) !== 0, o = (t & hd) !== 0, l = s && o, i = (t & vd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, p = n.style.overflow, v, g;
  function k() {
    return da(() => u ??= a()(n, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = co(
        n,
        k(),
        g,
        1,
        () => {
          Hs(n, "introstart");
        },
        () => {
          Hs(n, "introend"), v?.abort(), v = u = void 0, n.style.overflow = p;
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
        v,
        0,
        () => {
          Hs(n, "outrostart");
        },
        () => {
          Hs(n, "outroend"), C?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, w = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Mt
  );
  if ((w.nodes.t ??= []).push(b), s && cl) {
    var S = i;
    if (!S) {
      for (var T = (
        /** @type {Effect | null} */
        w.parent
      ); T && (T.f & Ta) !== 0; )
        for (; (T = T.parent) && (T.f & Hn) === 0; )
          ;
      S = !T || (T.f & cr) !== 0;
    }
    S && jr(() => {
      en(() => b.in());
    });
  }
}
function co(t, n, a, r, s, o) {
  var l = r === 1;
  if (Bu(n)) {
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
      abort: Pt,
      deactivate: Pt,
      reset: Pt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: p, easing: v = mf } = n;
  var g = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = oi(d(0, 1));
    g.push(k, k);
  }
  var b = () => 1 - r, w = t.animate(g, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var S = a?.t() ?? 1 - r;
    a?.abort();
    var T = r - S, C = (
      /** @type {number} */
      n.duration * Math.abs(T)
    ), L = [];
    if (C > 0) {
      var I = !1;
      if (d)
        for (var P = Math.ceil(C / 16.666666666666668), z = 0; z <= P; z += 1) {
          var F = S + T * v(z / P), N = oi(d(F, 1 - F));
          L.push(N), I ||= N.overflow === "hidden";
        }
      I && (t.style.overflow = "hidden"), b = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return S + T * v(E / C);
      }, p && gf(() => {
        if (w.playState !== "running") return !1;
        var E = b();
        return p(E, 1 - E), !0;
      });
    }
    w = t.animate(L, { duration: C, fill: "forwards" }), w.onfinish = () => {
      b = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Pt);
    },
    deactivate: () => {
      o = Pt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => b()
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
function eu(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = eu(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function _f() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = eu(t)) && (r && (r += " "), r += n);
  return r;
}
function Eo(t) {
  return typeof t == "object" ? _f(t) : t ?? "";
}
const li = [...` 	
\r\f \v\uFEFF`];
function wf(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || li.includes(r[l - 1])) && (i === r.length || li.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function ii(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function yf(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += ii(r)), s && (a += ii(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function He(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[nl]
  );
  if (l !== a || l === void 0) {
    var i = wf(a, r, o);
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
function Ct(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[al]
  );
  if (s !== n) {
    var o = yf(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[al] = n;
  } else r && (Array.isArray(r) ? (Io(t, a?.[0], r[0]), Io(t, a?.[1], r[1], "important")) : Io(t, a, r));
  return r;
}
function ds(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!yo(n))
      return bd();
    for (var r of t.options)
      r.selected = n.includes(ci(r));
    return;
  }
  for (r of t.options) {
    var s = ci(r);
    if (qd(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function Ys(t) {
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
  }), Ms(() => {
    n.disconnect();
  });
}
function ci(t) {
  return "__value" in t ? t.__value : t.value;
}
const xf = Symbol("is custom element"), kf = Symbol("is html"), Sf = Ku ? "progress" : "PROGRESS";
function wa(t, n) {
  var a = Cl(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== Sf) || (t.value = n ?? "");
}
function Mf(t, n) {
  var a = Cl(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function he(t, n, a, r) {
  var s = Cl(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Wu] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && Ef(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function Cl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[hc] ??= {
      [xf]: t.nodeName.includes("-"),
      [kf]: t.namespaceURI === pd
    }
  );
}
var ui = /* @__PURE__ */ new Map();
function Ef(t) {
  var n = t.getAttribute("is") || t.nodeName, a = ui.get(n);
  if (a) return a;
  ui.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Fu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = xl(s);
  }
  return a;
}
function _s(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Td(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Do(t) ? Fo(o) : o, a(o), St !== null && r.add(St), await Ha(), o !== (o = n())) {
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
  en(n) == null && t.value && (a(Do(t) ? Fo(t.value) : t.value), St !== null && r.add(St)), So(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        St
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
var Tf = /* @__PURE__ */ new Ol({
  box: "border-box"
});
function Ya(t, n, a) {
  var r = Tf.observe(t, () => a(t[n]));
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
    Mt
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
function Af(t, n, a = n) {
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
  }), jr(s), Ms(() => {
    removeEventListener("scroll", s);
  });
}
function tu(t, n) {
  Ed(window, ["resize"], () => da(() => n(window[t])));
}
function oe(t, n, a, r) {
  var s = !0, o = (a & ud) !== 0, l = (a & dd) !== 0, i = (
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
  let p;
  if (o) {
    var v = ar in t || Uu in t;
    p = Er(t, n)?.set ?? (v && n in t ? (L) => t[n] = L : void 0);
  }
  var g, k = !1;
  o ? [g, k] = Sd(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && r !== void 0 && (g = d(), p && ($u(), p(g)));
  var b;
  if (b = () => {
    var L = (
      /** @type {V} */
      t[n]
    );
    return L === void 0 ? d() : (c = !0, L);
  }, (a & cd) === 0)
    return b;
  if (p) {
    var w = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(L, I) {
        return arguments.length > 0 ? ((!I || w || k) && p(I ? b() : L), L) : b();
      })
    );
  }
  var S = !1, T = ((a & id) !== 0 ? ms : ks)(() => (S = !1, b()));
  o && e(T);
  var C = (
    /** @type {Effect} */
    Mt
  );
  return (
    /** @type {() => V} */
    (function(L, I) {
      if (arguments.length > 0) {
        const P = I ? e(T) : o ? Et(L) : L;
        return y(T, P), S = !0, i !== void 0 && (i = P), L;
      }
      return Aa && S || (C.f & Nn) !== 0 ? T.v : e(T);
    })
  );
}
function cn(t) {
  pn === null && vc(), Tt(() => {
    const n = en(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function Rf(t) {
  pn === null && vc(), cn(() => () => en(t));
}
const Pf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Pf);
const Qs = [768, 1536], zf = 0.9, sn = globalThis.document?.documentElement.dataset.hosted !== void 0, nu = /* @__PURE__ */ new Set();
function Cf(t = []) {
  for (const n of t) nu.add(n);
}
const Ll = (t, n) => `/${t}/${n}.webp${nu.has(n) ? "?hidden" : ""}`, Sr = (t, n = sn) => n ? `/p/384/${t}` : Ll("t", t), di = (t, n = sn) => n ? `/p/160/${t}` : Ll("t", t), Ja = (t) => Qs.find((n) => t * zf <= n) ?? Qs[Qs.length - 1], uo = (t, n = 1 / 0, a = sn) => a ? `/p/${Ja(n)}/${t}` : Ll(Ja(n) === Qs[0] ? "m" : "d", t);
function Of(t) {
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
async function Cn(t, n = {}) {
  const a = await fetch(t + Of(n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Cf(r.hidden), r;
}
async function va(t, n) {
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
function fi(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Ot = {
  // --- reads
  photos: (t) => Cn("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Cn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => Cn("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => Cn("/api/triage/counts", { ...fi(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Cn("/api/triage/files"),
  screen: (t, n = {}) => Cn("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Cn("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => Cn("/api/triage/page", { ...fi(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Cn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => va("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => va("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => va("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => va("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Cn("/api/people"),
  faces: (t) => Cn("/api/people/faces", t),
  name: (t) => va("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => Cn("/api/out", t),
  hide: (t, n) => va("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => va("/api/stack", t),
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
  revealPhoto: (t) => va("/api/reveal", { id: t }),
  revealOrigin: (t) => va("/api/reveal", { origin: t }),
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
  rebuildStatus: () => Cn("/api/triage/rebuild")
};
function Lf() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function au(t, n) {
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
function vt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Nf, If] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Sa(t, n = "long") {
  return (n === "long" ? Nf : If).format(To(t));
}
const Df = new Intl.DateTimeFormat(void 0, { month: "long" }), Nl = new Intl.DateTimeFormat(void 0, { month: "short" }), Ff = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ru = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function To(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function jf(t) {
  return t ? { name: Nl.format(To(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Bf(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = To(t);
  return {
    month: Nl.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: ru.format(a)
  };
}
function qf(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = To(t), s = t.slice(0, 4), o = Ff.format(r), l = ru.format(r);
  return n && a >= 164 ? [[(a >= 202 ? Df : Nl).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const Il = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], su = "photos.days";
function Hf() {
  const t = localStorage.getItem(su);
  return Il.some(({ value: n }) => n === t) ? t : "above";
}
function Yf(t) {
  return localStorage.setItem(su, t), t;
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
const vi = 2e3, jn = {
  status: () => ga(""),
  drives: () => ga("/drives"),
  shots: () => ga("/shots"),
  pick: () => ga("/pick", {}),
  scan: (t) => ga("/scan", t === void 0 ? {} : { source: t }),
  add: () => ga("/add", {}),
  stop: () => ga("/stop", {}),
  drop: () => ga("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += vi)
      await ga("/choose", { [t]: n.slice(a, a + vi) });
  }
}, dl = (t) => `/api/import/t/${t.s}.webp`, Uf = (t) => `/api/import/p/${t.s}.webp`, Wf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, fo = (t) => Wf[t.hint], ou = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", fl = (t) => t ? Sa(t) : "No reliable date";
function Kf(t) {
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
const hl = (t, n, a = n + "s") => `${vt(t)} ${t === 1 ? n : a}`, vl = (t, n) => [t && hl(t, "photo"), n && hl(n, "video")].filter(Boolean).join(" and "), gl = "http://www.w3.org/2000/svg", Qa = {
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
}, Gf = [
  { dark: "tint", light: "tintLight", base: Qa },
  { dark: "sheet", light: "sheetLight", base: ya },
  { dark: "control", light: "controlLight", base: ya },
  { dark: "ink", light: "inkLight", base: ya },
  { dark: "tally", light: "tallyLight", base: ya },
  { dark: "tallyInk", light: "tallyInkLight", base: ya }
], pl = /* @__PURE__ */ new Set();
let qn = { ...ya };
function Vf() {
  return qn;
}
function Bo(t) {
  qn = Jf(t), Dl();
  for (const n of pl) n(qn);
  return qn;
}
function Xf(t) {
  return pl.add(t), () => pl.delete(t);
}
function fs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function Zf(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: dn(fs(t.r, n.r), 0, 255),
    g: dn(fs(t.g, n.g), 0, 255),
    b: dn(fs(t.b, n.b), 0, 255),
    a: dn(fs(t.a, n.a), 0, 1)
  };
}
function Jf(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(ya))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = Zf(n[r], s) : a[r] = fs(n[r], s);
  return a;
}
function Dn({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${Xt(r, 3)})`;
}
function Xt(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function gi(t, n) {
  const a = 0.4 + dn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - dn(n, 0, 100) / 100) };
}
function pi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? dn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return dn(o ** (0.1 + dn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Qf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function $f(t, n, a) {
  const r = dn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const k = g / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], v = (g, k, b, w) => {
    let S = Math.atan2(g, -k);
    S < 0 && (S += Math.PI * 2);
    let T = Math.atan2(w, b);
    T < 0 && (T += Math.PI * 2);
    const C = Xt(pi(T, a), 3);
    p.push(`rgba(255, 255, 255, ${C}) ${Xt(S / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, k, b] of Qf)
    for (let w = 0; w <= u; w++) {
      const [S, T] = d[b ? u - w : w];
      v(g * (i + S), k * (c + T), g * S ** (r - 1), -k * T ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Xt(pi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Dl() {
  const t = qn, n = document.documentElement.style, a = gi(t.refFresnelRange, t.refFresnelHardness), r = gi(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${Xt(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${Xt(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Dn(t.tint)), n.setProperty("--glass-tint-light", Dn(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Dn(t.sheet)), n.setProperty("--glass-tint-sheet-light", Dn(t.sheetLight)), n.setProperty("--glass-ctl-dark", Dn(t.control)), n.setProperty("--glass-ctl-light", Dn(t.controlLight)), n.setProperty("--glass-text-dark", Dn(t.ink)), n.setProperty("--glass-text-light", Dn(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Dn(t.tally)), n.setProperty("--glass-tint-tally-light", Dn(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Dn(t.tallyInk)), n.setProperty("--glass-text-tally-light", Dn(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${Xt(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${Xt(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${Xt(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${Xt(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${Xt(t.shadowX)}px ${Xt(-t.shadowY)}px ${Xt(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(Xt(dn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${Xt(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(Xt(Math.log2(dn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${Xt(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${Xt(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Xt(dn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${Xt(r.width)}px`), n.setProperty("--glass-glare-blur", `${Xt(r.blur)}px`);
}
function dn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function eh(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const th = 0.75;
function nh(t, n, a) {
  const r = t / 2, s = n / 2, o = dn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, g) => eh(v - r, g - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, k = Math.asin(dn(g * g, 0, 1)), b = Math.asin(dn(Math.sin(k) / c, 0, 1));
    p[v] = Math.tan(k - b) * i;
  }
  return (v, g) => {
    const k = Math.max(-u(v, g), th);
    if (k >= i) return null;
    const b = p[Math.round(k / i * d)];
    if (b === 0) return null;
    const w = 0.75, S = u(v + w, g) - u(v - w, g), T = u(v, g + w) - u(v, g - w), C = Math.hypot(S, T);
    if (C === 0) return null;
    const L = -b / C;
    return { dx: S * L, dy: T * L };
  };
}
function ah(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let b = 0; b < o; b++)
    for (let w = 0; w < s; w++) {
      const S = r((w + 0.5) / a, (b + 0.5) / a);
      if (!S) continue;
      const T = b * s + w;
      p[T] = S.dx, v[T] = S.dy;
      const C = Math.hypot(S.dx, S.dy);
      C > g && (g = C);
    }
  const k = g > 0 ? 127 / g : 0;
  for (let b = 0; b < d; b++) {
    const w = b * 4;
    u[w] = 128 + dn(Math.round(p[b] * k), -127, 127), u[w + 1] = 128 + dn(Math.round(v[b] * k), -127, 127), u[w + 2] = 128, u[w + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const qo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ho(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Xt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const rh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let br = null, sh = 0;
function oh() {
  if (br) return br;
  const t = document.createElementNS(gl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), br = document.createElementNS(gl, "defs"), t.appendChild(br), document.body.appendChild(t), br.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${rh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, br;
}
function an(t) {
  const n = `glass-refract-${++sh}`, a = document.createElementNS(gl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), oh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), t.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function g() {
    const I = getComputedStyle(t), P = I.borderTopLeftRadius, z = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: P.endsWith("px") ? Number.parseFloat(P) : qn.shapeRadius,
      shapeRoundness: z ? 2 ** z : qn.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", $f(r, s, g()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = g(), P = ah(r, s, o, nh(r, s, I)), z = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${P.url}" result="map"/>` + Ho(P.scale * (1 + z), qo[0], "r") + Ho(P.scale, qo[1], "g") + Ho(P.scale * (1 - z), qo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, v();
    const F = getComputedStyle(t).backdropFilter.includes("url(");
    F || (d = "", v()), t.classList.toggle("bends", F), u = c.map((N) => qn[N]).join(" ");
  }
  function w() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const S = new ResizeObserver(([I]) => {
    const P = I.borderBoxSize?.[0], z = P ? { w: Math.round(P.inlineSize), h: Math.round(P.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), w());
  });
  S.observe(t);
  let T = null;
  function C() {
    T?.removeEventListener("change", C), o = devicePixelRatio, T = matchMedia(`(resolution: ${o}dppx)`), T.addEventListener("change", C), w();
  }
  C();
  const L = Xf(() => {
    k(), c.map((I) => qn[I]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), L(), S.disconnect(), T.removeEventListener("change", C), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var lh = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), ih = /* @__PURE__ */ R("<section><!> <!></section>");
function Fl(t, n) {
  let a = oe(n, "title", 3, ""), r = oe(n, "middle", 3, !1);
  var s = ih();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = lh(), p = h(d);
      q(() => H(p, a())), x(u, d);
    };
    Q(l, (u) => {
      a() && u(i);
    });
  }
  var c = m(l, 2);
  Ts(c, () => n.children), nn(s, (u) => an?.(u)), q(() => o = He(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), x(t, s);
}
var ch = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), uh = /* @__PURE__ */ An('<path d="m15 25 6.5 6.5L34 18"></path>'), dh = /* @__PURE__ */ An('<path d="M24 14v13M24 33.5v.1"></path>'), fh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), hh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), vh = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), gh = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), ph = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), mh = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), bh = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function _h(t, n) {
  yt(n, !0);
  const a = (i) => {
    var c = ch(), u = h(c);
    q(
      (d) => {
        he(c, "title", n.batch.source), H(u, d);
      },
      [() => Ao(n.batch.source)]
    ), x(i, c);
  }, r = /* @__PURE__ */ W(() => n.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      vl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && In(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && vt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && vt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && vt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && vt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && vt(e(s))
    ]
  ].filter((i) => i[1]));
  Fl(t, {
    middle: !0,
    children: (i, c) => {
      var u = bh(), d = Je(u);
      let p;
      var v = m(h(d));
      {
        var g = (F) => {
          var N = uh();
          x(F, N);
        }, k = (F) => {
          var N = dh();
          x(F, N);
        };
        Q(v, (F) => {
          e(r).complete ? F(g) : F(k, -1);
        });
      }
      var b = m(d, 2);
      {
        var w = (F) => {
          var N = fh(), E = m(Je(N), 2), D = m(h(E));
          a(D), x(F, N);
        }, S = (F) => {
          var N = hh(), E = m(Je(N), 2), D = h(E);
          a(D), x(F, N);
        }, T = (F) => {
          var N = ph(), E = m(Je(N), 2), D = h(E), B = m(D);
          a(B);
          var G = m(B), U = m(E, 2), de = h(U);
          gt(de, 17, () => e(r).problems, (Z) => Z.name + Z.why, (Z, Se) => {
            var se = vh(), ue = h(se), ne = h(ue), Y = m(ue, 2), re = h(Y);
            q(() => {
              H(ne, e(Se).name), H(re, e(Se).why);
            }), x(Z, se);
          });
          var ce = m(de, 2);
          {
            var ae = (Z) => {
              var Se = gh(), se = h(Se);
              q((ue) => H(se, `and ${ue ?? ""} more`), [
                () => vt(e(r).problem_count - e(r).problems.length)
              ]), x(Z, Se);
            };
            Q(ce, (Z) => {
              e(r).problem_count > e(r).problems.length && Z(ae);
            });
          }
          q(
            (Z) => {
              H(D, `${Z ?? ""} in `), H(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => hl(e(r).problem_count, "file")]
          ), x(F, N);
        };
        Q(b, (F) => {
          e(r).complete ? F(w) : e(r).checked ? F(T, -1) : F(S, 1);
        });
      }
      var C = m(b, 2);
      gt(C, 21, () => e(l), ([F, N]) => F, (F, N) => {
        var E = /* @__PURE__ */ W(() => nr(e(N), 2));
        let D = () => e(E)[0], B = () => e(E)[1];
        var G = mh(), U = h(G), de = h(U), ce = m(U), ae = h(ce);
        q(() => {
          H(de, D()), H(ae, B());
        }), x(F, G);
      });
      var L = m(C, 2), I = h(L), P = m(I, 2), z = h(P);
      q(() => {
        p = He(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), H(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", I, function(...F) {
        n.onread?.apply(this, F);
      }), J("click", P, () => {
        n.onread(), location.assign("/");
      }), x(i, u);
    },
    $$slots: { default: !0 }
  }), xt();
}
At(["click"]);
const wh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
    const [c, u] = wh[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = ss(d)[ss(d).indexOf(n) + u];
    else if (d) {
      const p = ss(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...a.querySelectorAll("[data-col]")], v = p[p.indexOf(s) + u], g = v ? ss(v) : [];
      i = g.find((k) => k.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function ss(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function ho(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function vo(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var yh = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), xh = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function lu(t, n) {
  yt(n, !0);
  let a = oe(n, "items", 19, () => []), r = oe(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ te(null), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(0);
  Tt(() => {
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
  var c = xh();
  wt("pointerdown", Jt, (d) => e(s) && !e(s).contains(d.target) && r()()), wt("scroll", Jt, () => r()()), wt("blur", Jt, () => r()()), wt("keydown", Jt, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  gt(c, 21, a, (d) => d.label, (d, p) => {
    var v = yh(), g = h(v), k = h(g);
    q(() => H(k, e(p).label)), J("click", v, () => i(e(p))), x(d, v);
  }), mn(c, (d) => y(s, d), () => e(s)), nn(c, (d) => an?.(d)), q(() => u = Ct(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    jl?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), ta(1, c, () => ho, () => ({ duration: 140 })), ta(2, c, () => ho, () => ({ duration: 90 })), x(t, c), xt();
}
At(["keydown", "contextmenu", "click"]);
var kh = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), Sh = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Yo(t, n) {
  yt(n, !0);
  let a = oe(n, "no", 3, "Keep reviewing"), r = oe(n, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Tt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Sh(), l = h(o), i = h(l), c = h(i), u = m(i, 2);
  Ts(u, () => n.children);
  var d = m(u, 2), p = h(d);
  {
    var v = (w) => {
      var S = kh(), T = h(S);
      q(() => H(T, a())), J("click", S, function(...C) {
        n.onno?.apply(this, C);
      }), x(w, S);
    };
    Q(p, (w) => {
      a() && w(v);
    });
  }
  var g = m(p, 2);
  let k;
  var b = h(g);
  nn(o, (w) => an?.(w)), mn(o, (w) => y(s, w), () => e(s)), q(() => {
    he(o, "aria-label", n.title), H(c, n.title), k = He(g, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), H(b, n.yes);
  }), wt("cancel", o, (w) => {
    w.preventDefault(), n.onno();
  }), J("click", o, (w) => w.target === e(s) && n.onno()), J("keydown", o, (w) => w.stopPropagation()), J("click", g, function(...w) {
    n.onyes?.apply(this, w);
  }), x(t, o), xt();
}
At(["click", "keydown"]);
const Va = 236, Mh = 300, Mr = 6, $s = 8, ml = 12, Eh = 42, mi = 58, iu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function cu(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: ou(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Th(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = bi(a, s, r, n)), s = [];
  }, l = cu(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: mi, indices: u }), r += mi;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xa([p], n) < Va * 0.8) {
        o();
        const k = [[]];
        for (const w of d.items)
          Xa([{ unit: d, items: k.at(-1) }], n) <= Va && k.push([]), k.at(-1).push(w);
        const b = Xa([{ unit: d, items: k[0] }], n);
        k.forEach((w, S) => {
          const T = S === k.length - 1;
          r = bi(a, [{ unit: d, items: w, first: !S, last: T }], r, n, b);
        });
        continue;
      }
      const v = Xa(s, n), g = Xa([...s, p], n);
      s.length && g < Va && Va / g > v / Va && o(), s.push(p), Xa(s, n) <= Va && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ar = (t) => t.unit.items.length > 1;
function uu(t, n) {
  return Ar(t) || Ar(n) ? ml : Mr;
}
function Xa(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= Mr * (s.items.length - 1) + (Ar(s) ? $s * 2 : 0), o && (a -= uu(t[o - 1], s));
    for (const l of s.items) r += iu(l);
  }), r ? a / r : 1 / 0;
}
function bi(t, n, a, r, s = 0) {
  const o = Xa(n, r), l = s ? Math.min(o, s) : o <= Mh ? o : Va, i = Math.round(l), c = n.some(Ar), { first: u, last: d } = n[0], p = c && u ? Eh : 0, v = d ? $s : Mr;
  c && t.at(-1)?.panels?.length === 0 && (a += ml - Mr);
  const g = [], k = [];
  let b = 0;
  n.forEach((S, T) => {
    T && (b += uu(n[T - 1], S));
    const C = Math.round(b);
    if (Ar(S) && (b += $s), S.items.forEach((L, I) => {
      I && (b += Mr);
      const P = Math.round(b);
      b += iu(L) * l, g.push({ index: L.index, twin: L.twin, x: P, y: p, w: Math.round(b) - P, h: i });
    }), Ar(S)) {
      b += $s;
      const { g: L, size: I } = S.unit, P = s ? r : Math.round(b) - C;
      k.push({ g: L, size: I, x: C, w: P, h: p + i + v, label: u, last: d });
    }
  });
  const w = p + i + (c ? v : 0);
  return t.push({ top: a, height: w, tiles: g, panels: k }), a + w + (c ? d ? ml : 0 : Mr);
}
function Ah(t, n, a) {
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
function Rh(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Uo(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const eo = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function du(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Ph = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function _i(t, n, a, r = du(n)) {
  const s = n.filter((l) => eo[t].has(l, r, a)), o = cu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function zh(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Bl(t) {
  try {
    const n = Uint8Array.from(atob(t), (B) => B.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, v = Math.max(3, p ? c ? 5 : 7 : r & 7), g = Math.max(3, p ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const w = (B, G, U) => {
      const de = [];
      for (let ce = 0; ce < G; ce++)
        for (let ae = ce ? 0 : 1; ae * G < B * (G - ce); ae++) {
          const Z = n[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          de.push((Z / 7.5 - 1) * U);
        }
      return de;
    }, S = w(v, g, i), T = w(3, 3, u * 1.25), C = w(3, 3, d * 1.25), L = v / g, I = Math.max(1, Math.round(L > 1 ? 32 : 32 * L)), P = Math.max(1, Math.round(L > 1 ? 32 / L : 32)), z = document.createElement("canvas");
    z.width = I, z.height = P;
    const F = z.getContext("2d", { willReadFrequently: !0 }), N = F.createImageData(I, P), E = [], D = [];
    for (let B = 0, G = 0; B < P; B++)
      for (let U = 0; U < I; U++, G += 4) {
        let de = s, ce = o, ae = l;
        for (let ue = 0; ue < v; ue++) E[ue] = Math.cos(Math.PI / I * (U + 0.5) * ue);
        for (let ue = 0; ue < g; ue++) D[ue] = Math.cos(Math.PI / P * (B + 0.5) * ue);
        for (let ue = 0, ne = 0; ue < g; ue++)
          for (let Y = ue ? 0 : 1; Y * g < v * (g - ue); Y++, ne++)
            de += S[ne] * E[Y] * D[ue] * 2;
        for (let ue = 0, ne = 0; ue < 3; ue++)
          for (let Y = ue ? 0 : 1; Y < 3 - ue; Y++, ne++) {
            const re = E[Y] * D[ue] * 2;
            ce += T[ne] * re, ae += C[ne] * re;
          }
        const Z = de - 2 / 3 * ce, Se = (3 * de - Z + ae) / 2, se = Se - ae;
        N.data[G] = Math.max(0, Math.min(255, Math.round(255 * Se))), N.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * se))), N.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * Z))), N.data[G + 3] = 255;
      }
    return F.putImageData(N, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Ch = /* @__PURE__ */ R("<span> </span>"), Oh = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Lh = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Nh(t, n) {
  yt(n, !0);
  const a = /* @__PURE__ */ W(() => [
    n.best && "Best",
    fo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Lh();
  let s, o;
  var l = h(r), i = h(l), c = m(l, 2);
  gt(c, 20, () => e(a), (g) => g, (g, k) => {
    var b = Ch();
    let w;
    var S = h(b);
    q(
      (T) => {
        w = He(b, 1, "svelte-1q5l86f", null, w, T), H(S, k);
      },
      [
        () => ({ best: k === "Best", hint: k === fo(n.shot) })
      ]
    ), x(g, b);
  });
  var u = m(c, 2), d = h(u);
  {
    var p = (g) => {
      var k = Kt("Discard");
      x(g, k);
    }, v = (g) => {
      var k = Oh(), b = Je(k), w = h(b);
      q(() => H(w, n.shot.old ? "Turned down before" : "Discarded")), x(g, k);
    };
    Q(d, (g) => {
      n.kept ? g(p) : g(v, -1);
    });
  }
  q(
    (g, k) => {
      s = He(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), he(r, "data-shot", n.shot.s), he(r, "data-at", n.box.index), o = Ct(r, "", o, g), he(l, "aria-label", n.shot.files[0]), he(i, "src", k), he(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${Bl(n.shot.th)})` : null
      }),
      () => dl(n.shot)
    ]
  ), J("contextmenu", r, function(...g) {
    n.onmenu?.apply(this, g);
  }), J("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), J("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), x(t, r), xt();
}
At(["contextmenu", "click"]);
const fu = "photos.theme", hu = "dark";
function ql() {
  return document.documentElement.dataset.theme === "light" ? "light" : hu;
}
function Ih() {
  const t = localStorage.getItem(fu), n = t === "dark" || t === "light" ? t : hu;
  return document.documentElement.dataset.theme = n, n;
}
function Hl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(fu, t), t;
}
var Dh = /* @__PURE__ */ An('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Fh = /* @__PURE__ */ An('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), jh = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function bl(t, n) {
  yt(n, !0);
  let a = /* @__PURE__ */ te(Et(ql()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = jh(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = Dh();
      x(u, d);
    }, c = (u) => {
      var d = Fh();
      x(u, d);
    };
    Q(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  q(() => {
    he(s, "title", e(r)), he(s, "aria-label", e(r));
  }), J("click", s, () => y(a, Hl(e(a) === "dark" ? "light" : "dark"), !0)), x(t, s), xt();
}
At(["click"]);
var Bh = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67"> </h1>'), qh = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ro(t, n) {
  yt(n, !0);
  let a = oe(n, "title", 3, "Add photos"), r = oe(n, "children", 3, void 0), s = oe(n, "wide", 3, !1), o = oe(n, "height", 15, 0);
  var l = qh();
  let i;
  var c = h(l), u = h(c), d = h(u), p = m(u, 2), v = h(p);
  {
    var g = (S) => {
      var T = Ln(), C = Je(T);
      Ts(C, r), x(S, T);
    }, k = (S) => {
      var T = Bh(), C = h(T);
      q(() => H(C, a())), x(S, T);
    };
    Q(v, (S) => {
      r() ? S(g) : S(k, -1);
    });
  }
  var b = m(p, 2), w = h(b);
  bl(w, {}), nn(c, (S) => an?.(S)), jr(() => Ya(c, "clientHeight", o)), q(() => i = He(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), x(t, l), xt();
}
At(["click"]);
var Hh = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), Yh = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Uh = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Wh = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Kh = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Gh = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), Vh = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Xh = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Zh = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Jh(t, n) {
  yt(n, !0);
  const a = 15, r = /* @__PURE__ */ W(() => n.members[n.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? n.group.find((V) => V.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const V = n.members.findIndex((Re) => Re.g === e(r).g), fe = n.members.filter((Re) => Re.g === e(r).g).length, je = fe > a ? n.index : V + Math.floor((fe - 1) / 2), Ue = Math.max(0, Math.min(je - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(Ue, Ue + a).map((Re, Te) => ({ item: Re, at: Ue + Te }));
  }), l = /* @__PURE__ */ W(() => n.members.map((V, fe) => ({ item: V, at: fe })).filter(({ item: V, at: fe }) => Math.abs(fe - n.index) < 2 || V.g === e(r).g && Math.abs(fe - n.index) < 12));
  let i = /* @__PURE__ */ te(0), c = /* @__PURE__ */ te(0);
  function u(V) {
    if (!V.w || !V.h) return { w: e(i), h: e(c) };
    const fe = Math.min(e(i) / V.w, e(c) / V.h);
    return { w: Math.round(V.w * fe), h: Math.round(V.h * fe) };
  }
  let d = /* @__PURE__ */ te(null);
  Tt(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ te(null);
  Tt(() => {
    n.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Zh(), g = h(v), k = h(g), b = h(k), w = m(k, 2), S = h(w), T = m(w, 2);
  {
    var C = (V) => {
      var fe = Hh(), je = h(fe);
      q((Ue) => H(je, Ue), [() => fo(e(r))]), x(V, fe);
    }, L = /* @__PURE__ */ W(() => fo(e(r)));
    Q(T, (V) => {
      e(L) && V(C);
    });
  }
  var I = m(T, 4), P = h(I), z = m(I, 2);
  nn(z, (V) => an?.(V));
  var F = m(g, 2), N = h(F);
  nn(N, (V) => an?.(V));
  var E = m(N, 2);
  let D;
  var B = h(E);
  gt(B, 21, () => e(l), ({ item: V, at: fe }) => V.s, (V, fe) => {
    let je = () => e(fe).item, Ue = () => e(fe).at;
    const Re = /* @__PURE__ */ W(() => u(je()));
    var Te = Yh();
    let Ge, Qe;
    q(
      (et, it) => {
        he(Te, "src", et), Ge = He(Te, 1, "svelte-nogjv9", null, Ge, { now: Ue() === n.index }), Qe = Ct(Te, "", Qe, it);
      },
      [
        () => Uf(je()),
        () => ({
          width: `${e(Re).w ?? ""}px`,
          height: `${e(Re).h ?? ""}px`,
          "background-image": `url(${dl(je()) ?? ""})`
        })
      ]
    ), x(V, Te);
  });
  var G = m(B, 2);
  {
    var U = (V) => {
      var fe = Uh();
      x(V, fe);
    };
    Q(G, (V) => {
      e(s) && V(U);
    });
  }
  var de = m(E, 2);
  {
    var ce = (V) => {
      const fe = /* @__PURE__ */ W(() => u(e(s)));
      var je = Wh(), Ue = h(je), Re = h(Ue);
      let Te;
      var Ge = m(Ue, 2), Qe = h(Ge);
      q(
        (et) => {
          he(Re, "src", `/d/${e(s).s ?? ""}.webp?now`), Te = Ct(Re, "", Te, {
            width: `${e(fe).w ?? ""}px`,
            height: `${e(fe).h ?? ""}px`
          }), H(Qe, `Already in your library${et ?? ""}`);
        },
        [
          () => e(s).t ? `, ${fl(e(s).t.slice(0, 10))}` : ""
        ]
      ), x(V, je);
    };
    Q(de, (V) => {
      e(s) && V(ce);
    });
  }
  var ae = m(de, 2);
  nn(ae, (V) => an?.(V));
  var Z = m(F, 2), Se = h(Z);
  gt(Se, 21, () => e(o), ({ item: V, at: fe }) => V.s, (V, fe) => {
    let je = () => e(fe).item, Ue = () => e(fe).at;
    var Re = Kh();
    let Te;
    var Ge = h(Re);
    q(
      (Qe) => {
        Te = He(Re, 1, "small svelte-nogjv9", null, Te, {
          now: Ue() === n.index,
          out: !n.kept[je().s],
          linked: Ue() > 0 && n.members[Ue() - 1].g === je().g
        }), he(Re, "aria-label", je().files[0]), he(Ge, "src", Qe);
      },
      [() => dl(je())]
    ), J("click", Re, () => n.ongo(Ue() - n.index)), x(V, Re);
  }), mn(Se, (V) => y(p, V), () => e(p));
  var se = m(Se, 2), ue = h(se);
  {
    var ne = (V) => {
      var fe = Vh(), je = h(fe);
      {
        var Ue = (Te) => {
          var Ge = Gh(), Qe = m(Je(Ge));
          q(() => H(Qe, ` of ${n.group.length ?? ""}`)), x(Te, Ge);
        }, Re = (Te) => {
          var Ge = Kt();
          q((Qe) => H(Ge, `${Qe ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), x(Te, Ge);
        };
        Q(je, (Te) => {
          n.best ? Te(Ue) : Te(Re, -1);
        });
      }
      x(V, fe);
    };
    Q(ue, (V) => {
      n.group.length > 1 && V(ne);
    });
  }
  var Y = m(ue, 2);
  let re;
  var ge = h(Y), pe = m(Y, 2), ke = h(pe), Me = m(ke), Fe = h(Me), ve = m(pe, 2);
  {
    var Ee = (V) => {
      var fe = Xh();
      J("click", fe, function(...je) {
        n.onbest?.apply(this, je);
      }), x(V, fe);
    };
    Q(ve, (V) => {
      n.group.length > 1 && V(Ee);
    });
  }
  nn(se, (V) => an?.(V)), mn(v, (V) => y(d, V), () => e(d)), q(
    (V, fe, je, Ue) => {
      he(v, "aria-label", e(r).files[0]), H(b, V), H(S, `${fe ?? ""}${je ?? ""} · ${Ue ?? ""}`), H(P, `${n.index + 1} of ${n.members.length ?? ""}`), N.disabled = n.index === 0, D = He(E, 1, "svelte-nogjv9", null, D, { out: !n.kept[e(r).s] }), ae.disabled = n.index === n.members.length - 1, re = He(Y, 1, "state svelte-nogjv9", null, re, { gone: !n.kept[e(r).s] }), H(ge, n.kept[e(r).s] ? "Keeping" : "Discarded"), H(ke, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), H(Fe, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => fl(ou(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), wt("cancel", v, (V) => {
    V.preventDefault(), n.onclose();
  }), wt("wheel", v, (V) => V.preventDefault()), J("click", z, function(...V) {
    n.onclose?.apply(this, V);
  }), J("click", N, () => n.ongo(-1)), Ya(B, "clientWidth", (V) => y(i, V)), Ya(B, "clientHeight", (V) => y(c, V)), J("click", ae, () => n.ongo(1)), J("click", pe, function(...V) {
    n.onflip?.apply(this, V);
  }), x(t, v), xt();
}
At(["click"]);
var Qh = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), $h = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), ev = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), tv = /* @__PURE__ */ R("<div><!></div>"), nv = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), av = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), rv = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), sv = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), ov = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), lv = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), wi = /* @__PURE__ */ R("<li> </li>"), iv = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), cv = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), uv = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), dv = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), fv = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), hv = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function vv(t, n) {
  yt(n, !0);
  let a = oe(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ te([]), o = /* @__PURE__ */ te(Et({})), l = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te("all"), u = /* @__PURE__ */ te([]), d = /* @__PURE__ */ te(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ te(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ te(!1), k = /* @__PURE__ */ te(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ te([]), w = /* @__PURE__ */ te(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ te(0), T = /* @__PURE__ */ te(0), C = /* @__PURE__ */ te(800), L = /* @__PURE__ */ te(56);
  const I = /* @__PURE__ */ W(() => du(e(s))), P = /* @__PURE__ */ W(() => new Set([...e(I).values()].filter(($) => $.length > 1).map(($) => Uo($).s))), z = /* @__PURE__ */ W(() => Th(e(u), e(S))), F = /* @__PURE__ */ W(() => e(z).rows.filter(($) => $.top + $.height > e(T) - r && $.top < e(T) + e(C) + r)), N = /* @__PURE__ */ W(() => {
    const $ = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ie of e(s))
      e(o)[ie.s] ? ($.keeping += 1, $.bytes += ie.bytes, ie.k === "video" && ($.videos += 1)) : ie.old || ($.discarding += 1);
    return $;
  }), E = /* @__PURE__ */ W(() => vl(e(N).keeping - e(N).videos, e(N).videos)), D = /* @__PURE__ */ W(() => Object.keys(eo).map(($) => [
    $,
    e(s).reduce((ie, Oe) => ie + (eo[$].has(Oe, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function B() {
    try {
      y(s, Ph((await jn.shots()).shots)), y(o, Object.fromEntries(e(s).map(($) => [$.s, $.keep])), !0), e(l) ? y(u, _i(e(c), e(s), e(o))) : await ce(U.view ?? e(c)), y(l, !0);
    } catch ($) {
      y(i, $.message, !0);
    }
  }
  const G = "photos.import.places";
  let U = {};
  const de = () => {
    e(l) && (U = {
      ...U,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(U)));
  };
  cn(() => {
    const $ = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    $.of === n.batch.created_at && (U = $), B();
  });
  async function ce($) {
    de();
    const ie = $ === e(c) && e(l) ? 0 : U[$] ?? 0;
    y(c, $, !0), y(u, _i($, e(s), e(o), e(I))), y(d, 0), y(p, v = !1, !0), await Ha(), scrollTo(0, ie);
  }
  let ae = Promise.resolve();
  function Z($) {
    for (const [ie, Oe] of $) e(o)[ie] = Oe;
    ae = ae.then(async () => {
      try {
        for (const ie of [!0, !1]) {
          const Oe = $.filter((Pe) => Pe[1] === ie).map((Pe) => Pe[0]);
          Oe.length && await jn.choose(ie ? "keep" : "discard", Oe);
        }
        y(i, "");
      } catch (ie) {
        await B(), y(i, `That was not saved. ${ie.message}`);
      }
    });
  }
  function Se($) {
    const ie = $.filter(([Oe, Pe]) => e(o)[Oe.s] !== Pe).map(([Oe, Pe]) => [Oe.s, Pe]);
    return ie.length ? (y(b, [
      ...e(b),
      ie.map(([Oe, Pe]) => [Oe, !Pe])
    ]), Z(ie), !0) : !1;
  }
  function se() {
    const $ = e(b).at(-1);
    if (!$) return;
    y(b, e(b).slice(0, -1)), Z($);
    const ie = e(u).findIndex((Oe) => Oe.s === $[0][0]);
    ie >= 0 && ge(ie);
  }
  const ue = ($, ie) => Se(e(I).get($).map((Oe) => [Oe, ie]));
  function ne($) {
    const ie = Uo(e(I).get($));
    Se(e(I).get($).map((Oe) => [Oe, Oe === ie])), e(g) && e(u).includes(ie) && ge(e(u).indexOf(ie));
  }
  function Y($) {
    y(d, $, !0), v = y(g, !0);
  }
  function re($) {
    const ie = [
      { label: "Open", run: () => Y(e(u).indexOf($)) },
      {
        label: e(o)[$.s] ? "Discard" : "Keep",
        run: () => Se([[$, !e(o)[$.s]]])
      }
    ];
    return e(I).get($.g).length < 2 ? ie : [
      ...ie,
      {
        label: "Keep only the best alike",
        run: () => ne($.g)
      },
      { label: "Keep all alike", run: () => ue($.g, !0) },
      { label: "Discard all alike", run: () => ue($.g, !1) }
    ];
  }
  async function ge($) {
    y(d, Math.min(Math.max($, 0), e(u).length - 1), !0), y(p, v = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ha();
    const ie = pe(e(d));
    if (!ie) return;
    const Oe = e(L) + 30;
    ie.top < scrollY ? scrollTo({ top: ie.top - 12 }) : ie.top + ie.height + Oe > scrollY + innerHeight - 90 && scrollTo({ top: ie.top + ie.height + Oe - innerHeight + 90 });
  }
  const pe = ($) => e(z).rows.find((ie) => ie.tiles?.some((Oe) => Oe.index === $));
  function ke() {
    const $ = pe(e(d)), ie = $ && $.top + e(L) + 30 - scrollY;
    return v && $ && ie + $.height > e(L) && ie < innerHeight;
  }
  function Me($) {
    if (!$.movementX && !$.movementY) return;
    const ie = $.target.closest("[data-shot]");
    ie && (y(d, Number(ie.dataset.at), !0), v = !0, y(p, !1));
  }
  function Fe($) {
    if (e(k) || e(w) || !e(u).length || $.altKey || $.metaKey) return;
    const ie = $.key.length === 1 ? $.key.toLowerCase() : $.key, Oe = e(u)[e(d)];
    if ($.ctrlKey) {
      if (ie !== "z") return;
      se();
    } else if (ie === "Escape") y(g, !1);
    else if (ie === "?") y(k, "keys");
    else if (ie === "u") se();
    else {
      if ((ie === "Enter" || ie === " ") && $.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ve.has(ie)) {
        if (!e(g) && !ke()) ge(V());
        else if (e(g) && (ie === "ArrowUp" || ie === "ArrowDown"))
          ge(Rh(e(u), e(d), ie === "ArrowDown" ? 1 : -1));
        else if (ie.startsWith("Arrow")) ge(Ah(e(z).rows, e(d), ie));
        else if (ie === "Enter" || ie === " ")
          y(g, !e(g)), y(p, !0);
        else if (ie === "a") ue(Oe.g, !0);
        else if (ie === "b") ne(Oe.g);
        else if (ie === "k") Se([[Oe, !0]]);
        else if ((ie === "x" || ie === "Delete") && $.shiftKey) ue(Oe.g, !1);
        else if (ie === "x" || ie === "Delete") {
          const Pe = e(o)[Oe.s];
          Se([[Oe, !Pe]]), Pe && e(g) && ge(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !$.ctrlKey && ie.length === 1 && y(p, v, !0), $.preventDefault();
  }
  const ve = /* @__PURE__ */ new Set([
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
  function Ee($) {
    const ie = $.filter((Oe) => e(u)[Oe].k === "video").length;
    return vl($.length - ie, ie);
  }
  function V() {
    return e(z).rows.find((ie) => ie.tiles?.some((Oe) => Oe.index !== void 0) && ie.top >= scrollY)?.tiles.find((ie) => ie.index !== void 0).index ?? 0;
  }
  function fe($) {
    const ie = e(I).get($.g), Oe = ie.filter((lt) => e(o)[lt.s]), Pe = $.size < ie.length ? `${$.size} of ${ie.length} alike` : `${ie.length} alike`;
    return {
      several: ie.length > 1,
      says: ie.length > 1 ? Pe : "Like one you have",
      twin: ie.length > 1 && ie.some((lt) => lt.twin) ? "and like one you have" : "",
      keeping: Oe.length < ie.length ? `keeping ${Oe.length ? vt(Oe.length) : "none"}` : "",
      best: Oe.length === 1 && Oe[0] === Uo(ie),
      all: Oe.length === ie.length,
      none: !Oe.length
    };
  }
  var je = hv();
  wt("keydown", Jt, Fe), wt("pagehide", Jt, de);
  var Ue = Je(je);
  Ro(Ue, {
    wide: !0,
    get height() {
      return e(L);
    },
    set height($) {
      y(L, $, !0);
    },
    children: ($, ie) => {
      var Oe = Ln(), Pe = Je(Oe);
      gt(Pe, 17, () => e(D), ([lt, ct]) => lt, (lt, ct) => {
        var at = /* @__PURE__ */ W(() => nr(e(ct), 2));
        let K = () => e(at)[0], ye = () => e(at)[1];
        var Le = Ln(), le = Je(Le);
        {
          var we = (xe) => {
            var X = Qh();
            let _e;
            var Ve = h(X), nt = m(Ve), ot = h(nt);
            q(
              (Ie) => {
                _e = He(X, 1, "menu", null, _e, { on: e(c) === K() }), he(X, "aria-pressed", e(c) === K()), H(Ve, `${eo[K()].label ?? ""} `), H(ot, Ie);
              },
              [() => vt(ye())]
            ), J("click", X, () => ce(K())), x(xe, X);
          };
          Q(le, (xe) => {
            (ye() || K() === "all" || K() === e(c)) && xe(we);
          });
        }
        x(lt, Le);
      }), x($, Oe);
    },
    $$slots: { default: !0 }
  });
  var Re = m(Ue, 2);
  let Te;
  var Ge = h(Re);
  let Qe;
  gt(Ge, 21, () => e(F), ($) => $.top, ($, ie) => {
    var Oe = Ln(), Pe = Je(Oe);
    {
      var lt = (at) => {
        var K = av();
        let ye;
        var Le = h(K);
        gt(Le, 17, () => e(ie).panels, (we) => we.x, (we, xe) => {
          var X = tv();
          let _e, Ve;
          var nt = h(X);
          {
            var ot = (Ie) => {
              const qe = /* @__PURE__ */ W(() => fe(e(xe)));
              var Xe = ev(), Ye = Je(Xe), ut = h(Ye), mt = h(ut), dt = m(ut, 2);
              {
                var ft = (Lt) => {
                  var Ft = Kt();
                  q((me) => H(Ft, me), [
                    () => [e(qe).twin, e(qe).keeping].filter(Boolean).join(", ")
                  ]), x(Lt, Ft);
                };
                Q(dt, (Lt) => {
                  e(xe).w > 480 && Lt(ft);
                });
              }
              var Nt = m(Ye, 2);
              {
                var It = (Lt) => {
                  var Ft = $h(), me = Je(Ft), Be = m(me, 2), $e = m(Be, 2);
                  q(() => {
                    me.disabled = e(qe).best, Be.disabled = e(qe).all, $e.disabled = e(qe).none;
                  }), J("click", me, () => ne(e(xe).g)), J("click", Be, () => ue(e(xe).g, !0)), J("click", $e, () => ue(e(xe).g, !1)), x(Lt, Ft);
                };
                Q(Nt, (Lt) => {
                  e(qe).several && Lt(It);
                });
              }
              q(() => H(mt, e(qe).says)), x(Ie, Xe);
            };
            Q(nt, (Ie) => {
              e(xe).label && Ie(ot);
            });
          }
          q(() => {
            _e = He(X, 1, "panel svelte-1bn1j5r", null, _e, { first: e(xe).label, last: e(xe).last }), Ve = Ct(X, "", Ve, {
              left: `${e(xe).x ?? ""}px`,
              width: `${e(xe).w ?? ""}px`,
              height: `${e(xe).h ?? ""}px`
            });
          }), x(we, X);
        });
        var le = m(Le, 2);
        gt(le, 17, () => e(ie).tiles, (we) => we.twin ? `twin ${we.x}` : e(u)[we.index].s, (we, xe) => {
          var X = Ln(), _e = Je(X);
          {
            var Ve = (ot) => {
              var Ie = nv();
              let qe;
              var Xe = h(Ie);
              q(() => {
                qe = Ct(Ie, "", qe, {
                  left: `${e(xe).x ?? ""}px`,
                  top: `${e(xe).y ?? ""}px`,
                  width: `${e(xe).w ?? ""}px`,
                  height: `${e(xe).h ?? ""}px`
                }), he(Xe, "src", `/t/${e(xe).twin.s ?? ""}.webp?now`);
              }), x(ot, Ie);
            }, nt = (ot) => {
              const Ie = /* @__PURE__ */ W(() => e(u)[e(xe).index]);
              {
                let qe = /* @__PURE__ */ W(() => e(P).has(e(Ie).s)), Xe = /* @__PURE__ */ W(() => e(p) && e(d) === e(xe).index);
                Nh(ot, {
                  get shot() {
                    return e(Ie);
                  },
                  get box() {
                    return e(xe);
                  },
                  get kept() {
                    return e(o)[e(Ie).s];
                  },
                  get best() {
                    return e(qe);
                  },
                  get focused() {
                    return e(Xe);
                  },
                  onopen: () => Y(e(xe).index),
                  onflip: () => Se([[e(Ie), !e(o)[e(Ie).s]]]),
                  onmenu: (Ye) => {
                    Ye.preventDefault(), y(d, e(xe).index, !0), y(w, { x: Ye.clientX, y: Ye.clientY, shot: e(Ie) });
                  }
                });
              }
            };
            Q(_e, (ot) => {
              e(xe).twin ? ot(Ve) : ot(nt, -1);
            });
          }
          x(we, X);
        }), q(() => ye = Ct(K, "", ye, {
          top: `${e(ie).top ?? ""}px`,
          height: `${e(ie).height ?? ""}px`
        })), x(at, K);
      }, ct = (at) => {
        var K = rv();
        let ye;
        var Le = h(K), le = m(Le), we = h(le);
        q(
          (xe, X) => {
            ye = Ct(K, "", ye, { top: `${e(ie).top ?? ""}px` }), H(Le, `${xe ?? ""} `), H(we, X);
          },
          [
            () => fl(e(ie).day),
            () => Ee(e(ie).indices)
          ]
        ), x(at, K);
      };
      Q(Pe, (at) => {
        e(ie).tiles ? at(lt) : at(ct, -1);
      });
    }
    x($, Oe);
  });
  var et = m(Ge, 2);
  {
    var it = ($) => {
      var ie = sv(), Oe = h(ie);
      q(() => H(Oe, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x($, ie);
    };
    Q(et, ($) => {
      e(l) && !e(u).length && $(it);
    });
  }
  var pt = m(Re, 2);
  {
    var Ne = ($) => {
      var ie = lv(), Oe = h(ie);
      {
        var Pe = (ot) => {
          var Ie = ov(), qe = h(Ie);
          q(() => H(qe, e(i) || a())), x(ot, Ie);
        };
        Q(Oe, (ot) => {
          (e(i) || a()) && ot(Pe);
        });
      }
      var lt = m(Oe, 2), ct = h(lt);
      let at;
      var K = m(h(ct)), ye = h(K), Le = m(K, 4);
      let le;
      var we = h(Le), xe = m(ct, 2), X = m(xe, 2), _e = m(X, 2), Ve = m(_e, 2), nt = h(Ve);
      nn(lt, (ot) => an?.(ot)), q(
        (ot, Ie, qe) => {
          at = Ct(ct, "", at, ot), H(ye, Ie), le = He(Le, 1, "svelte-1bn1j5r", null, le, { some: e(N).discarding }), H(we, qe), _e.disabled = !e(b).length, Ve.disabled = !e(l), H(nt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(e(s).length).length ?? ""}ch` }),
          () => vt(e(N).keeping),
          () => vt(e(N).discarding)
        ]
      ), J("click", xe, () => y(k, "cancel")), J("click", X, () => y(k, "keys")), J("click", _e, se), J("click", Ve, () => y(k, "add")), x($, ie);
    };
    Q(pt, ($) => {
      (e(l) || e(i)) && $(Ne);
    });
  }
  var We = m(pt, 2);
  {
    var rt = ($) => {
      {
        let ie = /* @__PURE__ */ W(() => re(e(w).shot));
        lu($, {
          get x() {
            return e(w).x;
          },
          get y() {
            return e(w).y;
          },
          get items() {
            return e(ie);
          },
          onclose: () => y(w, null)
        });
      }
    };
    Q(We, ($) => {
      e(w) && $(rt);
    });
  }
  var st = m(We, 2);
  {
    var tt = ($) => {
      const ie = /* @__PURE__ */ W(() => e(I).get(e(u)[e(d)].g));
      {
        let Oe = /* @__PURE__ */ W(() => e(P).has(e(u)[e(d)].s));
        Jh($, {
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
            return e(ie);
          },
          ongo: (Pe) => ge(e(d) + Pe),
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
    Q(st, ($) => {
      e(g) && e(u)[e(d)] && $(tt);
    });
  }
  var De = m(st, 2);
  {
    var ht = ($) => {
      {
        let ie = /* @__PURE__ */ W(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Oe = /* @__PURE__ */ W(() => e(E) ? `Add ${e(E)}` : "Finish");
        Yo($, {
          get title() {
            return e(ie);
          },
          get yes() {
            return e(Oe);
          },
          onno: () => y(k, ""),
          onyes: async () => {
            y(k, ""), await ae, n.onadd();
          },
          children: (Pe, lt) => {
            var ct = iv(), at = h(ct);
            {
              var K = (X) => {
                var _e = wi(), Ve = h(_e);
                q((nt) => H(Ve, `${nt ?? ""} will be copied into the library.`), [() => In(e(N).bytes)]), x(X, _e);
              };
              Q(at, (X) => {
                e(E) && X(K);
              });
            }
            var ye = m(at, 2);
            {
              var Le = (X) => {
                var _e = wi(), Ve = h(_e);
                q((nt) => H(Ve, `The ${nt ?? ""} discarded will be remembered as turned down.`), [() => vt(e(N).discarding)]), x(X, _e);
              };
              Q(ye, (X) => {
                e(N).discarding && X(Le);
              });
            }
            var le = m(ye, 2), we = m(h(le)), xe = h(we);
            q(
              (X) => {
                he(we, "title", n.batch.source), H(xe, X);
              },
              [() => Ao(n.batch.source)]
            ), x(Pe, ct);
          },
          $$slots: { default: !0 }
        });
      }
    }, zt = ($) => {
      Yo($, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(k, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (ie, Oe) => {
          var Pe = cv();
          x(ie, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Bt = ($) => {
      Yo($, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(k, ""),
        onyes: () => y(k, ""),
        children: (ie, Oe) => {
          var Pe = fv(), lt = Je(Pe);
          gt(
            lt,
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
            ([ct, at]) => ct,
            (ct, at) => {
              var K = /* @__PURE__ */ W(() => nr(at, 2));
              let ye = () => e(K)[0], Le = () => e(K)[1];
              var le = dv(), we = Je(le);
              gt(we, 20, () => ye().split(" "), (_e) => _e, (_e, Ve) => {
                var nt = uv(), ot = h(nt);
                q(() => H(ot, Ve)), x(_e, nt);
              });
              var xe = m(we, 2), X = h(xe);
              q(() => H(X, Le())), x(ct, le);
            }
          ), x(ie, Pe);
        },
        $$slots: { default: !0 }
      });
    };
    Q(De, ($) => {
      e(k) === "add" ? $(ht) : e(k) === "cancel" ? $(zt, 1) : e(k) === "keys" && $(Bt, 2);
    });
  }
  q(() => {
    Te = Ct(Re, "", Te, { "padding-top": `${e(L) + 30}px` }), Qe = Ct(Ge, "", Qe, { height: `${e(z).height ?? ""}px` });
  }), Af("y", () => e(T), ($) => y(T, $, !0)), tu("innerHeight", ($) => y(C, $, !0)), J("pointermove", Ge, Me), Ya(Ge, "clientWidth", ($) => y(S, $)), x(t, je), xt();
}
At(["click", "pointermove"]);
var gv = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), pv = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), mv = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), bv = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function _v(t, n) {
  yt(n, !0);
  let a = oe(n, "error", 3, ""), r = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // until the first answer
  ), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te(void 0);
  async function u() {
    y(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  cn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    y(o, !0), y(i, "");
    try {
      const v = (await jn.pick()).path;
      v && (y(r, v, !0), await Ha(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      y(i, v.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function p(v) {
    y(l, v, !0), y(i, ""), await n.onscan(v), y(l, "");
  }
  Fl(t, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var k = bv(), b = m(Je(k), 2);
      gt(
        b,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, D) => {
          var B = gv(), G = m(h(B), 2), U = h(G), de = h(U), ce = m(U, 2), ae = h(ce), Z = m(G, 2), Se = h(Z);
          q(
            (se, ue) => {
              B.disabled = !!e(l), he(B, "title", e(D).path), H(de, e(D).label || "Card"), H(ae, `${se ?? ""} · ${ue ?? ""} on it`), H(Se, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ao(e(D).path, 40),
              () => In(e(D).used)
            ]
          ), J("click", B, () => p(e(D).path)), x(E, B);
        },
        (E) => {
          var D = pv(), B = h(D);
          q(() => H(B, e(s) ? "Put a card in and it will show up here." : "")), x(E, D);
        }
      );
      var w = m(b, 2), S = m(h(w), 2), T = h(S);
      Ml(T);
      var C = m(T, 2), L = h(C), I = m(C, 2);
      let P;
      var z = h(I);
      mn(I, (E) => y(c, E), () => e(c));
      var F = m(w, 2);
      {
        var N = (E) => {
          var D = mv(), B = h(D);
          q(() => H(B, e(i) || a())), x(E, D);
        };
        Q(F, (E) => {
          (e(i) || a()) && E(N);
        });
      }
      q(
        (E, D) => {
          he(T, "title", e(r)), C.disabled = e(o), H(L, e(o) ? "Choosing…" : "Choose…"), P = He(I, 1, "menu", null, P, E), I.disabled = D, H(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), wt("submit", w, (E) => {
        E.preventDefault(), p(e(r));
      }), _s(T, () => e(r), (E) => y(r, E)), J("click", C, d), x(v, k);
    },
    $$slots: { default: !0 }
  }), xt();
}
At(["click"]);
var wv = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), yv = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), xv = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), kv = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Sv = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Mv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ev = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), Tv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Av = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Rv = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Pv(t, n) {
  yt(n, !0);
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
  ], s = /* @__PURE__ */ W(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? In(k) : vt(k), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ W(() => e(d) > 0.05 ? Kf(e(l).left) : ""), v = /* @__PURE__ */ W(() => r.filter(([k]) => k === "new" || n.batch?.counts[k])), g = /* @__PURE__ */ W(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ W(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Fl(t, {
      get title() {
        return e(k);
      },
      children: (b, w) => {
        var S = Rv(), T = Je(S), C = h(T), L = m(T, 2);
        {
          var I = (P) => {
            var z = Av(), F = Je(z);
            io(F, () => e(i), (se) => {
              var ue = wv();
              let ne;
              var Y = h(ue);
              let re;
              q(
                (ge) => {
                  ne = He(ue, 1, "track svelte-1p70u5a", null, ne, { unknown: n.running && !e(d) }), he(ue, "aria-label", a[e(o)[e(i)]]), he(ue, "aria-valuenow", ge), re = Ct(Y, "", re, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), x(se, ue);
            });
            var N = m(F, 2), E = h(N), D = h(E), B = m(E, 2), G = h(B), U = m(N, 2);
            gt(U, 22, () => e(o), (se) => se, (se, ue, ne) => {
              var Y = xv();
              let re;
              var ge = h(Y), pe = h(ge);
              {
                var ke = (Fe) => {
                  var ve = yv();
                  x(Fe, ve);
                };
                Q(pe, (Fe) => {
                  e(ne) < e(i) && Fe(ke);
                });
              }
              var Me = m(ge);
              q(() => {
                he(Y, "aria-current", e(ne) === e(i) ? "step" : void 0), re = He(Y, 1, "svelte-1p70u5a", null, re, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !n.running
                }), H(Me, ` ${a[ue] ?? ""}`);
              }), x(se, Y);
            });
            var de = m(U, 2);
            {
              var ce = (se) => {
                var ue = Sv(), ne = h(ue), Y = h(ne), re = h(Y), ge = m(Y), pe = h(ge), ke = m(ne, 2);
                gt(ke, 17, () => e(v), ([Me, Fe]) => Me, (Me, Fe) => {
                  var ve = /* @__PURE__ */ W(() => nr(e(Fe), 2));
                  let Ee = () => e(ve)[0], V = () => e(ve)[1];
                  var fe = kv(), je = h(fe), Ue = h(je), Re = m(je), Te = h(Re);
                  q(
                    (Ge) => {
                      He(fe, 1, Eo(Ee()), "svelte-1p70u5a"), H(Ue, Ge), H(Te, V());
                    },
                    [
                      () => n.batch?.files ? vt(n.batch.counts[Ee()] ?? 0) : "–"
                    ]
                  ), x(Me, fe);
                }), q(
                  (Me, Fe) => {
                    H(re, Me), H(pe, `found${Fe ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? vt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${In(n.batch.bytes)}` : ""
                  ]
                ), x(se, ue);
              };
              Q(de, (se) => {
                e(s) || se(ce);
              });
            }
            var ae = m(de, 2);
            {
              var Z = (se) => {
                var ue = Mv(), ne = m(h(ue), 2);
                J("click", ne, function(...Y) {
                  n.onstop?.apply(this, Y);
                }), x(se, ue);
              }, Se = (se) => {
                var ue = Tv(), ne = h(ue);
                let Y;
                var re = h(ne), ge = m(ne, 2);
                {
                  var pe = (Me) => {
                    var Fe = Ev();
                    J("click", Fe, function(...ve) {
                      n.oncancel?.apply(this, ve);
                    }), x(Me, Fe);
                  };
                  Q(ge, (Me) => {
                    e(s) || Me(pe);
                  });
                }
                var ke = m(ge, 2);
                q(
                  (Me) => {
                    Y = He(ne, 1, "svelte-1p70u5a", null, Y, Me), H(re, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), J("click", ke, function(...Me) {
                  n.oncontinue?.apply(this, Me);
                }), x(se, ue);
              };
              Q(ae, (se) => {
                n.running ? se(Z) : se(Se, -1);
              });
            }
            q(
              (se) => {
                H(D, `${se ?? ""} `), H(G, n.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), x(P, z);
          };
          Q(L, (P) => {
            n.running !== "drop" && P(I);
          });
        }
        q(
          (P) => {
            he(T, "title", n.batch?.source), H(C, `${P ?? ""} `);
          },
          [
            () => n.batch ? Ao(n.batch.source, 72) : ""
          ]
        ), x(b, S);
      },
      $$slots: { default: !0 }
    });
  }
  xt();
}
At(["click"]);
var zv = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Cv = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Ov = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Lv(t, n) {
  yt(n, !0);
  let a = /* @__PURE__ */ te(null), r = /* @__PURE__ */ te("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ te(Et(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      y(a, await jn.status(), !0), y(r, "");
    } catch (b) {
      y(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (w) {
      await c(), y(r, w.message, !0);
    }
  }
  Tt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], w = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : w ?? "Add photos";
  }), cn(() => {
    let b = 0;
    const w = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(w, e(a)?.running ? 600 : 5e3);
    };
    return w(), () => clearTimeout(b);
  });
  function d() {
    y(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = Ln(), v = Je(p);
  {
    var g = (b) => {
      {
        let w = /* @__PURE__ */ W(() => e(a).error || e(r));
        vv(b, {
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
    }, k = (b) => {
      var w = Ov(), S = Je(w);
      Ro(S, {});
      var T = m(S, 2), C = h(T);
      {
        var L = (N) => {
          var E = zv(), D = h(E);
          q(() => H(D, e(r) || "Loading…")), x(N, E);
        }, I = (N) => {
          var E = Cv();
          x(N, E);
        }, P = (N) => {
          {
            let E = /* @__PURE__ */ W(() => e(r) || e(a).error);
            _v(N, {
              onscan: (D) => u(() => jn.scan(D)),
              get error() {
                return e(E);
              }
            });
          }
        }, z = (N) => {
          _h(N, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (N) => {
          {
            let E = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Pv(N, {
              get batch() {
                return e(E);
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
        Q(C, (N) => {
          e(a) === null ? N(L) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? N(P, 2) : e(i) === "done" && !e(a).running ? N(z, 3) : N(F, -1) : N(I, 1);
        });
      }
      x(b, w);
    };
    Q(v, (b) => {
      e(i) === "review" && !e(a).running ? b(g) : b(k, -1);
    });
  }
  x(t, p), xt();
}
class Nv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = Sc(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Iv = /\(.+\)/, Dv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Fv extends Nv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Iv.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Dv.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => tf(s, "change", o)
    );
  }
}
const Ir = "G:\\photos", yi = [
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
function vu(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = Ir.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Yl(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function jv(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const xi = { width: "wide", height: "tall", long_edge: "on the long side" };
function go(t) {
  const { column: n, op: a, value: r } = t;
  if (n in xi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${xi[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Bv(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function gu(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && Bv(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const Us = (t, n = Pt, a = Pt, r = Pt, s = Pt) => {
  var o = qv(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), p = m(u, 2), v = h(p);
  q(
    (g, k) => {
      He(l, 1, Eo(n()), "svelte-1vgp6n7"), H(i, a()), H(d, g), H(v, k);
    },
    [
      () => r() === void 0 ? "…" : vt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), x(t, o);
};
var qv = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Hv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Yv(t, n) {
  yt(n, !0);
  let a = oe(n, "counts", 3, null), r = oe(n, "files", 3, null), s = oe(n, "filesAt", 3, null), o = oe(n, "stale", 3, !1), l = oe(n, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var c = Hv(), u = h(c);
  let d;
  var p = m(h(u), 2), v = h(p);
  Us(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = m(v, 2);
  Us(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = m(u, 2), b = m(h(k), 2), w = h(b);
  let S;
  var T = h(w);
  Us(T, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var C = m(T, 2);
  Us(C, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var L = m(w, 2), I = h(L), P = m(b, 2);
  let z;
  var F = h(P);
  {
    var N = (G) => {
      var U = Kt("This can take half a minute.");
      x(G, U);
    }, E = (G) => {
      var U = Kt("Rules changed since this count. Recounting can take half a minute.");
      x(G, U);
    }, D = (G) => {
      var U = Kt();
      q(() => H(U, `Saved rules only, counted at ${s() ?? ""}.`)), x(G, U);
    }, B = (G) => {
      var U = Kt("Not counted yet.");
      x(G, U);
    };
    Q(F, (G) => {
      e(i) ? G(N) : o() ? G(E, 1) : r() ? G(D, 2) : G(B, -1);
    });
  }
  q(() => {
    d = He(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = He(w, 1, "svelte-1vgp6n7", null, S, { outdated: o() || e(i) }), L.disabled = e(i), H(I, e(i) ? "Counting…" : "Recount"), z = He(P, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), J("click", L, function(...G) {
    n.onfiles?.apply(this, G);
  }), x(t, c), xt();
}
At(["click"]);
function pu(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Uv(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Wv(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function mu(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let ki = "";
var Kv = /* @__PURE__ */ R('<span class="badge"> </span>'), Gv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Vv = /* @__PURE__ */ R('<button class="link">Name people</button>'), Xv = /* @__PURE__ */ R('<button class="link">Clear</button>'), Zv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Jv = /* @__PURE__ */ R('<span class="n"> </span>'), Qv = /* @__PURE__ */ R('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), $v = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), eg = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), tg = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function bu(t, n) {
  yt(n, !0);
  let a = oe(n, "dimensions", 19, () => []), r = oe(n, "filters", 19, () => ({})), s = oe(n, "onfilter", 3, () => {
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
  let c = /* @__PURE__ */ te(Et(ki)), u = /* @__PURE__ */ te("");
  const d = (L) => r()[L] ?? [], p = /* @__PURE__ */ W(() => a().find((L) => L.name === e(c)) ?? a().find((L) => d(L.name).length > 0) ?? a().find(({ one: L, options: I }) => !L && I.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ W(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ W(() => (e(p)?.options ?? []).filter((L) => e(v).every((I) => L.label.toLowerCase().includes(I))));
  function k(L) {
    y(c, ki = L, !0), y(u, "");
  }
  function b(L) {
    L.key !== "Escape" || !e(u) || (L.preventDefault(), L.stopPropagation(), y(u, ""));
  }
  var w = tg(), S = h(w);
  gt(S, 23, a, (L) => L.name, (L, I, P, z) => {
    const F = /* @__PURE__ */ W(() => d(e(I).name).length);
    var N = Gv();
    let E;
    var D = h(N), B = h(D), G = m(D, 2);
    {
      var U = (de) => {
        var ce = Kv(), ae = h(ce);
        q(() => H(ae, e(F))), x(de, ce);
      };
      Q(G, (de) => {
        e(F) && de(U);
      });
    }
    q(
      (de) => {
        E = He(N, 1, "item kind svelte-19tg5h7", null, E, de), he(N, "aria-selected", e(I) === e(p)), he(N, "data-current", e(I) === e(p)), H(B, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(p),
          starts: i(e(P))
        })
      ]
    ), J("click", N, () => k(e(I).name)), x(L, N);
  });
  var T = m(S, 2);
  {
    var C = (L) => {
      var I = eg(), P = h(I), z = h(P), F = h(z), N = m(z, 2);
      {
        var E = (ae) => {
          var Z = Vv();
          J("click", Z, () => location.assign("/people")), x(ae, Z);
        };
        Q(N, (ae) => {
          e(p).name === "person" && !sn && ae(E);
        });
      }
      var D = m(N, 2);
      {
        var B = (ae) => {
          var Z = Xv();
          J("click", Z, () => s()(e(p).name, [])), x(ae, Z);
        }, G = /* @__PURE__ */ W(() => d(e(p).name).length);
        Q(D, (ae) => {
          e(G) && ae(B);
        });
      }
      var U = m(P, 2);
      {
        var de = (ae) => {
          var Z = Zv();
          q(() => he(Z, "aria-label", `Search ${e(p).title ?? ""}`)), J("keydown", Z, b), _s(Z, () => e(u), (Se) => y(u, Se)), x(ae, Z);
        };
        Q(U, (ae) => {
          e(p).options.length > o && ae(de);
        });
      }
      var ce = m(U, 2);
      gt(
        ce,
        21,
        () => e(g),
        (ae) => ae.value,
        (ae, Z) => {
          const Se = /* @__PURE__ */ W(() => Uv(e(p), r(), e(Z).value));
          var se = Qv();
          let ue;
          var ne = h(se), Y = m(ne, 2), re = h(Y), ge = m(Y, 2);
          {
            var pe = (ke) => {
              var Me = Jv(), Fe = h(Me);
              q((ve) => H(Fe, ve), [() => vt(e(Z).count)]), x(ke, Me);
            };
            Q(ge, (ke) => {
              e(Z).count !== null && ke(pe);
            });
          }
          q(() => {
            ue = He(se, 1, "item", null, ue, { on: e(Se) }), he(se, "role", e(p).one ? "radio" : "checkbox"), he(se, "aria-checked", e(Se)), he(se, "title", e(Z).label), He(ne, 1, Eo(e(p).one ? "tickmark" : "box")), H(re, e(Z).label);
          }), J("click", se, () => s()(e(p).name, Wv(e(p), r(), e(Z).value))), x(ae, se);
        },
        (ae) => {
          var Z = $v(), Se = h(Z);
          q((se) => H(Se, se), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), x(ae, Z);
        }
      ), q(() => {
        he(I, "aria-label", e(p).title), H(F, e(p).title), he(ce, "role", e(p).one ? "radiogroup" : null), he(ce, "aria-label", e(p).one ? e(p).title : null);
      }), x(L, I);
    };
    Q(T, (L) => {
      e(p) && L(C);
    });
  }
  x(t, w), xt();
}
At(["click", "keydown"]);
const _u = "photolib.mix";
function ng(t, n) {
  return t[n.name] ?? n.start;
}
function ag(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function wu(t) {
  return Object.keys(t).length > 0;
}
function rg(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function sg(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function og(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function lg() {
  try {
    const t = JSON.parse(localStorage.getItem(_u) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function ig(t) {
  try {
    localStorage.setItem(_u, JSON.stringify(t));
  } catch {
  }
  return t;
}
var cg = /* @__PURE__ */ R('<button class="link">Reset</button>'), ug = /* @__PURE__ */ R('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), dg = /* @__PURE__ */ R('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), fg = /* @__PURE__ */ R('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function yu(t, n) {
  yt(n, !0);
  let a = oe(n, "groups", 19, () => []), r = oe(n, "mix", 19, () => ({})), s = oe(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ te(Et({ ...r() }));
  const l = au((S) => s()(S), 220);
  Rf(() => l.now(Jl(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((S) => S.sliders));
  function c(S, T) {
    y(o, ag(e(o), S, T), !0), l(Jl(e(o)));
  }
  function u(S) {
    y(o, S, !0), l.now(S);
  }
  var d = fg(), p = h(d), v = m(h(p), 2), g = m(v, 2);
  {
    var k = (S) => {
      var T = cg();
      J("click", T, () => u({})), x(S, T);
    }, b = /* @__PURE__ */ W(() => wu(e(o)));
    Q(g, (S) => {
      e(b) && S(k);
    });
  }
  var w = m(p, 2);
  gt(w, 21, a, (S) => S.title, (S, T) => {
    var C = dg(), L = h(C), I = h(L), P = m(L, 2);
    gt(P, 17, () => e(T).sliders, (z) => z.name, (z, F) => {
      const N = /* @__PURE__ */ W(() => ng(e(o), e(F)));
      var E = ug();
      let D;
      var B = h(E), G = h(B), U = m(B, 2);
      let de;
      var ce = h(U);
      q(
        (ae) => {
          he(E, "title", e(F).about), D = He(E, 1, "svelte-1t49skv", null, D, { moved: e(F).name in e(o) }), H(G, e(F).label), de = Ct(U, "", de, { "--at": (e(N) + 100) / 200 }), wa(ce, e(N)), he(ce, "aria-label", e(F).label), he(ce, "aria-valuetext", ae);
        },
        [
          () => e(N) === 0 ? "Not counted" : `${Math.abs(e(N))}% ${e(N) < 0 ? "less" : "more"}`
        ]
      ), J("input", ce, (ae) => c(e(F), ae.currentTarget.valueAsNumber)), J("dblclick", ce, () => c(e(F), e(F).start)), x(z, E);
    }), q(() => H(I, e(T).title)), x(S, C);
  }), J("click", v, () => u(og(e(i)))), x(t, d), xt();
}
At(["click", "input", "dblclick"]);
var hg = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function os(t, n) {
  yt(n, !0);
  let a = oe(n, "left", 3, 0), r = /* @__PURE__ */ te(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = hg();
  let o;
  var l = h(s);
  Ts(l, () => n.children), mn(s, (i) => y(r, i), () => e(r)), nn(s, (i) => an?.(i)), q(() => {
    he(s, "aria-label", n.label), o = Ct(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    jl?.apply(this, i);
  }), ta(1, s, () => ho, () => ({ duration: 180 })), ta(2, s, () => ho, () => ({ duration: 110 })), x(t, s), xt();
}
At(["keydown"]);
var vg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), gg = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), pg = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), mg = /* @__PURE__ */ R("<!> <!>", 1), bg = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), _g = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function xu(t, n) {
  yt(n, !0);
  let a = oe(n, "offered", 3, null), r = oe(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(n, "none", 3, !1), o = oe(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ te(null);
  function u(C) {
    const L = { ...n.stacking, ...C };
    r().photos > 0 ? y(c, L, !0) : o()(L);
  }
  function d(C) {
    C !== e(i) && u({ level: C === a().default ? null : C });
  }
  var p = _g(), v = h(p), g = m(h(v), 2);
  let k;
  var b = m(v, 2);
  {
    var w = (C) => {
      var L = mg(), I = Je(L);
      {
        var P = (N) => {
          var E = gg(), D = m(h(E), 2);
          gt(D, 21, () => e(l), (U) => U.value, (U, de) => {
            var ce = vg();
            let ae;
            var Z = h(ce);
            q(() => {
              ae = He(ce, 1, "segment", null, ae, { on: e(de).value === e(i) }), he(ce, "aria-checked", e(de).value === e(i)), H(Z, e(de).label);
            }), J("click", ce, () => d(e(de).value)), x(U, ce);
          });
          var B = m(D, 2), G = h(B);
          q((U) => H(G, U), [
            () => e(l).find((U) => U.value === e(i))?.hint ?? ""
          ]), x(N, E);
        };
        Q(I, (N) => {
          e(l).length && N(P);
        });
      }
      var z = m(I, 2);
      {
        var F = (N) => {
          var E = pg();
          x(N, E);
        };
        Q(z, (N) => {
          s() && N(F);
        });
      }
      x(C, L);
    };
    Q(b, (C) => {
      n.stacking.on && C(w);
    });
  }
  var S = m(b, 2);
  {
    var T = (C) => {
      var L = bg(), I = h(L), P = h(I), z = m(I, 2), F = h(z), N = m(F, 2);
      q(
        (E) => H(P, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(r().photos)]
      ), J("click", F, () => y(c, null)), J("click", N, () => {
        const E = e(c);
        y(c, null), o()(E);
      }), x(C, L);
    };
    Q(S, (C) => {
      e(c) && C(T);
    });
  }
  q(() => {
    he(v, "aria-checked", n.stacking.on), k = He(g, 1, "switch", null, k, { on: n.stacking.on });
  }), J("click", v, () => u({ on: !n.stacking.on })), x(t, p), xt();
}
At(["click"]);
const tn = 4, qr = 220, ku = 380, po = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Si = 384, wg = 0.9;
function yg(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= Si ? !1 : Math.max(n, a) * r >= Si * wg;
}
const xg = 3;
function Su(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (po[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Po(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Ul = 28, _l = 34, kg = 24, mo = 28, Mu = 14, Mi = 6, Sg = 2, Mg = 0.375, Eg = 0.95, Tg = 2e-3, Ag = 0.01, Rg = 0.12, Pg = 960, zg = 0.02, Cg = 800, Og = 640, Lg = 1.5, Ng = 3, Wl = 8;
function xa(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + Wl && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ei = 2 ** 20;
function Ig(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? xa(t, n - 1, s) : void 0;
  for (let p = n; p < t.length; p++) {
    const v = Math.round(Po(t[p]) * Ei) / Ei, g = s ? xa(t, p, s) : u;
    l[p - n + 1] = l[p - n] + v, i[p - n + 1] = i[p - n] + v * Su(r, t[p]), c[p - n + 1] = c[p - n] + (g === u ? 0 : 1), u = g;
  }
  const d = (p, v) => c[v - n] - c[p - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (p, v) => l[v - n] - l[p - n],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (p) => d(p, p + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(p, v) {
      const g = d(p + 1, v), k = o ? (mo + tn) * d(p, v) + Mu * g : (Ul - tn) * g;
      return (a - tn * (v - p - 1) - k + i[v - n] - i[p - n]) / (l[v - n] - l[p - n]);
    }
  };
}
function Dg(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let b = t, w; b < n; b = w) {
    for (w = b + 1; w < n && !l(w); ) w++;
    (s || !l(b) || o(b, w) < a * Eg) && u.fill(1, b - t, w - t);
  }
  const d = (b) => b === t || b === n || l(b) || u[b - t] === 1, p = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  p[0] = 0;
  for (let b = t + 1; b <= n; b++) {
    if (!d(b)) continue;
    const w = b === n ? r : l(b), S = u[b - 1 - t];
    for (let T = b - 1; T >= t && !(u[T - t] !== S || S && !s && i(T + 1, b)); T--) {
      if (!d(T)) continue;
      const C = o(T, b);
      let L = Math.log(C / a) ** 2;
      if (C < a && L >= p[b - t]) break;
      let I = 0;
      if (C > a) {
        const z = Tg + (w ? Ag : Rg) * (1 - a / C);
        b === n && !r ? L = 0 : !s && z < L && ([L, I] = [z, 1]);
      }
      s && !l(T) && i(T + 1, b) && (L += zg);
      const P = p[T - t] + L;
      P < p[b - t] && (p[b - t] = P, v[b - t] = T, g[b - t] = I);
    }
  }
  const k = [];
  for (let b = n; b > t; b = k[0].from) {
    const w = v[b - t];
    k.unshift({ from: w, to: b, height: o(w, b), short: g[b - t] === 1 });
  }
  return k;
}
function Fg(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - Wl, d = Ig(t, n, a, o, l, i), p = a <= Og && c >= ku, v = p ? a * Lg : c / (1 + Mg * c / a), g = p ? a * Ng : Cg, k = a <= Pg;
  let b = n, w = n;
  for (; b < u; ) {
    for (; w < u && d.wide(b, w) * v < a * Mi; ) w++;
    const S = d.wide(b, w) * v < a * Mi;
    if (S && !r) break;
    const T = Dg(b, w, v, S, k, d);
    S || (T.length = Math.max(1, T.length - Sg));
    for (const C of T) {
      const L = C.short || C.height > g;
      s(C.from, C.to, Math.round(L ? v : C.height), L), b = C.to;
    }
  }
  return b;
}
function to(t, n, a, r, s, o, l = null, i = !1, c = qr) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Fg(n, a, r, s, (v, g, k, b = !1) => {
    const w = [];
    for (let T = v; l && T < g; T++) {
      const C = xa(n, T, l), L = T > 0 ? xa(n, T - 1, l) : void 0;
      C !== L && w.push({ at: T, day: C, month: L === void 0 || C?.slice(0, 7) !== L?.slice(0, 7) });
    }
    const S = w.length && !i ? _l + (v > 0 ? kg : 0) : 0;
    t.push({ top: d + S, height: k, from: v, to: g, lead: S, loose: b, days: w, beside: i }), d += S + k + tn;
  }, o, l, i, c);
}
function Ma(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += mo + tn + (l > t.from ? Mu : 0) : l > t.from && (o += Ul - tn));
    const i = Su(r, n[l]), c = Math.round(Po(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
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
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - Ul / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - _l, height: _l };
  });
}
function jg(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function hs(t, n) {
  return po[t] ? jg(n, po[t].steps.length) : [];
}
function Kl(t, n, a, r) {
  const { steps: s, lean: o } = po[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, p = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + xg * (u + 1) / n) };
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
const Dr = [95, 125, 165, qr, 290, ku], Gl = Dr.flatMap((t, n) => n ? [Math.round(Math.sqrt(Dr[n - 1] * t)), t] : [t]);
function Rr(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return Gl.reduce((a, r) => n(r) < n(a) ? r : a);
}
const ws = Dr[0], Vl = Dr[Dr.length - 1], Eu = "photos.zoom";
function ps(t, n, a = Dr) {
  const r = Rr(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Tu(t) {
  return 100 * Math.log(t / ws) / Math.log(Vl / ws);
}
function Au(t) {
  return Math.round(ws * (Vl / ws) ** (t / 100));
}
function Bg() {
  const t = Number(localStorage.getItem(Eu));
  return t >= ws && t <= Vl ? t : qr;
}
function qg(t) {
  return localStorage.setItem(Eu, String(t)), t;
}
var Hg = /* @__PURE__ */ R('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Yg = /* @__PURE__ */ R('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ti(t, n) {
  yt(n, !0);
  const a = (p, v = Pt, g = Pt, k = Pt, b = Pt, w = Pt, S = Pt, T = Pt, C = Pt) => {
    const L = /* @__PURE__ */ W(() => ps(n.size, v()));
    var I = Hg(), P = h(I), z = h(P);
    q(() => {
      he(I, "title", k()), he(I, "aria-label", g()), he(I, "aria-disabled", e(L) === null), he(z, "x", b()), he(z, "y", w()), he(z, "width", S()), he(z, "height", T()), he(z, "rx", C());
    }), J("click", I, () => e(L) !== null && n.onzoom(e(L))), x(p, I);
  }, r = /* @__PURE__ */ W(() => Tu(n.size));
  function s(p) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!v) return;
    p.preventDefault();
    const g = ps(n.size, v, Gl);
    g !== null && n.onzoom(g);
  }
  var o = Yg(), l = h(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (p) => {
      c = Ct(i, "", c, { "--at": e(r) / 100 }), he(u, "aria-valuetext", `${p ?? ""} pixels tall`), wa(u, e(r));
    },
    [() => Rr(n.size)]
  ), J("keydown", u, s), J("input", u, (p) => n.onzoom(Au(p.currentTarget.valueAsNumber))), x(t, o), xt();
}
At(["click", "keydown", "input"]);
var Ug = /* @__PURE__ */ R('<span class="badge"> </span>'), Wg = /* @__PURE__ */ R("Filters<!>", 1), Kg = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Gg = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Vg = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Xg = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Zg = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Jg = /* @__PURE__ */ R("<div><!> <!></div>"), Qg = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), $g = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ep = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), tp = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), np = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), ap = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Sign out</span></button>'), rp = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), sp = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><!></div>'), op = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), lp = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), ip = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), cp = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), up = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), dp = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function fp(t, n) {
  yt(n, !0);
  const a = (X, _e = Pt, Ve) => {
    let nt = /* @__PURE__ */ ks(() => kl(Ve?.(), !1));
    var ot = Kg();
    let Ie;
    var qe = h(ot);
    {
      var Xe = (dt) => {
        var ft = Kt();
        q(() => H(ft, e(ge))), x(dt, ft);
      }, Ye = (dt) => {
        var ft = Kt("Style");
        x(dt, ft);
      }, ut = (dt) => {
        var ft = Wg(), Nt = m(Je(ft));
        {
          var It = (Lt) => {
            var Ft = Ug(), me = h(Ft);
            q(() => H(me, e(pe))), x(Lt, Ft);
          };
          Q(Nt, (Lt) => {
            e(pe) && Lt(It);
          });
        }
        x(dt, ft);
      }, mt = (dt) => {
        var ft = Kt();
        q(() => H(ft, i().on ? "Stacks" : "Stacks off")), x(dt, ft);
      };
      Q(qe, (dt) => {
        _e() === "sort" ? dt(Xe) : _e() === "mix" ? dt(Ye, 1) : _e() === "filters" ? dt(ut, 2) : dt(mt, -1);
      });
    }
    q(() => {
      Ie = He(ot, 1, "menu svelte-zne36e", null, Ie, { open: e(ae) === _e(), on: e(nt) }), he(ot, "aria-expanded", e(ae) === _e());
    }), J("click", ot, (dt) => je(_e(), dt)), x(X, ot);
  };
  let r = oe(n, "facets", 3, null), s = oe(n, "filters", 19, () => ({})), o = oe(n, "sort", 3, "newest"), l = oe(n, "dates", 3, null), i = oe(n, "stacking", 19, () => ({ on: !1, level: null })), c = oe(n, "total", 3, null), u = oe(n, "tiles", 3, null), d = oe(n, "stacked", 3, null), p = oe(n, "loading", 3, !1), v = oe(n, "day", 3, null), g = oe(n, "selecting", 3, !1), k = oe(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(n, "onfilter", 3, () => {
  }), w = oe(n, "onsort", 3, () => {
  }), S = oe(n, "mixes", 3, null), T = oe(n, "mix", 19, () => ({})), C = oe(n, "onmix", 3, () => {
  }), L = oe(n, "ondates", 3, () => {
  }), I = oe(n, "onstack", 3, () => {
  }), P = oe(n, "onzoom", 3, () => {
  }), z = oe(n, "onclear", 3, () => {
  }), F = oe(n, "onday", 3, () => {
  }), N = oe(n, "onleaveday", 3, () => {
  }), E = oe(n, "onselecting", 3, () => {
  }), D = oe(n, "oncopy", 3, () => {
  }), B = oe(n, "ondeselect", 3, () => {
  }), G = oe(n, "onstackthese", 3, null), U = oe(n, "fixing", 3, !1), de = oe(n, "ontriage", 3, () => {
  }), ce = oe(n, "onsignout", 3, null), ae = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), Z = /* @__PURE__ */ te(null), Se = /* @__PURE__ */ te(0), se = /* @__PURE__ */ te(null);
  const ue = /* @__PURE__ */ W(() => u() ?? c()), ne = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), Y = /* @__PURE__ */ W(() => pu(r(), s())), re = /* @__PURE__ */ W(() => r()?.sorts ?? []), ge = /* @__PURE__ */ W(() => e(re).find((X) => X.value === o())?.label ?? o()), pe = /* @__PURE__ */ W(() => Object.values(s()).reduce((X, _e) => X + _e.length, 0)), ke = /* @__PURE__ */ W(() => mu(e(Y), s()));
  function Me(X) {
    b()(X.dimension, s()[X.dimension].filter((_e) => _e !== X.value));
  }
  let Fe = /* @__PURE__ */ te(!1);
  const ve = /* @__PURE__ */ W(() => e(ae) === "filters" ? e(Fe) : e(ke).length > 0), Ee = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, V = /* @__PURE__ */ W(() => Math.min(Ee[e(ae)] ?? 0, e(Se))), fe = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(se)?.offsetLeft ?? 0) - 13, e(Se) - e(V))));
  function je(X, _e) {
    y(se, _e.currentTarget, !0), y(Fe, e(ke).length > 0), y(ae, e(ae) === X ? "" : X, !0);
  }
  function Ue() {
    y(ae, ""), e(se)?.focus({ preventScroll: !0 });
  }
  function Re(X) {
    X.key === "Escape" && e(ae) && Ue();
  }
  function Te(X) {
    e(ae) && !X.target.closest(".popover, [aria-haspopup]") && y(ae, "");
  }
  function Ge(X) {
    e(ae) && !X.target.closest(".popover, [aria-haspopup]") && y(ae, "");
  }
  Tt(() => {
    v()?.day, y(ae, "");
  }), cn(() => {
    const X = new ResizeObserver(([_e]) => {
      const Ve = Math.round(_e.borderBoxSize?.[0]?.blockSize ?? _e.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ve + "px");
    });
    return X.observe(e(Z)), () => {
      X.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var Qe = dp();
  wt("keydown", Jt, Re), wt("pointerdown", Jt, Te), wt("focusin", Jt, Ge);
  var et = Je(Qe), it = h(et), pt = h(it);
  let Ne;
  var We = h(pt), rt = h(We), st = h(rt), tt = m(rt, 2), De = h(tt), ht = m(tt, 2);
  {
    var zt = (X) => {
      var _e = Gg(), Ve = m(Je(_e), 2), nt = h(Ve), ot = m(Ve, 2), Ie = h(ot);
      q(
        (qe) => {
          H(nt, qe), H(Ie, e(ne) === 1 ? "stack" : "stacks");
        },
        [() => vt(e(ne))]
      ), x(X, _e);
    };
    Q(ht, (X) => {
      e(ne) && X(zt);
    });
  }
  nn(pt, (X) => an?.(X));
  var Bt = m(it, 2), $ = h(Bt);
  let ie;
  var Oe = h($);
  {
    var Pe = (X) => {
      var _e = Vg(), Ve = Je(_e), nt = h(Ve), ot = m(Ve, 2), Ie = h(ot), qe = m(Ie, 2), Xe = h(qe), Ye = m(qe, 2), ut = m(ot, 2), mt = h(ut);
      a(mt, () => "stacks", () => !i().on);
      var dt = m(mt, 2);
      Ti(dt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return P();
        }
      });
      var ft = m(dt, 2);
      bl(ft, {}), q(
        (Nt, It, Lt) => {
          he(Ie, "title", Nt), Ie.disabled = !v().previous, H(Xe, It), he(Ye, "title", Lt), Ye.disabled = !v().next;
        },
        [
          () => v().previous ? Sa(v().previous) : "No earlier photos",
          () => Sa(v().day),
          () => v().next ? Sa(v().next) : "No later photos"
        ]
      ), J("click", nt, () => N()()), J("click", Ie, () => F()(v().previous)), J("click", Ye, () => F()(v().next)), x(X, _e);
    }, lt = (X) => {
      var _e = Qg(), Ve = Je(_e), nt = h(Ve);
      a(nt, () => "sort");
      var ot = m(nt, 2);
      {
        var Ie = (me) => {
          {
            let Be = /* @__PURE__ */ W(() => wu(T()));
            a(me, () => "mix", () => e(Be));
          }
        };
        Q(ot, (me) => {
          S() && me(Ie);
        });
      }
      var qe = m(ot, 2);
      a(qe, () => "filters", () => e(pe) > 0);
      var Xe = m(qe, 2);
      a(Xe, () => "stacks", () => !i().on);
      var Ye = m(Xe, 2);
      let ut;
      var mt = m(Ye, 2);
      {
        var dt = (me) => {
          var Be = Jg();
          let $e;
          var _t = h(Be);
          gt(_t, 17, () => e(ke), (qt) => qt.dimension + " " + qt.value, (qt, Ht) => {
            var hn = Xg(), Rn = h(hn), Kn = h(Rn);
            q(() => {
              he(hn, "title", `${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), he(hn, "aria-label", `Remove ${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), H(Kn, e(Ht).label);
            }), J("click", hn, () => Me(e(Ht))), x(qt, hn);
          });
          var Gt = m(_t, 2);
          {
            var Ut = (qt) => {
              var Ht = Zg();
              J("click", Ht, () => z()()), x(qt, Ht);
            };
            Q(Gt, (qt) => {
              e(ke).length > 1 && qt(Ut);
            });
          }
          q(() => $e = He(Be, 1, "chips svelte-zne36e", null, $e, { waiting: !e(ve) })), x(me, Be);
        };
        Q(mt, (me) => {
          (e(ke).length || e(ve)) && me(dt);
        });
      }
      var ft = m(Ve, 2), Nt = h(ft);
      Ti(Nt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return P();
        }
      });
      var It = m(Nt, 2);
      bl(It, {});
      var Lt = m(It, 2);
      let Ft;
      q(() => {
        ut = He(Ye, 1, "menu svelte-zne36e", null, ut, { on: g() }), he(Ye, "aria-checked", g()), Ft = He(Lt, 1, "menu round svelte-zne36e", null, Ft, { open: e(ae) === "more" }), he(Lt, "aria-expanded", e(ae) === "more");
      }), J("click", Ye, () => E()(!g())), J("click", Lt, (me) => je("more", me)), x(X, _e);
    };
    Q(Oe, (X) => {
      v() ? X(Pe) : X(lt, -1);
    });
  }
  nn($, (X) => an?.(X));
  var ct = m($, 2);
  {
    var at = (X) => {
      os(X, {
        label: "Sort",
        get left() {
          return e(fe);
        },
        get width() {
          return e(V);
        },
        children: (_e, Ve) => {
          var nt = np(), ot = Je(nt);
          gt(ot, 23, () => e(re), (Xe) => Xe.value, (Xe, Ye, ut) => {
            var mt = $g();
            let dt;
            var ft = h(mt), Nt = h(ft);
            q(() => {
              dt = He(mt, 1, "item svelte-zne36e", null, dt, {
                pair: e(ut) > 0 && e(ut) % 2 === 0,
                on: e(Ye).value === o()
              }), he(mt, "aria-checked", e(Ye).value === o()), he(mt, "data-current", e(Ye).value === o()), H(Nt, e(Ye).label);
            }), J("click", mt, () => {
              w()(e(Ye).value), Ue();
            }), x(Xe, mt);
          });
          var Ie = m(ot, 2);
          {
            var qe = (Xe) => {
              var Ye = tp(), ut = m(h(Ye), 2);
              gt(ut, 21, () => Il, (mt) => mt.value, (mt, dt) => {
                var ft = ep();
                let Nt;
                var It = h(ft);
                q(() => {
                  Nt = He(ft, 1, "segment", null, Nt, { on: e(dt).value === l() }), he(ft, "aria-checked", e(dt).value === l()), H(It, e(dt).label);
                }), J("click", ft, () => L()(e(dt).value)), x(mt, ft);
              }), x(Xe, Ye);
            };
            Q(Ie, (Xe) => {
              l() !== null && Xe(qe);
            });
          }
          x(_e, nt);
        },
        $$slots: { default: !0 }
      });
    }, K = (X) => {
      os(X, {
        label: "Style",
        get left() {
          return e(fe);
        },
        get width() {
          return e(V);
        },
        children: (_e, Ve) => {
          yu(_e, {
            get groups() {
              return S();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return C();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, ye = (X) => {
      os(X, {
        label: "Filters",
        get left() {
          return e(fe);
        },
        get width() {
          return e(V);
        },
        children: (_e, Ve) => {
          bu(_e, {
            get dimensions() {
              return e(Y);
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
    }, Le = (X) => {
      os(X, {
        label: "Stacks",
        get left() {
          return e(fe);
        },
        get width() {
          return e(V);
        },
        children: (_e, Ve) => {
          {
            let nt = /* @__PURE__ */ W(() => r()?.stacking), ot = /* @__PURE__ */ W(() => !p() && c() !== null && c() === u());
            xu(_e, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(nt);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(ot);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, le = (X) => {
      os(X, {
        label: "More",
        get left() {
          return e(fe);
        },
        get width() {
          return e(V);
        },
        children: (_e, Ve) => {
          var nt = sp(), ot = h(nt);
          {
            var Ie = (Xe) => {
              var Ye = ap();
              J("click", Ye, () => ce()()), x(Xe, Ye);
            }, qe = (Xe) => {
              var Ye = rp(), ut = Je(Ye), mt = m(ut, 2), dt = m(mt, 2), ft = m(dt, 2);
              J("click", ut, () => location.assign("/add")), J("click", mt, () => location.assign("/people")), J("click", dt, () => de()()), J("click", ft, () => location.assign("/out")), x(Xe, Ye);
            };
            Q(ot, (Xe) => {
              ce() ? Xe(Ie) : Xe(qe, -1);
            });
          }
          x(_e, nt);
        },
        $$slots: { default: !0 }
      });
    };
    Q(ct, (X) => {
      e(ae) === "sort" ? X(at) : e(ae) === "mix" && S() ? X(K, 1) : e(ae) === "filters" ? X(ye, 2) : e(ae) === "stacks" ? X(Le, 3) : e(ae) === "more" && X(le, 4);
    });
  }
  mn(et, (X) => y(Z, X), () => e(Z));
  var we = m(et, 2);
  {
    var xe = (X) => {
      var _e = up(), Ve = h(_e);
      {
        var nt = (Ie) => {
          var qe = ip(), Xe = Je(qe), Ye = h(Xe), ut = h(Ye), mt = m(Ye, 2), dt = h(mt), ft = m(mt, 2);
          {
            var Nt = (Be) => {
              var $e = op(), _t = m(Je($e), 2), Gt = h(_t), Ut = m(_t, 2), qt = h(Ut);
              q(
                (Ht) => {
                  H(Gt, Ht), H(qt, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(k().stacks)]
              ), x(Be, $e);
            };
            Q(ft, (Be) => {
              k().stacks && Be(Nt);
            });
          }
          var It = m(Xe, 2);
          {
            var Lt = (Be) => {
              var $e = lp();
              q(() => $e.disabled = U()), J("click", $e, () => G()()), x(Be, $e);
            };
            Q(It, (Be) => {
              G() && Be(Lt);
            });
          }
          var Ft = m(It, 2), me = m(Ft, 2);
          q(
            (Be) => {
              H(ut, Be), H(dt, k().photos === 1 ? "photo" : "photos");
            },
            [() => vt(k().photos)]
          ), J("click", Ft, () => D()()), J("click", me, () => B()()), x(Ie, qe);
        }, ot = (Ie) => {
          var qe = cp(), Xe = m(Je(qe), 2);
          J("click", Xe, () => E()(!1)), x(Ie, qe);
        };
        Q(Ve, (Ie) => {
          k().photos ? Ie(nt) : Ie(ot, -1);
        });
      }
      nn(_e, (Ie) => an?.(Ie)), ta(1, _e, () => vo, () => ({ duration: 180 })), ta(2, _e, () => vo, () => ({ duration: 120 })), x(X, _e);
    };
    Q(we, (X) => {
      g() && !v() && X(xe);
    });
  }
  q(
    (X) => {
      Ne = He(pt, 1, "glass lifts tally svelte-zne36e", null, Ne, { paired: i().on, loading: p() }), he(pt, "aria-busy", p()), H(st, X), H(De, e(ue) === 1 ? "photo" : "photos"), ie = He($, 1, "glass lifts bar svelte-zne36e", null, ie, { chipped: e(ve) });
    },
    [() => e(ue) === null ? "…" : vt(e(ue))]
  ), Ya(Bt, "clientWidth", (X) => y(Se, X)), x(t, Qe), xt();
}
At(["click"]);
function hp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function vp(t, { delay: n = 0, duration: a = 400, easing: r = hp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (S) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${S[0].toUpperCase()}${S.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), w = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (S) => `overflow: hidden;opacity: ${Math.min(S * 20, 1) * l};${i}: ${S * c}px;padding-${u[0]}: ${S * p}px;padding-${u[1]}: ${S * v}px;margin-${u[0]}: ${S * g}px;margin-${u[1]}: ${S * k}px;border-${u[0]}-width: ${S * b}px;border-${u[1]}-width: ${S * w}px;min-${i}: 0`
  };
}
var gp = /* @__PURE__ */ An('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function ys(t, n) {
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
  var r = gp(), s = h(r);
  q(() => he(s, "d", a[n.name])), x(t, r);
}
var pp = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><!></div>');
function ls(t, n) {
  yt(n, !0);
  let a = oe(n, "slim", 3, !1), r = /* @__PURE__ */ te(null);
  cn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const v = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = pp();
  let l;
  var i = h(o);
  Ts(i, () => n.children), mn(o, (c) => y(r, c), () => e(r)), nn(o, (c) => an?.(c)), q(() => {
    l = He(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), he(o, "aria-label", n.label);
  }), J("keydown", o, function(...c) {
    jl?.apply(this, c);
  }), ta(1, o, () => s, () => ({ duration: 240 })), ta(2, o, () => s, () => ({ duration: 120 })), x(t, o), xt();
}
At(["keydown"]);
var mp = /* @__PURE__ */ R('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function bp(t, n) {
  yt(n, !0);
  let a = /* @__PURE__ */ te(!1);
  const r = /* @__PURE__ */ W(() => Tu(n.size) / 100);
  function s(b) {
    const w = ps(n.size, b);
    w !== null && n.onzoom(w);
  }
  function o(b) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    w && (b.preventDefault(), b.stopPropagation(), s(w));
  }
  var l = mp();
  let i, c;
  var u = h(l), d = h(u);
  ys(d, { name: "smaller" });
  var p = m(u, 2), v = m(h(p), 4), g = m(p, 2), k = h(g);
  ys(k, { name: "larger" }), q(
    (b, w) => {
      i = He(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Ct(l, "", c, { "--at": e(r) }), u.disabled = b, he(v, "aria-valuetext", `${n.size ?? ""} pixels tall`), wa(v, e(r) * 100), g.disabled = w;
    },
    [
      () => ps(n.size, -1) === null,
      () => ps(n.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", v, (b) => n.onzoom(Au(b.currentTarget.valueAsNumber))), J("keydown", v, o), J("pointerdown", v, () => y(a, !0)), J("pointerup", v, () => y(a, !1)), wt("pointercancel", v, () => y(a, !1)), J("change", v, () => y(a, !1)), J("click", g, () => s(1)), x(t, l), xt();
}
At([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const _r = (t, n = Pt, a = Pt, r = Pt, s) => {
  let o = /* @__PURE__ */ ks(() => kl(s?.(), !1));
  var l = yp(), i = h(l);
  ys(i, {
    get name() {
      return n();
    }
  }), q(() => {
    he(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), x(t, l);
}, Ai = (t, n = Pt, a = Pt, r = Pt, s = Pt) => {
  var o = Sp();
  gt(o, 21, a, (l) => l.value, (l, i) => {
    var c = kp();
    let u;
    var d = h(c);
    q(() => {
      u = He(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), he(c, "aria-checked", e(i).value === r()), H(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), x(l, c);
  }), q(() => he(o, "aria-label", n())), x(t, o);
};
var _p = /* @__PURE__ */ R('<span class="badge svelte-cmxzsd"> </span>'), wp = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <!></button>'), yp = /* @__PURE__ */ R('<button class="tool svelte-cmxzsd"><!></button>'), xp = /* @__PURE__ */ R("<!> <!> <!>", 1), kp = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Sp = /* @__PURE__ */ R('<div class="segments" role="radiogroup" data-row=""></div>'), Mp = /* @__PURE__ */ R('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Ep = /* @__PURE__ */ R('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Tp = /* @__PURE__ */ R('<div class="chips svelte-cmxzsd"></div>'), Ap = /* @__PURE__ */ R('<small class="svelte-cmxzsd"> </small>'), Rp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Pp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd">Tap photos</strong>'), zp = /* @__PURE__ */ R('<button class="word go svelte-cmxzsd">Stack</button>'), Cp = /* @__PURE__ */ R('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Op = /* @__PURE__ */ R('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Lp = /* @__PURE__ */ R("<!> <!> <!> <!>", 1), Np = /* @__PURE__ */ R("<!> <!> <!> <!> <!>", 1), Ip = /* @__PURE__ */ R('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Dp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Fp = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), jp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><!></section>'), Bp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), qp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Hp = /* @__PURE__ */ R('<div class="styles svelte-cmxzsd"><!></div>'), Yp = /* @__PURE__ */ R('<div class="stacks svelte-cmxzsd"><!></div>'), Up = /* @__PURE__ */ R('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Wp(t, n) {
  yt(n, !0);
  const a = (le, we = Pt, xe = Pt, X = Pt, _e) => {
    let Ve = /* @__PURE__ */ ks(() => kl(_e?.(), 0));
    var nt = wp();
    let ot;
    var Ie = h(nt);
    ys(Ie, {
      get name() {
        return xe();
      }
    });
    var qe = m(Ie, 2);
    {
      var Xe = (Ye) => {
        var ut = _p(), mt = h(ut);
        q(() => H(mt, e(Ve))), x(Ye, ut);
      };
      Q(qe, (Ye) => {
        e(Ve) && Ye(Xe);
      });
    }
    q(() => {
      ot = He(nt, 1, "tool svelte-cmxzsd", null, ot, { on: e(ce) === we() }), he(nt, "aria-label", X()), he(nt, "aria-expanded", e(ce) === we());
    }), J("click", nt, (Ye) => je(we(), Ye)), x(le, nt);
  }, r = (le) => {
    var we = xp(), xe = Je(we);
    a(xe, () => "stacks", () => "stacks", () => "Stacks");
    var X = m(xe, 2);
    a(X, () => "zoom", () => "zoom", () => "Zoom");
    var _e = m(X, 2);
    _r(_e, () => e(se) === "dark" ? "sun" : "moon", () => e(se) === "dark" ? "White background" : "Black background", () => () => y(se, Hl(e(se) === "dark" ? "light" : "dark"), !0)), x(le, we);
  };
  let s = oe(n, "facets", 3, null), o = oe(n, "filters", 19, () => ({})), l = oe(n, "sort", 3, "newest"), i = oe(n, "dates", 3, null), c = oe(n, "stacking", 19, () => ({ on: !1, level: null })), u = oe(n, "total", 3, null), d = oe(n, "tiles", 3, null), p = oe(n, "stacked", 3, null), v = oe(n, "loading", 3, !1), g = oe(n, "day", 3, null), k = oe(n, "selecting", 3, !1), b = oe(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = oe(n, "onfilter", 3, () => {
  }), S = oe(n, "onsort", 3, () => {
  }), T = oe(n, "mixes", 3, null), C = oe(n, "mix", 19, () => ({})), L = oe(n, "onmix", 3, () => {
  }), I = oe(n, "ondates", 3, () => {
  }), P = oe(n, "onstack", 3, () => {
  }), z = oe(n, "onzoom", 3, () => {
  }), F = oe(n, "onclear", 3, () => {
  }), N = oe(n, "onday", 3, () => {
  }), E = oe(n, "onleaveday", 3, () => {
  }), D = oe(n, "onselecting", 3, () => {
  }), B = oe(n, "oncopy", 3, () => {
  }), G = oe(n, "onstackthese", 3, null), U = oe(n, "fixing", 3, !1), de = oe(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ce = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ae = /* @__PURE__ */ te(0), Z = null, Se = /* @__PURE__ */ te(null), se = /* @__PURE__ */ te(Et(ql())), ue = /* @__PURE__ */ te(
    !1
    // the corner's icon has opened into its words
  );
  const ne = /* @__PURE__ */ W(() => d() ?? u()), Y = /* @__PURE__ */ W(() => c().on ? p() ?? 0 : 0), re = /* @__PURE__ */ W(() => pu(s(), o())), ge = /* @__PURE__ */ W(() => mu(e(re), o())), pe = /* @__PURE__ */ W(() => k() && !g()), ke = (le, we) => `${vt(le)} ${le === 1 ? we : we + "s"}`, Me = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Fe = /* @__PURE__ */ W(() => s()?.sorts ?? []), ve = /* @__PURE__ */ W(() => e(Fe).flatMap((le, we) => we % 2 ? [] : [
    {
      name: Me[le.value] ?? le.label,
      ways: e(Fe).slice(we, we + 2)
    }
  ])), Ee = /* @__PURE__ */ W(() => e(ve).find(({ ways: le }) => le.some((we) => we.value === l()))), V = /* @__PURE__ */ W(() => e(Fe).find((le) => le.value === l())?.label ?? "");
  function fe(le) {
    w()(le.dimension, o()[le.dimension].filter((we) => we !== le.value));
  }
  function je(le, we) {
    Z = we.currentTarget;
    const { left: xe, width: X } = Z.getBoundingClientRect();
    y(ae, xe + X / 2), y(ce, e(ce) === le ? "" : le, !0);
  }
  function Ue(le) {
    le.key !== "Escape" || !e(ce) || (y(ce, ""), Z?.focus({ preventScroll: !0 }));
  }
  function Re() {
    e(ue) && de()(), y(ue, !e(ue));
  }
  Tt(() => {
    if (!e(ue)) return;
    const le = setTimeout(() => y(ue, !1), 5e3);
    return () => clearTimeout(le);
  });
  function Te(le) {
    le.target.closest(".out") || y(ue, !1), !(!e(ce) || le.target.closest(".popover, .pill")) && (le.preventDefault(), le.stopPropagation(), y(ce, ""));
  }
  Tt(() => {
    g()?.day, e(pe), y(ce, "");
  }), Tt(() => document.documentElement.style.setProperty("--rail", e(ce) ? "hidden" : "visible"));
  const Ge = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const le = document.documentElement.style, we = new ResizeObserver(() => le.setProperty("--header-h", `calc(${e(Se).offsetHeight}px - var(--header-top))`));
    we.observe(e(Se));
    for (const [xe, X] of Object.entries(Ge)) le.setProperty(xe, X);
    return () => {
      we.disconnect();
      for (const xe in Ge) le.removeProperty(xe);
    };
  });
  var Qe = Up();
  wt("keydown", Jt, Ue), wt("click", Jt, Te, !0);
  var et = Je(Qe), it = h(et);
  let pt;
  var Ne = h(it), We = m(it, 2), rt = h(We), st = m(We, 2);
  {
    var tt = (le) => {
      var we = Mp();
      let xe;
      var X = h(we);
      ys(X, { name: "out" }), q(() => {
        xe = He(we, 1, "out svelte-cmxzsd", null, xe, { open: e(ue) }), he(we, "aria-expanded", e(ue));
      }), J("click", we, Re), x(le, we);
    };
    Q(st, (le) => {
      de() && !g() && le(tt);
    });
  }
  var De = m(st, 2);
  {
    var ht = (le) => {
      var we = Tp();
      gt(we, 21, () => e(ge), (xe) => xe.dimension + " " + xe.value, (xe, X) => {
        var _e = Ep(), Ve = h(_e), nt = h(Ve);
        q(() => {
          he(_e, "aria-label", `Remove ${e(X).title ?? ""}: ${e(X).label ?? ""}`), H(nt, e(X).label);
        }), J("click", _e, () => fe(e(X))), x(xe, _e);
      }), x(le, we);
    };
    Q(De, (le) => {
      e(ge).length && !g() && le(ht);
    });
  }
  mn(et, (le) => y(Se, le), () => e(Se));
  var zt = m(et, 2);
  let Bt;
  var $ = h(zt);
  {
    var ie = (le) => {
      var we = Op(), xe = Je(we);
      _r(xe, () => "close", () => "Stop selecting", () => () => D()(!1));
      var X = m(xe, 2), _e = h(X);
      {
        var Ve = (qe) => {
          var Xe = Rp(), Ye = Je(Xe), ut = h(Ye), mt = m(Ye, 2);
          {
            var dt = (ft) => {
              var Nt = Ap(), It = h(Nt);
              q((Lt) => H(It, Lt), [() => ke(b().stacks, "stack")]), x(ft, Nt);
            };
            Q(mt, (ft) => {
              b().stacks && ft(dt);
            });
          }
          q((ft) => H(ut, ft), [() => ke(b().photos, "photo")]), x(qe, Xe);
        }, nt = (qe) => {
          var Xe = Pp();
          x(qe, Xe);
        };
        Q(_e, (qe) => {
          b().photos ? qe(Ve) : qe(nt, -1);
        });
      }
      var ot = m(X, 2);
      {
        var Ie = (qe) => {
          var Xe = Cp(), Ye = Je(Xe), ut = m(Ye, 2);
          {
            var mt = (dt) => {
              var ft = zp();
              q(() => ft.disabled = U()), J("click", ft, () => G()()), x(dt, ft);
            };
            Q(ut, (dt) => {
              G() && dt(mt);
            });
          }
          J("click", Ye, () => B()()), x(qe, Xe);
        };
        Q(ot, (qe) => {
          b().photos && qe(Ie);
        });
      }
      x(le, we);
    }, Oe = (le) => {
      var we = Lp(), xe = Je(we);
      _r(xe, () => "close", () => "Back to all photos", () => () => E()());
      var X = m(xe, 2);
      _r(X, () => "back", () => "Previous day", () => () => N()(g().previous), () => !g().previous);
      var _e = m(X, 2);
      _r(_e, () => "next", () => "Next day", () => () => N()(g().next), () => !g().next);
      var Ve = m(_e, 2);
      r(Ve), x(le, we);
    }, Pe = (le) => {
      var we = Np(), xe = Je(we);
      a(xe, () => "filters", () => "filter", () => "Filters", () => e(ge).length);
      var X = m(xe, 2);
      a(X, () => "sort", () => "sort", () => "Sort");
      var _e = m(X, 2);
      {
        var Ve = (Ie) => {
          a(Ie, () => "mix", () => "mix", () => "Style");
        };
        Q(_e, (Ie) => {
          T() && Ie(Ve);
        });
      }
      var nt = m(_e, 2);
      r(nt);
      var ot = m(nt, 2);
      _r(ot, () => "select", () => "Select", () => () => D()(!0)), x(le, we);
    };
    Q($, (le) => {
      e(pe) ? le(ie) : g() ? le(Oe, 1) : le(Pe, -1);
    });
  }
  nn(zt, (le) => an?.(le));
  var lt = m(zt, 2);
  {
    var ct = (le) => {
      ls(le, {
        label: "Filters",
        get from() {
          return e(ae);
        },
        children: (we, xe) => {
          var X = Dp(), _e = Je(X), Ve = m(h(_e), 2);
          {
            var nt = (qe) => {
              var Xe = Ip(), Ye = Je(Xe), ut = h(Ye), mt = m(Ye, 2);
              q((dt) => H(ut, dt), [
                () => e(ne) === null ? "" : ke(e(ne), "photo")
              ]), J("click", mt, () => F()()), x(qe, Xe);
            };
            Q(Ve, (qe) => {
              e(ge).length && qe(nt);
            });
          }
          var ot = m(_e, 2), Ie = h(ot);
          bu(Ie, {
            get dimensions() {
              return e(re);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), x(we, X);
        },
        $$slots: { default: !0 }
      });
    }, at = (le) => {
      ls(le, {
        label: "Sort",
        get from() {
          return e(ae);
        },
        children: (we, xe) => {
          var X = qp(), _e = m(Je(X), 2), Ve = h(_e);
          gt(Ve, 21, () => e(ve), (Xe) => Xe.name, (Xe, Ye) => {
            var ut = Fp();
            let mt;
            var dt = h(ut), ft = h(dt);
            q(() => {
              mt = He(ut, 1, "item svelte-cmxzsd", null, mt, { on: e(Ye) === e(Ee) }), he(ut, "aria-checked", e(Ye) === e(Ee)), H(ft, e(Ye).name);
            }), J("click", ut, () => e(Ye) !== e(Ee) && S()(e(Ye).ways[0].value)), x(Xe, ut);
          });
          var nt = m(Ve, 2);
          {
            var ot = (Xe) => {
              var Ye = jp(), ut = h(Ye);
              Ai(ut, () => "Order", () => e(Ee).ways, l, S), x(Xe, Ye);
            };
            Q(nt, (Xe) => {
              e(Ee) && Xe(ot);
            });
          }
          var Ie = m(nt, 2);
          {
            var qe = (Xe) => {
              var Ye = Bp(), ut = m(h(Ye), 2);
              Ai(ut, () => "Dates", () => Il, i, I), ta(3, Ye, () => vp, () => ({ duration: 200 })), x(Xe, Ye);
            };
            Q(Ie, (Xe) => {
              i() !== null && Xe(qe);
            });
          }
          x(we, X);
        },
        $$slots: { default: !0 }
      });
    }, K = (le) => {
      ls(le, {
        label: "Style",
        get from() {
          return e(ae);
        },
        children: (we, xe) => {
          var X = Hp(), _e = h(X);
          yu(_e, {
            get groups() {
              return T();
            },
            get mix() {
              return C();
            },
            get onmix() {
              return L();
            }
          }), x(we, X);
        },
        $$slots: { default: !0 }
      });
    }, ye = (le) => {
      ls(le, {
        label: "Stacks",
        get from() {
          return e(ae);
        },
        children: (we, xe) => {
          var X = Yp(), _e = h(X);
          {
            let Ve = /* @__PURE__ */ W(() => s()?.stacking), nt = /* @__PURE__ */ W(() => !v() && u() !== null && u() === d());
            xu(_e, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(Ve);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(nt);
              },
              get onstack() {
                return P();
              }
            });
          }
          x(we, X);
        },
        $$slots: { default: !0 }
      });
    }, Le = (le) => {
      ls(le, {
        label: "Zoom",
        get from() {
          return e(ae);
        },
        slim: !0,
        children: (we, xe) => {
          bp(we, {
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
    Q(lt, (le) => {
      e(ce) === "filters" ? le(ct) : e(ce) === "sort" ? le(at, 1) : e(ce) === "mix" && T() ? le(K, 2) : e(ce) === "stacks" ? le(ye, 3) : e(ce) === "zoom" && le(Le, 4);
    });
  }
  q(
    (le, we) => {
      he(it, "aria-busy", v()), pt = He(it, 1, "svelte-cmxzsd", null, pt, { loading: v() }), H(Ne, le), H(rt, we), Bt = He(zt, 1, "glass pill svelte-cmxzsd", null, Bt, { picking: e(pe) });
    },
    [
      () => g() ? Sa(g().day, "short") : e(ne) === null ? "Photos" : ke(e(ne), "photo"),
      () => [
        g() ? e(ne) !== null && ke(e(ne), "photo") : e(V),
        e(Y) > 0 && ke(e(Y), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(t, Qe), xt();
}
At(["click"]);
const Kp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ri = "That photo is no longer in the library.", Pi = "The file for that photo is not where it should be.", Gp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ri,
  "/api/reveal 404": Ri,
  "/api/reveal 403": Pi,
  "/api/reveal 409": Pi
};
function Vp(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Kp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Gp[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Xp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function Zp(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: l = Xp } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var p = Jp(t), v = t.clientWidth / a.width / p, g = t.clientHeight / a.height / p, k = n.left + n.width * u, b = n.top + n.height * d, w = a.left + a.width * u, S = a.top + a.height * d, T = (k - w) * v, C = (b - S) * g, L = n.width / a.width, I = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(T * T + C * C)) : o,
    easing: l,
    css: (P, z) => {
      var F = z * T, N = z * C, E = P + z * L, D = P + z * I;
      return `transform: ${c} translate(${F}px, ${N}px) scale(${E}, ${D});`;
    }
  };
}
function Jp(t) {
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
function Qp(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function $p(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function e1(t) {
  return { action: "remove", photos: [t.s] };
}
function t1(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function n1(t) {
  return t?.endsWith("-alone") ?? !1;
}
const a1 = 25;
function zi(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Po(o) * a;
    s + tn + l > n && (r.push([]), s = -tn), r.at(-1).push(l), s += tn + l;
  }
  return r;
}
function Ci(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(Po)));
  const o = (d) => {
    const p = zi(t, n, d).length;
    return p * d + tn * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < a1 && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = zi(t, n, r), i = (d) => d.reduce((p, v) => p + v, 0) + tn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - tn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let v = c;
    return d.map((g) => {
      const k = {
        x: Math.round(v),
        y: Math.round(u + p * (r + tn)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return v += g + tn, k;
    });
  });
}
function Oi(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function r1(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Go = (t) => {
  var n = s1();
  x(t, n);
};
var s1 = /* @__PURE__ */ An('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), o1 = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), l1 = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), i1 = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), c1 = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), u1 = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), d1 = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), f1 = /* @__PURE__ */ R("<div><!> <!></div>"), h1 = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), v1 = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), g1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), p1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), m1 = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), b1 = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function _1(t, n) {
  yt(n, !0);
  const a = (me, Be = Pt, $e = Pt, _t = Pt) => {
    var Gt = o1(), Ut = Je(Gt), qt = m(Ut, 2);
    let Ht;
    q(
      (hn, Rn, Kn) => {
        he(Ut, "src", hn), he(Ut, "decoding", sn && !_t() ? "async" : "sync"), he(qt, "src", Rn), he(qt, "decoding", e(Z) >= 0 ? "sync" : "async"), Ht = He(qt, 1, "svelte-5g1i2z", null, Ht, Kn);
      },
      [
        () => Sr(Be().s),
        () => uo(Be().s, Math.max($e().w, $e().h) * devicePixelRatio),
        () => ({ loaded: e(G).has(Be().id) })
      ]
    ), wt("load", qt, () => y(G, new Set(e(G)).add(Be().id), !0)), x(me, Gt);
  };
  let r = oe(n, "frames", 19, () => []), s = oe(n, "cover", 3, null), o = oe(n, "origin", 3, null), l = oe(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(n, "caption", 3, async () => null), c = oe(n, "onsameday", 3, null), u = oe(n, "name", 3, null), d = oe(n, "onfix", 3, () => {
  }), p = oe(n, "fixing", 3, !1), v = oe(n, "still", 3, !1), g = oe(n, "back", 3, !1), k = oe(n, "forward", 3, !1), b = oe(n, "onstep", 3, () => {
  }), w = oe(n, "onreveal", 3, null), S = oe(n, "onclose", 3, () => {
  }), T = /* @__PURE__ */ te(Et(document.documentElement.clientWidth)), C = /* @__PURE__ */ te(Et(document.documentElement.clientHeight));
  const L = 84, I = 44, P = /* @__PURE__ */ W(() => e(T) < 640), z = /* @__PURE__ */ W(() => e(P) ? 64 : 28), F = /* @__PURE__ */ W(() => e(P) ? 12 : 72), N = /* @__PURE__ */ W(() => r().length > 1), E = /* @__PURE__ */ W(() => e(N) ? `${r().length} photos in this stack` : "One photo"), D = /* @__PURE__ */ W(() => r().findIndex((me) => me.id === s()));
  let B = /* @__PURE__ */ te(null), G = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Set()));
  const U = /* @__PURE__ */ W(() => Math.max(0, e(T) - e(F) * 2)), de = /* @__PURE__ */ W(() => Math.max(0, e(C) - e(z) - L)), ce = /* @__PURE__ */ W(() => Ci(r(), e(U), e(de)));
  let ae = /* @__PURE__ */ te(null);
  const Z = /* @__PURE__ */ W(() => r1(r(), e(ae))), Se = /* @__PURE__ */ W(() => e(ce).map((me, Be) => Be === e(Z) ? Ci([r()[Be]], e(U), e(de))[0] : me)), se = /* @__PURE__ */ W(() => e(Z) >= 0 ? `${e(Z) + 1} of ${r().length}` : `${r().length} photos`), ue = /* @__PURE__ */ W(() => r()[e(Z) >= 0 ? e(Z) : Math.max(0, e(D))]);
  function ne(me, Be, $e) {
    const _t = me.id === s() || $e === e(Z) ? o() : l().get(me.id);
    return _t ? Oi(
      {
        x: _t.left - e(F),
        y: _t.top - e(re) - e(z),
        w: _t.width,
        h: _t.height
      },
      Be
    ) : null;
  }
  let Y = window.scrollY, re = /* @__PURE__ */ te(0);
  Tt(() => {
    o(), Y = window.scrollY;
  });
  let ge = /* @__PURE__ */ te(null);
  const pe = /* @__PURE__ */ W(() => e(ue)?.id);
  Tt(() => {
    const me = e(pe);
    let Be = !0;
    const $e = setTimeout(
      async () => {
        const _t = await i()(me);
        Be && y(ge, _t, !0);
      },
      90
    );
    return () => {
      Be = !1, clearTimeout($e);
    };
  });
  const ke = 220, Me = 110, Fe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ve = /* @__PURE__ */ te(null), Ee = null, V = 0;
  const fe = (me) => e(B)?.querySelectorAll(".frame")[me];
  function je() {
    Ee?.cancel(), Ee = null, y(ve, null);
  }
  async function Ue(me, Be) {
    const $e = e(B).querySelector(".frames").getBoundingClientRect(), _t = fe(me).getBoundingClientRect();
    if (je(), y(ae, Be, !0), Fe() || (y(ve, r()[me].id, !0), await Ha(), !e(
      B
      // closed meanwhile
    ))) return;
    const Gt = {
      x: _t.left - $e.left,
      y: _t.top - $e.top,
      w: _t.width,
      h: _t.height
    }, Ut = fe(me)?.animate({ transform: [Oi(Gt, e(Se)[me]) ?? "none", "none"] }, {
      duration: ke,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ut) return je();
    Ee = Ut, Ut.onfinish = () => Ee === Ut && je();
  }
  let Re = !1;
  function Te(me, Be) {
    e(rt) || (Re = Be, Ue(me, { id: r()[me].id, at: me }), e(B).focus({ preventScroll: !0 }));
  }
  async function Ge() {
    const me = e(Z);
    await Ue(me, null), Re && e(B) && fe(me)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Qe(me) {
    const Be = e(Z) + me;
    Be < 0 || Be >= r().length || (je(), y(ae, { id: r()[Be].id, at: Be }, !0));
  }
  Tt(() => {
    e(Z), r().length < 2 && y(ae, null), Ha().then(() => {
      document.activeElement === document.body && e(B)?.focus({ preventScroll: !0 });
    });
  });
  const et = 1600;
  let it = /* @__PURE__ */ te(!1), pt = 0;
  function Ne() {
    y(it, !1), clearTimeout(pt), pt = setTimeout(() => y(it, !0), et);
  }
  const We = 220;
  let rt = /* @__PURE__ */ te(!1), st = 0;
  function tt() {
    e(rt) || (je(), y(re, window.scrollY - Y), y(rt, !0), st = setTimeout(S(), We));
  }
  function De(me, Be = !1) {
    if (e(rt)) return;
    if (e(Z) < 0) {
      b()(me, Be);
      return;
    }
    const $e = performance.now();
    Be && $e - V < Me || (V = $e, Qe(me));
  }
  function ht(me) {
    const Be = [...e(B).querySelectorAll("button:not(:disabled)")].filter((Gt) => Gt.checkVisibility({ visibilityProperty: !0 })), $e = Be.indexOf(document.activeElement), _t = $e >= 0 || document.activeElement === e(B);
    (me.shiftKey ? $e > 0 : _t && $e < Be.length - 1) || (me.preventDefault(), Be.at(me.shiftKey ? -1 : 0)?.focus());
  }
  function zt(me) {
    if (!(me.altKey || me.ctrlKey || me.metaKey)) {
      if (me.key === "Tab") {
        ht(me);
        return;
      }
      if (me.key === "Escape") {
        e(Z) >= 0 && !e(rt) ? Ge() : tt();
        return;
      }
      if ((me.key === "Enter" || me.key === " ") && me.target === e(B)) {
        if (me.preventDefault(), me.repeat || !e(N)) return;
        e(Z) >= 0 ? Ge() : Te(Math.max(0, e(D)), !1);
        return;
      }
      me.key !== "ArrowLeft" && me.key !== "ArrowRight" || (me.preventDefault(), De(me.key === "ArrowLeft" ? -1 : 1, me.repeat));
    }
  }
  function Bt(me) {
    me.button !== 0 || !e(B).contains(me.target) || me.target.closest(".frame, .lane, .actions") || tt();
  }
  cn(() => (e(B)?.focus(), Ne(), () => {
    Ee?.cancel(), clearTimeout(pt), clearTimeout(st);
  }));
  var $ = b1();
  wt("keydown", Jt, zt), wt("pointerdown", Jt, Bt), wt("pointermove", Jt, Ne);
  let ie;
  Ct($, "", {}, { "--leave": "220ms" });
  var Oe = h($);
  let Pe, lt;
  gt(Oe, 31, r, (me) => me.id, (me, Be, $e) => {
    var _t = f1();
    let Gt, Ut;
    var qt = h(_t);
    {
      var Ht = (bn) => {
        var vn = l1(), na = h(vn);
        a(na, () => e(Be), () => e(Se)[e($e)], () => e($e) === e(D)), q(() => he(vn, "aria-label", e($e) === e(Z) ? "Back to the whole stack" : `Enlarge photo ${e($e) + 1} of ${r().length}${e($e) === e(D) ? ", the cover" : ""}`)), J("click", vn, (aa) => e($e) === e(Z) ? Ge() : Te(e($e), aa.detail === 0)), x(bn, vn);
      }, hn = (bn) => {
        var vn = i1(), na = h(vn);
        a(na, () => e(Be), () => e(Se)[e($e)], () => !0), x(bn, vn);
      };
      Q(qt, (bn) => {
        e(N) ? bn(Ht) : bn(hn, -1);
      });
    }
    var Rn = m(qt, 2);
    {
      var Kn = (bn) => {
        var vn = d1();
        let na;
        var aa = h(vn);
        {
          var Pa = (Gn) => {
            var Sn = c1(), ze = h(Sn);
            Go(ze), x(Gn, Sn);
          }, kn = (Gn) => {
            var Sn = u1(), ze = h(Sn);
            Go(ze), J("click", Sn, () => d()("cover", e(Be))), x(Gn, Sn);
          };
          Q(aa, (Gn) => {
            e($e) === e(D) ? Gn(Pa) : Gn(kn, -1);
          });
        }
        var Ua = m(aa, 2);
        q(() => na = He(vn, 1, "tools svelte-5g1i2z", null, na, {
          small: e(Se)[e($e)].w < 264,
          tiny: e(Se)[e($e)].w < 130
        })), J("click", Ua, () => d()("remove", e(Be))), x(bn, vn);
      };
      Q(Rn, (bn) => {
        e(N) && u() && bn(Kn);
      });
    }
    q(
      (bn, vn) => {
        Gt = He(_t, 1, "frame svelte-5g1i2z", null, Gt, bn), Ut = Ct(_t, "", Ut, vn);
      },
      [
        () => ({
          cover: e($e) === e(D),
          large: e($e) === e(Z),
          top: e(Be).id === e(ve),
          flies: e($e) === e(D) || l().has(e(Be).id) || e(rt) && e($e) === e(Z)
        }),
        () => ({
          left: `${e(Se)[e($e)].x ?? ""}px`,
          top: `${e(Se)[e($e)].y ?? ""}px`,
          width: `${e(Se)[e($e)].w ?? ""}px`,
          height: `${e(Se)[e($e)].h ?? ""}px`,
          "--flight": ne(e(Be), e(Se)[e($e)], e($e))
        })
      ]
    ), bf(_t, () => Zp, () => ({ duration: e(Z) >= 0 || Fe() ? 0 : 220 })), x(me, _t);
  });
  var ct = m(Oe, 2);
  let at;
  var K = h(ct);
  {
    var ye = (me) => {
      var Be = h1(), $e = h(Be);
      q(() => H($e, e(se))), x(me, Be);
    };
    Q(K, (me) => {
      e(N) && me(ye);
    });
  }
  var Le = m(K, 2), le = h(Le), we = m(Le, 2);
  {
    var xe = (me) => {
      var Be = v1(), $e = Je(Be);
      let _t;
      var Gt = h($e);
      Go(Gt);
      var Ut = m(Gt, 1, !0), qt = m($e, 2), Ht = h(qt);
      q(() => {
        _t = He($e, 1, "crown svelte-5g1i2z", null, _t, { on: e(Z) === e(D) }), he($e, "aria-disabled", e(Z) === e(D)), H(Ut, e(Z) === e(D) ? "Cover" : "Make cover"), H(Ht, e(P) ? "Take out" : "Take out of stack");
      }), J("click", $e, () => e(Z) !== e(D) && d()("cover", e(ue))), J("click", qt, () => d()("remove", e(ue))), x(me, Be);
    }, X = (me) => {
      var Be = g1(), $e = m(h(Be)), _t = h($e);
      q(
        (Gt) => {
          Be.disabled = !e(ge)?.day, H(_t, Gt);
        },
        [() => e(ge)?.day ? vt(e(ge).count) : ""]
      ), J("click", Be, () => c()(s())), x(me, Be);
    };
    Q(we, (me) => {
      e(Z) >= 0 && u() ? me(xe) : c() && me(X, 1);
    });
  }
  var _e = m(we, 2);
  {
    var Ve = (me) => {
      var Be = p1();
      q(() => he(Be, "title", e(N) && e(Z) < 0 ? "Show the cover in its folder" : null)), J("click", Be, () => w()(e(ue))), x(me, Be);
    };
    Q(_e, (me) => {
      w() && !(e(P) && e(Z) >= 0) && me(Ve);
    });
  }
  var nt = m(_e, 2);
  {
    var ot = (me) => {
      var Be = m1(), $e = h(Be);
      q(() => H($e, e(N) ? "Reset stack" : "Put back in stack")), J("click", Be, () => d()("reset")), x(me, Be);
    }, Ie = /* @__PURE__ */ W(() => e(Z) < 0 && u() && (e(N) || n1(u())));
    Q(nt, (me) => {
      e(Ie) && me(ot);
    });
  }
  nn(ct, (me) => an?.(me));
  var qe = m(ct, 2);
  let Xe, Ye;
  var ut = h(qe);
  nn(ut, (me) => an?.(me));
  var mt = m(qe, 2);
  let dt, ft;
  var Nt = h(mt);
  nn(Nt, (me) => an?.(me));
  var It = m(mt, 2);
  let Lt;
  var Ft = h(It);
  nn(Ft, (me) => an?.(me)), mn($, (me) => y(B, me), () => e(B)), q(
    (me) => {
      ie = He($, 1, "glass pane svelte-5g1i2z", null, ie, {
        resting: e(it),
        leaving: e(rt),
        still: v(),
        fixing: p()
      }), he($, "aria-label", e(E)), Pe = He(Oe, 1, "frames svelte-5g1i2z", null, Pe, { one: e(Z) >= 0, moving: e(ve) !== null }), lt = Ct(Oe, "", lt, { inset: `${e(z) ?? ""}px ${e(F) ?? ""}px 84px` }), at = He(ct, 1, "glass actions svelte-5g1i2z", null, at, { narrow: e(P) }), H(le, me), Xe = He(qe, 1, "lane svelte-5g1i2z", null, Xe, { narrow: e(P) }), Ye = Ct(qe, "", Ye, {
        width: "44px",
        left: `${(e(P) ? e(F) : (e(F) - I) / 2) ?? ""}px`
      }), he(ut, "title", `${e(Z) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(ut, "aria-label", e(Z) >= 0 ? "Previous in this stack" : "Previous"), ut.disabled = e(Z) >= 0 ? e(Z) === 0 : !g(), dt = He(mt, 1, "lane svelte-5g1i2z", null, dt, { narrow: e(P) }), ft = Ct(mt, "", ft, {
        width: "44px",
        right: `${(e(P) ? e(F) : (e(F) - I) / 2) ?? ""}px`
      }), he(Nt, "title", `${e(Z) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(Nt, "aria-label", e(Z) >= 0 ? "Next in this stack" : "Next"), Nt.disabled = e(Z) >= 0 ? e(Z) === r().length - 1 : !k(), Lt = Ct(It, "", Lt, {
        width: "44px",
        right: `${(e(P) ? e(F) : (e(F) - I) / 2) ?? ""}px`
      }), he(Ft, "title", e(Z) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ge)?.day ? Sa(e(ge).day, e(P) ? "short" : "long") : ""
    ]
  ), J("click", ut, () => De(-1)), J("click", Nt, () => De(1)), J("click", Ft, tt), Ya($, "clientWidth", (me) => y(T, me)), Ya($, "clientHeight", (me) => y(C, me)), x(t, $), xt();
}
At(["click"]);
var w1 = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), y1 = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), x1 = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), k1 = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function S1(t, n) {
  yt(n, !0);
  let a = /* @__PURE__ */ te(null), r = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
  async function o() {
    y(r, !0), y(s, null);
    try {
      y(a, await Ot.probe(), !0);
    } catch (v) {
      y(s, String(v), !0);
    } finally {
      y(r, !1);
    }
  }
  var l = k1(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (v) => {
      var g = w1(), k = h(g);
      q(() => H(k, e(s))), x(v, g);
    }, p = (v) => {
      var g = Ln(), k = Je(g);
      {
        var b = (S) => {
          var T = y1(), C = h(T);
          q(
            (L) => H(C, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${L ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), x(S, T);
        }, w = (S) => {
          var T = x1(), C = h(T), L = h(C), I = m(C, 2), P = h(I);
          q(
            (z) => {
              H(L, z), H(P, e(a).command);
            },
            [() => vt(e(a).worklist)]
          ), x(S, T);
        };
        Q(k, (S) => {
          e(a).worklist === 0 ? S(b) : S(w, -1);
        });
      }
      x(v, g);
    };
    Q(u, (v) => {
      e(s) ? v(d) : e(a) && v(p, 1);
    });
  }
  q(() => {
    i.disabled = e(r), H(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), x(t, l), xt();
}
At(["click"]);
var M1 = /* @__PURE__ */ R("<button> </button>"), E1 = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), T1 = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), A1 = /* @__PURE__ */ An('<path d="m3 8.5 3.2 3L13 4.5"></path>'), R1 = /* @__PURE__ */ An('<path d="m4 4 8 8M12 4l-8 8"></path>'), P1 = /* @__PURE__ */ An('<circle cx="8" cy="8"></circle>'), z1 = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), C1 = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), O1 = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), L1 = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function N1(t, n) {
  yt(n, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ W(() => e(r)?.state === "running"), u = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((Y) => Y.state === "failed"));
  Tt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const Y = await Ot.rebuildStatus();
      y(r, Y, !0), y(o, null), Y.state === "done" && Y.started_at !== e(i) && (y(i, Y.started_at, !0), n.oncomplete?.());
    } catch (Y) {
      y(o, String(Y), !0);
    }
  }
  cn(() => {
    p();
  }), Tt(() => {
    if (!e(c)) return;
    const Y = setInterval(p, 700);
    return () => clearInterval(Y);
  });
  async function v() {
    y(s, !0), y(o, null);
    try {
      y(r, await Ot.rebuild(), !0);
    } catch (Y) {
      y(o, String(Y), !0);
    }
  }
  var g = L1(), k = Je(g), b = h(k), w = h(b), S = m(b, 2);
  {
    var T = (Y) => {
      var re = M1();
      let ge;
      var pe = h(re);
      q(() => {
        ge = He(re, 1, "link svelte-1xjbga", null, ge, { bad: e(r).state === "failed" }), H(pe, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", re, () => y(s, !0)), x(Y, re);
    };
    Q(S, (Y) => {
      e(r) && e(r).state !== "idle" && Y(T);
    });
  }
  var C = m(k, 2), L = h(C), I = h(L), P = h(I), z = m(I, 2);
  {
    var F = (Y) => {
      var re = E1(), ge = h(re);
      q(() => H(ge, e(o))), x(Y, re);
    };
    Q(z, (Y) => {
      e(o) && Y(F);
    });
  }
  var N = m(z, 2), E = h(N);
  {
    var D = (Y) => {
      var re = Kt();
      q(() => H(re, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(Y, re);
    }, B = (Y) => {
      var re = Kt("The grid now matches your rules.");
      x(Y, re);
    }, G = (Y) => {
      var re = Kt("This can take a few minutes. You can close this and it carries on.");
      x(Y, re);
    };
    Q(E, (Y) => {
      e(r)?.state === "failed" ? Y(D) : e(r)?.state === "done" ? Y(B, 1) : e(c) && Y(G, 2);
    });
  }
  var U = m(N, 2);
  {
    var de = (Y) => {
      var re = T1(), ge = h(re);
      q(() => H(ge, e(r).error)), x(Y, re);
    };
    Q(U, (Y) => {
      e(r)?.state === "failed" && Y(de);
    });
  }
  var ce = m(U, 2);
  gt(ce, 21, () => e(r)?.steps ?? [], Zn, (Y, re) => {
    var ge = C1(), pe = h(ge), ke = h(pe), Me = h(ke);
    {
      var Fe = (et) => {
        var it = A1();
        x(et, it);
      }, ve = (et) => {
        var it = R1();
        x(et, it);
      }, Ee = (et) => {
        var it = P1();
        q(() => he(it, "r", e(re).state === "running" ? 4 : 2)), x(et, it);
      };
      Q(Me, (et) => {
        e(re).state === "done" ? et(Fe) : e(re).state === "failed" ? et(ve, 1) : et(Ee, -1);
      });
    }
    var V = m(pe, 2), fe = h(V), je = m(fe), Ue = h(je), Re = m(V, 2), Te = h(Re), Ge = m(Re, 2);
    {
      var Qe = (et) => {
        var it = z1(), pt = m(h(it), 2), Ne = h(pt);
        q(
          (We) => {
            it.open = e(re).state === "failed", H(Ne, We);
          },
          [() => e(re).log.join(`
`)]
        ), x(et, it);
      };
      Q(Ge, (et) => {
        e(re).log.length && et(Qe);
      });
    }
    q(() => {
      He(ge, 1, Eo(e(re).state), "svelte-1xjbga"), H(fe, a[e(re).name] ?? e(re).name), H(Ue, `, ${e(re).state ?? ""}`), H(Te, e(re).seconds === null ? "" : e(re).seconds + " s");
    }), x(Y, ge);
  });
  var ae = m(ce, 2);
  {
    var Z = (Y) => {
      var re = O1(), ge = m(h(re), 6), pe = h(ge);
      q(() => H(pe, `python -m photolib.restore_state ${e(u) ?? ""}`)), x(Y, re);
    };
    Q(ae, (Y) => {
      e(u) && Y(Z);
    });
  }
  var Se = m(ae, 2), se = h(Se), ue = h(se), ne = m(se, 2);
  Ml(ne), mn(C, (Y) => y(l, Y), () => e(l)), q(() => {
    b.disabled = e(c), H(w, e(c) ? "Applying…" : "Apply to grid"), H(P, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), H(ue, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", b, v), wt("close", C, () => y(s, !1)), J("click", C, (Y) => Y.target === e(l) && y(s, !1)), J("click", ne, () => y(s, !1)), x(t, g), xt();
}
At(["click"]);
var I1 = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Li = /* @__PURE__ */ R("<option> </option>"), D1 = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), F1 = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function j1(t, n) {
  yt(n, !0);
  let a = oe(n, "candidate", 3, null), r = oe(n, "saving", 3, !1), s = oe(n, "counts", 3, null), o = oe(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const L = s().candidate_excluded_paths - s().excluded_paths, I = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!L) return "Changes nothing with your current rules.";
    const P = `${vt(Math.abs(L))} ${Math.abs(L) === 1 ? "file" : "files"} (${I})`;
    return L > 0 ? `Excludes ${P} more.` : `Brings back ${P}.`;
  });
  function b(L, I) {
    const P = { ...a(), [L]: I };
    if (L === "column") {
      const z = i[I] ?? ["="];
      z.includes(P.op) || (P.op = z[0]), P.value = d.has(I) ? 0 : "";
    }
    L === "op" && I === "is null" && (P.value = null), L === "value" && d.has(P.column) && (P.value = Number(I) || 0), n.onedit(P);
  }
  var w = Ln(), S = Je(w);
  {
    var T = (L) => {
      var I = I1(), P = h(I), z = h(P), F = m(P, 2);
      q((N) => H(z, `Showing ${N ?? ""}.`), [() => go(a()).toLowerCase()]), J("click", F, function(...N) {
        n.onclear?.apply(this, N);
      }), x(L, I);
    }, C = (L) => {
      var I = F1(), P = h(I), z = h(P), F = h(z);
      F.value = F.__value = "exclude";
      var N = m(F);
      N.value = N.__value = "include";
      var E;
      Ys(z);
      var D = m(z, 2);
      gt(D, 21, () => l, Zn, (ve, Ee) => {
        var V = Li(), fe = h(V), je = {};
        q(() => {
          H(fe, c[e(Ee)]), je !== (je = e(Ee)) && (V.value = (V.__value = e(Ee)) ?? "");
        }), x(ve, V);
      });
      var B;
      Ys(D);
      var G = m(D, 2);
      gt(G, 21, () => e(p), Zn, (ve, Ee) => {
        var V = Li(), fe = h(V), je = {};
        q(() => {
          H(fe, u[e(Ee)]), je !== (je = e(Ee)) && (V.value = (V.__value = e(Ee)) ?? "");
        }), x(ve, V);
      });
      var U;
      Ys(G);
      var de = m(G, 2);
      {
        var ce = (ve) => {
          var Ee = D1();
          q(() => wa(Ee, a().value ?? "")), J("input", Ee, (V) => b("value", V.currentTarget.value)), x(ve, Ee);
        };
        Q(de, (ve) => {
          e(v) && ve(ce);
        });
      }
      var ae = m(de, 2), Z = h(ae);
      Z.value = Z.__value = "end";
      var Se = m(Z);
      Se.value = Se.__value = "0";
      var se;
      Ys(ae);
      var ue = m(P, 2), ne = h(ue), Y = h(ne), re = h(Y), ge = m(Y, 2), pe = h(ge), ke = m(ne, 2), Me = h(ke), Fe = m(ke, 2);
      q(
        (ve, Ee, V) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", ds(z, a().decision ?? "exclude")), B !== (B = a().column) && (D.value = (D.__value = a().column) ?? "", ds(D, a().column)), U !== (U = a().op) && (G.value = (G.__value = a().op) ?? "", ds(G, a().op)), se !== (se = ve) && (ae.value = (ae.__value = ve) ?? "", ds(ae, ve)), H(re, e(k)), he(ge, "title", Ee), H(pe, V), ke.disabled = r(), H(Me, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => jv(a()),
          () => go(a())
        ]
      ), J("change", z, (ve) => b("decision", ve.currentTarget.value)), J("change", D, (ve) => b("column", ve.currentTarget.value)), J("change", G, (ve) => b("op", ve.currentTarget.value)), J("change", ae, (ve) => b("at", ve.currentTarget.value)), J("click", ke, function(...ve) {
        n.onconfirm?.apply(this, ve);
      }), J("click", Fe, function(...ve) {
        n.onclear?.apply(this, ve);
      }), x(L, I);
    };
    Q(S, (L) => {
      a() && n.screen.rule === !1 ? L(T) : a() && L(C, 1);
    });
  }
  x(t, w), xt();
}
At(["click", "change", "input"]);
var B1 = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), q1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), H1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Y1 = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function U1(t, n) {
  yt(n, !0);
  let a = oe(n, "rules", 19, () => []), r = oe(n, "unmatched", 3, null), s = oe(n, "busy", 3, !1);
  var o = Y1(), l = h(o), i = m(h(l));
  {
    var c = (b) => {
      var w = B1(), S = h(w);
      q(() => H(S, a().length)), x(b, w);
    };
    Q(i, (b) => {
      a().length && b(c);
    });
  }
  var u = m(l, 2), d = h(u), p = m(u, 2), v = h(p);
  gt(v, 19, a, (b) => b.id, (b, w, S) => {
    var T = q1(), C = h(T), L = h(C), I = m(C, 2), P = h(I), z = m(I, 2);
    let F;
    var N = h(z), E = m(z, 2), D = h(E), B = m(E, 2), G = h(B), U = m(G, 2), de = m(U, 2);
    q(
      (ce, ae, Z) => {
        H(L, e(S) + 1), he(I, "title", e(w).predicate), H(P, ce), F = He(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(w).decision === "exclude" }), H(N, e(w).decision === "exclude" ? "Exclude" : "Keep"), H(D, `${ae ?? ""} files · ${Z ?? ""}`), G.disabled = s() || e(S) === 0, he(G, "aria-label", `Move rule ${e(S) + 1} up`), U.disabled = s() || e(S) === a().length - 1, he(U, "aria-label", `Move rule ${e(S) + 1} down`), de.disabled = s(), he(de, "aria-label", `Delete rule ${e(S) + 1}`);
      },
      [
        () => go(e(w).term),
        () => vt(e(w).paths),
        () => In(e(w).bytes)
      ]
    ), J("click", G, () => n.onmove(e(w), e(S) - 1)), J("click", U, () => n.onmove(e(w), e(S) + 1)), J("click", de, () => n.ondelete(e(w))), x(b, T);
  });
  var g = m(v, 2);
  {
    var k = (b) => {
      var w = H1(), S = m(h(w), 6), T = h(S);
      q((C, L) => H(T, `${C ?? ""} files · ${L ?? ""}`), [
        () => vt(r().paths),
        () => In(r().bytes)
      ]), x(b, w);
    };
    Q(g, (b) => {
      r() && b(k);
    });
  }
  q(() => H(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(t, o), xt();
}
At(["click"]);
function bo(t) {
  return t.k ?? t.s;
}
function wr(t) {
  const n = t.m ?? [t];
  return {
    key: bo(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function W1(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || K1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function K1(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Ni(t, n) {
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
function G1(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function V1(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ru(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Ru(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function X1(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return V1(t) + `
` + a;
}
function Z1() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, p, v = null, g = !1, k = qr) {
      (!(u === r && d === s && v === o && g === l && k === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = v, l = g, i = k), t = c, !(r <= 0) && (a = to(n, t, a, r, p, s, o, l, i));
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
    rowOf: (c) => n[Pu(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = gn(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, p) => J1({ rows: n, items: t, width: r, look: s }, c, u, d, p)
  };
}
function Pu(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function J1({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Pu(t, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, w(t[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, w(t[d].top + l));
  else return null;
  const v = Ma(t[d], n, a, r)[s - t[d].from], g = i ?? v.x + v.w / 2;
  if (p < 0 || p >= t.length) return { at: s, goal: g };
  const k = (S) => Math.max(S.x - g, g - S.x - S.w, 0);
  return { at: Ma(t[p], n, a, r).reduce(
    (S, T) => k(T) < k(S) ? T : S
  ).index, goal: g };
  function w(S) {
    return gn(t, S, S)[0];
  }
}
function Q1(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: b, top: w }, S) => {
    if (!b) return;
    const T = b.slice(0, 4);
    s.at(-1)?.year !== T && s.push({ year: T, held: [] }), s.at(-1).held.push({ day: b, top: w, end: Math.max(w, Math.min(n, t[S + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const p = d ? s.find((b) => b.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((b) => {
    const w = { year: b.year, y: g, tall: u + (b === p ? 12 * c : 0), slots: Array(12).fill(null) }, S = b === p ? c : Math.max(0, u - c) / 12;
    for (const T of b.held) {
      const C = Number(T.day.slice(5, 7)) - 1, L = l ? 11 - C : C;
      w.slots[L] = { ...T, y: g + c + L * S, tall: S };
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
var $1 = /* @__PURE__ */ R("<b> </b>"), em = /* @__PURE__ */ R("<div><span> </span> <!></div>"), tm = /* @__PURE__ */ R('<div role="presentation" aria-hidden="true"></div>');
function nm(t, n) {
  yt(n, !0);
  let a = oe(n, "months", 19, () => []), r = oe(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ te(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ te(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ te(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ te(
    null
    // the year that is open
  );
  const p = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ W(() => Q1(a(), e(p), e(l), e(d))), g = /* @__PURE__ */ W(() => e(v).rungs), k = /* @__PURE__ */ W(() => e(i) === null || !e(g).length ? null : Xo(e(v), e(i))), b = /* @__PURE__ */ W(() => {
    const D = Array.from({ length: 12 }, (B, G) => jf(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? D.reverse() : D;
  });
  Tt(() => {
    const D = e(o)?.slice(0, 4);
    if (e(c) || !D) return;
    const B = setTimeout(() => y(d, D, !0), s);
    return () => clearTimeout(B);
  });
  let w = null;
  Tt(() => {
    r() || !a().length || (w = null, en(T));
  });
  function S({ day: D, top: B }) {
    window.scrollTo(0, B), w = { day: D, y: window.scrollY }, T();
  }
  function T() {
    w?.y !== window.scrollY && (w = null);
    const D = w ? w.day : n.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && y(o, D, !0), e(o) && y(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), cn(() => (window.addEventListener("scroll", T, { passive: !0 }), () => window.removeEventListener("scroll", T)));
  const C = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function L(D) {
    D.button !== 0 || !e(g).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), y(c, !0), y(i, C(D), !0), S(Xo(e(v), e(i))));
  }
  function I(D) {
    const B = e(i);
    y(i, C(D), !0), e(c) && e(i) !== B && S(Xo(e(v), e(i)));
  }
  function P(D) {
    y(c, !1), y(i, null), D.pointerType !== "mouse" && y(u, !1);
  }
  function z() {
    e(c) || (y(u, !1), y(i, null));
  }
  var F = tm();
  let N, E;
  gt(F, 21, () => a().length > 1 ? e(g) : [], (D) => D.year, (D, B) => {
    const G = /* @__PURE__ */ W(() => e(o)?.startsWith(e(B).year));
    var U = em();
    let de, ce;
    var ae = h(U);
    let Z;
    var Se = h(ae), se = m(ae, 2);
    gt(se, 17, () => e(B).slots, Zn, (ue, ne, Y) => {
      var re = $1();
      let ge;
      Ct(re, "", {}, { "--slot": Y + 1 });
      var pe = h(re);
      q(
        (ke) => {
          ge = He(re, 1, "svelte-13u5rpl", null, ge, ke), H(pe, e(ne) ? e(b)[Y] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(G) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(k)?.day
          })
        ]
      ), x(ue, re);
    }), q(
      (ue, ne) => {
        de = He(U, 1, "rung svelte-13u5rpl", null, de, { open: e(v).named && e(B).year === e(d) }), ce = Ct(U, "", ce, { "--y": `${e(B).y ?? ""}px` }), Z = He(ae, 1, "svelte-13u5rpl", null, Z, ue), H(Se, ne);
      },
      [
        () => ({
          here: e(G),
          aim: e(k)?.day.startsWith(e(B).year)
        }),
        () => e(B).year.slice(2)
      ]
    ), x(D, U);
  }), q(() => {
    N = He(F, 1, "edge svelte-13u5rpl", null, N, { using: e(u) }), he(F, "hidden", r()), E = Ct(F, "", E, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), wt("pointerenter", F, () => y(u, !0)), J("pointerdown", F, L), J("pointermove", F, I), J("pointerup", F, P), wt("pointercancel", F, P), wt("pointerleave", F, z), Ya(F, "clientHeight", (D) => y(l, D)), x(t, F), xt();
}
At(["pointerdown", "pointermove", "pointerup"]);
const $a = 640, am = $a * $a / 2, pa = 32, Ii = 24, Di = 8, rm = 3, sm = 15e3, om = 2, lm = 4, im = 80;
function cm(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, w = 0, S = 0, T = 0, C = !1, L = !1;
  function I(B) {
    if (!L) {
      p = B.slice(0, pa * (C ? s.length : Ii)), v = new Set(p);
      for (let G = p.length - 1; G >= 0; G--) {
        const U = o.get(p[G]);
        U !== void 0 && (o.delete(p[G]), o.set(p[G], U));
      }
      P();
    }
  }
  function P() {
    const B = performance.now();
    for (; !L && S < rm && u.length < Di * 2; ) {
      const G = [];
      for (const U of p)
        if (!(o.has(U) || i.has(U) || B - (c.get(U) ?? -1 / 0) < sm) && G.push(U) === Di)
          break;
      if (!G.length) return;
      for (const U of G) i.add(U);
      z(G);
    }
  }
  async function z(B) {
    S++;
    try {
      const G = await fetch("/g?l=" + B.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const U = new Uint8Array(await G.arrayBuffer());
      let de = B.length;
      B.forEach((ce, ae) => {
        if (U[ae] !== 1) {
          c.set(ce, performance.now()), i.delete(ce);
          return;
        }
        u.push({ hash: ce, data: U.subarray(de, de += am) });
      });
    } catch {
      for (const G of B)
        c.set(G, performance.now()), i.delete(G);
    }
    S--, !L && (u.length && !T && (T = requestAnimationFrame(E)), P());
  }
  function F() {
    for (; !C; ) N();
    if (l.length) return l.pop();
    for (const [B, G] of o)
      if (!(v.has(B) || g.has(B)))
        return o.delete(B), G;
    return null;
  }
  function N() {
    const B = t.createTexture();
    if (t.bindTexture(r, B), t.texStorage3D(r, 1, n, $a, $a, pa), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(B), C = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const G = s.push(B) * pa - pa;
    for (let U = pa - 1; U >= 0; U--) l.push(G + U);
    C = s.length === Ii;
  }
  function E() {
    if (T = 0, L) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const B = performance.now() + 2;
    for (; u.length && d.length < lm && performance.now() < B; ) {
      for (let G = 0; G < om && u.length; ) {
        const { hash: U, data: de } = u.shift();
        if (i.delete(U), !v.has(U)) continue;
        const ce = F();
        if (ce === null) {
          c.set(U, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(ce / pa)]), t.compressedTexSubImage3D(r, 0, 0, 0, ce % pa, $a, $a, 1, n, de), o.set(U, ce), k.add(U), G++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (T = requestAnimationFrame(E)), k.size && !w && (w = setTimeout(D, Math.max(0, b + im - performance.now()))), P();
  }
  function D() {
    w = 0, b = performance.now();
    const B = k;
    k = /* @__PURE__ */ new Set(), a(B);
  }
  return {
    SIDE: $a,
    want: I,
    /** Where a photograph's is, or null. */
    find(B) {
      const G = o.get(B);
      return G === void 0 ? null : { texture: s[Math.floor(G / pa)], layer: G % pa };
    },
    /** These stay where they are until something else is pinned. */
    pin(B) {
      g = B;
    },
    stop() {
      L = !0, cancelAnimationFrame(T), clearTimeout(w), u.length = 0, o.clear();
    }
  };
}
const Da = 256, Fi = Da * Da / 2, um = 0.9, yr = 256, dm = 128, fm = 64, ji = 2, hm = 2, vm = 5e3, gm = 8, pm = 16, mm = 4, bm = 5, Bi = 1, qi = [4, 4, 4, 4, 3, 2], Zo = 21, Xl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, _m = 12, wm = `#version 300 es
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
}`, ym = `#version 300 es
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
function Hi(t, n, { x: a, y: r, w: s, h: o }) {
  return Kl(t, n, s, o).map(({ rest: l }) => {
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
const yl = (t) => t > Da * um;
function xm(t, n, a, r, s) {
  const o = s ? a - n * (1 + Bi) : n * Bi;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function km(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, wm], [t.FRAGMENT_SHADER, ym]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function Sm(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? km(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), v = [];
  let g = 0, k = !1, b = !1;
  r.useProgram(o);
  const w = (Ne) => r.getUniformLocation(o, Ne), S = w("size"), T = w("from"), C = w("to"), L = w("turn"), I = w("spread"), P = w("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ne of qi.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const F = cm(r, l, (Ne) => {
    for (const We of Ne) Me.has(We) && (ve = !0);
    ve && n.arrived();
  }), N = [];
  let E = 0, D = !1, B = 0, G = 0;
  function U() {
    for (; !b && !k && !D && E < ji && E + N.length < ji + hm; ) {
      const Ne = n.next(fm);
      if (!Ne.length) break;
      for (const We of Ne) d.add(We);
      ce(Ne);
    }
    b || E || N.length || (p.size && !k && !G && B < gm && (G = setTimeout(de, vm * 2 ** Math.min(B++, 4))), n.idle());
  }
  function de() {
    clearTimeout(G), G = 0, D = !1;
    for (const Ne of p) d.delete(Ne);
    p.clear(), U();
  }
  async function ce(Ne) {
    E++;
    try {
      const We = await fetch("/g?s=" + Ne.join("."));
      if (!We.ok) throw new Error(String(We.status));
      const rt = new Uint8Array(await We.arrayBuffer()), st = Ne.filter((tt, De) => rt[De] === 1);
      st.length && (N.push({ hashes: st, data: rt.subarray(Ne.length) }), B = 0), Ne.forEach((tt, De) => rt[De] === 1 || p.add(tt));
    } catch {
      for (const We of Ne) p.add(We);
      D = !0;
    }
    E--, !b && (N.length && Se(), U());
  }
  const ae = [];
  let Z = 0;
  function Se() {
    !Z && !b && (Z = requestAnimationFrame(se));
  }
  function se() {
    if (Z = 0, b) return;
    for (; ae.length && r.getSyncParameter(ae[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(ae.shift());
    const Ne = performance.now() + 2;
    let We = !1;
    for (; N.length && !k && ae.length < mm && performance.now() < Ne; ) {
      const rt = N[0], st = g % yr;
      if (st === 0 && !ue()) break;
      const tt = Math.min(pm, rt.hashes.length, yr - st);
      r.bindTexture(i, v[Math.floor(g / yr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        st,
        Da,
        Da,
        tt,
        l,
        rt.data.subarray(0, tt * Fi)
      );
      for (const De of rt.hashes.splice(0, tt))
        u.set(De, g++), ke.has(De) && (ve = !0);
      rt.data = rt.data.subarray(tt * Fi), rt.hashes.length || N.shift(), ae.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), We = !0;
    }
    k && (N.length = 0), We && n.arrived(), N.length && Se(), U();
  }
  function ue() {
    if (v.length >= dm)
      return k = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, Da, Da, yr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ne), !0);
  }
  let ne = 0, Y = 0, re = 0, ge = 0, pe = !0;
  const ke = /* @__PURE__ */ new Set(), Me = /* @__PURE__ */ new Set();
  let Fe = /* @__PURE__ */ new Set(), ve = !1, Ee = "";
  function V() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Ee && !pe) return !1;
    Ee = Ne;
    const { rim: We, ink: rt, drops: st, shine: tt, dim: De } = Xl[Ee];
    return r.uniform1f(w("px"), ge), r.uniform4fv(w("rim"), We), r.uniform3fv(w("shadow"), rt), r.uniform3fv(w("drops"), st), r.uniform1f(w("shine"), tt), r.uniform1f(w("dim"), De), !0;
  }
  function fe(Ne, We, rt) {
    We === Y && Ne === re && rt === ge || (Y = We, re = Ne, ge = rt, a.width = Math.round(Ne * rt), a.height = Math.round(We * rt), a.style.width = Ne + "px", a.style.height = We + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(S, a.width, a.height), pe = !0);
  }
  function je({ rows: Ne, items: We, width: rt, look: st, top: tt, upward: De, vh: ht, whole: zt, between: Bt }) {
    if (b || rt <= 0) return;
    const $ = window.devicePixelRatio || 1, ie = Math.min(ht * bm, Math.ceil(zt), Math.floor(c / $));
    if (a.hidden = ie <= 0, a.hidden) return;
    fe(rt, ie, $), V() && (pe = !0);
    const Oe = xm(tt, ht, Y, zt, De), Pe = tt - ne < ht * (De ? 2 : 0.25) && ne > 0 || ne + Y - tt - ht < ht * (De ? 0.25 : 2) && ne + Y < zt;
    if (!pe && (!Pe || Oe === ne)) return;
    pe = !1, ne = Oe, a.style.transform = "translateY(" + ne + "px)";
    const lt = [], ct = Bt(ne, ne + Y);
    for (let K = ct ? ct[0] : 0; ct && K <= ct[1]; K++) {
      const { top: ye, height: Le } = Ne[K];
      for (const { index: le, x: we, w: xe, dy: X } of Ma(Ne[K], We, rt, st)) {
        const _e = { x: we, y: ye + X, w: xe, h: Le - X };
        lt.push({ index: le, a: _e, b: _e, fade: 0 });
      }
    }
    const at = Ue(lt, We, st, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, at.data, r.STREAM_DRAW), Re(at);
  }
  function Ue(Ne, We, rt, st, tt) {
    const De = ge;
    ke.clear(), Me.clear(), Fe = /* @__PURE__ */ new Set(), ve = !1;
    const ht = [[], []];
    let zt = 0;
    const Bt = (Pe, lt, ct, at, K, ye, Le) => {
      let le = u.get(Pe.s);
      le === void 0 && (ke.add(Pe.s), le = u.get(lt.s), Pe = lt);
      let we = le === void 0 ? null : v[Math.floor(le / yr)], xe = le === void 0 ? -1 : le % yr;
      const X = yl(Math.max(at.w, at.h, K.w, K.h) * De);
      if (ye <= 0 && (X || le === void 0)) {
        const Xe = F.find(Pe.s);
        Xe && ({ texture: we, layer: xe } = Xe), X && (Xe ? Fe : Me).add(Pe.s);
      }
      const [_e, Ve] = wl(Pe, at.w, at.h), [nt, ot] = at === K ? [_e, Ve] : wl(Pe, K.w, K.h), Ie = ht[Le ? 0 : 1][Math.max(0, ye)] ??= /* @__PURE__ */ new Map();
      let qe = Ie.get(we);
      qe || Ie.set(we, qe = []), qe.push(
        at.x * De,
        (at.y - st) * De,
        at.w * De,
        at.h * De,
        K.x * De,
        (K.y - tt) * De,
        K.w * De,
        K.h * De,
        _e,
        Ve,
        nt,
        ot,
        xe,
        (ye < 0 ? 3 : 5) * De,
        ye,
        Le,
        ct[0],
        ct[1],
        ct[2],
        Math.min(at.shown ?? at.h, at.h) * De,
        Math.min(K.shown ?? K.h, K.h) * De
      ), zt++;
    };
    for (const { index: Pe, a: lt, b: ct, fade: at } of Ne) {
      const K = We[Pe], ye = u.has(K.s) ? [0, 0, 0] : n.colour(K);
      if (!ye) {
        ke.add(K.s);
        continue;
      }
      const Le = hs(rt, K);
      if (Bt(K, K, ye, lt, ct, Le.length ? 0 : -1, at), !Le.length) continue;
      const le = Hi(rt, Le.length, lt), we = lt === ct ? le : Hi(rt, Le.length, ct);
      Le.forEach((xe, X) => Bt(xe, K, ye, le[X], we[X], X + 1, at));
    }
    for (const Pe of ht) Pe.reverse();
    const $ = new Float32Array(zt * Zo);
    let ie = 0;
    for (const Pe of ht.flat())
      for (const lt of Pe?.values() ?? [])
        $.set(lt, ie), ie += lt.length;
    const Oe = ht.map(
      (Pe) => Pe.filter(Boolean).map(
        (lt) => [...lt].map(([ct, at]) => ({ texture: ct, floats: at.length }))
      )
    );
    return { data: $, passes: Oe };
  }
  function Re({ passes: Ne }) {
    let We = 0;
    for (const rt of Ne)
      for (const st of rt) {
        rt.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, _m * ge), Te(We, st.reduce((tt, { floats: De }) => tt + De, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: tt, floats: De } of st)
          r.bindTexture(i, tt), r.uniform1f(P, v.includes(tt) ? Da : F.SIDE), Te(We, De), We += De;
      }
  }
  function Te(Ne, We) {
    let rt = Ne * 4;
    qi.forEach((st, tt) => {
      r.vertexAttribPointer(tt, st, r.FLOAT, !1, Zo * 4, rt), rt += st * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, We / Zo);
  }
  const Ge = r.createBuffer();
  let Qe = null;
  function et(Ne, We, rt, { width: st, top: tt, vh: De }) {
    if (b) return;
    const ht = window.devicePixelRatio || 1;
    a.hidden = !1, fe(st, Math.max(Y, De), ht), (tt < ne || tt + De > ne + Y) && (ne = tt < ne ? tt : tt + De - Y, a.style.transform = "translateY(" + ne + "px)"), V(), pe = !0, r.bindBuffer(r.ARRAY_BUFFER, Ge), (Qe?.near !== Ne.near || ve) && (Qe = { near: Ne.near, set: Ue(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Qe.set.data, r.STATIC_DRAW), F.pin(Fe)), r.uniform1f(T, (We[0] + tt - ne) * ht), r.uniform1f(C, (We[1] + tt - ne) * ht), r.uniform1f(L, rt), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + Y - tt - De) * ht), a.width, Math.ceil(De * ht) + 1), Re(Qe.set), r.disable(r.SCISSOR_TEST);
  }
  function it() {
    Qe = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(T, 0), r.uniform1f(L, 0), pe = !0;
  }
  function pt() {
    b = !0, clearTimeout(G), cancelAnimationFrame(Z), N.length = 0, u.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (pt(), n.lost());
  }), t.prepend(a), {
    paint: je,
    glide: et,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: it,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Fe.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      B = 0, D ? de() : U();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      pe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ve && (pe = !0), ve;
    },
    destroy() {
      pt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Za = 18, Ia = 5, _o = 24, Mm = 3, Em = 380, Yi = 50, Tm = 16, zu = (t, n, a) => t + (n - t) * a;
function Jo(t, n, a, r, s = () => 0) {
  return Kl(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = zu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Pr = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Ui = /* @__PURE__ */ new Map();
function Am(t, n) {
  const a = `${t} ${n}`;
  let r = Ui.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Xl[t];
  r = document.createElement("canvas"), r.width = Math.round((_o * 2 + 1) * n), r.height = Math.round(($t * 2 + Za + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, _o * 2 + 1 - ($t - u) * 2, 200, Ia + u);
  };
  c(0), i.fillStyle = Pr(o);
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = Pr(o, p), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pr(s, s[3]), i.fill(), Ui.set(a, r), r;
}
function Rm({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let v = 0;
  function g(P) {
    P && u.add(P), v ||= requestAnimationFrame((z) => {
      v = 0;
      for (const E of d) E.draw(z);
      const F = performance.now() + Mm, N = [...u].map((E) => ({ one: E, near: a(E.el) }));
      N.sort((E, D) => Number(D.near) - Number(E.near));
      for (const { one: E, near: D } of N) {
        if (!D && performance.now() > F) break;
        u.delete(E), E.draw(z);
      }
      (u.size || d.size) && g();
    });
  }
  function k(P, z) {
    s.set(P, z), s.size > r && s.delete(s.keys().next().value);
  }
  function b(P) {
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
        F ? k(z, F) : o.has(z) && S(z), s.has(z) && b(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const P of [...o.keys()])
        S(P), s.has(P) && b(P);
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
      l.get(P) === z && (l.delete(P), N && k(P, z), b(P));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function T(P) {
    const z = s.get(P);
    return z ? (s.delete(P), s.set(P, z), !0) : !1;
  }
  function C(P, z, F = null) {
    let N = P.filter((D) => !T(D));
    const E = N.length && F ? w() : null;
    E || N.forEach(S), N = N.filter((D) => !s.has(D));
    for (const D of N)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(z);
    return E && E.postMessage({ need: N, list: F() }), N;
  }
  function L(P, z) {
    const F = o.get(P);
    F?.delete(z), !(!F || F.size) && (o.delete(P), l.get(P)?.removeAttribute("src"), l.delete(P));
  }
  function I() {
    const P = document.createElement("canvas");
    P.className = "deck", P.setAttribute("aria-hidden", "true"), P.hidden = !0;
    const z = P.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let N = null, E = !1, D = 0, B = 0, G = [], U = [];
    const de = { el: P, came: ce, draw: ae };
    function ce(se) {
      F.delete(se), F.size || g(de);
    }
    function ae(se, ue = !1) {
      if (!N) return;
      const { frames: ne, w: Y, h: re, look: ge, tint: pe } = N;
      let ke = !1;
      U = ne.map((Te, Ge) => {
        const Qe = Math.min(1, Math.max(0, (se - B - Yi - (Ge + 1) * Tm) / Em));
        return ke ||= Qe < 1 && G[Ge] !== D, zu(G[Ge] ?? 0, D, 1 - (1 - Qe) ** 3);
      }), ke ? d.add(de) : d.delete(de);
      const Me = window.devicePixelRatio || 1, Fe = Jo(ge, ne.length, Y, re, () => 1), ve = Math.ceil($t - Fe[Fe.length - 1].y), Ee = Math.round((Y + $t * 2) * Me), V = Math.round((ve + Za) * Me);
      (P.width !== Ee || P.height !== V) && (P.width = Ee, P.height = V, P.style.width = Y + $t * 2 + "px", P.style.height = ve + Za + "px", P.style.top = -ve + "px", P.style.left = -$t + "px");
      const fe = document.documentElement.dataset.theme === "light" ? "light" : "dark", je = E ? getComputedStyle(P).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Ee, V), z.setTransform(Me, 0, 0, Me, $t * Me, ve * Me);
      const Ue = Jo(ge, ne.length, Y, re, (Te) => U[Te]);
      for (let Te = Ue.length - 1; Te >= 0; Te--)
        Z(Ue[Te], ne[Te], pe, Te + 1, fe, Me, je, ue);
      if (ue) return;
      const Re = z.createLinearGradient(0, Ia - 1, 0, Za);
      Re.addColorStop(0, "rgb(0 0 0 / 0)"), Re.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Re, z.fillRect(-$t, Ia - 1, Y + $t * 2, Za), z.globalCompositeOperation = "source-over";
    }
    function Z({ x: se, y: ue, w: ne, h: Y }, re, ge, pe, ke, Me, Fe, ve) {
      const { shine: Ee, dim: V, rim: fe } = Xl[ke];
      if (ve) {
        const et = (it, pt) => {
          z.beginPath(), z.roundRect(se - it, ue - it, ne + it * 2, Za - ue + Ia * 2, Ia + it), z.fillStyle = pt, z.fill();
        };
        et(1, Pr(fe, fe[3])), et(0, Pr(ge.map((it) => it * (1 - V * pe))));
        return;
      }
      const je = Am(ke, Me), Ue = Math.min(_o, ne / 2 + $t) * Me, Re = Math.min(Y, Za - ue), Te = (et, it, pt, Ne, We) => z.drawImage(je, et, 0, it, We * Me, pt, ue - $t, Ne, We);
      Te(0, Ue, se - $t, Ue / Me, $t + Re), Te(_o * Me, Me, se - $t + Ue / Me, ne + $t * 2 - Ue * 2 / Me, $t + 1), Te(je.width - Ue, Ue, se + ne + $t - Ue / Me, Ue / Me, $t + Re);
      const Ge = (et = 0) => z.roundRect(se, ue + et, ne, Re + Ia, [Ia, Ia, 0, 0]);
      z.save(), z.beginPath(), Ge(), z.fillStyle = Pr(ge), z.fill(), z.clip();
      const Qe = s.get(re.s);
      if (Qe) {
        const [et, it] = wl({ w: Qe.width, h: Qe.height }, ne, Y), [pt, Ne] = [Qe.width * et, Qe.height * it], [We, rt] = [(Qe.width - pt) / 2, (Qe.height - Ne) / 2];
        z.drawImage(Qe, We, rt, pt, Ne * Re / Y, se, ue, ne, Re);
      }
      z.globalAlpha = Fe ? 0.5 : V * pe, z.fillStyle = Fe || "#000", z.fillRect(se, ue, ne, Re), Ee && (z.beginPath(), Ge(), Ge(1), z.globalAlpha = Ee, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function Se() {
      for (const se of F) L(se, de);
      F.clear();
    }
    return {
      el: P,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(se, ue, ne, Y, re, ge = null) {
        Se(), N = { frames: se, w: ue, h: ne, look: Y, tint: re ?? [0.12, 0.12, 0.14] }, P.hidden = !1, p.add(de), [D, B, G] = [0, 0, se.map(() => 0)];
        for (const pe of C(se.map(({ s: ke }) => ke), de, ge)) F.add(pe);
        ae(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(se, ue) {
        N && (Object.assign(N, { w: se, h: ue }), ae(performance.now()));
      },
      hide() {
        N && (Se(), N = null, E = !1, P.hidden = !0, p.delete(de), u.delete(de), d.delete(de));
      },
      /** Pointed at, or not any more. */
      open(se) {
        !N || D === Number(se) || ([G, D, B] = [U, Number(se), performance.now()], se || (B -= Yi), d.add(de), g(de));
      },
      /** Selected, or not any more. */
      wash(se) {
        E !== se && (E = se, N && g(de));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!N) return /* @__PURE__ */ new Map();
        const se = Jo(N.look, N.frames.length, N.w, N.h, (ue) => U[ue]);
        return new Map(N.frames.map(({ id: ue }, ne) => [ue, se[ne]]));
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
      const N = P.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !T(E)).reverse();
      w()?.postMessage({ lists: P.map(({ list: E }) => E), needs: N, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(P) {
      return new Promise((z) => {
        const F = /* @__PURE__ */ new Set(), N = {
          came(E) {
            F.delete(E), F.size || z();
          }
        };
        for (const E of C(P, N)) F.add(E);
        F.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const P of p) g(P);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const Pm = 1.35, zm = 1.55, Cm = 1.1, Om = 25, Lm = 15;
function Nm({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? Om : Lm, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function Wi(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = Gl.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? zm : Pm));
  return a ? l.find((i) => s(a(i), a(t)) >= Cm) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Ki = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function Im(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Dm({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function Fm(t, n, a, r) {
  const s = (b, w) => {
    const S = b.rows[w];
    return Ma(S, b.items, b.width, b.look).map(({ index: T, x: C, w: L, dy: I }) => ({
      index: T,
      x: C,
      y: S.top + I,
      w: L,
      h: S.height - I,
      top: S.top
    }));
  }, o = gn(t.rows, ...a), l = gn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = Bm(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), p = [], v = ({ x: b, w }) => b + w <= 0 || b >= t.width, g = (b, [w, S]) => b.top + b.height >= w && b.top <= S;
  for (const [b, w] of u) {
    if (!g(t.rows[b], a) && !g(n.rows[w], r)) continue;
    const S = s(t, b), T = s(n, w), C = Math.max(S[0].index, T[0].index), L = Math.min(S[S.length - 1].index, T[T.length - 1].index), I = (P, z) => P[z - P[0].index];
    for (const P of S) {
      const { index: z } = P, F = z >= C && z <= L, N = z < C ? C : L, E = F ? I(T, z) : Gi(P, I(S, N), I(T, N));
      p.push({ index: z, a: P, b: E, only: F ? 0 : -1, fade: F || v(E) ? 0 : -1 });
    }
    for (const P of T) {
      const { index: z } = P;
      if (z >= C && z <= L) continue;
      const F = z < C ? C : L, N = Gi(P, I(T, F), I(S, F));
      p.push({ index: z, a: N, b: P, only: 1, fade: v(N) ? 0 : 1 });
    }
  }
  const k = (b, w, S, T, C) => {
    const [L, I] = wo(b.rows, i, c);
    for (let P = L; P <= I; P++) {
      if (T.has(P) || !g(b.rows[P], S)) continue;
      const z = qm(b, w, T, P);
      for (const F of s(b, P)) {
        const N = z(F);
        p.push({ index: F.index, a: C < 0 ? F : N, b: C < 0 ? N : F, only: C, fade: C });
      }
    }
  };
  return k(t, n, a, u, -1), k(n, t, r, d, 1), p;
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
function jm(t, n, a) {
  let [r] = wo(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function Bm(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = wo(t, a, r), [c, u] = wo(n, a, r), d = [];
  for (let g = l, k = c; g <= i && k <= u; ) {
    const b = Math.min(t[g].to, n[k].to) - Math.max(t[g].from, n[k].from), w = Math.abs(t[g].top + t[g].height / 2 - s);
    b > 0 && d.push({ i: g, j: k, worth: b / (1 + 2 * w / o) }), t[g].to < n[k].to ? g++ : k++;
  }
  d.sort((g, k) => k.worth - g.worth);
  const p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: g, j: k } of d)
    p.has(g) || v.has(k) || (p.set(g, k), v.set(k, g));
  return { ofA: p, ofB: v };
}
function Gi(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function qm(t, n, a, r) {
  const s = n.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = r + v; t.rows[g] && Math.abs(g - r) < 12; g += v)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(n.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + p - i, top: v.top + p - i });
}
const Vi = 2500, Hm = 6e4, Ym = 1500, Xi = 2, Um = 200, Zi = 0.5, Wm = 2, Km = 2, Gm = 3e3, Vm = 4, Ji = 1, Qo = 2, Qi = 4, Xm = 3e7, Ws = 1.2, Ks = 110, Zm = 40, Jm = 2200, $i = 120, Qm = 450, $m = 4, e0 = 80, ec = 150, t0 = 900, n0 = 4, a0 = 400, xr = 8, r0 = 12, s0 = 4, o0 = 48, tc = 4, nc = 1, l0 = 200, Vt = /* @__PURE__ */ new WeakMap();
function i0(t) {
  return Vt.get(t).photo.getBoundingClientRect();
}
function c0(t) {
  const { cards: n, photo: a, deck: r } = Vt.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function u0(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = Rm({
    address: di,
    online: sn,
    seen: (_) => X.has(Number(_.parentElement?.dataset.index)),
    most: sn ? 1200 : 400
  });
  let v = 0, g = a.look ?? "plain", k = g, b = a.order ?? null, w = a.beside ?? !1, S = a.tall ?? qr, T = Rr(S), C = 0, L = null, I = null, P = null, z = null, F = !1, N = !1, E = 0, D = 0, B = 0, G = a.onState || (() => {
  }), U = !0, de = 0, ce = !1, ae = !1, Z = null, Se = !1;
  function se(_) {
    if (E <= 0) return;
    const A = s.length, O = ze ? ze.began : T;
    if (v = to(s, r, v, E, _, g, b, w, O), s.length > A) {
      const f = s[s.length - 1];
      C = f.top + f.height + tn;
      for (const M of s.slice(A)) o.push(...Wo(M, r, E, g));
    }
    ne();
  }
  function ue() {
    if (I === null || F || E <= 0 || v >= I) return 0;
    const _ = s.length ? v / s.length : Math.max(1, E / T), A = s.length ? C / s.length : T + tn, O = Math.round((I - v) / _ * A);
    return Math.max(0, Math.min(O, Xm - C));
  }
  function ne() {
    t.style.height = C + ue() + "px", n.style.top = Math.max(0, C - 1) + "px";
  }
  function Y() {
    return window.scrollY - t.offsetTop;
  }
  function re(_) {
    for (const M of [c, i])
      for (let j = M.length - 1; j >= 0; j--)
        if (M[j].classList.contains("stacked") === _) return M.splice(j, 1)[0];
    const A = document.createElement("div");
    A.className = _ ? "tile stacked" : "tile", A.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const f = document.createElement("img");
    return f.decoding = "async", f.draggable = !1, f.addEventListener("load", () => {
      Vt.get(A).thumbed = !0, Qe(A);
    }), f.addEventListener("error", () => A.classList.add("missing")), O.appendChild(f), A.appendChild(O), Vt.set(A, { img: f, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function ge(_, A, O = !1) {
    const f = Vt.get(A);
    for (const M of [f.img, ...f.cards.map((j) => j.firstChild)])
      M.complete || M.removeAttribute("src");
    if (Ge(f), f.deck?.hide(), f.asked = f.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), f.photo.style.backgroundImage = "", l.delete(_), xe.delete(_), f.kept = O && !A.contains(document.activeElement), f.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function pe(_) {
    const A = Vt.get(_);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((f) => f.firstChild.complete) && _.classList.add("dealt");
  }
  function ke(_, A) {
    const O = Vt.get(_);
    for (!d && !O.deck && (O.deck = p.create(), _.insertBefore(O.deck.el, O.photo)); d && O.cards.length < A; ) {
      const f = document.createElement("div");
      f.className = "print", f.hidden = !0;
      const M = document.createElement("img");
      M.decoding = "async", M.draggable = !1, M.fetchPriority = "low", M.addEventListener("load", () => {
        f.classList.add("in"), pe(_);
      }), M.addEventListener("error", () => pe(_)), f.appendChild(M), _.insertBefore(f, _.firstChild), f.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(f);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Me(_, A, O, f, M, j) {
    const ee = Vt.get(_);
    O.length && ke(_, O.length), _.classList.remove("dealt"), ee.frames = d ? O : [], ee.w = f, ee.h = M, !d && O.length && ee.deck.show(O, f, M, g, ie(A), j && !De ? null : () => ut(Number(_.dataset.index)));
    for (const be of ee.cards)
      be.hidden || (be.hidden = !0, be.className = "print");
    ee.tally && (ee.tally.firstChild.data = String(A.n));
  }
  function Fe(_, A) {
    const O = Kl(g, _.frames.length, _.w, _.h);
    _.frames.forEach((f, M) => {
      const j = _.cards[M];
      j.dataset.id = String(f.id), j.className = A ? "print" : "print prompt", j.style.setProperty("--rest", Ne(O[M].rest)), j.style.setProperty("--open", Ne(O[M].open)), j.hidden = !1, j.firstChild.src = di(f.s);
    });
  }
  const ve = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let V = 0;
  const fe = (_, A) => a.sharp && !ve.has(_.s) && yg(_, A.w, A.h, devicePixelRatio);
  function je(_ = Y(), A = window.innerHeight) {
    if (!a.sharp || !U || ze || d && De >= Ws) return;
    const O = d ? 0 : Math.min(A, De * ec) * (ce ? -1 : 1), f = [];
    for (const [M, j] of l) {
      const ee = Vt.get(j), be = r[M];
      if (!ee.edge && !fe(be, ee)) continue;
      const Ce = ee.y + ee.h / 2 - _ - A / 2, Ae = Math.abs(Ce - O) - ee.h / 2, Ke = Math.max(ee.w, ee.h) * devicePixelRatio;
      ee.edge && Ae > A * 2 ? (Ge(ee), Qe(j)) : Ja(Ke) > ee.edge && Ae < A && f.push({ el: j, item: be, away: Ae, long: Ke });
    }
    f.sort((M, j) => M.away - j.away);
    for (const { el: M, item: j, long: ee } of f.slice(0, $m - V)) Ue(M, j.s, ee);
  }
  async function Ue(_, A, O) {
    const f = Vt.get(_), M = new Image();
    Te(f), f.coming = M;
    const j = new Promise((ee, be) => f.halt = be);
    f.edge = Ja(O), M.alt = "", M.draggable = !1, M.src = uo(A, O), V++;
    try {
      const ee = M.decode().catch((be) => {
        if (f.coming !== M || sn || f.edge === Ja(1 / 0)) throw be;
        return f.edge = Ja(1 / 0), M.src = uo(A), M.decode();
      });
      await Promise.race([ee, j]), f.coming === M && Re(f, A, M);
    } catch {
      f.coming === M && (f.coming = null, f.sharp || (f.edge = 0, ve.add(A)));
    }
    Qe(_), V--, je(ht.top, ht.vh);
  }
  function Re(_, A, O) {
    _.sharp?.remove(), _.sharp = O, _.coming = null, _.img.after(O), Ee.delete(A), Ee.set(A, { img: O, edge: _.edge }), Ee.size > e0 && Ee.delete(Ee.keys().next().value);
  }
  function Te(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Ge(_) {
    _.sharp?.remove(), Te(_), _.sharp = null, _.edge = 0;
  }
  function Qe(_) {
    const A = Vt.get(_), O = r[Number(_.dataset.index)];
    if (!O || !A.thumbed) return;
    const f = !A.sharp && _.classList.contains("backed") && d?.clear(O.s) && fe(O, A);
    _.classList.toggle("loaded", !f);
  }
  let et = null, it = 0;
  function pt(_, A) {
    if (!d) return;
    const O = De === 0;
    if (clearTimeout(it), O || (it = setTimeout(() => {
      !U || ze || (De = 0, pt(Y(), window.innerHeight));
    }, Ks)), et && et.tall === T && et.still === O && et.count === s.length && Math.abs(et.top - _) < A / 4) return;
    et = { top: _, tall: T, still: O, count: s.length };
    const M = ce ? -1 : 1, j = _ + A / 2 + De * ec * M, [ee, be] = ce ? [tc, nc] : [nc, tc], Ce = gn(s, j - A * (0.5 + ee), j + A * (0.5 + be));
    if (!Ce) return d.want([]);
    const Ae = [];
    for (let Ze = Ce[0]; Ze <= Ce[1]; Ze++) {
      const Dt = s[Ze], Wt = (Dt.top + Dt.height / 2 - j) * M;
      Ae.push({ row: Dt, away: Wt < 0 ? -Wt * 2 : Wt });
    }
    Ae.sort((Ze, Dt) => Ze.away - Dt.away);
    const Ke = [];
    for (const { row: Ze } of Ae)
      for (const { index: Dt, w: Wt } of Ma(Ze, r, E, g))
        (yl(Math.max(Wt, Ze.height) * devicePixelRatio) || O && Ke.length < l0) && Ke.push(r[Dt].s);
    d.want(Ke);
  }
  const Ne = ({ y: _, s: A }) => `translateY(${_.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let We = 0;
  function rt(_ = Y()) {
    if (clearTimeout(We), We = 0, g === "plain" || !U || !d) return;
    const A = window.innerHeight, O = _ - A / 2, f = gn(s, O, O + A * 2);
    if (f)
      for (let M = s[f[0]].from; M < s[f[1]].to; M++) {
        const j = Vt.get(l.get(M));
        if (!j || j.asked || (j.asked = !0, !j.frames.length)) continue;
        const ee = l.get(M).classList.contains("backed");
        Fe(j, De === 0 && !j.kept && !ee && X.has(M));
      }
  }
  let st = 0, tt = 0, De = 0, ht = { top: 0, vh: window.innerHeight };
  function zt({ top: _, vh: A }) {
    De < Ws ? (rt(_), je(_, A)) : (d || je(_, A), clearTimeout(We), We = setTimeout(() => {
      De = 0, rt(), je();
    }, Ks));
  }
  function Bt(_, A, O, f, M, j) {
    let ee = l.get(_);
    const be = r[_];
    if (xe.delete(_)) {
      const Ce = Vt.get(ee);
      Ce.w = f, Ce.h = M, Ce.deck?.resize(f, M), ee.classList.contains("loaded") || u.push(_);
    }
    if (!ee) {
      const Ce = hs(g, be);
      ee = re(Ce.length > 0), ee.dataset.index = String(_);
      const Ae = Vt.get(ee).img;
      Me(ee, be, Ce, f, M, j), Ae.fetchPriority = j ? "high" : "low", ee.classList.remove("loaded", "missing"), Ae.src = Sr(be.s), Ae.complete && Ae.naturalWidth && (Vt.get(ee).thumbed = !0, ee.classList.add("loaded"));
      const Ke = d?.has(be.s) ?? !1;
      ee.classList.toggle("backed", Ke);
      const Ze = fe(be, Vt.get(ee)) ? Ee.get(be.s) : null;
      Ze && !Ze.img.isConnected && Ze.edge >= Ja(Math.max(f, M) * devicePixelRatio) && (Vt.get(ee).edge = Ze.edge, Re(Vt.get(ee), be.s, Ze.img)), Ke || u.push(_), a.fill && a.fill(ee, be), $(ee), ee.isConnected || t.appendChild(ee), l.set(_, ee);
    }
    Vt.get(ee).y = O, ee.style.width = f + "px", ee.style.height = M + "px", ee.style.transform = "translate(" + A + "px," + O + "px)";
  }
  function $(_) {
    Vt.get(_).deck?.wash(_.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function ie(_) {
    return _.tint === void 0 && (_.tint = _.th ? a.average(_.th) : null), _.tint;
  }
  function Oe(_, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (Vt.get(_).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Pe() {
    B = 0;
    const _ = performance.now() + Vm, A = [];
    for (const f of u) {
      const M = l.get(f);
      M && !M.classList.contains("loaded") && A.push(f);
    }
    A.sort((f, M) => Number(X.has(M)) - Number(X.has(f)));
    let O = 0;
    for (; O < A.length && performance.now() < _; ) {
      const f = A[O++];
      Oe(l.get(f), r[f]);
    }
    u.length = 0;
    for (const f of A.slice(O)) u.push(f);
    u.length && (B = requestAnimationFrame(Pe));
  }
  const lt = /* @__PURE__ */ new Map(), ct = [];
  let at = "";
  function K(_, A) {
    const O = o.length ? gn(o, _ - A, _ + A * 2) : null, f = O ? O.join() : "";
    if (f !== at) {
      at = f;
      for (const [M, j] of lt)
        O && M >= O[0] && M <= O[1] || (lt.delete(M), j.remove(), ct.push(j));
      for (let M = O?.[0] ?? 0; O && M <= O[1]; M++) {
        if (lt.has(M)) continue;
        const j = o[M], ee = ct.pop() ?? a.makeHead();
        ee.dataset.head = String(M), ye(ee, j), t.appendChild(ee), lt.set(M, ee);
      }
    }
  }
  function ye(_, A) {
    _.style.width = A.w + "px", _.style.height = A.height + "px", _.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(_, A, le(A.at));
  }
  function Le() {
    for (const _ of lt.values())
      _.remove(), ct.push(_);
    lt.clear(), o.length = 0, at = "";
  }
  function le(_) {
    const A = xa(r, _, b);
    let O = _ + 1;
    for (; O < r.length && xa(r, O, b) === A; ) O++;
    return r.slice(_, O);
  }
  let we = 0;
  const xe = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set();
  let _e = 0, Ve = 0;
  function nt(_, A, O) {
    cancelAnimationFrame(_e), _e = 0;
    const f = O ? 1 / 0 : performance.now() + Km, M = s[_[0]].from, j = s[_[1]].to, ee = [];
    for (const bt of l.keys()) (bt < M || bt >= j) && ee.push(bt);
    const be = [];
    for (let bt = _[0]; bt <= _[1]; bt++) be.push(bt);
    const Ce = window.innerHeight, Ae = (bt) => bt.top < A + Ce && bt.top + bt.height > A, Ke = (bt) => Ae(bt) ? 0 : bt.top < A === ce ? 1 : 2;
    be.sort((bt, kt) => Ke(s[bt]) - Ke(s[kt]) || (ce ? kt - bt : bt - kt)), X.clear();
    for (const bt of be) {
      if (!Ae(s[bt])) break;
      for (let kt = s[bt].from; kt < s[bt].to; kt++) X.add(kt);
    }
    let Ze = !1, Dt = 0;
    const Wt = !dt(A, Ce);
    for (const bt of be) {
      const kt = s[bt];
      if (!(!xe.size && l.has(kt.from) && l.has(kt.to - 1))) {
        if (!(Wt && Ae(kt)) && f < 1 / 0 && (Ze = Dt++ >= Wm || performance.now() > f))
          break;
        for (let Qt = kt.from; Qt < kt.to && ee.length; Qt++) {
          const zn = ee.pop();
          ge(zn, l.get(zn), !0);
        }
        ot(kt, Ae(kt));
      }
    }
    for (const bt of c) bt.remove();
    for (i.push(...c.splice(0)); ee.length && !(Ze ||= performance.now() > f); ) {
      const bt = ee.pop();
      ge(bt, l.get(bt));
    }
    Ze && (_e = requestAnimationFrame(() => Ie())), u.length && !B && (B = requestAnimationFrame(Pe));
  }
  function ot(_, A) {
    for (const O of Ma(_, r, E, g))
      Bt(O.index, O.x, _.top + O.dy, O.w, _.height - O.dy, A);
  }
  function Ie(_ = !1) {
    if (!U || ze) return;
    const A = window.innerHeight, O = window.scrollY, f = O - t.offsetTop, M = performance.now();
    if (ht = { top: f, vh: A }, O !== st) {
      ce = O > 0 && O < st;
      const Ae = Math.max(1, M - tt);
      De += (Math.abs(O - st) / Ae - De) * (1 - Math.exp(-Ae / Zm)), st = de = O, tt = M;
    } else M - tt >= Ks && (De = 0);
    d?.paint({
      rows: s,
      items: r,
      width: E,
      look: g,
      top: f,
      upward: ce,
      vh: A,
      whole: C,
      between: (Ae, Ke) => gn(s, Ae, Ke)
    }), pt(f, A), K(f, A);
    const j = dt(f, A), ee = j ? Zi : ce ? Qo : Ji, be = j ? Zi : ce ? Ji : Qo, Ce = gn(s, f - A * ee, f + A * (1 + be));
    if (Ce) {
      if (O !== we && (we = O, Rn = ce ? Math.max(0, s[Ce[0]].from - Um) : s[Ce[0]].from), clearTimeout(Ve), !_ && De >= Ws && j) {
        clearTimeout(We), Ve = setTimeout(Ie, Ks);
        return;
      }
      De && mt(Ce, A), nt(Ce, f, _), Xe(Ce, A), De || mt(Ce, A), zt(ht);
    }
  }
  const qe = /* @__PURE__ */ new Map();
  function Xe(_, A) {
    if (d || !a.readAhead || De < Ws) return;
    const O = ce ? -1 : 1, f = Math.min(De * t0, A * n0), M = s[ce ? _[0] : _[1]];
    for (let j = (ce ? _[0] : _[1]) + O; s[j] && !(Math.abs(s[j].top - M.top) > f); j += O)
      for (let ee = s[j].from; ee < s[j].to; ee++) {
        const { s: be } = r[ee];
        if (qe.has(be)) continue;
        const Ce = new Image();
        Ce.fetchPriority = "low", Ce.src = Sr(be), qe.set(be, Ce);
      }
    for (const [j, ee] of qe) {
      if (qe.size <= a0) break;
      ee.complete || ee.removeAttribute("src"), qe.delete(j);
    }
  }
  let Ye = -1;
  function ut(_) {
    const A = _ - _ % xr;
    return r.slice(A, A + xr).flatMap((O) => hs(g, O).map(({ s: f }) => f));
  }
  function mt(_, A) {
    if (d || !a.readAhead || g === "plain") return;
    const O = ce ? _[0] : _[1];
    if (O === Ye) return;
    Ye = O;
    const f = (Ae) => {
      const [Ke, Ze] = gn(s, ht.top - A * Ae, ht.top + A * (1 + Ae)) ?? _;
      return [Math.floor(s[Ke].from / xr), Math.ceil(s[Ze].to / xr)];
    }, [M, j] = f(r0), ee = f(s0), be = Math.floor(s[O].from / xr), Ce = [];
    for (let Ae = M; Ae < j; Ae++) {
      const Ke = (Ae - be) * (ce ? -1 : 1);
      Ce.push({ k: Ae, away: Ke < 0 ? -Ke * 2 : Ke, close: Ae >= ee[0] && Ae < ee[1] });
    }
    Ce.sort((Ae, Ke) => Ae.away - Ke.away), Ce.length = Math.min(Ce.length, o0), p.ahead(Ce.map(({ k: Ae, close: Ke }) => ({ list: ut(Ae * xr), close: Ke })), De > 0);
  }
  function dt(_, A) {
    const O = d && gn(s, _, _ + A);
    if (!O) return !1;
    const f = s[O[0]].from, M = s[O[1]].to;
    let j = 0;
    for (let ee = f; ee < M; ee++) d.has(r[ee].s) || j++;
    return j <= (M - f) * 0.1;
  }
  function ft(_ = Y()) {
    return E <= 0 || !U ? !1 : C - (_ + window.innerHeight) < Vi;
  }
  function Nt() {
    return a.readAhead && U && E > 0 && !F && r.length < Hm;
  }
  function It() {
    Nt() ? me(!0) : d ? d.load() : Lt();
  }
  function Lt() {
    for (let _ = 0; _ < Xi; _++) na();
  }
  let Ft = Promise.resolve();
  function me(_ = !1) {
    return N || F || Se || (N = !0, Ft = qt(_)), Ft;
  }
  function Be(_) {
    typeof _.stacks == "number" ? (I = _.stacks, P = typeof _.total == "number" ? _.total : null, z = _.stacked ?? null) : typeof _.total == "number" && (I = _.total);
  }
  function $e(_, A) {
    for (const O of _.photos) r.push(O);
    L = _.next, F = L === null, Be(_), se(F), d?.spoil(), Ie(), d?.load(), G({ loading: !A, count: r.length, exhausted: F, total: I, tiles: P, stacked: z });
  }
  async function _t() {
    const _ = D, A = Z;
    let O = !1;
    G({ loading: !0, exhausted: !1 });
    try {
      const f = await a.fetchPage(null);
      if (_ !== D) return;
      const M = [];
      to(M, f.photos, 0, E, f.next === null, g, A.order, A.beside, T);
      const j = M.findIndex((be) => be.top > window.innerHeight - t.offsetTop), ee = f.photos.slice(0, M[j < 0 ? M.length - 1 : j]?.to ?? 0);
      if (await Gt(ee, A.pictures), _ !== D) return;
      Ut(A.order, A.beside), $e(f, !1);
    } catch (f) {
      if (O = !0, _ !== D) return;
      Ut(A.order, A.beside), G({ error: String(f) });
    } finally {
      _ === D && (N = !1, G({ loading: !1, count: r.length, exhausted: F, total: I, tiles: P, stacked: z }), !O && !F && ft() ? me() : O || It());
    }
  }
  function Gt(_, A) {
    const O = _.filter(({ s: f }) => !d?.has(f)).map(({ s: f }) => {
      const M = new Image();
      return A.push(M), M.fetchPriority = "high", M.src = Sr(f), M.decode().catch(() => {
      });
    });
    return d || O.push(p.ready(_.flatMap((f) => hs(g, f).map(({ s: M }) => M)))), Promise.race([Promise.all(O), new Promise((f) => setTimeout(f, Ym))]);
  }
  function Ut(_, A) {
    Z = null, Ka(), b = _, w = A;
    for (const [O, f] of Array.from(l)) ge(O, f);
    p.ahead([]), Ye = -1, r.length = 0, s.length = 0, Le(), u.length = 0, v = 0, C = 0, kn = za = null, L = null, I = null, P = null, z = null, F = !1, t.style.height = "0px", d?.spoil(), de = 0, U && window.scrollTo(0, 0);
  }
  async function qt(_) {
    const A = D;
    let O = !1;
    G({ loading: !_, count: r.length, exhausted: F, total: I, tiles: P, stacked: z });
    try {
      do {
        const f = await a.fetchPage(L);
        if (A !== D) return;
        $e(f, _);
      } while (!F && ft());
    } catch (f) {
      O = !0, A === D && G({ error: String(f) });
    } finally {
      A === D && (N = !1, G({ loading: !1, count: r.length, exhausted: F, total: I, tiles: P, stacked: z }), O || It());
    }
  }
  const Ht = /* @__PURE__ */ new Set();
  let hn = 0, Rn = 0;
  function Kn(_) {
    for (let A = 0; A < r.length; A++) {
      Rn >= r.length && (Rn = 0);
      const O = _(r[Rn]);
      if (O) return O;
      Rn++;
    }
    return null;
  }
  const bn = () => Kn(({ s: _ }) => Ht.has(_) || d?.has(_) ? null : _);
  function vn(_) {
    const A = /* @__PURE__ */ new Set(), O = ({ s: j }) => !A.has(j) && !d.asked(j), f = (j) => O(j) ? j.s : null, M = (j) => hs(g, j).find(O)?.s;
    for (const j of [f, M])
      for (let ee; A.size < _ && (ee = Kn(j)); ) A.add(ee);
    return [...A];
  }
  async function na() {
    if (!a.readAhead || a.sparing || hn >= Xi) return;
    hn++;
    let _ = 0;
    for (let A; U && !N && _ < 3 && (A = bn()) !== null; ) {
      Ht.add(A);
      try {
        await (await fetch(Sr(A), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Ht.delete(A), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    hn--;
  }
  let aa = 0;
  function Pa() {
    U && (de = window.scrollY, !aa && (aa = requestAnimationFrame(() => {
      aa = 0;
      const _ = Y();
      Ie(), jt && Vr(), ft(_) && me();
    })));
  }
  let kn = null;
  function Ua() {
    const _ = gn(s, Y(), Y() + window.innerHeight), A = [];
    if (_)
      for (const O of s.slice(_[0], _[1] + 1))
        for (let f = O.from; f < O.to; f++)
          A.push({ id: r[f].id, at: f, offset: O.top - Y() });
    return A;
  }
  function Gn() {
    if (kn?.y === window.scrollY) return [kn.anchor];
    const _ = Ua(), A = _.filter((O) => O.offset >= t.offsetTop);
    return A.length ? A : _;
  }
  function Sn(_, A = null) {
    Ka(), za = et = null;
    const O = A ?? Ua(), f = !d && !_ && g === k;
    k = g;
    for (const [be, Ce] of Array.from(l))
      f && !Ce.classList.contains("backed") ? xe.add(be) : ge(be, Ce);
    s.length = 0, Le(), u.length = 0, v = 0, C = 0, d?.spoil();
    const M = O.find((be) => be.offset >= t.offsetTop) ?? O[0];
    let j = kn && kn.y === window.scrollY ? kn.anchor : M;
    if (_) {
      _();
      const be = new Map(r.flatMap((Ae, Ke) => (Ae.m ?? [Ae]).map((Ze) => [Ze.id, Ke]))), Ce = O.filter((Ae) => be.has(Ae.id)).map((Ae) => ({ ...Ae, at: be.get(Ae.id), by: Math.abs(be.get(Ae.id) - Ae.at) }));
      j = Ce.reduce((Ae, Ke) => Ke.by < Ae.by ? Ke : Ae, Ce[0]);
    }
    se(F);
    const ee = j && s.find((be) => be.to > j.at);
    ee && window.scrollY > 0 ? (window.scrollTo(0, ee.top + t.offsetTop - j.offset), kn = { anchor: j, y: window.scrollY }) : kn = null, Ie(!0);
    for (const be of xe) ge(be, l.get(be));
    a.laid?.(), ft() && me();
  }
  let ze = null, za = null;
  const zo = () => U && d !== null && dt(Y(), window.innerHeight);
  function As(_, A) {
    const O = _.rows.find((f) => f.to > A.at) ?? _.rows[_.rows.length - 1];
    return _.middle = A.at < 0 ? 0 : O.top + O.height / 2, _;
  }
  function Hr(_) {
    const A = -ur(_), O = gn(_.rows, A, A + window.innerHeight) ?? [0, 0], { from: f } = _.rows[O[0]], { to: M } = _.rows[O[1]];
    return (j) => jm(Ca(j).rows, f, M);
  }
  function Ca(_) {
    let A = ze.views.get(_);
    if (A) return A;
    A = _ === ze.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= to(A.rows, r, 0, E, F, g, b, w, _);
    const O = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: _, items: r, width: E, look: g, whole: O.top + O.height + tn }), ze.views.set(_, As(A, ze.anchor)), A;
  }
  function Rs() {
    const _ = window.scrollY;
    if (!ze && za?.y === _) return za.anchor;
    if (_ <= 0) return { at: -1, y: t.offsetTop };
    const A = (t.offsetTop + window.innerHeight) / 2, [O] = gn(s, Y() + A, Y() + A), f = (j) => Math.abs(j.x + j.w / 2 - E / 2), { index: M } = Ma(s[O], r, E, g).reduce((j, ee) => f(ee) < f(j) ? ee : j);
    return { at: M, y: s[O].top + s[O].height / 2 - Y() };
  }
  function Co(_) {
    const A = performance.now();
    if (!ze) {
      const O = Rs(), f = t.offsetTop;
      ze = {
        began: T,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: T,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: f,
        foot: document.documentElement.scrollHeight - f - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(dr)
      }, ze.a = Ca(T), clearTimeout(Ve), clearTimeout(We), cancelAnimationFrame(_e);
    }
    ze.dragged = A - ze.since < $i, ze.since = A, S = _, T = Rr(_);
  }
  const ur = (_) => Dm({
    middle: _.middle,
    y: ze.anchor.y,
    whole: _.whole,
    head: ze.head,
    foot: F ? ze.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Yr(_) {
    const A = ze.dragged && _ - ze.since < $i;
    let O = A ? S : T;
    if (ze.b && !A) {
      const { a: { size: f }, b: { size: M } } = ze;
      if (O > Math.min(f, M) && O < Math.max(f, M)) {
        const j = Hr(ze.a);
        O = Ki(j(T), j(f), j(M)) < 0.5 ? f : M;
      }
    }
    for (Object.assign(ze, Nm(ze, O, Math.min(40, _ - ze.then), A), { then: _ }); ; ) {
      if (!ze.b) {
        const { size: M, a: j } = ze;
        if (M === j.size) return 0;
        const ee = M > j.size ? Math.max(M, O) : Math.min(M, O), be = Wi(j.size, ee, A ? Hr(j) : null);
        if (be === null) return 0;
        ze.b = Ca(be);
      }
      const f = Ki(ze.size, ze.a.size, ze.b.size);
      if (f > 0 && f < 1) return f;
      f >= 1 && (ze.a = ze.b), ze.b = null;
    }
  }
  function dr() {
    const _ = performance.now(), A = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - ze.y) > A) {
      ze.anchor = Rs();
      for (const Ke of ze.views.values()) As(Ke, ze.anchor);
      ze.near = ze.ahead = null;
    } else O !== ze.y && (ze.anchor = { ...ze.anchor, y: ze.anchor.y - (O - ze.y) });
    ze.y = O;
    const f = Yr(_), { a: M } = ze, j = ze.b ?? M, ee = [M, j].map(ur), be = (Ke) => Ke?.a === M && Ke.b === j && Ke.spans.every(([Ze, Dt], Wt) => -ee[Wt] >= Ze && A - ee[Wt] <= Dt);
    be(ze.near) ? ze.b && Ps(A) : (ze.near = be(ze.ahead) ? ze.ahead : Wa(M, j, A), ze.ahead = null, fr(ze.near, A), Ur());
    const { near: Ce } = ze, Ae = O - ze.head;
    t.classList.add("zooming"), d.glide(Ce, ee.map((Ke, Ze) => Ke + Ce.down[Ze]), f, { width: E, top: Ae, vh: A }), Kr(ee, f, Ae), !ze.b && ze.size === T && _ - ze.since > Qm ? zs() : ze.frame = requestAnimationFrame(dr);
  }
  function Wa(_, A, O) {
    const f = O * 0.4, M = [_, A].map(ur).map((be) => [-be - f, O - be + f]), j = Fm(_, A, M[0], M[1]), ee = Wr(A, 1, j);
    return _ !== A && ee.push(...Wr(_, 0, j)), { a: _, b: A, near: j, items: r, look: g, down: M.map(([be]) => be), spans: M, signs: ee };
  }
  function fr(_, A) {
    const [{ down: O }, f] = [_, A / 2 + A * 0.4], M = [];
    for (const { index: j, a: ee, b: be } of _.near)
      yl(Math.max(ee.w, ee.h, be.w, be.h) * devicePixelRatio) && M.push({ s: r[j].s, away: Math.abs(be.y + be.h / 2 - O[1] - f) });
    et = null, d.want(M.sort((j, ee) => j.away - ee.away).map(({ s: j }) => j));
  }
  function Ps(_) {
    if (ze.ahead) return;
    const { a: A, b: O } = ze, f = O.size > A.size ? 1 / 0 : 0;
    let M = !1;
    const j = Hr(O), ee = Wi(O.size, f, (be) => ze.views.has(be) ? j(be) : M ? f : (M = !0, j(be)));
    ee !== null && !M && (ze.ahead = Wa(O, Ca(ee), _));
  }
  function Ur() {
    for (const { el: _ } of ze.signs) _.remove();
    ze.signs = ze.near.signs, t.append(...ze.signs.map(({ el: _ }) => _));
  }
  function Wr(_, A, O) {
    const f = /* @__PURE__ */ new Map();
    for (const Ce of O)
      (A ? Ce.only >= 0 : Ce.only < 0) && f.set(Ce.index, Ce);
    const M = [];
    if (!f.size) return M;
    const j = Math.max(...f.keys()), ee = Math.min(...f.keys()), be = _.rows.filter((Ce) => Ce.to > ee && Ce.from <= j);
    for (const Ce of be.flatMap((Ae) => Wo(Ae, r, E, g))) {
      const Ae = f.get(Ce.at);
      if (!Ae) continue;
      const Ke = a.makeHead();
      Ke.classList.add("adrift"), ye(Ke, Ce);
      const Ze = A ? Ae.b : Ae.a;
      M.push({ el: Ke, box: Ae, right: Ce.x - Ze.x, down: Ce.top - Ze.top });
    }
    return M;
  }
  function Kr(_, A, O) {
    for (const { el: f, box: M, right: j, down: ee } of ze.signs) {
      const be = M.a.top + _[0], Ce = M.a.x + (M.b.x - M.a.x) * A + j, Ae = be + (M.b.top + _[1] - be) * A + ee + O;
      f.style.transform = "translate(" + Ce.toFixed(2) + "px," + Ae.toFixed(2) + "px)", M.only && (f.style.opacity = Im(M.only, A).toFixed(3));
    }
  }
  function Ka() {
    if (ze) {
      cancelAnimationFrame(ze.frame);
      for (const { el: _ } of ze.signs) _.remove();
      ze = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function zs() {
    const { a: _, anchor: A } = ze, O = Math.round(ze.head - ur(_));
    if (Ka(), _.rows !== s) {
      for (const [f, M] of Array.from(l)) ge(f, M);
      Le(), u.length = 0, s.length = 0;
      for (const f of _.rows) {
        s.push(f);
        for (const M of Wo(f, r, E, g)) o.push(M);
      }
      v = _.packed, C = _.whole, se(F);
    }
    if (kn = null, !U) {
      de = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), st = de = window.scrollY, tt = performance.now(), De = 0, za = { anchor: A, y: window.scrollY }, Ie(), a.laid?.(), ft() && me();
  }
  function Ga() {
    ze && (ze.a = Ca(T), zs());
  }
  async function Cs() {
    const _ = ++D;
    N = !0, G({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const be = gn(s, Y(), Y() + window.innerHeight * (1 + Qo));
      return be ? s[be[1]].to : 0;
    }, O = [], f = /* @__PURE__ */ new Map(), M = () => {
      if (!Se || window.scrollY <= 0) return O.length >= A();
      const be = Gn(), Ce = be.filter((Ae) => f.has(Ae.id)).map((Ae) => f.get(Ae.id));
      return Ce.length * 2 > be.length && O.length >= Math.max(...Ce) + 2 * Ua().length;
    };
    let j = null, ee = !1;
    try {
      do {
        const Ce = await a.fetchPage(j);
        if (_ !== D) return;
        for (const Ae of Ce.photos) {
          if (Se) for (const Ke of Ae.m ?? [Ae]) f.set(Ke.id, O.length);
          O.push(Ae);
        }
        j = Ce.next, Be(Ce);
      } while (j !== null && !M());
      const be = Se ? Gn() : null;
      Se = !1, N = !1, L = j, F = j === null, Sn(() => {
        r.length = 0;
        for (const Ce of O) r.push(Ce);
      }, be);
    } catch (be) {
      ee = !0, _ === D && G({ error: String(be) });
    } finally {
      _ === D && (ee && (N = !1), G({ loading: !1, count: r.length, exhausted: F, total: I, tiles: P, stacked: z }), ee || It());
    }
  }
  function Gr() {
    if (!U) return;
    const _ = t.clientWidth;
    _ === E || _ <= 0 || (E = _, Sn());
  }
  let Os = !1, jt = null, fa = 0, Pn = null, Oa = !1;
  function hr(_, A) {
    const O = t.getBoundingClientRect();
    return { x: _ - O.left, y: A - O.top };
  }
  function Ls(_) {
    Pn || (Pn = document.createElement("div"), Pn.className = "marquee", t.appendChild(Pn)), Pn.hidden = !1, Pn.style.width = _.right - _.left + "px", Pn.style.height = _.bottom - _.top + "px", Pn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function Vr() {
    if (!jt) return;
    const { x: _, y: A } = hr(jt.cx, jt.cy);
    if (!jt.live) {
      if (Math.abs(_ - jt.ax) < Qi && Math.abs(A - jt.ay) < Qi) return;
      jt.live = !0, a.sweepStart(jt.index === null ? null : r[jt.index], jt.index);
    }
    const O = {
      left: Math.min(jt.ax, _),
      right: Math.max(jt.ax, _),
      top: Math.min(jt.ay, A),
      bottom: Math.max(jt.ay, A)
    };
    Ls(O), a.sweepMove(Ko(s, r, E, O, g).map((f) => r[f]));
  }
  function Ns(_) {
    if (Ga(), Oa = !1, !Os || _.button !== 0 || _.shiftKey) return;
    const { x: A, y: O } = hr(_.clientX, _.clientY), M = Ko(s, r, E, { left: A, top: O, right: A, bottom: O }, g);
    jt = {
      ax: A,
      ay: O,
      cx: _.clientX,
      cy: _.clientY,
      index: M.length ? M[0] : null,
      live: !1
    }, window.addEventListener("pointermove", vr), window.addEventListener("pointerup", La), window.addEventListener("pointercancel", La);
  }
  function vr(_) {
    jt && (jt.cx = _.clientX, jt.cy = _.clientY, !fa && (fa = requestAnimationFrame(() => {
      fa = 0, Vr();
    })));
  }
  function La(_) {
    if (!jt) return;
    window.removeEventListener("pointermove", vr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), cancelAnimationFrame(fa), fa = 0, jt.cx = _.clientX, jt.cy = _.clientY, Vr();
    const A = jt.live;
    jt = null, Pn && (Pn.hidden = !0), A && (Oa = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Ns);
  function Xr(_) {
    const A = _.target.closest(".tile");
    if (A || !d) return A;
    const { x: O, y: f } = hr(_.clientX, _.clientY), [M] = Ko(s, r, E, { left: O, top: f, right: O, bottom: f }, g);
    return M === void 0 ? null : (Ie(!0), l.get(M) ?? null);
  }
  function Is(_) {
    if (Oa) {
      Oa = !1;
      return;
    }
    const A = _.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], _);
      return;
    }
    const O = Xr(_);
    if (!O || !t.contains(O)) return;
    const f = Number(O.dataset.index), M = r[f];
    M && a.activate && a.activate(M, _, O, f);
  }
  t.addEventListener("click", Is);
  let gr = null;
  const Oo = matchMedia("(prefers-reduced-motion: reduce)");
  function pr(_) {
    const A = Vt.get(_.target.closest(".tile"));
    for (const f of A?.cards ?? []) f.classList.remove("prompt");
    const O = _.type === "pointerover" && _.pointerType === "mouse" && !Oo.matches ? A?.deck : null;
    O !== gr && (gr?.open(!1), O?.open(!0), gr = O);
  }
  t.addEventListener("pointerover", pr), t.addEventListener("pointerleave", pr);
  const Ds = new MutationObserver(p.redraw);
  Ds.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Zr(_) {
    const A = a.menu && Xr(_);
    if (!A) return;
    const O = Number(A.dataset.index);
    r[O] && a.menu(r[O], _, A, O);
  }
  t.addEventListener("contextmenu", Zr), window.addEventListener("scroll", Pa, { passive: !0 });
  let Jr = 0;
  const Qr = new ResizeObserver(() => {
    clearTimeout(Jr), Jr = setTimeout(Gr, 100);
  });
  Qr.observe(t);
  const Fs = new IntersectionObserver(
    (_) => {
      U && _.some((A) => A.isIntersecting) && me();
    },
    { rootMargin: "0px 0px " + Vi + "px 0px" }
  );
  Fs.observe(n);
  let js = 3, $r = 0;
  function es() {
    !a.readAhead || a.sparing || js-- <= 0 || (et = null, d = Sm(t, {
      next: (_) => U ? vn(_) : [],
      colour: ie,
      arrived: () => {
        d.freshen() && Ie();
      },
      idle: Lt,
      lost: () => {
        d = null, Ka(), Sn(), It(), $r = setTimeout(() => {
          es(), It();
        }, Gm);
      }
    }));
  }
  return E = t.clientWidth, me(), es(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, A = !1) {
      D++, Se = !1;
      for (const O of Z?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (a.readAhead && r.length) {
        Z = { order: _, beside: A, pictures: [] }, N = !0, Ft = _t();
        return;
      }
      N = !1, Ut(_, A), Ie(), me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const A = typeof _ == "number" ? _ : null;
      A !== I && (I = A, ne(), G({ total: I }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, A] of lt) a.fillHead(A, o[_], le(o[_].at));
      if (a.fill)
        for (const [_, A] of l)
          a.fill(A, r[_]), $(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, A = S, O = b, f = w) {
      Z && (Object.assign(Z, { order: O, beside: f }), [O, f] = [b, w]);
      const M = _ === g && O === b && f === w;
      if (!(M && A === S)) {
        if (M && (ze || zo())) {
          Co(A);
          return;
        }
        g = _, S = A, T = Rr(A), b = O, w = f, E = t.clientWidth, Sn(), It();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== U && (U = _, Ga(), clearTimeout(We), _ && (window.scrollTo(0, de), Gr(), Ie(!0), ae ? this.refresh() : ft() ? me() : It()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ae = !U, ae ? Promise.resolve() : (Z ? this.reset(Z.order, Z.beside) : Ft = Cs(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return Se = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: r[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const A = (f) => f.id === _ || f.m?.some((M) => M.id === _);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (A(r[O])) return O;
        if (F) return -1;
        const f = r.length;
        if (await me(), r.length === f) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      ze && (Ga(), Ie(!0));
      const A = l.get(_);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Jm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (Ga(); _ >= v && !F; ) {
        const M = v;
        if (await me(), v === M) break;
      }
      const A = s.find((M) => M.to > _);
      if (!A) return null;
      const O = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + A.top - O)), Ie(!0);
      const f = l.get(_);
      return f ? { item: r[_], tile: f } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Ga,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Os = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const A = D, O = xa(r, _, b);
      let f = _;
      for (; f > 0 && xa(r, f - 1, b) === O; ) f--;
      for (; ; ) {
        const M = le(f), j = r.length;
        if (F || f + M.length < j - Wl) return { from: f, day: O, items: M };
        if (await me(), A !== D || r.length === j) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, A) {
      return r.slice(Math.min(_, A), Math.max(_, A) + 1);
    },
    destroy() {
      D++, U = !1, t.removeEventListener("click", Is), t.removeEventListener("pointerover", pr), t.removeEventListener("pointerleave", pr), Ds.disconnect(), p.destroy(), t.removeEventListener("contextmenu", Zr), clearTimeout(We), t.removeEventListener("pointerdown", Ns), window.removeEventListener("pointermove", vr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), window.removeEventListener("scroll", Pa), Qr.disconnect(), Fs.disconnect(), clearTimeout(Jr), clearTimeout(Ve), clearTimeout($r), cancelAnimationFrame(_e), cancelAnimationFrame(B), Ka(), d?.destroy(), cancelAnimationFrame(fa), Pn?.remove();
    }
  };
}
var d0 = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function ac(t, n) {
  yt(n, !0);
  let a = oe(n, "key", 3, ""), r = oe(n, "grouped", 3, ""), s = oe(n, "total", 3, null), o = oe(n, "triage", 3, !1), l = oe(n, "look", 3, "plain"), i = oe(n, "tall", 3, qr), c = oe(n, "active", 3, !0), u = oe(n, "dated", 3, null), d = oe(n, "dates", 3, "above"), p = oe(n, "excludedDirs", 19, () => []), v = oe(n, "selecting", 3, !1), g = oe(n, "selectedKeys", 19, () => []), k = oe(n, "onActivate", 3, () => {
  }), b = oe(n, "onMenu", 3, null), w = oe(n, "onDay", 3, () => {
  }), S = oe(n, "onOverride", 3, async () => null), T = oe(n, "onExcludeFolder", 3, () => {
  }), C = oe(n, "onState", 3, () => {
  }), L = oe(n, "onSweepStart", 3, () => {
  }), I = oe(n, "onSweepMove", 3, () => {
  }), P = oe(n, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ te(null), F = /* @__PURE__ */ te(null), N = /* @__PURE__ */ te(null), E = null, D = "", B = "";
  const G = /* @__PURE__ */ W(() => new Set(g())), U = { null: "exclude", exclude: "include", include: "clear" };
  function de(K) {
    const ye = K.toLowerCase().startsWith(Ir.toLowerCase()) ? K.slice(Ir.length + 1) : K;
    return ye.length > 64 ? "…" + ye.slice(-64) : ye;
  }
  function ce(K) {
    const ye = document.createElement("div");
    ye.className = "tile-path", K.appendChild(ye);
    const Le = document.createElement("button");
    Le.className = "chip", Le.type = "button", K.appendChild(Le);
    const le = document.createElement("button");
    le.className = "dirchip", le.type = "button", le.textContent = "Exclude folder", K.appendChild(le);
  }
  function ae(K, ye) {
    const Le = K.querySelector(".tile-path");
    Le && (Le.textContent = ye.p ? de(ye.p) : "");
    const le = K.querySelector(".dirchip");
    if (le) {
      const xe = vu(ye.p ?? ""), X = xe !== "" && Yl(p(), xe);
      le.hidden = xe === "", le.disabled = X, le.dataset.state = X ? "exclude" : "none", le.title = X ? `Already excluded: ${xe}` : `Exclude everything in ${xe}, subfolders too`;
    }
    const we = K.querySelector(".chip");
    we && (we.dataset.state = ye.o || "none", we.textContent = ye.o === "exclude" ? "Excluded" : ye.o === "include" ? "Kept" : "Exclude this file", we.title = ye.o === "exclude" ? "You excluded this file. Click to keep it" : ye.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const Z = /* @__PURE__ */ W(() => d() === "off" ? null : u()), Se = /* @__PURE__ */ W(() => d() === "beside"), se = Z1();
  let ue = !0, ne = !1;
  function Y() {
    if (ue && e(z).clientWidth > 0) {
      const K = Rr(i());
      se.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ne, e(Z), e(Se), K), ue = !1;
    }
    return se;
  }
  const re = (K) => c() ? Y().dayAt(K) : void 0;
  let ge = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function pe() {
    ue = !0, e(Z) && requestIdleCallback(() => {
      e(z) && e(Z) && y(ge, Y() && ne ? se.months() : []);
    });
  }
  let ke = null;
  function Me(K) {
    const ye = K.target.closest(".tile");
    if (!ye || K.ctrlKey || K.altKey || K.metaKey) return;
    const Le = Number(ye.dataset.index);
    if (K.key === "Tab" && K.shiftKey) {
      e(N).tabIndex = -1, setTimeout(() => e(N).tabIndex = 0);
      return;
    }
    if (K.key === "Enter" || K.key === " " && v()) {
      K.preventDefault(), K.repeat || k()(E.at(Le).item, ye, Le, K.shiftKey);
      return;
    }
    const le = Y().step(Le, K.key, window.innerHeight - e(z).offsetTop, ke);
    le && (K.preventDefault(), ke = le.goal, le.at !== Le && Fe(le.at));
  }
  async function Fe(K) {
    ve(K), E.at(K).tile || await E.walkTo(K), E.focus(K);
  }
  function ve(K) {
    const { top: ye, height: Le, lead: le } = se.rowOf(K), we = ye - le, xe = Le + le, X = v() ? 78 : 14, _e = we + xe + e(z).offsetTop + X - window.innerHeight;
    window.scrollY > we ? window.scrollTo(0, we) : window.scrollY < _e && window.scrollTo(0, _e);
  }
  function Ee() {
    E.finishZoom();
    const K = Y().firstBelow(window.scrollY);
    K >= 0 && Fe(K);
  }
  function V(K) {
    const ye = K.target.closest(".tile"), Le = ye && E.at(Number(ye.dataset.index)).item;
    if (!Le) return;
    const le = Le.d ? Sa(Le.d) : "No date";
    ye.setAttribute("role", "button"), ye.setAttribute("aria-label", Le.n > 1 ? `${le}, stack of ${Le.n}` : le);
  }
  function fe() {
    e(N).tabIndex = 0, e(N).addEventListener("focus", Ee), e(z).addEventListener("keydown", Me), e(z).addEventListener("pointerdown", () => ke = null), e(z).addEventListener("focusin", V);
  }
  function je(K) {
    const ye = document.createElement("span");
    ye.className = "tick", K.appendChild(ye);
  }
  function Ue(K, ye) {
    K.dataset.selected = e(G).has(bo(ye)) ? "on" : "off";
  }
  function Re() {
    const K = document.createElement("div");
    K.className = "day", K.setAttribute("role", "heading"), K.setAttribute("aria-level", "2");
    const ye = document.createElement("button");
    ye.type = "button", ye.className = "day-name", ye.tabIndex = -1;
    const Le = document.createElement("button");
    return Le.type = "button", Le.className = "day-all", Le.tabIndex = -1, K.append(ye, Le), K;
  }
  function Te(K, ye, Le, le) {
    const we = Bf(ye, Le);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((xe) => {
      const X = document.createElement("span");
      return X.className = xe, X.textContent = we[xe], X;
    })), K.classList.toggle("first", Le), K.classList.toggle("leads", le);
  }
  function Ge(K, { day: ye, month: Le, w: le, beside: we, leads: xe }, X) {
    K.classList.toggle("beside", we === !0);
    const [_e, Ve] = K.children;
    we ? Te(_e, ye, Le, xe) : _e.replaceChildren(...qf(ye, Le, le).flatMap(([qe, Xe], Ye) => {
      const ut = document.createElement("strong");
      return ut.textContent = qe, [Ye ? " · " : "", ut, Xe && " " + Xe];
    }));
    const nt = ye ? Sa(ye) : "No date";
    _e.title = v() || !ye ? "" : `See only ${nt}`;
    const ot = v() ? X.filter((qe) => e(G).has(bo(qe))).length : 0, Ie = ot ? ot === X.length ? "all" : "some" : "none";
    Ve.dataset.state = Ie, Ve.title = Ie === "all" ? "Deselect the whole day" : "Select the whole day", Ve.setAttribute("aria-label", `Select the whole day, ${nt}`), Ve.setAttribute("aria-pressed", Ie === "some" ? "mixed" : String(Ie === "all"));
  }
  cn(() => (E = u0(e(z), e(F), {
    fetchPage: (K) => n.fetchPage(K),
    thumbHash: Bl,
    average: zh,
    readAhead: !o(),
    sparing: sn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ce : je,
    fill: o() ? ae : Ue,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => e(Z)),
    beside: en(() => e(Se)),
    makeHead: Re,
    fillHead: Ge,
    head: ({ day: K, at: ye }, Le) => {
      Le.target.closest(".day-all, .day-name") && w()(K, ye);
    },
    laid: pe,
    menu: b() ? (K, ye, Le, le) => {
      ye.preventDefault(), b()(K, Le, le, ye.clientX, ye.clientY);
    } : null,
    onState: (K) => {
      ne = K.exhausted ?? ne, pe(), C()(K);
    },
    sweepStart: (K, ye) => L()(K, ye),
    sweepMove: (K) => I()(K),
    sweepEnd: () => P()(),
    activate: async (K, ye, Le, le) => {
      if (ye.target.closest(".dirchip")) {
        T()(K);
        return;
      }
      if (!ye.target.closest(".chip")) {
        k()(K, Le, le, ye.shiftKey);
        return;
      }
      const we = U[K.o ?? "null"];
      K.o = await S()(K, we), ae(Le, K);
    }
  }), D = a(), B = r(), E.setSweeping(v()), E.setActive(c()), o() || fe(), () => E?.destroy())), Tt(() => {
    E?.setSweeping(v());
  }), Tt(() => {
    const K = a(), ye = r(), Le = s(), le = c(), we = l(), xe = i(), X = e(Z), _e = e(Se);
    E && (E.setActive(le), le && (ue = !0, K !== D ? (D = K, y(ge, []), E.setLook(we, xe), E.reset(X, _e)) : (E.setLook(we, xe, X, _e), ye !== B && E.regroup()), B = ye, Le !== null && E.setTotal(Le)));
  });
  function Qe() {
    E?.finishZoom();
  }
  function et(K) {
    return E?.walkTo(K);
  }
  function it() {
    return E?.refresh();
  }
  function pt(K) {
    return E?.at(K);
  }
  function Ne(K) {
    E?.focus(K);
  }
  async function We(K) {
    return await E?.indexOf(K) ?? -1;
  }
  function rt(K) {
    E?.flash(K);
  }
  function st(K, ye) {
    return E?.itemsBetween(K, ye) ?? [];
  }
  async function tt(K) {
    return await E?.dayAround(K) ?? { from: K, day: null, items: [] };
  }
  let De = "";
  Tt(() => {
    const K = p().join(`
`);
    !E || K === De || (De = K, E.refill());
  });
  let ht = null, zt = !1;
  Tt(() => {
    const K = g(), ye = v();
    !E || K === ht && ye === zt || (ht = K, zt = ye, E.refill());
  });
  var Bt = {
    finishZoom: Qe,
    walkTo: et,
    refresh: it,
    tileAt: pt,
    focusTile: Ne,
    indexOf: We,
    flash: rt,
    itemsBetween: st,
    dayAround: tt
  }, $ = d0();
  wt("resize", Jt, () => ue = !0);
  var ie = Je($);
  {
    var Oe = (K) => {
      {
        let ye = /* @__PURE__ */ W(() => !c());
        nm(K, {
          dayAt: re,
          get months() {
            return e(ge);
          },
          get hidden() {
            return e(ye);
          }
        });
      }
    };
    Q(ie, (K) => {
      e(Z) && K(Oe);
    });
  }
  var Pe = m(ie, 2);
  mn(Pe, (K) => y(N, K), () => e(N));
  var lt = m(Pe, 2);
  let ct;
  var at = h(lt);
  return mn(at, (K) => y(F, K), () => e(F)), mn(lt, (K) => y(z, K), () => e(z)), q(() => {
    he(Pe, "hidden", !c()), ct = He(lt, 1, "canvas", null, ct, { selecting: v() }), he(lt, "hidden", !c());
  }), x(t, $), xt(Bt);
}
const Cu = "photos.stack", rc = { on: !0, level: null };
function f0(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...rc };
  }
  return n === null || typeof n != "object" ? { ...rc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function h0() {
  return f0(localStorage.getItem(Cu));
}
function sc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(Cu, JSON.stringify(a)), a;
}
function v0(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function oc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var g0 = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), p0 = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), m0 = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), b0 = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), _0 = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), w0 = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), y0 = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), x0 = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), k0 = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function S0(t, n) {
  yt(n, !0);
  let a = oe(n, "rows", 19, () => []), r = oe(n, "rules", 19, () => []), s = oe(n, "root", 3, null), o = oe(n, "picked", 3, null), l = oe(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => n.screen.rule !== !1);
  function c(k) {
    const b = n.screen.id === 0 && r().find((w) => w.predicate === k.key)?.term;
    return b ? go(b) : n.screen.label ? n.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ W(() => new Map(a().map((k) => [
    k.key,
    n.screen.rule === !1 ? null : gu(r(), n.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = Ln(), v = Je(p);
  {
    var g = (k) => {
      var b = k0(), w = h(b), S = h(w), T = h(S);
      {
        var C = (N) => {
          var E = g0();
          x(N, E);
        };
        Q(T, (N) => {
          e(i) && N(C);
        });
      }
      var L = m(T), I = h(L), P = m(L, 3);
      {
        var z = (N) => {
          var E = p0(), D = h(E);
          q(() => H(D, n.screen.heading[1])), x(N, E);
        };
        Q(P, (N) => {
          n.screen.heading[1] && N(z);
        });
      }
      var F = m(w);
      gt(F, 21, a, Zn, (N, E, D) => {
        const B = /* @__PURE__ */ W(() => e(u).get(e(E).key));
        var G = x0();
        let U;
        var de = h(G);
        {
          var ce = (ve) => {
            const Ee = /* @__PURE__ */ W(() => l().has(e(E).key));
            var V = b0(), fe = h(V);
            let je;
            var Ue = h(fe);
            {
              var Re = (Te) => {
                var Ge = m0();
                x(Te, Ge);
              };
              Q(Ue, (Te) => {
                e(Ee) && Te(Re);
              });
            }
            q(
              (Te) => {
                je = He(fe, 1, "check svelte-1v3p82v", null, je, { on: e(Ee) }), he(fe, "aria-checked", e(Ee)), he(fe, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => c(e(E))]
            ), J("click", fe, (Te) => {
              Te.stopPropagation(), n.oncheck(e(E), D, Te.shiftKey);
            }), x(ve, V);
          };
          Q(de, (ve) => {
            e(i) && ve(ce);
          });
        }
        var ae = m(de), Z = h(ae), Se = h(Z);
        {
          var se = (ve) => {
            var Ee = _0(), V = h(Ee);
            q(() => {
              he(Ee, "aria-label", d[e(B)]), he(V, "d", e(B) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(ve, Ee);
          };
          Q(Se, (ve) => {
            e(B) && ve(se);
          });
        }
        var ue = m(Z, 2);
        {
          var ne = (ve) => {
            var Ee = w0(), V = h(Ee);
            q(
              (fe) => {
                he(Ee, "aria-pressed", o() === e(E).key), H(V, fe);
              },
              [() => c(e(E))]
            ), x(ve, Ee);
          }, Y = (ve) => {
            var Ee = Kt();
            q((V) => H(Ee, V), [() => c(e(E))]), x(ve, Ee);
          };
          Q(ue, (ve) => {
            n.screen.sheet !== !1 ? ve(ne) : ve(Y, -1);
          });
        }
        var re = m(ae), ge = h(re), pe = m(re), ke = h(pe), Me = m(pe);
        {
          var Fe = (ve) => {
            var Ee = y0(), V = h(Ee);
            q(() => H(V, e(E).detail ?? "")), x(ve, Ee);
          };
          Q(Me, (ve) => {
            n.screen.heading[1] && ve(Fe);
          });
        }
        q(
          (ve, Ee) => {
            U = He(G, 1, "svelte-1v3p82v", null, U, {
              picked: o() === e(E).key,
              clickable: n.screen.sheet !== !1
            }), He(Z, 1, `mark ${e(B) ?? "" ?? ""}`, "svelte-1v3p82v"), he(Z, "title", d[e(B)] ?? ""), H(ge, ve), H(ke, Ee);
          },
          [() => vt(e(E).paths), () => In(e(E).bytes)]
        ), J("click", G, () => n.onpick(e(E))), x(N, G);
      }), q(() => H(I, n.screen.heading[0] ?? "")), x(k, b);
    };
    Q(v, (k) => {
      a().length && k(g);
    });
  }
  x(t, p), xt();
}
At(["click"]);
var M0 = /* @__PURE__ */ An('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), E0 = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), T0 = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), A0 = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function lc(t, n) {
  yt(n, !0);
  let a = oe(n, "error", 3, !1), r = oe(n, "action", 3, null), s = oe(n, "onclose", 3, () => {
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
  var u = A0();
  let d;
  var p = h(u);
  {
    var v = (C) => {
      var L = M0();
      x(C, L);
    };
    Q(p, (C) => {
      a() && C(v);
    });
  }
  var g = m(p, 2), k = h(g), b = m(g, 2);
  {
    var w = (C) => {
      var L = E0(), I = h(L);
      q(() => H(I, r().label)), J("click", L, () => {
        r().run(), s()();
      }), x(C, L);
    };
    Q(b, (C) => {
      r() && C(w);
    });
  }
  var S = m(b, 2);
  {
    var T = (C) => {
      var L = T0();
      J("click", L, () => s()()), x(C, L);
    };
    Q(S, (C) => {
      a() && C(T);
    });
  }
  nn(u, (C) => an?.(C)), q(() => {
    d = He(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), H(k, n.text);
  }), wt("pointerenter", u, i), wt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), ta(1, u, () => vo, () => ({ duration: 180 })), ta(2, u, () => vo, () => ({ duration: 120 })), x(t, u), xt();
}
At(["focusin", "focusout", "click"]);
var R0 = /* @__PURE__ */ An('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), P0 = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), z0 = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), C0 = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), O0 = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), L0 = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), N0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), I0 = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), D0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), F0 = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), j0 = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function B0(t, n) {
  yt(n, !0);
  let a = oe(n, "version", 3, 0), r = oe(n, "excludedDirs", 19, () => []), s = oe(n, "picked", 3, null), o = oe(n, "busy", 3, !1), l = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Set()));
  async function d(S) {
    y(c, new Set(e(c)).add(S), !0);
    const T = await n.onload(S), C = new Map(e(l)), L = new Set(e(u));
    T ? (C.set(S, T), L.delete(S)) : L.add(S), y(l, C, !0), y(u, L, !0), y(c, new Set([...e(c)].filter((I) => I !== S)), !0);
  }
  function p(S) {
    if (e(i).has(S)) {
      y(i, new Set([...e(i)].filter((T) => T !== S)), !0);
      return;
    }
    y(i, new Set(e(i)).add(S), !0), e(l).has(S) || d(S);
  }
  let v = -1;
  Tt(() => {
    const S = a();
    if (S !== v) {
      v = S, e(i).has(n.root) || y(i, new Set(e(i)).add(n.root), !0);
      for (const T of e(i)) d(T);
    }
  });
  const g = /* @__PURE__ */ W(() => {
    const S = [], T = (P, z, F, N, E, D) => {
      const B = e(l).get(P), G = e(i).has(P);
      if (S.push({
        key: P,
        name: z,
        depth: F,
        paths: N,
        bytes: E,
        deeper: D,
        expanded: G,
        here: B?.here ?? null,
        truncated: !!B?.truncated,
        loading: e(c).has(P),
        failed: e(u).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Yl(r(), P)
      }), !(!G || !B))
        for (const U of B.children)
          T(U.path, U.name, F + 1, U.paths, U.bytes, U.deeper);
    }, C = e(l).get(n.root), L = C ? C.children.reduce((P, z) => P + z.paths, 0) + C.here.paths : 0, I = C ? C.children.reduce((P, z) => P + z.bytes, 0) + C.here.bytes : 0;
    return T(n.root, n.root, 0, L, I, !0), S;
  }), k = 8;
  var b = j0(), w = m(h(b), 2);
  gt(w, 17, () => e(g), (S) => S.key, (S, T) => {
    var C = F0(), L = Je(C);
    let I;
    var P = h(L);
    let z;
    var F = m(P, 2);
    {
      var N = (pe) => {
        var ke = P0(), Me = h(ke);
        {
          var Fe = (Ee) => {
            var V = Kt("…");
            x(Ee, V);
          }, ve = (Ee) => {
            var V = R0(), fe = h(V);
            q(() => he(fe, "d", e(T).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Ee, V);
          };
          Q(Me, (Ee) => {
            e(T).loading ? Ee(Fe) : Ee(ve, -1);
          });
        }
        q(() => {
          he(ke, "aria-expanded", e(T).expanded), he(ke, "aria-label", `${e(T).expanded ? "Close" : "Open"} ${e(T).name ?? ""}`), he(ke, "title", e(T).expanded ? "Close" : "Open");
        }), J("click", ke, () => p(e(T).key)), x(pe, ke);
      }, E = (pe) => {
        var ke = z0();
        x(pe, ke);
      };
      Q(F, (pe) => {
        e(T).deeper ? pe(N) : pe(E, -1);
      });
    }
    var D = m(F, 2);
    {
      var B = (pe) => {
        var ke = C0(), Me = h(ke);
        q(() => H(Me, e(T).key)), x(pe, ke);
      }, G = (pe) => {
        var ke = O0(), Me = h(ke);
        q(() => {
          he(ke, "title", `Show the kept files in ${e(T).key ?? ""}`), H(Me, e(T).name);
        }), J("click", ke, () => n.onpick(e(T))), x(pe, ke);
      };
      Q(D, (pe) => {
        e(T).depth === 0 ? pe(B) : pe(G, -1);
      });
    }
    var U = m(D, 2), de = h(U), ce = m(U, 2), ae = h(ce), Z = m(ce, 2), Se = h(Z);
    {
      var se = (pe) => {
        var ke = L0();
        q(() => {
          ke.disabled = o() || e(T).excluded, he(ke, "aria-label", `Exclude ${e(T).name ?? ""}`), he(ke, "title", e(T).excluded ? "Already excluded" : `Exclude everything in ${e(T).key}, subfolders included. Saved at once.`);
        }), J("click", ke, () => n.onexclude(e(T))), x(pe, ke);
      };
      Q(Se, (pe) => {
        e(T).depth > 0 && pe(se);
      });
    }
    var ue = m(L, 2);
    {
      var ne = (pe) => {
        var ke = N0();
        let Me;
        q((Fe) => Me = Ct(ke, "", Me, Fe), [
          () => ({
            "padding-left": `${Math.min(e(T).depth, k) * 11 + 24}px`
          })
        ]), x(pe, ke);
      }, Y = (pe) => {
        var ke = I0();
        let Me;
        var Fe = h(ke);
        q(
          (ve, Ee, V) => {
            Me = Ct(ke, "", Me, ve), H(Fe, `${Ee ?? ""} files directly inside · ${V ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(T).depth, k) * 11 + 24}px`
            }),
            () => vt(e(T).here.paths),
            () => In(e(T).here.bytes)
          ]
        ), x(pe, ke);
      };
      Q(ue, (pe) => {
        e(T).expanded && e(T).failed ? pe(ne) : e(T).expanded && e(T).here && e(T).here.paths > 0 && pe(Y, 1);
      });
    }
    var re = m(ue, 2);
    {
      var ge = (pe) => {
        var ke = D0();
        let Me;
        q((Fe) => Me = Ct(ke, "", Me, Fe), [
          () => ({
            "padding-left": `${Math.min(e(T).depth, k) * 11 + 24}px`
          })
        ]), x(pe, ke);
      };
      Q(re, (pe) => {
        e(T).truncated && pe(ge);
      });
    }
    q(
      (pe, ke, Me) => {
        I = He(L, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(T).key,
          gone: e(T).excluded
        }), z = Ct(P, "", z, pe), H(de, ke), H(ae, Me);
      },
      [
        () => ({ width: `${Math.min(e(T).depth, k) * 11}px` }),
        () => vt(e(T).paths),
        () => In(e(T).bytes)
      ]
    ), x(S, C);
  }), x(t, b), xt();
}
At(["click"]);
var q0 = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), H0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Y0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), U0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), W0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), K0 = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), G0 = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), V0 = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function X0(t, n) {
  yt(n, !0);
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
  let i = /* @__PURE__ */ te(Et(Vf())), c = /* @__PURE__ */ te(!0), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(Et(ql())), p = /* @__PURE__ */ te(Et(window.innerWidth));
  const v = (B) => e(d) === "light" ? B.light : B.dark, g = (B) => B in Qa ? Qa : ya, k = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, b = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const B = localStorage.getItem(a);
    if (B)
      try {
        y(i, Bo(JSON.parse(B)), !0);
        return;
      } catch {
      }
    Dl();
  });
  function w(B) {
    y(i, Bo({ ...e(i), ...B }), !0), localStorage.setItem(a, JSON.stringify(e(i))), y(u, !1);
  }
  function S(B) {
    y(i, Bo(B), !0), localStorage.setItem(a, JSON.stringify(e(i))), y(u, !1);
  }
  function T(B) {
    w({ [B]: g(B)[B] });
  }
  function C() {
    y(d, Hl(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function L() {
    await navigator.clipboard.writeText(e(b)), y(u, !0);
  }
  var I = V0();
  let P;
  var z = h(I), F = m(h(z), 4), N = h(F), E = m(z, 2);
  {
    var D = (B) => {
      var G = G0();
      {
        const je = (Re, Te = Pt, Ge = Pt, Qe = Pt) => {
          var et = q0();
          let it;
          q(() => {
            it = He(et, 1, "undo svelte-1hh0fwb", null, it, { idle: !Ge() }), he(et, "aria-label", `Reset ${Te() ?? ""}`);
          }), J("click", et, function(...pt) {
            Qe()?.apply(this, pt);
          }), x(Re, et);
        };
        var U = m(h(G), 2);
        gt(U, 17, () => r, Zn, (Re, Te) => {
          var Ge = Y0(), Qe = h(Ge), et = h(Qe), it = m(Qe, 2), pt = h(it), Ne = m(it, 2);
          gt(Ne, 17, () => e(Te).rows, Zn, (We, rt) => {
            var st = /* @__PURE__ */ W(() => nr(e(rt), 5));
            let tt = () => e(st)[0], De = () => e(st)[1], ht = () => e(st)[2], zt = () => e(st)[3], Bt = () => e(st)[4];
            const $ = /* @__PURE__ */ W(() => e(i)[tt()] !== g(tt())[tt()]), ie = /* @__PURE__ */ W(() => typeof zt() == "function" ? zt()(e(p)) : zt());
            var Oe = H0();
            let Pe;
            var lt = h(Oe), ct = h(lt), at = m(lt, 2), K = m(at, 2), ye = m(K, 2);
            je(ye, De, () => e($), () => () => T(tt())), q(() => {
              Pe = He(Oe, 1, "row svelte-1hh0fwb", null, Pe, { moved: e($) }), H(ct, De()), he(at, "min", ht()), he(at, "max", e(ie)), he(at, "step", Bt()), he(at, "aria-label", De()), wa(at, e(i)[tt()]), he(K, "min", ht()), he(K, "max", e(ie)), he(K, "step", Bt()), he(K, "aria-label", `${De() ?? ""} value`), wa(K, e(i)[tt()]);
            }), J("input", at, (Le) => w({ [tt()]: Number(Le.currentTarget.value) })), J("input", K, (Le) => w({ [tt()]: Number(Le.currentTarget.value) })), x(We, Oe);
          }), q(() => {
            H(et, e(Te).title), H(pt, e(Te).note);
          }), x(Re, Ge);
        });
        var de = m(U, 2), ce = h(de), ae = m(de, 2), Z = h(ae), Se = m(ae, 2);
        gt(Se, 17, () => Gf, Zn, (Re, Te) => {
          const Ge = /* @__PURE__ */ W(() => v(e(Te))), Qe = /* @__PURE__ */ W(() => e(i)[e(Ge)]), et = /* @__PURE__ */ W(() => e(Te).base[e(Ge)]);
          var it = W0(), pt = h(it), Ne = h(pt), We = m(Ne), rt = h(We), st = m(pt, 2), tt = h(st), De = m(st, 2);
          gt(De, 17, () => o, Zn, ($, ie) => {
            var Oe = /* @__PURE__ */ W(() => nr(e(ie), 3));
            let Pe = () => e(Oe)[0], lt = () => e(Oe)[1], ct = () => e(Oe)[2];
            const at = /* @__PURE__ */ W(() => e(Qe)[Pe()] !== e(et)[Pe()]);
            var K = U0();
            let ye;
            var Le = h(K), le = h(Le), we = m(Le, 2), xe = m(we, 2), X = m(xe, 2);
            je(X, lt, () => e(at), () => () => w({
              [e(Ge)]: { ...e(Qe), [Pe()]: e(et)[Pe()] }
            })), q(() => {
              ye = He(K, 1, "row svelte-1hh0fwb", null, ye, { moved: e(at) }), H(le, lt()), he(we, "max", ct()), he(we, "step", ct() === 1 ? 0.01 : 1), he(we, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${lt() ?? ""}`), wa(we, e(Qe)[Pe()]), he(xe, "max", ct()), he(xe, "step", ct() === 1 ? 0.01 : 1), he(xe, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${lt() ?? ""} value`), wa(xe, e(Qe)[Pe()]);
            }), J("input", we, (_e) => w({
              [e(Ge)]: {
                ...e(Qe),
                [Pe()]: Number(_e.currentTarget.value)
              }
            })), J("input", xe, (_e) => w({
              [e(Ge)]: {
                ...e(Qe),
                [Pe()]: Number(_e.currentTarget.value)
              }
            })), x($, K);
          });
          var ht = m(De, 2);
          let zt;
          var Bt = h(ht);
          q(
            ($, ie) => {
              H(Ne, `${s[e(Te).dark].title ?? ""} `), H(rt, e(d)), H(tt, s[e(Te).dark].note), zt = Ct(ht, "", zt, $), H(Bt, ie);
            },
            [
              () => ({ background: k(e(Qe)) }),
              () => k(e(Qe))
            ]
          ), x(Re, it);
        });
        var se = m(Se, 2), ue = m(h(se), 4);
        let Ue;
        var ne = h(ue), Y = h(ne), re = m(ne, 2);
        je(re, () => "Blur at the edge", () => e(i).blurEdge !== Qa.blurEdge, () => () => T("blurEdge"));
        var ge = m(se, 2), pe = m(h(ge), 4);
        gt(pe, 21, () => l, Zn, (Re, Te) => {
          var Ge = /* @__PURE__ */ W(() => nr(e(Te), 2));
          let Qe = () => e(Ge)[0], et = () => e(Ge)[1];
          var it = K0(), pt = h(it), Ne = h(pt), We = m(pt);
          q(() => {
            H(Ne, Qe()), H(We, ` — ${et() ?? ""}`);
          }), x(Re, it);
        });
        var ke = m(ge, 2), Me = m(h(ke), 4), Fe = h(Me), ve = m(Fe, 2), Ee = m(ve, 2), V = h(Ee), fe = m(Me, 2);
        q(() => {
          H(ce, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), H(Z, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ue = He(ue, 1, "row toggle svelte-1hh0fwb", null, Ue, { moved: e(i).blurEdge !== Qa.blurEdge }), Mf(Y, e(i).blurEdge), H(V, e(u) ? "Copied" : "Copy"), wa(fe, e(b));
        }), J("click", ae, C), J("change", Y, (Re) => w({ blurEdge: Re.currentTarget.checked })), J("click", Fe, () => S(ya)), J("click", ve, () => S(Qa)), J("click", Ee, L);
      }
      x(B, G);
    };
    Q(E, (B) => {
      e(c) && B(D);
    });
  }
  q(() => {
    P = He(I, 1, "tuner svelte-1hh0fwb", null, P, { folded: !e(c) }), he(F, "title", e(c) ? "Fold away" : "Open"), H(N, e(c) ? "–" : "+");
  }), tu("innerWidth", (B) => y(p, B, !0)), J("click", F, () => y(c, !e(c))), x(t, I), xt();
}
At(["click", "input", "change"]);
function $o(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var Z0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), J0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Q0 = /* @__PURE__ */ R('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), $0 = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), eb = /* @__PURE__ */ R("<h2> </h2>"), tb = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), nb = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), ab = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), rb = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), sb = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), ob = /* @__PURE__ */ R("<!> <!> <!>", 1), lb = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), ib = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), cb = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ub = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), db = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), fb = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), hb = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), vb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), gb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), pb = /* @__PURE__ */ R('<button class="svelte-1n46o8q">Add photos</button>'), mb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), bb = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), _b = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function wb(t, n) {
  yt(n, !0);
  const a = location.pathname === "/tune", r = new Fv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? Wp : fp);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(Et([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ te(null), g = /* @__PURE__ */ te(null), k = /* @__PURE__ */ te(null), b = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), S = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ te(!1), C = /* @__PURE__ */ te(!1), L = /* @__PURE__ */ te(!1), I = /* @__PURE__ */ te(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ te(null), z = /* @__PURE__ */ te(null), F = /* @__PURE__ */ te(null), N = /* @__PURE__ */ te(0);
  function E() {
    const f = new URLSearchParams(location.search).get("person");
    return !f || !/^[1-9][0-9]*$/.test(f) ? {} : (history.replaceState(null, "", location.pathname), { person: [f] });
  }
  let D = /* @__PURE__ */ te(null), B = /* @__PURE__ */ te(Et(E())), G = /* @__PURE__ */ te("newest");
  const U = /* @__PURE__ */ W(() => e(G) === "newest" || e(G) === "oldest");
  let de = /* @__PURE__ */ te(Et(
    lg()
    // how much each style counts in Best photos, remembered too
  ));
  const ce = /* @__PURE__ */ W(() => e(D)?.mix?.sorts.includes(e(G)) ? e(D).mix.groups : null);
  let ae = /* @__PURE__ */ te(Et(
    Hf()
    // "above" their days, "beside" them, or "off"
  )), Z = /* @__PURE__ */ te(Et(h0())), Se = /* @__PURE__ */ te(Et(
    Bg()
    // how large the photographs are drawn, remembered too
  )), se = /* @__PURE__ */ te(null), ue = /* @__PURE__ */ te(null), ne = /* @__PURE__ */ te(null), Y = /* @__PURE__ */ te(null), re = /* @__PURE__ */ te(Et({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ge = /* @__PURE__ */ W(() => e(ne) ? e(Y) : e(ue)), pe = /* @__PURE__ */ W(() => e(ne) ? e(re) : e(I)), ke = /* @__PURE__ */ W(() => e(o) === "grid" && !e(ne) && e(I).total === null ? e(z) : null);
  let Me = /* @__PURE__ */ te(null), Fe = /* @__PURE__ */ te(!1), ve = /* @__PURE__ */ te(Et([])), Ee = /* @__PURE__ */ te(null), V = null;
  const fe = /* @__PURE__ */ W(() => yi[e(l)]), je = /* @__PURE__ */ W(() => e(fe).table !== !1), Ue = /* @__PURE__ */ W(() => e(je) || e(fe).tree === !0), Re = /* @__PURE__ */ W(() => e(fe).sheet !== !1 && (e(d) !== null || !e(Ue))), Te = /* @__PURE__ */ W(() => ({
    sort: e(G),
    ...e(ce) && { mix: sg(rg(e(de), e(ce))) },
    ...Object.fromEntries(Object.entries(e(B)).filter(([, f]) => f.length > 0))
  })), Ge = /* @__PURE__ */ W(() => ({ ...e(Te), ...oc(e(Z)) })), Qe = /* @__PURE__ */ W(() => e(B).kind?.length ? { kind: e(B).kind } : {}), et = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Qe) })), it = /* @__PURE__ */ W(() => ({ ...e(et), ...oc(e(Z)) })), pt = /* @__PURE__ */ W(() => e(Z).on ? "deck" : "plain"), Ne = /* @__PURE__ */ W(() => e(ve).map((f) => f.key)), We = /* @__PURE__ */ W(() => G1(e(ve))), rt = /* @__PURE__ */ W(() => Ru(e(Z)));
  Tt(() => {
    e(rt), en(() => {
      y(ve, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && y(F, null);
    });
  }), Tt(() => {
    e(Ge), en(() => {
      y(Ee, null);
    });
  });
  const st = (f) => e(o) === "grid" ? `grid:${JSON.stringify(f)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, tt = /* @__PURE__ */ W(() => st(e(Te))), De = /* @__PURE__ */ W(() => st(e(Ge))), ht = /* @__PURE__ */ W(() => e(fe).rule === !1 || e(p).size === 0 ? [] : e(c).filter((f) => e(p).has(f.key)).map((f) => e(fe).toRule(f, e(i))).filter((f) => f && gu(e(g)?.rules ?? [], f) !== "exclude")), zt = /* @__PURE__ */ W(() => (e(g)?.rules ?? []).filter((f) => f.decision === "exclude" && f.term?.column === "dir_under").map((f) => String(f.term.value).replace(/[\\/]+$/, "").toLowerCase())), Bt = Lf();
  function $(f, M = null) {
    const { text: j, again: ee, soon: be } = Vp(f, sn);
    if (sn && M && ee && e(o) === "grid" && !e(ne) && e(I).total === null) {
      const Ae = String(f).includes("/api/") ? "Your photos did not load" : j;
      y(
        z,
        {
          text: Ae,
          soon: be,
          retries: new Set(e(z)?.retries).add(M)
        },
        !0
      );
      return;
    }
    const Ce = new Set(e(P)?.retries);
    M && ee && Ce.add(M), y(P, { text: j, retries: Ce }, !0);
  }
  function ie() {
    const { retries: f } = e(P);
    y(P, null);
    for (const M of f) M();
  }
  function Oe() {
    for (const f of e(z).retries) f();
  }
  Tt(() => {
    if (!e(ke)?.soon) return;
    const f = setInterval(() => document.hidden || Oe(), 2e4);
    return () => clearInterval(f);
  });
  async function Pe(f, M = null) {
    try {
      return e(P)?.retries.size || y(P, null), await f();
    } catch (j) {
      return $(j, M), null;
    }
  }
  function lt(f, { undo: M = null } = {}) {
    y(F, { text: f, undo: M }, !0);
  }
  const ct = () => e(ge)?.refresh();
  async function at(f) {
    const M = await f;
    return e(P)?.retries.has(ct) && y(P, null), M;
  }
  function K({ error: f, ...M }) {
    return f && $(f, ct), M;
  }
  const ye = au(
    () => {
      y(T, !0), Pe(async () => {
        const f = e(d), M = f?.at === "end" || f?.at === void 0 ? void 0 : 0, { stale: j, value: ee } = await Bt(() => Ot.counts(f, M));
        j || (y(g, ee, !0), y(k, f, !0));
      }).finally(() => {
        y(T, !1);
      });
    },
    220
  );
  async function Le() {
    y(b, "loading");
    const f = await Pe(() => Ot.files());
    y(b, f, !0), y(S, !1), y(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function le(f = !1) {
    if (e(o) !== "triage" || !e(je)) {
      y(c, [], !0);
      return;
    }
    y(L, !0);
    const M = e(fe).name === "source_folder" && e(i) ? { root: e(i) } : {};
    f && (M.live = "1");
    const j = await Pe(() => Ot.screen(e(fe).name, M));
    y(c, j?.rows ?? [], !0), y(L, !1);
  }
  let we = !1;
  Tt(() => {
    e(l), e(o), en(() => {
      y(u, null), y(d, null), y(i, null), nt(), e(o) === "triage" && (le(), ye.now(), we || (we = !0, Le()));
    });
  }), Tt(() => {
    e(i), en(() => {
      e(o) === "triage" && (nt(), le());
    });
  });
  async function xe() {
    await Pe(
      async () => {
        y(D, await Ot.facets(), !0);
      },
      xe
    );
  }
  cn(xe), Tt(() => {
    if (!e(D)) return;
    const f = e(D).stacking?.levels ?? [];
    en(() => {
      const M = v0(e(Z), f);
      M !== e(Z) && y(Z, sc(M), !0);
    });
  });
  function X(f, M) {
    y(B, { ...e(B), [f]: M }, !0);
  }
  function _e(f) {
    if (e(fe).sheet !== !1) {
      if (e(fe).drill && !e(i)) {
        y(u, f.key, !0), y(
          d,
          {
            ...e(fe).toRule(f, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, f.key, !0), ye();
        return;
      }
      y(u, f.key, !0), y(
        d,
        {
          ...e(fe).toRule(f, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ye();
    }
  }
  function Ve(f, M, j) {
    const ee = new Set(e(p)), be = !ee.has(f.key), Ce = j && e(v) !== null ? e(c).findIndex((Ze) => Ze.key === e(v)) : -1, [Ae, Ke] = Ce < 0 ? [M, M] : Ce < M ? [Ce, M] : [M, Ce];
    for (let Ze = Ae; Ze <= Ke; Ze++)
      be ? ee.add(e(c)[Ze].key) : ee.delete(e(c)[Ze].key);
    y(p, ee, !0), y(v, f.key, !0);
  }
  function nt() {
    y(p, /* @__PURE__ */ new Set(), !0), y(v, null);
  }
  function ot(f) {
    y(d, f, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), ye();
  }
  function Ie(f = !1) {
    y(d, null), y(u, null), f && y(i, null), ye.now();
  }
  async function qe() {
    y(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Cc(N), await le(), ye.now();
  }
  async function Xe() {
    if (!e(d)) return;
    y(C, !0);
    const f = e(d).at === "end" ? void 0 : 0, M = await Pe(() => Ot.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(fe).id} ${e(fe).title}`
      },
      f
    ));
    y(C, !1), M && (y(d, null), y(u, null), await qe());
  }
  async function Ye() {
    const f = e(ht);
    if (!f.length) {
      nt();
      return;
    }
    y(C, !0);
    for (const M of f)
      if (!await Pe(() => Ot.addRule({
        column: M.column,
        op: M.op,
        value: M.value,
        decision: "exclude",
        note: `screen ${e(fe).id} ${e(fe).title}`
      }))) break;
    y(C, !1), nt(), y(d, null), y(u, null), await qe();
  }
  async function ut(f) {
    if (!f || Yl(e(zt), f)) return;
    y(C, !0);
    const M = await Pe(() => Ot.addRule({
      column: "dir_under",
      op: "=",
      value: f,
      decision: "exclude",
      note: `screen ${e(fe).id} ${e(fe).title}`
    }));
    y(C, !1), M && await qe();
  }
  const mt = (f) => ut(vu(f.p ?? "")), dt = (f) => ut(f.key);
  async function ft(f) {
    y(C, !0), await Pe(() => Ot.deleteRule(f.id)), y(C, !1), await qe();
  }
  async function Nt(f, M) {
    y(C, !0), await Pe(() => Ot.moveRule(f.id, M)), y(C, !1), await qe();
  }
  async function It() {
    await Pe(async () => {
      y(D, await Ot.facets(), !0);
    });
  }
  async function Lt(f, M) {
    const j = await Pe(() => Ot.override(f.s, M));
    return j ? (y(S, !0), ye(), j.decision) : f.o ?? null;
  }
  async function Ft(f) {
    if (e(o) !== "grid") return Ot.page(e(d), f);
    const M = e(De), j = f ? 1e3 : 200, ee = await at(Ot.photos({ limit: j, ...e(Ge), ...f || {} }));
    return e(ve).length && M === e(De) && y(ve, W1(e(ve), ee.photos.map(wr)), !0), ee;
  }
  const me = (f) => f.m ?? [{ id: f.id, s: f.s, w: f.w, h: f.h }];
  function Be(f, M, j, ee = !1) {
    if (e(o) === "grid") {
      if (e(Fe) && !e(ne)) {
        if (ee && e(Ee) !== null) {
          const be = e(ue)?.itemsBetween(e(Ee), j) ?? [];
          y(ve, Vo(e(ve), be.map(wr), !_t(f)), !0);
        } else
          y(ve, Ni(e(ve), wr(f)), !0);
        y(Ee, j, !0);
        return;
      }
      $e(f, M, j);
      return;
    }
    Pe(() => Ot.revealOrigin(f.id));
  }
  function $e(f, M, j) {
    y(
      se,
      {
        name: f.k ?? null,
        frames: me(f),
        cover: f.id,
        origin: M && i0(M),
        prints: M ? c0(M) : /* @__PURE__ */ new Map(),
        at: j,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const _t = (f) => e(ve).some((M) => M.key === bo(f));
  function Gt(f, M) {
    V = {
      from: e(ve),
      adding: f === null || !_t(f)
    }, M !== null && y(Ee, M, !0);
  }
  function Ut(f) {
    y(ve, Vo(V.from, f.map(wr), V.adding), !0);
  }
  function qt() {
    V = null;
  }
  function Ht() {
    y(ve, [], !0), y(Ee, null);
  }
  function hn() {
    const f = e(ve);
    Ht(), !(f.length < 2) && lt("Selection cleared", {
      undo: () => {
        y(Fe, !0), y(ve, f, !0);
      }
    });
  }
  function Rn(f, M) {
    y(Fe, !0), y(ve, Ni(e(ve), wr(f)), !0), y(Ee, M, !0);
  }
  async function Kn(f, M = !1) {
    const j = e(De), { from: ee, items: be } = await e(ue)?.dayAround(f) ?? { from: f, items: [] };
    !be.length || j !== e(De) || (y(Fe, !0), y(ve, Vo(e(ve), be.map(wr), M || !be.every(_t)), !0), y(Ee, ee, !0));
  }
  function bn(f, M) {
    e(Fe) ? Kn(M) : f && fr({ day: f }, M);
  }
  const vn = /* @__PURE__ */ W(() => e(se) !== null && $o(e(se).at, -1, e(pe).count, e(pe).exhausted) !== null), na = /* @__PURE__ */ W(() => e(se) !== null && $o(e(se).at, 1, e(pe).count, e(pe).exhausted) !== null), aa = 120;
  let Pa = !1, kn = 0;
  async function Ua(f, M = !1) {
    const j = performance.now();
    if (!e(se) || Pa || M && j - kn < aa) return;
    const ee = $o(e(se).at, f, e(pe).count, e(pe).exhausted);
    if (ee !== null) {
      kn = j, Pa = !0;
      try {
        const be = await e(ge)?.walkTo(ee);
        if (!be || !e(se)) return;
        $e(be.item, be.tile, ee), e(se).still = !0;
      } finally {
        Pa = !1;
      }
    }
  }
  Tt(() => {
    const f = e(se)?.at;
    if (f === void 0 || sn && !e(se).still) return;
    const M = setTimeout(
      () => {
        for (const j of [f + 1, f - 1]) {
          const ee = j >= 0 && j < e(pe).count ? e(ge)?.tileAt(j)?.item : null;
          ee && !(sn && ee.m) && (new Image().src = uo(ee.s));
        }
      },
      200
    );
    return () => clearTimeout(M);
  });
  async function Gn() {
    const f = e(se)?.at ?? null;
    y(se, null), await Ha(), f !== null && e(ge)?.focusTile(f);
  }
  function Sn(f) {
    Pe(() => Ot.revealPhoto(f.id));
  }
  let ze = /* @__PURE__ */ te(!1);
  async function za(f) {
    if (e(ze)) return !1;
    y(ze, !0);
    try {
      return await Pe(async () => (await Ot.fixStack(f), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(ue)?.refresh(), await e(ge)?.refresh(), !0) : !1;
    } finally {
      y(ze, !1);
    }
  }
  async function zo(f, M) {
    const { frames: j, cover: ee, taken: be } = e(se), Ce = f === "cover" ? $p(j, M) : f === "remove" ? e1(M) : t1(j, be);
    if (!await za(Ce) || (lt(f === "reset" && j.length === 1 ? "Put back in its stack" : As[f]), !e(se))) return;
    const Ae = f === "remove" ? j.filter((bt) => bt.id !== M.id) : j, Ke = f === "cover" ? M : Ae.find((bt) => bt.id === ee) ?? Ae[0], Ze = await e(ge)?.indexOf(Ke.id) ?? -1;
    if (!e(se)) return;
    if (Ze < 0) {
      y(se, null);
      return;
    }
    const { item: Dt, tile: Wt } = e(ge).tileAt(Ze);
    $e(Dt, Wt, Ze), e(se).still = !0, e(se).taken = f === "remove" ? [...be, M.s] : f === "reset" ? [] : be;
  }
  const As = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Hr() {
    const [f] = e(ve)[0].ids, { photos: M } = e(We);
    if (!await za(Qp(e(ve)))) return;
    Ht(), lt(`Stacked ${vt(M)} photos`);
    const j = await e(ue)?.indexOf(f) ?? -1;
    j >= 0 && e(ue).flash(j);
  }
  function Ca(f, M, j, ee, be) {
    y(Me, { item: f, tile: M, at: j, x: ee, y: be }, !0);
  }
  function Rs() {
    const f = e(Me)?.at ?? null;
    y(Me, null), f !== null && e(ge)?.focusTile(f);
  }
  function Co({ item: f, tile: M, at: j }) {
    return [
      {
        label: f.m?.length > 1 ? "Open stack" : "Open",
        run: () => $e(f, M, j)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => fr({ photo: f.id }, j)
        }
      ],
      ...sn ? [] : [{ label: "Show in folder", run: () => Sn(f) }],
      ...e(ne) ? [] : [
        {
          label: _t(f) ? "Deselect" : "Select",
          run: () => Rn(f, j)
        }
      ],
      ...e(Fe) && !e(ne) && e(U) && e(ae) !== "off" ? [{ label: "Select whole day", run: () => Kn(j, !0) }] : []
    ];
  }
  const ur = (f) => Ot.day({ photo: f, ...e(Qe) }).catch(() => null), Yr = (f) => location.pathname + (f ? `?day=${f}` : "");
  async function dr(f, M) {
    const j = await Pe(() => Ot.day({ ...f, ...e(Qe) }), M);
    return j && !j.day && lt("That photo has no date, so it is not in any day"), j?.day ? j : null;
  }
  let Wa = null;
  async function fr(f, M) {
    const j = await dr(f, () => fr(f, M));
    if (!j || e(ne)) return;
    const ee = f.photo ?? null;
    y(se, null), Wa = M, e(
      ue
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ee, entered: !0 }, "", Yr(j.day)), y(ne, { ...j, photo: ee }, !0);
  }
  async function Ps(f) {
    const M = await dr({ day: f }, () => Ps(f));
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
    y(se, null), y(Me, null), e(ne) && (y(ne, null), await Ha(), Wa !== null && e(ue)?.flash(Wa), Wa = null);
  }
  async function Kr() {
    const f = new URLSearchParams(location.search).get("day"), M = f ? await dr({ day: f }, Kr) : null;
    if (!M) {
      Wr();
      return;
    }
    y(se, null), y(Me, null), y(ne, { ...M, photo: history.state?.photo ?? null }, !0);
  }
  cn(Kr), Tt(() => {
    const f = e(ne)?.photo, M = e(Y);
    !f || !M || en(async () => {
      const j = await M.indexOf(f);
      j < 0 || e(ne)?.photo !== f || (await M.walkTo(j), M.flash(j));
    });
  });
  const Ka = (f) => at(Ot.photos({ limit: 500, ...e(it), ...f || {} }));
  async function zs() {
    const { photos: f } = e(We);
    try {
      await navigator.clipboard.writeText(X1(
        {
          stacking: e(Z),
          sort: e(G),
          filters: e(B)
        },
        e(ve)
      )), lt(`Copied the ${f === 1 ? "id" : "ids"} of ${vt(f)} ${f === 1 ? "photo" : "photos"}`);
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
    f.key !== "Escape" || e(o) !== "grid" || e(se) || e(Me) || document.querySelector(".popover") || (e(ne) ? Ur() : e(ve).length ? hn() : y(Fe, !1));
  }
  Tt(() => {
    document.title = e(ne) ? `${Sa(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Cs = _b();
  wt("popstate", Jt, Kr), wt("keydown", Jt, Ga, !0);
  var Gr = Je(Cs);
  {
    var Os = (f) => {
      var M = Q0(), j = h(M);
      {
        var ee = (Ae) => {
          var Ke = Z0();
          x(Ae, Ke);
        }, be = (Ae) => {
          var Ke = J0(), Ze = Je(Ke), Dt = h(Ze), Wt = m(Ze, 2);
          q(() => H(Dt, e(ke).text)), J("click", Wt, Oe), x(Ae, Ke);
        };
        Q(j, (Ae) => {
          e(ke).soon ? Ae(ee) : Ae(be, -1);
        });
      }
      var Ce = m(j, 2);
      J("click", Ce, () => Pe(Ot.signOut)), x(f, M);
    }, jt = (f) => {
      var M = Ln(), j = Je(M);
      {
        let ee = /* @__PURE__ */ W(() => e(U) ? e(ae) : null), be = /* @__PURE__ */ W(() => !sn && e(Z).on && e(ve).length > 1 ? Hr : null), Ce = /* @__PURE__ */ W(() => sn ? () => Pe(Ot.signOut) : null);
        hf(j, () => e(s), (Ae, Ke) => {
          Ke(Ae, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(B);
            },
            get sort() {
              return e(G);
            },
            get dates() {
              return e(ee);
            },
            get stacking() {
              return e(Z);
            },
            get total() {
              return e(pe).total;
            },
            get tiles() {
              return e(pe).tiles;
            },
            get stacked() {
              return e(pe).stacked;
            },
            get loading() {
              return e(pe).loading;
            },
            get day() {
              return e(ne);
            },
            onday: Ps,
            onleaveday: Ur,
            get selecting() {
              return e(Fe);
            },
            get selectedTally() {
              return e(We);
            },
            onfilter: X,
            onsort: (Ze) => y(G, Ze, !0),
            get mixes() {
              return e(ce);
            },
            get mix() {
              return e(de);
            },
            onmix: (Ze) => y(de, ig(Ze), !0),
            ondates: (Ze) => y(ae, Yf(Ze), !0),
            onstack: (Ze) => y(Z, sc(Ze), !0),
            get size() {
              return e(Se);
            },
            onzoom: (Ze) => y(Se, qg(Ze), !0),
            onclear: () => y(B, {}, !0),
            onselecting: (Ze) => {
              y(Fe, Ze, !0), Ze || hn();
            },
            oncopy: zs,
            get onstackthese() {
              return e(be);
            },
            get fixing() {
              return e(ze);
            },
            ondeselect: hn,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return e(Ce);
            }
          });
        });
      }
      x(f, M);
    };
    Q(Gr, (f) => {
      e(ke) ? f(Os) : e(o) === "grid" && f(jt, 1);
    });
  }
  var fa = m(Gr, 2);
  {
    var Pn = (f) => {
      X0(f, {});
    };
    Q(fa, (f) => {
      a && f(Pn);
    });
  }
  var Oa = m(fa, 2);
  let hr;
  var Ls = h(Oa);
  {
    var Vr = (f) => {
      var M = lb(), j = h(M), ee = m(j, 4);
      gt(ee, 21, () => yi, Zn, (kt, Qt, zn) => {
        var Yt = $0();
        let Mn;
        var Vn = h(Yt), ha = h(Vn), un = m(Vn, 1, !0);
        q(() => {
          Mn = He(Yt, 1, "nav svelte-1n46o8q", null, Mn, { on: zn === e(l) }), he(Yt, "aria-current", zn === e(l) ? "page" : void 0), H(ha, e(Qt).id), H(un, e(Qt).title);
        }), J("click", Yt, () => y(l, zn, !0)), x(kt, Yt);
      });
      var be = m(ee, 2);
      {
        var Ce = (kt) => {
          var Qt = eb(), zn = h(Qt);
          q(() => H(zn, e(fe).picker)), x(kt, Qt);
        };
        Q(be, (kt) => {
          e(fe).picker && kt(Ce);
        });
      }
      var Ae = m(be, 2);
      {
        var Ke = (kt) => {
          var Qt = ob(), zn = Je(Qt);
          {
            var Yt = (un) => {
              var _n = rb(), wn = h(_n);
              {
                var Xn = (sa) => {
                  var oa = tb(), yn = Je(oa), la = /* @__PURE__ */ W(() => Ie.bind(null, !0)), ts = m(yn, 2), ns = h(ts);
                  q(() => H(ns, `in ${e(i) ?? ""}`)), J("click", yn, function(...as) {
                    e(la)?.apply(this, as);
                  }), x(sa, oa);
                }, ra = (sa) => {
                  var oa = ab(), yn = Je(oa), la = h(yn), ts = m(yn, 2);
                  {
                    var ns = (as) => {
                      var Nu = nb();
                      x(as, Nu);
                    };
                    Q(ts, (as) => {
                      e(c)[0]?.scope === "whole inventory" && as(ns);
                    });
                  }
                  q(() => H(la, e(fe).relive)), J("click", yn, () => le(!0)), x(sa, oa);
                };
                Q(wn, (sa) => {
                  e(fe).drill && e(i) ? sa(Xn) : sa(ra, -1);
                });
              }
              x(un, _n);
            };
            Q(zn, (un) => {
              (e(fe).drill && e(i) || e(fe).relive) && un(Yt);
            });
          }
          var Mn = m(zn, 2);
          {
            var Vn = (un) => {
              var _n = sb();
              x(un, _n);
            };
            Q(Mn, (un) => {
              e(L) && un(Vn);
            });
          }
          var ha = m(Mn, 2);
          {
            let un = /* @__PURE__ */ W(() => e(g)?.rules ?? []);
            S0(ha, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(fe);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(p);
              },
              get rules() {
                return e(un);
              },
              get picked() {
                return e(u);
              },
              onpick: _e,
              oncheck: Ve
            });
          }
          x(kt, Qt);
        };
        Q(Ae, (kt) => {
          e(je) && kt(Ke);
        });
      }
      var Ze = m(Ae, 2);
      {
        var Dt = (kt) => {
          B0(kt, {
            get root() {
              return Ir;
            },
            get version() {
              return e(N);
            },
            get excludedDirs() {
              return e(zt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(C);
            },
            onload: (Qt) => Pe(() => Ot.tree(Qt)),
            onpick: _e,
            onexclude: dt
          });
        };
        Q(Ze, (kt) => {
          e(fe).tree && kt(Dt);
        });
      }
      var Wt = m(Ze, 2);
      {
        let kt = /* @__PURE__ */ W(() => e(g)?.rules ?? []), Qt = /* @__PURE__ */ W(() => e(g)?.unmatched ?? null);
        U1(Wt, {
          get rules() {
            return e(kt);
          },
          get unmatched() {
            return e(Qt);
          },
          get busy() {
            return e(C);
          },
          ondelete: ft,
          onmove: Nt
        });
      }
      var bt = m(Wt, 2);
      N1(bt, { oncomplete: It }), J("click", j, () => y(o, "grid")), x(f, M);
    };
    Q(Ls, (f) => {
      e(o) === "triage" && f(Vr);
    });
  }
  var Ns = m(Ls, 2), vr = h(Ns);
  {
    var La = (f) => {
      var M = hb(), j = Je(M), ee = h(j), be = m(j, 2), Ce = h(be), Ae = m(be, 2);
      Yv(Ae, {
        get counts() {
          return e(g);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(w);
        },
        get stale() {
          return e(S);
        },
        get busy() {
          return e(T);
        },
        onfiles: Le
      });
      var Ke = m(Ae, 2);
      {
        var Ze = (Yt) => {
          S1(Yt, {});
        };
        Q(Ke, (Yt) => {
          e(fe).name === "dimensions" && Yt(Ze);
        });
      }
      var Dt = m(Ke, 2);
      {
        var Wt = (Yt) => {
          var Mn = ib(), Vn = h(Mn), ha = h(Vn), un = m(Vn, 2), _n = h(un);
          {
            var wn = (yn) => {
              var la = Kt("Already excluded.");
              x(yn, la);
            }, Xn = (yn) => {
              var la = Kt();
              q(
                (ts, ns) => H(la, `Saves ${ts ?? ""} exclude ${e(ht).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ns ?? ""}`),
                [
                  () => vt(e(ht).length),
                  () => e(ht).length < e(p).size ? ` ${vt(e(p).size - e(ht).length)} already excluded.` : ""
                ]
              ), x(yn, la);
            };
            Q(_n, (yn) => {
              e(ht).length ? yn(Xn, -1) : yn(wn);
            });
          }
          var ra = m(un, 2), sa = h(ra), oa = m(ra, 2);
          q(
            (yn, la) => {
              H(ha, `${yn ?? ""} ticked`), ra.disabled = e(C) || !e(ht).length, H(sa, la), oa.disabled = e(C);
            },
            [
              () => vt(e(p).size),
              () => e(C) ? "Saving…" : `Exclude ${vt(e(ht).length)}`
            ]
          ), J("click", ra, Ye), J("click", oa, nt), x(Yt, Mn);
        };
        Q(Dt, (Yt) => {
          e(p).size && Yt(Wt);
        });
      }
      var bt = m(Dt, 2);
      {
        let Yt = /* @__PURE__ */ W(() => e(k) === e(d) ? e(g) : null);
        j1(bt, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(fe);
          },
          get saving() {
            return e(C);
          },
          get counts() {
            return e(Yt);
          },
          get busy() {
            return e(T);
          },
          onedit: ot,
          onconfirm: Xe,
          onclear: Ie
        });
      }
      var kt = m(bt, 2);
      {
        var Qt = (Yt) => {
          var Mn = cb(), Vn = h(Mn), ha = h(Vn);
          {
            var un = (wn) => {
              var Xn = Kt("No kept files match.");
              x(wn, Xn);
            }, _n = (wn) => {
              var Xn = Kt();
              q((ra) => H(Xn, `${ra ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => vt(e(I).total ?? e(I).count)]), x(wn, Xn);
            };
            Q(ha, (wn) => {
              e(I).exhausted && !e(I).count ? wn(un) : wn(_n, -1);
            });
          }
          x(Yt, Mn);
        }, zn = (Yt) => {
          var Mn = fb(), Vn = h(Mn);
          {
            var ha = (_n) => {
              var wn = ub();
              x(_n, wn);
            }, un = (_n) => {
              var wn = db(), Xn = Je(wn), ra = h(Xn), sa = m(Xn, 2), oa = h(sa);
              q(() => {
                H(ra, `${e(fe).prompt ?? ""} on the left`), H(oa, `Its files appear here${e(fe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(_n, wn);
            };
            Q(Vn, (_n) => {
              e(fe).sheet === !1 ? _n(ha) : _n(un, -1);
            });
          }
          x(Yt, Mn);
        };
        Q(kt, (Yt) => {
          e(Re) ? Yt(Qt) : Yt(zn, -1);
        });
      }
      q(() => {
        H(ee, e(fe).title), H(Ce, e(fe).blurb);
      }), x(f, M);
    };
    Q(vr, (f) => {
      e(o) === "triage" && f(La);
    });
  }
  var Xr = m(vr, 2);
  {
    var Is = (f) => {
      var M = Ln(), j = Je(M);
      io(j, () => e(o), (ee) => {
        {
          let be = /* @__PURE__ */ W(() => e(o) === "grid" ? e(rt) : ""), Ce = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), Ae = /* @__PURE__ */ W(() => e(o) === "triage"), Ke = /* @__PURE__ */ W(() => e(o) === "grid" && e(Fe)), Ze = /* @__PURE__ */ W(() => e(o) === "grid" ? e(pt) : "plain"), Dt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(Se) : void 0), Wt = /* @__PURE__ */ W(() => !e(ne)), bt = /* @__PURE__ */ W(() => e(o) === "grid" && e(U) ? e(G) : null), kt = /* @__PURE__ */ W(() => e(o) === "grid" ? Ca : null);
          mn(
            ac(ee, {
              get key() {
                return e(tt);
              },
              get grouped() {
                return e(be);
              },
              fetchPage: Ft,
              get total() {
                return e(Ce);
              },
              get triage() {
                return e(Ae);
              },
              get excludedDirs() {
                return e(zt);
              },
              get selecting() {
                return e(Ke);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(Ze);
              },
              get tall() {
                return e(Dt);
              },
              get active() {
                return e(Wt);
              },
              get dated() {
                return e(bt);
              },
              get dates() {
                return e(ae);
              },
              onDay: bn,
              get onMenu() {
                return e(kt);
              },
              onActivate: Be,
              onOverride: Lt,
              onExcludeFolder: mt,
              onSweepStart: Gt,
              onSweepMove: Ut,
              onSweepEnd: qt,
              onState: (Qt) => y(I, { ...e(I), ...K(Qt) }, !0)
            }),
            (Qt) => y(ue, Qt, !0),
            () => e(ue)
          );
        }
      }), x(f, M);
    };
    Q(Xr, (f) => {
      (e(Re) || e(o) === "grid") && f(Is);
    });
  }
  var gr = m(Xr, 2);
  {
    var Oo = (f) => {
      var M = bb(), j = h(M);
      {
        var ee = (Ke) => {
          var Ze = vb(), Dt = m(Je(Ze), 2);
          J("click", Dt, Ur), x(Ke, Ze);
        }, be = (Ke) => {
          var Ze = gb(), Dt = m(Je(Ze), 2);
          J("click", Dt, () => y(B, {}, !0)), x(Ke, Ze);
        }, Ce = /* @__PURE__ */ W(() => Object.values(e(B)).some((Ke) => Ke.length)), Ae = (Ke) => {
          var Ze = mb(), Dt = m(Je(Ze), 2);
          {
            var Wt = (bt) => {
              var kt = pb();
              J("click", kt, () => location.assign("/add")), x(bt, kt);
            };
            Q(Dt, (bt) => {
              sn || bt(Wt);
            });
          }
          x(Ke, Ze);
        };
        Q(j, (Ke) => {
          e(ne) ? Ke(ee) : e(Ce) ? Ke(be, 1) : Ke(Ae, -1);
        });
      }
      x(f, M);
    };
    Q(gr, (f) => {
      e(o) === "grid" && e(pe).total === 0 && !e(pe).loading && f(Oo);
    });
  }
  var pr = m(gr, 2);
  {
    var Ds = (f) => {
      {
        let M = /* @__PURE__ */ W(() => JSON.stringify(e(et)));
        mn(
          ac(f, {
            get key() {
              return e(M);
            },
            get grouped() {
              return e(rt);
            },
            fetchPage: Ka,
            get look() {
              return e(pt);
            },
            get tall() {
              return e(Se);
            },
            onMenu: Ca,
            onActivate: Be,
            onState: (j) => y(re, { ...e(re), ...K(j) }, !0)
          }),
          (j) => y(Y, j, !0),
          () => e(Y)
        );
      }
    };
    Q(pr, (f) => {
      e(ne) && f(Ds);
    });
  }
  var Zr = m(Oa, 2);
  {
    var Jr = (f) => {
      {
        let M = /* @__PURE__ */ W(() => sn ? null : e(se).name), j = /* @__PURE__ */ W(() => e(ne) ? null : (be) => fr({ photo: be }, e(se).at)), ee = /* @__PURE__ */ W(() => sn ? null : Sn);
        _1(f, {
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
            return e(ze);
          },
          onfix: zo,
          caption: ur,
          get onsameday() {
            return e(j);
          },
          get back() {
            return e(vn);
          },
          get forward() {
            return e(na);
          },
          onstep: Ua,
          get onreveal() {
            return e(ee);
          },
          onclose: Gn
        });
      }
    };
    Q(Zr, (f) => {
      e(se) && f(Jr);
    });
  }
  var Qr = m(Zr, 2);
  {
    var Fs = (f) => {
      {
        let M = /* @__PURE__ */ W(() => Co(e(Me)));
        lu(f, {
          get x() {
            return e(Me).x;
          },
          get y() {
            return e(Me).y;
          },
          get items() {
            return e(M);
          },
          onclose: Rs
        });
      }
    };
    Q(Qr, (f) => {
      e(Me) && f(Fs);
    });
  }
  var js = m(Qr, 2);
  let $r;
  var es = h(js);
  {
    var _ = (f) => {
      {
        let M = /* @__PURE__ */ W(() => e(P)?.text), j = /* @__PURE__ */ W(() => e(P)?.retries.size ? { label: "Try again", run: ie } : null);
        lc(f, {
          error: !0,
          get text() {
            return e(M);
          },
          get action() {
            return e(j);
          },
          onclose: () => y(P, null)
        });
      }
    };
    Q(es, (f) => {
      e(P) && f(_);
    });
  }
  var A = m(es, 2);
  {
    var O = (f) => {
      var M = Ln(), j = Je(M);
      io(j, () => e(F), (ee) => {
        {
          let be = /* @__PURE__ */ W(() => e(F)?.text), Ce = /* @__PURE__ */ W(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          lc(ee, {
            get text() {
              return e(be);
            },
            get action() {
              return e(Ce);
            },
            onclose: () => y(F, null)
          });
        }
      }), x(f, M);
    };
    Q(A, (f) => {
      e(F) && f(O);
    });
  }
  q(() => {
    hr = He(Oa, 1, "shell", null, hr, { bare: e(o) === "grid" }), $r = He(js, 1, "status", null, $r, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(se) || e(Fe) && !e(ne))
    });
  }), x(t, Cs), xt();
}
At(["click"]);
const Gs = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. The largest are first." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function yb(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function xb(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const kb = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, ic = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var Sb = /* @__PURE__ */ R('<span class="svelte-g686va"> </span>'), Mb = /* @__PURE__ */ R('<button class="svelte-g686va"> <!></button>'), Eb = /* @__PURE__ */ R('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Tb = /* @__PURE__ */ R('<p class="failed svelte-g686va" role="alert"> </p>'), Ab = /* @__PURE__ */ R('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> Hidden from Claude</span>'), Rb = /* @__PURE__ */ R('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/>'), Pb = /* @__PURE__ */ R('<span class="none svelte-g686va"> </span>'), zb = /* @__PURE__ */ R('<span class="badge svelte-g686va"> </span>'), Cb = /* @__PURE__ */ R("<button><!> <!></button>"), Ob = /* @__PURE__ */ R('<p class="svelte-g686va">Loading…</p>'), Lb = /* @__PURE__ */ R('<p class="svelte-g686va"> </p>'), Nb = /* @__PURE__ */ R('<img class="large svelte-g686va" alt=""/>'), Ib = /* @__PURE__ */ R('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"></nav> <p class="svelte-g686va"> <!></p> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!>', 1);
function Db(t, n) {
  yt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ te((() => {
    const Y = new URLSearchParams(location.search).get("list");
    return Gs.find((re) => re.list === Y) ?? Gs[0];
  })()), o = /* @__PURE__ */ te([]), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null), c = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(""), d = null, p = /* @__PURE__ */ te(null), v = 0, g = /* @__PURE__ */ te(
    null
    // the photo the pointer rests on, `{s, x, y}`
  ), k = 0;
  async function b(Y = !1) {
    if (Y && (e(c) || !e(l))) return;
    const re = Y ? v : ++v;
    y(c, !0), y(u, "");
    try {
      const ge = await Ot.out({ list: e(s).list, ...Y ? e(l) : {} });
      if (re !== v) return;
      y(o, Y ? [...e(o), ...ge.photos] : ge.photos), y(l, ge.next), ge.counts && y(i, ge.counts);
    } catch (ge) {
      re === v && y(u, ge.message, !0);
    } finally {
      re === v && y(c, !1);
    }
  }
  function w(Y) {
    history.replaceState(null, "", Y === Gs[0] ? "/out" : `/out?list=${Y.list}`), y(s, Y), y(o, []), y(l, null), d = null, C(), scrollTo(0, 0), b();
  }
  async function S(Y, re) {
    C();
    const ge = Y.shiftKey ? d : null, pe = ge === null ? !e(o)[re].hidden : e(o)[ge].hidden, ke = yb(e(o), re, ge);
    d = re;
    try {
      const Me = await Ot.hide(ke, pe);
      y(o, xb(e(o), Me.photos, Me.hidden)), y(i, { ...e(i), marked: Me.marked }), y(u, "");
    } catch (Me) {
      y(u, Me.message, !0);
    }
  }
  function T(Y, re) {
    if (Y.pointerType !== "mouse" || re.hidden || !re.th) return;
    const ge = Y.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const pe = ge.right + 540 < document.documentElement.clientWidth;
        y(g, {
          s: re.s,
          x: pe ? ge.right + 10 : Math.max(10, ge.left - 530),
          y: Math.max(10, Math.min(ge.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function C() {
    clearTimeout(k), y(g, null);
  }
  cn(() => (document.title = "Triaged out", b(), C)), Tt(() => {
    if (e(o), !e(p) || !e(l)) return;
    const Y = new IntersectionObserver(([re]) => re.isIntersecting && b(!0), { rootMargin: "1200px" });
    return Y.observe(e(p)), () => Y.disconnect();
  });
  var L = Ib();
  wt("scroll", Jt, C);
  var I = Je(L);
  Ro(I, { title: "Triaged out" });
  var P = m(I, 2), z = h(P);
  gt(z, 21, () => Gs, (Y) => Y.list, (Y, re) => {
    var ge = Mb(), pe = h(ge), ke = m(pe);
    {
      var Me = (Fe) => {
        var ve = Sb(), Ee = h(ve);
        q((V) => H(Ee, V), [() => vt(e(i)[e(re).list])]), x(Fe, ve);
      };
      Q(ke, (Fe) => {
        e(i) && Fe(Me);
      });
    }
    q(() => {
      he(ge, "aria-pressed", e(re) === e(s)), H(pe, e(re).title);
    }), J("click", ge, () => w(e(re))), x(Y, ge);
  });
  var F = m(z, 2), N = h(F), E = m(N);
  {
    var D = (Y) => {
      var re = Kt();
      q((ge) => H(re, `Another ${ge ?? ""} have no preview to show.`), [() => vt(e(i).no_preview)]), x(Y, re);
    };
    Q(E, (Y) => {
      e(s).list === "rules" && e(i)?.no_preview && Y(D);
    });
  }
  var B = m(F, 2);
  {
    var G = (Y) => {
      var re = Eb();
      x(Y, re);
    };
    Q(B, (Y) => {
      e(s).list !== "marked" && Y(G);
    });
  }
  var U = m(B, 2);
  {
    var de = (Y) => {
      var re = Tb(), ge = h(re);
      q(() => H(ge, `That did not work: ${e(u) ?? ""}`)), x(Y, re);
    };
    Q(U, (Y) => {
      e(u) && Y(de);
    });
  }
  var ce = m(U, 2);
  gt(ce, 23, () => e(o), (Y) => Y.s, (Y, re, ge) => {
    var pe = Cb();
    let ke, Me;
    var Fe = h(pe);
    {
      var ve = (Re) => {
        var Te = Ab();
        x(Re, Te);
      }, Ee = (Re) => {
        var Te = Rb();
        q(() => he(Te, "src", `/o/${e(re).s ?? ""}.webp`)), x(Re, Te);
      }, V = (Re) => {
        var Te = Pb(), Ge = h(Te);
        q(() => H(Ge, e(re).name ?? "No preview")), x(Re, Te);
      };
      Q(Fe, (Re) => {
        e(re).hidden ? Re(ve) : e(re).th ? Re(Ee, 1) : Re(V, -1);
      });
    }
    var fe = m(Fe, 2);
    {
      var je = (Re) => {
        var Te = zb(), Ge = h(Te);
        q((Qe) => H(Ge, Qe), [() => ic(e(re))]), x(Re, Te);
      }, Ue = /* @__PURE__ */ W(() => ic(e(re)));
      Q(fe, (Re) => {
        e(Ue) && Re(je);
      });
    }
    q(
      (Re) => {
        ke = He(pe, 1, "photo svelte-g686va", null, ke, { hidden: e(re).hidden }), he(pe, "aria-pressed", e(re).hidden), he(pe, "aria-label", `${e(re).name ?? "Unnamed" ?? ""}${e(re).hidden ? ", hidden from Claude" : ""}`), he(pe, "title", e(re).name), Me = Ct(pe, "", Me, Re);
      },
      [
        () => ({
          "--shape": kb(e(re)),
          "background-image": e(re).hidden && e(re).th ? `url(${Bl(e(re).th)})` : null
        })
      ]
    ), J("click", pe, (Re) => S(Re, e(ge))), wt("pointerenter", pe, (Re) => T(Re, e(re))), wt("pointerleave", pe, C), x(Y, pe);
  });
  var ae = m(ce, 2);
  {
    var Z = (Y) => {
      var re = Ob();
      x(Y, re);
    }, Se = (Y) => {
      var re = Lb(), ge = h(re);
      q(() => H(ge, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), x(Y, re);
    };
    Q(ae, (Y) => {
      e(c) ? Y(Z) : !e(o).length && !e(u) && Y(Se, 1);
    });
  }
  var se = m(ae, 2);
  mn(se, (Y) => y(p, Y), () => e(p));
  var ue = m(P, 2);
  {
    var ne = (Y) => {
      var re = Nb();
      let ge;
      q(() => {
        he(re, "src", `/o/${e(g).s ?? ""}.webp?large`), ge = Ct(re, "", ge, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), x(Y, re);
    };
    Q(ue, (Y) => {
      e(g) && Y(ne);
    });
  }
  q(() => H(N, `${e(s).about ?? ""} `)), x(t, L), xt();
}
At(["click"]);
var Fb = /* @__PURE__ */ R('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), jb = /* @__PURE__ */ R('<img class="whole svelte-1v0n1ex" alt=""/>'), Bb = /* @__PURE__ */ R('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Ou(t, n) {
  yt(n, !0);
  let a = oe(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = oe(n, "onpress", 3, () => {
  }), s = oe(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ te(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(k, b) {
    if (k.pointerType !== "mouse") return;
    const w = k.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const S = w.right + 340 < document.documentElement.clientWidth;
        y(
          l,
          {
            s: b.s,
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
  Tt(() => () => clearTimeout(i));
  var d = Bb();
  wt("scroll", Jt, u);
  var p = Je(d);
  gt(p, 23, () => n.faces, (k) => k.id, (k, b, w) => {
    var S = Fb();
    let T;
    var C = h(S);
    q(
      (L, I, P) => {
        he(S, "aria-pressed", L), he(S, "aria-label", `Face ${e(w) + 1}${I ?? ""}`), T = He(S, 1, "svelte-1v0n1ex", null, T, P), he(C, "src", `/f/${e(b).id ?? ""}`);
      },
      [
        () => a().has(e(b).id),
        () => a().has(e(b).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(b).id) })
      ]
    ), J("click", S, () => r()(e(b))), wt("pointerenter", S, (L) => c(L, e(b))), wt("pointerleave", S, u), x(k, S);
  });
  var v = m(p, 2);
  {
    var g = (k) => {
      var b = jb();
      let w;
      q(
        (S) => {
          he(b, "src", S), w = Ct(b, "", w, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Sr(e(l).s)]
      ), x(k, b);
    };
    Q(v, (k) => {
      e(l) && k(g);
    });
  }
  x(t, d), xt();
}
At(["click"]);
const cc = 40;
function qb(t) {
  return {
    likely: t.filter((n) => n.friend),
    others: t.filter((n) => !n.friend)
  };
}
const ja = (t) => t.trim().split(/\s+/).join(" ");
function Hb(t, n, a, r) {
  return r.size ? { action: "name", name: ja(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: ja(t), grp: n.grp };
}
const Yb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Ub(t) {
  return Yb.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function Lu(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Wb = /* @__PURE__ */ R('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Kb = /* @__PURE__ */ R('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Gb = /* @__PURE__ */ R('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function Vb(t, n) {
  yt(n, !0);
  let a = oe(n, "busy", 3, !1), r = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ te(Et(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      y(s, null), y(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      y(s, (await Ot.faces({ grp: n.group.grp })).faces, !0);
    } catch (I) {
      n.onfail(I);
    }
  }
  function i(I) {
    I.preventDefault(), ja(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(Hb(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = Gb(), u = h(c);
  gt(u, 20, () => n.group.faces.slice(0, 8), (I) => I, (I, P) => {
    var z = Wb();
    q(() => he(z, "src", `/f/${P ?? ""}`)), x(I, z);
  });
  var d = m(u, 2), p = h(d), v = m(p, 2), g = m(d, 2), k = h(g), b = h(k), w = m(k, 2), S = h(w), T = m(w, 2), C = m(g, 2);
  {
    var L = (I) => {
      var P = Kb(), z = h(P), F = h(z), N = m(z, 2);
      Ou(N, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (E) => y(o, Lu(e(o), E.id), !0)
      }), q((E) => H(F, E), [
        () => e(o).size ? `${vt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), x(I, P);
    };
    Q(C, (I) => {
      e(s) && I(L);
    });
  }
  q(
    (I, P) => {
      he(p, "aria-label", `Name of this person, in ${n.group.photos ?? ""} photos`), v.disabled = I, H(b, `${P ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), he(w, "aria-expanded", e(s) !== null), H(S, e(s) ? "Hide faces" : "See all faces"), T.disabled = a();
    },
    [
      () => a() || !ja(e(r)),
      () => vt(n.group.photos)
    ]
  ), wt("submit", d, i), _s(p, () => e(r), (I) => y(r, I)), J("click", w, l), J("click", T, () => n.onanswer({ action: "nobody", grp: n.group.grp })), x(t, c), xt();
}
At(["click"]);
var Xb = /* @__PURE__ */ R('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Zb = /* @__PURE__ */ R('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Jb = /* @__PURE__ */ R('<p class="svelte-16n09hc">Loading…</p>'), Qb = /* @__PURE__ */ R('<p class="svelte-16n09hc"> </p>'), $b = /* @__PURE__ */ R('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), e_ = /* @__PURE__ */ R('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), t_ = /* @__PURE__ */ R("<button> </button>"), n_ = /* @__PURE__ */ R('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), a_ = /* @__PURE__ */ R('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), r_ = /* @__PURE__ */ R('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function s_(t, n) {
  yt(n, !0);
  let a = oe(n, "busy", 3, !1), r = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(Et(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ te(""), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(!1);
  Tt(() => {
    n.version;
    const E = n.person.id;
    let D = !0;
    return Ot.faces({ person: E }).then(
      (B) => {
        if (!D) return;
        y(r, B.faces);
        const G = new Set(e(r).map((U) => U.id));
        y(s, new Set([...e(s)].filter((U) => G.has(U))), !0);
      },
      (B) => D && n.onfail(B)
    ), () => D = !1;
  });
  const c = /* @__PURE__ */ W(() => Ub(e(r) ?? [])), u = (E) => y(s, Lu(e(s), E.id), !0);
  async function d(E) {
    await n.onanswer(E) && (y(s, /* @__PURE__ */ new Set(), !0), y(o, ""));
  }
  async function p(E) {
    E.preventDefault();
    const D = ja(e(l));
    if (!D || D === n.person.name) return y(i, !1);
    const B = n.people.find((G) => G.id !== n.person.id && G.name.toLowerCase() === D.toLowerCase());
    B && !confirm(`${B.name} is already here. Make ${n.person.name} and ${B.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: D }) && y(i, !1);
  }
  function v() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const g = (E) => n.onanswer({ action: "yes", person: n.person.id, faces: E });
  var k = r_(), b = Je(k), w = h(b);
  {
    var S = (E) => {
      var D = Xb(), B = h(D);
      Ml(B);
      var G = m(B, 2), U = m(G, 2);
      q(() => G.disabled = a()), wt("submit", D, p), _s(B, () => e(l), (de) => y(l, de)), J("click", U, () => y(i, !1)), x(E, D);
    }, T = (E) => {
      var D = Zb(), B = Je(D), G = h(B), U = m(B, 2), de = h(U), ce = m(U, 2), ae = m(ce, 2);
      q(
        (Z) => {
          H(G, n.person.name), H(de, `See ${Z ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), ae.disabled = a();
        },
        [() => vt(n.person.photos)]
      ), J("click", U, () => location.assign(`/?person=${n.person.id}`)), J("click", ce, () => (y(l, n.person.name, !0), y(i, !0))), J("click", ae, v), x(E, D);
    };
    Q(w, (E) => {
      e(i) ? E(S) : E(T, -1);
    });
  }
  var C = m(b, 2);
  {
    var L = (E) => {
      var D = Jb();
      x(E, D);
    }, I = (E) => {
      var D = Qb(), B = h(D);
      q(() => H(B, `No faces are ${n.person.name ?? ""}’s any more.`)), x(E, D);
    }, P = (E) => {
      var D = e_(), B = Je(D);
      gt(B, 21, () => e(c), (de) => de.level, (de, ce) => {
        var ae = $b(), Z = h(ae), Se = m(Z), se = h(Se);
        q(
          (ue) => {
            H(Z, `${e(ce).title ?? ""} `), H(se, ue);
          },
          [() => vt(e(ce).faces.length)]
        ), J("click", ae, () => document.getElementById(e(ce).level)?.scrollIntoView({ behavior: "smooth" })), x(de, ae);
      });
      var G = m(B, 2), U = h(G);
      q(() => H(U, `Press the ones that are not ${n.person.name ?? ""}.`)), x(E, D);
    };
    Q(C, (E) => {
      e(r) === null ? E(L) : e(c).length ? E(P, -1) : E(I, 1);
    });
  }
  var z = m(C, 2);
  gt(z, 17, () => e(c), (E) => E.level, (E, D) => {
    const B = /* @__PURE__ */ W(() => e(D).faces.filter((ne) => !e(s).has(ne.id)).map((ne) => ne.id));
    var G = n_(), U = h(G), de = h(U), ce = h(de), ae = m(de, 2);
    {
      var Z = (ne) => {
        var Y = t_(), re = h(Y);
        q(() => {
          Y.disabled = a() || !e(B).length, H(re, e(B).length < e(D).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", Y, () => g(e(B))), x(ne, Y);
      };
      Q(ae, (ne) => {
        e(D).level !== "said" && ne(Z);
      });
    }
    var Se = m(U, 2), se = h(Se), ue = m(Se, 2);
    Ou(ue, {
      get faces() {
        return e(D).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), q(() => {
      he(G, "id", e(D).level), H(ce, e(D).title), H(se, e(D).about);
    }), x(E, G);
  });
  var F = m(z, 2);
  {
    var N = (E) => {
      var D = a_(), B = h(D), G = h(B), U = m(B, 2), de = h(U), ce = m(U, 2), ae = m(ce, 2), Z = m(ae, 2);
      q(
        (Se, se) => {
          H(G, Se), U.disabled = a(), H(de, `Not ${n.person.name ?? ""}`), ae.disabled = se;
        },
        [
          () => vt(e(s).size),
          () => a() || !ja(e(o))
        ]
      ), wt("submit", D, (Se) => {
        Se.preventDefault(), ja(e(o)) && d({
          action: "name",
          name: ja(e(o)),
          faces: [...e(s)]
        });
      }), J("click", U, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), _s(ce, () => e(o), (Se) => y(o, Se)), J("click", Z, () => y(s, /* @__PURE__ */ new Set(), !0)), x(E, D);
    };
    Q(F, (E) => {
      e(s).size && E(N);
    });
  }
  x(t, k), xt();
}
At(["click"]);
var o_ = /* @__PURE__ */ R("<option></option>"), l_ = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert"> </p>'), i_ = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), c_ = /* @__PURE__ */ R('<p class="svelte-1rro77u">Loading…</p>'), u_ = /* @__PURE__ */ R('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), d_ = /* @__PURE__ */ R('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), f_ = /* @__PURE__ */ R('<img alt="" draggable="false" class="svelte-1rro77u"/>'), h_ = /* @__PURE__ */ R('<span class="blank svelte-1rro77u"></span>'), v_ = /* @__PURE__ */ R('<span class="unsure svelte-1rro77u"> </span>'), g_ = /* @__PURE__ */ R('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), p_ = /* @__PURE__ */ R('<section class="named svelte-1rro77u" aria-label="Named"></section>'), m_ = /* @__PURE__ */ R("<button>Show more</button>"), b_ = /* @__PURE__ */ R("<button> </button>"), __ = /* @__PURE__ */ R('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), w_ = /* @__PURE__ */ R('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function y_(t, n) {
  yt(n, !0);
  let a = /* @__PURE__ */ te(null), r = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(Et(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ te(Et(cc)), c = /* @__PURE__ */ te(!1);
  const u = /* @__PURE__ */ W(() => e(a)?.people.find((U) => U.id === e(l)) ?? null), d = /* @__PURE__ */ W(() => qb(e(a)?.groups ?? [])), p = /* @__PURE__ */ W(() => e(c) ? [...e(d).likely, ...e(d).others] : e(d).likely), v = (U) => y(r, U.message, !0);
  let g = 0;
  async function k() {
    clearTimeout(g);
    try {
      y(a, await Ot.people()), Cc(o);
    } catch (U) {
      v(U);
    }
    e(a)?.matching && (g = setTimeout(k, 1200));
  }
  async function b(U) {
    if (e(s)) return !1;
    y(s, !0), y(r, "");
    try {
      const { person: de } = await Ot.name(U);
      return await k(), U.action === "rename" && w(de, !0), !0;
    } catch (de) {
      return v(de), !1;
    } finally {
      y(s, !1);
    }
  }
  function w(U, de = !1) {
    const ce = U ? `/people?who=${U}` : "/people";
    de ? history.replaceState(null, "", ce) : history.pushState(null, "", ce), y(l, U, !0), scrollTo(0, 0);
  }
  cn(() => (k(), () => clearTimeout(g))), Tt(() => {
    document.title = e(u) ? `${e(u).name} · People` : "People";
  });
  var S = w_();
  wt("popstate", Jt, () => y(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var T = Je(S);
  Ro(T, { title: "People" });
  var C = m(T, 2);
  gt(C, 21, () => e(a)?.people ?? [], (U) => U.id, (U, de) => {
    var ce = o_(), ae = {};
    q(() => {
      ae !== (ae = e(de).name) && (ce.value = (ce.__value = e(de).name) ?? "");
    }), x(U, ce);
  });
  var L = m(C, 2), I = h(L);
  {
    var P = (U) => {
      var de = l_(), ce = h(de);
      q(() => H(ce, `That did not work: ${e(r) ?? ""}`)), x(U, de);
    };
    Q(I, (U) => {
      e(r) && U(P);
    });
  }
  var z = m(I, 2);
  {
    var F = (U) => {
      var de = i_();
      x(U, de);
    };
    Q(z, (U) => {
      e(a)?.failed && U(F);
    });
  }
  var N = m(z, 2);
  {
    var E = (U) => {
      var de = Ln(), ce = Je(de);
      {
        var ae = (Z) => {
          var Se = c_();
          x(Z, Se);
        };
        Q(ce, (Z) => {
          e(r) || Z(ae);
        });
      }
      x(U, de);
    }, D = (U) => {
      var de = u_();
      x(U, de);
    }, B = (U) => {
      var de = d_(), ce = Je(de), ae = m(ce, 2);
      io(ae, () => e(u).id, (Z) => {
        s_(Z, {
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
          onanswer: b,
          onfail: v
        });
      }), J("click", ce, () => w(null)), x(U, de);
    }, G = (U) => {
      var de = __(), ce = Je(de);
      {
        var ae = (V) => {
          var fe = p_();
          gt(fe, 21, () => e(a).people, (je) => je.id, (je, Ue) => {
            var Re = g_(), Te = h(Re);
            {
              var Ge = (st) => {
                var tt = f_();
                q(() => he(tt, "src", `/f/${e(Ue).face ?? ""}`)), x(st, tt);
              }, Qe = (st) => {
                var tt = h_();
                x(st, tt);
              };
              Q(Te, (st) => {
                e(Ue).face ? st(Ge) : st(Qe, -1);
              });
            }
            var et = m(Te, 2), it = h(et), pt = m(et, 2), Ne = h(pt), We = m(pt, 2);
            {
              var rt = (st) => {
                var tt = v_(), De = h(tt);
                q((ht) => H(De, `${ht ?? ""} to check`), [() => vt(e(Ue).unsure)]), x(st, tt);
              };
              Q(We, (st) => {
                e(Ue).unsure && st(rt);
              });
            }
            q(
              (st) => {
                H(it, e(Ue).name), H(Ne, `${st ?? ""} ${e(Ue).photos === 1 ? "photo" : "photos"}`);
              },
              [() => vt(e(Ue).photos)]
            ), J("click", Re, () => w(e(Ue).id)), x(je, Re);
          }), x(V, fe);
        };
        Q(ce, (V) => {
          e(a).people.length && V(ae);
        });
      }
      var Z = m(ce, 2), Se = h(Z), se = h(Se), ue = m(Se, 2), ne = h(ue);
      {
        var Y = (V) => {
          var fe = Kt("Finding more photos of the people you named…");
          x(V, fe);
        }, re = (V) => {
          var fe = Kt();
          q((je) => H(fe, `${je ?? ""} ${e(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => vt(e(d).likely.length)]), x(V, fe);
        }, ge = (V) => {
          var fe = Kt("Everybody you seem to know has a name.");
          x(V, fe);
        };
        Q(ne, (V) => {
          e(a).matching ? V(Y) : e(d).likely.length ? V(re, 1) : V(ge, -1);
        });
      }
      var pe = m(ue, 2);
      gt(pe, 17, () => e(p).slice(0, e(i)), (V) => V.grp, (V, fe) => {
        Vb(V, {
          get group() {
            return e(fe);
          },
          get busy() {
            return e(s);
          },
          onanswer: b,
          onfail: v
        });
      });
      var ke = m(pe, 2), Me = h(ke);
      {
        var Fe = (V) => {
          var fe = m_();
          J("click", fe, () => y(i, e(i) + cc)), x(V, fe);
        };
        Q(Me, (V) => {
          e(p).length > e(i) && V(Fe);
        });
      }
      var ve = m(Me, 2);
      {
        var Ee = (V) => {
          var fe = b_(), je = h(fe);
          q((Ue) => H(je, `Include ${Ue ?? ""} who look like strangers`), [() => vt(e(d).others.length)]), J("click", fe, () => y(c, !0)), x(V, fe);
        };
        Q(ve, (V) => {
          e(d).others.length && !e(c) && V(Ee);
        });
      }
      q(() => H(se, e(a).people.length ? "Who else is here" : "Who is here")), x(U, de);
    };
    Q(N, (U) => {
      e(a) === null ? U(E) : e(a).ready ? e(u) ? U(B, 2) : U(G, -1) : U(D, 1);
    });
  }
  x(t, S), xt();
}
At(["click"]);
Ih();
Dl();
const x_ = { "/add": Lv, "/people": y_, "/out": Db };
sf(x_[location.pathname] ?? wb, { target: document.getElementById("app") });
