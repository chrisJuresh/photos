var yo = Array.isArray, Bu = Array.prototype.indexOf, ao = Array.prototype.includes, xo = Array.from, Hu = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, qu = Object.getOwnPropertyDescriptors, hc = Object.prototype, Yu = Array.prototype, xl = Object.getPrototypeOf, Jl = Object.isExtensible;
function Uu(n) {
  return typeof n == "function";
}
const Ct = () => {
};
function Wu(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function gc() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function kl(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function nr(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const fn = 2, zr = 4, ko = 8, pc = 1 << 24, qn = 16, Un = 32, Ea = 64, el = 128, Yn = 512, on = 1024, ln = 2048, ea = 4096, xn = 8192, Nn = 16384, cr = 32768, tl = 1 << 25, Ta = 65536, ro = 1 << 17, Ku = 1 << 18, Fr = 1 << 19, Gu = 1 << 20, ia = 1 << 25, lr = 65536, so = 1 << 21, Tr = 1 << 22, Ba = 1 << 23, ar = Symbol("$state"), Vu = Symbol("legacy props"), Xu = Symbol(""), mc = Symbol("attributes"), nl = Symbol("class"), al = Symbol("style"), rl = Symbol("text"), Xs = Symbol("form reset"), ks = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Zu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function _c(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ju() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Qu(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function $u(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ed() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function td(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function nd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ad(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function rd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function sd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function od() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ld() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const id = 1, cd = 2, bc = 4, ud = 8, dd = 16, fd = 1, vd = 4, hd = 8, gd = 16, pd = 1, md = 2, _d = 4, wc = 1, bd = 2, rn = Symbol("uninitialized"), wd = "http://www.w3.org/1999/xhtml";
function yd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function xd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function kd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function yc(n) {
  return n === this.v;
}
function Sd(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function xc(n) {
  return !Sd(n, this.v);
}
const Md = [];
function Ql(n, t = !1, a = !1) {
  return Zs(n, /* @__PURE__ */ new Map(), "", Md, null, a);
}
function Zs(n, t, a, r, s = null, o = !1) {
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
    if (yo(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Zs(u, t, a, r, null, o));
      }
      return i;
    }
    if (xl(n) === hc) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Zs(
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
      return Zs(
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
let pn = null;
function Cr(n) {
  pn = n;
}
function kt(n, t = !1, a) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Tt
    ),
    l: null
  };
}
function St(n) {
  var t = (
    /** @type {ComponentContext} */
    pn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Yc(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, pn = t.p, n ?? /** @type {T} */
  {};
}
function kc() {
  return !0;
}
let er = [];
function Sc() {
  var n = er;
  er = [], Wu(n);
}
function Jn(n) {
  if (er.length === 0 && !hs) {
    var t = er;
    queueMicrotask(() => {
      t === er && Sc();
    });
  }
  er.push(n);
}
function Ed() {
  for (; er.length > 0; )
    Sc();
}
function Mc(n) {
  var t = Tt;
  if (t === null)
    return zt.f |= Ba, n;
  if ((t.f & cr) === 0 && (t.f & zr) === 0)
    throw n;
  Fa(n, t);
}
function Fa(n, t) {
  if (!(t !== null && (t.f & Nn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & el) !== 0) {
        if ((t.f & cr) === 0)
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
const Td = -7169;
function Jt(n, t) {
  n.f = n.f & Td | t;
}
function Sl(n) {
  (n.f & Yn) !== 0 || n.deps === null ? Jt(n, on) : Jt(n, ea);
}
function Ec(n) {
  if (n !== null)
    for (const t of n)
      (t.f & fn) === 0 || (t.f & lr) === 0 || (t.f ^= lr, Ec(
        /** @type {Derived} */
        t.deps
      ));
}
function Tc(n, t, a) {
  (n.f & ln) !== 0 ? t.add(n) : (n.f & ea) !== 0 && a.add(n), Ec(n.deps), Jt(n, on);
}
let Hs = !1;
function Ad(n) {
  var t = Hs;
  try {
    return Hs = !1, [n(), Hs];
  } finally {
    Hs = t;
  }
}
function Ml(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Jn(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let $l = !1;
function Rd() {
  $l || ($l = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Xs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Pd(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Es(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function da(n) {
  var t = zt, a = Tt;
  Wn(null), ua(null);
  try {
    return n();
  } finally {
    Wn(t), ua(a);
  }
}
function zd(n, t, a, r = a) {
  n.addEventListener(t, () => da(a));
  const s = (
    /** @type {any} */
    n[Xs]
  );
  s ? n[Xs] = () => {
    s(), r(!0);
  } : n[Xs] = () => r(!0), Rd();
}
function Ac(n) {
  let t = 0, a = ir(0), r;
  return () => {
    Rl() && (e(a), So(() => (t === 0 && (r = en(() => n(() => gs(a)))), t += 1, () => {
      Jn(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, gs(a));
      });
    })));
  };
}
var Cd = Ta | Fr;
function Od(n, t, a, r) {
  new Ld(n, t, a, r);
}
class Ld {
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
  #_ = Ac(() => (this.#d = ir(this.#g), () => {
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
        Tt
      );
      l.b = this, l.f |= el, r(o);
    }, this.parent = /** @type {Effect} */
    Tt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Br(() => {
      this.#v();
    }, Cd);
  }
  #m() {
    try {
      this.#o = Bn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Jn(s), a && (this.#i = Bn(() => {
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
        kd();
        return;
      }
      a = !0, r && ld(), this.#i !== null && sr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Fa(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Bn(() => t(this.#e)), Jn(() => {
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
        var t = this.#s = document.createDocumentFragment();
        zl(this.#o, t);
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
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Tc(t, this.#f, this.#p);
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
    var a = Tt, r = zt, s = pn;
    ua(this.#r), Wn(this.#r), Cr(this.#r.ctx);
    try {
      return Ha.ensure(), t();
    } catch (o) {
      return Mc(o), null;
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
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && sr(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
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
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Et?.is_fork ? (this.#o && Et.skip_effect(this.#o), this.#a && Et.skip_effect(this.#a), this.#i && Et.skip_effect(this.#i), Et.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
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
        s = this.transform_error(t);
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
function Nd(n, t, a, r) {
  const s = ms;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Tt
  ), c = Id(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        r([...l, ...m]);
      } catch (k) {
        Fa(k, i);
      }
      oo();
    }
  }
  var p = Rc();
  if (a.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ Dd(m))).then(d).catch((m) => Fa(m, i)).finally(p);
  }
  u ? u.then(() => {
    c(), h(), oo();
  }) : h();
}
function Id() {
  var n = (
    /** @type {Effect} */
    Tt
  ), t = zt, a = pn, r = (
    /** @type {Batch} */
    Et
  );
  return function(o = !0) {
    ua(n), Wn(t), Cr(a), o && (n.f & Nn) === 0 && (r?.activate(), r?.apply());
  };
}
function oo(n = !0) {
  ua(null), Wn(null), Cr(null), n && Et?.deactivate();
}
function Rc() {
  var n = (
    /** @type {Effect} */
    Tt
  ), t = n.b, a = (
    /** @type {Batch} */
    Et
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function ms(n) {
  var t = fn | ln;
  return Tt !== null && (Tt.f |= Fr), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: yc,
    f: t,
    fn: n,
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
function Dd(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Tt
  );
  r === null && Ju();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ir(
    /** @type {V} */
    rn
  ), l = !zt, i = /* @__PURE__ */ new Set();
  return Qd(() => {
    var c = (
      /** @type {Effect} */
      Tt
    ), u = gc();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (m) => {
        m !== ks && u.reject(m);
      }).finally(oo);
    } catch (m) {
      u.reject(m), oo();
    }
    var d = (
      /** @type {Batch} */
      Et
    );
    if (l) {
      if ((c.f & cr) !== 0)
        var p = Rc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(is);
      else
        for (const m of i.values())
          m.reject(is);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (m, k = void 0) => {
      p?.(), i.delete(u), k !== is && (d.activate(), k ? (o.f |= Ba, Or(o, k)) : ((o.f & Ba) !== 0 && (o.f ^= Ba), Or(o, m)), d.deactivate());
    };
    u.promise.then(h, (m) => h(null, m || "unknown"));
  }), Es(() => {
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
function U(n) {
  const t = /* @__PURE__ */ ms(n);
  return Vc(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ss(n) {
  const t = /* @__PURE__ */ ms(n);
  return t.equals = xc, t;
}
function Fd(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      An(
        /** @type {Effect} */
        t[a]
      );
  }
}
function El(n) {
  var t, a = Tt, r = n.parent;
  if (!Aa && r !== null && n.v !== rn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Nn | xn)) !== 0)
    return yd(), n.v;
  ua(r);
  try {
    n.f &= ~lr, Fd(n), t = Qc(n);
  } finally {
    ua(a);
  }
  return t;
}
function Pc(n) {
  var t = El(n);
  if (!n.equals(t) && (n.wv = Zc(), (!Et?.is_fork || n.deps === null) && (Et !== null ? (Et.capture(n, t, !0), sl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    Jt(n, on);
    return;
  }
  Aa || (Qn !== null ? (Rl() || Et?.is_fork) && Qn.set(n, t) : Sl(n));
}
function jd(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && da(() => {
        t.ac.abort(ks), t.ac = null;
      }), t.fn !== null && (t.teardown = Ct), _s(t, 0), Pl(t));
}
function zc(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Lr(t);
}
let Lo = null, mr = null, Et = null, sl = null, Qn = null, ol = null, hs = !1, No = !1, kr = null, Js = null;
var ei = 0;
let Bd = 1;
class Ha {
  id = Bd++;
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
        Jt(s, ln), a(s);
      for (s of r.m)
        Jt(s, ea), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, ei++ > 1e3 && (this.#h(), qd());
    for (const c of this.#c)
      this.#u.delete(c), Jt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Jt(c, ea), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = kr = [], r = [], s = Js = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Lc(c), this.#_() || this.discard(), u;
      }
    if (Et = null, s.length > 0) {
      var o = Ha.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (kr = null, Js = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Oc(c, u);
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
  #y(t, a, r) {
    t.f ^= on;
    for (var s = t.first; s !== null; ) {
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
    this.oncommit(() => t.discard()), t.#h(), Et = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Tc(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== rn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Ba) === 0 && (this.current.set(t, [a, r]), Qn?.set(t, a)), this.is_fork || (t.v = a);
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
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(is);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let p = Lo; p !== null; p = p.#t) {
      var t = p.id < this.id, a = [];
      for (const [h, [m, k]] of this.current) {
        if (p.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(h)[0]
          );
          if (t && m !== r)
            p.current.set(h, [m, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const k = p.async_deriveds.get(h);
          k && m.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...p.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        p.current.get(h)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && p.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              p.unskip_effect(h, (m) => {
                (m.f & (qn | Tr)) !== 0 ? p.schedule(m) : p.#v([m]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Cc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([h, m]) => {
            const k = this.current.get(h);
            return k ? k[0] !== m[0] || k[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Nn | xn | ro)) === 0 && Tl(h, u, i) && ((h.f & (Tr | qn)) !== 0 ? (Jt(h, ln), p.schedule(h)) : p.#c.add(h));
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
    this.#d || (this.#d = !0, Jn(() => {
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
    return (this.#i ??= gc()).promise;
  }
  static ensure() {
    if (Et === null) {
      const t = Et = new Ha();
      !No && !hs && Jn(() => {
        t.#e || t.flush();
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
  schedule(t) {
    if (ol = t, t.b?.is_pending && (t.f & (zr | ko | pc)) !== 0 && (t.f & cr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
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
      var t = this.#n, a = this.#t;
      t === null ? Lo = a : t.#t = a, a === null ? mr = t : a.#n = t, this.linked = !1;
    }
  }
}
function Hd(n) {
  var t = hs;
  hs = !0;
  try {
    for (var a; ; ) {
      if (Ed(), Et === null)
        return (
          /** @type {T} */
          a
        );
      Et.flush();
    }
  } finally {
    hs = t;
  }
}
function qd() {
  try {
    nd();
  } catch (n) {
    Fa(n, ol);
  }
}
let ma = null;
function ti(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (Nn | xn)) === 0 && Ts(r) && (ma = /* @__PURE__ */ new Set(), Lr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Wc(r), ma?.size > 0)) {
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
function Cc(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & fn) !== 0 ? Cc(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Tr | qn)) !== 0 && (o & ln) === 0 && Tl(s, t, r) && (Jt(s, ln), Al(
        /** @type {Effect} */
        s
      ));
    }
}
function Tl(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (ao.call(t, s))
        return !0;
      if ((s.f & fn) !== 0 && Tl(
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
function Al(n) {
  Et.schedule(n);
}
function Oc(n, t) {
  if (!((n.f & Un) !== 0 && (n.f & on) !== 0)) {
    (n.f & ln) !== 0 ? t.d.push(n) : (n.f & ea) !== 0 && t.m.push(n), Jt(n, on);
    for (var a = n.first; a !== null; )
      Oc(a, t), a = a.next;
  }
}
function Lc(n) {
  Jt(n, on);
  for (var t = n.first; t !== null; )
    Lc(t), t = t.next;
}
let lo = /* @__PURE__ */ new Set();
const rr = /* @__PURE__ */ new Map();
let Nc = !1;
function ir(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: yc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function te(n, t) {
  const a = ir(n);
  return Vc(a), a;
}
// @__NO_SIDE_EFFECTS__
function Yd(n, t = !1, a = !0) {
  const r = ir(n);
  return t || (r.equals = xc), r;
}
function y(n, t, a = !1) {
  zt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (zt.f & ro) !== 0) && kc() && (zt.f & (fn | qn | Tr | ro)) !== 0 && (ca === null || !ca.has(n)) && od();
  let r = a ? At(t) : t;
  return Or(n, r, Js);
}
function Or(n, t, a = null) {
  if (!n.equals(t)) {
    rr.set(n, Aa ? t : n.v);
    var r = Ha.ensure();
    if (r.capture(n, t), (n.f & fn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & ln) !== 0 && El(s), Qn === null && Sl(s);
    }
    n.wv = Zc(), Dc(n, ln, a), Tt !== null && (Tt.f & on) !== 0 && (Tt.f & (Un | Ea)) === 0 && (Fn === null ? tf([n]) : Fn.push(n)), !r.is_fork && lo.size > 0 && !Nc && Ud();
  }
  return t;
}
function Ud() {
  Nc = !1;
  for (const n of lo) {
    (n.f & on) !== 0 && Jt(n, ea);
    let t;
    try {
      t = Ts(n);
    } catch {
      t = !0;
    }
    t && Lr(n);
  }
  lo.clear();
}
function Ic(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return y(n, a), r;
}
function gs(n) {
  y(n, n.v + 1);
}
function Dc(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & ln) === 0;
      if (c && Jt(l, t), (i & ro) !== 0)
        lo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & fn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & lr) === 0 && (i & Yn && (Tt === null || (Tt.f & so) === 0) && (l.f |= lr), Dc(u, ea, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & qn) !== 0 && ma !== null && ma.add(d), a !== null ? a.push(d) : Al(d);
      }
    }
}
function At(n) {
  if (typeof n != "object" || n === null || ar in n)
    return n;
  const t = xl(n);
  if (t !== hc && t !== Yu)
    return n;
  var a = /* @__PURE__ */ new Map(), r = yo(n), s = /* @__PURE__ */ te(0), o = or, l = (i) => {
    if (or === o)
      return i();
    var c = zt, u = or;
    Wn(null), ri(o);
    var d = i();
    return Wn(c), ri(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ te(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && rd();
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
          return n;
        var d = a.get(c), p = c in i;
        if (d === void 0 && (!p || Er(i, c)?.writable) && (d = l(() => {
          var m = At(p ? i[c] : rn), k = /* @__PURE__ */ te(m);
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
          var p = a.get(c), h = p?.v;
          if (p !== void 0 && h !== rn)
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
            var h = d ? At(i[c]) : rn, m = /* @__PURE__ */ te(h);
            return m;
          }), a.set(c, u));
          var p = e(u);
          if (p === rn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = a.get(c), h = c in i;
        if (r && c === "length")
          for (var m = u; m < /** @type {Source<number>} */
          p.v; m += 1) {
            var k = a.get(m + "");
            k !== void 0 ? y(k, rn) : m in i && (k = l(() => /* @__PURE__ */ te(rn)), a.set(m + "", k));
          }
        if (p === void 0)
          (!h || Er(i, c)?.writable) && (p = l(() => /* @__PURE__ */ te(void 0)), y(p, At(u)), a.set(c, p));
        else {
          h = p.v !== rn;
          var _ = l(() => At(u));
          y(p, _);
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
        var c = Reflect.ownKeys(i).filter((p) => {
          var h = a.get(p);
          return h === void 0 || h.v !== rn;
        });
        for (var [u, d] of a)
          d.v !== rn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        sd();
      }
    }
  );
}
function ni(n) {
  try {
    if (n !== null && typeof n == "object" && ar in n)
      return n[ar];
  } catch {
  }
  return n;
}
function Wd(n, t) {
  return Object.is(ni(n), ni(t));
}
var Gt, Fc, jc, Bc, Hc;
function Kd() {
  if (Gt === void 0) {
    Gt = window, Fc = document, jc = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Bc = Er(t, "firstChild").get, Hc = Er(t, "nextSibling").get, Jl(n) && (n[nl] = void 0, n[mc] = null, n[al] = void 0, n.__e = void 0), Jl(a) && (a[rl] = void 0);
  }
}
function ka(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function _a(n) {
  return (
    /** @type {TemplateNode | null} */
    Bc.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function Ms(n) {
  return (
    /** @type {TemplateNode | null} */
    Hc.call(n)
  );
}
function v(n, t) {
  return /* @__PURE__ */ _a(n);
}
function Je(n, t = !1) {
  {
    var a = /* @__PURE__ */ _a(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Ms(a) : a;
  }
}
function g(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Ms(r);
  return r;
}
function Gd(n) {
  n.textContent = "";
}
function qc() {
  return !1;
}
function Vd(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Xd(n) {
  Tt === null && (zt === null && td(), ed()), Aa && $u();
}
function Zd(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function Ra(n, t) {
  var a = Tt;
  a !== null && (a.f & xn) !== 0 && (n |= xn);
  var r = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: n | ln | Yn,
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
  Et?.register_created_effect(r);
  var s = r;
  if ((n & zr) !== 0)
    kr !== null ? kr.push(r) : Ha.ensure().schedule(r);
  else if (t !== null) {
    try {
      Lr(r);
    } catch (l) {
      throw An(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fr) === 0 && (s = s.first, (n & qn) !== 0 && (n & Ta) !== 0 && s !== null && (s.f |= Ta));
  }
  if (s !== null && (s.parent = a, a !== null && Zd(s, a), zt !== null && (zt.f & fn) !== 0 && (n & Ea) === 0)) {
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
function Es(n) {
  const t = Ra(ko, null);
  return Jt(t, on), t.teardown = n, t;
}
function Rt(n) {
  Xd();
  var t = (
    /** @type {Effect} */
    Tt.f
  ), a = !zt && (t & Un) !== 0 && pn !== null && !pn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      pn
    );
    (r.e ??= []).push(n);
  } else
    return Yc(n);
}
function Yc(n) {
  return Ra(zr | Gu, n);
}
function Jd(n) {
  Ha.ensure();
  const t = Ra(Ea | Fr, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? sr(t, () => {
      An(t), r(void 0);
    }) : (An(t), r(void 0));
  });
}
function jr(n) {
  return Ra(zr, n);
}
function Qd(n) {
  return Ra(Tr | Fr, n);
}
function So(n, t = 0) {
  return Ra(ko | t, n);
}
function H(n, t = [], a = [], r = []) {
  Nd(r, t, a, (s) => {
    Ra(ko, () => {
      n(...s.map(e));
    });
  });
}
function Br(n, t = 0) {
  var a = Ra(qn | t, n);
  return a;
}
function Bn(n) {
  return Ra(Un | Fr, n);
}
function Uc(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = Aa, r = zt;
    ai(!0), Wn(null);
    try {
      t.call(null);
    } finally {
      ai(a), Wn(r);
    }
  }
}
function Pl(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && da(() => {
      s.abort(ks);
    });
    var r = a.next;
    (a.f & Ea) !== 0 ? a.parent = null : An(a, t), a = r;
  }
}
function $d(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Un) === 0 && An(t), t = a;
  }
}
function An(n, t = !0) {
  var a = !1;
  (t || (n.f & Ku) !== 0) && n.nodes !== null && n.nodes.end !== null && (ef(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= tl, Pl(n, t && !a), _s(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Uc(n), n.f ^= tl, n.f |= Nn;
  var s = n.parent;
  s !== null && s.first !== null && Wc(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function ef(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ Ms(n);
    n.remove(), n = a;
  }
}
function Wc(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function sr(n, t, a = !0) {
  var r = [];
  Kc(n, r, !0);
  var s = () => {
    a && An(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Kc(n, t, a) {
  if ((n.f & xn) === 0) {
    n.f ^= xn;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ea) === 0) {
        var l = (s.f & Ta) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (n.f & qn) !== 0;
        Kc(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function io(n) {
  Gc(n, !0);
}
function Gc(n, t) {
  if ((n.f & xn) !== 0) {
    n.f ^= xn, (n.f & on) === 0 && (Jt(n, ln), Ha.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & Ta) !== 0 || (a.f & Un) !== 0;
      Gc(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function zl(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Ms(a);
      t.append(a), a = s;
    }
}
let Qs = !1, Aa = !1;
function ai(n) {
  Aa = n;
}
let zt = null, $n = !1;
function Wn(n) {
  zt = n;
}
let Tt = null;
function ua(n) {
  Tt = n;
}
let ca = null;
function Vc(n) {
  zt !== null && (ca ??= /* @__PURE__ */ new Set()).add(n);
}
let En = null, Ln = 0, Fn = null;
function tf(n) {
  Fn = n;
}
let Xc = 1, tr = 0, or = tr;
function ri(n) {
  or = n;
}
function Zc() {
  return ++Xc;
}
function Ts(n) {
  var t = n.f;
  if ((t & ln) !== 0)
    return !0;
  if (t & fn && (n.f &= ~lr), (t & ea) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ts(
        /** @type {Derived} */
        o
      ) && Pc(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Jt(n, on);
  }
  return !1;
}
function Jc(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(ca !== null && ca.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & fn) !== 0 ? Jc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? Jt(o, ln) : (o.f & on) !== 0 && Jt(o, ea), Al(
        /** @type {Effect} */
        o
      ));
    }
}
function Qc(n) {
  var t = En, a = Ln, r = Fn, s = zt, o = ca, l = pn, i = $n, c = or, u = n.f;
  En = /** @type {null | Value[]} */
  null, Ln = 0, Fn = null, zt = (u & (Un | Ea)) === 0 ? n : null, ca = null, Cr(n.ctx), $n = !1, or = ++tr, n.ac !== null && (da(() => {
    n.ac.abort(ks);
  }), n.ac = null);
  try {
    n.f |= so;
    var d = (
      /** @type {Function} */
      n.fn
    ), p = d();
    n.f |= cr;
    var h = n.deps, m = Et?.is_fork;
    if (En !== null) {
      var k;
      if (m || _s(n, Ln), h !== null && Ln > 0)
        for (h.length = Ln + En.length, k = 0; k < En.length; k++)
          h[Ln + k] = En[k];
      else
        n.deps = h = En;
      if (Rl() && (n.f & Yn) !== 0)
        for (k = Ln; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !m && h !== null && Ln < h.length && (_s(n, Ln), h.length = Ln);
    if (kc() && Fn !== null && !$n && h !== null && (n.f & (fn | ea | ln)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Fn.length; k++)
        Jc(
          Fn[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (tr++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = tr;
      if (t !== null)
        for (const _ of t)
          _.rv = tr;
      Fn !== null && (r === null ? r = Fn : r.push(.../** @type {Source[]} */
      Fn));
    }
    return (n.f & Ba) !== 0 && (n.f ^= Ba), p;
  } catch (_) {
    return Mc(_);
  } finally {
    n.f ^= so, En = t, Ln = a, Fn = r, zt = s, ca = o, Cr(l), $n = i, or = c;
  }
}
function nf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Bu.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & fn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (En === null || !ao.call(En, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~lr), o.v !== rn && Sl(o), o.ac !== null && da(() => {
      o.ac.abort(ks), o.ac = null, Jt(o, ln);
    }), jd(o), _s(o, 0);
  }
}
function _s(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      nf(n, a[r]);
}
function Lr(n) {
  var t = n.f;
  if ((t & Nn) === 0) {
    Jt(n, on);
    var a = Tt, r = Qs;
    Tt = n, Qs = (t & (Un | Ea)) === 0;
    try {
      (t & (qn | pc)) !== 0 ? $d(n) : Pl(n), Uc(n);
      var s = Qc(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Xc;
      var o;
    } finally {
      Qs = r, Tt = a;
    }
  }
}
async function qa() {
  await Promise.resolve(), Hd();
}
function e(n) {
  var t = n.f, a = (t & fn) !== 0;
  if (zt !== null && !$n) {
    var r = Tt !== null && (Tt.f & Nn) !== 0;
    if (!r && (ca === null || !ca.has(n))) {
      var s = zt.deps;
      if ((zt.f & so) !== 0)
        n.rv < tr && (n.rv = tr, En === null && s !== null && s[Ln] === n ? Ln++ : En === null ? En = [n] : En.push(n));
      else {
        zt.deps ??= [], ao.call(zt.deps, n) || zt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [zt] : ao.call(o, zt) || o.push(zt);
      }
    }
  }
  if (Aa && rr.has(n))
    return rr.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (Aa) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || eu(l)) && (i = El(l)), rr.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && zt !== null && (Qs || (zt.f & Yn) !== 0), u = (l.f & cr) === 0;
    Ts(l) && (c && (l.f |= Yn), Pc(l)), c && !u && (zc(l), $c(l));
  }
  if (Qn?.has(n))
    return Qn.get(n);
  if ((n.f & Ba) !== 0)
    throw n.v;
  return n.v;
}
function $c(n) {
  if (n.f |= Yn, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & fn) !== 0 && (t.f & Yn) === 0 && (zc(
        /** @type {Derived} */
        t
      ), $c(
        /** @type {Derived} */
        t
      ));
}
function eu(n) {
  if (n.v === rn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (rr.has(t) || (t.f & fn) !== 0 && eu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function en(n) {
  var t = $n;
  try {
    return $n = !0, n();
  } finally {
    $n = t;
  }
}
const af = ["touchstart", "touchmove"];
function rf(n) {
  return af.includes(n);
}
const cs = Symbol("events"), tu = /* @__PURE__ */ new Set(), ll = /* @__PURE__ */ new Set();
function nu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || il.call(t, o), !o.cancelBubble)
      return da(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Jn(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function sf(n, t, a, r = {}) {
  var s = nu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function yt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = nu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Es(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[cs] ??= {})[n] = a;
}
function Pt(n) {
  for (var t = 0; t < n.length; t++)
    tu.add(n[t]);
  for (var a of ll)
    a(n);
}
let si = null;
function il(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  si = n;
  var l = 0, i = si === n && n[cs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[cs] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Hu(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = zt, p = Tt;
    Wn(null), ua(null);
    try {
      for (var h, m = []; o !== null && o !== t; ) {
        try {
          var k = o[cs]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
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
      n[cs] = t, delete n.currentTarget, Wn(d), ua(p);
    }
  }
}
const of = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function lf(n) {
  return (
    /** @type {string} */
    of?.createHTML(n) ?? n
  );
}
function au(n) {
  var t = Vd("template");
  return t.innerHTML = lf(n.replaceAll("<!>", "<!---->")), t.content;
}
function Nr(n, t) {
  var a = (
    /** @type {Effect} */
    Tt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(n, t) {
  var a = (t & wc) !== 0, r = (t & bd) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = au(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ _a(s)));
    var l = (
      /** @type {TemplateNode} */
      r || jc ? document.importNode(s, !0) : s.cloneNode(!0)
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
function cf(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & wc) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        au(o)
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
function Rn(n, t) {
  return /* @__PURE__ */ cf(n, t, "svg");
}
function Ut(n = "") {
  {
    var t = ka(n + "");
    return Nr(t, t), t;
  }
}
function Tn() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = ka();
  return n.append(t, a), Nr(t, a), n;
}
function x(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let cl = !0;
function B(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[rl] ??= n.nodeValue) && (n[rl] = a, n.nodeValue = `${a}`);
}
function uf(n, t) {
  return df(n, t);
}
const qs = /* @__PURE__ */ new Map();
function df(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Kd();
  var c = void 0, u = Jd(() => {
    var d = a ?? t.appendChild(ka());
    Od(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        kt({});
        var k = (
          /** @type {ComponentContext} */
          pn
        );
        o && (k.c = o), s && (r.$$events = s), cl = l, c = n(m, r) || {}, cl = !0, St();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), h = (m) => {
      for (var k = 0; k < m.length; k++) {
        var _ = m[k];
        if (!p.has(_)) {
          p.add(_);
          var w = rf(_);
          for (const C of [t, document]) {
            var S = qs.get(C);
            S === void 0 && (S = /* @__PURE__ */ new Map(), qs.set(C, S));
            var E = S.get(_);
            E === void 0 ? (C.addEventListener(_, il, { passive: w }), S.set(_, 1)) : S.set(_, E + 1);
          }
        }
      }
    };
    return h(xo(tu)), ll.add(h), () => {
      for (var m of p)
        for (const w of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            qs.get(w)
          ), _ = (
            /** @type {number} */
            k.get(m)
          );
          --_ == 0 ? (w.removeEventListener(m, il), k.delete(m), k.size === 0 && qs.delete(w)) : k.set(m, _);
        }
      ll.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return ff.set(c, u), c;
}
let ff = /* @__PURE__ */ new WeakMap();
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
        io(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (io(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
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
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (An(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Et
    ), s = qc();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = ka();
        o.append(l), this.#t.set(t, {
          effect: Bn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Bn(() => a(this.anchor))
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
function V(n, t, a = !1) {
  var r = new Mo(n), s = a ? Ta : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Br(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const vf = Symbol("NaN");
function bs(n, t, a) {
  var r = new Mo(n);
  Br(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    vf), r.ensure(s, a);
  });
}
function Zn(n, t) {
  return t;
}
function hf(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    sr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ul(n, xo(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      Gd(d), d.append(u), n.items.clear();
    }
    ul(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ul(n, t, a = !0) {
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
      o.f |= ia;
      const l = document.createDocumentFragment();
      zl(o, l);
    } else
      An(t[s], a);
  }
}
var oi;
function mt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & bc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(ka());
  }
  var d = null, p = /* @__PURE__ */ Ss(() => {
    var C = a();
    return (
      /** @type {V[]} */
      yo(C) ? C : C == null ? [] : xo(C)
    );
  }), h, m = /* @__PURE__ */ new Map(), k = !0;
  function _(C) {
    (E.effect.f & Nn) === 0 && (E.pending.delete(C), E.fallback = d, gf(E, h, l, t, r), d !== null && (h.length === 0 ? (d.f & ia) === 0 ? io(d) : (d.f ^= ia, us(d, null, l)) : sr(d, () => {
      d = null;
    })));
  }
  function w(C) {
    E.pending.delete(C);
  }
  var S = Br(() => {
    h = /** @type {V[]} */
    e(p);
    for (var C = h.length, L = /* @__PURE__ */ new Set(), q = (
      /** @type {Batch} */
      Et
    ), P = qc(), z = 0; z < C; z += 1) {
      var D = h[z], N = r(D, z), T = k ? null : i.get(N);
      T ? (T.v && Or(T.v, D), T.i && Or(T.i, z), P && q.unskip_effect(T.e)) : (T = pf(
        i,
        k ? l : oi ??= ka(),
        D,
        N,
        z,
        s,
        t,
        a
      ), k || (T.e.f |= ia), i.set(N, T)), L.add(N);
    }
    if (C === 0 && o && !d && (k ? d = Bn(() => o(l)) : (d = Bn(() => o(oi ??= ka())), d.f |= ia)), C > L.size && Qu(), !k)
      if (m.set(q, L), P) {
        for (const [I, F] of i)
          L.has(I) || q.skip_effect(F.e);
        q.oncommit(_), q.ondiscard(w);
      } else
        _(q);
    e(p);
  }), E = { effect: S, items: i, pending: m, outrogroups: null, fallback: d };
  k = !1;
}
function rs(n) {
  for (; n !== null && (n.f & Un) === 0; )
    n = n.next;
  return n;
}
function gf(n, t, a, r, s) {
  var o = (r & ud) !== 0, l = t.length, i = n.items, c = rs(n.effect.first), u, d = null, p, h = [], m = [], k, _, w, S;
  if (o)
    for (S = 0; S < l; S += 1)
      k = t[S], _ = s(k, S), w = /** @type {EachItem} */
      i.get(_).e, (w.f & ia) === 0 && (w.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(w));
  for (S = 0; S < l; S += 1) {
    if (k = t[S], _ = s(k, S), w = /** @type {EachItem} */
    i.get(_).e, n.outrogroups !== null)
      for (const T of n.outrogroups)
        T.pending.delete(w), T.done.delete(w);
    if ((w.f & xn) !== 0 && (io(w), o && (w.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & ia) !== 0)
      if (w.f ^= ia, w === c)
        us(w, null, a);
      else {
        var E = d ? d.next : c;
        w === n.effect.last && (n.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Na(n, d, w), Na(n, w, E), us(w, E, a), d = w, h = [], m = [], c = rs(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (h.length < m.length) {
          var C = m[0], L;
          d = C.prev;
          var q = h[0], P = h[h.length - 1];
          for (L = 0; L < h.length; L += 1)
            us(h[L], C, a);
          for (L = 0; L < m.length; L += 1)
            u.delete(m[L]);
          Na(n, q.prev, P.next), Na(n, d, q), Na(n, P, C), c = C, d = P, S -= 1, h = [], m = [];
        } else
          u.delete(w), us(w, c, a), Na(n, w.prev, w.next), Na(n, w, d === null ? n.effect.first : d.next), Na(n, d, w), d = w;
        continue;
      }
      for (h = [], m = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = rs(c.next);
      if (c === null)
        continue;
    }
    (w.f & ia) === 0 && h.push(w), d = w, c = rs(w.next);
  }
  if (n.outrogroups !== null) {
    for (const T of n.outrogroups)
      T.pending.size === 0 && (ul(n, xo(T.done)), n.outrogroups?.delete(T));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (w of u)
        (w.f & xn) === 0 && z.push(w);
    for (; c !== null; )
      (c.f & xn) === 0 && c !== n.fallback && z.push(c), c = rs(c.next);
    var D = z.length;
    if (D > 0) {
      var N = (r & bc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (S = 0; S < D; S += 1)
          z[S].nodes?.a?.measure();
        for (S = 0; S < D; S += 1)
          z[S].nodes?.a?.fix();
      }
      hf(n, z, N);
    }
  }
  o && Jn(() => {
    if (p !== void 0)
      for (w of p)
        w.nodes?.a?.apply();
  });
}
function pf(n, t, a, r, s, o, l, i) {
  var c = (l & id) !== 0 ? (l & dd) === 0 ? /* @__PURE__ */ Yd(a, !1, !1) : ir(a) : null, u = (l & cd) !== 0 ? ir(s) : null;
  return {
    v: c,
    i: u,
    e: Bn(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function us(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & ia) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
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
function Na(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function As(n, t, ...a) {
  var r = new Mo(n);
  Br(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ta);
}
function mf(n, t, a) {
  var r = new Mo(n);
  Br(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ta);
}
const _f = () => performance.now(), ba = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => _f(),
  tasks: /* @__PURE__ */ new Set()
};
function ru() {
  const n = ba.now();
  ba.tasks.forEach((t) => {
    t.c(n) || (ba.tasks.delete(t), t.f());
  }), ba.tasks.size !== 0 && ba.tick(ru);
}
function bf(n) {
  let t;
  return ba.tasks.size === 0 && ba.tick(ru), {
    promise: new Promise((a) => {
      ba.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      ba.tasks.delete(t);
    }
  };
}
function Ys(n, t) {
  da(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function wf(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function li(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = wf(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const yf = (n) => n;
function xf(n, t, a) {
  var r = (
    /** @type {Effect} */
    Tt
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
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: p } = getComputedStyle(n);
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
          }, h.position = "absolute", h.width = d, h.height = p;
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
function ta(n, t, a, r) {
  var s = (n & pd) !== 0, o = (n & md) !== 0, l = s && o, i = (n & _d) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, h, m;
  function k() {
    return da(() => u ??= a()(t, r?.() ?? /** @type {P} */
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
      o || h?.abort(), h = co(
        t,
        k(),
        m,
        1,
        () => {
          Ys(t, "introstart");
        },
        () => {
          Ys(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(C) {
      if (!o) {
        C?.(), u = void 0;
        return;
      }
      t.inert = !0, m = co(
        t,
        k(),
        h,
        0,
        () => {
          Ys(t, "outrostart");
        },
        () => {
          Ys(t, "outroend"), C?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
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
function co(n, t, a, r, s, o) {
  var l = r === 1;
  if (Uu(t)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var S = t({ direction: l ? "in" : "out" });
        i = co(n, S, a, r, s, o);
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
      abort: Ct,
      deactivate: Ct,
      reset: Ct,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: p, easing: h = yf } = t;
  var m = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = li(d(0, 1));
    m.push(k, k);
  }
  var _ = () => 1 - r, w = n.animate(m, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var S = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - S, C = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), L = [];
    if (C > 0) {
      var q = !1;
      if (d)
        for (var P = Math.ceil(C / 16.666666666666668), z = 0; z <= P; z += 1) {
          var D = S + E * h(z / P), N = li(d(D, 1 - D));
          L.push(N), q ||= N.overflow === "hidden";
        }
      q && (n.style.overflow = "hidden"), _ = () => {
        var T = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return S + E * h(T / C);
      }, p && bf(() => {
        if (w.playState !== "running") return !1;
        var T = _();
        return p(T, 1 - T), !0;
      });
    }
    w = n.animate(L, { duration: C, fill: "forwards" }), w.onfinish = () => {
      _ = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Ct);
    },
    deactivate: () => {
      o = Ct;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => _()
  };
}
function nn(n, t, a) {
  jr(() => {
    var r = en(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function su(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = su(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function kf() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = su(n)) && (r && (r += " "), r += t);
  return r;
}
function Eo(n) {
  return typeof n == "object" ? kf(n) : n ?? "";
}
const ii = [...` 	
\r\f \v\uFEFF`];
function Sf(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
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
function ci(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Mf(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += ci(r)), s && (a += ci(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[nl]
  );
  if (l !== a || l === void 0) {
    var i = Sf(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[nl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function Io(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Ot(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[al]
  );
  if (s !== t) {
    var o = Mf(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[al] = t;
  } else r && (Array.isArray(r) ? (Io(n, a?.[0], r[0]), Io(n, a?.[1], r[1], "important")) : Io(n, a, r));
  return r;
}
function ds(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!yo(t))
      return xd();
    for (var r of n.options)
      r.selected = t.includes(ui(r));
    return;
  }
  for (r of n.options) {
    var s = ui(r);
    if (Wd(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Us(n) {
  var t = new MutationObserver(() => {
    "__value" in n && ds(n, n.__value);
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
  }), Es(() => {
    t.disconnect();
  });
}
function ui(n) {
  return "__value" in n ? n.__value : n.value;
}
const Ef = Symbol("is custom element"), Tf = Symbol("is html"), Af = Zu ? "progress" : "PROGRESS";
function wa(n, t) {
  var a = Cl(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Af) || (n.value = t ?? "");
}
function Rf(n, t) {
  var a = Cl(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function de(n, t, a, r) {
  var s = Cl(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Xu] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Pf(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Cl(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[mc] ??= {
      [Ef]: n.nodeName.includes("-"),
      [Tf]: n.namespaceURI === wd
    }
  );
}
var di = /* @__PURE__ */ new Map();
function Pf(n) {
  var t = n.getAttribute("is") || n.nodeName, a = di.get(t);
  if (a) return a;
  di.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = qu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = xl(s);
  }
  return a;
}
function ws(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  zd(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = Do(n) ? Fo(o) : o, a(o), Et !== null && r.add(Et), await qa(), o !== (o = t())) {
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
  en(t) == null && n.value && (a(Do(n) ? Fo(n.value) : n.value), Et !== null && r.add(Et)), So(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Et
      );
      if (r.has(o))
        return;
    }
    Do(n) && s === Fo(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function Do(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Fo(n) {
  return n === "" ? null : +n;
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
          Ol.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var zf = /* @__PURE__ */ new Ol({
  box: "border-box"
});
function Ya(n, t, a) {
  var r = zf.observe(n, () => a(n[t]));
  jr(() => (en(() => a(n[t])), r));
}
function jo(n, t) {
  return n === t || n?.[ar] === t;
}
function mn(n = {}, t, a, r) {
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
        jo(a(...i), n) || (t(n, ...i), l && jo(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & tl; )
        c = c.parent;
      const u = () => {
        i && jo(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function Cf(n, t, a = t) {
  var r = n === "x", s = () => da(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  So(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), jr(s), Es(() => {
    removeEventListener("scroll", s);
  });
}
function ou(n, t) {
  Pd(window, ["resize"], () => da(() => t(window[n])));
}
function le(n, t, a, r) {
  var s = !0, o = (a & hd) !== 0, l = (a & gd) !== 0, i = (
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
    var h = ar in n || Vu in n;
    p = Er(n, t)?.set ?? (h && t in n ? (L) => n[t] = L : void 0);
  }
  var m, k = !1;
  o ? [m, k] = Ad(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), p && (ad(), p(m)));
  var _;
  if (_ = () => {
    var L = (
      /** @type {V} */
      n[t]
    );
    return L === void 0 ? d() : (c = !0, L);
  }, (a & vd) === 0)
    return _;
  if (p) {
    var w = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(L, q) {
        return arguments.length > 0 ? ((!q || w || k) && p(q ? _() : L), L) : _();
      })
    );
  }
  var S = !1, E = ((a & fd) !== 0 ? ms : Ss)(() => (S = !1, _()));
  o && e(E);
  var C = (
    /** @type {Effect} */
    Tt
  );
  return (
    /** @type {() => V} */
    (function(L, q) {
      if (arguments.length > 0) {
        const P = q ? e(E) : o ? At(L) : L;
        return y(E, P), S = !0, i !== void 0 && (i = P), L;
      }
      return Aa && S || (C.f & Nn) !== 0 ? E.v : e(E);
    })
  );
}
function cn(n) {
  pn === null && _c(), Rt(() => {
    const t = en(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Of(n) {
  pn === null && _c(), cn(() => () => en(n));
}
const Lf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Lf);
const $s = [768, 1536], Nf = 0.9, sn = globalThis.document?.documentElement.dataset.hosted !== void 0, lu = /* @__PURE__ */ new Set();
function If(n = []) {
  for (const t of n) lu.add(t);
}
const Ll = (n, t) => `/${n}/${t}.webp${lu.has(t) ? "?hidden" : ""}`, Sr = (n, t = sn) => t ? `/p/384/${n}` : Ll("t", n), fi = (n, t = sn) => t ? `/p/160/${n}` : Ll("t", n), Ja = (n) => $s.find((t) => n * Nf <= t) ?? $s[$s.length - 1], uo = (n, t = 1 / 0, a = sn) => a ? `/p/${Ja(t)}/${n}` : Ll(Ja(t) === $s[0] ? "m" : "d", n);
function Df(n) {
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
async function On(n, t = {}) {
  const a = await fetch(n + Df(t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && If(r.hidden), r;
}
async function ha(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function vi(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Lt = {
  // --- reads
  photos: (n) => On("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => On("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => On("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => On("/api/triage/counts", { ...vi(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => On("/api/triage/files"),
  screen: (n, t = {}) => On("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => On("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => On("/api/triage/page", { ...vi(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => On("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ha("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ha("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ha("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ha("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => On("/api/people"),
  faces: (n) => On("/api/people/faces", n),
  name: (n) => ha("/api/people", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => On("/api/out", n),
  hide: (n, t) => ha("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ha("/api/stack", n),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw n.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ha("/api/reveal", { id: n }),
  revealOrigin: (n) => ha("/api/reveal", { origin: n }),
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
  rebuildStatus: () => On("/api/triage/rebuild")
};
function Ff() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function iu(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const hi = ["B", "KB", "MB", "GB", "TB"];
function In(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < hi.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${hi[a]}`;
}
function gt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [jf, Bf] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function Sa(n, t = "long") {
  return (t === "long" ? jf : Bf).format(To(n));
}
const Hf = new Intl.DateTimeFormat(void 0, { month: "long" }), Nl = new Intl.DateTimeFormat(void 0, { month: "short" }), qf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), cu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function To(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Yf(n) {
  return n ? { name: Nl.format(To(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Uf(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = To(n);
  return {
    month: Nl.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: cu.format(a)
  };
}
function Wf(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = To(n), s = n.slice(0, 4), o = qf.format(r), l = cu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Hf : Nl).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Il = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], uu = "photos.days";
function Kf() {
  const n = localStorage.getItem(uu);
  return Il.some(({ value: t }) => t === n) ? n : "above";
}
function Gf(n) {
  return localStorage.setItem(uu, n), n;
}
async function ga(n, t) {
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
const gi = 2e3, jn = {
  status: () => ga(""),
  drives: () => ga("/drives"),
  shots: () => ga("/shots"),
  pick: () => ga("/pick", {}),
  scan: (n) => ga("/scan", n === void 0 ? {} : { source: n }),
  add: () => ga("/add", {}),
  stop: () => ga("/stop", {}),
  drop: () => ga("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += gi)
      await ga("/choose", { [n]: t.slice(a, a + gi) });
  }
}, dl = (n) => `/api/import/t/${n.s}.webp`, Vf = (n) => `/api/import/p/${n.s}.webp`, Xf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, fo = (n) => Xf[n.hint], du = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", fl = (n) => n ? Sa(n) : "No reliable date";
function Zf(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Ao(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const vl = (n, t, a = t + "s") => `${gt(n)} ${n === 1 ? t : a}`, hl = (n, t) => [n && vl(n, "photo"), t && vl(t, "video")].filter(Boolean).join(" and "), gl = "http://www.w3.org/2000/svg", Qa = {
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
}, Jf = [
  { dark: "tint", light: "tintLight", base: Qa },
  { dark: "sheet", light: "sheetLight", base: ya },
  { dark: "control", light: "controlLight", base: ya },
  { dark: "ink", light: "inkLight", base: ya },
  { dark: "tally", light: "tallyLight", base: ya },
  { dark: "tallyInk", light: "tallyInkLight", base: ya }
], pl = /* @__PURE__ */ new Set();
let Hn = { ...ya };
function Qf() {
  return Hn;
}
function Bo(n) {
  Hn = tv(n), Dl();
  for (const t of pl) t(Hn);
  return Hn;
}
function $f(n) {
  return pl.add(n), () => pl.delete(n);
}
function fs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function ev(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: dn(fs(n.r, t.r), 0, 255),
    g: dn(fs(n.g, t.g), 0, 255),
    b: dn(fs(n.b, t.b), 0, 255),
    a: dn(fs(n.a, t.a), 0, 1)
  };
}
function tv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(ya))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = ev(t[r], s) : a[r] = fs(t[r], s);
  return a;
}
function Dn({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Zt(r, 3)})`;
}
function Zt(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function pi(n, t) {
  const a = 0.4 + dn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - dn(t, 0, 100) / 100) };
}
function mi(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? dn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return dn(o ** (0.1 + dn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const nv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function av(n, t, a) {
  const r = dn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let m = 0; m <= u; m++) {
    const k = m / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], h = (m, k, _, w) => {
    let S = Math.atan2(m, -k);
    S < 0 && (S += Math.PI * 2);
    let E = Math.atan2(w, _);
    E < 0 && (E += Math.PI * 2);
    const C = Zt(mi(E, a), 3);
    p.push(`rgba(255, 255, 255, ${C}) ${Zt(S / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, k, _] of nv)
    for (let w = 0; w <= u; w++) {
      const [S, E] = d[_ ? u - w : w];
      h(m * (i + S), k * (c + E), m * S ** (r - 1), -k * E ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Zt(mi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Dl() {
  const n = Hn, t = document.documentElement.style, a = pi(n.refFresnelRange, n.refFresnelHardness), r = pi(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Zt(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Zt(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(n.tint)), t.setProperty("--glass-tint-light", Dn(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(n.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(n.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(n.control)), t.setProperty("--glass-ctl-light", Dn(n.controlLight)), t.setProperty("--glass-text-dark", Dn(n.ink)), t.setProperty("--glass-text-light", Dn(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(n.tally)), t.setProperty("--glass-tint-tally-light", Dn(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(n.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Zt(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Zt(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Zt(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Zt(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Zt(n.shadowX)}px ${Zt(-n.shadowY)}px ${Zt(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Zt(dn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Zt(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Zt(Math.log2(dn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Zt(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Zt(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Zt(dn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Zt(r.width)}px`), t.setProperty("--glass-glare-blur", `${Zt(r.blur)}px`);
}
function dn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function rv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const sv = 0.75;
function ov(n, t, a) {
  const r = n / 2, s = t / 2, o = dn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, m) => rv(h - r, m - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, k = Math.asin(dn(m * m, 0, 1)), _ = Math.asin(dn(Math.sin(k) / c, 0, 1));
    p[h] = Math.tan(k - _) * i;
  }
  return (h, m) => {
    const k = Math.max(-u(h, m), sv);
    if (k >= i) return null;
    const _ = p[Math.round(k / i * d)];
    if (_ === 0) return null;
    const w = 0.75, S = u(h + w, m) - u(h - w, m), E = u(h, m + w) - u(h, m - w), C = Math.hypot(S, E);
    if (C === 0) return null;
    const L = -_ / C;
    return { dx: S * L, dy: E * L };
  };
}
function lv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let _ = 0; _ < o; _++)
    for (let w = 0; w < s; w++) {
      const S = r((w + 0.5) / a, (_ + 0.5) / a);
      if (!S) continue;
      const E = _ * s + w;
      p[E] = S.dx, h[E] = S.dy;
      const C = Math.hypot(S.dx, S.dy);
      C > m && (m = C);
    }
  const k = m > 0 ? 127 / m : 0;
  for (let _ = 0; _ < d; _++) {
    const w = _ * 4;
    u[w] = 128 + dn(Math.round(p[_] * k), -127, 127), u[w + 1] = 128 + dn(Math.round(h[_] * k), -127, 127), u[w + 2] = 128, u[w + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const Ho = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function qo(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Zt(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const iv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _r = null, cv = 0;
function uv() {
  if (_r) return _r;
  const n = document.createElementNS(gl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), _r = document.createElementNS(gl, "defs"), n.appendChild(_r), document.body.appendChild(n), _r.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${iv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _r;
}
function an(n) {
  const t = `glass-refract-${++cv}`, a = document.createElementNS(gl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), uv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Hn.blurEdge ? "" : d), n.style.setProperty("--glass-post", Hn.blurEdge ? d : "");
  }
  function m() {
    const q = getComputedStyle(n), P = q.borderTopLeftRadius, z = Number.parseFloat(q.getPropertyValue("--glass-roundness"));
    return {
      ...Hn,
      shapeRadius: P.endsWith("px") ? Number.parseFloat(P) : Hn.shapeRadius,
      shapeRoundness: z ? 2 ** z : Hn.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", av(r, s, m()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const q = m(), P = lv(r, s, o, ov(r, s, q)), z = q.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${P.url}" result="map"/>` + qo(P.scale * (1 + z), Ho[0], "r") + qo(P.scale, Ho[1], "g") + qo(P.scale * (1 - z), Ho[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const D = getComputedStyle(n).backdropFilter.includes("url(");
    D || (d = "", h()), n.classList.toggle("bends", D), u = c.map((N) => Hn[N]).join(" ");
  }
  function w() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const S = new ResizeObserver(([q]) => {
    const P = q.borderBoxSize?.[0], z = P ? { w: Math.round(P.inlineSize), h: Math.round(P.blockSize) } : { w: Math.round(q.contentRect.width), h: Math.round(q.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), w());
  });
  S.observe(n);
  let E = null;
  function C() {
    E?.removeEventListener("change", C), o = devicePixelRatio, E = matchMedia(`(resolution: ${o}dppx)`), E.addEventListener("change", C), w();
  }
  C();
  const L = $f(() => {
    k(), c.map((q) => Hn[q]).join(" ") !== u ? w() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), L(), S.disconnect(), E.removeEventListener("change", C), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var dv = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), fv = /* @__PURE__ */ A("<section><!> <!></section>");
function Fl(n, t) {
  let a = le(t, "title", 3, ""), r = le(t, "middle", 3, !1);
  var s = fv();
  let o;
  var l = v(s);
  {
    var i = (u) => {
      var d = dv(), p = v(d);
      H(() => B(p, a())), x(u, d);
    };
    V(l, (u) => {
      a() && u(i);
    });
  }
  var c = g(l, 2);
  As(c, () => t.children), nn(s, (u) => an?.(u)), H(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), x(n, s);
}
var vv = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), hv = /* @__PURE__ */ Rn('<path d="m15 25 6.5 6.5L34 18"></path>'), gv = /* @__PURE__ */ Rn('<path d="M24 14v13M24 33.5v.1"></path>'), pv = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), mv = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), _v = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), bv = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), wv = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), yv = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), xv = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function kv(n, t) {
  kt(t, !0);
  const a = (i) => {
    var c = vv(), u = v(c);
    H(
      (d) => {
        de(c, "title", t.batch.source), B(u, d);
      },
      [() => Ao(t.batch.source)]
    ), x(i, c);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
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
  Fl(n, {
    middle: !0,
    children: (i, c) => {
      var u = xv(), d = Je(u);
      let p;
      var h = g(v(d));
      {
        var m = (D) => {
          var N = hv();
          x(D, N);
        }, k = (D) => {
          var N = gv();
          x(D, N);
        };
        V(h, (D) => {
          e(r).complete ? D(m) : D(k, -1);
        });
      }
      var _ = g(d, 2);
      {
        var w = (D) => {
          var N = pv(), T = g(Je(N), 2), I = g(v(T));
          a(I), x(D, N);
        }, S = (D) => {
          var N = mv(), T = g(Je(N), 2), I = v(T);
          a(I), x(D, N);
        }, E = (D) => {
          var N = wv(), T = g(Je(N), 2), I = v(T), F = g(I);
          a(F);
          var W = g(F), Z = g(T, 2), we = v(Z);
          mt(we, 17, () => e(r).problems, (K) => K.name + K.why, (K, ke) => {
            var ne = _v(), ce = v(ne), re = v(ce), ae = g(ce, 2), Te = v(ae);
            H(() => {
              B(re, e(ke).name), B(Te, e(ke).why);
            }), x(K, ne);
          });
          var $ = g(we, 2);
          {
            var J = (K) => {
              var ke = bv(), ne = v(ke);
              H((ce) => B(ne, `and ${ce ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), x(K, ke);
            };
            V($, (K) => {
              e(r).problem_count > e(r).problems.length && K(J);
            });
          }
          H(
            (K) => {
              B(I, `${K ?? ""} in `), B(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => vl(e(r).problem_count, "file")]
          ), x(D, N);
        };
        V(_, (D) => {
          e(r).complete ? D(w) : e(r).checked ? D(E, -1) : D(S, 1);
        });
      }
      var C = g(_, 2);
      mt(C, 21, () => e(l), ([D, N]) => D, (D, N) => {
        var T = /* @__PURE__ */ U(() => nr(e(N), 2));
        let I = () => e(T)[0], F = () => e(T)[1];
        var W = yv(), Z = v(W), we = v(Z), $ = g(Z), J = v($);
        H(() => {
          B(we, I()), B(J, F());
        }), x(D, W);
      });
      var L = g(C, 2), q = v(L), P = g(q, 2), z = v(P);
      H(() => {
        p = Xe(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), B(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", q, function(...D) {
        t.onread?.apply(this, D);
      }), X("click", P, () => {
        t.onread(), location.assign("/");
      }), x(i, u);
    },
    $$slots: { default: !0 }
  }), St();
}
Pt(["click"]);
const Sv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function jl(n) {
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
  const o = ss(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Sv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ss(d)[ss(d).indexOf(t) + u];
    else if (d) {
      const p = ss(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...a.querySelectorAll("[data-col]")], h = p[p.indexOf(s) + u], m = h ? ss(h) : [];
      i = m.find((k) => k.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function ss(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function vo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ho(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Mv = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Ev = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Bl(n, t) {
  kt(t, !0);
  let a = le(t, "items", 19, () => []), r = le(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ te(null), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(0);
  Rt(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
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
  var c = Ev();
  yt("pointerdown", Gt, (d) => e(s) && !e(s).contains(d.target) && r()()), yt("scroll", Gt, () => r()()), yt("blur", Gt, () => r()()), yt("keydown", Gt, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  mt(c, 21, a, (d) => d.label, (d, p) => {
    var h = Mv(), m = v(h), k = v(m);
    H(() => B(k, e(p).label)), X("click", h, () => i(e(p))), x(d, h);
  }), mn(c, (d) => y(s, d), () => e(s)), nn(c, (d) => an?.(d)), H(() => u = Ot(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    jl?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ta(1, c, () => vo, () => ({ duration: 140 })), ta(2, c, () => vo, () => ({ duration: 90 })), x(n, c), St();
}
Pt(["keydown", "contextmenu", "click"]);
var Tv = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Av = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Yo(n, t) {
  kt(t, !0);
  let a = le(t, "no", 3, "Keep reviewing"), r = le(t, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Rt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Av(), l = v(o), i = v(l), c = v(i), u = g(i, 2);
  As(u, () => t.children);
  var d = g(u, 2), p = v(d);
  {
    var h = (w) => {
      var S = Tv(), E = v(S);
      H(() => B(E, a())), X("click", S, function(...C) {
        t.onno?.apply(this, C);
      }), x(w, S);
    };
    V(p, (w) => {
      a() && w(h);
    });
  }
  var m = g(p, 2);
  let k;
  var _ = v(m);
  nn(o, (w) => an?.(w)), mn(o, (w) => y(s, w), () => e(s)), H(() => {
    de(o, "aria-label", t.title), B(c, t.title), k = Xe(m, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), B(_, t.yes);
  }), yt("cancel", o, (w) => {
    w.preventDefault(), t.onno();
  }), X("click", o, (w) => w.target === e(s) && t.onno()), X("keydown", o, (w) => w.stopPropagation()), X("click", m, function(...w) {
    t.onyes?.apply(this, w);
  }), x(n, o), St();
}
Pt(["click", "keydown"]);
const Va = 236, Rv = 300, Mr = 6, eo = 8, ml = 12, Pv = 42, _i = 58, fu = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function vu(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: du(a), items: [], twins: [] });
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
    s.length && (r = bi(a, s, r, t)), s = [];
  }, l = vu(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: _i, indices: u }), r += _i;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xa([p], t) < Va * 0.8) {
        o();
        const k = [[]];
        for (const w of d.items)
          Xa([{ unit: d, items: k.at(-1) }], t) <= Va && k.push([]), k.at(-1).push(w);
        const _ = Xa([{ unit: d, items: k[0] }], t);
        k.forEach((w, S) => {
          const E = S === k.length - 1;
          r = bi(a, [{ unit: d, items: w, first: !S, last: E }], r, t, _);
        });
        continue;
      }
      const h = Xa(s, t), m = Xa([...s, p], t);
      s.length && m < Va && Va / m > h / Va && o(), s.push(p), Xa(s, t) <= Va && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ar = (n) => n.unit.items.length > 1;
function hu(n, t) {
  return Ar(n) || Ar(t) ? ml : Mr;
}
function Xa(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Mr * (s.items.length - 1) + (Ar(s) ? eo * 2 : 0), o && (a -= hu(n[o - 1], s));
    for (const l of s.items) r += fu(l);
  }), r ? a / r : 1 / 0;
}
function bi(n, t, a, r, s = 0) {
  const o = Xa(t, r), l = s ? Math.min(o, s) : o <= Rv ? o : Va, i = Math.round(l), c = t.some(Ar), { first: u, last: d } = t[0], p = c && u ? Pv : 0, h = d ? eo : Mr;
  c && n.at(-1)?.panels?.length === 0 && (a += ml - Mr);
  const m = [], k = [];
  let _ = 0;
  t.forEach((S, E) => {
    E && (_ += hu(t[E - 1], S));
    const C = Math.round(_);
    if (Ar(S) && (_ += eo), S.items.forEach((L, q) => {
      q && (_ += Mr);
      const P = Math.round(_);
      _ += fu(L) * l, m.push({ index: L.index, twin: L.twin, x: P, y: p, w: Math.round(_) - P, h: i });
    }), Ar(S)) {
      _ += eo;
      const { g: L, size: q } = S.unit, P = s ? r : Math.round(_) - C;
      k.push({ g: L, size: q, x: C, w: P, h: p + i + h, label: u, last: d });
    }
  });
  const w = p + i + (c ? h : 0);
  return n.push({ top: a, height: w, tiles: m, panels: k }), a + w + (c ? d ? ml : 0 : Mr);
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
function Ov(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Uo(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const to = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function gu(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Lv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function wi(n, t, a, r = gu(t)) {
  const s = t.filter((l) => to[n].has(l, r, a)), o = vu(s);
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
function Hl(n) {
  try {
    const t = Uint8Array.from(atob(n), (F) => F.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, h = Math.max(3, p ? c ? 5 : 7 : r & 7), m = Math.max(3, p ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, _ = 0;
    const w = (F, W, Z) => {
      const we = [];
      for (let $ = 0; $ < W; $++)
        for (let J = $ ? 0 : 1; J * W < F * (W - $); J++) {
          const K = t[k + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          we.push((K / 7.5 - 1) * Z);
        }
      return we;
    }, S = w(h, m, i), E = w(3, 3, u * 1.25), C = w(3, 3, d * 1.25), L = h / m, q = Math.max(1, Math.round(L > 1 ? 32 : 32 * L)), P = Math.max(1, Math.round(L > 1 ? 32 / L : 32)), z = document.createElement("canvas");
    z.width = q, z.height = P;
    const D = z.getContext("2d", { willReadFrequently: !0 }), N = D.createImageData(q, P), T = [], I = [];
    for (let F = 0, W = 0; F < P; F++)
      for (let Z = 0; Z < q; Z++, W += 4) {
        let we = s, $ = o, J = l;
        for (let ce = 0; ce < h; ce++) T[ce] = Math.cos(Math.PI / q * (Z + 0.5) * ce);
        for (let ce = 0; ce < m; ce++) I[ce] = Math.cos(Math.PI / P * (F + 0.5) * ce);
        for (let ce = 0, re = 0; ce < m; ce++)
          for (let ae = ce ? 0 : 1; ae * m < h * (m - ce); ae++, re++)
            we += S[re] * T[ae] * I[ce] * 2;
        for (let ce = 0, re = 0; ce < 3; ce++)
          for (let ae = ce ? 0 : 1; ae < 3 - ce; ae++, re++) {
            const Te = T[ae] * I[ce] * 2;
            $ += E[re] * Te, J += C[re] * Te;
          }
        const K = we - 2 / 3 * $, ke = (3 * we - K + J) / 2, ne = ke - J;
        N.data[W] = Math.max(0, Math.min(255, Math.round(255 * ke))), N.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * ne))), N.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * K))), N.data[W + 3] = 255;
      }
    return D.putImageData(N, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Iv = /* @__PURE__ */ A("<span> </span>"), Dv = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Fv = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function jv(n, t) {
  kt(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    fo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Fv();
  let s, o;
  var l = v(r), i = v(l), c = g(l, 2);
  mt(c, 20, () => e(a), (m) => m, (m, k) => {
    var _ = Iv();
    let w;
    var S = v(_);
    H(
      (E) => {
        w = Xe(_, 1, "svelte-1q5l86f", null, w, E), B(S, k);
      },
      [
        () => ({ best: k === "Best", hint: k === fo(t.shot) })
      ]
    ), x(m, _);
  });
  var u = g(c, 2), d = v(u);
  {
    var p = (m) => {
      var k = Ut("Discard");
      x(m, k);
    }, h = (m) => {
      var k = Dv(), _ = Je(k), w = v(_);
      H(() => B(w, t.shot.old ? "Turned down before" : "Discarded")), x(m, k);
    };
    V(d, (m) => {
      t.kept ? m(p) : m(h, -1);
    });
  }
  H(
    (m, k) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), de(r, "data-shot", t.shot.s), de(r, "data-at", t.box.index), o = Ot(r, "", o, m), de(l, "aria-label", t.shot.files[0]), de(i, "src", k), de(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Hl(t.shot.th)})` : null
      }),
      () => dl(t.shot)
    ]
  ), X("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), X("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), X("click", u, function(...m) {
    t.onflip?.apply(this, m);
  }), x(n, r), St();
}
Pt(["contextmenu", "click"]);
const pu = "photos.theme", mu = "dark";
function ql() {
  return document.documentElement.dataset.theme === "light" ? "light" : mu;
}
function Bv() {
  const n = localStorage.getItem(pu), t = n === "dark" || n === "light" ? n : mu;
  return document.documentElement.dataset.theme = t, t;
}
function Yl(n) {
  return document.documentElement.dataset.theme = n, localStorage.setItem(pu, n), n;
}
var Hv = /* @__PURE__ */ Rn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), qv = /* @__PURE__ */ Rn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Yv = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function _l(n, t) {
  kt(t, !0);
  let a = /* @__PURE__ */ te(At(ql()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Yv(), o = v(s), l = v(o);
  {
    var i = (u) => {
      var d = Hv();
      x(u, d);
    }, c = (u) => {
      var d = qv();
      x(u, d);
    };
    V(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  H(() => {
    de(s, "title", e(r)), de(s, "aria-label", e(r));
  }), X("click", s, () => y(a, Yl(e(a) === "dark" ? "light" : "dark"), !0)), x(n, s), St();
}
Pt(["click"]);
var Uv = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67"> </h1>'), Wv = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ro(n, t) {
  kt(t, !0);
  let a = le(t, "title", 3, "Add photos"), r = le(t, "children", 3, void 0), s = le(t, "wide", 3, !1), o = le(t, "height", 15, 0);
  var l = Wv();
  let i;
  var c = v(l), u = v(c), d = v(u), p = g(u, 2), h = v(p);
  {
    var m = (S) => {
      var E = Tn(), C = Je(E);
      As(C, r), x(S, E);
    }, k = (S) => {
      var E = Uv(), C = v(E);
      H(() => B(C, a())), x(S, E);
    };
    V(h, (S) => {
      r() ? S(m) : S(k, -1);
    });
  }
  var _ = g(p, 2), w = v(_);
  _l(w, {}), nn(c, (S) => an?.(S)), jr(() => Ya(c, "clientHeight", o)), H(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), x(n, l), St();
}
Pt(["click"]);
var Kv = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Gv = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Vv = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Xv = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Zv = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Jv = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Qv = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), $v = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), eh = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function th(n, t) {
  kt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((ie) => ie.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const ie = t.members.findIndex((Pe) => Pe.g === e(r).g), _e = t.members.filter((Pe) => Pe.g === e(r).g).length, Ve = _e > a ? t.index : ie + Math.floor((_e - 1) / 2), it = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(it, it + a).map((Pe, Ee) => ({ item: Pe, at: it + Ee }));
  }), l = /* @__PURE__ */ U(() => t.members.map((ie, _e) => ({ item: ie, at: _e })).filter(({ item: ie, at: _e }) => Math.abs(_e - t.index) < 2 || ie.g === e(r).g && Math.abs(_e - t.index) < 12));
  let i = /* @__PURE__ */ te(0), c = /* @__PURE__ */ te(0);
  function u(ie) {
    if (!ie.w || !ie.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / ie.w, e(c) / ie.h);
    return { w: Math.round(ie.w * _e), h: Math.round(ie.h * _e) };
  }
  let d = /* @__PURE__ */ te(null);
  Rt(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ te(null);
  Rt(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = eh(), m = v(h), k = v(m), _ = v(k), w = g(k, 2), S = v(w), E = g(w, 2);
  {
    var C = (ie) => {
      var _e = Kv(), Ve = v(_e);
      H((it) => B(Ve, it), [() => fo(e(r))]), x(ie, _e);
    }, L = /* @__PURE__ */ U(() => fo(e(r)));
    V(E, (ie) => {
      e(L) && ie(C);
    });
  }
  var q = g(E, 4), P = v(q), z = g(q, 2);
  nn(z, (ie) => an?.(ie));
  var D = g(m, 2), N = v(D);
  nn(N, (ie) => an?.(ie));
  var T = g(N, 2);
  let I;
  var F = v(T);
  mt(F, 21, () => e(l), ({ item: ie, at: _e }) => ie.s, (ie, _e) => {
    let Ve = () => e(_e).item, it = () => e(_e).at;
    const Pe = /* @__PURE__ */ U(() => u(Ve()));
    var Ee = Gv();
    let We, qe;
    H(
      (Ze, et) => {
        de(Ee, "src", Ze), We = Xe(Ee, 1, "svelte-nogjv9", null, We, { now: it() === t.index }), qe = Ot(Ee, "", qe, et);
      },
      [
        () => Vf(Ve()),
        () => ({
          width: `${e(Pe).w ?? ""}px`,
          height: `${e(Pe).h ?? ""}px`,
          "background-image": `url(${dl(Ve()) ?? ""})`
        })
      ]
    ), x(ie, Ee);
  });
  var W = g(F, 2);
  {
    var Z = (ie) => {
      var _e = Vv();
      x(ie, _e);
    };
    V(W, (ie) => {
      e(s) && ie(Z);
    });
  }
  var we = g(T, 2);
  {
    var $ = (ie) => {
      const _e = /* @__PURE__ */ U(() => u(e(s)));
      var Ve = Xv(), it = v(Ve), Pe = v(it);
      let Ee;
      var We = g(it, 2), qe = v(We);
      H(
        (Ze) => {
          de(Pe, "src", `/d/${e(s).s ?? ""}.webp?now`), Ee = Ot(Pe, "", Ee, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), B(qe, `Already in your library${Ze ?? ""}`);
        },
        [
          () => e(s).t ? `, ${fl(e(s).t.slice(0, 10))}` : ""
        ]
      ), x(ie, Ve);
    };
    V(we, (ie) => {
      e(s) && ie($);
    });
  }
  var J = g(we, 2);
  nn(J, (ie) => an?.(ie));
  var K = g(D, 2), ke = v(K);
  mt(ke, 21, () => e(o), ({ item: ie, at: _e }) => ie.s, (ie, _e) => {
    let Ve = () => e(_e).item, it = () => e(_e).at;
    var Pe = Zv();
    let Ee;
    var We = v(Pe);
    H(
      (qe) => {
        Ee = Xe(Pe, 1, "small svelte-nogjv9", null, Ee, {
          now: it() === t.index,
          out: !t.kept[Ve().s],
          linked: it() > 0 && t.members[it() - 1].g === Ve().g
        }), de(Pe, "aria-label", Ve().files[0]), de(We, "src", qe);
      },
      [() => dl(Ve())]
    ), X("click", Pe, () => t.ongo(it() - t.index)), x(ie, Pe);
  }), mn(ke, (ie) => y(p, ie), () => e(p));
  var ne = g(ke, 2), ce = v(ne);
  {
    var re = (ie) => {
      var _e = Qv(), Ve = v(_e);
      {
        var it = (Ee) => {
          var We = Jv(), qe = g(Je(We));
          H(() => B(qe, ` of ${t.group.length ?? ""}`)), x(Ee, We);
        }, Pe = (Ee) => {
          var We = Ut();
          H((qe) => B(We, `${qe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), x(Ee, We);
        };
        V(Ve, (Ee) => {
          t.best ? Ee(it) : Ee(Pe, -1);
        });
      }
      x(ie, _e);
    };
    V(ce, (ie) => {
      t.group.length > 1 && ie(re);
    });
  }
  var ae = g(ce, 2);
  let Te;
  var ze = v(ae), xe = g(ae, 2), Me = v(xe), Oe = g(Me), Ge = v(Oe), ve = g(xe, 2);
  {
    var Re = (ie) => {
      var _e = $v();
      X("click", _e, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), x(ie, _e);
    };
    V(ve, (ie) => {
      t.group.length > 1 && ie(Re);
    });
  }
  nn(ne, (ie) => an?.(ie)), mn(h, (ie) => y(d, ie), () => e(d)), H(
    (ie, _e, Ve, it) => {
      de(h, "aria-label", e(r).files[0]), B(_, ie), B(S, `${_e ?? ""}${Ve ?? ""} · ${it ?? ""}`), B(P, `${t.index + 1} of ${t.members.length ?? ""}`), N.disabled = t.index === 0, I = Xe(T, 1, "svelte-nogjv9", null, I, { out: !t.kept[e(r).s] }), J.disabled = t.index === t.members.length - 1, Te = Xe(ae, 1, "state svelte-nogjv9", null, Te, { gone: !t.kept[e(r).s] }), B(ze, t.kept[e(r).s] ? "Keeping" : "Discarded"), B(Me, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), B(Ge, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => fl(du(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), yt("cancel", h, (ie) => {
    ie.preventDefault(), t.onclose();
  }), yt("wheel", h, (ie) => ie.preventDefault()), X("click", z, function(...ie) {
    t.onclose?.apply(this, ie);
  }), X("click", N, () => t.ongo(-1)), Ya(F, "clientWidth", (ie) => y(i, ie)), Ya(F, "clientHeight", (ie) => y(c, ie)), X("click", J, () => t.ongo(1)), X("click", xe, function(...ie) {
    t.onflip?.apply(this, ie);
  }), x(n, h), St();
}
Pt(["click"]);
var nh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ah = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), rh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), sh = /* @__PURE__ */ A("<div><!></div>"), oh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), lh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), ih = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), ch = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), uh = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), dh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), yi = /* @__PURE__ */ A("<li> </li>"), fh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), vh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), hh = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), gh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ph = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), mh = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function _h(n, t) {
  kt(t, !0);
  let a = le(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ te([]), o = /* @__PURE__ */ te(At({})), l = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te("all"), u = /* @__PURE__ */ te([]), d = /* @__PURE__ */ te(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ te(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ te(!1), k = /* @__PURE__ */ te(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ te([]), w = /* @__PURE__ */ te(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ te(0), E = /* @__PURE__ */ te(0), C = /* @__PURE__ */ te(800), L = /* @__PURE__ */ te(56);
  const q = /* @__PURE__ */ U(() => gu(e(s))), P = /* @__PURE__ */ U(() => new Set([...e(q).values()].filter((G) => G.length > 1).map((G) => Uo(G).s))), z = /* @__PURE__ */ U(() => zv(e(u), e(S))), D = /* @__PURE__ */ U(() => e(z).rows.filter((G) => G.top + G.height > e(E) - r && G.top < e(E) + e(C) + r)), N = /* @__PURE__ */ U(() => {
    const G = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? (G.keeping += 1, G.bytes += oe.bytes, oe.k === "video" && (G.videos += 1)) : oe.old || (G.discarding += 1);
    return G;
  }), T = /* @__PURE__ */ U(() => hl(e(N).keeping - e(N).videos, e(N).videos)), I = /* @__PURE__ */ U(() => Object.keys(to).map((G) => [
    G,
    e(s).reduce((oe, Ce) => oe + (to[G].has(Ce, e(q), e(o)) ? 1 : 0), 0)
  ]));
  async function F() {
    try {
      y(s, Lv((await jn.shots()).shots)), y(o, Object.fromEntries(e(s).map((G) => [G.s, G.keep])), !0), e(l) ? y(u, wi(e(c), e(s), e(o))) : await $(Z.view ?? e(c)), y(l, !0);
    } catch (G) {
      y(i, G.message, !0);
    }
  }
  const W = "photos.import.places";
  let Z = {};
  const we = () => {
    e(l) && (Z = {
      ...Z,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(Z)));
  };
  cn(() => {
    const G = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    G.of === t.batch.created_at && (Z = G), F();
  });
  async function $(G) {
    we();
    const oe = G === e(c) && e(l) ? 0 : Z[G] ?? 0;
    y(c, G, !0), y(u, wi(G, e(s), e(o), e(q))), y(d, 0), y(p, h = !1, !0), await qa(), scrollTo(0, oe);
  }
  let J = Promise.resolve();
  function K(G) {
    for (const [oe, Ce] of G) e(o)[oe] = Ce;
    J = J.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Ce = G.filter((Le) => Le[1] === oe).map((Le) => Le[0]);
          Ce.length && await jn.choose(oe ? "keep" : "discard", Ce);
        }
        y(i, "");
      } catch (oe) {
        await F(), y(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function ke(G) {
    const oe = G.filter(([Ce, Le]) => e(o)[Ce.s] !== Le).map(([Ce, Le]) => [Ce.s, Le]);
    return oe.length ? (y(_, [
      ...e(_),
      oe.map(([Ce, Le]) => [Ce, !Le])
    ]), K(oe), !0) : !1;
  }
  function ne() {
    const G = e(_).at(-1);
    if (!G) return;
    y(_, e(_).slice(0, -1)), K(G);
    const oe = e(u).findIndex((Ce) => Ce.s === G[0][0]);
    oe >= 0 && ze(oe);
  }
  const ce = (G, oe) => ke(e(q).get(G).map((Ce) => [Ce, oe]));
  function re(G) {
    const oe = Uo(e(q).get(G));
    ke(e(q).get(G).map((Ce) => [Ce, Ce === oe])), e(m) && e(u).includes(oe) && ze(e(u).indexOf(oe));
  }
  function ae(G) {
    y(d, G, !0), h = y(m, !0);
  }
  function Te(G) {
    const oe = [
      { label: "Open", run: () => ae(e(u).indexOf(G)) },
      {
        label: e(o)[G.s] ? "Discard" : "Keep",
        run: () => ke([[G, !e(o)[G.s]]])
      }
    ];
    return e(q).get(G.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => re(G.g)
      },
      { label: "Keep all alike", run: () => ce(G.g, !0) },
      { label: "Discard all alike", run: () => ce(G.g, !1) }
    ];
  }
  async function ze(G) {
    y(d, Math.min(Math.max(G, 0), e(u).length - 1), !0), y(p, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await qa();
    const oe = xe(e(d));
    if (!oe) return;
    const Ce = e(L) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Ce - innerHeight + 90 });
  }
  const xe = (G) => e(z).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index === G));
  function Me() {
    const G = xe(e(d)), oe = G && G.top + e(L) + 30 - scrollY;
    return h && G && oe + G.height > e(L) && oe < innerHeight;
  }
  function Oe(G) {
    if (!G.movementX && !G.movementY) return;
    const oe = G.target.closest("[data-shot]");
    oe && (y(d, Number(oe.dataset.at), !0), h = !0, y(p, !1));
  }
  function Ge(G) {
    if (e(k) || e(w) || !e(u).length || G.altKey || G.metaKey) return;
    const oe = G.key.length === 1 ? G.key.toLowerCase() : G.key, Ce = e(u)[e(d)];
    if (G.ctrlKey) {
      if (oe !== "z") return;
      ne();
    } else if (oe === "Escape") y(m, !1);
    else if (oe === "?") y(k, "keys");
    else if (oe === "u") ne();
    else {
      if ((oe === "Enter" || oe === " ") && G.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ve.has(oe)) {
        if (!e(m) && !Me()) ze(ie());
        else if (e(m) && (oe === "ArrowUp" || oe === "ArrowDown"))
          ze(Ov(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) ze(Cv(e(z).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          y(m, !e(m)), y(p, !0);
        else if (oe === "a") ce(Ce.g, !0);
        else if (oe === "b") re(Ce.g);
        else if (oe === "k") ke([[Ce, !0]]);
        else if ((oe === "x" || oe === "Delete") && G.shiftKey) ce(Ce.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Le = e(o)[Ce.s];
          ke([[Ce, !Le]]), Le && e(m) && ze(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !G.ctrlKey && oe.length === 1 && y(p, h, !0), G.preventDefault();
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
  function Re(G) {
    const oe = G.filter((Ce) => e(u)[Ce].k === "video").length;
    return hl(G.length - oe, oe);
  }
  function ie() {
    return e(z).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function _e(G) {
    const oe = e(q).get(G.g), Ce = oe.filter((ot) => e(o)[ot.s]), Le = G.size < oe.length ? `${G.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Le : "Like one you have",
      twin: oe.length > 1 && oe.some((ot) => ot.twin) ? "and like one you have" : "",
      keeping: Ce.length < oe.length ? `keeping ${Ce.length ? gt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === Uo(oe),
      all: Ce.length === oe.length,
      none: !Ce.length
    };
  }
  var Ve = mh();
  yt("keydown", Gt, Ge), yt("pagehide", Gt, we);
  var it = Je(Ve);
  Ro(it, {
    wide: !0,
    get height() {
      return e(L);
    },
    set height(G) {
      y(L, G, !0);
    },
    children: (G, oe) => {
      var Ce = Tn(), Le = Je(Ce);
      mt(Le, 17, () => e(I), ([ot, dt]) => ot, (ot, dt) => {
        var je = /* @__PURE__ */ U(() => nr(e(dt), 2));
        let Y = () => e(je)[0], pe = () => e(je)[1];
        var Ie = Tn(), se = Je(Ie);
        {
          var ge = (ye) => {
            var Q = nh();
            let be;
            var tt = v(Q), st = g(tt), ct = v(st);
            H(
              (He) => {
                be = Xe(Q, 1, "menu", null, be, { on: e(c) === Y() }), de(Q, "aria-pressed", e(c) === Y()), B(tt, `${to[Y()].label ?? ""} `), B(ct, He);
              },
              [() => gt(pe())]
            ), X("click", Q, () => $(Y())), x(ye, Q);
          };
          V(se, (ye) => {
            (pe() || Y() === "all" || Y() === e(c)) && ye(ge);
          });
        }
        x(ot, Ie);
      }), x(G, Ce);
    },
    $$slots: { default: !0 }
  });
  var Pe = g(it, 2);
  let Ee;
  var We = v(Pe);
  let qe;
  mt(We, 21, () => e(D), (G) => G.top, (G, oe) => {
    var Ce = Tn(), Le = Je(Ce);
    {
      var ot = (je) => {
        var Y = lh();
        let pe;
        var Ie = v(Y);
        mt(Ie, 17, () => e(oe).panels, (ge) => ge.x, (ge, ye) => {
          var Q = sh();
          let be, tt;
          var st = v(Q);
          {
            var ct = (He) => {
              const Ue = /* @__PURE__ */ U(() => _e(e(ye)));
              var nt = rh(), Qe = Je(nt), vt = v(Qe), bt = v(vt), ht = g(vt, 2);
              {
                var pt = (Nt) => {
                  var jt = Ut();
                  H((he) => B(jt, he), [
                    () => [e(Ue).twin, e(Ue).keeping].filter(Boolean).join(", ")
                  ]), x(Nt, jt);
                };
                V(ht, (Nt) => {
                  e(ye).w > 480 && Nt(pt);
                });
              }
              var It = g(Qe, 2);
              {
                var Dt = (Nt) => {
                  var jt = ah(), he = Je(jt), Ye = g(he, 2), rt = g(Ye, 2);
                  H(() => {
                    he.disabled = e(Ue).best, Ye.disabled = e(Ue).all, rt.disabled = e(Ue).none;
                  }), X("click", he, () => re(e(ye).g)), X("click", Ye, () => ce(e(ye).g, !0)), X("click", rt, () => ce(e(ye).g, !1)), x(Nt, jt);
                };
                V(It, (Nt) => {
                  e(Ue).several && Nt(Dt);
                });
              }
              H(() => B(bt, e(Ue).says)), x(He, nt);
            };
            V(st, (He) => {
              e(ye).label && He(ct);
            });
          }
          H(() => {
            be = Xe(Q, 1, "panel svelte-1bn1j5r", null, be, { first: e(ye).label, last: e(ye).last }), tt = Ot(Q, "", tt, {
              left: `${e(ye).x ?? ""}px`,
              width: `${e(ye).w ?? ""}px`,
              height: `${e(ye).h ?? ""}px`
            });
          }), x(ge, Q);
        });
        var se = g(Ie, 2);
        mt(se, 17, () => e(oe).tiles, (ge) => ge.twin ? `twin ${ge.x}` : e(u)[ge.index].s, (ge, ye) => {
          var Q = Tn(), be = Je(Q);
          {
            var tt = (ct) => {
              var He = oh();
              let Ue;
              var nt = v(He);
              H(() => {
                Ue = Ot(He, "", Ue, {
                  left: `${e(ye).x ?? ""}px`,
                  top: `${e(ye).y ?? ""}px`,
                  width: `${e(ye).w ?? ""}px`,
                  height: `${e(ye).h ?? ""}px`
                }), de(nt, "src", `/t/${e(ye).twin.s ?? ""}.webp?now`);
              }), x(ct, He);
            }, st = (ct) => {
              const He = /* @__PURE__ */ U(() => e(u)[e(ye).index]);
              {
                let Ue = /* @__PURE__ */ U(() => e(P).has(e(He).s)), nt = /* @__PURE__ */ U(() => e(p) && e(d) === e(ye).index);
                jv(ct, {
                  get shot() {
                    return e(He);
                  },
                  get box() {
                    return e(ye);
                  },
                  get kept() {
                    return e(o)[e(He).s];
                  },
                  get best() {
                    return e(Ue);
                  },
                  get focused() {
                    return e(nt);
                  },
                  onopen: () => ae(e(ye).index),
                  onflip: () => ke([[e(He), !e(o)[e(He).s]]]),
                  onmenu: (Qe) => {
                    Qe.preventDefault(), y(d, e(ye).index, !0), y(w, { x: Qe.clientX, y: Qe.clientY, shot: e(He) });
                  }
                });
              }
            };
            V(be, (ct) => {
              e(ye).twin ? ct(tt) : ct(st, -1);
            });
          }
          x(ge, Q);
        }), H(() => pe = Ot(Y, "", pe, {
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), x(je, Y);
      }, dt = (je) => {
        var Y = ih();
        let pe;
        var Ie = v(Y), se = g(Ie), ge = v(se);
        H(
          (ye, Q) => {
            pe = Ot(Y, "", pe, { top: `${e(oe).top ?? ""}px` }), B(Ie, `${ye ?? ""} `), B(ge, Q);
          },
          [
            () => fl(e(oe).day),
            () => Re(e(oe).indices)
          ]
        ), x(je, Y);
      };
      V(Le, (je) => {
        e(oe).tiles ? je(ot) : je(dt, -1);
      });
    }
    x(G, Ce);
  });
  var Ze = g(We, 2);
  {
    var et = (G) => {
      var oe = ch(), Ce = v(oe);
      H(() => B(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(G, oe);
    };
    V(Ze, (G) => {
      e(l) && !e(u).length && G(et);
    });
  }
  var ft = g(Pe, 2);
  {
    var De = (G) => {
      var oe = dh(), Ce = v(oe);
      {
        var Le = (ct) => {
          var He = uh(), Ue = v(He);
          H(() => B(Ue, e(i) || a())), x(ct, He);
        };
        V(Ce, (ct) => {
          (e(i) || a()) && ct(Le);
        });
      }
      var ot = g(Ce, 2), dt = v(ot);
      let je;
      var Y = g(v(dt)), pe = v(Y), Ie = g(Y, 4);
      let se;
      var ge = v(Ie), ye = g(dt, 2), Q = g(ye, 2), be = g(Q, 2), tt = g(be, 2), st = v(tt);
      nn(ot, (ct) => an?.(ct)), H(
        (ct, He, Ue) => {
          je = Ot(dt, "", je, ct), B(pe, He), se = Xe(Ie, 1, "svelte-1bn1j5r", null, se, { some: e(N).discarding }), B(ge, Ue), be.disabled = !e(_).length, tt.disabled = !e(l), B(st, e(T) ? `Add ${e(T)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(N).keeping),
          () => gt(e(N).discarding)
        ]
      ), X("click", ye, () => y(k, "cancel")), X("click", Q, () => y(k, "keys")), X("click", be, ne), X("click", tt, () => y(k, "add")), x(G, oe);
    };
    V(ft, (G) => {
      (e(l) || e(i)) && G(De);
    });
  }
  var Ke = g(ft, 2);
  {
    var ue = (G) => {
      {
        let oe = /* @__PURE__ */ U(() => Te(e(w).shot));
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
    V(Ke, (G) => {
      e(w) && G(ue);
    });
  }
  var fe = g(Ke, 2);
  {
    var Ae = (G) => {
      const oe = /* @__PURE__ */ U(() => e(q).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ U(() => e(P).has(e(u)[e(d)].s));
        th(G, {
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
          ongo: (Le) => ze(e(d) + Le),
          onflip: () => ke([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => re(e(u)[e(d)].g),
          onclose: () => y(m, !1)
        });
      }
    };
    V(fe, (G) => {
      e(m) && e(u)[e(d)] && G(Ae);
    });
  }
  var Se = g(fe, 2);
  {
    var ut = (G) => {
      {
        let oe = /* @__PURE__ */ U(() => e(T) ? `Add ${e(T)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ U(() => e(T) ? `Add ${e(T)}` : "Finish");
        Yo(G, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => y(k, ""),
          onyes: async () => {
            y(k, ""), await J, t.onadd();
          },
          children: (Le, ot) => {
            var dt = fh(), je = v(dt);
            {
              var Y = (Q) => {
                var be = yi(), tt = v(be);
                H((st) => B(tt, `${st ?? ""} will be copied into the library.`), [() => In(e(N).bytes)]), x(Q, be);
              };
              V(je, (Q) => {
                e(T) && Q(Y);
              });
            }
            var pe = g(je, 2);
            {
              var Ie = (Q) => {
                var be = yi(), tt = v(be);
                H((st) => B(tt, `The ${st ?? ""} discarded will be remembered as turned down.`), [() => gt(e(N).discarding)]), x(Q, be);
              };
              V(pe, (Q) => {
                e(N).discarding && Q(Ie);
              });
            }
            var se = g(pe, 2), ge = g(v(se)), ye = v(ge);
            H(
              (Q) => {
                de(ge, "title", t.batch.source), B(ye, Q);
              },
              [() => Ao(t.batch.source)]
            ), x(Le, dt);
          },
          $$slots: { default: !0 }
        });
      }
    }, lt = (G) => {
      Yo(G, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (oe, Ce) => {
          var Le = vh();
          x(oe, Le);
        },
        $$slots: { default: !0 }
      });
    }, _t = (G) => {
      Yo(G, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(k, ""),
        onyes: () => y(k, ""),
        children: (oe, Ce) => {
          var Le = ph(), ot = Je(Le);
          mt(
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
            ([dt, je]) => dt,
            (dt, je) => {
              var Y = /* @__PURE__ */ U(() => nr(je, 2));
              let pe = () => e(Y)[0], Ie = () => e(Y)[1];
              var se = gh(), ge = Je(se);
              mt(ge, 20, () => pe().split(" "), (be) => be, (be, tt) => {
                var st = hh(), ct = v(st);
                H(() => B(ct, tt)), x(be, st);
              });
              var ye = g(ge, 2), Q = v(ye);
              H(() => B(Q, Ie())), x(dt, se);
            }
          ), x(oe, Le);
        },
        $$slots: { default: !0 }
      });
    };
    V(Se, (G) => {
      e(k) === "add" ? G(ut) : e(k) === "cancel" ? G(lt, 1) : e(k) === "keys" && G(_t, 2);
    });
  }
  H(() => {
    Ee = Ot(Pe, "", Ee, { "padding-top": `${e(L) + 30}px` }), qe = Ot(We, "", qe, { height: `${e(z).height ?? ""}px` });
  }), Cf("y", () => e(E), (G) => y(E, G, !0)), ou("innerHeight", (G) => y(C, G, !0)), X("pointermove", We, Oe), Ya(We, "clientWidth", (G) => y(S, G)), x(n, Ve), St();
}
Pt(["click", "pointermove"]);
var bh = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), wh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), yh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), xh = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function kh(n, t) {
  kt(t, !0);
  let a = le(t, "error", 3, ""), r = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // until the first answer
  ), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te(void 0);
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
  async function p(h) {
    y(l, h, !0), y(i, ""), await t.onscan(h), y(l, "");
  }
  Fl(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var k = xh(), _ = g(Je(k), 2);
      mt(
        _,
        17,
        () => e(s) ?? [],
        (T) => T.path,
        (T, I) => {
          var F = bh(), W = g(v(F), 2), Z = v(W), we = v(Z), $ = g(Z, 2), J = v($), K = g(W, 2), ke = v(K);
          H(
            (ne, ce) => {
              F.disabled = !!e(l), de(F, "title", e(I).path), B(we, e(I).label || "Card"), B(J, `${ne ?? ""} · ${ce ?? ""} on it`), B(ke, e(l) === e(I).path ? "Starting…" : "Find new photos");
            },
            [
              () => Ao(e(I).path, 40),
              () => In(e(I).used)
            ]
          ), X("click", F, () => p(e(I).path)), x(T, F);
        },
        (T) => {
          var I = wh(), F = v(I);
          H(() => B(F, e(s) ? "Put a card in and it will show up here." : "")), x(T, I);
        }
      );
      var w = g(_, 2), S = g(v(w), 2), E = v(S);
      Ml(E);
      var C = g(E, 2), L = v(C), q = g(C, 2);
      let P;
      var z = v(q);
      mn(q, (T) => y(c, T), () => e(c));
      var D = g(w, 2);
      {
        var N = (T) => {
          var I = yh(), F = v(I);
          H(() => B(F, e(i) || a())), x(T, I);
        };
        V(D, (T) => {
          (e(i) || a()) && T(N);
        });
      }
      H(
        (T, I) => {
          de(E, "title", e(r)), C.disabled = e(o), B(L, e(o) ? "Choosing…" : "Choose…"), P = Xe(q, 1, "menu", null, P, T), q.disabled = I, B(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), yt("submit", w, (T) => {
        T.preventDefault(), p(e(r));
      }), ws(E, () => e(r), (T) => y(r, T)), X("click", C, d), x(h, k);
    },
    $$slots: { default: !0 }
  }), St();
}
Pt(["click"]);
var Sh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Mh = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Eh = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Th = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Ah = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Rh = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ph = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), zh = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Ch = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Oh = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Lh(n, t) {
  kt(t, !0);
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? In(k) : gt(k), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ U(() => e(d) > 0.05 ? Zf(e(l).left) : ""), h = /* @__PURE__ */ U(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), m = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Fl(n, {
      get title() {
        return e(k);
      },
      children: (_, w) => {
        var S = Oh(), E = Je(S), C = v(E), L = g(E, 2);
        {
          var q = (P) => {
            var z = Ch(), D = Je(z);
            bs(D, () => e(i), (ne) => {
              var ce = Sh();
              let re;
              var ae = v(ce);
              let Te;
              H(
                (ze) => {
                  re = Xe(ce, 1, "track svelte-1p70u5a", null, re, { unknown: t.running && !e(d) }), de(ce, "aria-label", a[e(o)[e(i)]]), de(ce, "aria-valuenow", ze), Te = Ot(ae, "", Te, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), x(ne, ce);
            });
            var N = g(D, 2), T = v(N), I = v(T), F = g(T, 2), W = v(F), Z = g(N, 2);
            mt(Z, 22, () => e(o), (ne) => ne, (ne, ce, re) => {
              var ae = Eh();
              let Te;
              var ze = v(ae), xe = v(ze);
              {
                var Me = (Ge) => {
                  var ve = Mh();
                  x(Ge, ve);
                };
                V(xe, (Ge) => {
                  e(re) < e(i) && Ge(Me);
                });
              }
              var Oe = g(ze);
              H(() => {
                de(ae, "aria-current", e(re) === e(i) ? "step" : void 0), Te = Xe(ae, 1, "svelte-1p70u5a", null, Te, {
                  done: e(re) < e(i),
                  now: e(re) === e(i),
                  still: !t.running
                }), B(Oe, ` ${a[ce] ?? ""}`);
              }), x(ne, ae);
            });
            var we = g(Z, 2);
            {
              var $ = (ne) => {
                var ce = Ah(), re = v(ce), ae = v(re), Te = v(ae), ze = g(ae), xe = v(ze), Me = g(re, 2);
                mt(Me, 17, () => e(h), ([Oe, Ge]) => Oe, (Oe, Ge) => {
                  var ve = /* @__PURE__ */ U(() => nr(e(Ge), 2));
                  let Re = () => e(ve)[0], ie = () => e(ve)[1];
                  var _e = Th(), Ve = v(_e), it = v(Ve), Pe = g(Ve), Ee = v(Pe);
                  H(
                    (We) => {
                      Xe(_e, 1, Eo(Re()), "svelte-1p70u5a"), B(it, We), B(Ee, ie());
                    },
                    [
                      () => t.batch?.files ? gt(t.batch.counts[Re()] ?? 0) : "–"
                    ]
                  ), x(Oe, _e);
                }), H(
                  (Oe, Ge) => {
                    B(Te, Oe), B(xe, `found${Ge ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? gt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${In(t.batch.bytes)}` : ""
                  ]
                ), x(ne, ce);
              };
              V(we, (ne) => {
                e(s) || ne($);
              });
            }
            var J = g(we, 2);
            {
              var K = (ne) => {
                var ce = Rh(), re = g(v(ce), 2);
                X("click", re, function(...ae) {
                  t.onstop?.apply(this, ae);
                }), x(ne, ce);
              }, ke = (ne) => {
                var ce = zh(), re = v(ce);
                let ae;
                var Te = v(re), ze = g(re, 2);
                {
                  var xe = (Oe) => {
                    var Ge = Ph();
                    X("click", Ge, function(...ve) {
                      t.oncancel?.apply(this, ve);
                    }), x(Oe, Ge);
                  };
                  V(ze, (Oe) => {
                    e(s) || Oe(xe);
                  });
                }
                var Me = g(ze, 2);
                H(
                  (Oe) => {
                    ae = Xe(re, 1, "svelte-1p70u5a", null, ae, Oe), B(Te, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), X("click", Me, function(...Oe) {
                  t.oncontinue?.apply(this, Oe);
                }), x(ne, ce);
              };
              V(J, (ne) => {
                t.running ? ne(K) : ne(ke, -1);
              });
            }
            H(
              (ne) => {
                B(I, `${ne ?? ""} `), B(W, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), x(P, z);
          };
          V(L, (P) => {
            t.running !== "drop" && P(q);
          });
        }
        H(
          (P) => {
            de(E, "title", t.batch?.source), B(C, `${P ?? ""} `);
          },
          [
            () => t.batch ? Ao(t.batch.source, 72) : ""
          ]
        ), x(_, S);
      },
      $$slots: { default: !0 }
    });
  }
  St();
}
Pt(["click"]);
var Nh = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), Ih = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Dh = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Fh(n, t) {
  kt(t, !0);
  let a = /* @__PURE__ */ te(null), r = /* @__PURE__ */ te("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ te(At(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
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
  var p = Tn(), h = Je(p);
  {
    var m = (_) => {
      {
        let w = /* @__PURE__ */ U(() => e(a).error || e(r));
        _h(_, {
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
      var w = Dh(), S = Je(w);
      Ro(S, {});
      var E = g(S, 2), C = v(E);
      {
        var L = (N) => {
          var T = Nh(), I = v(T);
          H(() => B(I, e(r) || "Loading…")), x(N, T);
        }, q = (N) => {
          var T = Ih();
          x(N, T);
        }, P = (N) => {
          {
            let T = /* @__PURE__ */ U(() => e(r) || e(a).error);
            kh(N, {
              onscan: (I) => u(() => jn.scan(I)),
              get error() {
                return e(T);
              }
            });
          }
        }, z = (N) => {
          kv(N, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, D = (N) => {
          {
            let T = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), I = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Lh(N, {
              get batch() {
                return e(T);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(I);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => e(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        V(C, (N) => {
          e(a) === null ? N(L) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? N(P, 2) : e(i) === "done" && !e(a).running ? N(z, 3) : N(D, -1) : N(q, 1);
        });
      }
      x(_, w);
    };
    V(h, (_) => {
      e(i) === "review" && !e(a).running ? _(m) : _(k, -1);
    });
  }
  x(n, p), St();
}
class jh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Ac(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Bh = /\(.+\)/, Hh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class qh extends jh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Bh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Hh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => sf(s, "change", o)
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
      value: t ? `${Ir}\\${t}\\${n.key}` : `${Ir}\\${n.key}`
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
function _u(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Ir.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ul(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Yh(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const ki = { width: "wide", height: "tall", long_edge: "on the long side" };
function go(n) {
  const { column: t, op: a, value: r } = n;
  if (t in ki)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${ki[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Uh(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function bu(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Uh(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Ws = (n, t = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = Wh(), l = v(o), i = v(l), c = g(l, 2), u = v(c), d = v(u), p = g(u, 2), h = v(p);
  H(
    (m, k) => {
      Xe(l, 1, Eo(t()), "svelte-1vgp6n7"), B(i, a()), B(d, m), B(h, k);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), x(n, o);
};
var Wh = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Kh = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Gh(n, t) {
  kt(t, !0);
  let a = le(t, "counts", 3, null), r = le(t, "files", 3, null), s = le(t, "filesAt", 3, null), o = le(t, "stale", 3, !1), l = le(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = Kh(), u = v(c);
  let d;
  var p = g(v(u), 2), h = v(p);
  Ws(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = g(h, 2);
  Ws(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = g(u, 2), _ = g(v(k), 2), w = v(_);
  let S;
  var E = v(w);
  Ws(E, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var C = g(E, 2);
  Ws(C, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var L = g(w, 2), q = v(L), P = g(_, 2);
  let z;
  var D = v(P);
  {
    var N = (W) => {
      var Z = Ut("This can take half a minute.");
      x(W, Z);
    }, T = (W) => {
      var Z = Ut("Rules changed since this count. Recounting can take half a minute.");
      x(W, Z);
    }, I = (W) => {
      var Z = Ut();
      H(() => B(Z, `Saved rules only, counted at ${s() ?? ""}.`)), x(W, Z);
    }, F = (W) => {
      var Z = Ut("Not counted yet.");
      x(W, Z);
    };
    V(D, (W) => {
      e(i) ? W(N) : o() ? W(T, 1) : r() ? W(I, 2) : W(F, -1);
    });
  }
  H(() => {
    d = Xe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = Xe(w, 1, "svelte-1vgp6n7", null, S, { outdated: o() || e(i) }), L.disabled = e(i), B(q, e(i) ? "Counting…" : "Recount"), z = Xe(P, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), X("click", L, function(...W) {
    t.onfiles?.apply(this, W);
  }), x(n, c), St();
}
Pt(["click"]);
function wu(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Vh(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Xh(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function yu(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Si = "";
var Zh = /* @__PURE__ */ A('<span class="badge"> </span>'), Jh = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Qh = /* @__PURE__ */ A('<button class="link">Name people</button>'), $h = /* @__PURE__ */ A('<button class="link">Clear</button>'), eg = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), tg = /* @__PURE__ */ A('<span class="n"> </span>'), ng = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ag = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), rg = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), sg = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function xu(n, t) {
  kt(t, !0);
  let a = le(t, "dimensions", 19, () => []), r = le(t, "filters", 19, () => ({})), s = le(t, "onfilter", 3, () => {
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
    const [q, P] = [
      l[a()[L - 1]?.name],
      l[a()[L].name]
    ];
    return q !== void 0 && P !== void 0 && q !== P;
  };
  let c = /* @__PURE__ */ te(At(Si)), u = /* @__PURE__ */ te("");
  const d = (L) => r()[L] ?? [], p = /* @__PURE__ */ U(() => a().find((L) => L.name === e(c)) ?? a().find((L) => d(L.name).length > 0) ?? a().find(({ one: L, options: q }) => !L && q.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ U(() => (e(p)?.options ?? []).filter((L) => e(h).every((q) => L.label.toLowerCase().includes(q))));
  function k(L) {
    y(c, Si = L, !0), y(u, "");
  }
  function _(L) {
    L.key !== "Escape" || !e(u) || (L.preventDefault(), L.stopPropagation(), y(u, ""));
  }
  var w = sg(), S = v(w);
  mt(S, 23, a, (L) => L.name, (L, q, P, z) => {
    const D = /* @__PURE__ */ U(() => d(e(q).name).length);
    var N = Jh();
    let T;
    var I = v(N), F = v(I), W = g(I, 2);
    {
      var Z = (we) => {
        var $ = Zh(), J = v($);
        H(() => B(J, e(D))), x(we, $);
      };
      V(W, (we) => {
        e(D) && we(Z);
      });
    }
    H(
      (we) => {
        T = Xe(N, 1, "item kind svelte-19tg5h7", null, T, we), de(N, "aria-selected", e(q) === e(p)), de(N, "data-current", e(q) === e(p)), B(F, e(q).title);
      },
      [
        () => ({
          here: e(q) === e(p),
          starts: i(e(P))
        })
      ]
    ), X("click", N, () => k(e(q).name)), x(L, N);
  });
  var E = g(S, 2);
  {
    var C = (L) => {
      var q = rg(), P = v(q), z = v(P), D = v(z), N = g(z, 2);
      {
        var T = (J) => {
          var K = Qh();
          X("click", K, () => location.assign("/people")), x(J, K);
        };
        V(N, (J) => {
          e(p).name === "person" && !sn && J(T);
        });
      }
      var I = g(N, 2);
      {
        var F = (J) => {
          var K = $h();
          X("click", K, () => s()(e(p).name, [])), x(J, K);
        }, W = /* @__PURE__ */ U(() => d(e(p).name).length);
        V(I, (J) => {
          e(W) && J(F);
        });
      }
      var Z = g(P, 2);
      {
        var we = (J) => {
          var K = eg();
          H(() => de(K, "aria-label", `Search ${e(p).title ?? ""}`)), X("keydown", K, _), ws(K, () => e(u), (ke) => y(u, ke)), x(J, K);
        };
        V(Z, (J) => {
          e(p).options.length > o && J(we);
        });
      }
      var $ = g(Z, 2);
      mt(
        $,
        21,
        () => e(m),
        (J) => J.value,
        (J, K) => {
          const ke = /* @__PURE__ */ U(() => Vh(e(p), r(), e(K).value));
          var ne = ng();
          let ce;
          var re = v(ne), ae = g(re, 2), Te = v(ae), ze = g(ae, 2);
          {
            var xe = (Me) => {
              var Oe = tg(), Ge = v(Oe);
              H((ve) => B(Ge, ve), [() => gt(e(K).count)]), x(Me, Oe);
            };
            V(ze, (Me) => {
              e(K).count !== null && Me(xe);
            });
          }
          H(() => {
            ce = Xe(ne, 1, "item", null, ce, { on: e(ke) }), de(ne, "role", e(p).one ? "radio" : "checkbox"), de(ne, "aria-checked", e(ke)), de(ne, "title", e(K).label), Xe(re, 1, Eo(e(p).one ? "tickmark" : "box")), B(Te, e(K).label);
          }), X("click", ne, () => s()(e(p).name, Xh(e(p), r(), e(K).value))), x(J, ne);
        },
        (J) => {
          var K = ag(), ke = v(K);
          H((ne) => B(ke, ne), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), x(J, K);
        }
      ), H(() => {
        de(q, "aria-label", e(p).title), B(D, e(p).title), de($, "role", e(p).one ? "radiogroup" : null), de($, "aria-label", e(p).one ? e(p).title : null);
      }), x(L, q);
    };
    V(E, (L) => {
      e(p) && L(C);
    });
  }
  x(n, w), St();
}
Pt(["click", "keydown"]);
const ku = "photolib.mix";
function og(n, t) {
  return n[t.name] ?? t.start;
}
function lg(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Su(n) {
  return Object.keys(n).length > 0;
}
function ig(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function cg(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function ug(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function dg() {
  try {
    const n = JSON.parse(localStorage.getItem(ku) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function fg(n) {
  try {
    localStorage.setItem(ku, JSON.stringify(n));
  } catch {
  }
  return n;
}
var vg = /* @__PURE__ */ A('<button class="link">Reset</button>'), hg = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), gg = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), pg = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Mu(n, t) {
  kt(t, !0);
  let a = le(t, "groups", 19, () => []), r = le(t, "mix", 19, () => ({})), s = le(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ te(At({ ...r() }));
  const l = iu((S) => s()(S), 220);
  Of(() => l.now(Ql(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((S) => S.sliders));
  function c(S, E) {
    y(o, lg(e(o), S, E), !0), l(Ql(e(o)));
  }
  function u(S) {
    y(o, S, !0), l.now(S);
  }
  var d = pg(), p = v(d), h = g(v(p), 2), m = g(h, 2);
  {
    var k = (S) => {
      var E = vg();
      X("click", E, () => u({})), x(S, E);
    }, _ = /* @__PURE__ */ U(() => Su(e(o)));
    V(m, (S) => {
      e(_) && S(k);
    });
  }
  var w = g(p, 2);
  mt(w, 21, a, (S) => S.title, (S, E) => {
    var C = gg(), L = v(C), q = v(L), P = g(L, 2);
    mt(P, 17, () => e(E).sliders, (z) => z.name, (z, D) => {
      const N = /* @__PURE__ */ U(() => og(e(o), e(D)));
      var T = hg();
      let I;
      var F = v(T), W = v(F), Z = g(F, 2);
      let we;
      var $ = v(Z);
      H(
        (J) => {
          de(T, "title", e(D).about), I = Xe(T, 1, "svelte-1t49skv", null, I, { moved: e(D).name in e(o) }), B(W, e(D).label), we = Ot(Z, "", we, { "--at": (e(N) + 100) / 200 }), wa($, e(N)), de($, "aria-label", e(D).label), de($, "aria-valuetext", J);
        },
        [
          () => e(N) === 0 ? "Not counted" : `${Math.abs(e(N))}% ${e(N) < 0 ? "less" : "more"}`
        ]
      ), X("input", $, (J) => c(e(D), J.currentTarget.valueAsNumber)), X("dblclick", $, () => c(e(D), e(D).start)), x(z, T);
    }), H(() => B(q, e(E).title)), x(S, C);
  }), X("click", h, () => u(ug(e(i)))), x(n, d), St();
}
Pt(["click", "input", "dblclick"]);
var mg = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function os(n, t) {
  kt(t, !0);
  let a = le(t, "left", 3, 0), r = /* @__PURE__ */ te(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = mg();
  let o;
  var l = v(s);
  As(l, () => t.children), mn(s, (i) => y(r, i), () => e(r)), nn(s, (i) => an?.(i)), H(() => {
    de(s, "aria-label", t.label), o = Ot(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    jl?.apply(this, i);
  }), ta(1, s, () => vo, () => ({ duration: 180 })), ta(2, s, () => vo, () => ({ duration: 110 })), x(n, s), St();
}
Pt(["keydown"]);
var _g = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), bg = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), wg = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), yg = /* @__PURE__ */ A("<!> <!>", 1), xg = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), kg = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Eu(n, t) {
  kt(t, !0);
  let a = le(t, "offered", 3, null), r = le(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(t, "none", 3, !1), o = le(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ te(null);
  function u(C) {
    const L = { ...t.stacking, ...C };
    r().photos > 0 ? y(c, L, !0) : o()(L);
  }
  function d(C) {
    C !== e(i) && u({ level: C === a().default ? null : C });
  }
  var p = kg(), h = v(p), m = g(v(h), 2);
  let k;
  var _ = g(h, 2);
  {
    var w = (C) => {
      var L = yg(), q = Je(L);
      {
        var P = (N) => {
          var T = bg(), I = g(v(T), 2);
          mt(I, 21, () => e(l), (Z) => Z.value, (Z, we) => {
            var $ = _g();
            let J;
            var K = v($);
            H(() => {
              J = Xe($, 1, "segment", null, J, { on: e(we).value === e(i) }), de($, "aria-checked", e(we).value === e(i)), B(K, e(we).label);
            }), X("click", $, () => d(e(we).value)), x(Z, $);
          });
          var F = g(I, 2), W = v(F);
          H((Z) => B(W, Z), [
            () => e(l).find((Z) => Z.value === e(i))?.hint ?? ""
          ]), x(N, T);
        };
        V(q, (N) => {
          e(l).length && N(P);
        });
      }
      var z = g(q, 2);
      {
        var D = (N) => {
          var T = wg();
          x(N, T);
        };
        V(z, (N) => {
          s() && N(D);
        });
      }
      x(C, L);
    };
    V(_, (C) => {
      t.stacking.on && C(w);
    });
  }
  var S = g(_, 2);
  {
    var E = (C) => {
      var L = xg(), q = v(L), P = v(q), z = g(q, 2), D = v(z), N = g(D, 2);
      H(
        (T) => B(P, `This clears your selection of ${T ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), X("click", D, () => y(c, null)), X("click", N, () => {
        const T = e(c);
        y(c, null), o()(T);
      }), x(C, L);
    };
    V(S, (C) => {
      e(c) && C(E);
    });
  }
  H(() => {
    de(h, "aria-checked", t.stacking.on), k = Xe(m, 1, "switch", null, k, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), x(n, p), St();
}
Pt(["click"]);
const tn = 4, Hr = 220, Tu = 380, po = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Mi = 384, Sg = 0.9;
function Mg(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Mi ? !1 : Math.max(t, a) * r >= Mi * Sg;
}
const Eg = 3;
function Au(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (po[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Po(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Wl = 28, bl = 34, Tg = 24, mo = 28, Ru = 14, Ei = 6, Ag = 2, Rg = 0.375, Pg = 0.95, zg = 2e-3, Cg = 0.01, Og = 0.12, Lg = 960, Ng = 0.02, Ig = 800, Dg = 640, Fg = 1.5, jg = 3, Kl = 8;
function xa(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Kl && s < n.length; s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ti = 2 ** 20;
function Bg(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? xa(n, t - 1, s) : void 0;
  for (let p = t; p < n.length; p++) {
    const h = Math.round(Po(n[p]) * Ti) / Ti, m = s ? xa(n, p, s) : u;
    l[p - t + 1] = l[p - t] + h, i[p - t + 1] = i[p - t] + h * Au(r, n[p]), c[p - t + 1] = c[p - t] + (m === u ? 0 : 1), u = m;
  }
  const d = (p, h) => c[h - t] - c[p - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (p, h) => l[h - t] - l[p - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (p) => d(p, p + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(p, h) {
      const m = d(p + 1, h), k = o ? (mo + tn) * d(p, h) + Ru * m : (Wl - tn) * m;
      return (a - tn * (h - p - 1) - k + i[h - t] - i[p - t]) / (l[h - t] - l[p - t]);
    }
  };
}
function Hg(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let _ = n, w; _ < t; _ = w) {
    for (w = _ + 1; w < t && !l(w); ) w++;
    (s || !l(_) || o(_, w) < a * Pg) && u.fill(1, _ - n, w - n);
  }
  const d = (_) => _ === n || _ === t || l(_) || u[_ - n] === 1, p = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), m = new Uint8Array(c + 1);
  p[0] = 0;
  for (let _ = n + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const w = _ === t ? r : l(_), S = u[_ - 1 - n];
    for (let E = _ - 1; E >= n && !(u[E - n] !== S || S && !s && i(E + 1, _)); E--) {
      if (!d(E)) continue;
      const C = o(E, _);
      let L = Math.log(C / a) ** 2;
      if (C < a && L >= p[_ - n]) break;
      let q = 0;
      if (C > a) {
        const z = zg + (w ? Cg : Og) * (1 - a / C);
        _ === t && !r ? L = 0 : !s && z < L && ([L, q] = [z, 1]);
      }
      s && !l(E) && i(E + 1, _) && (L += Ng);
      const P = p[E - n] + L;
      P < p[_ - n] && (p[_ - n] = P, h[_ - n] = E, m[_ - n] = q);
    }
  }
  const k = [];
  for (let _ = t; _ > n; _ = k[0].from) {
    const w = h[_ - n];
    k.unshift({ from: w, to: _, height: o(w, _), short: m[_ - n] === 1 });
  }
  return k;
}
function qg(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Kl, d = Bg(n, t, a, o, l, i), p = a <= Dg && c >= Tu, h = p ? a * Fg : c / (1 + Rg * c / a), m = p ? a * jg : Ig, k = a <= Lg;
  let _ = t, w = t;
  for (; _ < u; ) {
    for (; w < u && d.wide(_, w) * h < a * Ei; ) w++;
    const S = d.wide(_, w) * h < a * Ei;
    if (S && !r) break;
    const E = Hg(_, w, h, S, k, d);
    S || (E.length = Math.max(1, E.length - Ag));
    for (const C of E) {
      const L = C.short || C.height > m;
      s(C.from, C.to, Math.round(L ? h : C.height), L), _ = C.to;
    }
  }
  return _;
}
function no(n, t, a, r, s, o, l = null, i = !1, c = Hr) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return qg(t, a, r, s, (h, m, k, _ = !1) => {
    const w = [];
    for (let E = h; l && E < m; E++) {
      const C = xa(t, E, l), L = E > 0 ? xa(t, E - 1, l) : void 0;
      C !== L && w.push({ at: E, day: C, month: L === void 0 || C?.slice(0, 7) !== L?.slice(0, 7) });
    }
    const S = w.length && !i ? bl + (h > 0 ? Tg : 0) : 0;
    n.push({ top: d + S, height: k, from: h, to: m, lead: S, loose: _, days: w, beside: i }), d += S + k + tn;
  }, o, l, i, c);
}
function Ma(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += mo + tn + (l > n.from ? Ru : 0) : l > n.from && (o += Wl - tn));
    const i = Au(r, t[l]), c = Math.round(Po(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Wo(n, t, a, r) {
  if (!n.days.length) return [];
  const s = Ma(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - tn - mo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: mo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Wl / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - bl, height: bl };
  });
}
function Yg(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function vs(n, t) {
  return po[n] ? Yg(t, po[n].steps.length) : [];
}
function Gl(n, t, a, r) {
  const { steps: s, lean: o } = po[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, p = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + Eg * (u + 1) / t) };
  });
}
function Ko(n, t, a, r, s) {
  const o = gn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Ma(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function gn(n, t, a) {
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
const Dr = [95, 125, 165, Hr, 290, Tu], Vl = Dr.flatMap((n, t) => t ? [Math.round(Math.sqrt(Dr[t - 1] * n)), n] : [n]);
function Rr(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Vl.reduce((a, r) => t(r) < t(a) ? r : a);
}
const ys = Dr[0], Xl = Dr[Dr.length - 1], Pu = "photos.zoom";
function ps(n, t, a = Dr) {
  const r = Rr(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function zu(n) {
  return 100 * Math.log(n / ys) / Math.log(Xl / ys);
}
function Cu(n) {
  return Math.round(ys * (Xl / ys) ** (n / 100));
}
function Ug() {
  const n = Number(localStorage.getItem(Pu));
  return n >= ys && n <= Xl ? n : Hr;
}
function Wg(n) {
  return localStorage.setItem(Pu, String(n)), n;
}
var Kg = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Gg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ai(n, t) {
  kt(t, !0);
  const a = (p, h = Ct, m = Ct, k = Ct, _ = Ct, w = Ct, S = Ct, E = Ct, C = Ct) => {
    const L = /* @__PURE__ */ U(() => ps(t.size, h()));
    var q = Kg(), P = v(q), z = v(P);
    H(() => {
      de(q, "title", k()), de(q, "aria-label", m()), de(q, "aria-disabled", e(L) === null), de(z, "x", _()), de(z, "y", w()), de(z, "width", S()), de(z, "height", E()), de(z, "rx", C());
    }), X("click", q, () => e(L) !== null && t.onzoom(e(L))), x(p, q);
  }, r = /* @__PURE__ */ U(() => zu(t.size));
  function s(p) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!h) return;
    p.preventDefault();
    const m = ps(t.size, h, Vl);
    m !== null && t.onzoom(m);
  }
  var o = Gg(), l = v(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = g(l, 2);
  let c;
  var u = g(v(i), 6), d = g(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(
    (p) => {
      c = Ot(i, "", c, { "--at": e(r) / 100 }), de(u, "aria-valuetext", `${p ?? ""} pixels tall`), wa(u, e(r));
    },
    [() => Rr(t.size)]
  ), X("keydown", u, s), X("input", u, (p) => t.onzoom(Cu(p.currentTarget.valueAsNumber))), x(n, o), St();
}
Pt(["click", "keydown", "input"]);
var Vg = /* @__PURE__ */ A('<span class="badge"> </span>'), Xg = /* @__PURE__ */ A("Filters<!>", 1), Zg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Jg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Qg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), $g = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ep = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), tp = /* @__PURE__ */ A("<div><!> <!></div>"), np = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), ap = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), rp = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), sp = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), op = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), lp = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), ip = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), cp = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), up = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), dp = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), fp = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), vp = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), hp = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), gp = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function pp(n, t) {
  kt(t, !0);
  const a = (Q, be = Ct, tt) => {
    let st = /* @__PURE__ */ Ss(() => kl(tt?.(), !1));
    var ct = Zg();
    let He;
    var Ue = v(ct);
    {
      var nt = (ht) => {
        var pt = Ut();
        H(() => B(pt, e(ze))), x(ht, pt);
      }, Qe = (ht) => {
        var pt = Ut("Style");
        x(ht, pt);
      }, vt = (ht) => {
        var pt = Xg(), It = g(Je(pt));
        {
          var Dt = (Nt) => {
            var jt = Vg(), he = v(jt);
            H(() => B(he, e(xe))), x(Nt, jt);
          };
          V(It, (Nt) => {
            e(xe) && Nt(Dt);
          });
        }
        x(ht, pt);
      }, bt = (ht) => {
        var pt = Ut();
        H(() => B(pt, i().on ? "Stacks" : "Stacks off")), x(ht, pt);
      };
      V(Ue, (ht) => {
        be() === "sort" ? ht(nt) : be() === "mix" ? ht(Qe, 1) : be() === "filters" ? ht(vt, 2) : ht(bt, -1);
      });
    }
    H(() => {
      He = Xe(ct, 1, "menu svelte-zne36e", null, He, { open: e(J) === be(), on: e(st) }), de(ct, "aria-expanded", e(J) === be());
    }), X("click", ct, (ht) => Ve(be(), ht)), x(Q, ct);
  };
  let r = le(t, "facets", 3, null), s = le(t, "filters", 19, () => ({})), o = le(t, "sort", 3, "newest"), l = le(t, "dates", 3, null), i = le(t, "stacking", 19, () => ({ on: !1, level: null })), c = le(t, "total", 3, null), u = le(t, "tiles", 3, null), d = le(t, "stacked", 3, null), p = le(t, "loading", 3, !1), h = le(t, "day", 3, null), m = le(t, "selecting", 3, !1), k = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = le(t, "onfilter", 3, () => {
  }), w = le(t, "onsort", 3, () => {
  }), S = le(t, "mixes", 3, null), E = le(t, "mix", 19, () => ({})), C = le(t, "onmix", 3, () => {
  }), L = le(t, "ondates", 3, () => {
  }), q = le(t, "onstack", 3, () => {
  }), P = le(t, "onzoom", 3, () => {
  }), z = le(t, "onclear", 3, () => {
  }), D = le(t, "onday", 3, () => {
  }), N = le(t, "onleaveday", 3, () => {
  }), T = le(t, "onselecting", 3, () => {
  }), I = le(t, "oncopy", 3, () => {
  }), F = le(t, "ondeselect", 3, () => {
  }), W = le(t, "onstackthese", 3, null), Z = le(t, "fixing", 3, !1), we = le(t, "ontriage", 3, () => {
  }), $ = le(t, "onsignout", 3, null), J = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), K = /* @__PURE__ */ te(null), ke = /* @__PURE__ */ te(0), ne = /* @__PURE__ */ te(null);
  const ce = /* @__PURE__ */ U(() => u() ?? c()), re = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), ae = /* @__PURE__ */ U(() => wu(r(), s())), Te = /* @__PURE__ */ U(() => r()?.sorts ?? []), ze = /* @__PURE__ */ U(() => e(Te).find((Q) => Q.value === o())?.label ?? o()), xe = /* @__PURE__ */ U(() => Object.values(s()).reduce((Q, be) => Q + be.length, 0)), Me = /* @__PURE__ */ U(() => yu(e(ae), s()));
  function Oe(Q) {
    _()(Q.dimension, s()[Q.dimension].filter((be) => be !== Q.value));
  }
  let Ge = /* @__PURE__ */ te(!1);
  const ve = /* @__PURE__ */ U(() => e(J) === "filters" ? e(Ge) : e(Me).length > 0), Re = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, ie = /* @__PURE__ */ U(() => Math.min(Re[e(J)] ?? 0, e(ke))), _e = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(ne)?.offsetLeft ?? 0) - 13, e(ke) - e(ie))));
  function Ve(Q, be) {
    y(ne, be.currentTarget, !0), y(Ge, e(Me).length > 0), y(J, e(J) === Q ? "" : Q, !0);
  }
  function it() {
    y(J, ""), e(ne)?.focus({ preventScroll: !0 });
  }
  function Pe(Q) {
    Q.key === "Escape" && e(J) && it();
  }
  function Ee(Q) {
    e(J) && !Q.target.closest(".popover, [aria-haspopup]") && y(J, "");
  }
  function We(Q) {
    e(J) && !Q.target.closest(".popover, [aria-haspopup]") && y(J, "");
  }
  Rt(() => {
    h()?.day, y(J, "");
  }), cn(() => {
    const Q = new ResizeObserver(([be]) => {
      const tt = Math.round(be.borderBoxSize?.[0]?.blockSize ?? be.contentRect.height);
      document.documentElement.style.setProperty("--header-h", tt + "px");
    });
    return Q.observe(e(K)), () => {
      Q.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var qe = gp();
  yt("keydown", Gt, Pe), yt("pointerdown", Gt, Ee), yt("focusin", Gt, We);
  var Ze = Je(qe), et = v(Ze), ft = v(et);
  let De;
  var Ke = v(ft), ue = v(Ke), fe = v(ue), Ae = g(ue, 2), Se = v(Ae), ut = g(Ae, 2);
  {
    var lt = (Q) => {
      var be = Jg(), tt = g(Je(be), 2), st = v(tt), ct = g(tt, 2), He = v(ct);
      H(
        (Ue) => {
          B(st, Ue), B(He, e(re) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(re))]
      ), x(Q, be);
    };
    V(ut, (Q) => {
      e(re) && Q(lt);
    });
  }
  nn(ft, (Q) => an?.(Q));
  var _t = g(et, 2), G = v(_t);
  let oe;
  var Ce = v(G);
  {
    var Le = (Q) => {
      var be = Qg(), tt = Je(be), st = v(tt), ct = g(tt, 2), He = v(ct), Ue = g(He, 2), nt = v(Ue), Qe = g(Ue, 2), vt = g(ct, 2), bt = v(vt);
      a(bt, () => "stacks", () => !i().on);
      var ht = g(bt, 2);
      Ai(ht, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var pt = g(ht, 2);
      _l(pt, {}), H(
        (It, Dt, Nt) => {
          de(He, "title", It), He.disabled = !h().previous, B(nt, Dt), de(Qe, "title", Nt), Qe.disabled = !h().next;
        },
        [
          () => h().previous ? Sa(h().previous) : "No earlier photos",
          () => Sa(h().day),
          () => h().next ? Sa(h().next) : "No later photos"
        ]
      ), X("click", st, () => N()()), X("click", He, () => D()(h().previous)), X("click", Qe, () => D()(h().next)), x(Q, be);
    }, ot = (Q) => {
      var be = np(), tt = Je(be), st = v(tt);
      a(st, () => "sort");
      var ct = g(st, 2);
      {
        var He = (he) => {
          {
            let Ye = /* @__PURE__ */ U(() => Su(E()));
            a(he, () => "mix", () => e(Ye));
          }
        };
        V(ct, (he) => {
          S() && he(He);
        });
      }
      var Ue = g(ct, 2);
      a(Ue, () => "filters", () => e(xe) > 0);
      var nt = g(Ue, 2);
      a(nt, () => "stacks", () => !i().on);
      var Qe = g(nt, 2);
      let vt;
      var bt = g(Qe, 2);
      {
        var ht = (he) => {
          var Ye = tp();
          let rt;
          var xt = v(Ye);
          mt(xt, 17, () => e(Me), (Ht) => Ht.dimension + " " + Ht.value, (Ht, qt) => {
            var vn = $g(), Pn = v(vn), Kn = v(Pn);
            H(() => {
              de(vn, "title", `${e(qt).title ?? ""}: ${e(qt).label ?? ""}`), de(vn, "aria-label", `Remove ${e(qt).title ?? ""}: ${e(qt).label ?? ""}`), B(Kn, e(qt).label);
            }), X("click", vn, () => Oe(e(qt))), x(Ht, vn);
          });
          var Vt = g(xt, 2);
          {
            var Wt = (Ht) => {
              var qt = ep();
              X("click", qt, () => z()()), x(Ht, qt);
            };
            V(Vt, (Ht) => {
              e(Me).length > 1 && Ht(Wt);
            });
          }
          H(() => rt = Xe(Ye, 1, "chips svelte-zne36e", null, rt, { waiting: !e(ve) })), x(he, Ye);
        };
        V(bt, (he) => {
          (e(Me).length || e(ve)) && he(ht);
        });
      }
      var pt = g(tt, 2), It = v(pt);
      Ai(It, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var Dt = g(It, 2);
      _l(Dt, {});
      var Nt = g(Dt, 2);
      let jt;
      H(() => {
        vt = Xe(Qe, 1, "menu svelte-zne36e", null, vt, { on: m() }), de(Qe, "aria-checked", m()), jt = Xe(Nt, 1, "menu round svelte-zne36e", null, jt, { open: e(J) === "more" }), de(Nt, "aria-expanded", e(J) === "more");
      }), X("click", Qe, () => T()(!m())), X("click", Nt, (he) => Ve("more", he)), x(Q, be);
    };
    V(Ce, (Q) => {
      h() ? Q(Le) : Q(ot, -1);
    });
  }
  nn(G, (Q) => an?.(Q));
  var dt = g(G, 2);
  {
    var je = (Q) => {
      os(Q, {
        label: "Sort",
        get left() {
          return e(_e);
        },
        get width() {
          return e(ie);
        },
        children: (be, tt) => {
          var st = op(), ct = Je(st);
          mt(ct, 23, () => e(Te), (nt) => nt.value, (nt, Qe, vt) => {
            var bt = ap();
            let ht;
            var pt = v(bt), It = v(pt);
            H(() => {
              ht = Xe(bt, 1, "item svelte-zne36e", null, ht, {
                pair: e(vt) > 0 && e(vt) % 2 === 0,
                on: e(Qe).value === o()
              }), de(bt, "aria-checked", e(Qe).value === o()), de(bt, "data-current", e(Qe).value === o()), B(It, e(Qe).label);
            }), X("click", bt, () => {
              w()(e(Qe).value), it();
            }), x(nt, bt);
          });
          var He = g(ct, 2);
          {
            var Ue = (nt) => {
              var Qe = sp(), vt = g(v(Qe), 2);
              mt(vt, 21, () => Il, (bt) => bt.value, (bt, ht) => {
                var pt = rp();
                let It;
                var Dt = v(pt);
                H(() => {
                  It = Xe(pt, 1, "segment", null, It, { on: e(ht).value === l() }), de(pt, "aria-checked", e(ht).value === l()), B(Dt, e(ht).label);
                }), X("click", pt, () => L()(e(ht).value)), x(bt, pt);
              }), x(nt, Qe);
            };
            V(He, (nt) => {
              l() !== null && nt(Ue);
            });
          }
          x(be, st);
        },
        $$slots: { default: !0 }
      });
    }, Y = (Q) => {
      os(Q, {
        label: "Style",
        get left() {
          return e(_e);
        },
        get width() {
          return e(ie);
        },
        children: (be, tt) => {
          Mu(be, {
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
    }, pe = (Q) => {
      os(Q, {
        label: "Filters",
        get left() {
          return e(_e);
        },
        get width() {
          return e(ie);
        },
        children: (be, tt) => {
          xu(be, {
            get dimensions() {
              return e(ae);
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
    }, Ie = (Q) => {
      os(Q, {
        label: "Stacks",
        get left() {
          return e(_e);
        },
        get width() {
          return e(ie);
        },
        children: (be, tt) => {
          {
            let st = /* @__PURE__ */ U(() => r()?.stacking), ct = /* @__PURE__ */ U(() => !p() && c() !== null && c() === u());
            Eu(be, {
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
                return e(ct);
              },
              get onstack() {
                return q();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, se = (Q) => {
      os(Q, {
        label: "More",
        get left() {
          return e(_e);
        },
        get width() {
          return e(ie);
        },
        children: (be, tt) => {
          var st = cp(), ct = v(st);
          {
            var He = (nt) => {
              var Qe = lp();
              X("click", Qe, () => $()()), x(nt, Qe);
            }, Ue = (nt) => {
              var Qe = ip(), vt = Je(Qe), bt = g(vt, 2), ht = g(bt, 2), pt = g(ht, 2);
              X("click", vt, () => location.assign("/add")), X("click", bt, () => location.assign("/people")), X("click", ht, () => we()()), X("click", pt, () => location.assign("/out")), x(nt, Qe);
            };
            V(ct, (nt) => {
              $() ? nt(He) : nt(Ue, -1);
            });
          }
          x(be, st);
        },
        $$slots: { default: !0 }
      });
    };
    V(dt, (Q) => {
      e(J) === "sort" ? Q(je) : e(J) === "mix" && S() ? Q(Y, 1) : e(J) === "filters" ? Q(pe, 2) : e(J) === "stacks" ? Q(Ie, 3) : e(J) === "more" && Q(se, 4);
    });
  }
  mn(Ze, (Q) => y(K, Q), () => e(K));
  var ge = g(Ze, 2);
  {
    var ye = (Q) => {
      var be = hp(), tt = v(be);
      {
        var st = (He) => {
          var Ue = fp(), nt = Je(Ue), Qe = v(nt), vt = v(Qe), bt = g(Qe, 2), ht = v(bt), pt = g(bt, 2);
          {
            var It = (Ye) => {
              var rt = up(), xt = g(Je(rt), 2), Vt = v(xt), Wt = g(xt, 2), Ht = v(Wt);
              H(
                (qt) => {
                  B(Vt, qt), B(Ht, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(k().stacks)]
              ), x(Ye, rt);
            };
            V(pt, (Ye) => {
              k().stacks && Ye(It);
            });
          }
          var Dt = g(nt, 2);
          {
            var Nt = (Ye) => {
              var rt = dp();
              H(() => rt.disabled = Z()), X("click", rt, () => W()()), x(Ye, rt);
            };
            V(Dt, (Ye) => {
              W() && Ye(Nt);
            });
          }
          var jt = g(Dt, 2), he = g(jt, 2);
          H(
            (Ye) => {
              B(vt, Ye), B(ht, k().photos === 1 ? "photo" : "photos");
            },
            [() => gt(k().photos)]
          ), X("click", jt, () => I()()), X("click", he, () => F()()), x(He, Ue);
        }, ct = (He) => {
          var Ue = vp(), nt = g(Je(Ue), 2);
          X("click", nt, () => T()(!1)), x(He, Ue);
        };
        V(tt, (He) => {
          k().photos ? He(st) : He(ct, -1);
        });
      }
      nn(be, (He) => an?.(He)), ta(1, be, () => ho, () => ({ duration: 180 })), ta(2, be, () => ho, () => ({ duration: 120 })), x(Q, be);
    };
    V(ge, (Q) => {
      m() && !h() && Q(ye);
    });
  }
  H(
    (Q) => {
      De = Xe(ft, 1, "glass lifts tally svelte-zne36e", null, De, { paired: i().on, loading: p() }), de(ft, "aria-busy", p()), B(fe, Q), B(Se, e(ce) === 1 ? "photo" : "photos"), oe = Xe(G, 1, "glass lifts bar svelte-zne36e", null, oe, { chipped: e(ve) });
    },
    [() => e(ce) === null ? "…" : gt(e(ce))]
  ), Ya(_t, "clientWidth", (Q) => y(ke, Q)), x(n, qe), St();
}
Pt(["click"]);
function mp(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function _p(n, { delay: t = 0, duration: a = 400, easing: r = mp, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (S) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${S[0].toUpperCase()}${S.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), w = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (S) => `overflow: hidden;opacity: ${Math.min(S * 20, 1) * l};${i}: ${S * c}px;padding-${u[0]}: ${S * p}px;padding-${u[1]}: ${S * h}px;margin-${u[0]}: ${S * m}px;margin-${u[1]}: ${S * k}px;border-${u[0]}-width: ${S * _}px;border-${u[1]}-width: ${S * w}px;min-${i}: 0`
  };
}
var bp = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function xs(n, t) {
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
  var r = bp(), s = v(r);
  H(() => de(s, "d", a[t.name])), x(n, r);
}
var wp = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function ls(n, t) {
  kt(t, !0);
  let a = le(t, "slim", 3, !1), r = /* @__PURE__ */ te(null);
  cn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const h = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = wp();
  let l;
  var i = v(o);
  As(i, () => t.children), mn(o, (c) => y(r, c), () => e(r)), nn(o, (c) => an?.(c)), H(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), de(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    jl?.apply(this, c);
  }), ta(1, o, () => s, () => ({ duration: 240 })), ta(2, o, () => s, () => ({ duration: 120 })), x(n, o), St();
}
Pt(["keydown"]);
var yp = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function xp(n, t) {
  kt(t, !0);
  let a = /* @__PURE__ */ te(!1);
  const r = /* @__PURE__ */ U(() => zu(t.size) / 100);
  function s(_) {
    const w = ps(t.size, _);
    w !== null && t.onzoom(w);
  }
  function o(_) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    w && (_.preventDefault(), _.stopPropagation(), s(w));
  }
  var l = yp();
  let i, c;
  var u = v(l), d = v(u);
  xs(d, { name: "smaller" });
  var p = g(u, 2), h = g(v(p), 4), m = g(p, 2), k = v(m);
  xs(k, { name: "larger" }), H(
    (_, w) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Ot(l, "", c, { "--at": e(r) }), u.disabled = _, de(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), wa(h, e(r) * 100), m.disabled = w;
    },
    [
      () => ps(t.size, -1) === null,
      () => ps(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", h, (_) => t.onzoom(Cu(_.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => y(a, !0)), X("pointerup", h, () => y(a, !1)), yt("pointercancel", h, () => y(a, !1)), X("change", h, () => y(a, !1)), X("click", m, () => s(1)), x(n, l), St();
}
Pt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const br = (n, t = Ct, a = Ct, r = Ct, s) => {
  let o = /* @__PURE__ */ Ss(() => kl(s?.(), !1));
  var l = Mp(), i = v(l);
  xs(i, {
    get name() {
      return t();
    }
  }), H(() => {
    de(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), x(n, l);
}, Ri = (n, t = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = Ap();
  mt(o, 21, a, (l) => l.value, (l, i) => {
    var c = Tp();
    let u;
    var d = v(c);
    H(() => {
      u = Xe(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), de(c, "aria-checked", e(i).value === r()), B(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), x(l, c);
  }), H(() => de(o, "aria-label", t())), x(n, o);
};
var kp = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), Sp = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), Mp = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), Ep = /* @__PURE__ */ A("<!> <!> <!>", 1), Tp = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Ap = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), Rp = /* @__PURE__ */ A('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Pp = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), zp = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), Cp = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), Op = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Lp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), Np = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), Ip = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Dp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Fp = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), jp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), Bp = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Hp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), qp = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Yp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), Up = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Wp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Kp = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), Gp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), Vp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Xp(n, t) {
  kt(t, !0);
  const a = (se, ge = Ct, ye = Ct, Q = Ct, be) => {
    let tt = /* @__PURE__ */ Ss(() => kl(be?.(), 0));
    var st = Sp();
    let ct;
    var He = v(st);
    xs(He, {
      get name() {
        return ye();
      }
    });
    var Ue = g(He, 2);
    {
      var nt = (Qe) => {
        var vt = kp(), bt = v(vt);
        H(() => B(bt, e(tt))), x(Qe, vt);
      };
      V(Ue, (Qe) => {
        e(tt) && Qe(nt);
      });
    }
    H(() => {
      ct = Xe(st, 1, "tool svelte-cmxzsd", null, ct, { on: e($) === ge() }), de(st, "aria-label", Q()), de(st, "aria-expanded", e($) === ge());
    }), X("click", st, (Qe) => Ve(ge(), Qe)), x(se, st);
  }, r = (se) => {
    var ge = Ep(), ye = Je(ge);
    a(ye, () => "stacks", () => "stacks", () => "Stacks");
    var Q = g(ye, 2);
    a(Q, () => "zoom", () => "zoom", () => "Zoom");
    var be = g(Q, 2);
    br(be, () => e(ne) === "dark" ? "sun" : "moon", () => e(ne) === "dark" ? "White background" : "Black background", () => () => y(ne, Yl(e(ne) === "dark" ? "light" : "dark"), !0)), x(se, ge);
  };
  let s = le(t, "facets", 3, null), o = le(t, "filters", 19, () => ({})), l = le(t, "sort", 3, "newest"), i = le(t, "dates", 3, null), c = le(t, "stacking", 19, () => ({ on: !1, level: null })), u = le(t, "total", 3, null), d = le(t, "tiles", 3, null), p = le(t, "stacked", 3, null), h = le(t, "loading", 3, !1), m = le(t, "day", 3, null), k = le(t, "selecting", 3, !1), _ = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = le(t, "onfilter", 3, () => {
  }), S = le(t, "onsort", 3, () => {
  }), E = le(t, "mixes", 3, null), C = le(t, "mix", 19, () => ({})), L = le(t, "onmix", 3, () => {
  }), q = le(t, "ondates", 3, () => {
  }), P = le(t, "onstack", 3, () => {
  }), z = le(t, "onzoom", 3, () => {
  }), D = le(t, "onclear", 3, () => {
  }), N = le(t, "onday", 3, () => {
  }), T = le(t, "onleaveday", 3, () => {
  }), I = le(t, "onselecting", 3, () => {
  }), F = le(t, "oncopy", 3, () => {
  }), W = le(t, "onstackthese", 3, null), Z = le(t, "fixing", 3, !1), we = le(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), $ = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), J = /* @__PURE__ */ te(0), K = null, ke = /* @__PURE__ */ te(null), ne = /* @__PURE__ */ te(At(ql())), ce = /* @__PURE__ */ te(
    !1
    // the corner's icon has opened into its words
  );
  const re = /* @__PURE__ */ U(() => d() ?? u()), ae = /* @__PURE__ */ U(() => c().on ? p() ?? 0 : 0), Te = /* @__PURE__ */ U(() => wu(s(), o())), ze = /* @__PURE__ */ U(() => yu(e(Te), o())), xe = /* @__PURE__ */ U(() => k() && !m()), Me = (se, ge) => `${gt(se)} ${se === 1 ? ge : ge + "s"}`, Oe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ge = /* @__PURE__ */ U(() => s()?.sorts ?? []), ve = /* @__PURE__ */ U(() => e(Ge).flatMap((se, ge) => ge % 2 ? [] : [
    {
      name: Oe[se.value] ?? se.label,
      ways: e(Ge).slice(ge, ge + 2)
    }
  ])), Re = /* @__PURE__ */ U(() => e(ve).find(({ ways: se }) => se.some((ge) => ge.value === l()))), ie = /* @__PURE__ */ U(() => e(Ge).find((se) => se.value === l())?.label ?? "");
  function _e(se) {
    w()(se.dimension, o()[se.dimension].filter((ge) => ge !== se.value));
  }
  function Ve(se, ge) {
    K = ge.currentTarget;
    const { left: ye, width: Q } = K.getBoundingClientRect();
    y(J, ye + Q / 2), y($, e($) === se ? "" : se, !0);
  }
  function it(se) {
    se.key !== "Escape" || !e($) || (y($, ""), K?.focus({ preventScroll: !0 }));
  }
  function Pe() {
    e(ce) && we()(), y(ce, !e(ce));
  }
  Rt(() => {
    if (!e(ce)) return;
    const se = setTimeout(() => y(ce, !1), 5e3);
    return () => clearTimeout(se);
  });
  function Ee(se) {
    se.target.closest(".out") || y(ce, !1), !(!e($) || se.target.closest(".popover, .pill")) && (se.preventDefault(), se.stopPropagation(), y($, ""));
  }
  Rt(() => {
    m()?.day, e(xe), y($, "");
  }), Rt(() => document.documentElement.style.setProperty("--rail", e($) ? "hidden" : "visible"));
  const We = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const se = document.documentElement.style, ge = new ResizeObserver(() => se.setProperty("--header-h", `calc(${e(ke).offsetHeight}px - var(--header-top))`));
    ge.observe(e(ke));
    for (const [ye, Q] of Object.entries(We)) se.setProperty(ye, Q);
    return () => {
      ge.disconnect();
      for (const ye in We) se.removeProperty(ye);
    };
  });
  var qe = Vp();
  yt("keydown", Gt, it), yt("click", Gt, Ee, !0);
  var Ze = Je(qe), et = v(Ze);
  let ft;
  var De = v(et), Ke = g(et, 2), ue = v(Ke), fe = g(Ke, 2);
  {
    var Ae = (se) => {
      var ge = Rp();
      let ye;
      var Q = v(ge);
      xs(Q, { name: "out" }), H(() => {
        ye = Xe(ge, 1, "out svelte-cmxzsd", null, ye, { open: e(ce) }), de(ge, "aria-expanded", e(ce));
      }), X("click", ge, Pe), x(se, ge);
    };
    V(fe, (se) => {
      we() && !m() && se(Ae);
    });
  }
  var Se = g(fe, 2);
  {
    var ut = (se) => {
      var ge = zp();
      mt(ge, 21, () => e(ze), (ye) => ye.dimension + " " + ye.value, (ye, Q) => {
        var be = Pp(), tt = v(be), st = v(tt);
        H(() => {
          de(be, "aria-label", `Remove ${e(Q).title ?? ""}: ${e(Q).label ?? ""}`), B(st, e(Q).label);
        }), X("click", be, () => _e(e(Q))), x(ye, be);
      }), x(se, ge);
    };
    V(Se, (se) => {
      e(ze).length && !m() && se(ut);
    });
  }
  mn(Ze, (se) => y(ke, se), () => e(ke));
  var lt = g(Ze, 2);
  let _t;
  var G = v(lt);
  {
    var oe = (se) => {
      var ge = Dp(), ye = Je(ge);
      br(ye, () => "close", () => "Stop selecting", () => () => I()(!1));
      var Q = g(ye, 2), be = v(Q);
      {
        var tt = (Ue) => {
          var nt = Op(), Qe = Je(nt), vt = v(Qe), bt = g(Qe, 2);
          {
            var ht = (pt) => {
              var It = Cp(), Dt = v(It);
              H((Nt) => B(Dt, Nt), [() => Me(_().stacks, "stack")]), x(pt, It);
            };
            V(bt, (pt) => {
              _().stacks && pt(ht);
            });
          }
          H((pt) => B(vt, pt), [() => Me(_().photos, "photo")]), x(Ue, nt);
        }, st = (Ue) => {
          var nt = Lp();
          x(Ue, nt);
        };
        V(be, (Ue) => {
          _().photos ? Ue(tt) : Ue(st, -1);
        });
      }
      var ct = g(Q, 2);
      {
        var He = (Ue) => {
          var nt = Ip(), Qe = Je(nt), vt = g(Qe, 2);
          {
            var bt = (ht) => {
              var pt = Np();
              H(() => pt.disabled = Z()), X("click", pt, () => W()()), x(ht, pt);
            };
            V(vt, (ht) => {
              W() && ht(bt);
            });
          }
          X("click", Qe, () => F()()), x(Ue, nt);
        };
        V(ct, (Ue) => {
          _().photos && Ue(He);
        });
      }
      x(se, ge);
    }, Ce = (se) => {
      var ge = Fp(), ye = Je(ge);
      br(ye, () => "close", () => "Back to all photos", () => () => T()());
      var Q = g(ye, 2);
      br(Q, () => "back", () => "Previous day", () => () => N()(m().previous), () => !m().previous);
      var be = g(Q, 2);
      br(be, () => "next", () => "Next day", () => () => N()(m().next), () => !m().next);
      var tt = g(be, 2);
      r(tt), x(se, ge);
    }, Le = (se) => {
      var ge = jp(), ye = Je(ge);
      a(ye, () => "filters", () => "filter", () => "Filters", () => e(ze).length);
      var Q = g(ye, 2);
      a(Q, () => "sort", () => "sort", () => "Sort");
      var be = g(Q, 2);
      {
        var tt = (He) => {
          a(He, () => "mix", () => "mix", () => "Style");
        };
        V(be, (He) => {
          E() && He(tt);
        });
      }
      var st = g(be, 2);
      r(st);
      var ct = g(st, 2);
      br(ct, () => "select", () => "Select", () => () => I()(!0)), x(se, ge);
    };
    V(G, (se) => {
      e(xe) ? se(oe) : m() ? se(Ce, 1) : se(Le, -1);
    });
  }
  nn(lt, (se) => an?.(se));
  var ot = g(lt, 2);
  {
    var dt = (se) => {
      ls(se, {
        label: "Filters",
        get from() {
          return e(J);
        },
        children: (ge, ye) => {
          var Q = Hp(), be = Je(Q), tt = g(v(be), 2);
          {
            var st = (Ue) => {
              var nt = Bp(), Qe = Je(nt), vt = v(Qe), bt = g(Qe, 2);
              H((ht) => B(vt, ht), [
                () => e(re) === null ? "" : Me(e(re), "photo")
              ]), X("click", bt, () => D()()), x(Ue, nt);
            };
            V(tt, (Ue) => {
              e(ze).length && Ue(st);
            });
          }
          var ct = g(be, 2), He = v(ct);
          xu(He, {
            get dimensions() {
              return e(Te);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), x(ge, Q);
        },
        $$slots: { default: !0 }
      });
    }, je = (se) => {
      ls(se, {
        label: "Sort",
        get from() {
          return e(J);
        },
        children: (ge, ye) => {
          var Q = Wp(), be = g(Je(Q), 2), tt = v(be);
          mt(tt, 21, () => e(ve), (nt) => nt.name, (nt, Qe) => {
            var vt = qp();
            let bt;
            var ht = v(vt), pt = v(ht);
            H(() => {
              bt = Xe(vt, 1, "item svelte-cmxzsd", null, bt, { on: e(Qe) === e(Re) }), de(vt, "aria-checked", e(Qe) === e(Re)), B(pt, e(Qe).name);
            }), X("click", vt, () => e(Qe) !== e(Re) && S()(e(Qe).ways[0].value)), x(nt, vt);
          });
          var st = g(tt, 2);
          {
            var ct = (nt) => {
              var Qe = Yp(), vt = v(Qe);
              Ri(vt, () => "Order", () => e(Re).ways, l, S), x(nt, Qe);
            };
            V(st, (nt) => {
              e(Re) && nt(ct);
            });
          }
          var He = g(st, 2);
          {
            var Ue = (nt) => {
              var Qe = Up(), vt = g(v(Qe), 2);
              Ri(vt, () => "Dates", () => Il, i, q), ta(3, Qe, () => _p, () => ({ duration: 200 })), x(nt, Qe);
            };
            V(He, (nt) => {
              i() !== null && nt(Ue);
            });
          }
          x(ge, Q);
        },
        $$slots: { default: !0 }
      });
    }, Y = (se) => {
      ls(se, {
        label: "Style",
        get from() {
          return e(J);
        },
        children: (ge, ye) => {
          var Q = Kp(), be = v(Q);
          Mu(be, {
            get groups() {
              return E();
            },
            get mix() {
              return C();
            },
            get onmix() {
              return L();
            }
          }), x(ge, Q);
        },
        $$slots: { default: !0 }
      });
    }, pe = (se) => {
      ls(se, {
        label: "Stacks",
        get from() {
          return e(J);
        },
        children: (ge, ye) => {
          var Q = Gp(), be = v(Q);
          {
            let tt = /* @__PURE__ */ U(() => s()?.stacking), st = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            Eu(be, {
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
                return P();
              }
            });
          }
          x(ge, Q);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (se) => {
      ls(se, {
        label: "Zoom",
        get from() {
          return e(J);
        },
        slim: !0,
        children: (ge, ye) => {
          xp(ge, {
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
    V(ot, (se) => {
      e($) === "filters" ? se(dt) : e($) === "sort" ? se(je, 1) : e($) === "mix" && E() ? se(Y, 2) : e($) === "stacks" ? se(pe, 3) : e($) === "zoom" && se(Ie, 4);
    });
  }
  H(
    (se, ge) => {
      de(et, "aria-busy", h()), ft = Xe(et, 1, "svelte-cmxzsd", null, ft, { loading: h() }), B(De, se), B(ue, ge), _t = Xe(lt, 1, "glass pill svelte-cmxzsd", null, _t, { picking: e(xe) });
    },
    [
      () => m() ? Sa(m().day, "short") : e(re) === null ? "Photos" : Me(e(re), "photo"),
      () => [
        m() ? e(re) !== null && Me(e(re), "photo") : e(ie),
        e(ae) > 0 && Me(e(ae), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(n, qe), St();
}
Pt(["click"]);
const Zp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Pi = "That photo is no longer in the library.", zi = "The file for that photo is not where it should be.", Jp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Pi,
  "/api/reveal 404": Pi,
  "/api/reveal 403": zi,
  "/api/reveal 409": zi
};
function Qp(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Zp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Jp[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function $p(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function e1(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: l = $p } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var p = t1(n), h = n.clientWidth / a.width / p, m = n.clientHeight / a.height / p, k = t.left + t.width * u, _ = t.top + t.height * d, w = a.left + a.width * u, S = a.top + a.height * d, E = (k - w) * h, C = (_ - S) * m, L = t.width / a.width, q = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + C * C)) : o,
    easing: l,
    css: (P, z) => {
      var D = z * E, N = z * C, T = P + z * L, I = P + z * q;
      return `transform: ${c} translate(${D}px, ${N}px) scale(${T}, ${I});`;
    }
  };
}
function t1(n) {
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
function n1(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function a1(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function r1(n) {
  return { action: "remove", photos: [n.s] };
}
function s1(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function o1(n) {
  return n?.endsWith("-alone") ?? !1;
}
const l1 = 25;
function Ci(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = Po(o) * a;
    s + tn + l > t && (r.push([]), s = -tn), r.at(-1).push(l), s += tn + l;
  }
  return r;
}
function Oi(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(Po)));
  const o = (d) => {
    const p = Ci(n, t, d).length;
    return p * d + tn * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < l1 && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = Ci(n, t, r), i = (d) => d.reduce((p, h) => p + h, 0) + tn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - tn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let h = c;
    return d.map((m) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + p * (r + tn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + tn, k;
    });
  });
}
function Li(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function i1(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Go = (n) => {
  var t = c1();
  x(n, t);
};
var c1 = /* @__PURE__ */ Rn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), u1 = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), d1 = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), f1 = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), v1 = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), h1 = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), g1 = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), p1 = /* @__PURE__ */ A("<div><!> <!></div>"), m1 = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), _1 = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), b1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), w1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), y1 = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), x1 = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function k1(n, t) {
  kt(t, !0);
  const a = (he, Ye = Ct, rt = Ct, xt = Ct) => {
    var Vt = u1(), Wt = Je(Vt), Ht = g(Wt, 2);
    let qt;
    H(
      (vn, Pn, Kn) => {
        de(Wt, "src", vn), de(Wt, "decoding", sn && !xt() ? "async" : "sync"), de(Ht, "src", Pn), de(Ht, "decoding", e(K) >= 0 ? "sync" : "async"), qt = Xe(Ht, 1, "svelte-5g1i2z", null, qt, Kn);
      },
      [
        () => Sr(Ye().s),
        () => uo(Ye().s, Math.max(rt().w, rt().h) * devicePixelRatio),
        () => ({ loaded: e(W).has(Ye().id) })
      ]
    ), yt("load", Ht, () => y(W, new Set(e(W)).add(Ye().id), !0)), x(he, Vt);
  };
  let r = le(t, "frames", 19, () => []), s = le(t, "cover", 3, null), o = le(t, "origin", 3, null), l = le(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = le(t, "caption", 3, async () => null), c = le(t, "onsameday", 3, null), u = le(t, "name", 3, null), d = le(t, "onfix", 3, () => {
  }), p = le(t, "fixing", 3, !1), h = le(t, "still", 3, !1), m = le(t, "back", 3, !1), k = le(t, "forward", 3, !1), _ = le(t, "onstep", 3, () => {
  }), w = le(t, "onreveal", 3, null), S = le(t, "onclose", 3, () => {
  }), E = /* @__PURE__ */ te(At(document.documentElement.clientWidth)), C = /* @__PURE__ */ te(At(document.documentElement.clientHeight));
  const L = 84, q = 44, P = /* @__PURE__ */ U(() => e(E) < 640), z = /* @__PURE__ */ U(() => e(P) ? 64 : 28), D = /* @__PURE__ */ U(() => e(P) ? 12 : 72), N = /* @__PURE__ */ U(() => r().length > 1), T = /* @__PURE__ */ U(() => e(N) ? `${r().length} photos in this stack` : "One photo"), I = /* @__PURE__ */ U(() => r().findIndex((he) => he.id === s()));
  let F = /* @__PURE__ */ te(null), W = /* @__PURE__ */ te(At(/* @__PURE__ */ new Set()));
  const Z = /* @__PURE__ */ U(() => Math.max(0, e(E) - e(D) * 2)), we = /* @__PURE__ */ U(() => Math.max(0, e(C) - e(z) - L)), $ = /* @__PURE__ */ U(() => Oi(r(), e(Z), e(we)));
  let J = /* @__PURE__ */ te(null);
  const K = /* @__PURE__ */ U(() => i1(r(), e(J))), ke = /* @__PURE__ */ U(() => e($).map((he, Ye) => Ye === e(K) ? Oi([r()[Ye]], e(Z), e(we))[0] : he)), ne = /* @__PURE__ */ U(() => e(K) >= 0 ? `${e(K) + 1} of ${r().length}` : `${r().length} photos`), ce = /* @__PURE__ */ U(() => r()[e(K) >= 0 ? e(K) : Math.max(0, e(I))]);
  function re(he, Ye, rt) {
    const xt = he.id === s() || rt === e(K) ? o() : l().get(he.id);
    return xt ? Li(
      {
        x: xt.left - e(D),
        y: xt.top - e(Te) - e(z),
        w: xt.width,
        h: xt.height
      },
      Ye
    ) : null;
  }
  let ae = window.scrollY, Te = /* @__PURE__ */ te(0);
  Rt(() => {
    o(), ae = window.scrollY;
  });
  let ze = /* @__PURE__ */ te(null);
  const xe = /* @__PURE__ */ U(() => e(ce)?.id);
  Rt(() => {
    const he = e(xe);
    let Ye = !0;
    const rt = setTimeout(
      async () => {
        const xt = await i()(he);
        Ye && y(ze, xt, !0);
      },
      90
    );
    return () => {
      Ye = !1, clearTimeout(rt);
    };
  });
  const Me = 220, Oe = 110, Ge = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ve = /* @__PURE__ */ te(null), Re = null, ie = 0;
  const _e = (he) => e(F)?.querySelectorAll(".frame")[he];
  function Ve() {
    Re?.cancel(), Re = null, y(ve, null);
  }
  async function it(he, Ye) {
    const rt = e(F).querySelector(".frames").getBoundingClientRect(), xt = _e(he).getBoundingClientRect();
    if (Ve(), y(J, Ye, !0), Ge() || (y(ve, r()[he].id, !0), await qa(), !e(
      F
      // closed meanwhile
    ))) return;
    const Vt = {
      x: xt.left - rt.left,
      y: xt.top - rt.top,
      w: xt.width,
      h: xt.height
    }, Wt = _e(he)?.animate({ transform: [Li(Vt, e(ke)[he]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Wt) return Ve();
    Re = Wt, Wt.onfinish = () => Re === Wt && Ve();
  }
  let Pe = !1;
  function Ee(he, Ye) {
    e(ue) || (Pe = Ye, it(he, { id: r()[he].id, at: he }), e(F).focus({ preventScroll: !0 }));
  }
  async function We() {
    const he = e(K);
    await it(he, null), Pe && e(F) && _e(he)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function qe(he) {
    const Ye = e(K) + he;
    Ye < 0 || Ye >= r().length || (Ve(), y(J, { id: r()[Ye].id, at: Ye }, !0));
  }
  Rt(() => {
    e(K), r().length < 2 && y(J, null), qa().then(() => {
      document.activeElement === document.body && e(F)?.focus({ preventScroll: !0 });
    });
  });
  const Ze = 1600;
  let et = /* @__PURE__ */ te(!1), ft = 0;
  function De() {
    y(et, !1), clearTimeout(ft), ft = setTimeout(() => y(et, !0), Ze);
  }
  const Ke = 220;
  let ue = /* @__PURE__ */ te(!1), fe = 0;
  function Ae() {
    e(ue) || (Ve(), y(Te, window.scrollY - ae), y(ue, !0), fe = setTimeout(S(), Ke));
  }
  function Se(he, Ye = !1) {
    if (e(ue)) return;
    if (e(K) < 0) {
      _()(he, Ye);
      return;
    }
    const rt = performance.now();
    Ye && rt - ie < Oe || (ie = rt, qe(he));
  }
  function ut(he) {
    const Ye = [...e(F).querySelectorAll("button:not(:disabled)")].filter((Vt) => Vt.checkVisibility({ visibilityProperty: !0 })), rt = Ye.indexOf(document.activeElement), xt = rt >= 0 || document.activeElement === e(F);
    (he.shiftKey ? rt > 0 : xt && rt < Ye.length - 1) || (he.preventDefault(), Ye.at(he.shiftKey ? -1 : 0)?.focus());
  }
  function lt(he) {
    if (!(he.altKey || he.ctrlKey || he.metaKey)) {
      if (he.key === "Tab") {
        ut(he);
        return;
      }
      if (he.key === "Escape") {
        e(K) >= 0 && !e(ue) ? We() : Ae();
        return;
      }
      if ((he.key === "Enter" || he.key === " ") && he.target === e(F)) {
        if (he.preventDefault(), he.repeat || !e(N)) return;
        e(K) >= 0 ? We() : Ee(Math.max(0, e(I)), !1);
        return;
      }
      he.key !== "ArrowLeft" && he.key !== "ArrowRight" || (he.preventDefault(), Se(he.key === "ArrowLeft" ? -1 : 1, he.repeat));
    }
  }
  function _t(he) {
    he.button !== 0 || !e(F).contains(he.target) || he.target.closest(".frame, .lane, .actions") || Ae();
  }
  cn(() => (e(F)?.focus(), De(), () => {
    Re?.cancel(), clearTimeout(ft), clearTimeout(fe);
  }));
  var G = x1();
  yt("keydown", Gt, lt), yt("pointerdown", Gt, _t), yt("pointermove", Gt, De);
  let oe;
  Ot(G, "", {}, { "--leave": "220ms" });
  var Ce = v(G);
  let Le, ot;
  mt(Ce, 31, r, (he) => he.id, (he, Ye, rt) => {
    var xt = p1();
    let Vt, Wt;
    var Ht = v(xt);
    {
      var qt = (_n) => {
        var hn = d1(), na = v(hn);
        a(na, () => e(Ye), () => e(ke)[e(rt)], () => e(rt) === e(I)), H(() => de(hn, "aria-label", e(rt) === e(K) ? "Back to the whole stack" : `Enlarge photo ${e(rt) + 1} of ${r().length}${e(rt) === e(I) ? ", the cover" : ""}`)), X("click", hn, (aa) => e(rt) === e(K) ? We() : Ee(e(rt), aa.detail === 0)), x(_n, hn);
      }, vn = (_n) => {
        var hn = f1(), na = v(hn);
        a(na, () => e(Ye), () => e(ke)[e(rt)], () => !0), x(_n, hn);
      };
      V(Ht, (_n) => {
        e(N) ? _n(qt) : _n(vn, -1);
      });
    }
    var Pn = g(Ht, 2);
    {
      var Kn = (_n) => {
        var hn = g1();
        let na;
        var aa = v(hn);
        {
          var Pa = (Gn) => {
            var Sn = v1(), Fe = v(Sn);
            Go(Fe), x(Gn, Sn);
          }, kn = (Gn) => {
            var Sn = h1(), Fe = v(Sn);
            Go(Fe), X("click", Sn, () => d()("cover", e(Ye))), x(Gn, Sn);
          };
          V(aa, (Gn) => {
            e(rt) === e(I) ? Gn(Pa) : Gn(kn, -1);
          });
        }
        var Ua = g(aa, 2);
        H(() => na = Xe(hn, 1, "tools svelte-5g1i2z", null, na, {
          small: e(ke)[e(rt)].w < 264,
          tiny: e(ke)[e(rt)].w < 130
        })), X("click", Ua, () => d()("remove", e(Ye))), x(_n, hn);
      };
      V(Pn, (_n) => {
        e(N) && u() && _n(Kn);
      });
    }
    H(
      (_n, hn) => {
        Vt = Xe(xt, 1, "frame svelte-5g1i2z", null, Vt, _n), Wt = Ot(xt, "", Wt, hn);
      },
      [
        () => ({
          cover: e(rt) === e(I),
          large: e(rt) === e(K),
          top: e(Ye).id === e(ve),
          flies: e(rt) === e(I) || l().has(e(Ye).id) || e(ue) && e(rt) === e(K)
        }),
        () => ({
          left: `${e(ke)[e(rt)].x ?? ""}px`,
          top: `${e(ke)[e(rt)].y ?? ""}px`,
          width: `${e(ke)[e(rt)].w ?? ""}px`,
          height: `${e(ke)[e(rt)].h ?? ""}px`,
          "--flight": re(e(Ye), e(ke)[e(rt)], e(rt))
        })
      ]
    ), xf(xt, () => e1, () => ({ duration: e(K) >= 0 || Ge() ? 0 : 220 })), x(he, xt);
  });
  var dt = g(Ce, 2);
  let je;
  var Y = v(dt);
  {
    var pe = (he) => {
      var Ye = m1(), rt = v(Ye);
      H(() => B(rt, e(ne))), x(he, Ye);
    };
    V(Y, (he) => {
      e(N) && he(pe);
    });
  }
  var Ie = g(Y, 2), se = v(Ie), ge = g(Ie, 2);
  {
    var ye = (he) => {
      var Ye = _1(), rt = Je(Ye);
      let xt;
      var Vt = v(rt);
      Go(Vt);
      var Wt = g(Vt, 1, !0), Ht = g(rt, 2), qt = v(Ht);
      H(() => {
        xt = Xe(rt, 1, "crown svelte-5g1i2z", null, xt, { on: e(K) === e(I) }), de(rt, "aria-disabled", e(K) === e(I)), B(Wt, e(K) === e(I) ? "Cover" : "Make cover"), B(qt, e(P) ? "Take out" : "Take out of stack");
      }), X("click", rt, () => e(K) !== e(I) && d()("cover", e(ce))), X("click", Ht, () => d()("remove", e(ce))), x(he, Ye);
    }, Q = (he) => {
      var Ye = b1(), rt = g(v(Ye)), xt = v(rt);
      H(
        (Vt) => {
          Ye.disabled = !e(ze)?.day, B(xt, Vt);
        },
        [() => e(ze)?.day ? gt(e(ze).count) : ""]
      ), X("click", Ye, () => c()(s())), x(he, Ye);
    };
    V(ge, (he) => {
      e(K) >= 0 && u() ? he(ye) : c() && he(Q, 1);
    });
  }
  var be = g(ge, 2);
  {
    var tt = (he) => {
      var Ye = w1();
      H(() => de(Ye, "title", e(N) && e(K) < 0 ? "Show the cover in its folder" : null)), X("click", Ye, () => w()(e(ce))), x(he, Ye);
    };
    V(be, (he) => {
      w() && !(e(P) && e(K) >= 0) && he(tt);
    });
  }
  var st = g(be, 2);
  {
    var ct = (he) => {
      var Ye = y1(), rt = v(Ye);
      H(() => B(rt, e(N) ? "Reset stack" : "Put back in stack")), X("click", Ye, () => d()("reset")), x(he, Ye);
    }, He = /* @__PURE__ */ U(() => e(K) < 0 && u() && (e(N) || o1(u())));
    V(st, (he) => {
      e(He) && he(ct);
    });
  }
  nn(dt, (he) => an?.(he));
  var Ue = g(dt, 2);
  let nt, Qe;
  var vt = v(Ue);
  nn(vt, (he) => an?.(he));
  var bt = g(Ue, 2);
  let ht, pt;
  var It = v(bt);
  nn(It, (he) => an?.(he));
  var Dt = g(bt, 2);
  let Nt;
  var jt = v(Dt);
  nn(jt, (he) => an?.(he)), mn(G, (he) => y(F, he), () => e(F)), H(
    (he) => {
      oe = Xe(G, 1, "glass pane svelte-5g1i2z", null, oe, {
        resting: e(et),
        leaving: e(ue),
        still: h(),
        fixing: p()
      }), de(G, "aria-label", e(T)), Le = Xe(Ce, 1, "frames svelte-5g1i2z", null, Le, { one: e(K) >= 0, moving: e(ve) !== null }), ot = Ot(Ce, "", ot, { inset: `${e(z) ?? ""}px ${e(D) ?? ""}px 84px` }), je = Xe(dt, 1, "glass actions svelte-5g1i2z", null, je, { narrow: e(P) }), B(se, he), nt = Xe(Ue, 1, "lane svelte-5g1i2z", null, nt, { narrow: e(P) }), Qe = Ot(Ue, "", Qe, {
        width: "44px",
        left: `${(e(P) ? e(D) : (e(D) - q) / 2) ?? ""}px`
      }), de(vt, "title", `${e(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(vt, "aria-label", e(K) >= 0 ? "Previous in this stack" : "Previous"), vt.disabled = e(K) >= 0 ? e(K) === 0 : !m(), ht = Xe(bt, 1, "lane svelte-5g1i2z", null, ht, { narrow: e(P) }), pt = Ot(bt, "", pt, {
        width: "44px",
        right: `${(e(P) ? e(D) : (e(D) - q) / 2) ?? ""}px`
      }), de(It, "title", `${e(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(It, "aria-label", e(K) >= 0 ? "Next in this stack" : "Next"), It.disabled = e(K) >= 0 ? e(K) === r().length - 1 : !k(), Nt = Ot(Dt, "", Nt, {
        width: "44px",
        right: `${(e(P) ? e(D) : (e(D) - q) / 2) ?? ""}px`
      }), de(jt, "title", e(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ze)?.day ? Sa(e(ze).day, e(P) ? "short" : "long") : ""
    ]
  ), X("click", vt, () => Se(-1)), X("click", It, () => Se(1)), X("click", jt, Ae), Ya(G, "clientWidth", (he) => y(E, he)), Ya(G, "clientHeight", (he) => y(C, he)), x(n, G), St();
}
Pt(["click"]);
var S1 = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), M1 = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), E1 = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), T1 = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function A1(n, t) {
  kt(t, !0);
  let a = /* @__PURE__ */ te(null), r = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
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
  var l = T1(), i = v(l), c = v(i), u = g(i, 2);
  {
    var d = (h) => {
      var m = S1(), k = v(m);
      H(() => B(k, e(s))), x(h, m);
    }, p = (h) => {
      var m = Tn(), k = Je(m);
      {
        var _ = (S) => {
          var E = M1(), C = v(E);
          H(
            (L) => B(C, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${L ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), x(S, E);
        }, w = (S) => {
          var E = E1(), C = v(E), L = v(C), q = g(C, 2), P = v(q);
          H(
            (z) => {
              B(L, z), B(P, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), x(S, E);
        };
        V(k, (S) => {
          e(a).worklist === 0 ? S(_) : S(w, -1);
        });
      }
      x(h, m);
    };
    V(u, (h) => {
      e(s) ? h(d) : e(a) && h(p, 1);
    });
  }
  H(() => {
    i.disabled = e(r), B(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), x(n, l), St();
}
Pt(["click"]);
var R1 = /* @__PURE__ */ A("<button> </button>"), P1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), z1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), C1 = /* @__PURE__ */ Rn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), O1 = /* @__PURE__ */ Rn('<path d="m4 4 8 8M12 4l-8 8"></path>'), L1 = /* @__PURE__ */ Rn('<circle cx="8" cy="8"></circle>'), N1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), I1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), D1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), F1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function j1(n, t) {
  kt(t, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ U(() => e(r)?.state === "running"), u = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((ae) => ae.state === "failed"));
  Rt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const ae = await Lt.rebuildStatus();
      y(r, ae, !0), y(o, null), ae.state === "done" && ae.started_at !== e(i) && (y(i, ae.started_at, !0), t.oncomplete?.());
    } catch (ae) {
      y(o, String(ae), !0);
    }
  }
  cn(() => {
    p();
  }), Rt(() => {
    if (!e(c)) return;
    const ae = setInterval(p, 700);
    return () => clearInterval(ae);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(r, await Lt.rebuild(), !0);
    } catch (ae) {
      y(o, String(ae), !0);
    }
  }
  var m = F1(), k = Je(m), _ = v(k), w = v(_), S = g(_, 2);
  {
    var E = (ae) => {
      var Te = R1();
      let ze;
      var xe = v(Te);
      H(() => {
        ze = Xe(Te, 1, "link svelte-1xjbga", null, ze, { bad: e(r).state === "failed" }), B(xe, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", Te, () => y(s, !0)), x(ae, Te);
    };
    V(S, (ae) => {
      e(r) && e(r).state !== "idle" && ae(E);
    });
  }
  var C = g(k, 2), L = v(C), q = v(L), P = v(q), z = g(q, 2);
  {
    var D = (ae) => {
      var Te = P1(), ze = v(Te);
      H(() => B(ze, e(o))), x(ae, Te);
    };
    V(z, (ae) => {
      e(o) && ae(D);
    });
  }
  var N = g(z, 2), T = v(N);
  {
    var I = (ae) => {
      var Te = Ut();
      H(() => B(Te, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(ae, Te);
    }, F = (ae) => {
      var Te = Ut("The grid now matches your rules.");
      x(ae, Te);
    }, W = (ae) => {
      var Te = Ut("This can take a few minutes. You can close this and it carries on.");
      x(ae, Te);
    };
    V(T, (ae) => {
      e(r)?.state === "failed" ? ae(I) : e(r)?.state === "done" ? ae(F, 1) : e(c) && ae(W, 2);
    });
  }
  var Z = g(N, 2);
  {
    var we = (ae) => {
      var Te = z1(), ze = v(Te);
      H(() => B(ze, e(r).error)), x(ae, Te);
    };
    V(Z, (ae) => {
      e(r)?.state === "failed" && ae(we);
    });
  }
  var $ = g(Z, 2);
  mt($, 21, () => e(r)?.steps ?? [], Zn, (ae, Te) => {
    var ze = I1(), xe = v(ze), Me = v(xe), Oe = v(Me);
    {
      var Ge = (Ze) => {
        var et = C1();
        x(Ze, et);
      }, ve = (Ze) => {
        var et = O1();
        x(Ze, et);
      }, Re = (Ze) => {
        var et = L1();
        H(() => de(et, "r", e(Te).state === "running" ? 4 : 2)), x(Ze, et);
      };
      V(Oe, (Ze) => {
        e(Te).state === "done" ? Ze(Ge) : e(Te).state === "failed" ? Ze(ve, 1) : Ze(Re, -1);
      });
    }
    var ie = g(xe, 2), _e = v(ie), Ve = g(_e), it = v(Ve), Pe = g(ie, 2), Ee = v(Pe), We = g(Pe, 2);
    {
      var qe = (Ze) => {
        var et = N1(), ft = g(v(et), 2), De = v(ft);
        H(
          (Ke) => {
            et.open = e(Te).state === "failed", B(De, Ke);
          },
          [() => e(Te).log.join(`
`)]
        ), x(Ze, et);
      };
      V(We, (Ze) => {
        e(Te).log.length && Ze(qe);
      });
    }
    H(() => {
      Xe(ze, 1, Eo(e(Te).state), "svelte-1xjbga"), B(_e, a[e(Te).name] ?? e(Te).name), B(it, `, ${e(Te).state ?? ""}`), B(Ee, e(Te).seconds === null ? "" : e(Te).seconds + " s");
    }), x(ae, ze);
  });
  var J = g($, 2);
  {
    var K = (ae) => {
      var Te = D1(), ze = g(v(Te), 6), xe = v(ze);
      H(() => B(xe, `python -m photolib.restore_state ${e(u) ?? ""}`)), x(ae, Te);
    };
    V(J, (ae) => {
      e(u) && ae(K);
    });
  }
  var ke = g(J, 2), ne = v(ke), ce = v(ne), re = g(ne, 2);
  Ml(re), mn(C, (ae) => y(l, ae), () => e(l)), H(() => {
    _.disabled = e(c), B(w, e(c) ? "Applying…" : "Apply to grid"), B(P, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(ce, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", _, h), yt("close", C, () => y(s, !1)), X("click", C, (ae) => ae.target === e(l) && y(s, !1)), X("click", re, () => y(s, !1)), x(n, m), St();
}
Pt(["click"]);
var B1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Ni = /* @__PURE__ */ A("<option> </option>"), H1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), q1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Y1(n, t) {
  kt(t, !0);
  let a = le(t, "candidate", 3, null), r = le(t, "saving", 3, !1), s = le(t, "counts", 3, null), o = le(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const L = s().candidate_excluded_paths - s().excluded_paths, q = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!L) return "Changes nothing with your current rules.";
    const P = `${gt(Math.abs(L))} ${Math.abs(L) === 1 ? "file" : "files"} (${q})`;
    return L > 0 ? `Excludes ${P} more.` : `Brings back ${P}.`;
  });
  function _(L, q) {
    const P = { ...a(), [L]: q };
    if (L === "column") {
      const z = i[q] ?? ["="];
      z.includes(P.op) || (P.op = z[0]), P.value = d.has(q) ? 0 : "";
    }
    L === "op" && q === "is null" && (P.value = null), L === "value" && d.has(P.column) && (P.value = Number(q) || 0), t.onedit(P);
  }
  var w = Tn(), S = Je(w);
  {
    var E = (L) => {
      var q = B1(), P = v(q), z = v(P), D = g(P, 2);
      H((N) => B(z, `Showing ${N ?? ""}.`), [() => go(a()).toLowerCase()]), X("click", D, function(...N) {
        t.onclear?.apply(this, N);
      }), x(L, q);
    }, C = (L) => {
      var q = q1(), P = v(q), z = v(P), D = v(z);
      D.value = D.__value = "exclude";
      var N = g(D);
      N.value = N.__value = "include";
      var T;
      Us(z);
      var I = g(z, 2);
      mt(I, 21, () => l, Zn, (ve, Re) => {
        var ie = Ni(), _e = v(ie), Ve = {};
        H(() => {
          B(_e, c[e(Re)]), Ve !== (Ve = e(Re)) && (ie.value = (ie.__value = e(Re)) ?? "");
        }), x(ve, ie);
      });
      var F;
      Us(I);
      var W = g(I, 2);
      mt(W, 21, () => e(p), Zn, (ve, Re) => {
        var ie = Ni(), _e = v(ie), Ve = {};
        H(() => {
          B(_e, u[e(Re)]), Ve !== (Ve = e(Re)) && (ie.value = (ie.__value = e(Re)) ?? "");
        }), x(ve, ie);
      });
      var Z;
      Us(W);
      var we = g(W, 2);
      {
        var $ = (ve) => {
          var Re = H1();
          H(() => wa(Re, a().value ?? "")), X("input", Re, (ie) => _("value", ie.currentTarget.value)), x(ve, Re);
        };
        V(we, (ve) => {
          e(h) && ve($);
        });
      }
      var J = g(we, 2), K = v(J);
      K.value = K.__value = "end";
      var ke = g(K);
      ke.value = ke.__value = "0";
      var ne;
      Us(J);
      var ce = g(P, 2), re = v(ce), ae = v(re), Te = v(ae), ze = g(ae, 2), xe = v(ze), Me = g(re, 2), Oe = v(Me), Ge = g(Me, 2);
      H(
        (ve, Re, ie) => {
          T !== (T = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", ds(z, a().decision ?? "exclude")), F !== (F = a().column) && (I.value = (I.__value = a().column) ?? "", ds(I, a().column)), Z !== (Z = a().op) && (W.value = (W.__value = a().op) ?? "", ds(W, a().op)), ne !== (ne = ve) && (J.value = (J.__value = ve) ?? "", ds(J, ve)), B(Te, e(k)), de(ze, "title", Re), B(xe, ie), Me.disabled = r(), B(Oe, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Yh(a()),
          () => go(a())
        ]
      ), X("change", z, (ve) => _("decision", ve.currentTarget.value)), X("change", I, (ve) => _("column", ve.currentTarget.value)), X("change", W, (ve) => _("op", ve.currentTarget.value)), X("change", J, (ve) => _("at", ve.currentTarget.value)), X("click", Me, function(...ve) {
        t.onconfirm?.apply(this, ve);
      }), X("click", Ge, function(...ve) {
        t.onclear?.apply(this, ve);
      }), x(L, q);
    };
    V(S, (L) => {
      a() && t.screen.rule === !1 ? L(E) : a() && L(C, 1);
    });
  }
  x(n, w), St();
}
Pt(["click", "change", "input"]);
var U1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), W1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), K1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), G1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function V1(n, t) {
  kt(t, !0);
  let a = le(t, "rules", 19, () => []), r = le(t, "unmatched", 3, null), s = le(t, "busy", 3, !1);
  var o = G1(), l = v(o), i = g(v(l));
  {
    var c = (_) => {
      var w = U1(), S = v(w);
      H(() => B(S, a().length)), x(_, w);
    };
    V(i, (_) => {
      a().length && _(c);
    });
  }
  var u = g(l, 2), d = v(u), p = g(u, 2), h = v(p);
  mt(h, 19, a, (_) => _.id, (_, w, S) => {
    var E = W1(), C = v(E), L = v(C), q = g(C, 2), P = v(q), z = g(q, 2);
    let D;
    var N = v(z), T = g(z, 2), I = v(T), F = g(T, 2), W = v(F), Z = g(W, 2), we = g(Z, 2);
    H(
      ($, J, K) => {
        B(L, e(S) + 1), de(q, "title", e(w).predicate), B(P, $), D = Xe(z, 1, "dec svelte-aof9c2", null, D, { exclude: e(w).decision === "exclude" }), B(N, e(w).decision === "exclude" ? "Exclude" : "Keep"), B(I, `${J ?? ""} files · ${K ?? ""}`), W.disabled = s() || e(S) === 0, de(W, "aria-label", `Move rule ${e(S) + 1} up`), Z.disabled = s() || e(S) === a().length - 1, de(Z, "aria-label", `Move rule ${e(S) + 1} down`), we.disabled = s(), de(we, "aria-label", `Delete rule ${e(S) + 1}`);
      },
      [
        () => go(e(w).term),
        () => gt(e(w).paths),
        () => In(e(w).bytes)
      ]
    ), X("click", W, () => t.onmove(e(w), e(S) - 1)), X("click", Z, () => t.onmove(e(w), e(S) + 1)), X("click", we, () => t.ondelete(e(w))), x(_, E);
  });
  var m = g(h, 2);
  {
    var k = (_) => {
      var w = K1(), S = g(v(w), 6), E = v(S);
      H((C, L) => B(E, `${C ?? ""} files · ${L ?? ""}`), [
        () => gt(r().paths),
        () => In(r().bytes)
      ]), x(_, w);
    };
    V(m, (_) => {
      r() && _(k);
    });
  }
  H(() => B(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(n, o), St();
}
Pt(["click"]);
function _o(n) {
  return n.k ?? n.s;
}
function wr(n) {
  const t = n.m ?? [n];
  return {
    key: _o(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function X1(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || Z1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function Z1(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Ii(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Vo(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function J1(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function Q1(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ou(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ou(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function $1(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return Q1(n) + `
` + a;
}
function em() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, p, h = null, m = !1, k = Hr) {
      (!(u === r && d === s && h === o && m === l && k === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = u, s = d, o = h, l = m, i = k), n = c, !(r <= 0) && (a = no(t, n, a, r, p, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = gn(t, c, c);
      return u ? xa(n, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Lu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = gn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, p) => tm({ rows: t, items: n, width: r, look: s }, c, u, d, p)
  };
}
function Lu(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function tm({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Lu(n, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, w(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, w(n[d].top + l));
  else return null;
  const h = Ma(n[d], t, a, r)[s - n[d].from], m = i ?? h.x + h.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: m };
  const k = (S) => Math.max(S.x - m, m - S.x - S.w, 0);
  return { at: Ma(n[p], t, a, r).reduce(
    (S, E) => k(E) < k(S) ? E : S
  ).index, goal: m };
  function w(S) {
    return gn(n, S, S)[0];
  }
}
function nm(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: _, top: w }, S) => {
    if (!_) return;
    const E = _.slice(0, 4);
    s.at(-1)?.year !== E && s.push({ year: E, held: [] }), s.at(-1).held.push({ day: _, top: w, end: Math.max(w, Math.min(t, n[S + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const p = d ? s.find((_) => _.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((_) => {
    const w = { year: _.year, y: m, tall: u + (_ === p ? 12 * c : 0), slots: Array(12).fill(null) }, S = _ === p ? c : Math.max(0, u - c) / 12;
    for (const E of _.held) {
      const C = Number(E.day.slice(5, 7)) - 1, L = l ? 11 - C : C;
      w.slots[L] = { ...E, y: m + c + L * S, tall: S };
    }
    return m += w.tall, w;
  }), pitch: c, named: d, newest: l };
}
function Xo({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var am = /* @__PURE__ */ A("<b> </b>"), rm = /* @__PURE__ */ A("<div><span> </span> <!></div>"), sm = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function om(n, t) {
  kt(t, !0);
  let a = le(t, "months", 19, () => []), r = le(t, "hidden", 3, !1);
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
  const p = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => nm(a(), e(p), e(l), e(d))), m = /* @__PURE__ */ U(() => e(h).rungs), k = /* @__PURE__ */ U(() => e(i) === null || !e(m).length ? null : Xo(e(h), e(i))), _ = /* @__PURE__ */ U(() => {
    const I = Array.from({ length: 12 }, (F, W) => Yf(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? I.reverse() : I;
  });
  Rt(() => {
    const I = e(o)?.slice(0, 4);
    if (e(c) || !I) return;
    const F = setTimeout(() => y(d, I, !0), s);
    return () => clearTimeout(F);
  });
  let w = null;
  Rt(() => {
    r() || !a().length || (w = null, en(E));
  });
  function S({ day: I, top: F }) {
    window.scrollTo(0, F), w = { day: I, y: window.scrollY }, E();
  }
  function E() {
    w?.y !== window.scrollY && (w = null);
    const I = w ? w.day : t.dayAt(window.scrollY);
    I !== void 0 && I?.slice(0, 7) !== e(o)?.slice(0, 7) && y(o, I, !0), e(o) && y(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Rt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), cn(() => (window.addEventListener("scroll", E, { passive: !0 }), () => window.removeEventListener("scroll", E)));
  const C = (I) => Math.max(0, Math.min(e(l), I.clientY - I.currentTarget.getBoundingClientRect().top));
  function L(I) {
    I.button !== 0 || !e(m).length || (I.preventDefault(), I.currentTarget.setPointerCapture(I.pointerId), y(c, !0), y(i, C(I), !0), S(Xo(e(h), e(i))));
  }
  function q(I) {
    const F = e(i);
    y(i, C(I), !0), e(c) && e(i) !== F && S(Xo(e(h), e(i)));
  }
  function P(I) {
    y(c, !1), y(i, null), I.pointerType !== "mouse" && y(u, !1);
  }
  function z() {
    e(c) || (y(u, !1), y(i, null));
  }
  var D = sm();
  let N, T;
  mt(D, 21, () => a().length > 1 ? e(m) : [], (I) => I.year, (I, F) => {
    const W = /* @__PURE__ */ U(() => e(o)?.startsWith(e(F).year));
    var Z = rm();
    let we, $;
    var J = v(Z);
    let K;
    var ke = v(J), ne = g(J, 2);
    mt(ne, 17, () => e(F).slots, Zn, (ce, re, ae) => {
      var Te = am();
      let ze;
      Ot(Te, "", {}, { "--slot": ae + 1 });
      var xe = v(Te);
      H(
        (Me) => {
          ze = Xe(Te, 1, "svelte-13u5rpl", null, ze, Me), B(xe, e(re) ? e(_)[ae] : "");
        },
        [
          () => ({
            none: !e(re),
            here: e(W) && e(re)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(re) && e(re).day === e(k)?.day
          })
        ]
      ), x(ce, Te);
    }), H(
      (ce, re) => {
        we = Xe(Z, 1, "rung svelte-13u5rpl", null, we, { open: e(h).named && e(F).year === e(d) }), $ = Ot(Z, "", $, { "--y": `${e(F).y ?? ""}px` }), K = Xe(J, 1, "svelte-13u5rpl", null, K, ce), B(ke, re);
      },
      [
        () => ({
          here: e(W),
          aim: e(k)?.day.startsWith(e(F).year)
        }),
        () => e(F).year.slice(2)
      ]
    ), x(I, Z);
  }), H(() => {
    N = Xe(D, 1, "edge svelte-13u5rpl", null, N, { using: e(u) }), de(D, "hidden", r()), T = Ot(D, "", T, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), yt("pointerenter", D, () => y(u, !0)), X("pointerdown", D, L), X("pointermove", D, q), X("pointerup", D, P), yt("pointercancel", D, P), yt("pointerleave", D, z), Ya(D, "clientHeight", (I) => y(l, I)), x(n, D), St();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const $a = 640, lm = $a * $a / 2, pa = 32, Di = 24, Fi = 8, im = 3, cm = 15e3, um = 2, dm = 4, fm = 80;
function vm(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), _ = 0, w = 0, S = 0, E = 0, C = !1, L = !1;
  function q(F) {
    if (!L) {
      p = F.slice(0, pa * (C ? s.length : Di)), h = new Set(p);
      for (let W = p.length - 1; W >= 0; W--) {
        const Z = o.get(p[W]);
        Z !== void 0 && (o.delete(p[W]), o.set(p[W], Z));
      }
      P();
    }
  }
  function P() {
    const F = performance.now();
    for (; !L && S < im && u.length < Fi * 2; ) {
      const W = [];
      for (const Z of p)
        if (!(o.has(Z) || i.has(Z) || F - (c.get(Z) ?? -1 / 0) < cm) && W.push(Z) === Fi)
          break;
      if (!W.length) return;
      for (const Z of W) i.add(Z);
      z(W);
    }
  }
  async function z(F) {
    S++;
    try {
      const W = await fetch("/g?l=" + F.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const Z = new Uint8Array(await W.arrayBuffer());
      let we = F.length;
      F.forEach(($, J) => {
        if (Z[J] !== 1) {
          c.set($, performance.now()), i.delete($);
          return;
        }
        u.push({ hash: $, data: Z.subarray(we, we += lm) });
      });
    } catch {
      for (const W of F)
        c.set(W, performance.now()), i.delete(W);
    }
    S--, !L && (u.length && !E && (E = requestAnimationFrame(T)), P());
  }
  function D() {
    for (; !C; ) N();
    if (l.length) return l.pop();
    for (const [F, W] of o)
      if (!(h.has(F) || m.has(F)))
        return o.delete(F), W;
    return null;
  }
  function N() {
    const F = n.createTexture();
    if (n.bindTexture(r, F), n.texStorage3D(r, 1, t, $a, $a, pa), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(F), C = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const W = s.push(F) * pa - pa;
    for (let Z = pa - 1; Z >= 0; Z--) l.push(W + Z);
    C = s.length === Di;
  }
  function T() {
    if (E = 0, L) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const F = performance.now() + 2;
    for (; u.length && d.length < dm && performance.now() < F; ) {
      for (let W = 0; W < um && u.length; ) {
        const { hash: Z, data: we } = u.shift();
        if (i.delete(Z), !h.has(Z)) continue;
        const $ = D();
        if ($ === null) {
          c.set(Z, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor($ / pa)]), n.compressedTexSubImage3D(r, 0, 0, 0, $ % pa, $a, $a, 1, t, we), o.set(Z, $), k.add(Z), W++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (E = requestAnimationFrame(T)), k.size && !w && (w = setTimeout(I, Math.max(0, _ + fm - performance.now()))), P();
  }
  function I() {
    w = 0, _ = performance.now();
    const F = k;
    k = /* @__PURE__ */ new Set(), a(F);
  }
  return {
    SIDE: $a,
    want: q,
    /** Where a photograph's is, or null. */
    find(F) {
      const W = o.get(F);
      return W === void 0 ? null : { texture: s[Math.floor(W / pa)], layer: W % pa };
    },
    /** These stay where they are until something else is pinned. */
    pin(F) {
      m = F;
    },
    stop() {
      L = !0, cancelAnimationFrame(E), clearTimeout(w), u.length = 0, o.clear();
    }
  };
}
const Da = 256, ji = Da * Da / 2, hm = 0.9, yr = 256, gm = 128, pm = 64, Bi = 2, mm = 2, _m = 5e3, bm = 8, wm = 16, ym = 4, xm = 5, Hi = 1, qi = [4, 4, 4, 4, 3, 2], Zo = 21, Zl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, km = 12, Sm = `#version 300 es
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
}`, Mm = `#version 300 es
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
function wl(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Yi(n, t, { x: a, y: r, w: s, h: o }) {
  return Gl(n, t, s, o).map(({ rest: l }) => {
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
const yl = (n) => n > Da * hm;
function Em(n, t, a, r, s) {
  const o = s ? a - t * (1 + Hi) : t * Hi;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Tm(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Sm], [n.FRAGMENT_SHADER, Mm]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Am(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Tm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), h = [];
  let m = 0, k = !1, _ = !1;
  r.useProgram(o);
  const w = (De) => r.getUniformLocation(o, De), S = w("size"), E = w("from"), C = w("to"), L = w("turn"), q = w("spread"), P = w("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const De of qi.keys())
    r.enableVertexAttribArray(De), r.vertexAttribDivisor(De, 1);
  r.enable(r.BLEND);
  const D = vm(r, l, (De) => {
    for (const Ke of De) Oe.has(Ke) && (ve = !0);
    ve && t.arrived();
  }), N = [];
  let T = 0, I = !1, F = 0, W = 0;
  function Z() {
    for (; !_ && !k && !I && T < Bi && T + N.length < Bi + mm; ) {
      const De = t.next(pm);
      if (!De.length) break;
      for (const Ke of De) d.add(Ke);
      $(De);
    }
    _ || T || N.length || (p.size && !k && !W && F < bm && (W = setTimeout(we, _m * 2 ** Math.min(F++, 4))), t.idle());
  }
  function we() {
    clearTimeout(W), W = 0, I = !1;
    for (const De of p) d.delete(De);
    p.clear(), Z();
  }
  async function $(De) {
    T++;
    try {
      const Ke = await fetch("/g?s=" + De.join("."));
      if (!Ke.ok) throw new Error(String(Ke.status));
      const ue = new Uint8Array(await Ke.arrayBuffer()), fe = De.filter((Ae, Se) => ue[Se] === 1);
      fe.length && (N.push({ hashes: fe, data: ue.subarray(De.length) }), F = 0), De.forEach((Ae, Se) => ue[Se] === 1 || p.add(Ae));
    } catch {
      for (const Ke of De) p.add(Ke);
      I = !0;
    }
    T--, !_ && (N.length && ke(), Z());
  }
  const J = [];
  let K = 0;
  function ke() {
    !K && !_ && (K = requestAnimationFrame(ne));
  }
  function ne() {
    if (K = 0, _) return;
    for (; J.length && r.getSyncParameter(J[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(J.shift());
    const De = performance.now() + 2;
    let Ke = !1;
    for (; N.length && !k && J.length < ym && performance.now() < De; ) {
      const ue = N[0], fe = m % yr;
      if (fe === 0 && !ce()) break;
      const Ae = Math.min(wm, ue.hashes.length, yr - fe);
      r.bindTexture(i, h[Math.floor(m / yr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        fe,
        Da,
        Da,
        Ae,
        l,
        ue.data.subarray(0, Ae * ji)
      );
      for (const Se of ue.hashes.splice(0, Ae))
        u.set(Se, m++), Me.has(Se) && (ve = !0);
      ue.data = ue.data.subarray(Ae * ji), ue.hashes.length || N.shift(), J.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ke = !0;
    }
    k && (N.length = 0), Ke && t.arrived(), N.length && ke(), Z();
  }
  function ce() {
    if (h.length >= gm)
      return k = !0, !1;
    const De = r.createTexture();
    return r.bindTexture(i, De), r.texStorage3D(i, 1, l, Da, Da, yr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(De), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(De), !0);
  }
  let re = 0, ae = 0, Te = 0, ze = 0, xe = !0;
  const Me = /* @__PURE__ */ new Set(), Oe = /* @__PURE__ */ new Set();
  let Ge = /* @__PURE__ */ new Set(), ve = !1, Re = "";
  function ie() {
    const De = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (De === Re && !xe) return !1;
    Re = De;
    const { rim: Ke, ink: ue, drops: fe, shine: Ae, dim: Se } = Zl[Re];
    return r.uniform1f(w("px"), ze), r.uniform4fv(w("rim"), Ke), r.uniform3fv(w("shadow"), ue), r.uniform3fv(w("drops"), fe), r.uniform1f(w("shine"), Ae), r.uniform1f(w("dim"), Se), !0;
  }
  function _e(De, Ke, ue) {
    Ke === ae && De === Te && ue === ze || (ae = Ke, Te = De, ze = ue, a.width = Math.round(De * ue), a.height = Math.round(Ke * ue), a.style.width = De + "px", a.style.height = Ke + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(S, a.width, a.height), xe = !0);
  }
  function Ve({ rows: De, items: Ke, width: ue, look: fe, top: Ae, upward: Se, vh: ut, whole: lt, between: _t }) {
    if (_ || ue <= 0) return;
    const G = window.devicePixelRatio || 1, oe = Math.min(ut * xm, Math.ceil(lt), Math.floor(c / G));
    if (a.hidden = oe <= 0, a.hidden) return;
    _e(ue, oe, G), ie() && (xe = !0);
    const Ce = Em(Ae, ut, ae, lt, Se), Le = Ae - re < ut * (Se ? 2 : 0.25) && re > 0 || re + ae - Ae - ut < ut * (Se ? 0.25 : 2) && re + ae < lt;
    if (!xe && (!Le || Ce === re)) return;
    xe = !1, re = Ce, a.style.transform = "translateY(" + re + "px)";
    const ot = [], dt = _t(re, re + ae);
    for (let Y = dt ? dt[0] : 0; dt && Y <= dt[1]; Y++) {
      const { top: pe, height: Ie } = De[Y];
      for (const { index: se, x: ge, w: ye, dy: Q } of Ma(De[Y], Ke, ue, fe)) {
        const be = { x: ge, y: pe + Q, w: ye, h: Ie - Q };
        ot.push({ index: se, a: be, b: be, fade: 0 });
      }
    }
    const je = it(ot, Ke, fe, re, re);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Pe(je);
  }
  function it(De, Ke, ue, fe, Ae) {
    const Se = ze;
    Me.clear(), Oe.clear(), Ge = /* @__PURE__ */ new Set(), ve = !1;
    const ut = [[], []];
    let lt = 0;
    const _t = (Le, ot, dt, je, Y, pe, Ie) => {
      let se = u.get(Le.s);
      se === void 0 && (Me.add(Le.s), se = u.get(ot.s), Le = ot);
      let ge = se === void 0 ? null : h[Math.floor(se / yr)], ye = se === void 0 ? -1 : se % yr;
      const Q = yl(Math.max(je.w, je.h, Y.w, Y.h) * Se);
      if (pe <= 0 && (Q || se === void 0)) {
        const nt = D.find(Le.s);
        nt && ({ texture: ge, layer: ye } = nt), Q && (nt ? Ge : Oe).add(Le.s);
      }
      const [be, tt] = wl(Le, je.w, je.h), [st, ct] = je === Y ? [be, tt] : wl(Le, Y.w, Y.h), He = ut[Ie ? 0 : 1][Math.max(0, pe)] ??= /* @__PURE__ */ new Map();
      let Ue = He.get(ge);
      Ue || He.set(ge, Ue = []), Ue.push(
        je.x * Se,
        (je.y - fe) * Se,
        je.w * Se,
        je.h * Se,
        Y.x * Se,
        (Y.y - Ae) * Se,
        Y.w * Se,
        Y.h * Se,
        be,
        tt,
        st,
        ct,
        ye,
        (pe < 0 ? 3 : 5) * Se,
        pe,
        Ie,
        dt[0],
        dt[1],
        dt[2],
        Math.min(je.shown ?? je.h, je.h) * Se,
        Math.min(Y.shown ?? Y.h, Y.h) * Se
      ), lt++;
    };
    for (const { index: Le, a: ot, b: dt, fade: je } of De) {
      const Y = Ke[Le], pe = u.has(Y.s) ? [0, 0, 0] : t.colour(Y);
      if (!pe) {
        Me.add(Y.s);
        continue;
      }
      const Ie = vs(ue, Y);
      if (_t(Y, Y, pe, ot, dt, Ie.length ? 0 : -1, je), !Ie.length) continue;
      const se = Yi(ue, Ie.length, ot), ge = ot === dt ? se : Yi(ue, Ie.length, dt);
      Ie.forEach((ye, Q) => _t(ye, Y, pe, se[Q], ge[Q], Q + 1, je));
    }
    for (const Le of ut) Le.reverse();
    const G = new Float32Array(lt * Zo);
    let oe = 0;
    for (const Le of ut.flat())
      for (const ot of Le?.values() ?? [])
        G.set(ot, oe), oe += ot.length;
    const Ce = ut.map(
      (Le) => Le.filter(Boolean).map(
        (ot) => [...ot].map(([dt, je]) => ({ texture: dt, floats: je.length }))
      )
    );
    return { data: G, passes: Ce };
  }
  function Pe({ passes: De }) {
    let Ke = 0;
    for (const ue of De)
      for (const fe of ue) {
        ue.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(q, km * ze), Ee(Ke, fe.reduce((Ae, { floats: Se }) => Ae + Se, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(q, 0);
        for (const { texture: Ae, floats: Se } of fe)
          r.bindTexture(i, Ae), r.uniform1f(P, h.includes(Ae) ? Da : D.SIDE), Ee(Ke, Se), Ke += Se;
      }
  }
  function Ee(De, Ke) {
    let ue = De * 4;
    qi.forEach((fe, Ae) => {
      r.vertexAttribPointer(Ae, fe, r.FLOAT, !1, Zo * 4, ue), ue += fe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ke / Zo);
  }
  const We = r.createBuffer();
  let qe = null;
  function Ze(De, Ke, ue, { width: fe, top: Ae, vh: Se }) {
    if (_) return;
    const ut = window.devicePixelRatio || 1;
    a.hidden = !1, _e(fe, Math.max(ae, Se), ut), (Ae < re || Ae + Se > re + ae) && (re = Ae < re ? Ae : Ae + Se - ae, a.style.transform = "translateY(" + re + "px)"), ie(), xe = !0, r.bindBuffer(r.ARRAY_BUFFER, We), (qe?.near !== De.near || ve) && (qe = { near: De.near, set: it(De.near, De.items, De.look, ...De.down) }, r.bufferData(r.ARRAY_BUFFER, qe.set.data, r.STATIC_DRAW), D.pin(Ge)), r.uniform1f(E, (Ke[0] + Ae - re) * ut), r.uniform1f(C, (Ke[1] + Ae - re) * ut), r.uniform1f(L, ue), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((re + ae - Ae - Se) * ut), a.width, Math.ceil(Se * ut) + 1), Pe(qe.set), r.disable(r.SCISSOR_TEST);
  }
  function et() {
    qe = null, D.pin(/* @__PURE__ */ new Set()), r.uniform1f(E, 0), r.uniform1f(L, 0), xe = !0;
  }
  function ft() {
    _ = !0, clearTimeout(W), cancelAnimationFrame(K), N.length = 0, u.clear(), D.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (ft(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: Ze,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: et,
    /** Whether a photograph's picture is here to draw. */
    has: (De) => u.has(De),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: D.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (De) => Ge.has(De),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (De) => d.has(De),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      F = 0, I ? we() : Z();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      xe = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ve && (xe = !0), ve;
    },
    destroy() {
      ft(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Za = 18, Ia = 5, bo = 24, Rm = 3, Pm = 380, Ui = 50, zm = 16, Nu = (n, t, a) => n + (t - n) * a;
function Jo(n, t, a, r, s = () => 0) {
  return Gl(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Nu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Pr = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Wi = /* @__PURE__ */ new Map();
function Cm(n, t) {
  const a = `${n} ${t}`;
  let r = Wi.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Zl[n];
  r = document.createElement("canvas"), r.width = Math.round((bo * 2 + 1) * t), r.height = Math.round(($t * 2 + Za + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, bo * 2 + 1 - ($t - u) * 2, 200, Ia + u);
  };
  c(0), i.fillStyle = Pr(o);
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = Pr(o, p), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pr(s, s[3]), i.fill(), Wi.set(a, r), r;
}
function Om({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let h = 0;
  function m(P) {
    P && u.add(P), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const T of d) T.draw(z);
      const D = performance.now() + Rm, N = [...u].map((T) => ({ one: T, near: a(T.el) }));
      N.sort((T, I) => Number(I.near) - Number(T.near));
      for (const { one: T, near: I } of N) {
        if (!I && performance.now() > D) break;
        u.delete(T), T.draw(z);
      }
      (u.size || d.size) && m();
    });
  }
  function k(P, z) {
    s.set(P, z), s.size > r && s.delete(s.keys().next().value);
  }
  function _(P) {
    const z = o.get(P);
    o.delete(P);
    for (const D of z ?? []) D.came(P);
  }
  function w() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: P }) => {
      for (const [z, D] of P)
        D ? k(z, D) : o.has(z) && S(z), s.has(z) && _(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const P of [...o.keys()])
        S(P), s.has(P) && _(P);
    }, i;
  }
  function S(P) {
    if (l.has(P)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(P), z.complete && z.naturalWidth) {
      k(P, z);
      return;
    }
    l.set(P, z);
    const D = (N) => {
      l.get(P) === z && (l.delete(P), N && k(P, z), _(P));
    };
    z.decode().then(() => D(!0), () => D(!1));
  }
  function E(P) {
    const z = s.get(P);
    return z ? (s.delete(P), s.set(P, z), !0) : !1;
  }
  function C(P, z, D = null) {
    let N = P.filter((I) => !E(I));
    const T = N.length && D ? w() : null;
    T || N.forEach(S), N = N.filter((I) => !s.has(I));
    for (const I of N)
      o.has(I) || o.set(I, /* @__PURE__ */ new Set()), o.get(I).add(z);
    return T && T.postMessage({ need: N, list: D() }), N;
  }
  function L(P, z) {
    const D = o.get(P);
    D?.delete(z), !(!D || D.size) && (o.delete(P), l.get(P)?.removeAttribute("src"), l.delete(P));
  }
  function q() {
    const P = document.createElement("canvas");
    P.className = "deck", P.setAttribute("aria-hidden", "true"), P.hidden = !0;
    const z = P.getContext("2d", { willReadFrequently: !0 }), D = /* @__PURE__ */ new Set();
    let N = null, T = !1, I = 0, F = 0, W = [], Z = [];
    const we = { el: P, came: $, draw: J };
    function $(ne) {
      D.delete(ne), D.size || m(we);
    }
    function J(ne, ce = !1) {
      if (!N) return;
      const { frames: re, w: ae, h: Te, look: ze, tint: xe } = N;
      let Me = !1;
      Z = re.map((Ee, We) => {
        const qe = Math.min(1, Math.max(0, (ne - F - Ui - (We + 1) * zm) / Pm));
        return Me ||= qe < 1 && W[We] !== I, Nu(W[We] ?? 0, I, 1 - (1 - qe) ** 3);
      }), Me ? d.add(we) : d.delete(we);
      const Oe = window.devicePixelRatio || 1, Ge = Jo(ze, re.length, ae, Te, () => 1), ve = Math.ceil($t - Ge[Ge.length - 1].y), Re = Math.round((ae + $t * 2) * Oe), ie = Math.round((ve + Za) * Oe);
      (P.width !== Re || P.height !== ie) && (P.width = Re, P.height = ie, P.style.width = ae + $t * 2 + "px", P.style.height = ve + Za + "px", P.style.top = -ve + "px", P.style.left = -$t + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = T ? getComputedStyle(P).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Re, ie), z.setTransform(Oe, 0, 0, Oe, $t * Oe, ve * Oe);
      const it = Jo(ze, re.length, ae, Te, (Ee) => Z[Ee]);
      for (let Ee = it.length - 1; Ee >= 0; Ee--)
        K(it[Ee], re[Ee], xe, Ee + 1, _e, Oe, Ve, ce);
      if (ce) return;
      const Pe = z.createLinearGradient(0, Ia - 1, 0, Za);
      Pe.addColorStop(0, "rgb(0 0 0 / 0)"), Pe.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Pe, z.fillRect(-$t, Ia - 1, ae + $t * 2, Za), z.globalCompositeOperation = "source-over";
    }
    function K({ x: ne, y: ce, w: re, h: ae }, Te, ze, xe, Me, Oe, Ge, ve) {
      const { shine: Re, dim: ie, rim: _e } = Zl[Me];
      if (ve) {
        const Ze = (et, ft) => {
          z.beginPath(), z.roundRect(ne - et, ce - et, re + et * 2, Za - ce + Ia * 2, Ia + et), z.fillStyle = ft, z.fill();
        };
        Ze(1, Pr(_e, _e[3])), Ze(0, Pr(ze.map((et) => et * (1 - ie * xe))));
        return;
      }
      const Ve = Cm(Me, Oe), it = Math.min(bo, re / 2 + $t) * Oe, Pe = Math.min(ae, Za - ce), Ee = (Ze, et, ft, De, Ke) => z.drawImage(Ve, Ze, 0, et, Ke * Oe, ft, ce - $t, De, Ke);
      Ee(0, it, ne - $t, it / Oe, $t + Pe), Ee(bo * Oe, Oe, ne - $t + it / Oe, re + $t * 2 - it * 2 / Oe, $t + 1), Ee(Ve.width - it, it, ne + re + $t - it / Oe, it / Oe, $t + Pe);
      const We = (Ze = 0) => z.roundRect(ne, ce + Ze, re, Pe + Ia, [Ia, Ia, 0, 0]);
      z.save(), z.beginPath(), We(), z.fillStyle = Pr(ze), z.fill(), z.clip();
      const qe = s.get(Te.s);
      if (qe) {
        const [Ze, et] = wl({ w: qe.width, h: qe.height }, re, ae), [ft, De] = [qe.width * Ze, qe.height * et], [Ke, ue] = [(qe.width - ft) / 2, (qe.height - De) / 2];
        z.drawImage(qe, Ke, ue, ft, De * Pe / ae, ne, ce, re, Pe);
      }
      z.globalAlpha = Ge ? 0.5 : ie * xe, z.fillStyle = Ge || "#000", z.fillRect(ne, ce, re, Pe), Re && (z.beginPath(), We(), We(1), z.globalAlpha = Re, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ke() {
      for (const ne of D) L(ne, we);
      D.clear();
    }
    return {
      el: P,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(ne, ce, re, ae, Te, ze = null) {
        ke(), N = { frames: ne, w: ce, h: re, look: ae, tint: Te ?? [0.12, 0.12, 0.14] }, P.hidden = !1, p.add(we), [I, F, W] = [0, 0, ne.map(() => 0)];
        for (const xe of C(ne.map(({ s: Me }) => Me), we, ze)) D.add(xe);
        J(performance.now(), D.size > 0);
      },
      /** The cover is another size. */
      resize(ne, ce) {
        N && (Object.assign(N, { w: ne, h: ce }), J(performance.now()));
      },
      hide() {
        N && (ke(), N = null, T = !1, P.hidden = !0, p.delete(we), u.delete(we), d.delete(we));
      },
      /** Pointed at, or not any more. */
      open(ne) {
        !N || I === Number(ne) || ([W, I, F] = [Z, Number(ne), performance.now()], ne || (F -= Ui), d.add(we), m(we));
      },
      /** Selected, or not any more. */
      wash(ne) {
        T !== ne && (T = ne, N && m(we));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!N) return /* @__PURE__ */ new Map();
        const ne = Jo(N.look, N.frames.length, N.w, N.h, (ce) => Z[ce]);
        return new Map(N.frames.map(({ id: ce }, re) => [ce, ne[re]]));
      }
    };
  }
  return {
    create: q,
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
        const D = /* @__PURE__ */ new Set(), N = {
          came(T) {
            D.delete(T), D.size || z();
          }
        };
        for (const T of C(P, N)) D.add(T);
        D.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const P of p) m(P);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const Lm = 1.35, Nm = 1.55, Im = 1.1, Dm = 25, Fm = 15;
function jm({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Dm : Fm, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function Ki(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Vl.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Nm : Lm));
  return a ? l.find((i) => s(a(i), a(n)) >= Im) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Gi = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Bm(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Hm({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function qm(n, t, a, r) {
  const s = (_, w) => {
    const S = _.rows[w];
    return Ma(S, _.items, _.width, _.look).map(({ index: E, x: C, w: L, dy: q }) => ({
      index: E,
      x: C,
      y: S.top + q,
      w: L,
      h: S.height - q,
      top: S.top
    }));
  }, o = gn(n.rows, ...a), l = gn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Um(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), p = [], h = ({ x: _, w }) => _ + w <= 0 || _ >= n.width, m = (_, [w, S]) => _.top + _.height >= w && _.top <= S;
  for (const [_, w] of u) {
    if (!m(n.rows[_], a) && !m(t.rows[w], r)) continue;
    const S = s(n, _), E = s(t, w), C = Math.max(S[0].index, E[0].index), L = Math.min(S[S.length - 1].index, E[E.length - 1].index), q = (P, z) => P[z - P[0].index];
    for (const P of S) {
      const { index: z } = P, D = z >= C && z <= L, N = z < C ? C : L, T = D ? q(E, z) : Vi(P, q(S, N), q(E, N));
      p.push({ index: z, a: P, b: T, only: D ? 0 : -1, fade: D || h(T) ? 0 : -1 });
    }
    for (const P of E) {
      const { index: z } = P;
      if (z >= C && z <= L) continue;
      const D = z < C ? C : L, N = Vi(P, q(E, D), q(S, D));
      p.push({ index: z, a: N, b: P, only: 1, fade: h(N) ? 0 : 1 });
    }
  }
  const k = (_, w, S, E, C) => {
    const [L, q] = wo(_.rows, i, c);
    for (let P = L; P <= q; P++) {
      if (E.has(P) || !m(_.rows[P], S)) continue;
      const z = Wm(_, w, E, P);
      for (const D of s(_, P)) {
        const N = z(D);
        p.push({ index: D.index, a: C < 0 ? D : N, b: C < 0 ? N : D, only: C, fade: C });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), p;
}
function wo(n, t, a) {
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
function Ym(n, t, a) {
  let [r] = wo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Um(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = wo(n, a, r), [c, u] = wo(t, a, r), d = [];
  for (let m = l, k = c; m <= i && k <= u; ) {
    const _ = Math.min(n[m].to, t[k].to) - Math.max(n[m].from, t[k].from), w = Math.abs(n[m].top + n[m].height / 2 - s);
    _ > 0 && d.push({ i: m, j: k, worth: _ / (1 + 2 * w / o) }), n[m].to < t[k].to ? m++ : k++;
  }
  d.sort((m, k) => k.worth - m.worth);
  const p = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: k } of d)
    p.has(m) || h.has(k) || (p.set(m, k), h.set(k, m));
  return { ofA: p, ofB: h };
}
function Vi(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Wm(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + p - i, top: h.top + p - i });
}
const Xi = 2500, Km = 6e4, Gm = 1500, Zi = 2, Vm = 200, Ji = 0.5, Xm = 2, Zm = 2, Jm = 3e3, Qm = 4, Qi = 1, Qo = 2, $i = 4, $m = 3e7, Ks = 1.2, Gs = 110, e0 = 40, t0 = 2200, ec = 120, n0 = 450, a0 = 4, r0 = 80, tc = 150, s0 = 900, o0 = 4, l0 = 400, xr = 8, i0 = 12, c0 = 4, u0 = 48, nc = 4, ac = 1, d0 = 200, Xt = /* @__PURE__ */ new WeakMap();
function f0(n) {
  return Xt.get(n).photo.getBoundingClientRect();
}
function v0(n) {
  const { cards: t, photo: a, deck: r } = Xt.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function h0(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = Om({
    address: fi,
    online: sn,
    seen: (b) => Q.has(Number(b.parentElement?.dataset.index)),
    most: sn ? 1200 : 400
  });
  let h = 0, m = a.look ?? "plain", k = m, _ = a.order ?? null, w = a.beside ?? !1, S = a.tall ?? Hr, E = Rr(S), C = 0, L = null, q = null, P = null, z = null, D = !1, N = !1, T = 0, I = 0, F = 0, W = a.onState || (() => {
  }), Z = !0, we = 0, $ = !1, J = !1, K = null, ke = !1;
  function ne(b) {
    if (T <= 0) return;
    const R = s.length, O = Fe ? Fe.began : E;
    if (h = no(s, r, h, T, b, m, _, w, O), s.length > R) {
      const f = s[s.length - 1];
      C = f.top + f.height + tn;
      for (const M of s.slice(R)) o.push(...Wo(M, r, T, m));
    }
    re();
  }
  function ce() {
    if (q === null || D || T <= 0 || h >= q) return 0;
    const b = s.length ? h / s.length : Math.max(1, T / E), R = s.length ? C / s.length : E + tn, O = Math.round((q - h) / b * R);
    return Math.max(0, Math.min(O, $m - C));
  }
  function re() {
    n.style.height = C + ce() + "px", t.style.top = Math.max(0, C - 1) + "px";
  }
  function ae() {
    return window.scrollY - n.offsetTop;
  }
  function Te(b) {
    for (const M of [c, i])
      for (let j = M.length - 1; j >= 0; j--)
        if (M[j].classList.contains("stacked") === b) return M.splice(j, 1)[0];
    const R = document.createElement("div");
    R.className = b ? "tile stacked" : "tile", R.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const f = document.createElement("img");
    return f.decoding = "async", f.draggable = !1, f.addEventListener("load", () => {
      Xt.get(R).thumbed = !0, qe(R);
    }), f.addEventListener("error", () => R.classList.add("missing")), O.appendChild(f), R.appendChild(O), Xt.set(R, { img: f, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(R), R;
  }
  function ze(b, R, O = !1) {
    const f = Xt.get(R);
    for (const M of [f.img, ...f.cards.map((j) => j.firstChild)])
      M.complete || M.removeAttribute("src");
    if (We(f), f.deck?.hide(), f.asked = f.thumbed = !1, R.classList.remove("loaded", "missing", "error", "found"), f.photo.style.backgroundImage = "", l.delete(b), ye.delete(b), f.kept = O && !R.contains(document.activeElement), f.kept) {
      c.push(R);
      return;
    }
    R.remove(), i.push(R);
  }
  function xe(b) {
    const R = Xt.get(b);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((f) => f.firstChild.complete) && b.classList.add("dealt");
  }
  function Me(b, R) {
    const O = Xt.get(b);
    for (!d && !O.deck && (O.deck = p.create(), b.insertBefore(O.deck.el, O.photo)); d && O.cards.length < R; ) {
      const f = document.createElement("div");
      f.className = "print", f.hidden = !0;
      const M = document.createElement("img");
      M.decoding = "async", M.draggable = !1, M.fetchPriority = "low", M.addEventListener("load", () => {
        f.classList.add("in"), xe(b);
      }), M.addEventListener("error", () => xe(b)), f.appendChild(M), b.insertBefore(f, b.firstChild), f.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(f);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Oe(b, R, O, f, M, j) {
    const ee = Xt.get(b);
    O.length && Me(b, O.length), b.classList.remove("dealt"), ee.frames = d ? O : [], ee.w = f, ee.h = M, !d && O.length && ee.deck.show(O, f, M, m, oe(R), j && !Se ? null : () => vt(Number(b.dataset.index)));
    for (const me of ee.cards)
      me.hidden || (me.hidden = !0, me.className = "print");
    ee.tally && (ee.tally.firstChild.data = String(R.n));
  }
  function Ge(b, R) {
    const O = Gl(m, b.frames.length, b.w, b.h);
    b.frames.forEach((f, M) => {
      const j = b.cards[M];
      j.dataset.id = String(f.id), j.className = R ? "print" : "print prompt", j.style.setProperty("--rest", De(O[M].rest)), j.style.setProperty("--open", De(O[M].open)), j.hidden = !1, j.firstChild.src = fi(f.s);
    });
  }
  const ve = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Map();
  let ie = 0;
  const _e = (b, R) => a.sharp && !ve.has(b.s) && Mg(b, R.w, R.h, devicePixelRatio);
  function Ve(b = ae(), R = window.innerHeight) {
    if (!a.sharp || !Z || Fe || d && Se >= Ks) return;
    const O = d ? 0 : Math.min(R, Se * tc) * ($ ? -1 : 1), f = [];
    for (const [M, j] of l) {
      const ee = Xt.get(j), me = r[M];
      if (!ee.edge && !_e(me, ee)) continue;
      const Be = ee.y + ee.h / 2 - b - R / 2, Ne = Math.abs(Be - O) - ee.h / 2, $e = Math.max(ee.w, ee.h) * devicePixelRatio;
      ee.edge && Ne > R * 2 ? (We(ee), qe(j)) : Ja($e) > ee.edge && Ne < R && f.push({ el: j, item: me, away: Ne, long: $e });
    }
    f.sort((M, j) => M.away - j.away);
    for (const { el: M, item: j, long: ee } of f.slice(0, a0 - ie)) it(M, j.s, ee);
  }
  async function it(b, R, O) {
    const f = Xt.get(b), M = new Image();
    Ee(f), f.coming = M;
    const j = new Promise((ee, me) => f.halt = me);
    f.edge = Ja(O), M.alt = "", M.draggable = !1, M.src = uo(R, O), ie++;
    try {
      const ee = M.decode().catch((me) => {
        if (f.coming !== M || sn || f.edge === Ja(1 / 0)) throw me;
        return f.edge = Ja(1 / 0), M.src = uo(R), M.decode();
      });
      await Promise.race([ee, j]), f.coming === M && Pe(f, R, M);
    } catch {
      f.coming === M && (f.coming = null, f.sharp || (f.edge = 0, ve.add(R)));
    }
    qe(b), ie--, Ve(ut.top, ut.vh);
  }
  function Pe(b, R, O) {
    b.sharp?.remove(), b.sharp = O, b.coming = null, b.img.after(O), Re.delete(R), Re.set(R, { img: O, edge: b.edge }), Re.size > r0 && Re.delete(Re.keys().next().value);
  }
  function Ee(b) {
    b.coming?.removeAttribute("src"), b.coming = null, b.halt?.();
  }
  function We(b) {
    b.sharp?.remove(), Ee(b), b.sharp = null, b.edge = 0;
  }
  function qe(b) {
    const R = Xt.get(b), O = r[Number(b.dataset.index)];
    if (!O || !R.thumbed) return;
    const f = !R.sharp && b.classList.contains("backed") && d?.clear(O.s) && _e(O, R);
    b.classList.toggle("loaded", !f);
  }
  let Ze = null, et = 0;
  function ft(b, R) {
    if (!d) return;
    const O = Se === 0;
    if (clearTimeout(et), O || (et = setTimeout(() => {
      !Z || Fe || (Se = 0, ft(ae(), window.innerHeight));
    }, Gs)), Ze && Ze.tall === E && Ze.still === O && Ze.count === s.length && Math.abs(Ze.top - b) < R / 4) return;
    Ze = { top: b, tall: E, still: O, count: s.length };
    const M = $ ? -1 : 1, j = b + R / 2 + Se * tc * M, [ee, me] = $ ? [nc, ac] : [ac, nc], Be = gn(s, j - R * (0.5 + ee), j + R * (0.5 + me));
    if (!Be) return d.want([]);
    const Ne = [];
    for (let at = Be[0]; at <= Be[1]; at++) {
      const Ft = s[at], Kt = (Ft.top + Ft.height / 2 - j) * M;
      Ne.push({ row: Ft, away: Kt < 0 ? -Kt * 2 : Kt });
    }
    Ne.sort((at, Ft) => at.away - Ft.away);
    const $e = [];
    for (const { row: at } of Ne)
      for (const { index: Ft, w: Kt } of Ma(at, r, T, m))
        (yl(Math.max(Kt, at.height) * devicePixelRatio) || O && $e.length < d0) && $e.push(r[Ft].s);
    d.want($e);
  }
  const De = ({ y: b, s: R }) => `translateY(${b.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let Ke = 0;
  function ue(b = ae()) {
    if (clearTimeout(Ke), Ke = 0, m === "plain" || !Z || !d) return;
    const R = window.innerHeight, O = b - R / 2, f = gn(s, O, O + R * 2);
    if (f)
      for (let M = s[f[0]].from; M < s[f[1]].to; M++) {
        const j = Xt.get(l.get(M));
        if (!j || j.asked || (j.asked = !0, !j.frames.length)) continue;
        const ee = l.get(M).classList.contains("backed");
        Ge(j, Se === 0 && !j.kept && !ee && Q.has(M));
      }
  }
  let fe = 0, Ae = 0, Se = 0, ut = { top: 0, vh: window.innerHeight };
  function lt({ top: b, vh: R }) {
    Se < Ks ? (ue(b), Ve(b, R)) : (d || Ve(b, R), clearTimeout(Ke), Ke = setTimeout(() => {
      Se = 0, ue(), Ve();
    }, Gs));
  }
  function _t(b, R, O, f, M, j) {
    let ee = l.get(b);
    const me = r[b];
    if (ye.delete(b)) {
      const Be = Xt.get(ee);
      Be.w = f, Be.h = M, Be.deck?.resize(f, M), ee.classList.contains("loaded") || u.push(b);
    }
    if (!ee) {
      const Be = vs(m, me);
      ee = Te(Be.length > 0), ee.dataset.index = String(b);
      const Ne = Xt.get(ee).img;
      Oe(ee, me, Be, f, M, j), Ne.fetchPriority = j ? "high" : "low", ee.classList.remove("loaded", "missing"), Ne.src = Sr(me.s), Ne.complete && Ne.naturalWidth && (Xt.get(ee).thumbed = !0, ee.classList.add("loaded"));
      const $e = d?.has(me.s) ?? !1;
      ee.classList.toggle("backed", $e);
      const at = _e(me, Xt.get(ee)) ? Re.get(me.s) : null;
      at && !at.img.isConnected && at.edge >= Ja(Math.max(f, M) * devicePixelRatio) && (Xt.get(ee).edge = at.edge, Pe(Xt.get(ee), me.s, at.img)), $e || u.push(b), a.fill && a.fill(ee, me), G(ee), ee.isConnected || n.appendChild(ee), l.set(b, ee);
    }
    Xt.get(ee).y = O, ee.style.width = f + "px", ee.style.height = M + "px", ee.style.transform = "translate(" + R + "px," + O + "px)";
  }
  function G(b) {
    Xt.get(b).deck?.wash(b.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function oe(b) {
    return b.tint === void 0 && (b.tint = b.th ? a.average(b.th) : null), b.tint;
  }
  function Ce(b, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (Xt.get(b).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function Le() {
    F = 0;
    const b = performance.now() + Qm, R = [];
    for (const f of u) {
      const M = l.get(f);
      M && !M.classList.contains("loaded") && R.push(f);
    }
    R.sort((f, M) => Number(Q.has(M)) - Number(Q.has(f)));
    let O = 0;
    for (; O < R.length && performance.now() < b; ) {
      const f = R[O++];
      Ce(l.get(f), r[f]);
    }
    u.length = 0;
    for (const f of R.slice(O)) u.push(f);
    u.length && (F = requestAnimationFrame(Le));
  }
  const ot = /* @__PURE__ */ new Map(), dt = [];
  let je = "";
  function Y(b, R) {
    const O = o.length ? gn(o, b - R, b + R * 2) : null, f = O ? O.join() : "";
    if (f !== je) {
      je = f;
      for (const [M, j] of ot)
        O && M >= O[0] && M <= O[1] || (ot.delete(M), j.remove(), dt.push(j));
      for (let M = O?.[0] ?? 0; O && M <= O[1]; M++) {
        if (ot.has(M)) continue;
        const j = o[M], ee = dt.pop() ?? a.makeHead();
        ee.dataset.head = String(M), pe(ee, j), n.appendChild(ee), ot.set(M, ee);
      }
    }
  }
  function pe(b, R) {
    b.style.width = R.w + "px", b.style.height = R.height + "px", b.style.transform = "translate(" + R.x + "px," + R.top + "px)", a.fillHead(b, R, se(R.at));
  }
  function Ie() {
    for (const b of ot.values())
      b.remove(), dt.push(b);
    ot.clear(), o.length = 0, je = "";
  }
  function se(b) {
    const R = xa(r, b, _);
    let O = b + 1;
    for (; O < r.length && xa(r, O, _) === R; ) O++;
    return r.slice(b, O);
  }
  let ge = 0;
  const ye = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set();
  let be = 0, tt = 0;
  function st(b, R, O) {
    cancelAnimationFrame(be), be = 0;
    const f = O ? 1 / 0 : performance.now() + Zm, M = s[b[0]].from, j = s[b[1]].to, ee = [];
    for (const wt of l.keys()) (wt < M || wt >= j) && ee.push(wt);
    const me = [];
    for (let wt = b[0]; wt <= b[1]; wt++) me.push(wt);
    const Be = window.innerHeight, Ne = (wt) => wt.top < R + Be && wt.top + wt.height > R, $e = (wt) => Ne(wt) ? 0 : wt.top < R === $ ? 1 : 2;
    me.sort((wt, Mt) => $e(s[wt]) - $e(s[Mt]) || ($ ? Mt - wt : wt - Mt)), Q.clear();
    for (const wt of me) {
      if (!Ne(s[wt])) break;
      for (let Mt = s[wt].from; Mt < s[wt].to; Mt++) Q.add(Mt);
    }
    let at = !1, Ft = 0;
    const Kt = !ht(R, Be);
    for (const wt of me) {
      const Mt = s[wt];
      if (!(!ye.size && l.has(Mt.from) && l.has(Mt.to - 1))) {
        if (!(Kt && Ne(Mt)) && f < 1 / 0 && (at = Ft++ >= Xm || performance.now() > f))
          break;
        for (let Qt = Mt.from; Qt < Mt.to && ee.length; Qt++) {
          const Cn = ee.pop();
          ze(Cn, l.get(Cn), !0);
        }
        ct(Mt, Ne(Mt));
      }
    }
    for (const wt of c) wt.remove();
    for (i.push(...c.splice(0)); ee.length && !(at ||= performance.now() > f); ) {
      const wt = ee.pop();
      ze(wt, l.get(wt));
    }
    at && (be = requestAnimationFrame(() => He())), u.length && !F && (F = requestAnimationFrame(Le));
  }
  function ct(b, R) {
    for (const O of Ma(b, r, T, m))
      _t(O.index, O.x, b.top + O.dy, O.w, b.height - O.dy, R);
  }
  function He(b = !1) {
    if (!Z || Fe) return;
    const R = window.innerHeight, O = window.scrollY, f = O - n.offsetTop, M = performance.now();
    if (ut = { top: f, vh: R }, O !== fe) {
      $ = O > 0 && O < fe;
      const Ne = Math.max(1, M - Ae);
      Se += (Math.abs(O - fe) / Ne - Se) * (1 - Math.exp(-Ne / e0)), fe = we = O, Ae = M;
    } else M - Ae >= Gs && (Se = 0);
    d?.paint({
      rows: s,
      items: r,
      width: T,
      look: m,
      top: f,
      upward: $,
      vh: R,
      whole: C,
      between: (Ne, $e) => gn(s, Ne, $e)
    }), ft(f, R), Y(f, R);
    const j = ht(f, R), ee = j ? Ji : $ ? Qo : Qi, me = j ? Ji : $ ? Qi : Qo, Be = gn(s, f - R * ee, f + R * (1 + me));
    if (Be) {
      if (O !== ge && (ge = O, Pn = $ ? Math.max(0, s[Be[0]].from - Vm) : s[Be[0]].from), clearTimeout(tt), !b && Se >= Ks && j) {
        clearTimeout(Ke), tt = setTimeout(He, Gs);
        return;
      }
      Se && bt(Be, R), st(Be, f, b), nt(Be, R), Se || bt(Be, R), lt(ut);
    }
  }
  const Ue = /* @__PURE__ */ new Map();
  function nt(b, R) {
    if (d || !a.readAhead || Se < Ks) return;
    const O = $ ? -1 : 1, f = Math.min(Se * s0, R * o0), M = s[$ ? b[0] : b[1]];
    for (let j = ($ ? b[0] : b[1]) + O; s[j] && !(Math.abs(s[j].top - M.top) > f); j += O)
      for (let ee = s[j].from; ee < s[j].to; ee++) {
        const { s: me } = r[ee];
        if (Ue.has(me)) continue;
        const Be = new Image();
        Be.fetchPriority = "low", Be.src = Sr(me), Ue.set(me, Be);
      }
    for (const [j, ee] of Ue) {
      if (Ue.size <= l0) break;
      ee.complete || ee.removeAttribute("src"), Ue.delete(j);
    }
  }
  let Qe = -1;
  function vt(b) {
    const R = b - b % xr;
    return r.slice(R, R + xr).flatMap((O) => vs(m, O).map(({ s: f }) => f));
  }
  function bt(b, R) {
    if (d || !a.readAhead || m === "plain") return;
    const O = $ ? b[0] : b[1];
    if (O === Qe) return;
    Qe = O;
    const f = (Ne) => {
      const [$e, at] = gn(s, ut.top - R * Ne, ut.top + R * (1 + Ne)) ?? b;
      return [Math.floor(s[$e].from / xr), Math.ceil(s[at].to / xr)];
    }, [M, j] = f(i0), ee = f(c0), me = Math.floor(s[O].from / xr), Be = [];
    for (let Ne = M; Ne < j; Ne++) {
      const $e = (Ne - me) * ($ ? -1 : 1);
      Be.push({ k: Ne, away: $e < 0 ? -$e * 2 : $e, close: Ne >= ee[0] && Ne < ee[1] });
    }
    Be.sort((Ne, $e) => Ne.away - $e.away), Be.length = Math.min(Be.length, u0), p.ahead(Be.map(({ k: Ne, close: $e }) => ({ list: vt(Ne * xr), close: $e })), Se > 0);
  }
  function ht(b, R) {
    const O = d && gn(s, b, b + R);
    if (!O) return !1;
    const f = s[O[0]].from, M = s[O[1]].to;
    let j = 0;
    for (let ee = f; ee < M; ee++) d.has(r[ee].s) || j++;
    return j <= (M - f) * 0.1;
  }
  function pt(b = ae()) {
    return T <= 0 || !Z ? !1 : C - (b + window.innerHeight) < Xi;
  }
  function It() {
    return a.readAhead && Z && T > 0 && !D && r.length < Km;
  }
  function Dt() {
    It() ? he(!0) : d ? d.load() : Nt();
  }
  function Nt() {
    for (let b = 0; b < Zi; b++) na();
  }
  let jt = Promise.resolve();
  function he(b = !1) {
    return N || D || ke || (N = !0, jt = Ht(b)), jt;
  }
  function Ye(b) {
    typeof b.stacks == "number" ? (q = b.stacks, P = typeof b.total == "number" ? b.total : null, z = b.stacked ?? null) : typeof b.total == "number" && (q = b.total);
  }
  function rt(b, R) {
    for (const O of b.photos) r.push(O);
    L = b.next, D = L === null, Ye(b), ne(D), d?.spoil(), He(), d?.load(), W({ loading: !R, count: r.length, exhausted: D, total: q, tiles: P, stacked: z });
  }
  async function xt() {
    const b = I, R = K;
    let O = !1;
    W({ loading: !0, exhausted: !1 });
    try {
      const f = await a.fetchPage(null);
      if (b !== I) return;
      const M = [];
      no(M, f.photos, 0, T, f.next === null, m, R.order, R.beside, E);
      const j = M.findIndex((me) => me.top > window.innerHeight - n.offsetTop), ee = f.photos.slice(0, M[j < 0 ? M.length - 1 : j]?.to ?? 0);
      if (await Vt(ee, R.pictures), b !== I) return;
      Wt(R.order, R.beside), rt(f, !1);
    } catch (f) {
      if (O = !0, b !== I) return;
      Wt(R.order, R.beside), W({ error: String(f) });
    } finally {
      b === I && (N = !1, W({ loading: !1, count: r.length, exhausted: D, total: q, tiles: P, stacked: z }), !O && !D && pt() ? he() : O || Dt());
    }
  }
  function Vt(b, R) {
    const O = b.filter(({ s: f }) => !d?.has(f)).map(({ s: f }) => {
      const M = new Image();
      return R.push(M), M.fetchPriority = "high", M.src = Sr(f), M.decode().catch(() => {
      });
    });
    return d || O.push(p.ready(b.flatMap((f) => vs(m, f).map(({ s: M }) => M)))), Promise.race([Promise.all(O), new Promise((f) => setTimeout(f, Gm))]);
  }
  function Wt(b, R) {
    K = null, Ka(), _ = b, w = R;
    for (const [O, f] of Array.from(l)) ze(O, f);
    p.ahead([]), Qe = -1, r.length = 0, s.length = 0, Ie(), u.length = 0, h = 0, C = 0, kn = za = null, L = null, q = null, P = null, z = null, D = !1, n.style.height = "0px", d?.spoil(), we = 0, Z && window.scrollTo(0, 0);
  }
  async function Ht(b) {
    const R = I;
    let O = !1;
    W({ loading: !b, count: r.length, exhausted: D, total: q, tiles: P, stacked: z });
    try {
      do {
        const f = await a.fetchPage(L);
        if (R !== I) return;
        rt(f, b);
      } while (!D && pt());
    } catch (f) {
      O = !0, R === I && W({ error: String(f) });
    } finally {
      R === I && (N = !1, W({ loading: !1, count: r.length, exhausted: D, total: q, tiles: P, stacked: z }), O || Dt());
    }
  }
  const qt = /* @__PURE__ */ new Set();
  let vn = 0, Pn = 0;
  function Kn(b) {
    for (let R = 0; R < r.length; R++) {
      Pn >= r.length && (Pn = 0);
      const O = b(r[Pn]);
      if (O) return O;
      Pn++;
    }
    return null;
  }
  const _n = () => Kn(({ s: b }) => qt.has(b) || d?.has(b) ? null : b);
  function hn(b) {
    const R = /* @__PURE__ */ new Set(), O = ({ s: j }) => !R.has(j) && !d.asked(j), f = (j) => O(j) ? j.s : null, M = (j) => vs(m, j).find(O)?.s;
    for (const j of [f, M])
      for (let ee; R.size < b && (ee = Kn(j)); ) R.add(ee);
    return [...R];
  }
  async function na() {
    if (!a.readAhead || a.sparing || vn >= Zi) return;
    vn++;
    let b = 0;
    for (let R; Z && !N && b < 3 && (R = _n()) !== null; ) {
      qt.add(R);
      try {
        await (await fetch(Sr(R), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, qt.delete(R), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    vn--;
  }
  let aa = 0;
  function Pa() {
    Z && (we = window.scrollY, !aa && (aa = requestAnimationFrame(() => {
      aa = 0;
      const b = ae();
      He(), Bt && Vr(), pt(b) && he();
    })));
  }
  let kn = null;
  function Ua() {
    const b = gn(s, ae(), ae() + window.innerHeight), R = [];
    if (b)
      for (const O of s.slice(b[0], b[1] + 1))
        for (let f = O.from; f < O.to; f++)
          R.push({ id: r[f].id, at: f, offset: O.top - ae() });
    return R;
  }
  function Gn() {
    if (kn?.y === window.scrollY) return [kn.anchor];
    const b = Ua(), R = b.filter((O) => O.offset >= n.offsetTop);
    return R.length ? R : b;
  }
  function Sn(b, R = null) {
    Ka(), za = Ze = null;
    const O = R ?? Ua(), f = !d && !b && m === k;
    k = m;
    for (const [me, Be] of Array.from(l))
      f && !Be.classList.contains("backed") ? ye.add(me) : ze(me, Be);
    s.length = 0, Ie(), u.length = 0, h = 0, C = 0, d?.spoil();
    const M = O.find((me) => me.offset >= n.offsetTop) ?? O[0];
    let j = kn && kn.y === window.scrollY ? kn.anchor : M;
    if (b) {
      b();
      const me = new Map(r.flatMap((Ne, $e) => (Ne.m ?? [Ne]).map((at) => [at.id, $e]))), Be = O.filter((Ne) => me.has(Ne.id)).map((Ne) => ({ ...Ne, at: me.get(Ne.id), by: Math.abs(me.get(Ne.id) - Ne.at) }));
      j = Be.reduce((Ne, $e) => $e.by < Ne.by ? $e : Ne, Be[0]);
    }
    ne(D);
    const ee = j && s.find((me) => me.to > j.at);
    ee && window.scrollY > 0 ? (window.scrollTo(0, ee.top + n.offsetTop - j.offset), kn = { anchor: j, y: window.scrollY }) : kn = null, He(!0);
    for (const me of ye) ze(me, l.get(me));
    a.laid?.(), pt() && he();
  }
  let Fe = null, za = null;
  const zo = () => Z && d !== null && ht(ae(), window.innerHeight);
  function Rs(b, R) {
    const O = b.rows.find((f) => f.to > R.at) ?? b.rows[b.rows.length - 1];
    return b.middle = R.at < 0 ? 0 : O.top + O.height / 2, b;
  }
  function qr(b) {
    const R = -ur(b), O = gn(b.rows, R, R + window.innerHeight) ?? [0, 0], { from: f } = b.rows[O[0]], { to: M } = b.rows[O[1]];
    return (j) => Ym(Ca(j).rows, f, M);
  }
  function Ca(b) {
    let R = Fe.views.get(b);
    if (R) return R;
    R = b === Fe.began ? { rows: s, packed: h } : { rows: [] }, R.packed ??= no(R.rows, r, 0, T, D, m, _, w, b);
    const O = R.rows[R.rows.length - 1];
    return Object.assign(R, { size: b, items: r, width: T, look: m, whole: O.top + O.height + tn }), Fe.views.set(b, Rs(R, Fe.anchor)), R;
  }
  function Ps() {
    const b = window.scrollY;
    if (!Fe && za?.y === b) return za.anchor;
    if (b <= 0) return { at: -1, y: n.offsetTop };
    const R = (n.offsetTop + window.innerHeight) / 2, [O] = gn(s, ae() + R, ae() + R), f = (j) => Math.abs(j.x + j.w / 2 - T / 2), { index: M } = Ma(s[O], r, T, m).reduce((j, ee) => f(ee) < f(j) ? ee : j);
    return { at: M, y: s[O].top + s[O].height / 2 - ae() };
  }
  function Co(b) {
    const R = performance.now();
    if (!Fe) {
      const O = Ps(), f = n.offsetTop;
      Fe = {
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
        then: R,
        head: f,
        foot: document.documentElement.scrollHeight - f - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(dr)
      }, Fe.a = Ca(E), clearTimeout(tt), clearTimeout(Ke), cancelAnimationFrame(be);
    }
    Fe.dragged = R - Fe.since < ec, Fe.since = R, S = b, E = Rr(b);
  }
  const ur = (b) => Hm({
    middle: b.middle,
    y: Fe.anchor.y,
    whole: b.whole,
    head: Fe.head,
    foot: D ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Yr(b) {
    const R = Fe.dragged && b - Fe.since < ec;
    let O = R ? S : E;
    if (Fe.b && !R) {
      const { a: { size: f }, b: { size: M } } = Fe;
      if (O > Math.min(f, M) && O < Math.max(f, M)) {
        const j = qr(Fe.a);
        O = Gi(j(E), j(f), j(M)) < 0.5 ? f : M;
      }
    }
    for (Object.assign(Fe, jm(Fe, O, Math.min(40, b - Fe.then), R), { then: b }); ; ) {
      if (!Fe.b) {
        const { size: M, a: j } = Fe;
        if (M === j.size) return 0;
        const ee = M > j.size ? Math.max(M, O) : Math.min(M, O), me = Ki(j.size, ee, R ? qr(j) : null);
        if (me === null) return 0;
        Fe.b = Ca(me);
      }
      const f = Gi(Fe.size, Fe.a.size, Fe.b.size);
      if (f > 0 && f < 1) return f;
      f >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function dr() {
    const b = performance.now(), R = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - Fe.y) > R) {
      Fe.anchor = Ps();
      for (const $e of Fe.views.values()) Rs($e, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else O !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (O - Fe.y) });
    Fe.y = O;
    const f = Yr(b), { a: M } = Fe, j = Fe.b ?? M, ee = [M, j].map(ur), me = ($e) => $e?.a === M && $e.b === j && $e.spans.every(([at, Ft], Kt) => -ee[Kt] >= at && R - ee[Kt] <= Ft);
    me(Fe.near) ? Fe.b && zs(R) : (Fe.near = me(Fe.ahead) ? Fe.ahead : Wa(M, j, R), Fe.ahead = null, fr(Fe.near, R), Ur());
    const { near: Be } = Fe, Ne = O - Fe.head;
    n.classList.add("zooming"), d.glide(Be, ee.map(($e, at) => $e + Be.down[at]), f, { width: T, top: Ne, vh: R }), Kr(ee, f, Ne), !Fe.b && Fe.size === E && b - Fe.since > n0 ? Cs() : Fe.frame = requestAnimationFrame(dr);
  }
  function Wa(b, R, O) {
    const f = O * 0.4, M = [b, R].map(ur).map((me) => [-me - f, O - me + f]), j = qm(b, R, M[0], M[1]), ee = Wr(R, 1, j);
    return b !== R && ee.push(...Wr(b, 0, j)), { a: b, b: R, near: j, items: r, look: m, down: M.map(([me]) => me), spans: M, signs: ee };
  }
  function fr(b, R) {
    const [{ down: O }, f] = [b, R / 2 + R * 0.4], M = [];
    for (const { index: j, a: ee, b: me } of b.near)
      yl(Math.max(ee.w, ee.h, me.w, me.h) * devicePixelRatio) && M.push({ s: r[j].s, away: Math.abs(me.y + me.h / 2 - O[1] - f) });
    Ze = null, d.want(M.sort((j, ee) => j.away - ee.away).map(({ s: j }) => j));
  }
  function zs(b) {
    if (Fe.ahead) return;
    const { a: R, b: O } = Fe, f = O.size > R.size ? 1 / 0 : 0;
    let M = !1;
    const j = qr(O), ee = Ki(O.size, f, (me) => Fe.views.has(me) ? j(me) : M ? f : (M = !0, j(me)));
    ee !== null && !M && (Fe.ahead = Wa(O, Ca(ee), b));
  }
  function Ur() {
    for (const { el: b } of Fe.signs) b.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: b }) => b));
  }
  function Wr(b, R, O) {
    const f = /* @__PURE__ */ new Map();
    for (const Be of O)
      (R ? Be.only >= 0 : Be.only < 0) && f.set(Be.index, Be);
    const M = [];
    if (!f.size) return M;
    const j = Math.max(...f.keys()), ee = Math.min(...f.keys()), me = b.rows.filter((Be) => Be.to > ee && Be.from <= j);
    for (const Be of me.flatMap((Ne) => Wo(Ne, r, T, m))) {
      const Ne = f.get(Be.at);
      if (!Ne) continue;
      const $e = a.makeHead();
      $e.classList.add("adrift"), pe($e, Be);
      const at = R ? Ne.b : Ne.a;
      M.push({ el: $e, box: Ne, right: Be.x - at.x, down: Be.top - at.top });
    }
    return M;
  }
  function Kr(b, R, O) {
    for (const { el: f, box: M, right: j, down: ee } of Fe.signs) {
      const me = M.a.top + b[0], Be = M.a.x + (M.b.x - M.a.x) * R + j, Ne = me + (M.b.top + b[1] - me) * R + ee + O;
      f.style.transform = "translate(" + Be.toFixed(2) + "px," + Ne.toFixed(2) + "px)", M.only && (f.style.opacity = Bm(M.only, R).toFixed(3));
    }
  }
  function Ka() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: b } of Fe.signs) b.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Cs() {
    const { a: b, anchor: R } = Fe, O = Math.round(Fe.head - ur(b));
    if (Ka(), b.rows !== s) {
      for (const [f, M] of Array.from(l)) ze(f, M);
      Ie(), u.length = 0, s.length = 0;
      for (const f of b.rows) {
        s.push(f);
        for (const M of Wo(f, r, T, m)) o.push(M);
      }
      h = b.packed, C = b.whole, ne(D);
    }
    if (kn = null, !Z) {
      we = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), fe = we = window.scrollY, Ae = performance.now(), Se = 0, za = { anchor: R, y: window.scrollY }, He(), a.laid?.(), pt() && he();
  }
  function Ga() {
    Fe && (Fe.a = Ca(E), Cs());
  }
  async function Os() {
    const b = ++I;
    N = !0, W({ loading: !0 });
    const R = () => {
      if (!a.readAhead) return r.length;
      const me = gn(s, ae(), ae() + window.innerHeight * (1 + Qo));
      return me ? s[me[1]].to : 0;
    }, O = [], f = /* @__PURE__ */ new Map(), M = () => {
      if (!ke || window.scrollY <= 0) return O.length >= R();
      const me = Gn(), Be = me.filter((Ne) => f.has(Ne.id)).map((Ne) => f.get(Ne.id));
      return Be.length * 2 > me.length && O.length >= Math.max(...Be) + 2 * Ua().length;
    };
    let j = null, ee = !1;
    try {
      do {
        const Be = await a.fetchPage(j);
        if (b !== I) return;
        for (const Ne of Be.photos) {
          if (ke) for (const $e of Ne.m ?? [Ne]) f.set($e.id, O.length);
          O.push(Ne);
        }
        j = Be.next, Ye(Be);
      } while (j !== null && !M());
      const me = ke ? Gn() : null;
      ke = !1, N = !1, L = j, D = j === null, Sn(() => {
        r.length = 0;
        for (const Be of O) r.push(Be);
      }, me);
    } catch (me) {
      ee = !0, b === I && W({ error: String(me) });
    } finally {
      b === I && (ee && (N = !1), W({ loading: !1, count: r.length, exhausted: D, total: q, tiles: P, stacked: z }), ee || Dt());
    }
  }
  function Gr() {
    if (!Z) return;
    const b = n.clientWidth;
    b === T || b <= 0 || (T = b, Sn());
  }
  let Ls = !1, Bt = null, fa = 0, zn = null, Oa = !1;
  function vr(b, R) {
    const O = n.getBoundingClientRect();
    return { x: b - O.left, y: R - O.top };
  }
  function Ns(b) {
    zn || (zn = document.createElement("div"), zn.className = "marquee", n.appendChild(zn)), zn.hidden = !1, zn.style.width = b.right - b.left + "px", zn.style.height = b.bottom - b.top + "px", zn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Vr() {
    if (!Bt) return;
    const { x: b, y: R } = vr(Bt.cx, Bt.cy);
    if (!Bt.live) {
      if (Math.abs(b - Bt.ax) < $i && Math.abs(R - Bt.ay) < $i) return;
      Bt.live = !0, a.sweepStart(Bt.index === null ? null : r[Bt.index], Bt.index);
    }
    const O = {
      left: Math.min(Bt.ax, b),
      right: Math.max(Bt.ax, b),
      top: Math.min(Bt.ay, R),
      bottom: Math.max(Bt.ay, R)
    };
    Ns(O), a.sweepMove(Ko(s, r, T, O, m).map((f) => r[f]));
  }
  function Is(b) {
    if (Ga(), Oa = !1, !Ls || b.button !== 0 || b.shiftKey) return;
    const { x: R, y: O } = vr(b.clientX, b.clientY), M = Ko(s, r, T, { left: R, top: O, right: R, bottom: O }, m);
    Bt = {
      ax: R,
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
    const R = Bt.live;
    Bt = null, zn && (zn.hidden = !0), R && (Oa = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Is);
  function Xr(b) {
    const R = b.target.closest(".tile");
    if (R || !d) return R;
    const { x: O, y: f } = vr(b.clientX, b.clientY), [M] = Ko(s, r, T, { left: O, top: f, right: O, bottom: f }, m);
    return M === void 0 ? null : (He(!0), l.get(M) ?? null);
  }
  function Ds(b) {
    if (Oa) {
      Oa = !1;
      return;
    }
    const R = b.target.closest(".day");
    if (R) {
      a.head(o[Number(R.dataset.head)], b);
      return;
    }
    const O = Xr(b);
    if (!O || !n.contains(O)) return;
    const f = Number(O.dataset.index), M = r[f];
    M && a.activate && a.activate(M, b, O, f);
  }
  n.addEventListener("click", Ds);
  let gr = null;
  const Oo = matchMedia("(prefers-reduced-motion: reduce)");
  function pr(b) {
    const R = Xt.get(b.target.closest(".tile"));
    for (const f of R?.cards ?? []) f.classList.remove("prompt");
    const O = b.type === "pointerover" && b.pointerType === "mouse" && !Oo.matches ? R?.deck : null;
    O !== gr && (gr?.open(!1), O?.open(!0), gr = O);
  }
  n.addEventListener("pointerover", pr), n.addEventListener("pointerleave", pr);
  const Fs = new MutationObserver(p.redraw);
  Fs.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Zr(b) {
    const R = a.menu && Xr(b);
    if (!R) return;
    const O = Number(R.dataset.index);
    r[O] && a.menu(r[O], b, R, O);
  }
  n.addEventListener("contextmenu", Zr), window.addEventListener("scroll", Pa, { passive: !0 });
  let Jr = 0;
  const Qr = new ResizeObserver(() => {
    clearTimeout(Jr), Jr = setTimeout(Gr, 100);
  });
  Qr.observe(n);
  const js = new IntersectionObserver(
    (b) => {
      Z && b.some((R) => R.isIntersecting) && he();
    },
    { rootMargin: "0px 0px " + Xi + "px 0px" }
  );
  js.observe(t);
  let Bs = 3, $r = 0;
  function es() {
    !a.readAhead || a.sparing || Bs-- <= 0 || (Ze = null, d = Am(n, {
      next: (b) => Z ? hn(b) : [],
      colour: oe,
      arrived: () => {
        d.freshen() && He();
      },
      idle: Nt,
      lost: () => {
        d = null, Ka(), Sn(), Dt(), $r = setTimeout(() => {
          es(), Dt();
        }, Jm);
      }
    }));
  }
  return T = n.clientWidth, he(), es(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, R = !1) {
      I++, ke = !1;
      for (const O of K?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: b, beside: R, pictures: [] }, N = !0, jt = xt();
        return;
      }
      N = !1, Wt(b, R), He(), he();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const R = typeof b == "number" ? b : null;
      R !== q && (q = R, re(), W({ total: q }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, R] of ot) a.fillHead(R, o[b], se(o[b].at));
      if (a.fill)
        for (const [b, R] of l)
          a.fill(R, r[b]), G(R);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, R = S, O = _, f = w) {
      K && (Object.assign(K, { order: O, beside: f }), [O, f] = [_, w]);
      const M = b === m && O === _ && f === w;
      if (!(M && R === S)) {
        if (M && (Fe || zo())) {
          Co(R);
          return;
        }
        m = b, S = R, E = Rr(R), _ = O, w = f, T = n.clientWidth, Sn(), Dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== Z && (Z = b, Ga(), clearTimeout(Ke), b && (window.scrollTo(0, we), Gr(), He(!0), J ? this.refresh() : pt() ? he() : Dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return J = !Z, J ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : jt = Os(), jt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ke = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: r[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const R = (f) => f.id === b || f.m?.some((M) => M.id === b);
      let O = 0;
      for (; ; ) {
        for (; O < r.length; O++) if (R(r[O])) return O;
        if (D) return -1;
        const f = r.length;
        if (await he(), r.length === f) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      Fe && (Ga(), He(!0));
      const R = l.get(b);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), t0));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (Ga(); b >= h && !D; ) {
        const M = h;
        if (await he(), h === M) break;
      }
      const R = s.find((M) => M.to > b);
      if (!R) return null;
      const O = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + R.top - O)), He(!0);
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
      const R = I, O = xa(r, b, _);
      let f = b;
      for (; f > 0 && xa(r, f - 1, _) === O; ) f--;
      for (; ; ) {
        const M = se(f), j = r.length;
        if (D || f + M.length < j - Kl) return { from: f, day: O, items: M };
        if (await he(), R !== I || r.length === j) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, R) {
      return r.slice(Math.min(b, R), Math.max(b, R) + 1);
    },
    destroy() {
      I++, Z = !1, n.removeEventListener("click", Ds), n.removeEventListener("pointerover", pr), n.removeEventListener("pointerleave", pr), Fs.disconnect(), p.destroy(), n.removeEventListener("contextmenu", Zr), clearTimeout(Ke), n.removeEventListener("pointerdown", Is), window.removeEventListener("pointermove", hr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), window.removeEventListener("scroll", Pa), Qr.disconnect(), js.disconnect(), clearTimeout(Jr), clearTimeout(tt), clearTimeout($r), cancelAnimationFrame(be), cancelAnimationFrame(F), Ka(), d?.destroy(), cancelAnimationFrame(fa), zn?.remove();
    }
  };
}
var g0 = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function rc(n, t) {
  kt(t, !0);
  let a = le(t, "key", 3, ""), r = le(t, "grouped", 3, ""), s = le(t, "total", 3, null), o = le(t, "triage", 3, !1), l = le(t, "look", 3, "plain"), i = le(t, "tall", 3, Hr), c = le(t, "active", 3, !0), u = le(t, "dated", 3, null), d = le(t, "dates", 3, "above"), p = le(t, "excludedDirs", 19, () => []), h = le(t, "selecting", 3, !1), m = le(t, "selectedKeys", 19, () => []), k = le(t, "onActivate", 3, () => {
  }), _ = le(t, "onMenu", 3, null), w = le(t, "onDay", 3, () => {
  }), S = le(t, "onOverride", 3, async () => null), E = le(t, "onExcludeFolder", 3, () => {
  }), C = le(t, "onState", 3, () => {
  }), L = le(t, "onSweepStart", 3, () => {
  }), q = le(t, "onSweepMove", 3, () => {
  }), P = le(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), N = /* @__PURE__ */ te(null), T = null, I = "", F = "";
  const W = /* @__PURE__ */ U(() => new Set(m())), Z = { null: "exclude", exclude: "include", include: "clear" };
  function we(Y) {
    const pe = Y.toLowerCase().startsWith(Ir.toLowerCase()) ? Y.slice(Ir.length + 1) : Y;
    return pe.length > 64 ? "…" + pe.slice(-64) : pe;
  }
  function $(Y) {
    const pe = document.createElement("div");
    pe.className = "tile-path", Y.appendChild(pe);
    const Ie = document.createElement("button");
    Ie.className = "chip", Ie.type = "button", Y.appendChild(Ie);
    const se = document.createElement("button");
    se.className = "dirchip", se.type = "button", se.textContent = "Exclude folder", Y.appendChild(se);
  }
  function J(Y, pe) {
    const Ie = Y.querySelector(".tile-path");
    Ie && (Ie.textContent = pe.p ? we(pe.p) : "");
    const se = Y.querySelector(".dirchip");
    if (se) {
      const ye = _u(pe.p ?? ""), Q = ye !== "" && Ul(p(), ye);
      se.hidden = ye === "", se.disabled = Q, se.dataset.state = Q ? "exclude" : "none", se.title = Q ? `Already excluded: ${ye}` : `Exclude everything in ${ye}, subfolders too`;
    }
    const ge = Y.querySelector(".chip");
    ge && (ge.dataset.state = pe.o || "none", ge.textContent = pe.o === "exclude" ? "Excluded" : pe.o === "include" ? "Kept" : "Exclude this file", ge.title = pe.o === "exclude" ? "You excluded this file. Click to keep it" : pe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const K = /* @__PURE__ */ U(() => d() === "off" ? null : u()), ke = /* @__PURE__ */ U(() => d() === "beside"), ne = em();
  let ce = !0, re = !1;
  function ae() {
    if (ce && e(z).clientWidth > 0) {
      const Y = Rr(i());
      ne.update(T.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), re, e(K), e(ke), Y), ce = !1;
    }
    return ne;
  }
  const Te = (Y) => c() ? ae().dayAt(Y) : void 0;
  let ze = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function xe() {
    ce = !0, e(K) && requestIdleCallback(() => {
      e(z) && e(K) && y(ze, ae() && re ? ne.months() : []);
    });
  }
  let Me = null;
  function Oe(Y) {
    const pe = Y.target.closest(".tile");
    if (!pe || Y.ctrlKey || Y.altKey || Y.metaKey) return;
    const Ie = Number(pe.dataset.index);
    if (Y.key === "Tab" && Y.shiftKey) {
      e(N).tabIndex = -1, setTimeout(() => e(N).tabIndex = 0);
      return;
    }
    if (Y.key === "Enter" || Y.key === " " && h()) {
      Y.preventDefault(), Y.repeat || k()(T.at(Ie).item, pe, Ie, Y.shiftKey);
      return;
    }
    const se = ae().step(Ie, Y.key, window.innerHeight - e(z).offsetTop, Me);
    se && (Y.preventDefault(), Me = se.goal, se.at !== Ie && Ge(se.at));
  }
  async function Ge(Y) {
    ve(Y), T.at(Y).tile || await T.walkTo(Y), T.focus(Y);
  }
  function ve(Y) {
    const { top: pe, height: Ie, lead: se } = ne.rowOf(Y), ge = pe - se, ye = Ie + se, Q = h() ? 78 : 14, be = ge + ye + e(z).offsetTop + Q - window.innerHeight;
    window.scrollY > ge ? window.scrollTo(0, ge) : window.scrollY < be && window.scrollTo(0, be);
  }
  function Re() {
    T.finishZoom();
    const Y = ae().firstBelow(window.scrollY);
    Y >= 0 && Ge(Y);
  }
  function ie(Y) {
    const pe = Y.target.closest(".tile"), Ie = pe && T.at(Number(pe.dataset.index)).item;
    if (!Ie) return;
    const se = Ie.d ? Sa(Ie.d) : "No date";
    pe.setAttribute("role", "button"), pe.setAttribute("aria-label", Ie.n > 1 ? `${se}, stack of ${Ie.n}` : se);
  }
  function _e() {
    e(N).tabIndex = 0, e(N).addEventListener("focus", Re), e(z).addEventListener("keydown", Oe), e(z).addEventListener("pointerdown", () => Me = null), e(z).addEventListener("focusin", ie);
  }
  function Ve(Y) {
    const pe = document.createElement("span");
    pe.className = "tick", Y.appendChild(pe);
  }
  function it(Y, pe) {
    Y.dataset.selected = e(W).has(_o(pe)) ? "on" : "off";
  }
  function Pe() {
    const Y = document.createElement("div");
    Y.className = "day", Y.setAttribute("role", "heading"), Y.setAttribute("aria-level", "2");
    const pe = document.createElement("button");
    pe.type = "button", pe.className = "day-name", pe.tabIndex = -1;
    const Ie = document.createElement("button");
    return Ie.type = "button", Ie.className = "day-all", Ie.tabIndex = -1, Y.append(pe, Ie), Y;
  }
  function Ee(Y, pe, Ie, se) {
    const ge = Uf(pe, Ie);
    Y.replaceChildren(...["date", "weekday", "month", "year"].map((ye) => {
      const Q = document.createElement("span");
      return Q.className = ye, Q.textContent = ge[ye], Q;
    })), Y.classList.toggle("first", Ie), Y.classList.toggle("leads", se);
  }
  function We(Y, { day: pe, month: Ie, w: se, beside: ge, leads: ye }, Q) {
    Y.classList.toggle("beside", ge === !0);
    const [be, tt] = Y.children;
    ge ? Ee(be, pe, Ie, ye) : be.replaceChildren(...Wf(pe, Ie, se).flatMap(([Ue, nt], Qe) => {
      const vt = document.createElement("strong");
      return vt.textContent = Ue, [Qe ? " · " : "", vt, nt && " " + nt];
    }));
    const st = pe ? Sa(pe) : "No date";
    be.title = h() || !pe ? "" : `See only ${st}`;
    const ct = h() ? Q.filter((Ue) => e(W).has(_o(Ue))).length : 0, He = ct ? ct === Q.length ? "all" : "some" : "none";
    tt.dataset.state = He, tt.title = He === "all" ? "Deselect the whole day" : "Select the whole day", tt.setAttribute("aria-label", `Select the whole day, ${st}`), tt.setAttribute("aria-pressed", He === "some" ? "mixed" : String(He === "all"));
  }
  cn(() => (T = h0(e(z), e(D), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: Hl,
    average: Nv,
    readAhead: !o(),
    sparing: sn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? $ : Ve,
    fill: o() ? J : it,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => e(K)),
    beside: en(() => e(ke)),
    makeHead: Pe,
    fillHead: We,
    head: ({ day: Y, at: pe }, Ie) => {
      Ie.target.closest(".day-all, .day-name") && w()(Y, pe);
    },
    laid: xe,
    menu: _() ? (Y, pe, Ie, se) => {
      pe.preventDefault(), _()(Y, Ie, se, pe.clientX, pe.clientY);
    } : null,
    onState: (Y) => {
      re = Y.exhausted ?? re, xe(), C()(Y);
    },
    sweepStart: (Y, pe) => L()(Y, pe),
    sweepMove: (Y) => q()(Y),
    sweepEnd: () => P()(),
    activate: async (Y, pe, Ie, se) => {
      if (pe.target.closest(".dirchip")) {
        E()(Y);
        return;
      }
      if (!pe.target.closest(".chip")) {
        k()(Y, Ie, se, pe.shiftKey);
        return;
      }
      const ge = Z[Y.o ?? "null"];
      Y.o = await S()(Y, ge), J(Ie, Y);
    }
  }), I = a(), F = r(), T.setSweeping(h()), T.setActive(c()), o() || _e(), () => T?.destroy())), Rt(() => {
    T?.setSweeping(h());
  }), Rt(() => {
    const Y = a(), pe = r(), Ie = s(), se = c(), ge = l(), ye = i(), Q = e(K), be = e(ke);
    T && (T.setActive(se), se && (ce = !0, Y !== I ? (I = Y, y(ze, []), T.setLook(ge, ye), T.reset(Q, be)) : (T.setLook(ge, ye, Q, be), pe !== F && T.regroup()), F = pe, Ie !== null && T.setTotal(Ie)));
  });
  function qe() {
    T?.finishZoom();
  }
  function Ze(Y) {
    return T?.walkTo(Y);
  }
  function et() {
    return T?.refresh();
  }
  function ft(Y) {
    return T?.at(Y);
  }
  function De(Y) {
    T?.focus(Y);
  }
  async function Ke(Y) {
    return await T?.indexOf(Y) ?? -1;
  }
  function ue(Y) {
    T?.flash(Y);
  }
  function fe(Y, pe) {
    return T?.itemsBetween(Y, pe) ?? [];
  }
  async function Ae(Y) {
    return await T?.dayAround(Y) ?? { from: Y, day: null, items: [] };
  }
  let Se = "";
  Rt(() => {
    const Y = p().join(`
`);
    !T || Y === Se || (Se = Y, T.refill());
  });
  let ut = null, lt = !1;
  Rt(() => {
    const Y = m(), pe = h();
    !T || Y === ut && pe === lt || (ut = Y, lt = pe, T.refill());
  });
  var _t = {
    finishZoom: qe,
    walkTo: Ze,
    refresh: et,
    tileAt: ft,
    focusTile: De,
    indexOf: Ke,
    flash: ue,
    itemsBetween: fe,
    dayAround: Ae
  }, G = g0();
  yt("resize", Gt, () => ce = !0);
  var oe = Je(G);
  {
    var Ce = (Y) => {
      {
        let pe = /* @__PURE__ */ U(() => !c());
        om(Y, {
          dayAt: Te,
          get months() {
            return e(ze);
          },
          get hidden() {
            return e(pe);
          }
        });
      }
    };
    V(oe, (Y) => {
      e(K) && Y(Ce);
    });
  }
  var Le = g(oe, 2);
  mn(Le, (Y) => y(N, Y), () => e(N));
  var ot = g(Le, 2);
  let dt;
  var je = v(ot);
  return mn(je, (Y) => y(D, Y), () => e(D)), mn(ot, (Y) => y(z, Y), () => e(z)), H(() => {
    de(Le, "hidden", !c()), dt = Xe(ot, 1, "canvas", null, dt, { selecting: h() }), de(ot, "hidden", !c());
  }), x(n, G), St(_t);
}
const Iu = "photos.stack", sc = { on: !0, level: null };
function p0(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...sc };
  }
  return t === null || typeof t != "object" ? { ...sc } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function m0() {
  return p0(localStorage.getItem(Iu));
}
function oc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Iu, JSON.stringify(a)), a;
}
function _0(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function lc(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var b0 = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), w0 = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), y0 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), x0 = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), k0 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), S0 = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), M0 = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), E0 = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), T0 = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function A0(n, t) {
  kt(t, !0);
  let a = le(t, "rows", 19, () => []), r = le(t, "rules", 19, () => []), s = le(t, "root", 3, null), o = le(t, "picked", 3, null), l = le(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(k) {
    const _ = t.screen.id === 0 && r().find((w) => w.predicate === k.key)?.term;
    return _ ? go(_) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : bu(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = Tn(), h = Je(p);
  {
    var m = (k) => {
      var _ = T0(), w = v(_), S = v(w), E = v(S);
      {
        var C = (N) => {
          var T = b0();
          x(N, T);
        };
        V(E, (N) => {
          e(i) && N(C);
        });
      }
      var L = g(E), q = v(L), P = g(L, 3);
      {
        var z = (N) => {
          var T = w0(), I = v(T);
          H(() => B(I, t.screen.heading[1])), x(N, T);
        };
        V(P, (N) => {
          t.screen.heading[1] && N(z);
        });
      }
      var D = g(w);
      mt(D, 21, a, Zn, (N, T, I) => {
        const F = /* @__PURE__ */ U(() => e(u).get(e(T).key));
        var W = E0();
        let Z;
        var we = v(W);
        {
          var $ = (ve) => {
            const Re = /* @__PURE__ */ U(() => l().has(e(T).key));
            var ie = x0(), _e = v(ie);
            let Ve;
            var it = v(_e);
            {
              var Pe = (Ee) => {
                var We = y0();
                x(Ee, We);
              };
              V(it, (Ee) => {
                e(Re) && Ee(Pe);
              });
            }
            H(
              (Ee) => {
                Ve = Xe(_e, 1, "check svelte-1v3p82v", null, Ve, { on: e(Re) }), de(_e, "aria-checked", e(Re)), de(_e, "aria-label", `Tick ${Ee ?? ""}`);
              },
              [() => c(e(T))]
            ), X("click", _e, (Ee) => {
              Ee.stopPropagation(), t.oncheck(e(T), I, Ee.shiftKey);
            }), x(ve, ie);
          };
          V(we, (ve) => {
            e(i) && ve($);
          });
        }
        var J = g(we), K = v(J), ke = v(K);
        {
          var ne = (ve) => {
            var Re = k0(), ie = v(Re);
            H(() => {
              de(Re, "aria-label", d[e(F)]), de(ie, "d", e(F) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(ve, Re);
          };
          V(ke, (ve) => {
            e(F) && ve(ne);
          });
        }
        var ce = g(K, 2);
        {
          var re = (ve) => {
            var Re = S0(), ie = v(Re);
            H(
              (_e) => {
                de(Re, "aria-pressed", o() === e(T).key), B(ie, _e);
              },
              [() => c(e(T))]
            ), x(ve, Re);
          }, ae = (ve) => {
            var Re = Ut();
            H((ie) => B(Re, ie), [() => c(e(T))]), x(ve, Re);
          };
          V(ce, (ve) => {
            t.screen.sheet !== !1 ? ve(re) : ve(ae, -1);
          });
        }
        var Te = g(J), ze = v(Te), xe = g(Te), Me = v(xe), Oe = g(xe);
        {
          var Ge = (ve) => {
            var Re = M0(), ie = v(Re);
            H(() => B(ie, e(T).detail ?? "")), x(ve, Re);
          };
          V(Oe, (ve) => {
            t.screen.heading[1] && ve(Ge);
          });
        }
        H(
          (ve, Re) => {
            Z = Xe(W, 1, "svelte-1v3p82v", null, Z, {
              picked: o() === e(T).key,
              clickable: t.screen.sheet !== !1
            }), Xe(K, 1, `mark ${e(F) ?? "" ?? ""}`, "svelte-1v3p82v"), de(K, "title", d[e(F)] ?? ""), B(ze, ve), B(Me, Re);
          },
          [() => gt(e(T).paths), () => In(e(T).bytes)]
        ), X("click", W, () => t.onpick(e(T))), x(N, W);
      }), H(() => B(q, t.screen.heading[0] ?? "")), x(k, _);
    };
    V(h, (k) => {
      a().length && k(m);
    });
  }
  x(n, p), St();
}
Pt(["click"]);
var R0 = /* @__PURE__ */ Rn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), P0 = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), z0 = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), C0 = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ic(n, t) {
  kt(t, !0);
  let a = le(t, "error", 3, !1), r = le(t, "action", 3, null), s = le(t, "onclose", 3, () => {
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
  var u = C0();
  let d;
  var p = v(u);
  {
    var h = (C) => {
      var L = R0();
      x(C, L);
    };
    V(p, (C) => {
      a() && C(h);
    });
  }
  var m = g(p, 2), k = v(m), _ = g(m, 2);
  {
    var w = (C) => {
      var L = P0(), q = v(L);
      H(() => B(q, r().label)), X("click", L, () => {
        r().run(), s()();
      }), x(C, L);
    };
    V(_, (C) => {
      r() && C(w);
    });
  }
  var S = g(_, 2);
  {
    var E = (C) => {
      var L = z0();
      X("click", L, () => s()()), x(C, L);
    };
    V(S, (C) => {
      a() && C(E);
    });
  }
  nn(u, (C) => an?.(C)), H(() => {
    d = Xe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), B(k, t.text);
  }), yt("pointerenter", u, i), yt("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ta(1, u, () => ho, () => ({ duration: 180 })), ta(2, u, () => ho, () => ({ duration: 120 })), x(n, u), St();
}
Pt(["focusin", "focusout", "click"]);
var O0 = /* @__PURE__ */ Rn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), L0 = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), N0 = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), I0 = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), D0 = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), F0 = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), j0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), B0 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), H0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), q0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Y0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function U0(n, t) {
  kt(t, !0);
  let a = le(t, "version", 3, 0), r = le(t, "excludedDirs", 19, () => []), s = le(t, "picked", 3, null), o = le(t, "busy", 3, !1), l = /* @__PURE__ */ te(At(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(At(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(At(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(At(/* @__PURE__ */ new Set()));
  async function d(S) {
    y(c, new Set(e(c)).add(S), !0);
    const E = await t.onload(S), C = new Map(e(l)), L = new Set(e(u));
    E ? (C.set(S, E), L.delete(S)) : L.add(S), y(l, C, !0), y(u, L, !0), y(c, new Set([...e(c)].filter((q) => q !== S)), !0);
  }
  function p(S) {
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
      h = S, e(i).has(t.root) || y(i, new Set(e(i)).add(t.root), !0);
      for (const E of e(i)) d(E);
    }
  });
  const m = /* @__PURE__ */ U(() => {
    const S = [], E = (P, z, D, N, T, I) => {
      const F = e(l).get(P), W = e(i).has(P);
      if (S.push({
        key: P,
        name: z,
        depth: D,
        paths: N,
        bytes: T,
        deeper: I,
        expanded: W,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: e(c).has(P),
        failed: e(u).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ul(r(), P)
      }), !(!W || !F))
        for (const Z of F.children)
          E(Z.path, Z.name, D + 1, Z.paths, Z.bytes, Z.deeper);
    }, C = e(l).get(t.root), L = C ? C.children.reduce((P, z) => P + z.paths, 0) + C.here.paths : 0, q = C ? C.children.reduce((P, z) => P + z.bytes, 0) + C.here.bytes : 0;
    return E(t.root, t.root, 0, L, q, !0), S;
  }), k = 8;
  var _ = Y0(), w = g(v(_), 2);
  mt(w, 17, () => e(m), (S) => S.key, (S, E) => {
    var C = q0(), L = Je(C);
    let q;
    var P = v(L);
    let z;
    var D = g(P, 2);
    {
      var N = (xe) => {
        var Me = L0(), Oe = v(Me);
        {
          var Ge = (Re) => {
            var ie = Ut("…");
            x(Re, ie);
          }, ve = (Re) => {
            var ie = O0(), _e = v(ie);
            H(() => de(_e, "d", e(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Re, ie);
          };
          V(Oe, (Re) => {
            e(E).loading ? Re(Ge) : Re(ve, -1);
          });
        }
        H(() => {
          de(Me, "aria-expanded", e(E).expanded), de(Me, "aria-label", `${e(E).expanded ? "Close" : "Open"} ${e(E).name ?? ""}`), de(Me, "title", e(E).expanded ? "Close" : "Open");
        }), X("click", Me, () => p(e(E).key)), x(xe, Me);
      }, T = (xe) => {
        var Me = N0();
        x(xe, Me);
      };
      V(D, (xe) => {
        e(E).deeper ? xe(N) : xe(T, -1);
      });
    }
    var I = g(D, 2);
    {
      var F = (xe) => {
        var Me = I0(), Oe = v(Me);
        H(() => B(Oe, e(E).key)), x(xe, Me);
      }, W = (xe) => {
        var Me = D0(), Oe = v(Me);
        H(() => {
          de(Me, "title", `Show the kept files in ${e(E).key ?? ""}`), B(Oe, e(E).name);
        }), X("click", Me, () => t.onpick(e(E))), x(xe, Me);
      };
      V(I, (xe) => {
        e(E).depth === 0 ? xe(F) : xe(W, -1);
      });
    }
    var Z = g(I, 2), we = v(Z), $ = g(Z, 2), J = v($), K = g($, 2), ke = v(K);
    {
      var ne = (xe) => {
        var Me = F0();
        H(() => {
          Me.disabled = o() || e(E).excluded, de(Me, "aria-label", `Exclude ${e(E).name ?? ""}`), de(Me, "title", e(E).excluded ? "Already excluded" : `Exclude everything in ${e(E).key}, subfolders included. Saved at once.`);
        }), X("click", Me, () => t.onexclude(e(E))), x(xe, Me);
      };
      V(ke, (xe) => {
        e(E).depth > 0 && xe(ne);
      });
    }
    var ce = g(L, 2);
    {
      var re = (xe) => {
        var Me = j0();
        let Oe;
        H((Ge) => Oe = Ot(Me, "", Oe, Ge), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
          })
        ]), x(xe, Me);
      }, ae = (xe) => {
        var Me = B0();
        let Oe;
        var Ge = v(Me);
        H(
          (ve, Re, ie) => {
            Oe = Ot(Me, "", Oe, ve), B(Ge, `${Re ?? ""} files directly inside · ${ie ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
            }),
            () => gt(e(E).here.paths),
            () => In(e(E).here.bytes)
          ]
        ), x(xe, Me);
      };
      V(ce, (xe) => {
        e(E).expanded && e(E).failed ? xe(re) : e(E).expanded && e(E).here && e(E).here.paths > 0 && xe(ae, 1);
      });
    }
    var Te = g(ce, 2);
    {
      var ze = (xe) => {
        var Me = H0();
        let Oe;
        H((Ge) => Oe = Ot(Me, "", Oe, Ge), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
          })
        ]), x(xe, Me);
      };
      V(Te, (xe) => {
        e(E).truncated && xe(ze);
      });
    }
    H(
      (xe, Me, Oe) => {
        q = Xe(L, 1, "row svelte-pucy57", null, q, {
          picked: s() === e(E).key,
          gone: e(E).excluded
        }), z = Ot(P, "", z, xe), B(we, Me), B(J, Oe);
      },
      [
        () => ({ width: `${Math.min(e(E).depth, k) * 11}px` }),
        () => gt(e(E).paths),
        () => In(e(E).bytes)
      ]
    ), x(S, C);
  }), x(n, _), St();
}
Pt(["click"]);
var W0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), K0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), G0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), V0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), X0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Z0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), J0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Q0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function $0(n, t) {
  kt(t, !0);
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
  let i = /* @__PURE__ */ te(At(Qf())), c = /* @__PURE__ */ te(!0), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(At(ql())), p = /* @__PURE__ */ te(At(window.innerWidth));
  const h = (F) => e(d) === "light" ? F.light : F.dark, m = (F) => F in Qa ? Qa : ya, k = (F) => `rgba(${F.r}, ${F.g}, ${F.b}, ${F.a})`, _ = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const F = localStorage.getItem(a);
    if (F)
      try {
        y(i, Bo(JSON.parse(F)), !0);
        return;
      } catch {
      }
    Dl();
  });
  function w(F) {
    y(i, Bo({ ...e(i), ...F }), !0), localStorage.setItem(a, JSON.stringify(e(i))), y(u, !1);
  }
  function S(F) {
    y(i, Bo(F), !0), localStorage.setItem(a, JSON.stringify(e(i))), y(u, !1);
  }
  function E(F) {
    w({ [F]: m(F)[F] });
  }
  function C() {
    y(d, Yl(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function L() {
    await navigator.clipboard.writeText(e(_)), y(u, !0);
  }
  var q = Q0();
  let P;
  var z = v(q), D = g(v(z), 4), N = v(D), T = g(z, 2);
  {
    var I = (F) => {
      var W = J0();
      {
        const Ve = (Pe, Ee = Ct, We = Ct, qe = Ct) => {
          var Ze = W0();
          let et;
          H(() => {
            et = Xe(Ze, 1, "undo svelte-1hh0fwb", null, et, { idle: !We() }), de(Ze, "aria-label", `Reset ${Ee() ?? ""}`);
          }), X("click", Ze, function(...ft) {
            qe()?.apply(this, ft);
          }), x(Pe, Ze);
        };
        var Z = g(v(W), 2);
        mt(Z, 17, () => r, Zn, (Pe, Ee) => {
          var We = G0(), qe = v(We), Ze = v(qe), et = g(qe, 2), ft = v(et), De = g(et, 2);
          mt(De, 17, () => e(Ee).rows, Zn, (Ke, ue) => {
            var fe = /* @__PURE__ */ U(() => nr(e(ue), 5));
            let Ae = () => e(fe)[0], Se = () => e(fe)[1], ut = () => e(fe)[2], lt = () => e(fe)[3], _t = () => e(fe)[4];
            const G = /* @__PURE__ */ U(() => e(i)[Ae()] !== m(Ae())[Ae()]), oe = /* @__PURE__ */ U(() => typeof lt() == "function" ? lt()(e(p)) : lt());
            var Ce = K0();
            let Le;
            var ot = v(Ce), dt = v(ot), je = g(ot, 2), Y = g(je, 2), pe = g(Y, 2);
            Ve(pe, Se, () => e(G), () => () => E(Ae())), H(() => {
              Le = Xe(Ce, 1, "row svelte-1hh0fwb", null, Le, { moved: e(G) }), B(dt, Se()), de(je, "min", ut()), de(je, "max", e(oe)), de(je, "step", _t()), de(je, "aria-label", Se()), wa(je, e(i)[Ae()]), de(Y, "min", ut()), de(Y, "max", e(oe)), de(Y, "step", _t()), de(Y, "aria-label", `${Se() ?? ""} value`), wa(Y, e(i)[Ae()]);
            }), X("input", je, (Ie) => w({ [Ae()]: Number(Ie.currentTarget.value) })), X("input", Y, (Ie) => w({ [Ae()]: Number(Ie.currentTarget.value) })), x(Ke, Ce);
          }), H(() => {
            B(Ze, e(Ee).title), B(ft, e(Ee).note);
          }), x(Pe, We);
        });
        var we = g(Z, 2), $ = v(we), J = g(we, 2), K = v(J), ke = g(J, 2);
        mt(ke, 17, () => Jf, Zn, (Pe, Ee) => {
          const We = /* @__PURE__ */ U(() => h(e(Ee))), qe = /* @__PURE__ */ U(() => e(i)[e(We)]), Ze = /* @__PURE__ */ U(() => e(Ee).base[e(We)]);
          var et = X0(), ft = v(et), De = v(ft), Ke = g(De), ue = v(Ke), fe = g(ft, 2), Ae = v(fe), Se = g(fe, 2);
          mt(Se, 17, () => o, Zn, (G, oe) => {
            var Ce = /* @__PURE__ */ U(() => nr(e(oe), 3));
            let Le = () => e(Ce)[0], ot = () => e(Ce)[1], dt = () => e(Ce)[2];
            const je = /* @__PURE__ */ U(() => e(qe)[Le()] !== e(Ze)[Le()]);
            var Y = V0();
            let pe;
            var Ie = v(Y), se = v(Ie), ge = g(Ie, 2), ye = g(ge, 2), Q = g(ye, 2);
            Ve(Q, ot, () => e(je), () => () => w({
              [e(We)]: { ...e(qe), [Le()]: e(Ze)[Le()] }
            })), H(() => {
              pe = Xe(Y, 1, "row svelte-1hh0fwb", null, pe, { moved: e(je) }), B(se, ot()), de(ge, "max", dt()), de(ge, "step", dt() === 1 ? 0.01 : 1), de(ge, "aria-label", `${e(d) ?? ""} ${s[e(Ee).dark].title ?? ""} ${ot() ?? ""}`), wa(ge, e(qe)[Le()]), de(ye, "max", dt()), de(ye, "step", dt() === 1 ? 0.01 : 1), de(ye, "aria-label", `${e(d) ?? ""} ${s[e(Ee).dark].title ?? ""} ${ot() ?? ""} value`), wa(ye, e(qe)[Le()]);
            }), X("input", ge, (be) => w({
              [e(We)]: {
                ...e(qe),
                [Le()]: Number(be.currentTarget.value)
              }
            })), X("input", ye, (be) => w({
              [e(We)]: {
                ...e(qe),
                [Le()]: Number(be.currentTarget.value)
              }
            })), x(G, Y);
          });
          var ut = g(Se, 2);
          let lt;
          var _t = v(ut);
          H(
            (G, oe) => {
              B(De, `${s[e(Ee).dark].title ?? ""} `), B(ue, e(d)), B(Ae, s[e(Ee).dark].note), lt = Ot(ut, "", lt, G), B(_t, oe);
            },
            [
              () => ({ background: k(e(qe)) }),
              () => k(e(qe))
            ]
          ), x(Pe, et);
        });
        var ne = g(ke, 2), ce = g(v(ne), 4);
        let it;
        var re = v(ce), ae = v(re), Te = g(re, 2);
        Ve(Te, () => "Blur at the edge", () => e(i).blurEdge !== Qa.blurEdge, () => () => E("blurEdge"));
        var ze = g(ne, 2), xe = g(v(ze), 4);
        mt(xe, 21, () => l, Zn, (Pe, Ee) => {
          var We = /* @__PURE__ */ U(() => nr(e(Ee), 2));
          let qe = () => e(We)[0], Ze = () => e(We)[1];
          var et = Z0(), ft = v(et), De = v(ft), Ke = g(ft);
          H(() => {
            B(De, qe()), B(Ke, ` — ${Ze() ?? ""}`);
          }), x(Pe, et);
        });
        var Me = g(ze, 2), Oe = g(v(Me), 4), Ge = v(Oe), ve = g(Ge, 2), Re = g(ve, 2), ie = v(Re), _e = g(Oe, 2);
        H(() => {
          B($, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(K, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), it = Xe(ce, 1, "row toggle svelte-1hh0fwb", null, it, { moved: e(i).blurEdge !== Qa.blurEdge }), Rf(ae, e(i).blurEdge), B(ie, e(u) ? "Copied" : "Copy"), wa(_e, e(_));
        }), X("click", J, C), X("change", ae, (Pe) => w({ blurEdge: Pe.currentTarget.checked })), X("click", Ge, () => S(ya)), X("click", ve, () => S(Qa)), X("click", Re, L);
      }
      x(F, W);
    };
    V(T, (F) => {
      e(c) && F(I);
    });
  }
  H(() => {
    P = Xe(q, 1, "tuner svelte-1hh0fwb", null, P, { folded: !e(c) }), de(D, "title", e(c) ? "Fold away" : "Open"), B(N, e(c) ? "–" : "+");
  }), ou("innerWidth", (F) => y(p, F, !0)), X("click", D, () => y(c, !e(c))), x(n, q), St();
}
Pt(["click", "input", "change"]);
function $o(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var e_ = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), t_ = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), n_ = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), a_ = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), r_ = /* @__PURE__ */ A("<h2> </h2>"), s_ = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), o_ = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), l_ = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), i_ = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), c_ = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), u_ = /* @__PURE__ */ A("<!> <!> <!>", 1), d_ = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), f_ = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), v_ = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), h_ = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), g_ = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), p_ = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), m_ = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), __ = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), b_ = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), w_ = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), y_ = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), x_ = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), k_ = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function S_(n, t) {
  kt(t, !0);
  const a = location.pathname === "/tune", r = new qh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? Xp : pp);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(At([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(At(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ te(null), m = /* @__PURE__ */ te(null), k = /* @__PURE__ */ te(null), _ = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), S = /* @__PURE__ */ te(!1), E = /* @__PURE__ */ te(!1), C = /* @__PURE__ */ te(!1), L = /* @__PURE__ */ te(!1), q = /* @__PURE__ */ te(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ te(null), z = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), N = /* @__PURE__ */ te(0);
  function T() {
    const f = new URLSearchParams(location.search).get("person");
    return !f || !/^[1-9][0-9]*$/.test(f) ? {} : (history.replaceState(null, "", location.pathname), { person: [f] });
  }
  let I = /* @__PURE__ */ te(null), F = /* @__PURE__ */ te(At(T())), W = /* @__PURE__ */ te("newest");
  const Z = /* @__PURE__ */ U(() => e(W) === "newest" || e(W) === "oldest");
  let we = /* @__PURE__ */ te(At(
    dg()
    // how much each style counts in Best photos, remembered too
  ));
  const $ = /* @__PURE__ */ U(() => e(I)?.mix?.sorts.includes(e(W)) ? e(I).mix.groups : null);
  let J = /* @__PURE__ */ te(At(
    Kf()
    // "above" their days, "beside" them, or "off"
  )), K = /* @__PURE__ */ te(At(m0())), ke = /* @__PURE__ */ te(At(
    Ug()
    // how large the photographs are drawn, remembered too
  )), ne = /* @__PURE__ */ te(null), ce = /* @__PURE__ */ te(null), re = /* @__PURE__ */ te(null), ae = /* @__PURE__ */ te(null), Te = /* @__PURE__ */ te(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ze = /* @__PURE__ */ U(() => e(re) ? e(ae) : e(ce)), xe = /* @__PURE__ */ U(() => e(re) ? e(Te) : e(q)), Me = /* @__PURE__ */ U(() => e(o) === "grid" && !e(re) && e(q).total === null ? e(z) : null);
  let Oe = /* @__PURE__ */ te(null), Ge = /* @__PURE__ */ te(!1), ve = /* @__PURE__ */ te(At([])), Re = /* @__PURE__ */ te(null), ie = null;
  const _e = /* @__PURE__ */ U(() => xi[e(l)]), Ve = /* @__PURE__ */ U(() => e(_e).table !== !1), it = /* @__PURE__ */ U(() => e(Ve) || e(_e).tree === !0), Pe = /* @__PURE__ */ U(() => e(_e).sheet !== !1 && (e(d) !== null || !e(it))), Ee = /* @__PURE__ */ U(() => ({
    sort: e(W),
    ...e($) && { mix: cg(ig(e(we), e($))) },
    ...Object.fromEntries(Object.entries(e(F)).filter(([, f]) => f.length > 0))
  })), We = /* @__PURE__ */ U(() => ({ ...e(Ee), ...lc(e(K)) })), qe = /* @__PURE__ */ U(() => e(F).kind?.length ? { kind: e(F).kind } : {}), Ze = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(re)?.day, ...e(qe) })), et = /* @__PURE__ */ U(() => ({ ...e(Ze), ...lc(e(K)) })), ft = /* @__PURE__ */ U(() => e(K).on ? "deck" : "plain"), De = /* @__PURE__ */ U(() => e(ve).map((f) => f.key)), Ke = /* @__PURE__ */ U(() => J1(e(ve))), ue = /* @__PURE__ */ U(() => Ou(e(K)));
  Rt(() => {
    e(ue), en(() => {
      y(ve, [], !0), e(
        D
        // it would bring back stacks that are gone
      )?.undo && y(D, null);
    });
  }), Rt(() => {
    e(We), en(() => {
      y(Re, null);
    });
  });
  const fe = (f) => e(o) === "grid" ? `grid:${JSON.stringify(f)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ U(() => fe(e(Ee))), Se = /* @__PURE__ */ U(() => fe(e(We))), ut = /* @__PURE__ */ U(() => e(_e).rule === !1 || e(p).size === 0 ? [] : e(c).filter((f) => e(p).has(f.key)).map((f) => e(_e).toRule(f, e(i))).filter((f) => f && bu(e(m)?.rules ?? [], f) !== "exclude")), lt = /* @__PURE__ */ U(() => (e(m)?.rules ?? []).filter((f) => f.decision === "exclude" && f.term?.column === "dir_under").map((f) => String(f.term.value).replace(/[\\/]+$/, "").toLowerCase())), _t = Ff();
  function G(f, M = null) {
    const { text: j, again: ee, soon: me } = Qp(f, sn);
    if (sn && M && ee && e(o) === "grid" && !e(re) && e(q).total === null) {
      const Ne = String(f).includes("/api/") ? "Your photos did not load" : j;
      y(
        z,
        {
          text: Ne,
          soon: me,
          retries: new Set(e(z)?.retries).add(M)
        },
        !0
      );
      return;
    }
    const Be = new Set(e(P)?.retries);
    M && ee && Be.add(M), y(P, { text: j, retries: Be }, !0);
  }
  function oe() {
    const { retries: f } = e(P);
    y(P, null);
    for (const M of f) M();
  }
  function Ce() {
    for (const f of e(z).retries) f();
  }
  Rt(() => {
    if (!e(Me)?.soon) return;
    const f = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(f);
  });
  async function Le(f, M = null) {
    try {
      return e(P)?.retries.size || y(P, null), await f();
    } catch (j) {
      return G(j, M), null;
    }
  }
  function ot(f, { undo: M = null } = {}) {
    y(D, { text: f, undo: M }, !0);
  }
  const dt = () => e(ze)?.refresh();
  async function je(f) {
    const M = await f;
    return e(P)?.retries.has(dt) && y(P, null), M;
  }
  function Y({ error: f, ...M }) {
    return f && G(f, dt), M;
  }
  const pe = iu(
    () => {
      y(E, !0), Le(async () => {
        const f = e(d), M = f?.at === "end" || f?.at === void 0 ? void 0 : 0, { stale: j, value: ee } = await _t(() => Lt.counts(f, M));
        j || (y(m, ee, !0), y(k, f, !0));
      }).finally(() => {
        y(E, !1);
      });
    },
    220
  );
  async function Ie() {
    y(_, "loading");
    const f = await Le(() => Lt.files());
    y(_, f, !0), y(S, !1), y(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function se(f = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      y(c, [], !0);
      return;
    }
    y(L, !0);
    const M = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    f && (M.live = "1");
    const j = await Le(() => Lt.screen(e(_e).name, M));
    y(c, j?.rows ?? [], !0), y(L, !1);
  }
  let ge = !1;
  Rt(() => {
    e(l), e(o), en(() => {
      y(u, null), y(d, null), y(i, null), st(), e(o) === "triage" && (se(), pe.now(), ge || (ge = !0, Ie()));
    });
  }), Rt(() => {
    e(i), en(() => {
      e(o) === "triage" && (st(), se());
    });
  });
  async function ye() {
    await Le(
      async () => {
        y(I, await Lt.facets(), !0);
      },
      ye
    );
  }
  cn(ye), Rt(() => {
    if (!e(I)) return;
    const f = e(I).stacking?.levels ?? [];
    en(() => {
      const M = _0(e(K), f);
      M !== e(K) && y(K, oc(M), !0);
    });
  });
  function Q(f, M) {
    y(F, { ...e(F), [f]: M }, !0);
  }
  function be(f) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        y(u, f.key, !0), y(
          d,
          {
            ...e(_e).toRule(f, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, f.key, !0), pe();
        return;
      }
      y(u, f.key, !0), y(
        d,
        {
          ...e(_e).toRule(f, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), pe();
    }
  }
  function tt(f, M, j) {
    const ee = new Set(e(p)), me = !ee.has(f.key), Be = j && e(h) !== null ? e(c).findIndex((at) => at.key === e(h)) : -1, [Ne, $e] = Be < 0 ? [M, M] : Be < M ? [Be, M] : [M, Be];
    for (let at = Ne; at <= $e; at++)
      me ? ee.add(e(c)[at].key) : ee.delete(e(c)[at].key);
    y(p, ee, !0), y(h, f.key, !0);
  }
  function st() {
    y(p, /* @__PURE__ */ new Set(), !0), y(h, null);
  }
  function ct(f) {
    y(d, f, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), pe();
  }
  function He(f = !1) {
    y(d, null), y(u, null), f && y(i, null), pe.now();
  }
  async function Ue() {
    y(
      S,
      !0
      // the distinct-content number now says so on its face
    ), Ic(N), await se(), pe.now();
  }
  async function nt() {
    if (!e(d)) return;
    y(C, !0);
    const f = e(d).at === "end" ? void 0 : 0, M = await Le(() => Lt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      f
    ));
    y(C, !1), M && (y(d, null), y(u, null), await Ue());
  }
  async function Qe() {
    const f = e(ut);
    if (!f.length) {
      st();
      return;
    }
    y(C, !0);
    for (const M of f)
      if (!await Le(() => Lt.addRule({
        column: M.column,
        op: M.op,
        value: M.value,
        decision: "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    y(C, !1), st(), y(d, null), y(u, null), await Ue();
  }
  async function vt(f) {
    if (!f || Ul(e(lt), f)) return;
    y(C, !0);
    const M = await Le(() => Lt.addRule({
      column: "dir_under",
      op: "=",
      value: f,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    y(C, !1), M && await Ue();
  }
  const bt = (f) => vt(_u(f.p ?? "")), ht = (f) => vt(f.key);
  async function pt(f) {
    y(C, !0), await Le(() => Lt.deleteRule(f.id)), y(C, !1), await Ue();
  }
  async function It(f, M) {
    y(C, !0), await Le(() => Lt.moveRule(f.id, M)), y(C, !1), await Ue();
  }
  async function Dt() {
    await Le(async () => {
      y(I, await Lt.facets(), !0);
    });
  }
  async function Nt(f, M) {
    const j = await Le(() => Lt.override(f.s, M));
    return j ? (y(S, !0), pe(), j.decision) : f.o ?? null;
  }
  async function jt(f) {
    if (e(o) !== "grid") return Lt.page(e(d), f);
    const M = e(Se), j = f ? 1e3 : 200, ee = await je(Lt.photos({ limit: j, ...e(We), ...f || {} }));
    return e(ve).length && M === e(Se) && y(ve, X1(e(ve), ee.photos.map(wr)), !0), ee;
  }
  const he = (f) => f.m ?? [{ id: f.id, s: f.s, w: f.w, h: f.h }];
  function Ye(f, M, j, ee = !1) {
    if (e(o) === "grid") {
      if (e(Ge) && !e(re)) {
        if (ee && e(Re) !== null) {
          const me = e(ce)?.itemsBetween(e(Re), j) ?? [];
          y(ve, Vo(e(ve), me.map(wr), !xt(f)), !0);
        } else
          y(ve, Ii(e(ve), wr(f)), !0);
        y(Re, j, !0);
        return;
      }
      rt(f, M, j);
      return;
    }
    Le(() => Lt.revealOrigin(f.id));
  }
  function rt(f, M, j) {
    y(
      ne,
      {
        name: f.k ?? null,
        frames: he(f),
        cover: f.id,
        origin: M && f0(M),
        prints: M ? v0(M) : /* @__PURE__ */ new Map(),
        at: j,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const xt = (f) => e(ve).some((M) => M.key === _o(f));
  function Vt(f, M) {
    ie = {
      from: e(ve),
      adding: f === null || !xt(f)
    }, M !== null && y(Re, M, !0);
  }
  function Wt(f) {
    y(ve, Vo(ie.from, f.map(wr), ie.adding), !0);
  }
  function Ht() {
    ie = null;
  }
  function qt() {
    y(ve, [], !0), y(Re, null);
  }
  function vn() {
    const f = e(ve);
    qt(), !(f.length < 2) && ot("Selection cleared", {
      undo: () => {
        y(Ge, !0), y(ve, f, !0);
      }
    });
  }
  function Pn(f, M) {
    y(Ge, !0), y(ve, Ii(e(ve), wr(f)), !0), y(Re, M, !0);
  }
  async function Kn(f, M = !1) {
    const j = e(Se), { from: ee, items: me } = await e(ce)?.dayAround(f) ?? { from: f, items: [] };
    !me.length || j !== e(Se) || (y(Ge, !0), y(ve, Vo(e(ve), me.map(wr), M || !me.every(xt)), !0), y(Re, ee, !0));
  }
  function _n(f, M) {
    e(Ge) ? Kn(M) : f && fr({ day: f }, M);
  }
  const hn = /* @__PURE__ */ U(() => e(ne) !== null && $o(e(ne).at, -1, e(xe).count, e(xe).exhausted) !== null), na = /* @__PURE__ */ U(() => e(ne) !== null && $o(e(ne).at, 1, e(xe).count, e(xe).exhausted) !== null), aa = 120;
  let Pa = !1, kn = 0;
  async function Ua(f, M = !1) {
    const j = performance.now();
    if (!e(ne) || Pa || M && j - kn < aa) return;
    const ee = $o(e(ne).at, f, e(xe).count, e(xe).exhausted);
    if (ee !== null) {
      kn = j, Pa = !0;
      try {
        const me = await e(ze)?.walkTo(ee);
        if (!me || !e(ne)) return;
        rt(me.item, me.tile, ee), e(ne).still = !0;
      } finally {
        Pa = !1;
      }
    }
  }
  Rt(() => {
    const f = e(ne)?.at;
    if (f === void 0 || sn && !e(ne).still) return;
    const M = setTimeout(
      () => {
        for (const j of [f + 1, f - 1]) {
          const ee = j >= 0 && j < e(xe).count ? e(ze)?.tileAt(j)?.item : null;
          ee && !(sn && ee.m) && (new Image().src = uo(ee.s));
        }
      },
      200
    );
    return () => clearTimeout(M);
  });
  async function Gn() {
    const f = e(ne)?.at ?? null;
    y(ne, null), await qa(), f !== null && e(ze)?.focusTile(f);
  }
  function Sn(f) {
    Le(() => Lt.revealPhoto(f.id));
  }
  let Fe = /* @__PURE__ */ te(!1);
  async function za(f) {
    if (e(Fe)) return !1;
    y(Fe, !0);
    try {
      return await Le(async () => (await Lt.fixStack(f), !0)) ? (e(
        re
        // hidden, so it waits until it is shown
      ) && e(ce)?.refresh(), await e(ze)?.refresh(), !0) : !1;
    } finally {
      y(Fe, !1);
    }
  }
  async function zo(f, M) {
    const { frames: j, cover: ee, taken: me } = e(ne), Be = f === "cover" ? a1(j, M) : f === "remove" ? r1(M) : s1(j, me);
    if (!await za(Be) || (ot(f === "reset" && j.length === 1 ? "Put back in its stack" : Rs[f]), !e(ne))) return;
    const Ne = f === "remove" ? j.filter((wt) => wt.id !== M.id) : j, $e = f === "cover" ? M : Ne.find((wt) => wt.id === ee) ?? Ne[0], at = await e(ze)?.indexOf($e.id) ?? -1;
    if (!e(ne)) return;
    if (at < 0) {
      y(ne, null);
      return;
    }
    const { item: Ft, tile: Kt } = e(ze).tileAt(at);
    rt(Ft, Kt, at), e(ne).still = !0, e(ne).taken = f === "remove" ? [...me, M.s] : f === "reset" ? [] : me;
  }
  const Rs = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function qr() {
    const [f] = e(ve)[0].ids, { photos: M } = e(Ke);
    if (!await za(n1(e(ve)))) return;
    qt(), ot(`Stacked ${gt(M)} photos`);
    const j = await e(ce)?.indexOf(f) ?? -1;
    j >= 0 && e(ce).flash(j);
  }
  function Ca(f, M, j, ee, me) {
    y(Oe, { item: f, tile: M, at: j, x: ee, y: me }, !0);
  }
  function Ps() {
    const f = e(Oe)?.at ?? null;
    y(Oe, null), f !== null && e(ze)?.focusTile(f);
  }
  function Co({ item: f, tile: M, at: j }) {
    return [
      {
        label: f.m?.length > 1 ? "Open stack" : "Open",
        run: () => rt(f, M, j)
      },
      ...e(re) ? [] : [
        {
          label: "Same day",
          run: () => fr({ photo: f.id }, j)
        }
      ],
      ...sn ? [] : [{ label: "Show in folder", run: () => Sn(f) }],
      ...e(re) ? [] : [
        {
          label: xt(f) ? "Deselect" : "Select",
          run: () => Pn(f, j)
        }
      ],
      ...e(Ge) && !e(re) && e(Z) && e(J) !== "off" ? [{ label: "Select whole day", run: () => Kn(j, !0) }] : []
    ];
  }
  const ur = (f) => Lt.day({ photo: f, ...e(qe) }).catch(() => null), Yr = (f) => location.pathname + (f ? `?day=${f}` : "");
  async function dr(f, M) {
    const j = await Le(() => Lt.day({ ...f, ...e(qe) }), M);
    return j && !j.day && ot("That photo has no date, so it is not in any day"), j?.day ? j : null;
  }
  let Wa = null;
  async function fr(f, M) {
    const j = await dr(f, () => fr(f, M));
    if (!j || e(re)) return;
    const ee = f.photo ?? null;
    y(ne, null), Wa = M, e(
      ce
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ee, entered: !0 }, "", Yr(j.day)), y(re, { ...j, photo: ee }, !0);
  }
  async function zs(f) {
    const M = await dr({ day: f }, () => zs(f));
    !M || !e(re) || (history.replaceState({ ...history.state, photo: null }, "", Yr(M.day)), y(re, { ...M, photo: null }, !0));
  }
  function Ur() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Yr(null)), Wr();
  }
  async function Wr() {
    y(ne, null), y(Oe, null), e(re) && (y(re, null), await qa(), Wa !== null && e(ce)?.flash(Wa), Wa = null);
  }
  async function Kr() {
    const f = new URLSearchParams(location.search).get("day"), M = f ? await dr({ day: f }, Kr) : null;
    if (!M) {
      Wr();
      return;
    }
    y(ne, null), y(Oe, null), y(re, { ...M, photo: history.state?.photo ?? null }, !0);
  }
  cn(Kr), Rt(() => {
    const f = e(re)?.photo, M = e(ae);
    !f || !M || en(async () => {
      const j = await M.indexOf(f);
      j < 0 || e(re)?.photo !== f || (await M.walkTo(j), M.flash(j));
    });
  });
  const Ka = (f) => je(Lt.photos({ limit: 500, ...e(et), ...f || {} }));
  async function Cs() {
    const { photos: f } = e(Ke);
    try {
      await navigator.clipboard.writeText($1(
        {
          stacking: e(K),
          sort: e(W),
          filters: e(F)
        },
        e(ve)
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
    f.key !== "Escape" || e(o) !== "grid" || e(ne) || e(Oe) || document.querySelector(".popover") || (e(re) ? Ur() : e(ve).length ? vn() : y(Ge, !1));
  }
  Rt(() => {
    document.title = e(re) ? `${Sa(e(re).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Os = k_();
  yt("popstate", Gt, Kr), yt("keydown", Gt, Ga, !0);
  var Gr = Je(Os);
  {
    var Ls = (f) => {
      var M = n_(), j = v(M);
      {
        var ee = (Ne) => {
          var $e = e_();
          x(Ne, $e);
        }, me = (Ne) => {
          var $e = t_(), at = Je($e), Ft = v(at), Kt = g(at, 2);
          H(() => B(Ft, e(Me).text)), X("click", Kt, Ce), x(Ne, $e);
        };
        V(j, (Ne) => {
          e(Me).soon ? Ne(ee) : Ne(me, -1);
        });
      }
      var Be = g(j, 2);
      X("click", Be, () => Le(Lt.signOut)), x(f, M);
    }, Bt = (f) => {
      var M = Tn(), j = Je(M);
      {
        let ee = /* @__PURE__ */ U(() => e(Z) ? e(J) : null), me = /* @__PURE__ */ U(() => !sn && e(K).on && e(ve).length > 1 ? qr : null), Be = /* @__PURE__ */ U(() => sn ? () => Le(Lt.signOut) : null);
        mf(j, () => e(s), (Ne, $e) => {
          $e(Ne, {
            get facets() {
              return e(I);
            },
            get filters() {
              return e(F);
            },
            get sort() {
              return e(W);
            },
            get dates() {
              return e(ee);
            },
            get stacking() {
              return e(K);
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
              return e(re);
            },
            onday: zs,
            onleaveday: Ur,
            get selecting() {
              return e(Ge);
            },
            get selectedTally() {
              return e(Ke);
            },
            onfilter: Q,
            onsort: (at) => y(W, at, !0),
            get mixes() {
              return e($);
            },
            get mix() {
              return e(we);
            },
            onmix: (at) => y(we, fg(at), !0),
            ondates: (at) => y(J, Gf(at), !0),
            onstack: (at) => y(K, oc(at), !0),
            get size() {
              return e(ke);
            },
            onzoom: (at) => y(ke, Wg(at), !0),
            onclear: () => y(F, {}, !0),
            onselecting: (at) => {
              y(Ge, at, !0), at || vn();
            },
            oncopy: Cs,
            get onstackthese() {
              return e(me);
            },
            get fixing() {
              return e(Fe);
            },
            ondeselect: vn,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return e(Be);
            }
          });
        });
      }
      x(f, M);
    };
    V(Gr, (f) => {
      e(Me) ? f(Ls) : e(o) === "grid" && f(Bt, 1);
    });
  }
  var fa = g(Gr, 2);
  {
    var zn = (f) => {
      $0(f, {});
    };
    V(fa, (f) => {
      a && f(zn);
    });
  }
  var Oa = g(fa, 2);
  let vr;
  var Ns = v(Oa);
  {
    var Vr = (f) => {
      var M = d_(), j = v(M), ee = g(j, 4);
      mt(ee, 21, () => xi, Zn, (Mt, Qt, Cn) => {
        var Yt = a_();
        let Mn;
        var Vn = v(Yt), va = v(Vn), un = g(Vn, 1, !0);
        H(() => {
          Mn = Xe(Yt, 1, "nav svelte-1n46o8q", null, Mn, { on: Cn === e(l) }), de(Yt, "aria-current", Cn === e(l) ? "page" : void 0), B(va, e(Qt).id), B(un, e(Qt).title);
        }), X("click", Yt, () => y(l, Cn, !0)), x(Mt, Yt);
      });
      var me = g(ee, 2);
      {
        var Be = (Mt) => {
          var Qt = r_(), Cn = v(Qt);
          H(() => B(Cn, e(_e).picker)), x(Mt, Qt);
        };
        V(me, (Mt) => {
          e(_e).picker && Mt(Be);
        });
      }
      var Ne = g(me, 2);
      {
        var $e = (Mt) => {
          var Qt = u_(), Cn = Je(Qt);
          {
            var Yt = (un) => {
              var bn = i_(), wn = v(bn);
              {
                var Xn = (sa) => {
                  var oa = s_(), yn = Je(oa), la = /* @__PURE__ */ U(() => He.bind(null, !0)), ts = g(yn, 2), ns = v(ts);
                  H(() => B(ns, `in ${e(i) ?? ""}`)), X("click", yn, function(...as) {
                    e(la)?.apply(this, as);
                  }), x(sa, oa);
                }, ra = (sa) => {
                  var oa = l_(), yn = Je(oa), la = v(yn), ts = g(yn, 2);
                  {
                    var ns = (as) => {
                      var ju = o_();
                      x(as, ju);
                    };
                    V(ts, (as) => {
                      e(c)[0]?.scope === "whole inventory" && as(ns);
                    });
                  }
                  H(() => B(la, e(_e).relive)), X("click", yn, () => se(!0)), x(sa, oa);
                };
                V(wn, (sa) => {
                  e(_e).drill && e(i) ? sa(Xn) : sa(ra, -1);
                });
              }
              x(un, bn);
            };
            V(Cn, (un) => {
              (e(_e).drill && e(i) || e(_e).relive) && un(Yt);
            });
          }
          var Mn = g(Cn, 2);
          {
            var Vn = (un) => {
              var bn = c_();
              x(un, bn);
            };
            V(Mn, (un) => {
              e(L) && un(Vn);
            });
          }
          var va = g(Mn, 2);
          {
            let un = /* @__PURE__ */ U(() => e(m)?.rules ?? []);
            A0(va, {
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
                return e(p);
              },
              get rules() {
                return e(un);
              },
              get picked() {
                return e(u);
              },
              onpick: be,
              oncheck: tt
            });
          }
          x(Mt, Qt);
        };
        V(Ne, (Mt) => {
          e(Ve) && Mt($e);
        });
      }
      var at = g(Ne, 2);
      {
        var Ft = (Mt) => {
          U0(Mt, {
            get root() {
              return Ir;
            },
            get version() {
              return e(N);
            },
            get excludedDirs() {
              return e(lt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(C);
            },
            onload: (Qt) => Le(() => Lt.tree(Qt)),
            onpick: be,
            onexclude: ht
          });
        };
        V(at, (Mt) => {
          e(_e).tree && Mt(Ft);
        });
      }
      var Kt = g(at, 2);
      {
        let Mt = /* @__PURE__ */ U(() => e(m)?.rules ?? []), Qt = /* @__PURE__ */ U(() => e(m)?.unmatched ?? null);
        V1(Kt, {
          get rules() {
            return e(Mt);
          },
          get unmatched() {
            return e(Qt);
          },
          get busy() {
            return e(C);
          },
          ondelete: pt,
          onmove: It
        });
      }
      var wt = g(Kt, 2);
      j1(wt, { oncomplete: Dt }), X("click", j, () => y(o, "grid")), x(f, M);
    };
    V(Ns, (f) => {
      e(o) === "triage" && f(Vr);
    });
  }
  var Is = g(Ns, 2), hr = v(Is);
  {
    var La = (f) => {
      var M = m_(), j = Je(M), ee = v(j), me = g(j, 2), Be = v(me), Ne = g(me, 2);
      Gh(Ne, {
        get counts() {
          return e(m);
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
        onfiles: Ie
      });
      var $e = g(Ne, 2);
      {
        var at = (Yt) => {
          A1(Yt, {});
        };
        V($e, (Yt) => {
          e(_e).name === "dimensions" && Yt(at);
        });
      }
      var Ft = g($e, 2);
      {
        var Kt = (Yt) => {
          var Mn = f_(), Vn = v(Mn), va = v(Vn), un = g(Vn, 2), bn = v(un);
          {
            var wn = (yn) => {
              var la = Ut("Already excluded.");
              x(yn, la);
            }, Xn = (yn) => {
              var la = Ut();
              H(
                (ts, ns) => B(la, `Saves ${ts ?? ""} exclude ${e(ut).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ns ?? ""}`),
                [
                  () => gt(e(ut).length),
                  () => e(ut).length < e(p).size ? ` ${gt(e(p).size - e(ut).length)} already excluded.` : ""
                ]
              ), x(yn, la);
            };
            V(bn, (yn) => {
              e(ut).length ? yn(Xn, -1) : yn(wn);
            });
          }
          var ra = g(un, 2), sa = v(ra), oa = g(ra, 2);
          H(
            (yn, la) => {
              B(va, `${yn ?? ""} ticked`), ra.disabled = e(C) || !e(ut).length, B(sa, la), oa.disabled = e(C);
            },
            [
              () => gt(e(p).size),
              () => e(C) ? "Saving…" : `Exclude ${gt(e(ut).length)}`
            ]
          ), X("click", ra, Qe), X("click", oa, st), x(Yt, Mn);
        };
        V(Ft, (Yt) => {
          e(p).size && Yt(Kt);
        });
      }
      var wt = g(Ft, 2);
      {
        let Yt = /* @__PURE__ */ U(() => e(k) === e(d) ? e(m) : null);
        Y1(wt, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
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
          onedit: ct,
          onconfirm: nt,
          onclear: He
        });
      }
      var Mt = g(wt, 2);
      {
        var Qt = (Yt) => {
          var Mn = v_(), Vn = v(Mn), va = v(Vn);
          {
            var un = (wn) => {
              var Xn = Ut("No kept files match.");
              x(wn, Xn);
            }, bn = (wn) => {
              var Xn = Ut();
              H((ra) => B(Xn, `${ra ?? ""} files${e(q).loading ? " · loading…" : ""}`), [() => gt(e(q).total ?? e(q).count)]), x(wn, Xn);
            };
            V(va, (wn) => {
              e(q).exhausted && !e(q).count ? wn(un) : wn(bn, -1);
            });
          }
          x(Yt, Mn);
        }, Cn = (Yt) => {
          var Mn = p_(), Vn = v(Mn);
          {
            var va = (bn) => {
              var wn = h_();
              x(bn, wn);
            }, un = (bn) => {
              var wn = g_(), Xn = Je(wn), ra = v(Xn), sa = g(Xn, 2), oa = v(sa);
              H(() => {
                B(ra, `${e(_e).prompt ?? ""} on the left`), B(oa, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(bn, wn);
            };
            V(Vn, (bn) => {
              e(_e).sheet === !1 ? bn(va) : bn(un, -1);
            });
          }
          x(Yt, Mn);
        };
        V(Mt, (Yt) => {
          e(Pe) ? Yt(Qt) : Yt(Cn, -1);
        });
      }
      H(() => {
        B(ee, e(_e).title), B(Be, e(_e).blurb);
      }), x(f, M);
    };
    V(hr, (f) => {
      e(o) === "triage" && f(La);
    });
  }
  var Xr = g(hr, 2);
  {
    var Ds = (f) => {
      var M = Tn(), j = Je(M);
      bs(j, () => e(o), (ee) => {
        {
          let me = /* @__PURE__ */ U(() => e(o) === "grid" ? e(ue) : ""), Be = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), Ne = /* @__PURE__ */ U(() => e(o) === "triage"), $e = /* @__PURE__ */ U(() => e(o) === "grid" && e(Ge)), at = /* @__PURE__ */ U(() => e(o) === "grid" ? e(ft) : "plain"), Ft = /* @__PURE__ */ U(() => e(o) === "grid" ? e(ke) : void 0), Kt = /* @__PURE__ */ U(() => !e(re)), wt = /* @__PURE__ */ U(() => e(o) === "grid" && e(Z) ? e(W) : null), Mt = /* @__PURE__ */ U(() => e(o) === "grid" ? Ca : null);
          mn(
            rc(ee, {
              get key() {
                return e(Ae);
              },
              get grouped() {
                return e(me);
              },
              fetchPage: jt,
              get total() {
                return e(Be);
              },
              get triage() {
                return e(Ne);
              },
              get excludedDirs() {
                return e(lt);
              },
              get selecting() {
                return e($e);
              },
              get selectedKeys() {
                return e(De);
              },
              get look() {
                return e(at);
              },
              get tall() {
                return e(Ft);
              },
              get active() {
                return e(Kt);
              },
              get dated() {
                return e(wt);
              },
              get dates() {
                return e(J);
              },
              onDay: _n,
              get onMenu() {
                return e(Mt);
              },
              onActivate: Ye,
              onOverride: Nt,
              onExcludeFolder: bt,
              onSweepStart: Vt,
              onSweepMove: Wt,
              onSweepEnd: Ht,
              onState: (Qt) => y(q, { ...e(q), ...Y(Qt) }, !0)
            }),
            (Qt) => y(ce, Qt, !0),
            () => e(ce)
          );
        }
      }), x(f, M);
    };
    V(Xr, (f) => {
      (e(Pe) || e(o) === "grid") && f(Ds);
    });
  }
  var gr = g(Xr, 2);
  {
    var Oo = (f) => {
      var M = x_(), j = v(M);
      {
        var ee = ($e) => {
          var at = __(), Ft = g(Je(at), 2);
          X("click", Ft, Ur), x($e, at);
        }, me = ($e) => {
          var at = b_(), Ft = g(Je(at), 2);
          X("click", Ft, () => y(F, {}, !0)), x($e, at);
        }, Be = /* @__PURE__ */ U(() => Object.values(e(F)).some(($e) => $e.length)), Ne = ($e) => {
          var at = y_(), Ft = g(Je(at), 2);
          {
            var Kt = (wt) => {
              var Mt = w_();
              X("click", Mt, () => location.assign("/add")), x(wt, Mt);
            };
            V(Ft, (wt) => {
              sn || wt(Kt);
            });
          }
          x($e, at);
        };
        V(j, ($e) => {
          e(re) ? $e(ee) : e(Be) ? $e(me, 1) : $e(Ne, -1);
        });
      }
      x(f, M);
    };
    V(gr, (f) => {
      e(o) === "grid" && e(xe).total === 0 && !e(xe).loading && f(Oo);
    });
  }
  var pr = g(gr, 2);
  {
    var Fs = (f) => {
      {
        let M = /* @__PURE__ */ U(() => JSON.stringify(e(Ze)));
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
              return e(ft);
            },
            get tall() {
              return e(ke);
            },
            onMenu: Ca,
            onActivate: Ye,
            onState: (j) => y(Te, { ...e(Te), ...Y(j) }, !0)
          }),
          (j) => y(ae, j, !0),
          () => e(ae)
        );
      }
    };
    V(pr, (f) => {
      e(re) && f(Fs);
    });
  }
  var Zr = g(Oa, 2);
  {
    var Jr = (f) => {
      {
        let M = /* @__PURE__ */ U(() => sn ? null : e(ne).name), j = /* @__PURE__ */ U(() => e(re) ? null : (me) => fr({ photo: me }, e(ne).at)), ee = /* @__PURE__ */ U(() => sn ? null : Sn);
        k1(f, {
          get frames() {
            return e(ne).frames;
          },
          get cover() {
            return e(ne).cover;
          },
          get origin() {
            return e(ne).origin;
          },
          get prints() {
            return e(ne).prints;
          },
          get name() {
            return e(M);
          },
          get still() {
            return e(ne).still;
          },
          get fixing() {
            return e(Fe);
          },
          onfix: zo,
          caption: ur,
          get onsameday() {
            return e(j);
          },
          get back() {
            return e(hn);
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
    V(Zr, (f) => {
      e(ne) && f(Jr);
    });
  }
  var Qr = g(Zr, 2);
  {
    var js = (f) => {
      {
        let M = /* @__PURE__ */ U(() => Co(e(Oe)));
        Bl(f, {
          get x() {
            return e(Oe).x;
          },
          get y() {
            return e(Oe).y;
          },
          get items() {
            return e(M);
          },
          onclose: Ps
        });
      }
    };
    V(Qr, (f) => {
      e(Oe) && f(js);
    });
  }
  var Bs = g(Qr, 2);
  let $r;
  var es = v(Bs);
  {
    var b = (f) => {
      {
        let M = /* @__PURE__ */ U(() => e(P)?.text), j = /* @__PURE__ */ U(() => e(P)?.retries.size ? { label: "Try again", run: oe } : null);
        ic(f, {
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
    V(es, (f) => {
      e(P) && f(b);
    });
  }
  var R = g(es, 2);
  {
    var O = (f) => {
      var M = Tn(), j = Je(M);
      bs(j, () => e(D), (ee) => {
        {
          let me = /* @__PURE__ */ U(() => e(D)?.text), Be = /* @__PURE__ */ U(() => e(D)?.undo ? { label: "Undo", run: e(D).undo } : null);
          ic(ee, {
            get text() {
              return e(me);
            },
            get action() {
              return e(Be);
            },
            onclose: () => y(D, null)
          });
        }
      }), x(f, M);
    };
    V(R, (f) => {
      e(D) && f(O);
    });
  }
  H(() => {
    vr = Xe(Oa, 1, "shell", null, vr, { bare: e(o) === "grid" }), $r = Xe(Bs, 1, "status", null, $r, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(ne) || e(Ge) && !e(re))
    });
  }), x(n, Os), St();
}
Pt(["click"]);
const Vs = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function cc(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function M_(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function uc({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function E_(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const T_ = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, dc = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var A_ = /* @__PURE__ */ A('<span class="svelte-g686va"> </span>'), R_ = /* @__PURE__ */ A('<button class="svelte-g686va"> <!></button>'), P_ = /* @__PURE__ */ A('<button class="svelte-g686va">Select</button>'), z_ = /* @__PURE__ */ A('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), C_ = /* @__PURE__ */ A('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), O_ = /* @__PURE__ */ A('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), L_ = /* @__PURE__ */ A('<p class="failed svelte-g686va" role="alert"> </p>'), N_ = /* @__PURE__ */ A('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), I_ = /* @__PURE__ */ A('<span class="told svelte-g686va">Hidden from Claude</span>'), D_ = /* @__PURE__ */ A('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), F_ = /* @__PURE__ */ A('<span class="none svelte-g686va"> </span>'), j_ = /* @__PURE__ */ A('<span class="badge svelte-g686va"> </span>'), B_ = /* @__PURE__ */ A("<button><!> <!></button>"), H_ = /* @__PURE__ */ A('<p class="svelte-g686va">Loading…</p>'), q_ = /* @__PURE__ */ A('<p class="svelte-g686va"> </p>'), Y_ = /* @__PURE__ */ A('<strong class="svelte-g686va"> </strong>'), U_ = /* @__PURE__ */ A('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), W_ = /* @__PURE__ */ A('<div class="foot svelte-g686va" role="status"><!></div>'), K_ = /* @__PURE__ */ A('<img class="large svelte-g686va" alt=""/>'), G_ = /* @__PURE__ */ A('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function V_(n, t) {
  kt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ te((() => {
    const ue = new URLSearchParams(location.search).get("list");
    return Vs.find((fe) => fe.list === ue) ?? Vs[0];
  })()), o = /* @__PURE__ */ te([]), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null), c = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(""), d = null, p = /* @__PURE__ */ te(null), h = 0, m = /* @__PURE__ */ te(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, _ = /* @__PURE__ */ te(!1), w = /* @__PURE__ */ te(!1), S = /* @__PURE__ */ te([]), E = /* @__PURE__ */ te(""), C = /* @__PURE__ */ te(
    null
    // `{x, y, s}`
  );
  const L = /* @__PURE__ */ U(() => e(w) || e(s).list === "rules");
  async function q(ue = !1) {
    if (ue && (e(c) || !e(l))) return;
    const fe = ue ? h : ++h;
    y(c, !0), y(u, "");
    try {
      const Ae = await Lt.out({ list: e(s).list, ...ue ? e(l) : {} });
      if (fe !== h) return;
      y(o, ue ? [...e(o), ...Ae.photos] : Ae.photos), y(l, Ae.next), Ae.counts && y(i, Ae.counts);
    } catch (Ae) {
      fe === h && y(u, Ae.message, !0);
    } finally {
      fe === h && y(c, !1);
    }
  }
  function P(ue) {
    history.replaceState(null, "", ue === Vs[0] ? "/out" : `/out?list=${ue.list}`), y(s, ue), y(o, []), y(l, null), d = null, y(S, []), F(), scrollTo(0, 0), q();
  }
  async function z(ue, fe) {
    F();
    const Ae = ue.shiftKey ? d : null;
    if (e(L)) {
      y(S, M_(e(S), cc(e(o), fe, Ae))), d = fe;
      return;
    }
    const Se = Ae === null ? !e(o)[fe].hidden : e(o)[Ae].hidden, ut = cc(e(o), fe, Ae);
    d = fe;
    try {
      const lt = await Lt.hide(ut, Se);
      y(o, E_(e(o), lt.photos, lt.hidden)), y(i, { ...e(i), marked: lt.marked }), y(u, "");
    } catch (lt) {
      y(u, lt.message, !0);
    }
  }
  async function D(ue) {
    try {
      await navigator.clipboard.writeText(ue.join(`
`)), y(E, ue.length === 1 ? "ID copied" : `${gt(ue.length)} IDs copied`, !0), setTimeout(() => y(E, ""), 2e3);
    } catch (fe) {
      y(u, fe.message, !0);
    }
  }
  function N(ue) {
    y(w, ue, !0), y(S, []), d = null;
  }
  function T() {
    y(_, !1), F();
  }
  function I(ue, fe) {
    if (ue.pointerType !== "mouse" || fe.hidden && !e(_) || !fe.th) return;
    const Ae = ue.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Se = Ae.right + 540 < document.documentElement.clientWidth;
        y(m, {
          src: uc(fe, { large: !0, show: e(_) }),
          x: Se ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function F() {
    clearTimeout(k), y(m, null);
  }
  cn(() => (document.title = "Triaged out", q(), F)), Rt(() => {
    if (e(o), !e(p) || !e(l)) return;
    const ue = new IntersectionObserver(([fe]) => fe.isIntersecting && q(!0), { rootMargin: "1200px" });
    return ue.observe(e(p)), () => ue.disconnect();
  });
  var W = G_();
  yt("scroll", Gt, F), yt("blur", Gt, T), yt("visibilitychange", Fc, () => document.hidden && T());
  var Z = Je(W);
  Ro(Z, { title: "Triaged out" });
  var we = g(Z, 2), $ = v(we), J = v($);
  mt(J, 17, () => Vs, (ue) => ue.list, (ue, fe) => {
    var Ae = R_(), Se = v(Ae), ut = g(Se);
    {
      var lt = (_t) => {
        var G = A_(), oe = v(G);
        H((Ce) => B(oe, Ce), [() => gt(e(i)[e(fe).list])]), x(_t, G);
      };
      V(ut, (_t) => {
        e(i) && _t(lt);
      });
    }
    H(() => {
      de(Ae, "aria-pressed", e(fe) === e(s)), B(Se, e(fe).title);
    }), X("click", Ae, () => P(e(fe))), x(ue, Ae);
  });
  var K = g(J, 2), ke = v(K);
  {
    var ne = (ue) => {
      var fe = P_();
      H(() => de(fe, "aria-pressed", e(w))), X("click", fe, () => N(!e(w))), x(ue, fe);
    };
    V(ke, (ue) => {
      e(s).list !== "rules" && ue(ne);
    });
  }
  var ce = g(ke, 2), re = v(ce), ae = g($, 2), Te = v(ae), ze = g(Te);
  {
    var xe = (ue) => {
      var fe = Ut();
      H((Ae) => B(fe, `Another ${Ae ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), x(ue, fe);
    };
    V(ze, (ue) => {
      e(s).list === "rules" && e(i)?.no_preview && ue(xe);
    });
  }
  var Me = g(ae, 2);
  {
    var Oe = (ue) => {
      var fe = z_();
      x(ue, fe);
    }, Ge = (ue) => {
      var fe = C_();
      x(ue, fe);
    };
    V(Me, (ue) => {
      e(L) ? ue(Oe) : e(s).list === "picked" && ue(Ge, 1);
    });
  }
  var ve = g(Me, 2);
  {
    var Re = (ue) => {
      var fe = O_();
      x(ue, fe);
    };
    V(ve, (ue) => {
      e(_) && ue(Re);
    });
  }
  var ie = g(ve, 2);
  {
    var _e = (ue) => {
      var fe = L_(), Ae = v(fe);
      H(() => B(Ae, `That did not work: ${e(u) ?? ""}`)), x(ue, fe);
    };
    V(ie, (ue) => {
      e(u) && ue(_e);
    });
  }
  var Ve = g(ie, 2);
  mt(Ve, 23, () => e(o), (ue) => ue.s, (ue, fe, Ae) => {
    var Se = B_();
    let ut, lt;
    var _t = v(Se);
    {
      var G = (je) => {
        var Y = N_(), pe = g(v(Y), 2);
        {
          var Ie = (se) => {
            var ge = Ut("Hidden from Claude");
            x(se, ge);
          };
          V(pe, (se) => {
            e(s).list !== "rules" && se(Ie);
          });
        }
        x(je, Y);
      }, oe = (je) => {
        var Y = D_(), pe = Je(Y), Ie = g(pe, 2);
        {
          var se = (ge) => {
            var ye = I_();
            x(ge, ye);
          };
          V(Ie, (ge) => {
            e(fe).hidden && e(s).list !== "rules" && ge(se);
          });
        }
        H((ge) => de(pe, "src", ge), [() => uc(e(fe), { show: e(_) })]), x(je, Y);
      }, Ce = (je) => {
        var Y = F_(), pe = v(Y);
        H(() => B(pe, e(fe).name ?? "No preview")), x(je, Y);
      };
      V(_t, (je) => {
        e(fe).hidden && !e(_) ? je(G) : e(fe).th ? je(oe, 1) : je(Ce, -1);
      });
    }
    var Le = g(_t, 2);
    {
      var ot = (je) => {
        var Y = j_(), pe = v(Y);
        H((Ie) => B(pe, Ie), [() => dc(e(fe))]), x(je, Y);
      }, dt = /* @__PURE__ */ U(() => dc(e(fe)));
      V(Le, (je) => {
        e(dt) && je(ot);
      });
    }
    H(
      (je, Y, pe) => {
        ut = Xe(Se, 1, "photo svelte-g686va", null, ut, je), de(Se, "aria-pressed", Y), de(Se, "aria-label", `${e(fe).name ?? "Unnamed" ?? ""}${e(fe).hidden ? ", hidden from Claude" : ""}`), de(Se, "title", e(fe).name), lt = Ot(Se, "", lt, pe);
      },
      [
        () => ({
          hidden: e(fe).hidden,
          selected: e(S).includes(e(fe).s)
        }),
        () => e(L) ? e(S).includes(e(fe).s) : e(fe).hidden,
        () => ({
          "--shape": T_(e(fe)),
          "background-image": e(fe).hidden && !e(_) && e(fe).th ? `url(${Hl(e(fe).th)})` : null
        })
      ]
    ), X("click", Se, (je) => z(je, e(Ae))), yt("pointerenter", Se, (je) => I(je, e(fe))), yt("pointerleave", Se, F), X("contextmenu", Se, (je) => {
      je.preventDefault(), F(), y(C, { x: je.clientX, y: je.clientY, s: e(fe).s });
    }), x(ue, Se);
  });
  var it = g(Ve, 2);
  {
    var Pe = (ue) => {
      var fe = H_();
      x(ue, fe);
    }, Ee = (ue) => {
      var fe = q_(), Ae = v(fe);
      H(() => B(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), x(ue, fe);
    };
    V(it, (ue) => {
      e(c) ? ue(Pe) : !e(o).length && !e(u) && ue(Ee, 1);
    });
  }
  var We = g(it, 2);
  mn(We, (ue) => y(p, ue), () => e(p));
  var qe = g(we, 2);
  {
    var Ze = (ue) => {
      var fe = Tn(), Ae = Je(fe);
      bs(Ae, () => e(C), (Se) => {
        {
          let ut = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((lt) => () => D([lt]))(e(C).s)
            }
          ]);
          Bl(Se, {
            get x() {
              return e(C).x;
            },
            get y() {
              return e(C).y;
            },
            get items() {
              return e(ut);
            },
            onclose: () => y(C, null)
          });
        }
      }), x(ue, fe);
    };
    V(qe, (ue) => {
      e(C) && ue(Ze);
    });
  }
  var et = g(qe, 2);
  {
    var ft = (ue) => {
      var fe = W_(), Ae = v(fe);
      {
        var Se = (lt) => {
          var _t = Y_(), G = v(_t);
          H(() => B(G, e(E))), x(lt, _t);
        }, ut = (lt) => {
          var _t = U_(), G = Je(_t), oe = v(G), Ce = g(G, 2), Le = v(Ce), ot = g(Ce, 2);
          H(
            (dt) => {
              B(oe, `${dt ?? ""} selected`), B(Le, `Copy ${e(S).length === 1 ? "ID" : "IDs"}`);
            },
            [() => gt(e(S).length)]
          ), X("click", Ce, () => D(e(S))), X("click", ot, () => y(S, [])), x(lt, _t);
        };
        V(Ae, (lt) => {
          e(E) ? lt(Se) : lt(ut, -1);
        });
      }
      x(ue, fe);
    };
    V(et, (ue) => {
      (e(S).length || e(E)) && ue(ft);
    });
  }
  var De = g(et, 2);
  {
    var Ke = (ue) => {
      var fe = K_();
      let Ae;
      H(() => {
        de(fe, "src", e(m).src), Ae = Ot(fe, "", Ae, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), x(ue, fe);
    };
    V(De, (ue) => {
      e(m) && ue(Ke);
    });
  }
  H(() => {
    de(ce, "aria-pressed", e(_)), B(re, e(_) ? "Blur hidden photos" : "Show hidden photos"), B(Te, `${e(s).about ?? ""} `);
  }), X("click", ce, () => e(_) ? T() : y(_, !0)), x(n, W), St();
}
Pt(["click", "contextmenu"]);
var X_ = /* @__PURE__ */ A('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), Z_ = /* @__PURE__ */ A('<img class="whole svelte-1v0n1ex" alt=""/>'), J_ = /* @__PURE__ */ A('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Du(n, t) {
  kt(t, !0);
  let a = le(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = le(t, "onpress", 3, () => {
  }), s = le(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ te(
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
  var d = J_();
  yt("scroll", Gt, u);
  var p = Je(d);
  mt(p, 23, () => t.faces, (k) => k.id, (k, _, w) => {
    var S = X_();
    let E;
    var C = v(S);
    H(
      (L, q, P) => {
        de(S, "aria-pressed", L), de(S, "aria-label", `Face ${e(w) + 1}${q ?? ""}`), E = Xe(S, 1, "svelte-1v0n1ex", null, E, P), de(C, "src", `/f/${e(_).id ?? ""}`);
      },
      [
        () => a().has(e(_).id),
        () => a().has(e(_).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(_).id) })
      ]
    ), X("click", S, () => r()(e(_))), yt("pointerenter", S, (L) => c(L, e(_))), yt("pointerleave", S, u), x(k, S);
  });
  var h = g(p, 2);
  {
    var m = (k) => {
      var _ = Z_();
      let w;
      H(
        (S) => {
          de(_, "src", S), w = Ot(_, "", w, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Sr(e(l).s)]
      ), x(k, _);
    };
    V(h, (k) => {
      e(l) && k(m);
    });
  }
  x(n, d), St();
}
Pt(["click"]);
const fc = 40;
function Q_(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const ja = (n) => n.trim().split(/\s+/).join(" ");
function $_(n, t, a, r) {
  return r.size ? { action: "name", name: ja(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: ja(n), grp: t.grp };
}
const eb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function tb(n) {
  return eb.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Fu(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var nb = /* @__PURE__ */ A('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), ab = /* @__PURE__ */ A('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), rb = /* @__PURE__ */ A('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function vc(n, t) {
  kt(t, !0);
  let a = le(t, "busy", 3, !1), r = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ te(At(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      y(s, null), y(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      y(s, (await Lt.faces({ grp: t.group.grp })).faces, !0);
    } catch (P) {
      t.onfail(P);
    }
  }
  function i(P) {
    P.preventDefault(), ja(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer($_(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = rb(), u = v(c);
  mt(u, 20, () => t.group.faces.slice(0, 8), (P) => P, (P, z) => {
    var D = nb();
    H(() => de(D, "src", `/f/${z ?? ""}`)), x(P, D);
  });
  var d = g(u, 2), p = v(d), h = g(p, 2), m = g(d, 2), k = v(m), _ = v(k), w = g(k, 2), S = v(w), E = g(w, 2), C = v(E), L = g(m, 2);
  {
    var q = (P) => {
      var z = ab(), D = v(z), N = v(D), T = g(D, 2);
      Du(T, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (I) => y(o, Fu(e(o), I.id), !0)
      }), H((I) => B(N, I), [
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), x(P, z);
    };
    V(L, (P) => {
      e(s) && P(q);
    });
  }
  H(
    (P, z) => {
      de(p, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), de(p, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = P, B(_, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), de(w, "aria-expanded", e(s) !== null), B(S, e(s) ? "Hide them" : "See them all"), E.disabled = a(), B(C, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !ja(e(r)),
      () => gt(t.group.photos)
    ]
  ), yt("submit", d, i), ws(p, () => e(r), (P) => y(r, P)), X("click", w, l), X("click", E, () => t.onanswer({ action: "nobody", grp: t.group.grp })), x(n, c), St();
}
Pt(["click"]);
var sb = /* @__PURE__ */ A('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), ob = /* @__PURE__ */ A('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), lb = /* @__PURE__ */ A('<p class="svelte-16n09hc">Loading…</p>'), ib = /* @__PURE__ */ A('<p class="svelte-16n09hc"> </p>'), cb = /* @__PURE__ */ A('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), ub = /* @__PURE__ */ A('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), db = /* @__PURE__ */ A("<button> </button>"), fb = /* @__PURE__ */ A('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), vb = /* @__PURE__ */ A('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), hb = /* @__PURE__ */ A('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function gb(n, t) {
  kt(t, !0);
  let a = le(t, "busy", 3, !1), r = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(At(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ te(""), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(!1);
  Rt(() => {
    t.version;
    const T = t.person.id;
    let I = !0;
    return Lt.faces({ person: T }).then(
      (F) => {
        if (!I) return;
        y(r, F.faces);
        const W = new Set(e(r).map((Z) => Z.id));
        y(s, new Set([...e(s)].filter((Z) => W.has(Z))), !0);
      },
      (F) => I && t.onfail(F)
    ), () => I = !1;
  });
  const c = /* @__PURE__ */ U(() => tb(e(r) ?? [])), u = (T) => y(s, Fu(e(s), T.id), !0);
  async function d(T) {
    await t.onanswer(T) && (y(s, /* @__PURE__ */ new Set(), !0), y(o, ""));
  }
  async function p(T) {
    T.preventDefault();
    const I = ja(e(l));
    if (!I || I === t.person.name) return y(i, !1);
    const F = t.people.find((W) => W.id !== t.person.id && W.name.toLowerCase() === I.toLowerCase());
    F && !confirm(`${F.name} is already here. Make ${t.person.name} and ${F.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: I }) && y(i, !1);
  }
  function h() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const m = (T) => t.onanswer({ action: "yes", person: t.person.id, faces: T });
  var k = hb(), _ = Je(k), w = v(_);
  {
    var S = (T) => {
      var I = sb(), F = v(I);
      Ml(F);
      var W = g(F, 2), Z = g(W, 2);
      H(() => W.disabled = a()), yt("submit", I, p), ws(F, () => e(l), (we) => y(l, we)), X("click", Z, () => y(i, !1)), x(T, I);
    }, E = (T) => {
      var I = ob(), F = Je(I), W = v(F), Z = g(F, 2), we = v(Z), $ = g(Z, 2), J = g($, 2);
      H(
        (K) => {
          B(W, t.person.name), B(we, `See ${K ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), J.disabled = a();
        },
        [() => gt(t.person.photos)]
      ), X("click", Z, () => location.assign(`/?person=${t.person.id}`)), X("click", $, () => (y(l, t.person.name, !0), y(i, !0))), X("click", J, h), x(T, I);
    };
    V(w, (T) => {
      e(i) ? T(S) : T(E, -1);
    });
  }
  var C = g(_, 2);
  {
    var L = (T) => {
      var I = lb();
      x(T, I);
    }, q = (T) => {
      var I = ib(), F = v(I);
      H(() => B(F, `No faces are ${t.person.name ?? ""}’s any more.`)), x(T, I);
    }, P = (T) => {
      var I = ub(), F = Je(I);
      mt(F, 21, () => e(c), (we) => we.level, (we, $) => {
        var J = cb(), K = v(J), ke = g(K), ne = v(ke);
        H(
          (ce) => {
            B(K, `${e($).title ?? ""} `), B(ne, ce);
          },
          [() => gt(e($).faces.length)]
        ), X("click", J, () => document.getElementById(e($).level)?.scrollIntoView({ behavior: "smooth" })), x(we, J);
      });
      var W = g(F, 2), Z = v(W);
      H(() => B(Z, `Press the ones that are not ${t.person.name ?? ""}.`)), x(T, I);
    };
    V(C, (T) => {
      e(r) === null ? T(L) : e(c).length ? T(P, -1) : T(q, 1);
    });
  }
  var z = g(C, 2);
  mt(z, 17, () => e(c), (T) => T.level, (T, I) => {
    const F = /* @__PURE__ */ U(() => e(I).faces.filter((re) => !e(s).has(re.id)).map((re) => re.id));
    var W = fb(), Z = v(W), we = v(Z), $ = v(we), J = g(we, 2);
    {
      var K = (re) => {
        var ae = db(), Te = v(ae);
        H(() => {
          ae.disabled = a() || !e(F).length, B(Te, e(F).length < e(I).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", ae, () => m(e(F))), x(re, ae);
      };
      V(J, (re) => {
        e(I).level !== "said" && re(K);
      });
    }
    var ke = g(Z, 2), ne = v(ke), ce = g(ke, 2);
    Du(ce, {
      get faces() {
        return e(I).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), H(() => {
      de(W, "id", e(I).level), B($, e(I).title), B(ne, e(I).about);
    }), x(T, W);
  });
  var D = g(z, 2);
  {
    var N = (T) => {
      var I = vb(), F = v(I), W = v(F), Z = g(F, 2), we = v(Z), $ = g(Z, 2), J = g($, 2), K = g(J, 2);
      H(
        (ke, ne) => {
          B(W, ke), Z.disabled = a(), B(we, `Not ${t.person.name ?? ""}`), J.disabled = ne;
        },
        [
          () => gt(e(s).size),
          () => a() || !ja(e(o))
        ]
      ), yt("submit", I, (ke) => {
        ke.preventDefault(), ja(e(o)) && d({
          action: "name",
          name: ja(e(o)),
          faces: [...e(s)]
        });
      }), X("click", Z, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), ws($, () => e(o), (ke) => y(o, ke)), X("click", K, () => y(s, /* @__PURE__ */ new Set(), !0)), x(T, I);
    };
    V(D, (T) => {
      e(s).size && T(N);
    });
  }
  x(n, k), St();
}
Pt(["click"]);
var pb = /* @__PURE__ */ A("<option></option>"), mb = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert"> </p>'), _b = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), bb = /* @__PURE__ */ A('<p class="svelte-1rro77u">Loading…</p>'), wb = /* @__PURE__ */ A('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), yb = /* @__PURE__ */ A('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), xb = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-1rro77u"/>'), kb = /* @__PURE__ */ A('<span class="blank svelte-1rro77u"></span>'), Sb = /* @__PURE__ */ A('<span class="unsure svelte-1rro77u"> </span>'), Mb = /* @__PURE__ */ A('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Eb = /* @__PURE__ */ A('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Tb = /* @__PURE__ */ A('<div class="end svelte-1rro77u"><button> </button></div>'), Ab = /* @__PURE__ */ A('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Rb = /* @__PURE__ */ A("<button>Show more</button>"), Pb = /* @__PURE__ */ A("<button> </button>"), zb = /* @__PURE__ */ A('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Cb = /* @__PURE__ */ A('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Ob(n, t) {
  kt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(""), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(At(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ te(At(fc)), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(!1);
  const p = /* @__PURE__ */ U(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), h = /* @__PURE__ */ U(() => Q_(e(r)?.groups ?? [])), m = /* @__PURE__ */ U(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = ($) => y(s, $.message, !0);
  let _ = 0;
  async function w() {
    clearTimeout(_);
    try {
      y(r, await Lt.people()), Ic(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (_ = setTimeout(w, 1200));
  }
  async function S($) {
    if (e(o)) return !1;
    y(o, !0), y(s, "");
    try {
      const { person: J } = await Lt.name($);
      return await w(), $.action === "rename" && E(J, !0), !0;
    } catch (J) {
      return k(J), !1;
    } finally {
      y(o, !1);
    }
  }
  function E($, J = !1) {
    const K = $ ? `/people?who=${$}` : "/people";
    J ? history.replaceState(null, "", K) : history.pushState(null, "", K), y(i, $, !0), scrollTo(0, 0);
  }
  cn(() => (w(), () => clearTimeout(_))), Rt(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var C = Cb();
  yt("popstate", Gt, () => y(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var L = Je(C);
  Ro(L, { title: "People" });
  var q = g(L, 2);
  mt(q, 21, () => e(r)?.people ?? [], ($) => $.id, ($, J) => {
    var K = pb(), ke = {};
    H(() => {
      ke !== (ke = e(J).name) && (K.value = (K.__value = e(J).name) ?? "");
    }), x($, K);
  });
  var P = g(q, 2), z = v(P);
  {
    var D = ($) => {
      var J = mb(), K = v(J);
      H(() => B(K, `That did not work: ${e(s) ?? ""}`)), x($, J);
    };
    V(z, ($) => {
      e(s) && $(D);
    });
  }
  var N = g(z, 2);
  {
    var T = ($) => {
      var J = _b();
      x($, J);
    };
    V(N, ($) => {
      e(r)?.failed && $(T);
    });
  }
  var I = g(N, 2);
  {
    var F = ($) => {
      var J = Tn(), K = Je(J);
      {
        var ke = (ne) => {
          var ce = bb();
          x(ne, ce);
        };
        V(K, (ne) => {
          e(s) || ne(ke);
        });
      }
      x($, J);
    }, W = ($) => {
      var J = wb();
      x($, J);
    }, Z = ($) => {
      var J = yb(), K = Je(J), ke = g(K, 2);
      bs(ke, () => e(p).id, (ne) => {
        gb(ne, {
          get person() {
            return e(p);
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
      }), X("click", K, () => E(null)), x($, J);
    }, we = ($) => {
      var J = zb(), K = Je(J);
      {
        var ke = (Pe) => {
          var Ee = Eb();
          mt(Ee, 21, () => e(r).people, (We) => We.id, (We, qe) => {
            var Ze = Mb(), et = v(Ze);
            {
              var ft = (lt) => {
                var _t = xb();
                H(() => de(_t, "src", `/f/${e(qe).face ?? ""}`)), x(lt, _t);
              }, De = (lt) => {
                var _t = kb();
                x(lt, _t);
              };
              V(et, (lt) => {
                e(qe).face ? lt(ft) : lt(De, -1);
              });
            }
            var Ke = g(et, 2), ue = v(Ke), fe = g(Ke, 2), Ae = v(fe), Se = g(fe, 2);
            {
              var ut = (lt) => {
                var _t = Sb(), G = v(_t);
                H((oe) => B(G, `${oe ?? ""} to check`), [() => gt(e(qe).unsure)]), x(lt, _t);
              };
              V(Se, (lt) => {
                e(qe).unsure && lt(ut);
              });
            }
            H(
              (lt) => {
                B(ue, e(qe).name), B(Ae, `${lt ?? ""} ${e(qe).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e(qe).photos)]
            ), X("click", Ze, () => E(e(qe).id)), x(We, Ze);
          }), x(Pe, Ee);
        };
        V(K, (Pe) => {
          e(r).people.length && Pe(ke);
        });
      }
      var ne = g(K, 2);
      {
        var ce = (Pe) => {
          var Ee = Ab(), We = g(v(Ee), 4);
          mt(We, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (et) => et.grp, (et, ft) => {
            vc(et, {
              get group() {
                return e(ft);
              },
              get busy() {
                return e(o);
              },
              onanswer: S,
              onfail: k
            });
          });
          var qe = g(We, 2);
          {
            var Ze = (et) => {
              var ft = Tb(), De = v(ft), Ke = v(De);
              H((ue) => B(Ke, `Show all ${ue ?? ""}`), [() => gt(e(h).pets.length)]), X("click", De, () => y(d, !0)), x(et, ft);
            };
            V(qe, (et) => {
              e(h).pets.length > a && !e(d) && et(Ze);
            });
          }
          x(Pe, Ee);
        };
        V(ne, (Pe) => {
          e(h).pets.length && Pe(ce);
        });
      }
      var re = g(ne, 2), ae = v(re), Te = v(ae), ze = g(ae, 2), xe = v(ze);
      {
        var Me = (Pe) => {
          var Ee = Ut("Finding more photos of the people you named…");
          x(Pe, Ee);
        }, Oe = (Pe) => {
          var Ee = Ut();
          H((We) => B(Ee, `${We ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(h).likely.length)]), x(Pe, Ee);
        }, Ge = (Pe) => {
          var Ee = Ut("Everybody you seem to know has a name.");
          x(Pe, Ee);
        };
        V(xe, (Pe) => {
          e(r).matching ? Pe(Me) : e(h).likely.length ? Pe(Oe, 1) : Pe(Ge, -1);
        });
      }
      var ve = g(ze, 2);
      mt(ve, 17, () => e(m).slice(0, e(c)), (Pe) => Pe.grp, (Pe, Ee) => {
        vc(Pe, {
          get group() {
            return e(Ee);
          },
          get busy() {
            return e(o);
          },
          onanswer: S,
          onfail: k
        });
      });
      var Re = g(ve, 2), ie = v(Re);
      {
        var _e = (Pe) => {
          var Ee = Rb();
          X("click", Ee, () => y(c, e(c) + fc)), x(Pe, Ee);
        };
        V(ie, (Pe) => {
          e(m).length > e(c) && Pe(_e);
        });
      }
      var Ve = g(ie, 2);
      {
        var it = (Pe) => {
          var Ee = Pb(), We = v(Ee);
          H((qe) => B(We, `Include ${qe ?? ""} who look like strangers`), [() => gt(e(h).others.length)]), X("click", Ee, () => y(u, !0)), x(Pe, Ee);
        };
        V(Ve, (Pe) => {
          e(h).others.length && !e(u) && Pe(it);
        });
      }
      H(() => B(Te, e(r).people.length ? "Who else is here" : "Who is here")), x($, J);
    };
    V(I, ($) => {
      e(r) === null ? $(F) : e(r).ready ? e(p) ? $(Z, 2) : $(we, -1) : $(W, 1);
    });
  }
  x(n, C), St();
}
Pt(["click"]);
Bv();
Dl();
const Lb = { "/add": Fh, "/people": Ob, "/out": V_ };
uf(Lb[location.pathname] ?? S_, { target: document.getElementById("app") });
