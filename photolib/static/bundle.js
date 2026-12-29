var wo = Array.isArray, Nu = Array.prototype.indexOf, to = Array.prototype.includes, yo = Array.from, Iu = Object.defineProperty, Er = Object.getOwnPropertyDescriptor, Du = Object.getOwnPropertyDescriptors, cc = Object.prototype, Fu = Array.prototype, yl = Object.getPrototypeOf, Xl = Object.isExtensible;
function ju(t) {
  return typeof t == "function";
}
const Ct = () => {
};
function Bu(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function uc() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function xl(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function ar(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const vn = 2, zr = 4, xo = 8, dc = 1 << 24, Hn = 16, Un = 32, Ta = 64, $o = 128, Yn = 512, on = 1024, ln = 2048, ea = 4096, En = 8192, Nn = 16384, ur = 32768, el = 1 << 25, Aa = 65536, no = 1 << 17, qu = 1 << 18, Fr = 1 << 19, Hu = 1 << 20, ia = 1 << 25, ir = 65536, ao = 1 << 21, Tr = 1 << 22, Ba = 1 << 23, rr = Symbol("$state"), Yu = Symbol("legacy props"), Uu = Symbol(""), fc = Symbol("attributes"), tl = Symbol("class"), nl = Symbol("style"), al = Symbol("text"), Gs = Symbol("form reset"), ks = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Wu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function hc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ku() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Gu(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Vu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Xu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Zu(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ju() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Qu(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function $u() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ed() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function td() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function nd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const ad = 1, rd = 2, vc = 4, sd = 8, od = 16, ld = 1, id = 4, cd = 8, ud = 16, dd = 1, fd = 2, hd = 4, gc = 1, vd = 2, sn = Symbol("uninitialized"), gd = "http://www.w3.org/1999/xhtml";
function pd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function md() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function bd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function pc(t) {
  return t === this.v;
}
function _d(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function mc(t) {
  return !_d(t, this.v);
}
const wd = [];
function Zl(t, n = !1, a = !1) {
  return Vs(t, /* @__PURE__ */ new Map(), "", wd, null, a);
}
function Vs(t, n, a, r, s = null, o = !1) {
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
    if (wo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = Vs(u, n, a, r, null, o));
      }
      return i;
    }
    if (yl(t) === cc) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Vs(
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
      return Vs(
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
function St(t, n = !1, a) {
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
function Mt(t) {
  var n = (
    /** @type {ComponentContext} */
    pn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      Dc(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, pn = n.p, t ?? /** @type {T} */
  {};
}
function bc() {
  return !0;
}
let tr = [];
function _c() {
  var t = tr;
  tr = [], Bu(t);
}
function Jn(t) {
  if (tr.length === 0 && !gs) {
    var n = tr;
    queueMicrotask(() => {
      n === tr && _c();
    });
  }
  tr.push(t);
}
function yd() {
  for (; tr.length > 0; )
    _c();
}
function wc(t) {
  var n = Tt;
  if (n === null)
    return zt.f |= Ba, t;
  if ((n.f & ur) === 0 && (n.f & zr) === 0)
    throw t;
  Fa(t, n);
}
function Fa(t, n) {
  if (!(n !== null && (n.f & Nn) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & $o) !== 0) {
        if ((n.f & ur) === 0)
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
const xd = -7169;
function Jt(t, n) {
  t.f = t.f & xd | n;
}
function kl(t) {
  (t.f & Yn) !== 0 || t.deps === null ? Jt(t, on) : Jt(t, ea);
}
function yc(t) {
  if (t !== null)
    for (const n of t)
      (n.f & vn) === 0 || (n.f & ir) === 0 || (n.f ^= ir, yc(
        /** @type {Derived} */
        n.deps
      ));
}
function xc(t, n, a) {
  (t.f & ln) !== 0 ? n.add(t) : (t.f & ea) !== 0 && a.add(t), yc(t.deps), Jt(t, on);
}
let js = !1;
function kd(t) {
  var n = js;
  try {
    return js = !1, [t(), js];
  } finally {
    js = n;
  }
}
function Sl(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, Jn(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Jl = !1;
function Sd() {
  Jl || (Jl = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Gs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Md(t, n, a, r = !0) {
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
function Ed(t, n, a, r = a) {
  t.addEventListener(n, () => da(a));
  const s = (
    /** @type {any} */
    t[Gs]
  );
  s ? t[Gs] = () => {
    s(), r(!0);
  } : t[Gs] = () => r(!0), Sd();
}
function kc(t) {
  let n = 0, a = cr(0), r;
  return () => {
    Al() && (e(a), ko(() => (n === 0 && (r = en(() => t(() => ps(a)))), n += 1, () => {
      Jn(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, ps(a));
      });
    })));
  };
}
var Td = Aa | Fr;
function Ad(t, n, a, r) {
  new Rd(t, n, a, r);
}
class Rd {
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
  #b = kc(() => (this.#d = cr(this.#g), () => {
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
      l.b = this, l.f |= $o, r(o);
    }, this.parent = /** @type {Effect} */
    Tt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Br(() => {
      this.#h();
    }, Td);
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
        bd();
        return;
      }
      a = !0, r && nd(), this.#i !== null && or(this.#i, () => {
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
      var a = this.#s = document.createDocumentFragment(), r = Sa();
      a.append(r), this.#o = this.#v(() => Bn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, or(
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
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        Pl(this.#o, n);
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
    xc(n, this.#f, this.#p);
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
    var a = Tt, r = zt, s = pn;
    ua(this.#r), Wn(this.#r), Cr(this.#r.ctx);
    try {
      return qa.ensure(), n();
    } catch (o) {
      return wc(o), null;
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
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && or(this.#a, () => {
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
    Et?.is_fork ? (this.#o && Et.skip_effect(this.#o), this.#a && Et.skip_effect(this.#a), this.#i && Et.skip_effect(this.#i), Et.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && (Rn(this.#o), this.#o = null), this.#a && (Rn(this.#a), this.#a = null), this.#i && (Rn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              Tt
            );
            i.b = this, i.f |= $o, a(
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
function Pd(t, n, a, r) {
  const s = bs;
  var o = t.filter((g) => !g.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Tt
  ), c = zd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Nn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (S) {
        Fa(S, i);
      }
      ro();
    }
  }
  var v = Sc();
  if (a.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(a.map((g) => /* @__PURE__ */ Cd(g))).then(d).catch((g) => Fa(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), ro();
  }) : h();
}
function zd() {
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
function ro(t = !0) {
  ua(null), Wn(null), Cr(null), t && Et?.deactivate();
}
function Sc() {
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
function bs(t) {
  var n = vn | ln;
  return Tt !== null && (Tt.f |= Fr), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: pc,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      sn
    ),
    wv: 0,
    parent: Tt,
    ac: null
  };
}
const cs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Cd(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Tt
  );
  r === null && Ku();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = cr(
    /** @type {V} */
    sn
  ), l = !zt, i = /* @__PURE__ */ new Set();
  return Gd(() => {
    var c = (
      /** @type {Effect} */
      Tt
    ), u = uc();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (g) => {
        g !== ks && u.reject(g);
      }).finally(ro);
    } catch (g) {
      u.reject(g), ro();
    }
    var d = (
      /** @type {Batch} */
      Et
    );
    if (l) {
      if ((c.f & ur) !== 0)
        var v = Sc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(cs);
      else
        for (const g of i.values())
          g.reject(cs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, S = void 0) => {
      v?.(), i.delete(u), S !== cs && (d.activate(), S ? (o.f |= Ba, Or(o, S)) : ((o.f & Ba) !== 0 && (o.f ^= Ba), Or(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), Es(() => {
    for (const c of i)
      c.reject(cs);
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
function W(t) {
  const n = /* @__PURE__ */ bs(t);
  return Hc(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ss(t) {
  const n = /* @__PURE__ */ bs(t);
  return n.equals = mc, n;
}
function Od(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      Rn(
        /** @type {Effect} */
        n[a]
      );
  }
}
function Ml(t) {
  var n, a = Tt, r = t.parent;
  if (!Ra && r !== null && t.v !== sn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Nn | En)) !== 0)
    return pd(), t.v;
  ua(r);
  try {
    t.f &= ~ir, Od(t), n = Kc(t);
  } finally {
    ua(a);
  }
  return n;
}
function Mc(t) {
  var n = Ml(t);
  if (!t.equals(n) && (t.wv = Uc(), (!Et?.is_fork || t.deps === null) && (Et !== null ? (Et.capture(t, n, !0), rl?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    Jt(t, on);
    return;
  }
  Ra || (Qn !== null ? (Al() || Et?.is_fork) && Qn.set(t, n) : kl(t));
}
function Ld(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && da(() => {
        n.ac.abort(ks), n.ac = null;
      }), n.fn !== null && (n.teardown = Ct), _s(n, 0), Rl(n));
}
function Ec(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Lr(n);
}
let Oo = null, br = null, Et = null, rl = null, Qn = null, sl = null, gs = !1, Lo = !1, kr = null, Xs = null;
var Ql = 0;
let Nd = 1;
class qa {
  id = Nd++;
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
    br === null ? Oo = br = this : (br.#t = this, this.#n = br), br = this;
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
        Jt(s, ln), a(s);
      for (s of r.m)
        Jt(s, ea), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, Ql++ > 1e3 && (this.#v(), Dd());
    for (const c of this.#c)
      this.#u.delete(c), Jt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Jt(c, ea), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = kr = [], r = [], s = Xs = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Rc(c), this.#b() || this.discard(), u;
      }
    if (Et = null, s.length > 0) {
      var o = qa.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (kr = null, Xs = null, this.#b()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Ac(c, u);
      s.length > 0 && /** @type {unknown} */
      Et.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), rl = this, $l(r), $l(a), rl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Et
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
      var o = s.f, l = (o & (Un | Ta)) !== 0, i = l && (o & on) !== 0, c = i || (o & En) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= on : (o & zr) !== 0 ? a.push(s) : Ts(s) && ((o & Hn) !== 0 && this.#u.add(s), Lr(s));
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
      if (s !== null && !((r.f & vn) !== 0 && (r.f & (ln | ea)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & vn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Tr | Hn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Jt(l, ln), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#v(), Et = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(n) {
    for (var a = 0; a < n.length; a += 1)
      xc(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== sn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Ba) === 0 && (this.current.set(n, [a, r]), Qn?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    Et = this;
  }
  deactivate() {
    Et = null, Qn = null;
  }
  flush() {
    try {
      Lo = !0, Et = this, this.#m();
    } finally {
      Ql = 0, sl = null, kr = null, Xs = null, Lo = !1, Et = null, Qn = null, sr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(cs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let v = Oo; v !== null; v = v.#t) {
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
                (g.f & (Hn | Tr)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Tc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const S = this.current.get(h);
            return S ? S[0] !== g[0] || S[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Nn | En | no)) === 0 && El(h, u, i) && ((h.f & (Tr | Hn)) !== 0 ? (Jt(h, ln), v.schedule(h)) : v.#c.add(h));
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
    return (this.#i ??= uc()).promise;
  }
  static ensure() {
    if (Et === null) {
      const n = Et = new qa();
      !Lo && !gs && Jn(() => {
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
    if (sl = n, n.b?.is_pending && (n.f & (zr | xo | dc)) !== 0 && (n.f & ur) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (kr !== null && a === Tt && (zt === null || (zt.f & vn) === 0))
        return;
      if ((r & (Ta | Un)) !== 0) {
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
      n === null ? Oo = a : n.#t = a, a === null ? br = n : a.#n = n, this.linked = !1;
    }
  }
}
function Id(t) {
  var n = gs;
  gs = !0;
  try {
    for (var a; ; ) {
      if (yd(), Et === null)
        return (
          /** @type {T} */
          a
        );
      Et.flush();
    }
  } finally {
    gs = n;
  }
}
function Dd() {
  try {
    Ju();
  } catch (t) {
    Fa(t, sl);
  }
}
let ba = null;
function $l(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (Nn | En)) === 0 && Ts(r) && (ba = /* @__PURE__ */ new Set(), Lr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && jc(r), ba?.size > 0)) {
        sr.clear();
        for (const s of ba) {
          if ((s.f & (Nn | En)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ba.has(l) && (ba.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Nn | En)) === 0 && Lr(c);
          }
        }
        ba.clear();
      }
    }
    ba = null;
  }
}
function Tc(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & vn) !== 0 ? Tc(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (Tr | Hn)) !== 0 && (o & ln) === 0 && El(s, n, r) && (Jt(s, ln), Tl(
        /** @type {Effect} */
        s
      ));
    }
}
function El(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (to.call(n, s))
        return !0;
      if ((s.f & vn) !== 0 && El(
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
function Tl(t) {
  Et.schedule(t);
}
function Ac(t, n) {
  if (!((t.f & Un) !== 0 && (t.f & on) !== 0)) {
    (t.f & ln) !== 0 ? n.d.push(t) : (t.f & ea) !== 0 && n.m.push(t), Jt(t, on);
    for (var a = t.first; a !== null; )
      Ac(a, n), a = a.next;
  }
}
function Rc(t) {
  Jt(t, on);
  for (var n = t.first; n !== null; )
    Rc(n), n = n.next;
}
let so = /* @__PURE__ */ new Set();
const sr = /* @__PURE__ */ new Map();
let Pc = !1;
function cr(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: pc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function se(t, n) {
  const a = cr(t);
  return Hc(a), a;
}
// @__NO_SIDE_EFFECTS__
function Fd(t, n = !1, a = !0) {
  const r = cr(t);
  return n || (r.equals = mc), r;
}
function x(t, n, a = !1) {
  zt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (zt.f & no) !== 0) && bc() && (zt.f & (vn | Hn | Tr | no)) !== 0 && (ca === null || !ca.has(t)) && td();
  let r = a ? At(n) : n;
  return Or(t, r, Xs);
}
function Or(t, n, a = null) {
  if (!t.equals(n)) {
    sr.set(t, Ra ? n : t.v);
    var r = qa.ensure();
    if (r.capture(t, n), (t.f & vn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & ln) !== 0 && Ml(s), Qn === null && kl(s);
    }
    t.wv = Uc(), Cc(t, ln, a), Tt !== null && (Tt.f & on) !== 0 && (Tt.f & (Un | Ta)) === 0 && (Fn === null ? Zd([t]) : Fn.push(t)), !r.is_fork && so.size > 0 && !Pc && jd();
  }
  return n;
}
function jd() {
  Pc = !1;
  for (const t of so) {
    (t.f & on) !== 0 && Jt(t, ea);
    let n;
    try {
      n = Ts(t);
    } catch {
      n = !0;
    }
    n && Lr(t);
  }
  so.clear();
}
function zc(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return x(t, a), r;
}
function ps(t) {
  x(t, t.v + 1);
}
function Cc(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & ln) === 0;
      if (c && Jt(l, n), (i & no) !== 0)
        so.add(
          /** @type {Effect} */
          l
        );
      else if ((i & vn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & ir) === 0 && (i & Yn && (Tt === null || (Tt.f & ao) === 0) && (l.f |= ir), Cc(u, ea, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Hn) !== 0 && ba !== null && ba.add(d), a !== null ? a.push(d) : Tl(d);
      }
    }
}
function At(t) {
  if (typeof t != "object" || t === null || rr in t)
    return t;
  const n = yl(t);
  if (n !== cc && n !== Fu)
    return t;
  var a = /* @__PURE__ */ new Map(), r = wo(t), s = /* @__PURE__ */ se(0), o = lr, l = (i) => {
    if (lr === o)
      return i();
    var c = zt, u = lr;
    Wn(null), ni(o);
    var d = i();
    return Wn(c), ni(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ se(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && $u();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ se(u.value);
          return a.set(c, v), v;
        }) : x(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ se(sn));
            a.set(c, d), ps(s);
          }
        } else
          x(u, sn), ps(s);
        return !0;
      },
      get(i, c, u) {
        if (c === rr)
          return t;
        var d = a.get(c), v = c in i;
        if (d === void 0 && (!v || Er(i, c)?.writable) && (d = l(() => {
          var g = At(v ? i[c] : sn), S = /* @__PURE__ */ se(g);
          return S;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === sn ? void 0 : h;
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
          if (v !== void 0 && h !== sn)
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
        if (c === rr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== sn || Reflect.has(i, c);
        if (u !== void 0 || Tt !== null && (!d || Er(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? At(i[c]) : sn, g = /* @__PURE__ */ se(h);
            return g;
          }), a.set(c, u));
          var v = e(u);
          if (v === sn)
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
            S !== void 0 ? x(S, sn) : g in i && (S = l(() => /* @__PURE__ */ se(sn)), a.set(g + "", S));
          }
        if (v === void 0)
          (!h || Er(i, c)?.writable) && (v = l(() => /* @__PURE__ */ se(void 0)), x(v, At(u)), a.set(c, v));
        else {
          h = v.v !== sn;
          var b = l(() => At(u));
          x(v, b);
        }
        var w = Reflect.getOwnPropertyDescriptor(i, c);
        if (w?.set && w.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var M = (
              /** @type {Source<number>} */
              a.get("length")
            ), y = Number(c);
            Number.isInteger(y) && y >= M.v && x(M, y + 1);
          }
          ps(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = a.get(v);
          return h === void 0 || h.v !== sn;
        });
        for (var [u, d] of a)
          d.v !== sn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        ed();
      }
    }
  );
}
function ei(t) {
  try {
    if (t !== null && typeof t == "object" && rr in t)
      return t[rr];
  } catch {
  }
  return t;
}
function Bd(t, n) {
  return Object.is(ei(t), ei(n));
}
var Qt, Oc, Lc, Nc;
function qd() {
  if (Qt === void 0) {
    Qt = window, Oc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    Lc = Er(n, "firstChild").get, Nc = Er(n, "nextSibling").get, Xl(t) && (t[tl] = void 0, t[fc] = null, t[nl] = void 0, t.__e = void 0), Xl(a) && (a[al] = void 0);
  }
}
function Sa(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function _a(t) {
  return (
    /** @type {TemplateNode | null} */
    Lc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Ms(t) {
  return (
    /** @type {TemplateNode | null} */
    Nc.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ _a(t);
}
function Ge(t, n = !1) {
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
function Hd(t) {
  t.textContent = "";
}
function Ic() {
  return !1;
}
function Yd(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Ud(t) {
  Tt === null && (zt === null && Zu(), Xu()), Ra && Vu();
}
function Wd(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function Pa(t, n) {
  var a = Tt;
  a !== null && (a.f & En) !== 0 && (t |= En);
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
    kr !== null ? kr.push(r) : qa.ensure().schedule(r);
  else if (n !== null) {
    try {
      Lr(r);
    } catch (l) {
      throw Rn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fr) === 0 && (s = s.first, (t & Hn) !== 0 && (t & Aa) !== 0 && s !== null && (s.f |= Aa));
  }
  if (s !== null && (s.parent = a, a !== null && Wd(s, a), zt !== null && (zt.f & vn) !== 0 && (t & Ta) === 0)) {
    var o = (
      /** @type {Derived} */
      zt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Al() {
  return zt !== null && !$n;
}
function Es(t) {
  const n = Pa(xo, null);
  return Jt(n, on), n.teardown = t, n;
}
function Rt(t) {
  Ud();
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
    return Dc(t);
}
function Dc(t) {
  return Pa(zr | Hu, t);
}
function Kd(t) {
  qa.ensure();
  const n = Pa(Ta | Fr, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? or(n, () => {
      Rn(n), r(void 0);
    }) : (Rn(n), r(void 0));
  });
}
function jr(t) {
  return Pa(zr, t);
}
function Gd(t) {
  return Pa(Tr | Fr, t);
}
function ko(t, n = 0) {
  return Pa(xo | n, t);
}
function F(t, n = [], a = [], r = []) {
  Pd(r, n, a, (s) => {
    Pa(xo, () => {
      t(...s.map(e));
    });
  });
}
function Br(t, n = 0) {
  var a = Pa(Hn | n, t);
  return a;
}
function Bn(t) {
  return Pa(Un | Fr, t);
}
function Fc(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = Ra, r = zt;
    ti(!0), Wn(null);
    try {
      n.call(null);
    } finally {
      ti(a), Wn(r);
    }
  }
}
function Rl(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && da(() => {
      s.abort(ks);
    });
    var r = a.next;
    (a.f & Ta) !== 0 ? a.parent = null : Rn(a, n), a = r;
  }
}
function Vd(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & Un) === 0 && Rn(n), n = a;
  }
}
function Rn(t, n = !0) {
  var a = !1;
  (n || (t.f & qu) !== 0) && t.nodes !== null && t.nodes.end !== null && (Xd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= el, Rl(t, n && !a), _s(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Fc(t), t.f ^= el, t.f |= Nn;
  var s = t.parent;
  s !== null && s.first !== null && jc(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Xd(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ Ms(t);
    t.remove(), t = a;
  }
}
function jc(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function or(t, n, a = !0) {
  var r = [];
  Bc(t, r, !0);
  var s = () => {
    a && Rn(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Bc(t, n, a) {
  if ((t.f & En) === 0) {
    t.f ^= En;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ta) === 0) {
        var l = (s.f & Aa) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (t.f & Hn) !== 0;
        Bc(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function oo(t) {
  qc(t, !0);
}
function qc(t, n) {
  if ((t.f & En) !== 0) {
    t.f ^= En, (t.f & on) === 0 && (Jt(t, ln), qa.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & Aa) !== 0 || (a.f & Un) !== 0;
      qc(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function Pl(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Ms(a);
      n.append(a), a = s;
    }
}
let Zs = !1, Ra = !1;
function ti(t) {
  Ra = t;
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
function Hc(t) {
  zt !== null && (ca ??= /* @__PURE__ */ new Set()).add(t);
}
let An = null, On = 0, Fn = null;
function Zd(t) {
  Fn = t;
}
let Yc = 1, nr = 0, lr = nr;
function ni(t) {
  lr = t;
}
function Uc() {
  return ++Yc;
}
function Ts(t) {
  var n = t.f;
  if ((n & ln) !== 0)
    return !0;
  if (n & vn && (t.f &= ~ir), (n & ea) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ts(
        /** @type {Derived} */
        o
      ) && Mc(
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
function Wc(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(ca !== null && ca.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & vn) !== 0 ? Wc(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? Jt(o, ln) : (o.f & on) !== 0 && Jt(o, ea), Tl(
        /** @type {Effect} */
        o
      ));
    }
}
function Kc(t) {
  var n = An, a = On, r = Fn, s = zt, o = ca, l = pn, i = $n, c = lr, u = t.f;
  An = /** @type {null | Value[]} */
  null, On = 0, Fn = null, zt = (u & (Un | Ta)) === 0 ? t : null, ca = null, Cr(t.ctx), $n = !1, lr = ++nr, t.ac !== null && (da(() => {
    t.ac.abort(ks);
  }), t.ac = null);
  try {
    t.f |= ao;
    var d = (
      /** @type {Function} */
      t.fn
    ), v = d();
    t.f |= ur;
    var h = t.deps, g = Et?.is_fork;
    if (An !== null) {
      var S;
      if (g || _s(t, On), h !== null && On > 0)
        for (h.length = On + An.length, S = 0; S < An.length; S++)
          h[On + S] = An[S];
      else
        t.deps = h = An;
      if (Al() && (t.f & Yn) !== 0)
        for (S = On; S < h.length; S++)
          (h[S].reactions ??= []).push(t);
    } else !g && h !== null && On < h.length && (_s(t, On), h.length = On);
    if (bc() && Fn !== null && !$n && h !== null && (t.f & (vn | ea | ln)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Fn.length; S++)
        Wc(
          Fn[S],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (nr++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = nr;
      if (n !== null)
        for (const b of n)
          b.rv = nr;
      Fn !== null && (r === null ? r = Fn : r.push(.../** @type {Source[]} */
      Fn));
    }
    return (t.f & Ba) !== 0 && (t.f ^= Ba), v;
  } catch (b) {
    return wc(b);
  } finally {
    t.f ^= ao, An = n, On = a, Fn = r, zt = s, ca = o, Cr(l), $n = i, lr = c;
  }
}
function Jd(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Nu.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & vn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !to.call(An, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~ir), o.v !== sn && kl(o), o.ac !== null && da(() => {
      o.ac.abort(ks), o.ac = null, Jt(o, ln);
    }), Ld(o), _s(o, 0);
  }
}
function _s(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      Jd(t, a[r]);
}
function Lr(t) {
  var n = t.f;
  if ((n & Nn) === 0) {
    Jt(t, on);
    var a = Tt, r = Zs;
    Tt = t, Zs = (n & (Un | Ta)) === 0;
    try {
      (n & (Hn | dc)) !== 0 ? Vd(t) : Rl(t), Fc(t);
      var s = Kc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Yc;
      var o;
    } finally {
      Zs = r, Tt = a;
    }
  }
}
async function Ha() {
  await Promise.resolve(), Id();
}
function e(t) {
  var n = t.f, a = (n & vn) !== 0;
  if (zt !== null && !$n) {
    var r = Tt !== null && (Tt.f & Nn) !== 0;
    if (!r && (ca === null || !ca.has(t))) {
      var s = zt.deps;
      if ((zt.f & ao) !== 0)
        t.rv < nr && (t.rv = nr, An === null && s !== null && s[On] === t ? On++ : An === null ? An = [t] : An.push(t));
      else {
        zt.deps ??= [], to.call(zt.deps, t) || zt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [zt] : to.call(o, zt) || o.push(zt);
      }
    }
  }
  if (Ra && sr.has(t))
    return sr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Ra) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || Vc(l)) && (i = Ml(l)), sr.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && zt !== null && (Zs || (zt.f & Yn) !== 0), u = (l.f & ur) === 0;
    Ts(l) && (c && (l.f |= Yn), Mc(l)), c && !u && (Ec(l), Gc(l));
  }
  if (Qn?.has(t))
    return Qn.get(t);
  if ((t.f & Ba) !== 0)
    throw t.v;
  return t.v;
}
function Gc(t) {
  if (t.f |= Yn, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & vn) !== 0 && (n.f & Yn) === 0 && (Ec(
        /** @type {Derived} */
        n
      ), Gc(
        /** @type {Derived} */
        n
      ));
}
function Vc(t) {
  if (t.v === sn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (sr.has(n) || (n.f & vn) !== 0 && Vc(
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
const Qd = ["touchstart", "touchmove"];
function $d(t) {
  return Qd.includes(t);
}
const us = Symbol("events"), Xc = /* @__PURE__ */ new Set(), ol = /* @__PURE__ */ new Set();
function Zc(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || ll.call(n, o), !o.cancelBubble)
      return da(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Jn(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function ef(t, n, a, r = {}) {
  var s = Zc(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function kt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = Zc(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && Es(() => {
    n.removeEventListener(t, l, o);
  });
}
function ne(t, n, a) {
  (n[us] ??= {})[t] = a;
}
function Pt(t) {
  for (var n = 0; n < t.length; n++)
    Xc.add(t[n]);
  for (var a of ol)
    a(t);
}
let ai = null;
function ll(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ai = t;
  var l = 0, i = ai === t && t[us];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[us] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    Iu(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = zt, v = Tt;
    Wn(null), ua(null);
    try {
      for (var h, g = []; o !== null && o !== n; ) {
        try {
          var S = o[us]?.[r];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && S.call(o, t);
        } catch (b) {
          h ? g.push(b) : h = b;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of g)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      t[us] = n, delete t.currentTarget, Wn(d), ua(v);
    }
  }
}
const tf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function nf(t) {
  return (
    /** @type {string} */
    tf?.createHTML(t) ?? t
  );
}
function Jc(t) {
  var n = Yd("template");
  return n.innerHTML = nf(t.replaceAll("<!>", "<!---->")), n.content;
}
function Nr(t, n) {
  var a = (
    /** @type {Effect} */
    Tt
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(t, n) {
  var a = (n & gc) !== 0, r = (n & vd) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Jc(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ _a(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Oc ? document.importNode(s, !0) : s.cloneNode(!0)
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
function af(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & gc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Jc(o)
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
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Nr(d, v);
    } else
      Nr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Pn(t, n) {
  return /* @__PURE__ */ af(t, n, "svg");
}
function Gt(t = "") {
  {
    var n = Sa(t + "");
    return Nr(n, n), n;
  }
}
function Ln() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = Sa();
  return t.append(n, a), Nr(n, a), t;
}
function k(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let il = !0;
function j(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[al] ??= t.nodeValue) && (t[al] = a, t.nodeValue = `${a}`);
}
function rf(t, n) {
  return sf(t, n);
}
const Bs = /* @__PURE__ */ new Map();
function sf(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  qd();
  var c = void 0, u = Kd(() => {
    var d = a ?? n.appendChild(Sa());
    Ad(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        St({});
        var S = (
          /** @type {ComponentContext} */
          pn
        );
        o && (S.c = o), s && (r.$$events = s), il = l, c = t(g, r) || {}, il = !0, Mt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var S = 0; S < g.length; S++) {
        var b = g[S];
        if (!v.has(b)) {
          v.add(b);
          var w = $d(b);
          for (const E of [n, document]) {
            var M = Bs.get(E);
            M === void 0 && (M = /* @__PURE__ */ new Map(), Bs.set(E, M));
            var y = M.get(b);
            y === void 0 ? (E.addEventListener(b, ll, { passive: w }), M.set(b, 1)) : M.set(b, y + 1);
          }
        }
      }
    };
    return h(yo(Xc)), ol.add(h), () => {
      for (var g of v)
        for (const w of [n, document]) {
          var S = (
            /** @type {Map<string, number>} */
            Bs.get(w)
          ), b = (
            /** @type {number} */
            S.get(g)
          );
          --b == 0 ? (w.removeEventListener(g, ll), S.delete(g), S.size === 0 && Bs.delete(w)) : S.set(g, b);
        }
      ol.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return of.set(c, u), c;
}
let of = /* @__PURE__ */ new WeakMap();
class So {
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
        oo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (oo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && (Rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Pl(l, u), u.append(Sa()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Rn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), or(l, i, !1)) : i();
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
      a.includes(r) || (Rn(s.effect), this.#t.delete(r));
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
    ), s = Ic();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = Sa();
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
function ae(t, n, a = !1) {
  var r = new So(t), s = a ? Aa : 0;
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
const lf = Symbol("NaN");
function lo(t, n, a) {
  var r = new So(t);
  Br(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    lf), r.ensure(s, a);
  });
}
function Zn(t, n) {
  return n;
}
function cf(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let v = n[i];
    or(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            cl(t, yo(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      Hd(d), d.append(u), t.items.clear();
    }
    cl(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function cl(t, n, a = !0) {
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
      Pl(o, l);
    } else
      Rn(n[s], a);
  }
}
var ri;
function pt(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & vc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(Sa());
  }
  var d = null, v = /* @__PURE__ */ Ss(() => {
    var E = a();
    return (
      /** @type {V[]} */
      wo(E) ? E : E == null ? [] : yo(E)
    );
  }), h, g = /* @__PURE__ */ new Map(), S = !0;
  function b(E) {
    (y.effect.f & Nn) === 0 && (y.pending.delete(E), y.fallback = d, uf(y, h, l, n, r), d !== null && (h.length === 0 ? (d.f & ia) === 0 ? oo(d) : (d.f ^= ia, ds(d, null, l)) : or(d, () => {
      d = null;
    })));
  }
  function w(E) {
    y.pending.delete(E);
  }
  var M = Br(() => {
    h = /** @type {V[]} */
    e(v);
    for (var E = h.length, P = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      Et
    ), O = Ic(), B = 0; B < E; B += 1) {
      var Y = h[B], U = r(Y, B), R = S ? null : i.get(U);
      R ? (R.v && Or(R.v, Y), R.i && Or(R.i, B), O && z.unskip_effect(R.e)) : (R = df(
        i,
        S ? l : ri ??= Sa(),
        Y,
        U,
        B,
        s,
        n,
        a
      ), S || (R.e.f |= ia), i.set(U, R)), P.add(U);
    }
    if (E === 0 && o && !d && (S ? d = Bn(() => o(l)) : (d = Bn(() => o(ri ??= Sa())), d.f |= ia)), E > P.size && Gu(), !S)
      if (g.set(z, P), O) {
        for (const [N, I] of i)
          P.has(N) || z.skip_effect(I.e);
        z.oncommit(b), z.ondiscard(w);
      } else
        b(z);
    e(v);
  }), y = { effect: M, items: i, pending: g, outrogroups: null, fallback: d };
  S = !1;
}
function ss(t) {
  for (; t !== null && (t.f & Un) === 0; )
    t = t.next;
  return t;
}
function uf(t, n, a, r, s) {
  var o = (r & sd) !== 0, l = n.length, i = t.items, c = ss(t.effect.first), u, d = null, v, h = [], g = [], S, b, w, M;
  if (o)
    for (M = 0; M < l; M += 1)
      S = n[M], b = s(S, M), w = /** @type {EachItem} */
      i.get(b).e, (w.f & ia) === 0 && (w.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(w));
  for (M = 0; M < l; M += 1) {
    if (S = n[M], b = s(S, M), w = /** @type {EachItem} */
    i.get(b).e, t.outrogroups !== null)
      for (const R of t.outrogroups)
        R.pending.delete(w), R.done.delete(w);
    if ((w.f & En) !== 0 && (oo(w), o && (w.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & ia) !== 0)
      if (w.f ^= ia, w === c)
        ds(w, null, a);
      else {
        var y = d ? d.next : c;
        w === t.effect.last && (t.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Na(t, d, w), Na(t, w, y), ds(w, y, a), d = w, h = [], g = [], c = ss(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (h.length < g.length) {
          var E = g[0], P;
          d = E.prev;
          var z = h[0], O = h[h.length - 1];
          for (P = 0; P < h.length; P += 1)
            ds(h[P], E, a);
          for (P = 0; P < g.length; P += 1)
            u.delete(g[P]);
          Na(t, z.prev, O.next), Na(t, d, z), Na(t, O, E), c = E, d = O, M -= 1, h = [], g = [];
        } else
          u.delete(w), ds(w, c, a), Na(t, w.prev, w.next), Na(t, w, d === null ? t.effect.first : d.next), Na(t, d, w), d = w;
        continue;
      }
      for (h = [], g = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ss(c.next);
      if (c === null)
        continue;
    }
    (w.f & ia) === 0 && h.push(w), d = w, c = ss(w.next);
  }
  if (t.outrogroups !== null) {
    for (const R of t.outrogroups)
      R.pending.size === 0 && (cl(t, yo(R.done)), t.outrogroups?.delete(R));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var B = [];
    if (u !== void 0)
      for (w of u)
        (w.f & En) === 0 && B.push(w);
    for (; c !== null; )
      (c.f & En) === 0 && c !== t.fallback && B.push(c), c = ss(c.next);
    var Y = B.length;
    if (Y > 0) {
      var U = (r & vc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (M = 0; M < Y; M += 1)
          B[M].nodes?.a?.measure();
        for (M = 0; M < Y; M += 1)
          B[M].nodes?.a?.fix();
      }
      cf(t, B, U);
    }
  }
  o && Jn(() => {
    if (v !== void 0)
      for (w of v)
        w.nodes?.a?.apply();
  });
}
function df(t, n, a, r, s, o, l, i) {
  var c = (l & ad) !== 0 ? (l & od) === 0 ? /* @__PURE__ */ Fd(a, !1, !1) : cr(a) : null, u = (l & rd) !== 0 ? cr(s) : null;
  return {
    v: c,
    i: u,
    e: Bn(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function ds(t, n, a) {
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
  var r = new So(t);
  Br(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Aa);
}
function ff(t, n, a) {
  var r = new So(t);
  Br(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Aa);
}
const hf = () => performance.now(), wa = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => hf(),
  tasks: /* @__PURE__ */ new Set()
};
function Qc() {
  const t = wa.now();
  wa.tasks.forEach((n) => {
    n.c(t) || (wa.tasks.delete(n), n.f());
  }), wa.tasks.size !== 0 && wa.tick(Qc);
}
function vf(t) {
  let n;
  return wa.tasks.size === 0 && wa.tick(Qc), {
    promise: new Promise((a) => {
      wa.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      wa.tasks.delete(n);
    }
  };
}
function qs(t, n) {
  da(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function gf(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function si(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = gf(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const pf = (t) => t;
function mf(t, n, a) {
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
        i = io(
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
function ta(t, n, a, r) {
  var s = (t & dd) !== 0, o = (t & fd) !== 0, l = s && o, i = (t & hd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, v = n.style.overflow, h, g;
  function S() {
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
      o || h?.abort(), h = io(
        n,
        S(),
        g,
        1,
        () => {
          qs(n, "introstart");
        },
        () => {
          qs(n, "introend"), h?.abort(), h = u = void 0, n.style.overflow = v;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      n.inert = !0, g = io(
        n,
        S(),
        h,
        0,
        () => {
          qs(n, "outrostart");
        },
        () => {
          qs(n, "outroend"), E?.();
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
  if ((w.nodes.t ??= []).push(b), s && il) {
    var M = i;
    if (!M) {
      for (var y = (
        /** @type {Effect | null} */
        w.parent
      ); y && (y.f & Aa) !== 0; )
        for (; (y = y.parent) && (y.f & Hn) === 0; )
          ;
      M = !y || (y.f & ur) !== 0;
    }
    M && jr(() => {
      en(() => b.in());
    });
  }
}
function io(t, n, a, r, s, o) {
  var l = r === 1;
  if (ju(n)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var M = n({ direction: l ? "in" : "out" });
        i = io(t, M, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: v, easing: h = pf } = n;
  var g = [];
  if (l && a === void 0 && (v && v(0, 1), d)) {
    var S = si(d(0, 1));
    g.push(S, S);
  }
  var b = () => 1 - r, w = t.animate(g, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var M = a?.t() ?? 1 - r;
    a?.abort();
    var y = r - M, E = (
      /** @type {number} */
      n.duration * Math.abs(y)
    ), P = [];
    if (E > 0) {
      var z = !1;
      if (d)
        for (var O = Math.ceil(E / 16.666666666666668), B = 0; B <= O; B += 1) {
          var Y = M + y * h(B / O), U = si(d(Y, 1 - Y));
          P.push(U), z ||= U.overflow === "hidden";
        }
      z && (t.style.overflow = "hidden"), b = () => {
        var R = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return M + y * h(R / E);
      }, v && vf(() => {
        if (w.playState !== "running") return !1;
        var R = b();
        return v(R, 1 - R), !0;
      });
    }
    w = t.animate(P, { duration: E, fill: "forwards" }), w.onfinish = () => {
      b = () => r, v?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Ct);
    },
    deactivate: () => {
      o = Ct;
    },
    reset: () => {
      r === 0 && v?.(1, 0);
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
function $c(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = $c(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function bf() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = $c(t)) && (r && (r += " "), r += n);
  return r;
}
function Mo(t) {
  return typeof t == "object" ? bf(t) : t ?? "";
}
const oi = [...` 	
\r\f \v\uFEFF`];
function _f(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || oi.includes(r[l - 1])) && (i === r.length || oi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function li(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function wf(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += li(r)), s && (a += li(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function He(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[tl]
  );
  if (l !== a || l === void 0) {
    var i = _f(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[tl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function No(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Lt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[nl]
  );
  if (s !== n) {
    var o = wf(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[nl] = n;
  } else r && (Array.isArray(r) ? (No(t, a?.[0], r[0]), No(t, a?.[1], r[1], "important")) : No(t, a, r));
  return r;
}
function fs(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!wo(n))
      return md();
    for (var r of t.options)
      r.selected = n.includes(ii(r));
    return;
  }
  for (r of t.options) {
    var s = ii(r);
    if (Bd(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function Hs(t) {
  var n = new MutationObserver(() => {
    "__value" in t && fs(t, t.__value);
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
function ii(t) {
  return "__value" in t ? t.__value : t.value;
}
const yf = Symbol("is custom element"), xf = Symbol("is html"), kf = Wu ? "progress" : "PROGRESS";
function ya(t, n) {
  var a = zl(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== kf) || (t.value = n ?? "");
}
function Sf(t, n) {
  var a = zl(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function de(t, n, a, r) {
  var s = zl(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[Uu] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && Mf(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function zl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[fc] ??= {
      [yf]: t.nodeName.includes("-"),
      [xf]: t.namespaceURI === gd
    }
  );
}
var ci = /* @__PURE__ */ new Map();
function Mf(t) {
  var n = t.getAttribute("is") || t.nodeName, a = ci.get(n);
  if (a) return a;
  ci.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Du(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = yl(s);
  }
  return a;
}
function ws(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Ed(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = Io(t) ? Do(o) : o, a(o), Et !== null && r.add(Et), await Ha(), o !== (o = n())) {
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
  en(n) == null && t.value && (a(Io(t) ? Do(t.value) : t.value), Et !== null && r.add(Et)), ko(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Et
      );
      if (r.has(o))
        return;
    }
    Io(t) && s === Do(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function Io(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function Do(t) {
  return t === "" ? null : +t;
}
class Cl {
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
          Cl.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Ef = /* @__PURE__ */ new Cl({
  box: "border-box"
});
function Ya(t, n, a) {
  var r = Ef.observe(t, () => a(t[n]));
  jr(() => (en(() => a(t[n])), r));
}
function Fo(t, n) {
  return t === n || t?.[rr] === n;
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
    return ko(() => {
      l = i, i = [], en(() => {
        Fo(a(...i), t) || (n(t, ...i), l && Fo(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & el; )
        c = c.parent;
      const u = () => {
        i && Fo(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Tf(t, n, a = n) {
  var r = t === "x", s = () => da(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ko(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), jr(s), Es(() => {
    removeEventListener("scroll", s);
  });
}
function eu(t, n) {
  Md(window, ["resize"], () => da(() => n(window[t])));
}
function oe(t, n, a, r) {
  var s = !0, o = (a & cd) !== 0, l = (a & ud) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ bs(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let v;
  if (o) {
    var h = rr in t || Yu in t;
    v = Er(t, n)?.set ?? (h && n in t ? (P) => t[n] = P : void 0);
  }
  var g, S = !1;
  o ? [g, S] = kd(() => (
    /** @type {V} */
    t[n]
  )) : g = /** @type {V} */
  t[n], g === void 0 && r !== void 0 && (g = d(), v && (Qu(), v(g)));
  var b;
  if (b = () => {
    var P = (
      /** @type {V} */
      t[n]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (a & id) === 0)
    return b;
  if (v) {
    var w = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, z) {
        return arguments.length > 0 ? ((!z || w || S) && v(z ? b() : P), P) : b();
      })
    );
  }
  var M = !1, y = ((a & ld) !== 0 ? bs : Ss)(() => (M = !1, b()));
  o && e(y);
  var E = (
    /** @type {Effect} */
    Tt
  );
  return (
    /** @type {() => V} */
    (function(P, z) {
      if (arguments.length > 0) {
        const O = z ? e(y) : o ? At(P) : P;
        return x(y, O), M = !0, i !== void 0 && (i = O), P;
      }
      return Ra && M || (E.f & Nn) !== 0 ? y.v : e(y);
    })
  );
}
function cn(t) {
  pn === null && hc(), Rt(() => {
    const n = en(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function Af(t) {
  pn === null && hc(), cn(() => () => en(t));
}
const Rf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Rf);
const Js = [768, 1536], Pf = 0.9, fn = globalThis.document?.documentElement.dataset.hosted !== void 0, tu = /* @__PURE__ */ new Set();
function zf(t = []) {
  for (const n of t) tu.add(n);
}
const Ol = (t, n) => `/${t}/${n}.webp${tu.has(n) ? "?hidden" : ""}`, Sr = (t, n = fn) => n ? `/p/384/${t}` : Ol("t", t), ui = (t, n = fn) => n ? `/p/160/${t}` : Ol("t", t), Qa = (t) => Js.find((n) => t * Pf <= n) ?? Js[Js.length - 1], co = (t, n = 1 / 0, a = fn) => a ? `/p/${Qa(n)}/${t}` : Ol(Qa(n) === Js[0] ? "m" : "d", t);
function Cf(t) {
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
  const a = await fetch(t + Cf(n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && zf(r.hidden), r;
}
async function ga(t, n) {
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
function di(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Nt = {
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
  counts: (t, n) => Cn("/api/triage/counts", { ...di(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Cn("/api/triage/files"),
  screen: (t, n = {}) => Cn("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Cn("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => Cn("/api/triage/page", { ...di(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Cn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => ga("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => ga("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => ga("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => ga("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Cn("/api/people"),
  faces: (t) => Cn("/api/people/faces", t),
  name: (t) => ga("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => Cn("/api/out", t),
  hide: (t, n) => ga("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => ga("/api/stack", t),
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
  revealPhoto: (t) => ga("/api/reveal", { id: t }),
  revealOrigin: (t) => ga("/api/reveal", { origin: t }),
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
function Of() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function nu(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const fi = ["B", "KB", "MB", "GB", "TB"];
function In(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < fi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${fi[a]}`;
}
function gt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Lf, Nf] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function Ma(t, n = "long") {
  return (n === "long" ? Lf : Nf).format(Eo(t));
}
const If = new Intl.DateTimeFormat(void 0, { month: "long" }), Ll = new Intl.DateTimeFormat(void 0, { month: "short" }), Df = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), au = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Eo(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function Ff(t) {
  return t ? { name: Ll.format(Eo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function jf(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Eo(t);
  return {
    month: Ll.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: au.format(a)
  };
}
function Bf(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = Eo(t), s = t.slice(0, 4), o = Df.format(r), l = au.format(r);
  return n && a >= 164 ? [[(a >= 202 ? If : Ll).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const Nl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], ru = "photos.days";
function qf() {
  const t = localStorage.getItem(ru);
  return Nl.some(({ value: n }) => n === t) ? t : "above";
}
function Hf(t) {
  return localStorage.setItem(ru, t), t;
}
async function pa(t, n) {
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
const hi = 2e3, jn = {
  status: () => pa(""),
  drives: () => pa("/drives"),
  shots: () => pa("/shots"),
  pick: () => pa("/pick", {}),
  scan: (t) => pa("/scan", t === void 0 ? {} : { source: t }),
  add: () => pa("/add", {}),
  stop: () => pa("/stop", {}),
  drop: () => pa("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += hi)
      await pa("/choose", { [t]: n.slice(a, a + hi) });
  }
}, ul = (t) => `/api/import/t/${t.s}.webp`, Yf = (t) => `/api/import/p/${t.s}.webp`, Uf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, uo = (t) => Uf[t.hint], su = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", dl = (t) => t ? Ma(t) : "No reliable date";
function Wf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function To(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const fl = (t, n, a = n + "s") => `${gt(t)} ${t === 1 ? n : a}`, hl = (t, n) => [t && fl(t, "photo"), n && fl(n, "video")].filter(Boolean).join(" and "), vl = "http://www.w3.org/2000/svg", $a = {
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
}, xa = {
  ...$a,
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
}, Kf = [
  { dark: "tint", light: "tintLight", base: $a },
  { dark: "sheet", light: "sheetLight", base: xa },
  { dark: "control", light: "controlLight", base: xa },
  { dark: "ink", light: "inkLight", base: xa },
  { dark: "tally", light: "tallyLight", base: xa },
  { dark: "tallyInk", light: "tallyInkLight", base: xa }
], gl = /* @__PURE__ */ new Set();
let qn = { ...xa };
function Gf() {
  return qn;
}
function jo(t) {
  qn = Zf(t), Il();
  for (const n of gl) n(qn);
  return qn;
}
function Vf(t) {
  return gl.add(t), () => gl.delete(t);
}
function hs(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function Xf(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: hn(hs(t.r, n.r), 0, 255),
    g: hn(hs(t.g, n.g), 0, 255),
    b: hn(hs(t.b, n.b), 0, 255),
    a: hn(hs(t.a, n.a), 0, 1)
  };
}
function Zf(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(xa))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = Xf(n[r], s) : a[r] = hs(n[r], s);
  return a;
}
function Dn({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${Zt(r, 3)})`;
}
function Zt(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function vi(t, n) {
  const a = 0.4 + hn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - hn(n, 0, 100) / 100) };
}
function gi(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? hn(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return hn(o ** (0.1 + hn(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Jf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Qf(t, n, a) {
  const r = hn(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const S = g / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / r), l * Math.sin(S) ** (2 / r)]);
  }
  const v = [], h = (g, S, b, w) => {
    let M = Math.atan2(g, -S);
    M < 0 && (M += Math.PI * 2);
    let y = Math.atan2(w, b);
    y < 0 && (y += Math.PI * 2);
    const E = Zt(gi(y, a), 3);
    v.push(`rgba(255, 255, 255, ${E}) ${Zt(M / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, S, b] of Jf)
    for (let w = 0; w <= u; w++) {
      const [M, y] = d[b ? u - w : w];
      h(g * (i + M), S * (c + y), g * M ** (r - 1), -S * y ** (r - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Zt(gi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Il() {
  const t = qn, n = document.documentElement.style, a = vi(t.refFresnelRange, t.refFresnelHardness), r = vi(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${Zt(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${Zt(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", Dn(t.tint)), n.setProperty("--glass-tint-light", Dn(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", Dn(t.sheet)), n.setProperty("--glass-tint-sheet-light", Dn(t.sheetLight)), n.setProperty("--glass-ctl-dark", Dn(t.control)), n.setProperty("--glass-ctl-light", Dn(t.controlLight)), n.setProperty("--glass-text-dark", Dn(t.ink)), n.setProperty("--glass-text-light", Dn(t.inkLight)), n.setProperty("--glass-tint-tally-dark", Dn(t.tally)), n.setProperty("--glass-tint-tally-light", Dn(t.tallyLight)), n.setProperty("--glass-text-tally-dark", Dn(t.tallyInk)), n.setProperty("--glass-text-tally-light", Dn(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${Zt(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${Zt(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${Zt(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${Zt(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${Zt(t.shadowX)}px ${Zt(-t.shadowY)}px ${Zt(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(Zt(hn(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${Zt(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(Zt(Math.log2(hn(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${Zt(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${Zt(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Zt(hn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${Zt(r.width)}px`), n.setProperty("--glass-glare-blur", `${Zt(r.blur)}px`);
}
function hn(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function $f(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const eh = 0.75;
function th(t, n, a) {
  const r = t / 2, s = n / 2, o = hn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, g) => $f(h - r, g - s, r, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, S = Math.asin(hn(g * g, 0, 1)), b = Math.asin(hn(Math.sin(S) / c, 0, 1));
    v[h] = Math.tan(S - b) * i;
  }
  return (h, g) => {
    const S = Math.max(-u(h, g), eh);
    if (S >= i) return null;
    const b = v[Math.round(S / i * d)];
    if (b === 0) return null;
    const w = 0.75, M = u(h + w, g) - u(h - w, g), y = u(h, g + w) - u(h, g - w), E = Math.hypot(M, y);
    if (E === 0) return null;
    const P = -b / E;
    return { dx: M * P, dy: y * P };
  };
}
function nh(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let b = 0; b < o; b++)
    for (let w = 0; w < s; w++) {
      const M = r((w + 0.5) / a, (b + 0.5) / a);
      if (!M) continue;
      const y = b * s + w;
      v[y] = M.dx, h[y] = M.dy;
      const E = Math.hypot(M.dx, M.dy);
      E > g && (g = E);
    }
  const S = g > 0 ? 127 / g : 0;
  for (let b = 0; b < d; b++) {
    const w = b * 4;
    u[w] = 128 + hn(Math.round(v[b] * S), -127, 127), u[w + 1] = 128 + hn(Math.round(h[b] * S), -127, 127), u[w + 2] = 128, u[w + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Bo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function qo(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Zt(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const ah = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _r = null, rh = 0;
function sh() {
  if (_r) return _r;
  const t = document.createElementNS(vl, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), _r = document.createElementNS(vl, "defs"), t.appendChild(_r), document.body.appendChild(t), _r.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${ah}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _r;
}
function an(t) {
  const n = `glass-refract-${++rh}`, a = document.createElementNS(vl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), sh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const v = matchMedia("(pointer: coarse)").matches;
  function h() {
    t.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), t.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function g() {
    const z = getComputedStyle(t), O = z.borderTopLeftRadius, B = Number.parseFloat(z.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: O.endsWith("px") ? Number.parseFloat(O) : qn.shapeRadius,
      shapeRoundness: B ? 2 ** B : qn.shapeRoundness
    };
  }
  function S() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", Qf(r, s, g()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const z = g(), O = nh(r, s, o, th(r, s, z)), B = z.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${O.url}" result="map"/>` + qo(O.scale * (1 + B), Bo[0], "r") + qo(O.scale, Bo[1], "g") + qo(O.scale * (1 - B), Bo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, h();
    const Y = getComputedStyle(t).backdropFilter.includes("url(");
    Y || (d = "", h()), t.classList.toggle("bends", Y), u = c.map((U) => qn[U]).join(" ");
  }
  function w() {
    v || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const M = new ResizeObserver(([z]) => {
    const O = z.borderBoxSize?.[0], B = O ? { w: Math.round(O.inlineSize), h: Math.round(O.blockSize) } : { w: Math.round(z.contentRect.width), h: Math.round(z.contentRect.height) };
    B.w === r && B.h === s || (r = B.w, s = B.h, S(), w());
  });
  M.observe(t);
  let y = null;
  function E() {
    y?.removeEventListener("change", E), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", E), w();
  }
  E();
  const P = Vf(() => {
    S(), c.map((z) => qn[z]).join(" ") !== u ? w() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), M.disconnect(), y.removeEventListener("change", E), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var oh = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), lh = /* @__PURE__ */ A("<section><!> <!></section>");
function Dl(t, n) {
  let a = oe(n, "title", 3, ""), r = oe(n, "middle", 3, !1);
  var s = lh();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = oh(), v = f(d);
      F(() => j(v, a())), k(u, d);
    };
    ae(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  As(c, () => n.children), nn(s, (u) => an?.(u)), F(() => o = He(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), k(t, s);
}
var ih = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), ch = /* @__PURE__ */ Pn('<path d="m15 25 6.5 6.5L34 18"></path>'), uh = /* @__PURE__ */ Pn('<path d="M24 14v13M24 33.5v.1"></path>'), dh = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), fh = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), hh = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), vh = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), gh = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), ph = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), mh = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function bh(t, n) {
  St(n, !0);
  const a = (i) => {
    var c = ih(), u = f(c);
    F(
      (d) => {
        de(c, "title", n.batch.source), j(u, d);
      },
      [() => To(n.batch.source)]
    ), k(i, c);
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
  Dl(t, {
    middle: !0,
    children: (i, c) => {
      var u = mh(), d = Ge(u);
      let v;
      var h = p(f(d));
      {
        var g = (Y) => {
          var U = ch();
          k(Y, U);
        }, S = (Y) => {
          var U = uh();
          k(Y, U);
        };
        ae(h, (Y) => {
          e(r).complete ? Y(g) : Y(S, -1);
        });
      }
      var b = p(d, 2);
      {
        var w = (Y) => {
          var U = dh(), R = p(Ge(U), 2), N = p(f(R));
          a(N), k(Y, U);
        }, M = (Y) => {
          var U = fh(), R = p(Ge(U), 2), N = f(R);
          a(N), k(Y, U);
        }, y = (Y) => {
          var U = gh(), R = p(Ge(U), 2), N = f(R), I = p(N);
          a(I);
          var Z = p(I), q = p(R, 2), he = f(q);
          pt(he, 17, () => e(r).problems, (G) => G.name + G.why, (G, ye) => {
            var fe = hh(), ve = f(fe), ce = f(ve), H = p(ve, 2), te = f(H);
            F(() => {
              j(ce, e(ye).name), j(te, e(ye).why);
            }), k(G, fe);
          });
          var Q = p(he, 2);
          {
            var J = (G) => {
              var ye = vh(), fe = f(ye);
              F((ve) => j(fe, `and ${ve ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), k(G, ye);
            };
            ae(Q, (G) => {
              e(r).problem_count > e(r).problems.length && G(J);
            });
          }
          F(
            (G) => {
              j(N, `${G ?? ""} in `), j(Z, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => fl(e(r).problem_count, "file")]
          ), k(Y, U);
        };
        ae(b, (Y) => {
          e(r).complete ? Y(w) : e(r).checked ? Y(y, -1) : Y(M, 1);
        });
      }
      var E = p(b, 2);
      pt(E, 21, () => e(l), ([Y, U]) => Y, (Y, U) => {
        var R = /* @__PURE__ */ W(() => ar(e(U), 2));
        let N = () => e(R)[0], I = () => e(R)[1];
        var Z = ph(), q = f(Z), he = f(q), Q = p(q), J = f(Q);
        F(() => {
          j(he, N()), j(J, I());
        }), k(Y, Z);
      });
      var P = p(E, 2), z = f(P), O = p(z, 2), B = f(O);
      F(() => {
        v = He(d, 0, "mark svelte-7wjaef", null, v, { bad: !e(r).complete }), j(B, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), ne("click", z, function(...Y) {
        n.onread?.apply(this, Y);
      }), ne("click", O, () => {
        n.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Mt();
}
Pt(["click"]);
const _h = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Fl(t) {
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
  const o = os(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = _h[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = os(d)[os(d).indexOf(n) + u];
    else if (d) {
      const v = os(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...a.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? os(h) : [];
      i = g.find((S) => S.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function os(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function fo(t, { duration: n = 170 } = {}) {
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
var wh = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), yh = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function ou(t, n) {
  St(n, !0);
  let a = oe(n, "items", 19, () => []), r = oe(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ se(null), o = /* @__PURE__ */ se(0), l = /* @__PURE__ */ se(0);
  Rt(() => {
    x(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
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
  var c = yh();
  kt("pointerdown", Qt, (d) => e(s) && !e(s).contains(d.target) && r()()), kt("scroll", Qt, () => r()()), kt("blur", Qt, () => r()()), kt("keydown", Qt, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  pt(c, 21, a, (d) => d.label, (d, v) => {
    var h = wh(), g = f(h), S = f(g);
    F(() => j(S, e(v).label)), ne("click", h, () => i(e(v))), k(d, h);
  }), mn(c, (d) => x(s, d), () => e(s)), nn(c, (d) => an?.(d)), F(() => u = Lt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), ne("keydown", c, function(...d) {
    Fl?.apply(this, d);
  }), ne("contextmenu", c, (d) => d.preventDefault()), ta(1, c, () => fo, () => ({ duration: 140 })), ta(2, c, () => fo, () => ({ duration: 90 })), k(t, c), Mt();
}
Pt(["keydown", "contextmenu", "click"]);
var xh = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), kh = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ho(t, n) {
  St(n, !0);
  let a = oe(n, "no", 3, "Keep reviewing"), r = oe(n, "lasting", 3, !1), s = /* @__PURE__ */ se(void 0);
  Rt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = kh(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  As(u, () => n.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (w) => {
      var M = xh(), y = f(M);
      F(() => j(y, a())), ne("click", M, function(...E) {
        n.onno?.apply(this, E);
      }), k(w, M);
    };
    ae(v, (w) => {
      a() && w(h);
    });
  }
  var g = p(v, 2);
  let S;
  var b = f(g);
  nn(o, (w) => an?.(w)), mn(o, (w) => x(s, w), () => e(s)), F(() => {
    de(o, "aria-label", n.title), j(c, n.title), S = He(g, 1, "menu svelte-boz1c", null, S, { go: !r(), lasting: r() }), j(b, n.yes);
  }), kt("cancel", o, (w) => {
    w.preventDefault(), n.onno();
  }), ne("click", o, (w) => w.target === e(s) && n.onno()), ne("keydown", o, (w) => w.stopPropagation()), ne("click", g, function(...w) {
    n.onyes?.apply(this, w);
  }), k(t, o), Mt();
}
Pt(["click", "keydown"]);
const Xa = 236, Sh = 300, Mr = 6, Qs = 8, pl = 12, Mh = 42, pi = 58, lu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function iu(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: su(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Eh(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = mi(a, s, r, n)), s = [];
  }, l = iu(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    a.push({ day: i, top: r, height: pi, indices: u }), r += pi;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Za([v], n) < Xa * 0.8) {
        o();
        const S = [[]];
        for (const w of d.items)
          Za([{ unit: d, items: S.at(-1) }], n) <= Xa && S.push([]), S.at(-1).push(w);
        const b = Za([{ unit: d, items: S[0] }], n);
        S.forEach((w, M) => {
          const y = M === S.length - 1;
          r = mi(a, [{ unit: d, items: w, first: !M, last: y }], r, n, b);
        });
        continue;
      }
      const h = Za(s, n), g = Za([...s, v], n);
      s.length && g < Xa && Xa / g > h / Xa && o(), s.push(v), Za(s, n) <= Xa && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ar = (t) => t.unit.items.length > 1;
function cu(t, n) {
  return Ar(t) || Ar(n) ? pl : Mr;
}
function Za(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= Mr * (s.items.length - 1) + (Ar(s) ? Qs * 2 : 0), o && (a -= cu(t[o - 1], s));
    for (const l of s.items) r += lu(l);
  }), r ? a / r : 1 / 0;
}
function mi(t, n, a, r, s = 0) {
  const o = Za(n, r), l = s ? Math.min(o, s) : o <= Sh ? o : Xa, i = Math.round(l), c = n.some(Ar), { first: u, last: d } = n[0], v = c && u ? Mh : 0, h = d ? Qs : Mr;
  c && t.at(-1)?.panels?.length === 0 && (a += pl - Mr);
  const g = [], S = [];
  let b = 0;
  n.forEach((M, y) => {
    y && (b += cu(n[y - 1], M));
    const E = Math.round(b);
    if (Ar(M) && (b += Qs), M.items.forEach((P, z) => {
      z && (b += Mr);
      const O = Math.round(b);
      b += lu(P) * l, g.push({ index: P.index, twin: P.twin, x: O, y: v, w: Math.round(b) - O, h: i });
    }), Ar(M)) {
      b += Qs;
      const { g: P, size: z } = M.unit, O = s ? r : Math.round(b) - E;
      S.push({ g: P, size: z, x: E, w: O, h: v + i + h, label: u, last: d });
    }
  });
  const w = v + i + (c ? h : 0);
  return t.push({ top: a, height: w, tiles: g, panels: S }), a + w + (c ? d ? pl : 0 : Mr);
}
function Th(t, n, a) {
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
function Ah(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Yo(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const $s = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function uu(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Rh = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function bi(t, n, a, r = uu(n)) {
  const s = n.filter((l) => $s[t].has(l, r, a)), o = iu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Ph(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function jl(t) {
  try {
    const n = Uint8Array.from(atob(t), (I) => I.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, v = r >> 15, h = Math.max(3, v ? c ? 5 : 7 : r & 7), g = Math.max(3, v ? r & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, b = 0;
    const w = (I, Z, q) => {
      const he = [];
      for (let Q = 0; Q < Z; Q++)
        for (let J = Q ? 0 : 1; J * Z < I * (Z - Q); J++) {
          const G = n[S + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          he.push((G / 7.5 - 1) * q);
        }
      return he;
    }, M = w(h, g, i), y = w(3, 3, u * 1.25), E = w(3, 3, d * 1.25), P = h / g, z = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), O = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), B = document.createElement("canvas");
    B.width = z, B.height = O;
    const Y = B.getContext("2d", { willReadFrequently: !0 }), U = Y.createImageData(z, O), R = [], N = [];
    for (let I = 0, Z = 0; I < O; I++)
      for (let q = 0; q < z; q++, Z += 4) {
        let he = s, Q = o, J = l;
        for (let ve = 0; ve < h; ve++) R[ve] = Math.cos(Math.PI / z * (q + 0.5) * ve);
        for (let ve = 0; ve < g; ve++) N[ve] = Math.cos(Math.PI / O * (I + 0.5) * ve);
        for (let ve = 0, ce = 0; ve < g; ve++)
          for (let H = ve ? 0 : 1; H * g < h * (g - ve); H++, ce++)
            he += M[ce] * R[H] * N[ve] * 2;
        for (let ve = 0, ce = 0; ve < 3; ve++)
          for (let H = ve ? 0 : 1; H < 3 - ve; H++, ce++) {
            const te = R[H] * N[ve] * 2;
            Q += y[ce] * te, J += E[ce] * te;
          }
        const G = he - 2 / 3 * Q, ye = (3 * he - G + J) / 2, fe = ye - J;
        U.data[Z] = Math.max(0, Math.min(255, Math.round(255 * ye))), U.data[Z + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), U.data[Z + 2] = Math.max(0, Math.min(255, Math.round(255 * G))), U.data[Z + 3] = 255;
      }
    return Y.putImageData(U, 0, 0), B.toDataURL();
  } catch {
    return null;
  }
}
var zh = /* @__PURE__ */ A("<span> </span>"), Ch = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Oh = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Lh(t, n) {
  St(n, !0);
  const a = /* @__PURE__ */ W(() => [
    n.best && "Best",
    uo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Oh();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  pt(c, 20, () => e(a), (g) => g, (g, S) => {
    var b = zh();
    let w;
    var M = f(b);
    F(
      (y) => {
        w = He(b, 1, "svelte-1q5l86f", null, w, y), j(M, S);
      },
      [
        () => ({ best: S === "Best", hint: S === uo(n.shot) })
      ]
    ), k(g, b);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var S = Gt("Discard");
      k(g, S);
    }, h = (g) => {
      var S = Ch(), b = Ge(S), w = f(b);
      F(() => j(w, n.shot.old ? "Turned down before" : "Discarded")), k(g, S);
    };
    ae(d, (g) => {
      n.kept ? g(v) : g(h, -1);
    });
  }
  F(
    (g, S) => {
      s = He(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), de(r, "data-shot", n.shot.s), de(r, "data-at", n.box.index), o = Lt(r, "", o, g), de(l, "aria-label", n.shot.files[0]), de(i, "src", S), de(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${jl(n.shot.th)})` : null
      }),
      () => ul(n.shot)
    ]
  ), ne("contextmenu", r, function(...g) {
    n.onmenu?.apply(this, g);
  }), ne("click", l, function(...g) {
    n.onopen?.apply(this, g);
  }), ne("click", u, function(...g) {
    n.onflip?.apply(this, g);
  }), k(t, r), Mt();
}
Pt(["contextmenu", "click"]);
const du = "photos.theme", fu = "dark";
function Bl() {
  return document.documentElement.dataset.theme === "light" ? "light" : fu;
}
function Nh() {
  const t = localStorage.getItem(du), n = t === "dark" || t === "light" ? t : fu;
  return document.documentElement.dataset.theme = n, n;
}
function ql(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(du, t), t;
}
var Ih = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Dh = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Fh = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ml(t, n) {
  St(n, !0);
  let a = /* @__PURE__ */ se(At(Bl()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Fh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Ih();
      k(u, d);
    }, c = (u) => {
      var d = Dh();
      k(u, d);
    };
    ae(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    de(s, "title", e(r)), de(s, "aria-label", e(r));
  }), ne("click", s, () => x(a, ql(e(a) === "dark" ? "light" : "dark"), !0)), k(t, s), Mt();
}
Pt(["click"]);
var jh = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67"> </h1>'), Bh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ao(t, n) {
  St(n, !0);
  let a = oe(n, "title", 3, "Add photos"), r = oe(n, "children", 3, void 0), s = oe(n, "wide", 3, !1), o = oe(n, "height", 15, 0);
  var l = Bh();
  let i;
  var c = f(l), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  {
    var g = (M) => {
      var y = Ln(), E = Ge(y);
      As(E, r), k(M, y);
    }, S = (M) => {
      var y = jh(), E = f(y);
      F(() => j(E, a())), k(M, y);
    };
    ae(h, (M) => {
      r() ? M(g) : M(S, -1);
    });
  }
  var b = p(v, 2), w = f(b);
  ml(w, {}), nn(c, (M) => an?.(M)), jr(() => Ya(c, "clientHeight", o)), F(() => i = He(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), ne("click", d, () => location.assign("/")), k(t, l), Mt();
}
Pt(["click"]);
var qh = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), Hh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), Yh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), Uh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Wh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Kh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Gh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Vh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Xh = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Zh(t, n) {
  St(n, !0);
  const a = 15, r = /* @__PURE__ */ W(() => n.members[n.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? n.group.find((X) => X.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const X = n.members.findIndex((ze) => ze.g === e(r).g), ie = n.members.filter((ze) => ze.g === e(r).g).length, Ie = ie > a ? n.index : X + Math.floor((ie - 1) / 2), Ue = Math.max(0, Math.min(Ie - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(Ue, Ue + a).map((ze, Re) => ({ item: ze, at: Ue + Re }));
  }), l = /* @__PURE__ */ W(() => n.members.map((X, ie) => ({ item: X, at: ie })).filter(({ item: X, at: ie }) => Math.abs(ie - n.index) < 2 || X.g === e(r).g && Math.abs(ie - n.index) < 12));
  let i = /* @__PURE__ */ se(0), c = /* @__PURE__ */ se(0);
  function u(X) {
    if (!X.w || !X.h) return { w: e(i), h: e(c) };
    const ie = Math.min(e(i) / X.w, e(c) / X.h);
    return { w: Math.round(X.w * ie), h: Math.round(X.h * ie) };
  }
  let d = /* @__PURE__ */ se(null);
  Rt(() => {
    e(d).showModal(), e(d).focus();
  });
  let v = /* @__PURE__ */ se(null);
  Rt(() => {
    n.index, e(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Xh(), g = f(h), S = f(g), b = f(S), w = p(S, 2), M = f(w), y = p(w, 2);
  {
    var E = (X) => {
      var ie = qh(), Ie = f(ie);
      F((Ue) => j(Ie, Ue), [() => uo(e(r))]), k(X, ie);
    }, P = /* @__PURE__ */ W(() => uo(e(r)));
    ae(y, (X) => {
      e(P) && X(E);
    });
  }
  var z = p(y, 4), O = f(z), B = p(z, 2);
  nn(B, (X) => an?.(X));
  var Y = p(g, 2), U = f(Y);
  nn(U, (X) => an?.(X));
  var R = p(U, 2);
  let N;
  var I = f(R);
  pt(I, 21, () => e(l), ({ item: X, at: ie }) => X.s, (X, ie) => {
    let Ie = () => e(ie).item, Ue = () => e(ie).at;
    const ze = /* @__PURE__ */ W(() => u(Ie()));
    var Re = Hh();
    let Ve, at;
    F(
      ($e, ft) => {
        de(Re, "src", $e), Ve = He(Re, 1, "svelte-nogjv9", null, Ve, { now: Ue() === n.index }), at = Lt(Re, "", at, ft);
      },
      [
        () => Yf(Ie()),
        () => ({
          width: `${e(ze).w ?? ""}px`,
          height: `${e(ze).h ?? ""}px`,
          "background-image": `url(${ul(Ie()) ?? ""})`
        })
      ]
    ), k(X, Re);
  });
  var Z = p(I, 2);
  {
    var q = (X) => {
      var ie = Yh();
      k(X, ie);
    };
    ae(Z, (X) => {
      e(s) && X(q);
    });
  }
  var he = p(R, 2);
  {
    var Q = (X) => {
      const ie = /* @__PURE__ */ W(() => u(e(s)));
      var Ie = Uh(), Ue = f(Ie), ze = f(Ue);
      let Re;
      var Ve = p(Ue, 2), at = f(Ve);
      F(
        ($e) => {
          de(ze, "src", `/d/${e(s).s ?? ""}.webp?now`), Re = Lt(ze, "", Re, {
            width: `${e(ie).w ?? ""}px`,
            height: `${e(ie).h ?? ""}px`
          }), j(at, `Already in your library${$e ?? ""}`);
        },
        [
          () => e(s).t ? `, ${dl(e(s).t.slice(0, 10))}` : ""
        ]
      ), k(X, Ie);
    };
    ae(he, (X) => {
      e(s) && X(Q);
    });
  }
  var J = p(he, 2);
  nn(J, (X) => an?.(X));
  var G = p(Y, 2), ye = f(G);
  pt(ye, 21, () => e(o), ({ item: X, at: ie }) => X.s, (X, ie) => {
    let Ie = () => e(ie).item, Ue = () => e(ie).at;
    var ze = Wh();
    let Re;
    var Ve = f(ze);
    F(
      (at) => {
        Re = He(ze, 1, "small svelte-nogjv9", null, Re, {
          now: Ue() === n.index,
          out: !n.kept[Ie().s],
          linked: Ue() > 0 && n.members[Ue() - 1].g === Ie().g
        }), de(ze, "aria-label", Ie().files[0]), de(Ve, "src", at);
      },
      [() => ul(Ie())]
    ), ne("click", ze, () => n.ongo(Ue() - n.index)), k(X, ze);
  }), mn(ye, (X) => x(v, X), () => e(v));
  var fe = p(ye, 2), ve = f(fe);
  {
    var ce = (X) => {
      var ie = Gh(), Ie = f(ie);
      {
        var Ue = (Re) => {
          var Ve = Kh(), at = p(Ge(Ve));
          F(() => j(at, ` of ${n.group.length ?? ""}`)), k(Re, Ve);
        }, ze = (Re) => {
          var Ve = Gt();
          F((at) => j(Ve, `${at ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), k(Re, Ve);
        };
        ae(Ie, (Re) => {
          n.best ? Re(Ue) : Re(ze, -1);
        });
      }
      k(X, ie);
    };
    ae(ve, (X) => {
      n.group.length > 1 && X(ce);
    });
  }
  var H = p(ve, 2);
  let te;
  var me = f(H), ge = p(H, 2), Me = f(ge), Ae = p(Me), Fe = f(Ae), pe = p(ge, 2);
  {
    var Ee = (X) => {
      var ie = Vh();
      ne("click", ie, function(...Ie) {
        n.onbest?.apply(this, Ie);
      }), k(X, ie);
    };
    ae(pe, (X) => {
      n.group.length > 1 && X(Ee);
    });
  }
  nn(fe, (X) => an?.(X)), mn(h, (X) => x(d, X), () => e(d)), F(
    (X, ie, Ie, Ue) => {
      de(h, "aria-label", e(r).files[0]), j(b, X), j(M, `${ie ?? ""}${Ie ?? ""} · ${Ue ?? ""}`), j(O, `${n.index + 1} of ${n.members.length ?? ""}`), U.disabled = n.index === 0, N = He(R, 1, "svelte-nogjv9", null, N, { out: !n.kept[e(r).s] }), J.disabled = n.index === n.members.length - 1, te = He(H, 1, "state svelte-nogjv9", null, te, { gone: !n.kept[e(r).s] }), j(me, n.kept[e(r).s] ? "Keeping" : "Discarded"), j(Me, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), j(Fe, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => dl(su(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => In(e(r).bytes)
    ]
  ), kt("cancel", h, (X) => {
    X.preventDefault(), n.onclose();
  }), kt("wheel", h, (X) => X.preventDefault()), ne("click", B, function(...X) {
    n.onclose?.apply(this, X);
  }), ne("click", U, () => n.ongo(-1)), Ya(I, "clientWidth", (X) => x(i, X)), Ya(I, "clientHeight", (X) => x(c, X)), ne("click", J, () => n.ongo(1)), ne("click", ge, function(...X) {
    n.onflip?.apply(this, X);
  }), k(t, h), Mt();
}
Pt(["click"]);
var Jh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Qh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), $h = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ev = /* @__PURE__ */ A("<div><!></div>"), tv = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), nv = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), av = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), rv = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), sv = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ov = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), _i = /* @__PURE__ */ A("<li> </li>"), lv = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), iv = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), cv = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), uv = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), dv = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), fv = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function hv(t, n) {
  St(n, !0);
  let a = oe(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ se([]), o = /* @__PURE__ */ se(At({})), l = /* @__PURE__ */ se(!1), i = /* @__PURE__ */ se(""), c = /* @__PURE__ */ se("all"), u = /* @__PURE__ */ se([]), d = /* @__PURE__ */ se(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ se(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ se(!1), S = /* @__PURE__ */ se(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ se([]), w = /* @__PURE__ */ se(
    null
    // `{x, y, shot}` under a right click
  ), M = /* @__PURE__ */ se(0), y = /* @__PURE__ */ se(0), E = /* @__PURE__ */ se(800), P = /* @__PURE__ */ se(56);
  const z = /* @__PURE__ */ W(() => uu(e(s))), O = /* @__PURE__ */ W(() => new Set([...e(z).values()].filter((re) => re.length > 1).map((re) => Yo(re).s))), B = /* @__PURE__ */ W(() => Eh(e(u), e(M))), Y = /* @__PURE__ */ W(() => e(B).rows.filter((re) => re.top + re.height > e(y) - r && re.top < e(y) + e(E) + r)), U = /* @__PURE__ */ W(() => {
    const re = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ue of e(s))
      e(o)[ue.s] ? (re.keeping += 1, re.bytes += ue.bytes, ue.k === "video" && (re.videos += 1)) : ue.old || (re.discarding += 1);
    return re;
  }), R = /* @__PURE__ */ W(() => hl(e(U).keeping - e(U).videos, e(U).videos)), N = /* @__PURE__ */ W(() => Object.keys($s).map((re) => [
    re,
    e(s).reduce((ue, Oe) => ue + ($s[re].has(Oe, e(z), e(o)) ? 1 : 0), 0)
  ]));
  async function I() {
    try {
      x(s, Rh((await jn.shots()).shots)), x(o, Object.fromEntries(e(s).map((re) => [re.s, re.keep])), !0), e(l) ? x(u, bi(e(c), e(s), e(o))) : await Q(q.view ?? e(c)), x(l, !0);
    } catch (re) {
      x(i, re.message, !0);
    }
  }
  const Z = "photos.import.places";
  let q = {};
  const he = () => {
    e(l) && (q = {
      ...q,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(Z, JSON.stringify(q)));
  };
  cn(() => {
    const re = JSON.parse(sessionStorage.getItem(Z) ?? "{}");
    re.of === n.batch.created_at && (q = re), I();
  });
  async function Q(re) {
    he();
    const ue = re === e(c) && e(l) ? 0 : q[re] ?? 0;
    x(c, re, !0), x(u, bi(re, e(s), e(o), e(z))), x(d, 0), x(v, h = !1, !0), await Ha(), scrollTo(0, ue);
  }
  let J = Promise.resolve();
  function G(re) {
    for (const [ue, Oe] of re) e(o)[ue] = Oe;
    J = J.then(async () => {
      try {
        for (const ue of [!0, !1]) {
          const Oe = re.filter((Pe) => Pe[1] === ue).map((Pe) => Pe[0]);
          Oe.length && await jn.choose(ue ? "keep" : "discard", Oe);
        }
        x(i, "");
      } catch (ue) {
        await I(), x(i, `That was not saved. ${ue.message}`);
      }
    });
  }
  function ye(re) {
    const ue = re.filter(([Oe, Pe]) => e(o)[Oe.s] !== Pe).map(([Oe, Pe]) => [Oe.s, Pe]);
    return ue.length ? (x(b, [
      ...e(b),
      ue.map(([Oe, Pe]) => [Oe, !Pe])
    ]), G(ue), !0) : !1;
  }
  function fe() {
    const re = e(b).at(-1);
    if (!re) return;
    x(b, e(b).slice(0, -1)), G(re);
    const ue = e(u).findIndex((Oe) => Oe.s === re[0][0]);
    ue >= 0 && me(ue);
  }
  const ve = (re, ue) => ye(e(z).get(re).map((Oe) => [Oe, ue]));
  function ce(re) {
    const ue = Yo(e(z).get(re));
    ye(e(z).get(re).map((Oe) => [Oe, Oe === ue])), e(g) && e(u).includes(ue) && me(e(u).indexOf(ue));
  }
  function H(re) {
    x(d, re, !0), h = x(g, !0);
  }
  function te(re) {
    const ue = [
      { label: "Open", run: () => H(e(u).indexOf(re)) },
      {
        label: e(o)[re.s] ? "Discard" : "Keep",
        run: () => ye([[re, !e(o)[re.s]]])
      }
    ];
    return e(z).get(re.g).length < 2 ? ue : [
      ...ue,
      {
        label: "Keep only the best alike",
        run: () => ce(re.g)
      },
      { label: "Keep all alike", run: () => ve(re.g, !0) },
      { label: "Discard all alike", run: () => ve(re.g, !1) }
    ];
  }
  async function me(re) {
    x(d, Math.min(Math.max(re, 0), e(u).length - 1), !0), x(v, h = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ha();
    const ue = ge(e(d));
    if (!ue) return;
    const Oe = e(P) + 30;
    ue.top < scrollY ? scrollTo({ top: ue.top - 12 }) : ue.top + ue.height + Oe > scrollY + innerHeight - 90 && scrollTo({ top: ue.top + ue.height + Oe - innerHeight + 90 });
  }
  const ge = (re) => e(B).rows.find((ue) => ue.tiles?.some((Oe) => Oe.index === re));
  function Me() {
    const re = ge(e(d)), ue = re && re.top + e(P) + 30 - scrollY;
    return h && re && ue + re.height > e(P) && ue < innerHeight;
  }
  function Ae(re) {
    if (!re.movementX && !re.movementY) return;
    const ue = re.target.closest("[data-shot]");
    ue && (x(d, Number(ue.dataset.at), !0), h = !0, x(v, !1));
  }
  function Fe(re) {
    if (e(S) || e(w) || !e(u).length || re.altKey || re.metaKey) return;
    const ue = re.key.length === 1 ? re.key.toLowerCase() : re.key, Oe = e(u)[e(d)];
    if (re.ctrlKey) {
      if (ue !== "z") return;
      fe();
    } else if (ue === "Escape") x(g, !1);
    else if (ue === "?") x(S, "keys");
    else if (ue === "u") fe();
    else {
      if ((ue === "Enter" || ue === " ") && re.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (pe.has(ue)) {
        if (!e(g) && !Me()) me(X());
        else if (e(g) && (ue === "ArrowUp" || ue === "ArrowDown"))
          me(Ah(e(u), e(d), ue === "ArrowDown" ? 1 : -1));
        else if (ue.startsWith("Arrow")) me(Th(e(B).rows, e(d), ue));
        else if (ue === "Enter" || ue === " ")
          x(g, !e(g)), x(v, !0);
        else if (ue === "a") ve(Oe.g, !0);
        else if (ue === "b") ce(Oe.g);
        else if (ue === "k") ye([[Oe, !0]]);
        else if ((ue === "x" || ue === "Delete") && re.shiftKey) ve(Oe.g, !1);
        else if (ue === "x" || ue === "Delete") {
          const Pe = e(o)[Oe.s];
          ye([[Oe, !Pe]]), Pe && e(g) && me(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !re.ctrlKey && ue.length === 1 && x(v, h, !0), re.preventDefault();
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
  function Ee(re) {
    const ue = re.filter((Oe) => e(u)[Oe].k === "video").length;
    return hl(re.length - ue, ue);
  }
  function X() {
    return e(B).rows.find((ue) => ue.tiles?.some((Oe) => Oe.index !== void 0) && ue.top >= scrollY)?.tiles.find((ue) => ue.index !== void 0).index ?? 0;
  }
  function ie(re) {
    const ue = e(z).get(re.g), Oe = ue.filter((rt) => e(o)[rt.s]), Pe = re.size < ue.length ? `${re.size} of ${ue.length} alike` : `${ue.length} alike`;
    return {
      several: ue.length > 1,
      says: ue.length > 1 ? Pe : "Like one you have",
      twin: ue.length > 1 && ue.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: Oe.length < ue.length ? `keeping ${Oe.length ? gt(Oe.length) : "none"}` : "",
      best: Oe.length === 1 && Oe[0] === Yo(ue),
      all: Oe.length === ue.length,
      none: !Oe.length
    };
  }
  var Ie = fv();
  kt("keydown", Qt, Fe), kt("pagehide", Qt, he);
  var Ue = Ge(Ie);
  Ao(Ue, {
    wide: !0,
    get height() {
      return e(P);
    },
    set height(re) {
      x(P, re, !0);
    },
    children: (re, ue) => {
      var Oe = Ln(), Pe = Ge(Oe);
      pt(Pe, 17, () => e(N), ([rt, lt]) => rt, (rt, lt) => {
        var et = /* @__PURE__ */ W(() => ar(e(lt), 2));
        let K = () => e(et)[0], xe = () => e(et)[1];
        var Le = Ln(), le = Ge(Le);
        {
          var _e = (Se) => {
            var ee = Jh();
            let be;
            var We = f(ee), Je = p(We), nt = f(Je);
            F(
              (Ne) => {
                be = He(ee, 1, "menu", null, be, { on: e(c) === K() }), de(ee, "aria-pressed", e(c) === K()), j(We, `${$s[K()].label ?? ""} `), j(nt, Ne);
              },
              [() => gt(xe())]
            ), ne("click", ee, () => Q(K())), k(Se, ee);
          };
          ae(le, (Se) => {
            (xe() || K() === "all" || K() === e(c)) && Se(_e);
          });
        }
        k(rt, Le);
      }), k(re, Oe);
    },
    $$slots: { default: !0 }
  });
  var ze = p(Ue, 2);
  let Re;
  var Ve = f(ze);
  let at;
  pt(Ve, 21, () => e(Y), (re) => re.top, (re, ue) => {
    var Oe = Ln(), Pe = Ge(Oe);
    {
      var rt = (et) => {
        var K = nv();
        let xe;
        var Le = f(K);
        pt(Le, 17, () => e(ue).panels, (_e) => _e.x, (_e, Se) => {
          var ee = ev();
          let be, We;
          var Je = f(ee);
          {
            var nt = (Ne) => {
              const Be = /* @__PURE__ */ W(() => ie(e(Se)));
              var Ye = $h(), Ke = Ge(Ye), it = f(Ke), vt = f(it), ht = p(it, 2);
              {
                var ct = (xt) => {
                  var Wt = Gt();
                  F((we) => j(Wt, we), [
                    () => [e(Be).twin, e(Be).keeping].filter(Boolean).join(", ")
                  ]), k(xt, Wt);
                };
                ae(ht, (xt) => {
                  e(Se).w > 480 && xt(ct);
                });
              }
              var It = p(Ke, 2);
              {
                var Ft = (xt) => {
                  var Wt = Qh(), we = Ge(Wt), qe = p(we, 2), Ze = p(qe, 2);
                  F(() => {
                    we.disabled = e(Be).best, qe.disabled = e(Be).all, Ze.disabled = e(Be).none;
                  }), ne("click", we, () => ce(e(Se).g)), ne("click", qe, () => ve(e(Se).g, !0)), ne("click", Ze, () => ve(e(Se).g, !1)), k(xt, Wt);
                };
                ae(It, (xt) => {
                  e(Be).several && xt(Ft);
                });
              }
              F(() => j(vt, e(Be).says)), k(Ne, Ye);
            };
            ae(Je, (Ne) => {
              e(Se).label && Ne(nt);
            });
          }
          F(() => {
            be = He(ee, 1, "panel svelte-1bn1j5r", null, be, { first: e(Se).label, last: e(Se).last }), We = Lt(ee, "", We, {
              left: `${e(Se).x ?? ""}px`,
              width: `${e(Se).w ?? ""}px`,
              height: `${e(Se).h ?? ""}px`
            });
          }), k(_e, ee);
        });
        var le = p(Le, 2);
        pt(le, 17, () => e(ue).tiles, (_e) => _e.twin ? `twin ${_e.x}` : e(u)[_e.index].s, (_e, Se) => {
          var ee = Ln(), be = Ge(ee);
          {
            var We = (nt) => {
              var Ne = tv();
              let Be;
              var Ye = f(Ne);
              F(() => {
                Be = Lt(Ne, "", Be, {
                  left: `${e(Se).x ?? ""}px`,
                  top: `${e(Se).y ?? ""}px`,
                  width: `${e(Se).w ?? ""}px`,
                  height: `${e(Se).h ?? ""}px`
                }), de(Ye, "src", `/t/${e(Se).twin.s ?? ""}.webp?now`);
              }), k(nt, Ne);
            }, Je = (nt) => {
              const Ne = /* @__PURE__ */ W(() => e(u)[e(Se).index]);
              {
                let Be = /* @__PURE__ */ W(() => e(O).has(e(Ne).s)), Ye = /* @__PURE__ */ W(() => e(v) && e(d) === e(Se).index);
                Lh(nt, {
                  get shot() {
                    return e(Ne);
                  },
                  get box() {
                    return e(Se);
                  },
                  get kept() {
                    return e(o)[e(Ne).s];
                  },
                  get best() {
                    return e(Be);
                  },
                  get focused() {
                    return e(Ye);
                  },
                  onopen: () => H(e(Se).index),
                  onflip: () => ye([[e(Ne), !e(o)[e(Ne).s]]]),
                  onmenu: (Ke) => {
                    Ke.preventDefault(), x(d, e(Se).index, !0), x(w, { x: Ke.clientX, y: Ke.clientY, shot: e(Ne) });
                  }
                });
              }
            };
            ae(be, (nt) => {
              e(Se).twin ? nt(We) : nt(Je, -1);
            });
          }
          k(_e, ee);
        }), F(() => xe = Lt(K, "", xe, {
          top: `${e(ue).top ?? ""}px`,
          height: `${e(ue).height ?? ""}px`
        })), k(et, K);
      }, lt = (et) => {
        var K = av();
        let xe;
        var Le = f(K), le = p(Le), _e = f(le);
        F(
          (Se, ee) => {
            xe = Lt(K, "", xe, { top: `${e(ue).top ?? ""}px` }), j(Le, `${Se ?? ""} `), j(_e, ee);
          },
          [
            () => dl(e(ue).day),
            () => Ee(e(ue).indices)
          ]
        ), k(et, K);
      };
      ae(Pe, (et) => {
        e(ue).tiles ? et(rt) : et(lt, -1);
      });
    }
    k(re, Oe);
  });
  var $e = p(Ve, 2);
  {
    var ft = (re) => {
      var ue = rv(), Oe = f(ue);
      F(() => j(Oe, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(re, ue);
    };
    ae($e, (re) => {
      e(l) && !e(u).length && re(ft);
    });
  }
  var yt = p(ze, 2);
  {
    var De = (re) => {
      var ue = ov(), Oe = f(ue);
      {
        var Pe = (nt) => {
          var Ne = sv(), Be = f(Ne);
          F(() => j(Be, e(i) || a())), k(nt, Ne);
        };
        ae(Oe, (nt) => {
          (e(i) || a()) && nt(Pe);
        });
      }
      var rt = p(Oe, 2), lt = f(rt);
      let et;
      var K = p(f(lt)), xe = f(K), Le = p(K, 4);
      let le;
      var _e = f(Le), Se = p(lt, 2), ee = p(Se, 2), be = p(ee, 2), We = p(be, 2), Je = f(We);
      nn(rt, (nt) => an?.(nt)), F(
        (nt, Ne, Be) => {
          et = Lt(lt, "", et, nt), j(xe, Ne), le = He(Le, 1, "svelte-1bn1j5r", null, le, { some: e(U).discarding }), j(_e, Be), be.disabled = !e(b).length, We.disabled = !e(l), j(Je, e(R) ? `Add ${e(R)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(U).keeping),
          () => gt(e(U).discarding)
        ]
      ), ne("click", Se, () => x(S, "cancel")), ne("click", ee, () => x(S, "keys")), ne("click", be, fe), ne("click", We, () => x(S, "add")), k(re, ue);
    };
    ae(yt, (re) => {
      (e(l) || e(i)) && re(De);
    });
  }
  var Qe = p(yt, 2);
  {
    var st = (re) => {
      {
        let ue = /* @__PURE__ */ W(() => te(e(w).shot));
        ou(re, {
          get x() {
            return e(w).x;
          },
          get y() {
            return e(w).y;
          },
          get items() {
            return e(ue);
          },
          onclose: () => x(w, null)
        });
      }
    };
    ae(Qe, (re) => {
      e(w) && re(st);
    });
  }
  var tt = p(Qe, 2);
  {
    var Xe = (re) => {
      const ue = /* @__PURE__ */ W(() => e(z).get(e(u)[e(d)].g));
      {
        let Oe = /* @__PURE__ */ W(() => e(O).has(e(u)[e(d)].s));
        Zh(re, {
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
            return e(ue);
          },
          ongo: (Pe) => me(e(d) + Pe),
          onflip: () => ye([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ce(e(u)[e(d)].g),
          onclose: () => x(g, !1)
        });
      }
    };
    ae(tt, (re) => {
      e(g) && e(u)[e(d)] && re(Xe);
    });
  }
  var je = p(tt, 2);
  {
    var mt = (re) => {
      {
        let ue = /* @__PURE__ */ W(() => e(R) ? `Add ${e(R)}?` : "Finish without adding any?"), Oe = /* @__PURE__ */ W(() => e(R) ? `Add ${e(R)}` : "Finish");
        Ho(re, {
          get title() {
            return e(ue);
          },
          get yes() {
            return e(Oe);
          },
          onno: () => x(S, ""),
          onyes: async () => {
            x(S, ""), await J, n.onadd();
          },
          children: (Pe, rt) => {
            var lt = lv(), et = f(lt);
            {
              var K = (ee) => {
                var be = _i(), We = f(be);
                F((Je) => j(We, `${Je ?? ""} will be copied into the library.`), [() => In(e(U).bytes)]), k(ee, be);
              };
              ae(et, (ee) => {
                e(R) && ee(K);
              });
            }
            var xe = p(et, 2);
            {
              var Le = (ee) => {
                var be = _i(), We = f(be);
                F((Je) => j(We, `The ${Je ?? ""} discarded will be remembered as turned down.`), [() => gt(e(U).discarding)]), k(ee, be);
              };
              ae(xe, (ee) => {
                e(U).discarding && ee(Le);
              });
            }
            var le = p(xe, 2), _e = p(f(le)), Se = f(_e);
            F(
              (ee) => {
                de(_e, "title", n.batch.source), j(Se, ee);
              },
              [() => To(n.batch.source)]
            ), k(Pe, lt);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ot = (re) => {
      Ho(re, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(S, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (ue, Oe) => {
          var Pe = iv();
          k(ue, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ht = (re) => {
      Ho(re, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(S, ""),
        onyes: () => x(S, ""),
        children: (ue, Oe) => {
          var Pe = dv(), rt = Ge(Pe);
          pt(
            rt,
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
            ([lt, et]) => lt,
            (lt, et) => {
              var K = /* @__PURE__ */ W(() => ar(et, 2));
              let xe = () => e(K)[0], Le = () => e(K)[1];
              var le = uv(), _e = Ge(le);
              pt(_e, 20, () => xe().split(" "), (be) => be, (be, We) => {
                var Je = cv(), nt = f(Je);
                F(() => j(nt, We)), k(be, Je);
              });
              var Se = p(_e, 2), ee = f(Se);
              F(() => j(ee, Le())), k(lt, le);
            }
          ), k(ue, Pe);
        },
        $$slots: { default: !0 }
      });
    };
    ae(je, (re) => {
      e(S) === "add" ? re(mt) : e(S) === "cancel" ? re(Ot, 1) : e(S) === "keys" && re(Ht, 2);
    });
  }
  F(() => {
    Re = Lt(ze, "", Re, { "padding-top": `${e(P) + 30}px` }), at = Lt(Ve, "", at, { height: `${e(B).height ?? ""}px` });
  }), Tf("y", () => e(y), (re) => x(y, re, !0)), eu("innerHeight", (re) => x(E, re, !0)), ne("pointermove", Ve, Ae), Ya(Ve, "clientWidth", (re) => x(M, re)), k(t, Ie), Mt();
}
Pt(["click", "pointermove"]);
var vv = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), gv = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), pv = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), mv = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function bv(t, n) {
  St(n, !0);
  let a = oe(n, "error", 3, ""), r = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(
    null
    // until the first answer
  ), o = /* @__PURE__ */ se(!1), l = /* @__PURE__ */ se(""), i = /* @__PURE__ */ se(""), c = /* @__PURE__ */ se(void 0);
  async function u() {
    x(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  cn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    x(o, !0), x(i, "");
    try {
      const h = (await jn.pick()).path;
      h && (x(r, h, !0), await Ha(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      x(i, h.message, !0);
    } finally {
      x(o, !1);
    }
  }
  async function v(h) {
    x(l, h, !0), x(i, ""), await n.onscan(h), x(l, "");
  }
  Dl(t, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var S = mv(), b = p(Ge(S), 2);
      pt(
        b,
        17,
        () => e(s) ?? [],
        (R) => R.path,
        (R, N) => {
          var I = vv(), Z = p(f(I), 2), q = f(Z), he = f(q), Q = p(q, 2), J = f(Q), G = p(Z, 2), ye = f(G);
          F(
            (fe, ve) => {
              I.disabled = !!e(l), de(I, "title", e(N).path), j(he, e(N).label || "Card"), j(J, `${fe ?? ""} · ${ve ?? ""} on it`), j(ye, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => To(e(N).path, 40),
              () => In(e(N).used)
            ]
          ), ne("click", I, () => v(e(N).path)), k(R, I);
        },
        (R) => {
          var N = gv(), I = f(N);
          F(() => j(I, e(s) ? "Put a card in and it will show up here." : "")), k(R, N);
        }
      );
      var w = p(b, 2), M = p(f(w), 2), y = f(M);
      Sl(y);
      var E = p(y, 2), P = f(E), z = p(E, 2);
      let O;
      var B = f(z);
      mn(z, (R) => x(c, R), () => e(c));
      var Y = p(w, 2);
      {
        var U = (R) => {
          var N = pv(), I = f(N);
          F(() => j(I, e(i) || a())), k(R, N);
        };
        ae(Y, (R) => {
          (e(i) || a()) && R(U);
        });
      }
      F(
        (R, N) => {
          de(y, "title", e(r)), E.disabled = e(o), j(P, e(o) ? "Choosing…" : "Choose…"), O = He(z, 1, "menu", null, O, R), z.disabled = N, j(B, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), kt("submit", w, (R) => {
        R.preventDefault(), v(e(r));
      }), ws(y, () => e(r), (R) => x(r, R)), ne("click", E, d), k(h, S);
    },
    $$slots: { default: !0 }
  }), Mt();
}
Pt(["click"]);
var _v = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), wv = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), yv = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), xv = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), kv = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Sv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Mv = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), Ev = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Tv = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Av = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Rv(t, n) {
  St(n, !0);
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
  ], s = /* @__PURE__ */ W(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (S) => e(c) ? In(S) : gt(S), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), v = /* @__PURE__ */ W(() => e(d) > 0.05 ? Wf(e(l).left) : ""), h = /* @__PURE__ */ W(() => r.filter(([S]) => S === "new" || n.batch?.counts[S])), g = /* @__PURE__ */ W(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ W(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Dl(t, {
      get title() {
        return e(S);
      },
      children: (b, w) => {
        var M = Av(), y = Ge(M), E = f(y), P = p(y, 2);
        {
          var z = (O) => {
            var B = Tv(), Y = Ge(B);
            lo(Y, () => e(i), (fe) => {
              var ve = _v();
              let ce;
              var H = f(ve);
              let te;
              F(
                (me) => {
                  ce = He(ve, 1, "track svelte-1p70u5a", null, ce, { unknown: n.running && !e(d) }), de(ve, "aria-label", a[e(o)[e(i)]]), de(ve, "aria-valuenow", me), te = Lt(H, "", te, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), k(fe, ve);
            });
            var U = p(Y, 2), R = f(U), N = f(R), I = p(R, 2), Z = f(I), q = p(U, 2);
            pt(q, 22, () => e(o), (fe) => fe, (fe, ve, ce) => {
              var H = yv();
              let te;
              var me = f(H), ge = f(me);
              {
                var Me = (Fe) => {
                  var pe = wv();
                  k(Fe, pe);
                };
                ae(ge, (Fe) => {
                  e(ce) < e(i) && Fe(Me);
                });
              }
              var Ae = p(me);
              F(() => {
                de(H, "aria-current", e(ce) === e(i) ? "step" : void 0), te = He(H, 1, "svelte-1p70u5a", null, te, {
                  done: e(ce) < e(i),
                  now: e(ce) === e(i),
                  still: !n.running
                }), j(Ae, ` ${a[ve] ?? ""}`);
              }), k(fe, H);
            });
            var he = p(q, 2);
            {
              var Q = (fe) => {
                var ve = kv(), ce = f(ve), H = f(ce), te = f(H), me = p(H), ge = f(me), Me = p(ce, 2);
                pt(Me, 17, () => e(h), ([Ae, Fe]) => Ae, (Ae, Fe) => {
                  var pe = /* @__PURE__ */ W(() => ar(e(Fe), 2));
                  let Ee = () => e(pe)[0], X = () => e(pe)[1];
                  var ie = xv(), Ie = f(ie), Ue = f(Ie), ze = p(Ie), Re = f(ze);
                  F(
                    (Ve) => {
                      He(ie, 1, Mo(Ee()), "svelte-1p70u5a"), j(Ue, Ve), j(Re, X());
                    },
                    [
                      () => n.batch?.files ? gt(n.batch.counts[Ee()] ?? 0) : "–"
                    ]
                  ), k(Ae, ie);
                }), F(
                  (Ae, Fe) => {
                    j(te, Ae), j(ge, `found${Fe ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? gt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${In(n.batch.bytes)}` : ""
                  ]
                ), k(fe, ve);
              };
              ae(he, (fe) => {
                e(s) || fe(Q);
              });
            }
            var J = p(he, 2);
            {
              var G = (fe) => {
                var ve = Sv(), ce = p(f(ve), 2);
                ne("click", ce, function(...H) {
                  n.onstop?.apply(this, H);
                }), k(fe, ve);
              }, ye = (fe) => {
                var ve = Ev(), ce = f(ve);
                let H;
                var te = f(ce), me = p(ce, 2);
                {
                  var ge = (Ae) => {
                    var Fe = Mv();
                    ne("click", Fe, function(...pe) {
                      n.oncancel?.apply(this, pe);
                    }), k(Ae, Fe);
                  };
                  ae(me, (Ae) => {
                    e(s) || Ae(ge);
                  });
                }
                var Me = p(me, 2);
                F(
                  (Ae) => {
                    H = He(ce, 1, "svelte-1p70u5a", null, H, Ae), j(te, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), ne("click", Me, function(...Ae) {
                  n.oncontinue?.apply(this, Ae);
                }), k(fe, ve);
              };
              ae(J, (fe) => {
                n.running ? fe(G) : fe(ye, -1);
              });
            }
            F(
              (fe) => {
                j(N, `${fe ?? ""} `), j(Z, n.running ? e(v) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), k(O, B);
          };
          ae(P, (O) => {
            n.running !== "drop" && O(z);
          });
        }
        F(
          (O) => {
            de(y, "title", n.batch?.source), j(E, `${O ?? ""} `);
          },
          [
            () => n.batch ? To(n.batch.source, 72) : ""
          ]
        ), k(b, M);
      },
      $$slots: { default: !0 }
    });
  }
  Mt();
}
Pt(["click"]);
var Pv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), zv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Cv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Ov(t, n) {
  St(n, !0);
  let a = /* @__PURE__ */ se(null), r = /* @__PURE__ */ se("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ se(At(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      x(a, await jn.status(), !0), x(r, "");
    } catch (b) {
      x(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (w) {
      await c(), x(r, w.message, !0);
    }
  }
  Rt(() => {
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
    x(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var v = Ln(), h = Ge(v);
  {
    var g = (b) => {
      {
        let w = /* @__PURE__ */ W(() => e(a).error || e(r));
        hv(b, {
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
    }, S = (b) => {
      var w = Cv(), M = Ge(w);
      Ao(M, {});
      var y = p(M, 2), E = f(y);
      {
        var P = (U) => {
          var R = Pv(), N = f(R);
          F(() => j(N, e(r) || "Loading…")), k(U, R);
        }, z = (U) => {
          var R = zv();
          k(U, R);
        }, O = (U) => {
          {
            let R = /* @__PURE__ */ W(() => e(r) || e(a).error);
            bv(U, {
              onscan: (N) => u(() => jn.scan(N)),
              get error() {
                return e(R);
              }
            });
          }
        }, B = (U) => {
          bh(U, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, Y = (U) => {
          {
            let R = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Rv(U, {
              get batch() {
                return e(R);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => e(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        ae(E, (U) => {
          e(a) === null ? U(P) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? U(O, 2) : e(i) === "done" && !e(a).running ? U(B, 3) : U(Y, -1) : U(z, 1);
        });
      }
      k(b, w);
    };
    ae(h, (b) => {
      e(i) === "review" && !e(a).running ? b(g) : b(S, -1);
    });
  }
  k(t, v), Mt();
}
class Lv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = kc(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Nv = /\(.+\)/, Iv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Dv extends Lv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Nv.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Iv.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => ef(s, "change", o)
    );
  }
}
const Ir = "G:\\photos", wi = [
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
function hu(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = Ir.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Hl(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Fv(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const yi = { width: "wide", height: "tall", long_edge: "on the long side" };
function vo(t) {
  const { column: n, op: a, value: r } = t;
  if (n in yi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${yi[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function jv(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function vu(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && jv(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const Ys = (t, n = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = Bv(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  F(
    (g, S) => {
      He(l, 1, Mo(n()), "svelte-1vgp6n7"), j(i, a()), j(d, g), j(h, S);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : In(s())
    ]
  ), k(t, o);
};
var Bv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), qv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Hv(t, n) {
  St(n, !0);
  let a = oe(n, "counts", 3, null), r = oe(n, "files", 3, null), s = oe(n, "filesAt", 3, null), o = oe(n, "stale", 3, !1), l = oe(n, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var c = qv(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  Ys(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(h, 2);
  Ys(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var S = p(u, 2), b = p(f(S), 2), w = f(b);
  let M;
  var y = f(w);
  Ys(y, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var E = p(y, 2);
  Ys(E, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var P = p(w, 2), z = f(P), O = p(b, 2);
  let B;
  var Y = f(O);
  {
    var U = (Z) => {
      var q = Gt("This can take half a minute.");
      k(Z, q);
    }, R = (Z) => {
      var q = Gt("Rules changed since this count. Recounting can take half a minute.");
      k(Z, q);
    }, N = (Z) => {
      var q = Gt();
      F(() => j(q, `Saved rules only, counted at ${s() ?? ""}.`)), k(Z, q);
    }, I = (Z) => {
      var q = Gt("Not counted yet.");
      k(Z, q);
    };
    ae(Y, (Z) => {
      e(i) ? Z(U) : o() ? Z(R, 1) : r() ? Z(N, 2) : Z(I, -1);
    });
  }
  F(() => {
    d = He(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), M = He(w, 1, "svelte-1vgp6n7", null, M, { outdated: o() || e(i) }), P.disabled = e(i), j(z, e(i) ? "Counting…" : "Recount"), B = He(O, 1, "svelte-1vgp6n7", null, B, { stale: o() });
  }), ne("click", P, function(...Z) {
    n.onfiles?.apply(this, Z);
  }), k(t, c), Mt();
}
Pt(["click"]);
function gu(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function Yv(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Uv(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function pu(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let xi = "";
var Wv = /* @__PURE__ */ A('<span class="badge"> </span>'), Kv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Gv = /* @__PURE__ */ A('<button class="link">Name people</button>'), Vv = /* @__PURE__ */ A('<button class="link">Clear</button>'), Xv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Zv = /* @__PURE__ */ A('<span class="n"> </span>'), Jv = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Qv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), $v = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), eg = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function mu(t, n) {
  St(n, !0);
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
  }, i = (P) => {
    const [z, O] = [
      l[a()[P - 1]?.name],
      l[a()[P].name]
    ];
    return z !== void 0 && O !== void 0 && z !== O;
  };
  let c = /* @__PURE__ */ se(At(xi)), u = /* @__PURE__ */ se("");
  const d = (P) => r()[P] ?? [], v = /* @__PURE__ */ W(() => a().find((P) => P.name === e(c)) ?? a().find((P) => d(P.name).length > 0) ?? a().find(({ one: P, options: z }) => !P && z.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ W(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ W(() => (e(v)?.options ?? []).filter((P) => e(h).every((z) => P.label.toLowerCase().includes(z))));
  function S(P) {
    x(c, xi = P, !0), x(u, "");
  }
  function b(P) {
    P.key !== "Escape" || !e(u) || (P.preventDefault(), P.stopPropagation(), x(u, ""));
  }
  var w = eg(), M = f(w);
  pt(M, 23, a, (P) => P.name, (P, z, O, B) => {
    const Y = /* @__PURE__ */ W(() => d(e(z).name).length);
    var U = Kv();
    let R;
    var N = f(U), I = f(N), Z = p(N, 2);
    {
      var q = (he) => {
        var Q = Wv(), J = f(Q);
        F(() => j(J, e(Y))), k(he, Q);
      };
      ae(Z, (he) => {
        e(Y) && he(q);
      });
    }
    F(
      (he) => {
        R = He(U, 1, "item kind svelte-19tg5h7", null, R, he), de(U, "aria-selected", e(z) === e(v)), de(U, "data-current", e(z) === e(v)), j(I, e(z).title);
      },
      [
        () => ({
          here: e(z) === e(v),
          starts: i(e(O))
        })
      ]
    ), ne("click", U, () => S(e(z).name)), k(P, U);
  });
  var y = p(M, 2);
  {
    var E = (P) => {
      var z = $v(), O = f(z), B = f(O), Y = f(B), U = p(B, 2);
      {
        var R = (J) => {
          var G = Gv();
          ne("click", G, () => location.assign("/people")), k(J, G);
        };
        ae(U, (J) => {
          e(v).name === "person" && !fn && J(R);
        });
      }
      var N = p(U, 2);
      {
        var I = (J) => {
          var G = Vv();
          ne("click", G, () => s()(e(v).name, [])), k(J, G);
        }, Z = /* @__PURE__ */ W(() => d(e(v).name).length);
        ae(N, (J) => {
          e(Z) && J(I);
        });
      }
      var q = p(O, 2);
      {
        var he = (J) => {
          var G = Xv();
          F(() => de(G, "aria-label", `Search ${e(v).title ?? ""}`)), ne("keydown", G, b), ws(G, () => e(u), (ye) => x(u, ye)), k(J, G);
        };
        ae(q, (J) => {
          e(v).options.length > o && J(he);
        });
      }
      var Q = p(q, 2);
      pt(
        Q,
        21,
        () => e(g),
        (J) => J.value,
        (J, G) => {
          const ye = /* @__PURE__ */ W(() => Yv(e(v), r(), e(G).value));
          var fe = Jv();
          let ve;
          var ce = f(fe), H = p(ce, 2), te = f(H), me = p(H, 2);
          {
            var ge = (Me) => {
              var Ae = Zv(), Fe = f(Ae);
              F((pe) => j(Fe, pe), [() => gt(e(G).count)]), k(Me, Ae);
            };
            ae(me, (Me) => {
              e(G).count !== null && Me(ge);
            });
          }
          F(() => {
            ve = He(fe, 1, "item", null, ve, { on: e(ye) }), de(fe, "role", e(v).one ? "radio" : "checkbox"), de(fe, "aria-checked", e(ye)), de(fe, "title", e(G).label), He(ce, 1, Mo(e(v).one ? "tickmark" : "box")), j(te, e(G).label);
          }), ne("click", fe, () => s()(e(v).name, Uv(e(v), r(), e(G).value))), k(J, fe);
        },
        (J) => {
          var G = Qv(), ye = f(G);
          F((fe) => j(ye, fe), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), k(J, G);
        }
      ), F(() => {
        de(z, "aria-label", e(v).title), j(Y, e(v).title), de(Q, "role", e(v).one ? "radiogroup" : null), de(Q, "aria-label", e(v).one ? e(v).title : null);
      }), k(P, z);
    };
    ae(y, (P) => {
      e(v) && P(E);
    });
  }
  k(t, w), Mt();
}
Pt(["click", "keydown"]);
const bu = "photolib.mix";
function tg(t, n) {
  return t[n.name] ?? n.start;
}
function ng(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function _u(t) {
  return Object.keys(t).length > 0;
}
function ag(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function rg(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function sg(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function og() {
  try {
    const t = JSON.parse(localStorage.getItem(bu) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function lg(t) {
  try {
    localStorage.setItem(bu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var ig = /* @__PURE__ */ A('<button class="link">Reset</button>'), cg = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), ug = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), dg = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function wu(t, n) {
  St(n, !0);
  let a = oe(n, "groups", 19, () => []), r = oe(n, "mix", 19, () => ({})), s = oe(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ se(At({ ...r() }));
  const l = nu((M) => s()(M), 220);
  Af(() => l.now(Zl(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((M) => M.sliders));
  function c(M, y) {
    x(o, ng(e(o), M, y), !0), l(Zl(e(o)));
  }
  function u(M) {
    x(o, M, !0), l.now(M);
  }
  var d = dg(), v = f(d), h = p(f(v), 2), g = p(h, 2);
  {
    var S = (M) => {
      var y = ig();
      ne("click", y, () => u({})), k(M, y);
    }, b = /* @__PURE__ */ W(() => _u(e(o)));
    ae(g, (M) => {
      e(b) && M(S);
    });
  }
  var w = p(v, 2);
  pt(w, 21, a, (M) => M.title, (M, y) => {
    var E = ug(), P = f(E), z = f(P), O = p(P, 2);
    pt(O, 17, () => e(y).sliders, (B) => B.name, (B, Y) => {
      const U = /* @__PURE__ */ W(() => tg(e(o), e(Y)));
      var R = cg();
      let N;
      var I = f(R), Z = f(I), q = p(I, 2);
      let he;
      var Q = f(q);
      F(
        (J) => {
          de(R, "title", e(Y).about), N = He(R, 1, "svelte-1t49skv", null, N, { moved: e(Y).name in e(o) }), j(Z, e(Y).label), he = Lt(q, "", he, { "--at": (e(U) + 100) / 200 }), ya(Q, e(U)), de(Q, "aria-label", e(Y).label), de(Q, "aria-valuetext", J);
        },
        [
          () => e(U) === 0 ? "Not counted" : `${Math.abs(e(U))}% ${e(U) < 0 ? "less" : "more"}`
        ]
      ), ne("input", Q, (J) => c(e(Y), J.currentTarget.valueAsNumber)), ne("dblclick", Q, () => c(e(Y), e(Y).start)), k(B, R);
    }), F(() => j(z, e(y).title)), k(M, E);
  }), ne("click", h, () => u(sg(e(i)))), k(t, d), Mt();
}
Pt(["click", "input", "dblclick"]);
var fg = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ls(t, n) {
  St(n, !0);
  let a = oe(n, "left", 3, 0), r = /* @__PURE__ */ se(null);
  cn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = fg();
  let o;
  var l = f(s);
  As(l, () => n.children), mn(s, (i) => x(r, i), () => e(r)), nn(s, (i) => an?.(i)), F(() => {
    de(s, "aria-label", n.label), o = Lt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), ne("keydown", s, function(...i) {
    Fl?.apply(this, i);
  }), ta(1, s, () => fo, () => ({ duration: 180 })), ta(2, s, () => fo, () => ({ duration: 110 })), k(t, s), Mt();
}
Pt(["keydown"]);
var hg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), vg = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), gg = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), pg = /* @__PURE__ */ A("<!> <!>", 1), mg = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), bg = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function yu(t, n) {
  St(n, !0);
  let a = oe(n, "offered", 3, null), r = oe(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(n, "none", 3, !1), o = oe(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ se(null);
  function u(E) {
    const P = { ...n.stacking, ...E };
    r().photos > 0 ? x(c, P, !0) : o()(P);
  }
  function d(E) {
    E !== e(i) && u({ level: E === a().default ? null : E });
  }
  var v = bg(), h = f(v), g = p(f(h), 2);
  let S;
  var b = p(h, 2);
  {
    var w = (E) => {
      var P = pg(), z = Ge(P);
      {
        var O = (U) => {
          var R = vg(), N = p(f(R), 2);
          pt(N, 21, () => e(l), (q) => q.value, (q, he) => {
            var Q = hg();
            let J;
            var G = f(Q);
            F(() => {
              J = He(Q, 1, "segment", null, J, { on: e(he).value === e(i) }), de(Q, "aria-checked", e(he).value === e(i)), j(G, e(he).label);
            }), ne("click", Q, () => d(e(he).value)), k(q, Q);
          });
          var I = p(N, 2), Z = f(I);
          F((q) => j(Z, q), [
            () => e(l).find((q) => q.value === e(i))?.hint ?? ""
          ]), k(U, R);
        };
        ae(z, (U) => {
          e(l).length && U(O);
        });
      }
      var B = p(z, 2);
      {
        var Y = (U) => {
          var R = gg();
          k(U, R);
        };
        ae(B, (U) => {
          s() && U(Y);
        });
      }
      k(E, P);
    };
    ae(b, (E) => {
      n.stacking.on && E(w);
    });
  }
  var M = p(b, 2);
  {
    var y = (E) => {
      var P = mg(), z = f(P), O = f(z), B = p(z, 2), Y = f(B), U = p(Y, 2);
      F(
        (R) => j(O, `This clears your selection of ${R ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), ne("click", Y, () => x(c, null)), ne("click", U, () => {
        const R = e(c);
        x(c, null), o()(R);
      }), k(E, P);
    };
    ae(M, (E) => {
      e(c) && E(y);
    });
  }
  F(() => {
    de(h, "aria-checked", n.stacking.on), S = He(g, 1, "switch", null, S, { on: n.stacking.on });
  }), ne("click", h, () => u({ on: !n.stacking.on })), k(t, v), Mt();
}
Pt(["click"]);
const tn = 4, qr = 220, xu = 380, go = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, ki = 384, _g = 0.9;
function wg(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= ki ? !1 : Math.max(n, a) * r >= ki * _g;
}
const yg = 3;
function ku(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (go[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Ro(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Yl = 28, bl = 34, xg = 24, po = 28, Su = 14, Si = 6, kg = 2, Sg = 0.375, Mg = 0.95, Eg = 2e-3, Tg = 0.01, Ag = 0.12, Rg = 960, Pg = 0.02, zg = 800, Cg = 640, Og = 1.5, Lg = 3, Ul = 8;
function ka(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + Ul && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Mi = 2 ** 20;
function Ng(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && n > 0 ? ka(t, n - 1, s) : void 0;
  for (let v = n; v < t.length; v++) {
    const h = Math.round(Ro(t[v]) * Mi) / Mi, g = s ? ka(t, v, s) : u;
    l[v - n + 1] = l[v - n] + h, i[v - n + 1] = i[v - n] + h * ku(r, t[v]), c[v - n + 1] = c[v - n] + (g === u ? 0 : 1), u = g;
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
      const g = d(v + 1, h), S = o ? (po + tn) * d(v, h) + Su * g : (Yl - tn) * g;
      return (a - tn * (h - v - 1) - S + i[h - n] - i[v - n]) / (l[h - n] - l[v - n]);
    }
  };
}
function Ig(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let b = t, w; b < n; b = w) {
    for (w = b + 1; w < n && !l(w); ) w++;
    (s || !l(b) || o(b, w) < a * Mg) && u.fill(1, b - t, w - t);
  }
  const d = (b) => b === t || b === n || l(b) || u[b - t] === 1, v = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let b = t + 1; b <= n; b++) {
    if (!d(b)) continue;
    const w = b === n ? r : l(b), M = u[b - 1 - t];
    for (let y = b - 1; y >= t && !(u[y - t] !== M || M && !s && i(y + 1, b)); y--) {
      if (!d(y)) continue;
      const E = o(y, b);
      let P = Math.log(E / a) ** 2;
      if (E < a && P >= v[b - t]) break;
      let z = 0;
      if (E > a) {
        const B = Eg + (w ? Tg : Ag) * (1 - a / E);
        b === n && !r ? P = 0 : !s && B < P && ([P, z] = [B, 1]);
      }
      s && !l(y) && i(y + 1, b) && (P += Pg);
      const O = v[y - t] + P;
      O < v[b - t] && (v[b - t] = O, h[b - t] = y, g[b - t] = z);
    }
  }
  const S = [];
  for (let b = n; b > t; b = S[0].from) {
    const w = h[b - t];
    S.unshift({ from: w, to: b, height: o(w, b), short: g[b - t] === 1 });
  }
  return S;
}
function Dg(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - Ul, d = Ng(t, n, a, o, l, i), v = a <= Cg && c >= xu, h = v ? a * Og : c / (1 + Sg * c / a), g = v ? a * Lg : zg, S = a <= Rg;
  let b = n, w = n;
  for (; b < u; ) {
    for (; w < u && d.wide(b, w) * h < a * Si; ) w++;
    const M = d.wide(b, w) * h < a * Si;
    if (M && !r) break;
    const y = Ig(b, w, h, M, S, d);
    M || (y.length = Math.max(1, y.length - kg));
    for (const E of y) {
      const P = E.short || E.height > g;
      s(E.from, E.to, Math.round(P ? h : E.height), P), b = E.to;
    }
  }
  return b;
}
function eo(t, n, a, r, s, o, l = null, i = !1, c = qr) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Dg(n, a, r, s, (h, g, S, b = !1) => {
    const w = [];
    for (let y = h; l && y < g; y++) {
      const E = ka(n, y, l), P = y > 0 ? ka(n, y - 1, l) : void 0;
      E !== P && w.push({ at: y, day: E, month: P === void 0 || E?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const M = w.length && !i ? bl + (h > 0 ? xg : 0) : 0;
    t.push({ top: d + M, height: S, from: h, to: g, lead: M, loose: b, days: w, beside: i }), d += M + S + tn;
  }, o, l, i, c);
}
function Ea(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += po + tn + (l > t.from ? Su : 0) : l > t.from && (o += Yl - tn));
    const i = ku(r, n[l]), c = Math.round(Ro(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Uo(t, n, a, r) {
  if (!t.days.length) return [];
  const s = Ea(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - tn - po;
    return { ...o, beside: !0, leads: l === 0, x: i, w: po, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - Yl / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - bl, height: bl };
  });
}
function Fg(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function vs(t, n) {
  return go[t] ? Fg(n, go[t].steps.length) : [];
}
function Wl(t, n, a, r) {
  const { steps: s, lean: o } = go[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, v = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + yg * (u + 1) / n) };
  });
}
function Wo(t, n, a, r, s) {
  const o = yn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Ea(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function yn(t, n, a) {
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
const Dr = [95, 125, 165, qr, 290, xu], Kl = Dr.flatMap((t, n) => n ? [Math.round(Math.sqrt(Dr[n - 1] * t)), t] : [t]);
function Rr(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return Kl.reduce((a, r) => n(r) < n(a) ? r : a);
}
const ys = Dr[0], Gl = Dr[Dr.length - 1], Mu = "photos.zoom";
function ms(t, n, a = Dr) {
  const r = Rr(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Eu(t) {
  return 100 * Math.log(t / ys) / Math.log(Gl / ys);
}
function Tu(t) {
  return Math.round(ys * (Gl / ys) ** (t / 100));
}
function jg() {
  const t = Number(localStorage.getItem(Mu));
  return t >= ys && t <= Gl ? t : qr;
}
function Bg(t) {
  return localStorage.setItem(Mu, String(t)), t;
}
var qg = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Hg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ei(t, n) {
  St(n, !0);
  const a = (v, h = Ct, g = Ct, S = Ct, b = Ct, w = Ct, M = Ct, y = Ct, E = Ct) => {
    const P = /* @__PURE__ */ W(() => ms(n.size, h()));
    var z = qg(), O = f(z), B = f(O);
    F(() => {
      de(z, "title", S()), de(z, "aria-label", g()), de(z, "aria-disabled", e(P) === null), de(B, "x", b()), de(B, "y", w()), de(B, "width", M()), de(B, "height", y()), de(B, "rx", E());
    }), ne("click", z, () => e(P) !== null && n.onzoom(e(P))), k(v, z);
  }, r = /* @__PURE__ */ W(() => Eu(n.size));
  function s(v) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!h) return;
    v.preventDefault();
    const g = ms(n.size, h, Kl);
    g !== null && n.onzoom(g);
  }
  var o = Hg(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (v) => {
      c = Lt(i, "", c, { "--at": e(r) / 100 }), de(u, "aria-valuetext", `${v ?? ""} pixels tall`), ya(u, e(r));
    },
    [() => Rr(n.size)]
  ), ne("keydown", u, s), ne("input", u, (v) => n.onzoom(Tu(v.currentTarget.valueAsNumber))), k(t, o), Mt();
}
Pt(["click", "keydown", "input"]);
var Yg = /* @__PURE__ */ A('<span class="badge"> </span>'), Ug = /* @__PURE__ */ A("Filters<!>", 1), Wg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Kg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Gg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Vg = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Xg = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Zg = /* @__PURE__ */ A("<div><!> <!></div>"), Jg = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Qg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), $g = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), ep = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), tp = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), np = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), ap = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), rp = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), sp = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), op = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), lp = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), ip = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), cp = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), up = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function dp(t, n) {
  St(n, !0);
  const a = (ee, be = Ct, We) => {
    let Je = /* @__PURE__ */ Ss(() => xl(We?.(), !1));
    var nt = Wg();
    let Ne;
    var Be = f(nt);
    {
      var Ye = (ht) => {
        var ct = Gt();
        F(() => j(ct, e(me))), k(ht, ct);
      }, Ke = (ht) => {
        var ct = Gt("Style");
        k(ht, ct);
      }, it = (ht) => {
        var ct = Ug(), It = p(Ge(ct));
        {
          var Ft = (xt) => {
            var Wt = Yg(), we = f(Wt);
            F(() => j(we, e(ge))), k(xt, Wt);
          };
          ae(It, (xt) => {
            e(ge) && xt(Ft);
          });
        }
        k(ht, ct);
      }, vt = (ht) => {
        var ct = Gt();
        F(() => j(ct, i().on ? "Stacks" : "Stacks off")), k(ht, ct);
      };
      ae(Be, (ht) => {
        be() === "sort" ? ht(Ye) : be() === "mix" ? ht(Ke, 1) : be() === "filters" ? ht(it, 2) : ht(vt, -1);
      });
    }
    F(() => {
      Ne = He(nt, 1, "menu svelte-zne36e", null, Ne, { open: e(J) === be(), on: e(Je) }), de(nt, "aria-expanded", e(J) === be());
    }), ne("click", nt, (ht) => Ie(be(), ht)), k(ee, nt);
  };
  let r = oe(n, "facets", 3, null), s = oe(n, "filters", 19, () => ({})), o = oe(n, "sort", 3, "newest"), l = oe(n, "dates", 3, null), i = oe(n, "stacking", 19, () => ({ on: !1, level: null })), c = oe(n, "total", 3, null), u = oe(n, "tiles", 3, null), d = oe(n, "stacked", 3, null), v = oe(n, "loading", 3, !1), h = oe(n, "day", 3, null), g = oe(n, "selecting", 3, !1), S = oe(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(n, "onfilter", 3, () => {
  }), w = oe(n, "onsort", 3, () => {
  }), M = oe(n, "mixes", 3, null), y = oe(n, "mix", 19, () => ({})), E = oe(n, "onmix", 3, () => {
  }), P = oe(n, "ondates", 3, () => {
  }), z = oe(n, "onstack", 3, () => {
  }), O = oe(n, "onzoom", 3, () => {
  }), B = oe(n, "onclear", 3, () => {
  }), Y = oe(n, "onday", 3, () => {
  }), U = oe(n, "onleaveday", 3, () => {
  }), R = oe(n, "onselecting", 3, () => {
  }), N = oe(n, "oncopy", 3, () => {
  }), I = oe(n, "ondeselect", 3, () => {
  }), Z = oe(n, "onstackthese", 3, null), q = oe(n, "fixing", 3, !1), he = oe(n, "ontriage", 3, () => {
  }), Q = oe(n, "onsignout", 3, null), J = /* @__PURE__ */ se(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), G = /* @__PURE__ */ se(null), ye = /* @__PURE__ */ se(0), fe = /* @__PURE__ */ se(null);
  const ve = /* @__PURE__ */ W(() => u() ?? c()), ce = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), H = /* @__PURE__ */ W(() => gu(r(), s())), te = /* @__PURE__ */ W(() => r()?.sorts ?? []), me = /* @__PURE__ */ W(() => e(te).find((ee) => ee.value === o())?.label ?? o()), ge = /* @__PURE__ */ W(() => Object.values(s()).reduce((ee, be) => ee + be.length, 0)), Me = /* @__PURE__ */ W(() => pu(e(H), s()));
  function Ae(ee) {
    b()(ee.dimension, s()[ee.dimension].filter((be) => be !== ee.value));
  }
  let Fe = /* @__PURE__ */ se(!1);
  const pe = /* @__PURE__ */ W(() => e(J) === "filters" ? e(Fe) : e(Me).length > 0), Ee = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, X = /* @__PURE__ */ W(() => Math.min(Ee[e(J)] ?? 0, e(ye))), ie = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(fe)?.offsetLeft ?? 0) - 13, e(ye) - e(X))));
  function Ie(ee, be) {
    x(fe, be.currentTarget, !0), x(Fe, e(Me).length > 0), x(J, e(J) === ee ? "" : ee, !0);
  }
  function Ue() {
    x(J, ""), e(fe)?.focus({ preventScroll: !0 });
  }
  function ze(ee) {
    ee.key === "Escape" && e(J) && Ue();
  }
  function Re(ee) {
    e(J) && !ee.target.closest(".popover, [aria-haspopup]") && x(J, "");
  }
  function Ve(ee) {
    e(J) && !ee.target.closest(".popover, [aria-haspopup]") && x(J, "");
  }
  Rt(() => {
    h()?.day, x(J, "");
  }), cn(() => {
    const ee = new ResizeObserver(([be]) => {
      const We = Math.round(be.borderBoxSize?.[0]?.blockSize ?? be.contentRect.height);
      document.documentElement.style.setProperty("--header-h", We + "px");
    });
    return ee.observe(e(G)), () => {
      ee.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var at = up();
  kt("keydown", Qt, ze), kt("pointerdown", Qt, Re), kt("focusin", Qt, Ve);
  var $e = Ge(at), ft = f($e), yt = f(ft);
  let De;
  var Qe = f(yt), st = f(Qe), tt = f(st), Xe = p(st, 2), je = f(Xe), mt = p(Xe, 2);
  {
    var Ot = (ee) => {
      var be = Kg(), We = p(Ge(be), 2), Je = f(We), nt = p(We, 2), Ne = f(nt);
      F(
        (Be) => {
          j(Je, Be), j(Ne, e(ce) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(ce))]
      ), k(ee, be);
    };
    ae(mt, (ee) => {
      e(ce) && ee(Ot);
    });
  }
  nn(yt, (ee) => an?.(ee));
  var Ht = p(ft, 2), re = f(Ht);
  let ue;
  var Oe = f(re);
  {
    var Pe = (ee) => {
      var be = Gg(), We = Ge(be), Je = f(We), nt = p(We, 2), Ne = f(nt), Be = p(Ne, 2), Ye = f(Be), Ke = p(Be, 2), it = p(nt, 2), vt = f(it);
      a(vt, () => "stacks", () => !i().on);
      var ht = p(vt, 2);
      Ei(ht, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return O();
        }
      });
      var ct = p(ht, 2);
      ml(ct, {}), F(
        (It, Ft, xt) => {
          de(Ne, "title", It), Ne.disabled = !h().previous, j(Ye, Ft), de(Ke, "title", xt), Ke.disabled = !h().next;
        },
        [
          () => h().previous ? Ma(h().previous) : "No earlier photos",
          () => Ma(h().day),
          () => h().next ? Ma(h().next) : "No later photos"
        ]
      ), ne("click", Je, () => U()()), ne("click", Ne, () => Y()(h().previous)), ne("click", Ke, () => Y()(h().next)), k(ee, be);
    }, rt = (ee) => {
      var be = Jg(), We = Ge(be), Je = f(We);
      a(Je, () => "sort");
      var nt = p(Je, 2);
      {
        var Ne = (we) => {
          {
            let qe = /* @__PURE__ */ W(() => _u(y()));
            a(we, () => "mix", () => e(qe));
          }
        };
        ae(nt, (we) => {
          M() && we(Ne);
        });
      }
      var Be = p(nt, 2);
      a(Be, () => "filters", () => e(ge) > 0);
      var Ye = p(Be, 2);
      a(Ye, () => "stacks", () => !i().on);
      var Ke = p(Ye, 2);
      let it;
      var vt = p(Ke, 2);
      {
        var ht = (we) => {
          var qe = Zg();
          let Ze;
          var _t = f(qe);
          pt(_t, 17, () => e(Me), (jt) => jt.dimension + " " + jt.value, (jt, Bt) => {
            var bn = Vg(), fa = f(bn), na = f(fa);
            F(() => {
              de(bn, "title", `${e(Bt).title ?? ""}: ${e(Bt).label ?? ""}`), de(bn, "aria-label", `Remove ${e(Bt).title ?? ""}: ${e(Bt).label ?? ""}`), j(na, e(Bt).label);
            }), ne("click", bn, () => Ae(e(Bt))), k(jt, bn);
          });
          var Vt = p(_t, 2);
          {
            var Kt = (jt) => {
              var Bt = Xg();
              ne("click", Bt, () => B()()), k(jt, Bt);
            };
            ae(Vt, (jt) => {
              e(Me).length > 1 && jt(Kt);
            });
          }
          F(() => Ze = He(qe, 1, "chips svelte-zne36e", null, Ze, { waiting: !e(pe) })), k(we, qe);
        };
        ae(vt, (we) => {
          (e(Me).length || e(pe)) && we(ht);
        });
      }
      var ct = p(We, 2), It = f(ct);
      Ei(It, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return O();
        }
      });
      var Ft = p(It, 2);
      ml(Ft, {});
      var xt = p(Ft, 2);
      let Wt;
      F(() => {
        it = He(Ke, 1, "menu svelte-zne36e", null, it, { on: g() }), de(Ke, "aria-checked", g()), Wt = He(xt, 1, "menu round svelte-zne36e", null, Wt, { open: e(J) === "more" }), de(xt, "aria-expanded", e(J) === "more");
      }), ne("click", Ke, () => R()(!g())), ne("click", xt, (we) => Ie("more", we)), k(ee, be);
    };
    ae(Oe, (ee) => {
      h() ? ee(Pe) : ee(rt, -1);
    });
  }
  nn(re, (ee) => an?.(ee));
  var lt = p(re, 2);
  {
    var et = (ee) => {
      ls(ee, {
        label: "Sort",
        get left() {
          return e(ie);
        },
        get width() {
          return e(X);
        },
        children: (be, We) => {
          var Je = tp(), nt = Ge(Je);
          pt(nt, 23, () => e(te), (Ye) => Ye.value, (Ye, Ke, it) => {
            var vt = Qg();
            let ht;
            var ct = f(vt), It = f(ct);
            F(() => {
              ht = He(vt, 1, "item svelte-zne36e", null, ht, {
                pair: e(it) > 0 && e(it) % 2 === 0,
                on: e(Ke).value === o()
              }), de(vt, "aria-checked", e(Ke).value === o()), de(vt, "data-current", e(Ke).value === o()), j(It, e(Ke).label);
            }), ne("click", vt, () => {
              w()(e(Ke).value), Ue();
            }), k(Ye, vt);
          });
          var Ne = p(nt, 2);
          {
            var Be = (Ye) => {
              var Ke = ep(), it = p(f(Ke), 2);
              pt(it, 21, () => Nl, (vt) => vt.value, (vt, ht) => {
                var ct = $g();
                let It;
                var Ft = f(ct);
                F(() => {
                  It = He(ct, 1, "segment", null, It, { on: e(ht).value === l() }), de(ct, "aria-checked", e(ht).value === l()), j(Ft, e(ht).label);
                }), ne("click", ct, () => P()(e(ht).value)), k(vt, ct);
              }), k(Ye, Ke);
            };
            ae(Ne, (Ye) => {
              l() !== null && Ye(Be);
            });
          }
          k(be, Je);
        },
        $$slots: { default: !0 }
      });
    }, K = (ee) => {
      ls(ee, {
        label: "Style",
        get left() {
          return e(ie);
        },
        get width() {
          return e(X);
        },
        children: (be, We) => {
          wu(be, {
            get groups() {
              return M();
            },
            get mix() {
              return y();
            },
            get onmix() {
              return E();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, xe = (ee) => {
      ls(ee, {
        label: "Filters",
        get left() {
          return e(ie);
        },
        get width() {
          return e(X);
        },
        children: (be, We) => {
          mu(be, {
            get dimensions() {
              return e(H);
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
    }, Le = (ee) => {
      ls(ee, {
        label: "Stacks",
        get left() {
          return e(ie);
        },
        get width() {
          return e(X);
        },
        children: (be, We) => {
          {
            let Je = /* @__PURE__ */ W(() => r()?.stacking), nt = /* @__PURE__ */ W(() => !v() && c() !== null && c() === u());
            yu(be, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Je);
              },
              get selected() {
                return S();
              },
              get none() {
                return e(nt);
              },
              get onstack() {
                return z();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, le = (ee) => {
      ls(ee, {
        label: "More",
        get left() {
          return e(ie);
        },
        get width() {
          return e(X);
        },
        children: (be, We) => {
          var Je = rp(), nt = f(Je);
          {
            var Ne = (Ye) => {
              var Ke = np();
              ne("click", Ke, () => Q()()), k(Ye, Ke);
            }, Be = (Ye) => {
              var Ke = ap(), it = Ge(Ke), vt = p(it, 2), ht = p(vt, 2), ct = p(ht, 2);
              ne("click", it, () => location.assign("/add")), ne("click", vt, () => location.assign("/people")), ne("click", ht, () => he()()), ne("click", ct, () => location.assign("/out")), k(Ye, Ke);
            };
            ae(nt, (Ye) => {
              Q() ? Ye(Ne) : Ye(Be, -1);
            });
          }
          k(be, Je);
        },
        $$slots: { default: !0 }
      });
    };
    ae(lt, (ee) => {
      e(J) === "sort" ? ee(et) : e(J) === "mix" && M() ? ee(K, 1) : e(J) === "filters" ? ee(xe, 2) : e(J) === "stacks" ? ee(Le, 3) : e(J) === "more" && ee(le, 4);
    });
  }
  mn($e, (ee) => x(G, ee), () => e(G));
  var _e = p($e, 2);
  {
    var Se = (ee) => {
      var be = cp(), We = f(be);
      {
        var Je = (Ne) => {
          var Be = lp(), Ye = Ge(Be), Ke = f(Ye), it = f(Ke), vt = p(Ke, 2), ht = f(vt), ct = p(vt, 2);
          {
            var It = (qe) => {
              var Ze = sp(), _t = p(Ge(Ze), 2), Vt = f(_t), Kt = p(_t, 2), jt = f(Kt);
              F(
                (Bt) => {
                  j(Vt, Bt), j(jt, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(S().stacks)]
              ), k(qe, Ze);
            };
            ae(ct, (qe) => {
              S().stacks && qe(It);
            });
          }
          var Ft = p(Ye, 2);
          {
            var xt = (qe) => {
              var Ze = op();
              F(() => Ze.disabled = q()), ne("click", Ze, () => Z()()), k(qe, Ze);
            };
            ae(Ft, (qe) => {
              Z() && qe(xt);
            });
          }
          var Wt = p(Ft, 2), we = p(Wt, 2);
          F(
            (qe) => {
              j(it, qe), j(ht, S().photos === 1 ? "photo" : "photos");
            },
            [() => gt(S().photos)]
          ), ne("click", Wt, () => N()()), ne("click", we, () => I()()), k(Ne, Be);
        }, nt = (Ne) => {
          var Be = ip(), Ye = p(Ge(Be), 2);
          ne("click", Ye, () => R()(!1)), k(Ne, Be);
        };
        ae(We, (Ne) => {
          S().photos ? Ne(Je) : Ne(nt, -1);
        });
      }
      nn(be, (Ne) => an?.(Ne)), ta(1, be, () => ho, () => ({ duration: 180 })), ta(2, be, () => ho, () => ({ duration: 120 })), k(ee, be);
    };
    ae(_e, (ee) => {
      g() && !h() && ee(Se);
    });
  }
  F(
    (ee) => {
      De = He(yt, 1, "glass lifts tally svelte-zne36e", null, De, { paired: i().on, loading: v() }), de(yt, "aria-busy", v()), j(tt, ee), j(je, e(ve) === 1 ? "photo" : "photos"), ue = He(re, 1, "glass lifts bar svelte-zne36e", null, ue, { chipped: e(pe) });
    },
    [() => e(ve) === null ? "…" : gt(e(ve))]
  ), Ya(Ht, "clientWidth", (ee) => x(ye, ee)), k(t, at), Mt();
}
Pt(["click"]);
function fp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function hp(t, { delay: n = 0, duration: a = 400, easing: r = fp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (M) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${M[0].toUpperCase()}${M.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), S = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), w = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (M) => `overflow: hidden;opacity: ${Math.min(M * 20, 1) * l};${i}: ${M * c}px;padding-${u[0]}: ${M * v}px;padding-${u[1]}: ${M * h}px;margin-${u[0]}: ${M * g}px;margin-${u[1]}: ${M * S}px;border-${u[0]}-width: ${M * b}px;border-${u[1]}-width: ${M * w}px;min-${i}: 0`
  };
}
var vp = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var r = vp(), s = f(r);
  F(() => de(s, "d", a[n.name])), k(t, r);
}
var gp = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function is(t, n) {
  St(n, !0);
  let a = oe(n, "slim", 3, !1), r = /* @__PURE__ */ se(null);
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
  var o = gp();
  let l;
  var i = f(o);
  As(i, () => n.children), mn(o, (c) => x(r, c), () => e(r)), nn(o, (c) => an?.(c)), F(() => {
    l = He(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), de(o, "aria-label", n.label);
  }), ne("keydown", o, function(...c) {
    Fl?.apply(this, c);
  }), ta(1, o, () => s, () => ({ duration: 240 })), ta(2, o, () => s, () => ({ duration: 120 })), k(t, o), Mt();
}
Pt(["keydown"]);
var pp = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function mp(t, n) {
  St(n, !0);
  let a = /* @__PURE__ */ se(!1);
  const r = /* @__PURE__ */ W(() => Eu(n.size) / 100);
  function s(b) {
    const w = ms(n.size, b);
    w !== null && n.onzoom(w);
  }
  function o(b) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    w && (b.preventDefault(), b.stopPropagation(), s(w));
  }
  var l = pp();
  let i, c;
  var u = f(l), d = f(u);
  xs(d, { name: "smaller" });
  var v = p(u, 2), h = p(f(v), 4), g = p(v, 2), S = f(g);
  xs(S, { name: "larger" }), F(
    (b, w) => {
      i = He(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Lt(l, "", c, { "--at": e(r) }), u.disabled = b, de(h, "aria-valuetext", `${n.size ?? ""} pixels tall`), ya(h, e(r) * 100), g.disabled = w;
    },
    [
      () => ms(n.size, -1) === null,
      () => ms(n.size, 1) === null
    ]
  ), ne("click", u, () => s(-1)), ne("input", h, (b) => n.onzoom(Tu(b.currentTarget.valueAsNumber))), ne("keydown", h, o), ne("pointerdown", h, () => x(a, !0)), ne("pointerup", h, () => x(a, !1)), kt("pointercancel", h, () => x(a, !1)), ne("change", h, () => x(a, !1)), ne("click", g, () => s(1)), k(t, l), Mt();
}
Pt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wr = (t, n = Ct, a = Ct, r = Ct, s) => {
  let o = /* @__PURE__ */ Ss(() => xl(s?.(), !1));
  var l = wp(), i = f(l);
  xs(i, {
    get name() {
      return n();
    }
  }), F(() => {
    de(l, "aria-label", a()), l.disabled = e(o);
  }), ne("click", l, function(...c) {
    r()?.apply(this, c);
  }), k(t, l);
}, Ti = (t, n = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = kp();
  pt(o, 21, a, (l) => l.value, (l, i) => {
    var c = xp();
    let u;
    var d = f(c);
    F(() => {
      u = He(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), de(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), ne("click", c, () => s()(e(i).value)), k(l, c);
  }), F(() => de(o, "aria-label", n())), k(t, o);
};
var bp = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), _p = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), wp = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), yp = /* @__PURE__ */ A("<!> <!> <!>", 1), xp = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), kp = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), Sp = /* @__PURE__ */ A('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Mp = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ep = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), Tp = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), Ap = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Rp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), Pp = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), zp = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Cp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Op = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), Lp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), Np = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Ip = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Dp = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Fp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), jp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Bp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), qp = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), Hp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), Yp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Up(t, n) {
  St(n, !0);
  const a = (le, _e = Ct, Se = Ct, ee = Ct, be) => {
    let We = /* @__PURE__ */ Ss(() => xl(be?.(), 0));
    var Je = _p();
    let nt;
    var Ne = f(Je);
    xs(Ne, {
      get name() {
        return Se();
      }
    });
    var Be = p(Ne, 2);
    {
      var Ye = (Ke) => {
        var it = bp(), vt = f(it);
        F(() => j(vt, e(We))), k(Ke, it);
      };
      ae(Be, (Ke) => {
        e(We) && Ke(Ye);
      });
    }
    F(() => {
      nt = He(Je, 1, "tool svelte-cmxzsd", null, nt, { on: e(Q) === _e() }), de(Je, "aria-label", ee()), de(Je, "aria-expanded", e(Q) === _e());
    }), ne("click", Je, (Ke) => Ie(_e(), Ke)), k(le, Je);
  }, r = (le) => {
    var _e = yp(), Se = Ge(_e);
    a(Se, () => "stacks", () => "stacks", () => "Stacks");
    var ee = p(Se, 2);
    a(ee, () => "zoom", () => "zoom", () => "Zoom");
    var be = p(ee, 2);
    wr(be, () => e(fe) === "dark" ? "sun" : "moon", () => e(fe) === "dark" ? "White background" : "Black background", () => () => x(fe, ql(e(fe) === "dark" ? "light" : "dark"), !0)), k(le, _e);
  };
  let s = oe(n, "facets", 3, null), o = oe(n, "filters", 19, () => ({})), l = oe(n, "sort", 3, "newest"), i = oe(n, "dates", 3, null), c = oe(n, "stacking", 19, () => ({ on: !1, level: null })), u = oe(n, "total", 3, null), d = oe(n, "tiles", 3, null), v = oe(n, "stacked", 3, null), h = oe(n, "loading", 3, !1), g = oe(n, "day", 3, null), S = oe(n, "selecting", 3, !1), b = oe(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = oe(n, "onfilter", 3, () => {
  }), M = oe(n, "onsort", 3, () => {
  }), y = oe(n, "mixes", 3, null), E = oe(n, "mix", 19, () => ({})), P = oe(n, "onmix", 3, () => {
  }), z = oe(n, "ondates", 3, () => {
  }), O = oe(n, "onstack", 3, () => {
  }), B = oe(n, "onzoom", 3, () => {
  }), Y = oe(n, "onclear", 3, () => {
  }), U = oe(n, "onday", 3, () => {
  }), R = oe(n, "onleaveday", 3, () => {
  }), N = oe(n, "onselecting", 3, () => {
  }), I = oe(n, "oncopy", 3, () => {
  }), Z = oe(n, "onstackthese", 3, null), q = oe(n, "fixing", 3, !1), he = oe(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), Q = /* @__PURE__ */ se(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), J = /* @__PURE__ */ se(0), G = null, ye = /* @__PURE__ */ se(null), fe = /* @__PURE__ */ se(At(Bl())), ve = /* @__PURE__ */ se(
    !1
    // the corner's icon has opened into its words
  );
  const ce = /* @__PURE__ */ W(() => d() ?? u()), H = /* @__PURE__ */ W(() => c().on ? v() ?? 0 : 0), te = /* @__PURE__ */ W(() => gu(s(), o())), me = /* @__PURE__ */ W(() => pu(e(te), o())), ge = /* @__PURE__ */ W(() => S() && !g()), Me = (le, _e) => `${gt(le)} ${le === 1 ? _e : _e + "s"}`, Ae = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Fe = /* @__PURE__ */ W(() => s()?.sorts ?? []), pe = /* @__PURE__ */ W(() => e(Fe).flatMap((le, _e) => _e % 2 ? [] : [
    {
      name: Ae[le.value] ?? le.label,
      ways: e(Fe).slice(_e, _e + 2)
    }
  ])), Ee = /* @__PURE__ */ W(() => e(pe).find(({ ways: le }) => le.some((_e) => _e.value === l()))), X = /* @__PURE__ */ W(() => e(Fe).find((le) => le.value === l())?.label ?? "");
  function ie(le) {
    w()(le.dimension, o()[le.dimension].filter((_e) => _e !== le.value));
  }
  function Ie(le, _e) {
    G = _e.currentTarget;
    const { left: Se, width: ee } = G.getBoundingClientRect();
    x(J, Se + ee / 2), x(Q, e(Q) === le ? "" : le, !0);
  }
  function Ue(le) {
    le.key !== "Escape" || !e(Q) || (x(Q, ""), G?.focus({ preventScroll: !0 }));
  }
  function ze() {
    e(ve) && he()(), x(ve, !e(ve));
  }
  Rt(() => {
    if (!e(ve)) return;
    const le = setTimeout(() => x(ve, !1), 5e3);
    return () => clearTimeout(le);
  });
  function Re(le) {
    le.target.closest(".out") || x(ve, !1), !(!e(Q) || le.target.closest(".popover, .pill")) && (le.preventDefault(), le.stopPropagation(), x(Q, ""));
  }
  Rt(() => {
    g()?.day, e(ge), x(Q, "");
  }), Rt(() => document.documentElement.style.setProperty("--rail", e(Q) ? "hidden" : "visible"));
  const Ve = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  cn(() => {
    const le = document.documentElement.style, _e = new ResizeObserver(() => le.setProperty("--header-h", `calc(${e(ye).offsetHeight}px - var(--header-top))`));
    _e.observe(e(ye));
    for (const [Se, ee] of Object.entries(Ve)) le.setProperty(Se, ee);
    return () => {
      _e.disconnect();
      for (const Se in Ve) le.removeProperty(Se);
    };
  });
  var at = Yp();
  kt("keydown", Qt, Ue), kt("click", Qt, Re, !0);
  var $e = Ge(at), ft = f($e);
  let yt;
  var De = f(ft), Qe = p(ft, 2), st = f(Qe), tt = p(Qe, 2);
  {
    var Xe = (le) => {
      var _e = Sp();
      let Se;
      var ee = f(_e);
      xs(ee, { name: "out" }), F(() => {
        Se = He(_e, 1, "out svelte-cmxzsd", null, Se, { open: e(ve) }), de(_e, "aria-expanded", e(ve));
      }), ne("click", _e, ze), k(le, _e);
    };
    ae(tt, (le) => {
      he() && !g() && le(Xe);
    });
  }
  var je = p(tt, 2);
  {
    var mt = (le) => {
      var _e = Ep();
      pt(_e, 21, () => e(me), (Se) => Se.dimension + " " + Se.value, (Se, ee) => {
        var be = Mp(), We = f(be), Je = f(We);
        F(() => {
          de(be, "aria-label", `Remove ${e(ee).title ?? ""}: ${e(ee).label ?? ""}`), j(Je, e(ee).label);
        }), ne("click", be, () => ie(e(ee))), k(Se, be);
      }), k(le, _e);
    };
    ae(je, (le) => {
      e(me).length && !g() && le(mt);
    });
  }
  mn($e, (le) => x(ye, le), () => e(ye));
  var Ot = p($e, 2);
  let Ht;
  var re = f(Ot);
  {
    var ue = (le) => {
      var _e = Cp(), Se = Ge(_e);
      wr(Se, () => "close", () => "Stop selecting", () => () => N()(!1));
      var ee = p(Se, 2), be = f(ee);
      {
        var We = (Be) => {
          var Ye = Ap(), Ke = Ge(Ye), it = f(Ke), vt = p(Ke, 2);
          {
            var ht = (ct) => {
              var It = Tp(), Ft = f(It);
              F((xt) => j(Ft, xt), [() => Me(b().stacks, "stack")]), k(ct, It);
            };
            ae(vt, (ct) => {
              b().stacks && ct(ht);
            });
          }
          F((ct) => j(it, ct), [() => Me(b().photos, "photo")]), k(Be, Ye);
        }, Je = (Be) => {
          var Ye = Rp();
          k(Be, Ye);
        };
        ae(be, (Be) => {
          b().photos ? Be(We) : Be(Je, -1);
        });
      }
      var nt = p(ee, 2);
      {
        var Ne = (Be) => {
          var Ye = zp(), Ke = Ge(Ye), it = p(Ke, 2);
          {
            var vt = (ht) => {
              var ct = Pp();
              F(() => ct.disabled = q()), ne("click", ct, () => Z()()), k(ht, ct);
            };
            ae(it, (ht) => {
              Z() && ht(vt);
            });
          }
          ne("click", Ke, () => I()()), k(Be, Ye);
        };
        ae(nt, (Be) => {
          b().photos && Be(Ne);
        });
      }
      k(le, _e);
    }, Oe = (le) => {
      var _e = Op(), Se = Ge(_e);
      wr(Se, () => "close", () => "Back to all photos", () => () => R()());
      var ee = p(Se, 2);
      wr(ee, () => "back", () => "Previous day", () => () => U()(g().previous), () => !g().previous);
      var be = p(ee, 2);
      wr(be, () => "next", () => "Next day", () => () => U()(g().next), () => !g().next);
      var We = p(be, 2);
      r(We), k(le, _e);
    }, Pe = (le) => {
      var _e = Lp(), Se = Ge(_e);
      a(Se, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var ee = p(Se, 2);
      a(ee, () => "sort", () => "sort", () => "Sort");
      var be = p(ee, 2);
      {
        var We = (Ne) => {
          a(Ne, () => "mix", () => "mix", () => "Style");
        };
        ae(be, (Ne) => {
          y() && Ne(We);
        });
      }
      var Je = p(be, 2);
      r(Je);
      var nt = p(Je, 2);
      wr(nt, () => "select", () => "Select", () => () => N()(!0)), k(le, _e);
    };
    ae(re, (le) => {
      e(ge) ? le(ue) : g() ? le(Oe, 1) : le(Pe, -1);
    });
  }
  nn(Ot, (le) => an?.(le));
  var rt = p(Ot, 2);
  {
    var lt = (le) => {
      is(le, {
        label: "Filters",
        get from() {
          return e(J);
        },
        children: (_e, Se) => {
          var ee = Ip(), be = Ge(ee), We = p(f(be), 2);
          {
            var Je = (Be) => {
              var Ye = Np(), Ke = Ge(Ye), it = f(Ke), vt = p(Ke, 2);
              F((ht) => j(it, ht), [
                () => e(ce) === null ? "" : Me(e(ce), "photo")
              ]), ne("click", vt, () => Y()()), k(Be, Ye);
            };
            ae(We, (Be) => {
              e(me).length && Be(Je);
            });
          }
          var nt = p(be, 2), Ne = f(nt);
          mu(Ne, {
            get dimensions() {
              return e(te);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), k(_e, ee);
        },
        $$slots: { default: !0 }
      });
    }, et = (le) => {
      is(le, {
        label: "Sort",
        get from() {
          return e(J);
        },
        children: (_e, Se) => {
          var ee = Bp(), be = p(Ge(ee), 2), We = f(be);
          pt(We, 21, () => e(pe), (Ye) => Ye.name, (Ye, Ke) => {
            var it = Dp();
            let vt;
            var ht = f(it), ct = f(ht);
            F(() => {
              vt = He(it, 1, "item svelte-cmxzsd", null, vt, { on: e(Ke) === e(Ee) }), de(it, "aria-checked", e(Ke) === e(Ee)), j(ct, e(Ke).name);
            }), ne("click", it, () => e(Ke) !== e(Ee) && M()(e(Ke).ways[0].value)), k(Ye, it);
          });
          var Je = p(We, 2);
          {
            var nt = (Ye) => {
              var Ke = Fp(), it = f(Ke);
              Ti(it, () => "Order", () => e(Ee).ways, l, M), k(Ye, Ke);
            };
            ae(Je, (Ye) => {
              e(Ee) && Ye(nt);
            });
          }
          var Ne = p(Je, 2);
          {
            var Be = (Ye) => {
              var Ke = jp(), it = p(f(Ke), 2);
              Ti(it, () => "Dates", () => Nl, i, z), ta(3, Ke, () => hp, () => ({ duration: 200 })), k(Ye, Ke);
            };
            ae(Ne, (Ye) => {
              i() !== null && Ye(Be);
            });
          }
          k(_e, ee);
        },
        $$slots: { default: !0 }
      });
    }, K = (le) => {
      is(le, {
        label: "Style",
        get from() {
          return e(J);
        },
        children: (_e, Se) => {
          var ee = qp(), be = f(ee);
          wu(be, {
            get groups() {
              return y();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return P();
            }
          }), k(_e, ee);
        },
        $$slots: { default: !0 }
      });
    }, xe = (le) => {
      is(le, {
        label: "Stacks",
        get from() {
          return e(J);
        },
        children: (_e, Se) => {
          var ee = Hp(), be = f(ee);
          {
            let We = /* @__PURE__ */ W(() => s()?.stacking), Je = /* @__PURE__ */ W(() => !h() && u() !== null && u() === d());
            yu(be, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(We);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(Je);
              },
              get onstack() {
                return O();
              }
            });
          }
          k(_e, ee);
        },
        $$slots: { default: !0 }
      });
    }, Le = (le) => {
      is(le, {
        label: "Zoom",
        get from() {
          return e(J);
        },
        slim: !0,
        children: (_e, Se) => {
          mp(_e, {
            get size() {
              return n.size;
            },
            get onzoom() {
              return B();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    ae(rt, (le) => {
      e(Q) === "filters" ? le(lt) : e(Q) === "sort" ? le(et, 1) : e(Q) === "mix" && y() ? le(K, 2) : e(Q) === "stacks" ? le(xe, 3) : e(Q) === "zoom" && le(Le, 4);
    });
  }
  F(
    (le, _e) => {
      de(ft, "aria-busy", h()), yt = He(ft, 1, "svelte-cmxzsd", null, yt, { loading: h() }), j(De, le), j(st, _e), Ht = He(Ot, 1, "glass pill svelte-cmxzsd", null, Ht, { picking: e(ge) });
    },
    [
      () => g() ? Ma(g().day, "short") : e(ce) === null ? "Photos" : Me(e(ce), "photo"),
      () => [
        g() ? e(ce) !== null && Me(e(ce), "photo") : e(X),
        e(H) > 0 && Me(e(H), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(t, at), Mt();
}
Pt(["click"]);
const Wp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Ai = "That photo is no longer in the library.", Ri = "The file for that photo is not where it should be.", Kp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ai,
  "/api/reveal 404": Ai,
  "/api/reveal 403": Ri,
  "/api/reveal 409": Ri
};
function Gp(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Wp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Kp[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Vp(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function Xp(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (O) => Math.sqrt(O) * 120, easing: l = Vp } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var v = Zp(t), h = t.clientWidth / a.width / v, g = t.clientHeight / a.height / v, S = n.left + n.width * u, b = n.top + n.height * d, w = a.left + a.width * u, M = a.top + a.height * d, y = (S - w) * h, E = (b - M) * g, P = n.width / a.width, z = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(y * y + E * E)) : o,
    easing: l,
    css: (O, B) => {
      var Y = B * y, U = B * E, R = O + B * P, N = O + B * z;
      return `transform: ${c} translate(${Y}px, ${U}px) scale(${R}, ${N});`;
    }
  };
}
function Zp(t) {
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
function Jp(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function Qp(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function $p(t) {
  return { action: "remove", photos: [t.s] };
}
function e1(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function t1(t) {
  return t?.endsWith("-alone") ?? !1;
}
const n1 = 25;
function Pi(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = Ro(o) * a;
    s + tn + l > n && (r.push([]), s = -tn), r.at(-1).push(l), s += tn + l;
  }
  return r;
}
function zi(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(Ro)));
  const o = (d) => {
    const v = Pi(t, n, d).length;
    return v * d + tn * (v - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < n1 && r < s; d++) {
    const v = (r + s) / 2;
    o(v) ? r = v : s = v;
  }
  const l = Pi(t, n, r), i = (d) => d.reduce((v, h) => v + h, 0) + tn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - tn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((g) => {
      const S = {
        x: Math.round(h),
        y: Math.round(u + v * (r + tn)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return h += g + tn, S;
    });
  });
}
function Ci(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function a1(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Ko = (t) => {
  var n = r1();
  k(t, n);
};
var r1 = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), s1 = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), o1 = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), l1 = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), i1 = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), c1 = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), u1 = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), d1 = /* @__PURE__ */ A("<div><!> <!></div>"), f1 = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), h1 = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), v1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), g1 = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), p1 = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), m1 = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function b1(t, n) {
  St(n, !0);
  const a = (we, qe = Ct, Ze = Ct, _t = Ct) => {
    var Vt = s1(), Kt = Ge(Vt), jt = p(Kt, 2);
    let Bt;
    F(
      (bn, fa, na) => {
        de(Kt, "src", bn), de(Kt, "decoding", fn && !_t() ? "async" : "sync"), de(jt, "src", fa), de(jt, "decoding", e(G) >= 0 ? "sync" : "async"), Bt = He(jt, 1, "svelte-5g1i2z", null, Bt, na);
      },
      [
        () => Sr(qe().s),
        () => co(qe().s, Math.max(Ze().w, Ze().h) * devicePixelRatio),
        () => ({ loaded: e(Z).has(qe().id) })
      ]
    ), kt("load", jt, () => x(Z, new Set(e(Z)).add(qe().id), !0)), k(we, Vt);
  };
  let r = oe(n, "frames", 19, () => []), s = oe(n, "cover", 3, null), o = oe(n, "origin", 3, null), l = oe(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(n, "caption", 3, async () => null), c = oe(n, "onsameday", 3, null), u = oe(n, "name", 3, null), d = oe(n, "onfix", 3, () => {
  }), v = oe(n, "fixing", 3, !1), h = oe(n, "still", 3, !1), g = oe(n, "back", 3, !1), S = oe(n, "forward", 3, !1), b = oe(n, "onstep", 3, () => {
  }), w = oe(n, "onreveal", 3, null), M = oe(n, "onclose", 3, () => {
  }), y = /* @__PURE__ */ se(At(document.documentElement.clientWidth)), E = /* @__PURE__ */ se(At(document.documentElement.clientHeight));
  const P = 84, z = 44, O = /* @__PURE__ */ W(() => e(y) < 640), B = /* @__PURE__ */ W(() => e(O) ? 64 : 28), Y = /* @__PURE__ */ W(() => e(O) ? 12 : 72), U = /* @__PURE__ */ W(() => r().length > 1), R = /* @__PURE__ */ W(() => e(U) ? `${r().length} photos in this stack` : "One photo"), N = /* @__PURE__ */ W(() => r().findIndex((we) => we.id === s()));
  let I = /* @__PURE__ */ se(null), Z = /* @__PURE__ */ se(At(/* @__PURE__ */ new Set()));
  const q = /* @__PURE__ */ W(() => Math.max(0, e(y) - e(Y) * 2)), he = /* @__PURE__ */ W(() => Math.max(0, e(E) - e(B) - P)), Q = /* @__PURE__ */ W(() => zi(r(), e(q), e(he)));
  let J = /* @__PURE__ */ se(null);
  const G = /* @__PURE__ */ W(() => a1(r(), e(J))), ye = /* @__PURE__ */ W(() => e(Q).map((we, qe) => qe === e(G) ? zi([r()[qe]], e(q), e(he))[0] : we)), fe = /* @__PURE__ */ W(() => e(G) >= 0 ? `${e(G) + 1} of ${r().length}` : `${r().length} photos`), ve = /* @__PURE__ */ W(() => r()[e(G) >= 0 ? e(G) : Math.max(0, e(N))]);
  function ce(we, qe, Ze) {
    const _t = we.id === s() || Ze === e(G) ? o() : l().get(we.id);
    return _t ? Ci(
      {
        x: _t.left - e(Y),
        y: _t.top - e(te) - e(B),
        w: _t.width,
        h: _t.height
      },
      qe
    ) : null;
  }
  let H = window.scrollY, te = /* @__PURE__ */ se(0);
  Rt(() => {
    o(), H = window.scrollY;
  });
  let me = /* @__PURE__ */ se(null);
  const ge = /* @__PURE__ */ W(() => e(ve)?.id);
  Rt(() => {
    const we = e(ge);
    let qe = !0;
    const Ze = setTimeout(
      async () => {
        const _t = await i()(we);
        qe && x(me, _t, !0);
      },
      90
    );
    return () => {
      qe = !1, clearTimeout(Ze);
    };
  });
  const Me = 220, Ae = 110, Fe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pe = /* @__PURE__ */ se(null), Ee = null, X = 0;
  const ie = (we) => e(I)?.querySelectorAll(".frame")[we];
  function Ie() {
    Ee?.cancel(), Ee = null, x(pe, null);
  }
  async function Ue(we, qe) {
    const Ze = e(I).querySelector(".frames").getBoundingClientRect(), _t = ie(we).getBoundingClientRect();
    if (Ie(), x(J, qe, !0), Fe() || (x(pe, r()[we].id, !0), await Ha(), !e(
      I
      // closed meanwhile
    ))) return;
    const Vt = {
      x: _t.left - Ze.left,
      y: _t.top - Ze.top,
      w: _t.width,
      h: _t.height
    }, Kt = ie(we)?.animate({ transform: [Ci(Vt, e(ye)[we]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Ie();
    Ee = Kt, Kt.onfinish = () => Ee === Kt && Ie();
  }
  let ze = !1;
  function Re(we, qe) {
    e(st) || (ze = qe, Ue(we, { id: r()[we].id, at: we }), e(I).focus({ preventScroll: !0 }));
  }
  async function Ve() {
    const we = e(G);
    await Ue(we, null), ze && e(I) && ie(we)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function at(we) {
    const qe = e(G) + we;
    qe < 0 || qe >= r().length || (Ie(), x(J, { id: r()[qe].id, at: qe }, !0));
  }
  Rt(() => {
    e(G), r().length < 2 && x(J, null), Ha().then(() => {
      document.activeElement === document.body && e(I)?.focus({ preventScroll: !0 });
    });
  });
  const $e = 1600;
  let ft = /* @__PURE__ */ se(!1), yt = 0;
  function De() {
    x(ft, !1), clearTimeout(yt), yt = setTimeout(() => x(ft, !0), $e);
  }
  const Qe = 220;
  let st = /* @__PURE__ */ se(!1), tt = 0;
  function Xe() {
    e(st) || (Ie(), x(te, window.scrollY - H), x(st, !0), tt = setTimeout(M(), Qe));
  }
  function je(we, qe = !1) {
    if (e(st)) return;
    if (e(G) < 0) {
      b()(we, qe);
      return;
    }
    const Ze = performance.now();
    qe && Ze - X < Ae || (X = Ze, at(we));
  }
  function mt(we) {
    const qe = [...e(I).querySelectorAll("button:not(:disabled)")].filter((Vt) => Vt.checkVisibility({ visibilityProperty: !0 })), Ze = qe.indexOf(document.activeElement), _t = Ze >= 0 || document.activeElement === e(I);
    (we.shiftKey ? Ze > 0 : _t && Ze < qe.length - 1) || (we.preventDefault(), qe.at(we.shiftKey ? -1 : 0)?.focus());
  }
  function Ot(we) {
    if (!(we.altKey || we.ctrlKey || we.metaKey)) {
      if (we.key === "Tab") {
        mt(we);
        return;
      }
      if (we.key === "Escape") {
        e(G) >= 0 && !e(st) ? Ve() : Xe();
        return;
      }
      if ((we.key === "Enter" || we.key === " ") && we.target === e(I)) {
        if (we.preventDefault(), we.repeat || !e(U)) return;
        e(G) >= 0 ? Ve() : Re(Math.max(0, e(N)), !1);
        return;
      }
      we.key !== "ArrowLeft" && we.key !== "ArrowRight" || (we.preventDefault(), je(we.key === "ArrowLeft" ? -1 : 1, we.repeat));
    }
  }
  function Ht(we) {
    we.button !== 0 || !e(I).contains(we.target) || we.target.closest(".frame, .lane, .actions") || Xe();
  }
  cn(() => (e(I)?.focus(), De(), () => {
    Ee?.cancel(), clearTimeout(yt), clearTimeout(tt);
  }));
  var re = m1();
  kt("keydown", Qt, Ot), kt("pointerdown", Qt, Ht), kt("pointermove", Qt, De);
  let ue;
  Lt(re, "", {}, { "--leave": "220ms" });
  var Oe = f(re);
  let Pe, rt;
  pt(Oe, 31, r, (we) => we.id, (we, qe, Ze) => {
    var _t = d1();
    let Vt, Kt;
    var jt = f(_t);
    {
      var Bt = (_n) => {
        var rn = o1(), Kn = f(rn);
        a(Kn, () => e(qe), () => e(ye)[e(Ze)], () => e(Ze) === e(N)), F(() => de(rn, "aria-label", e(Ze) === e(G) ? "Back to the whole stack" : `Enlarge photo ${e(Ze) + 1} of ${r().length}${e(Ze) === e(N) ? ", the cover" : ""}`)), ne("click", rn, (wn) => e(Ze) === e(G) ? Ve() : Re(e(Ze), wn.detail === 0)), k(_n, rn);
      }, bn = (_n) => {
        var rn = l1(), Kn = f(rn);
        a(Kn, () => e(qe), () => e(ye)[e(Ze)], () => !0), k(_n, rn);
      };
      ae(jt, (_n) => {
        e(U) ? _n(Bt) : _n(bn, -1);
      });
    }
    var fa = p(jt, 2);
    {
      var na = (_n) => {
        var rn = u1();
        let Kn;
        var wn = f(rn);
        {
          var ha = (Ce) => {
            var xn = i1(), Gn = f(xn);
            Ko(Gn), k(Ce, xn);
          }, Ua = (Ce) => {
            var xn = c1(), Gn = f(xn);
            Ko(Gn), ne("click", xn, () => d()("cover", e(qe))), k(Ce, xn);
          };
          ae(wn, (Ce) => {
            e(Ze) === e(N) ? Ce(ha) : Ce(Ua, -1);
          });
        }
        var za = p(wn, 2);
        F(() => Kn = He(rn, 1, "tools svelte-5g1i2z", null, Kn, {
          small: e(ye)[e(Ze)].w < 264,
          tiny: e(ye)[e(Ze)].w < 130
        })), ne("click", za, () => d()("remove", e(qe))), k(_n, rn);
      };
      ae(fa, (_n) => {
        e(U) && u() && _n(na);
      });
    }
    F(
      (_n, rn) => {
        Vt = He(_t, 1, "frame svelte-5g1i2z", null, Vt, _n), Kt = Lt(_t, "", Kt, rn);
      },
      [
        () => ({
          cover: e(Ze) === e(N),
          large: e(Ze) === e(G),
          top: e(qe).id === e(pe),
          flies: e(Ze) === e(N) || l().has(e(qe).id) || e(st) && e(Ze) === e(G)
        }),
        () => ({
          left: `${e(ye)[e(Ze)].x ?? ""}px`,
          top: `${e(ye)[e(Ze)].y ?? ""}px`,
          width: `${e(ye)[e(Ze)].w ?? ""}px`,
          height: `${e(ye)[e(Ze)].h ?? ""}px`,
          "--flight": ce(e(qe), e(ye)[e(Ze)], e(Ze))
        })
      ]
    ), mf(_t, () => Xp, () => ({ duration: e(G) >= 0 || Fe() ? 0 : 220 })), k(we, _t);
  });
  var lt = p(Oe, 2);
  let et;
  var K = f(lt);
  {
    var xe = (we) => {
      var qe = f1(), Ze = f(qe);
      F(() => j(Ze, e(fe))), k(we, qe);
    };
    ae(K, (we) => {
      e(U) && we(xe);
    });
  }
  var Le = p(K, 2), le = f(Le), _e = p(Le, 2);
  {
    var Se = (we) => {
      var qe = h1(), Ze = Ge(qe);
      let _t;
      var Vt = f(Ze);
      Ko(Vt);
      var Kt = p(Vt, 1, !0), jt = p(Ze, 2), Bt = f(jt);
      F(() => {
        _t = He(Ze, 1, "crown svelte-5g1i2z", null, _t, { on: e(G) === e(N) }), de(Ze, "aria-disabled", e(G) === e(N)), j(Kt, e(G) === e(N) ? "Cover" : "Make cover"), j(Bt, e(O) ? "Take out" : "Take out of stack");
      }), ne("click", Ze, () => e(G) !== e(N) && d()("cover", e(ve))), ne("click", jt, () => d()("remove", e(ve))), k(we, qe);
    }, ee = (we) => {
      var qe = v1(), Ze = p(f(qe)), _t = f(Ze);
      F(
        (Vt) => {
          qe.disabled = !e(me)?.day, j(_t, Vt);
        },
        [() => e(me)?.day ? gt(e(me).count) : ""]
      ), ne("click", qe, () => c()(s())), k(we, qe);
    };
    ae(_e, (we) => {
      e(G) >= 0 && u() ? we(Se) : c() && we(ee, 1);
    });
  }
  var be = p(_e, 2);
  {
    var We = (we) => {
      var qe = g1();
      F(() => de(qe, "title", e(U) && e(G) < 0 ? "Show the cover in its folder" : null)), ne("click", qe, () => w()(e(ve))), k(we, qe);
    };
    ae(be, (we) => {
      w() && !(e(O) && e(G) >= 0) && we(We);
    });
  }
  var Je = p(be, 2);
  {
    var nt = (we) => {
      var qe = p1(), Ze = f(qe);
      F(() => j(Ze, e(U) ? "Reset stack" : "Put back in stack")), ne("click", qe, () => d()("reset")), k(we, qe);
    }, Ne = /* @__PURE__ */ W(() => e(G) < 0 && u() && (e(U) || t1(u())));
    ae(Je, (we) => {
      e(Ne) && we(nt);
    });
  }
  nn(lt, (we) => an?.(we));
  var Be = p(lt, 2);
  let Ye, Ke;
  var it = f(Be);
  nn(it, (we) => an?.(we));
  var vt = p(Be, 2);
  let ht, ct;
  var It = f(vt);
  nn(It, (we) => an?.(we));
  var Ft = p(vt, 2);
  let xt;
  var Wt = f(Ft);
  nn(Wt, (we) => an?.(we)), mn(re, (we) => x(I, we), () => e(I)), F(
    (we) => {
      ue = He(re, 1, "glass pane svelte-5g1i2z", null, ue, {
        resting: e(ft),
        leaving: e(st),
        still: h(),
        fixing: v()
      }), de(re, "aria-label", e(R)), Pe = He(Oe, 1, "frames svelte-5g1i2z", null, Pe, { one: e(G) >= 0, moving: e(pe) !== null }), rt = Lt(Oe, "", rt, { inset: `${e(B) ?? ""}px ${e(Y) ?? ""}px 84px` }), et = He(lt, 1, "glass actions svelte-5g1i2z", null, et, { narrow: e(O) }), j(le, we), Ye = He(Be, 1, "lane svelte-5g1i2z", null, Ye, { narrow: e(O) }), Ke = Lt(Be, "", Ke, {
        width: "44px",
        left: `${(e(O) ? e(Y) : (e(Y) - z) / 2) ?? ""}px`
      }), de(it, "title", `${e(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(it, "aria-label", e(G) >= 0 ? "Previous in this stack" : "Previous"), it.disabled = e(G) >= 0 ? e(G) === 0 : !g(), ht = He(vt, 1, "lane svelte-5g1i2z", null, ht, { narrow: e(O) }), ct = Lt(vt, "", ct, {
        width: "44px",
        right: `${(e(O) ? e(Y) : (e(Y) - z) / 2) ?? ""}px`
      }), de(It, "title", `${e(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(It, "aria-label", e(G) >= 0 ? "Next in this stack" : "Next"), It.disabled = e(G) >= 0 ? e(G) === r().length - 1 : !S(), xt = Lt(Ft, "", xt, {
        width: "44px",
        right: `${(e(O) ? e(Y) : (e(Y) - z) / 2) ?? ""}px`
      }), de(Wt, "title", e(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(me)?.day ? Ma(e(me).day, e(O) ? "short" : "long") : ""
    ]
  ), ne("click", it, () => je(-1)), ne("click", It, () => je(1)), ne("click", Wt, Xe), Ya(re, "clientWidth", (we) => x(y, we)), Ya(re, "clientHeight", (we) => x(E, we)), k(t, re), Mt();
}
Pt(["click"]);
var _1 = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), w1 = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), y1 = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), x1 = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function k1(t, n) {
  St(n, !0);
  let a = /* @__PURE__ */ se(null), r = /* @__PURE__ */ se(!1), s = /* @__PURE__ */ se(null);
  async function o() {
    x(r, !0), x(s, null);
    try {
      x(a, await Nt.probe(), !0);
    } catch (h) {
      x(s, String(h), !0);
    } finally {
      x(r, !1);
    }
  }
  var l = x1(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = _1(), S = f(g);
      F(() => j(S, e(s))), k(h, g);
    }, v = (h) => {
      var g = Ln(), S = Ge(g);
      {
        var b = (M) => {
          var y = w1(), E = f(y);
          F(
            (P) => j(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), k(M, y);
        }, w = (M) => {
          var y = y1(), E = f(y), P = f(E), z = p(E, 2), O = f(z);
          F(
            (B) => {
              j(P, B), j(O, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), k(M, y);
        };
        ae(S, (M) => {
          e(a).worklist === 0 ? M(b) : M(w, -1);
        });
      }
      k(h, g);
    };
    ae(u, (h) => {
      e(s) ? h(d) : e(a) && h(v, 1);
    });
  }
  F(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), ne("click", i, o), k(t, l), Mt();
}
Pt(["click"]);
var S1 = /* @__PURE__ */ A("<button> </button>"), M1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), E1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), T1 = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), A1 = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), R1 = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), P1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), z1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), C1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), O1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function L1(t, n) {
  St(n, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ se(null), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se(null), l = /* @__PURE__ */ se(null), i = /* @__PURE__ */ se(null);
  const c = /* @__PURE__ */ W(() => e(r)?.state === "running"), u = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((H) => H.state === "failed"));
  Rt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function v() {
    try {
      const H = await Nt.rebuildStatus();
      x(r, H, !0), x(o, null), H.state === "done" && H.started_at !== e(i) && (x(i, H.started_at, !0), n.oncomplete?.());
    } catch (H) {
      x(o, String(H), !0);
    }
  }
  cn(() => {
    v();
  }), Rt(() => {
    if (!e(c)) return;
    const H = setInterval(v, 700);
    return () => clearInterval(H);
  });
  async function h() {
    x(s, !0), x(o, null);
    try {
      x(r, await Nt.rebuild(), !0);
    } catch (H) {
      x(o, String(H), !0);
    }
  }
  var g = O1(), S = Ge(g), b = f(S), w = f(b), M = p(b, 2);
  {
    var y = (H) => {
      var te = S1();
      let me;
      var ge = f(te);
      F(() => {
        me = He(te, 1, "link svelte-1xjbga", null, me, { bad: e(r).state === "failed" }), j(ge, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), ne("click", te, () => x(s, !0)), k(H, te);
    };
    ae(M, (H) => {
      e(r) && e(r).state !== "idle" && H(y);
    });
  }
  var E = p(S, 2), P = f(E), z = f(P), O = f(z), B = p(z, 2);
  {
    var Y = (H) => {
      var te = M1(), me = f(te);
      F(() => j(me, e(o))), k(H, te);
    };
    ae(B, (H) => {
      e(o) && H(Y);
    });
  }
  var U = p(B, 2), R = f(U);
  {
    var N = (H) => {
      var te = Gt();
      F(() => j(te, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(H, te);
    }, I = (H) => {
      var te = Gt("The grid now matches your rules.");
      k(H, te);
    }, Z = (H) => {
      var te = Gt("This can take a few minutes. You can close this and it carries on.");
      k(H, te);
    };
    ae(R, (H) => {
      e(r)?.state === "failed" ? H(N) : e(r)?.state === "done" ? H(I, 1) : e(c) && H(Z, 2);
    });
  }
  var q = p(U, 2);
  {
    var he = (H) => {
      var te = E1(), me = f(te);
      F(() => j(me, e(r).error)), k(H, te);
    };
    ae(q, (H) => {
      e(r)?.state === "failed" && H(he);
    });
  }
  var Q = p(q, 2);
  pt(Q, 21, () => e(r)?.steps ?? [], Zn, (H, te) => {
    var me = z1(), ge = f(me), Me = f(ge), Ae = f(Me);
    {
      var Fe = ($e) => {
        var ft = T1();
        k($e, ft);
      }, pe = ($e) => {
        var ft = A1();
        k($e, ft);
      }, Ee = ($e) => {
        var ft = R1();
        F(() => de(ft, "r", e(te).state === "running" ? 4 : 2)), k($e, ft);
      };
      ae(Ae, ($e) => {
        e(te).state === "done" ? $e(Fe) : e(te).state === "failed" ? $e(pe, 1) : $e(Ee, -1);
      });
    }
    var X = p(ge, 2), ie = f(X), Ie = p(ie), Ue = f(Ie), ze = p(X, 2), Re = f(ze), Ve = p(ze, 2);
    {
      var at = ($e) => {
        var ft = P1(), yt = p(f(ft), 2), De = f(yt);
        F(
          (Qe) => {
            ft.open = e(te).state === "failed", j(De, Qe);
          },
          [() => e(te).log.join(`
`)]
        ), k($e, ft);
      };
      ae(Ve, ($e) => {
        e(te).log.length && $e(at);
      });
    }
    F(() => {
      He(me, 1, Mo(e(te).state), "svelte-1xjbga"), j(ie, a[e(te).name] ?? e(te).name), j(Ue, `, ${e(te).state ?? ""}`), j(Re, e(te).seconds === null ? "" : e(te).seconds + " s");
    }), k(H, me);
  });
  var J = p(Q, 2);
  {
    var G = (H) => {
      var te = C1(), me = p(f(te), 6), ge = f(me);
      F(() => j(ge, `python -m photolib.restore_state ${e(u) ?? ""}`)), k(H, te);
    };
    ae(J, (H) => {
      e(u) && H(G);
    });
  }
  var ye = p(J, 2), fe = f(ye), ve = f(fe), ce = p(fe, 2);
  Sl(ce), mn(E, (H) => x(l, H), () => e(l)), F(() => {
    b.disabled = e(c), j(w, e(c) ? "Applying…" : "Apply to grid"), j(O, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(ve, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), ne("click", b, h), kt("close", E, () => x(s, !1)), ne("click", E, (H) => H.target === e(l) && x(s, !1)), ne("click", ce, () => x(s, !1)), k(t, g), Mt();
}
Pt(["click"]);
var N1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Oi = /* @__PURE__ */ A("<option> </option>"), I1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), D1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function F1(t, n) {
  St(n, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, z = In(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const O = `${gt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${z})`;
    return P > 0 ? `Excludes ${O} more.` : `Brings back ${O}.`;
  });
  function b(P, z) {
    const O = { ...a(), [P]: z };
    if (P === "column") {
      const B = i[z] ?? ["="];
      B.includes(O.op) || (O.op = B[0]), O.value = d.has(z) ? 0 : "";
    }
    P === "op" && z === "is null" && (O.value = null), P === "value" && d.has(O.column) && (O.value = Number(z) || 0), n.onedit(O);
  }
  var w = Ln(), M = Ge(w);
  {
    var y = (P) => {
      var z = N1(), O = f(z), B = f(O), Y = p(O, 2);
      F((U) => j(B, `Showing ${U ?? ""}.`), [() => vo(a()).toLowerCase()]), ne("click", Y, function(...U) {
        n.onclear?.apply(this, U);
      }), k(P, z);
    }, E = (P) => {
      var z = D1(), O = f(z), B = f(O), Y = f(B);
      Y.value = Y.__value = "exclude";
      var U = p(Y);
      U.value = U.__value = "include";
      var R;
      Hs(B);
      var N = p(B, 2);
      pt(N, 21, () => l, Zn, (pe, Ee) => {
        var X = Oi(), ie = f(X), Ie = {};
        F(() => {
          j(ie, c[e(Ee)]), Ie !== (Ie = e(Ee)) && (X.value = (X.__value = e(Ee)) ?? "");
        }), k(pe, X);
      });
      var I;
      Hs(N);
      var Z = p(N, 2);
      pt(Z, 21, () => e(v), Zn, (pe, Ee) => {
        var X = Oi(), ie = f(X), Ie = {};
        F(() => {
          j(ie, u[e(Ee)]), Ie !== (Ie = e(Ee)) && (X.value = (X.__value = e(Ee)) ?? "");
        }), k(pe, X);
      });
      var q;
      Hs(Z);
      var he = p(Z, 2);
      {
        var Q = (pe) => {
          var Ee = I1();
          F(() => ya(Ee, a().value ?? "")), ne("input", Ee, (X) => b("value", X.currentTarget.value)), k(pe, Ee);
        };
        ae(he, (pe) => {
          e(h) && pe(Q);
        });
      }
      var J = p(he, 2), G = f(J);
      G.value = G.__value = "end";
      var ye = p(G);
      ye.value = ye.__value = "0";
      var fe;
      Hs(J);
      var ve = p(O, 2), ce = f(ve), H = f(ce), te = f(H), me = p(H, 2), ge = f(me), Me = p(ce, 2), Ae = f(Me), Fe = p(Me, 2);
      F(
        (pe, Ee, X) => {
          R !== (R = a().decision ?? "exclude") && (B.value = (B.__value = a().decision ?? "exclude") ?? "", fs(B, a().decision ?? "exclude")), I !== (I = a().column) && (N.value = (N.__value = a().column) ?? "", fs(N, a().column)), q !== (q = a().op) && (Z.value = (Z.__value = a().op) ?? "", fs(Z, a().op)), fe !== (fe = pe) && (J.value = (J.__value = pe) ?? "", fs(J, pe)), j(te, e(S)), de(me, "title", Ee), j(ge, X), Me.disabled = r(), j(Ae, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Fv(a()),
          () => vo(a())
        ]
      ), ne("change", B, (pe) => b("decision", pe.currentTarget.value)), ne("change", N, (pe) => b("column", pe.currentTarget.value)), ne("change", Z, (pe) => b("op", pe.currentTarget.value)), ne("change", J, (pe) => b("at", pe.currentTarget.value)), ne("click", Me, function(...pe) {
        n.onconfirm?.apply(this, pe);
      }), ne("click", Fe, function(...pe) {
        n.onclear?.apply(this, pe);
      }), k(P, z);
    };
    ae(M, (P) => {
      a() && n.screen.rule === !1 ? P(y) : a() && P(E, 1);
    });
  }
  k(t, w), Mt();
}
Pt(["click", "change", "input"]);
var j1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), B1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), q1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), H1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Y1(t, n) {
  St(n, !0);
  let a = oe(n, "rules", 19, () => []), r = oe(n, "unmatched", 3, null), s = oe(n, "busy", 3, !1);
  var o = H1(), l = f(o), i = p(f(l));
  {
    var c = (b) => {
      var w = j1(), M = f(w);
      F(() => j(M, a().length)), k(b, w);
    };
    ae(i, (b) => {
      a().length && b(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  pt(h, 19, a, (b) => b.id, (b, w, M) => {
    var y = B1(), E = f(y), P = f(E), z = p(E, 2), O = f(z), B = p(z, 2);
    let Y;
    var U = f(B), R = p(B, 2), N = f(R), I = p(R, 2), Z = f(I), q = p(Z, 2), he = p(q, 2);
    F(
      (Q, J, G) => {
        j(P, e(M) + 1), de(z, "title", e(w).predicate), j(O, Q), Y = He(B, 1, "dec svelte-aof9c2", null, Y, { exclude: e(w).decision === "exclude" }), j(U, e(w).decision === "exclude" ? "Exclude" : "Keep"), j(N, `${J ?? ""} files · ${G ?? ""}`), Z.disabled = s() || e(M) === 0, de(Z, "aria-label", `Move rule ${e(M) + 1} up`), q.disabled = s() || e(M) === a().length - 1, de(q, "aria-label", `Move rule ${e(M) + 1} down`), he.disabled = s(), de(he, "aria-label", `Delete rule ${e(M) + 1}`);
      },
      [
        () => vo(e(w).term),
        () => gt(e(w).paths),
        () => In(e(w).bytes)
      ]
    ), ne("click", Z, () => n.onmove(e(w), e(M) - 1)), ne("click", q, () => n.onmove(e(w), e(M) + 1)), ne("click", he, () => n.ondelete(e(w))), k(b, y);
  });
  var g = p(h, 2);
  {
    var S = (b) => {
      var w = q1(), M = p(f(w), 6), y = f(M);
      F((E, P) => j(y, `${E ?? ""} files · ${P ?? ""}`), [
        () => gt(r().paths),
        () => In(r().bytes)
      ]), k(b, w);
    };
    ae(g, (b) => {
      r() && b(S);
    });
  }
  F(() => j(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(t, o), Mt();
}
Pt(["click"]);
function mo(t) {
  return t.k ?? t.s;
}
function yr(t) {
  const n = t.m ?? [t];
  return {
    key: mo(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function U1(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || W1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function W1(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Li(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function Go(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function K1(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function G1(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Au(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Au(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function V1(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return G1(t) + `
` + a;
}
function X1() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, g = !1, S = qr) {
      (!(u === r && d === s && h === o && g === l && S === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = h, l = g, i = S), t = c, !(r <= 0) && (a = eo(n, t, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = yn(n, c, c);
      return u ? ka(t, n[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => n.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[Ru(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = yn(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => Z1({ rows: n, items: t, width: r, look: s }, c, u, d, v)
  };
}
function Ru(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function Z1({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Ru(t, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, w(t[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, w(t[d].top + l));
  else return null;
  const h = Ea(t[d], n, a, r)[s - t[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= t.length) return { at: s, goal: g };
  const S = (M) => Math.max(M.x - g, g - M.x - M.w, 0);
  return { at: Ea(t[v], n, a, r).reduce(
    (M, y) => S(y) < S(M) ? y : M
  ).index, goal: g };
  function w(M) {
    return yn(t, M, M)[0];
  }
}
function J1(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: b, top: w }, M) => {
    if (!b) return;
    const y = b.slice(0, 4);
    s.at(-1)?.year !== y && s.push({ year: y, held: [] }), s.at(-1).held.push({ day: b, top: w, end: Math.max(w, Math.min(n, t[M + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const v = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const w = { year: b.year, y: g, tall: u + (b === v ? 12 * c : 0), slots: Array(12).fill(null) }, M = b === v ? c : Math.max(0, u - c) / 12;
    for (const y of b.held) {
      const E = Number(y.day.slice(5, 7)) - 1, P = l ? 11 - E : E;
      w.slots[P] = { ...y, y: g + c + P * M, tall: M };
    }
    return g += w.tall, w;
  }), pitch: c, named: d, newest: l };
}
function Vo({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Q1 = /* @__PURE__ */ A("<b> </b>"), $1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), em = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function tm(t, n) {
  St(n, !0);
  let a = oe(n, "months", 19, () => []), r = oe(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ se(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ se(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ se(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ se(!1), u = /* @__PURE__ */ se(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ se(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ W(() => J1(a(), e(v), e(l), e(d))), g = /* @__PURE__ */ W(() => e(h).rungs), S = /* @__PURE__ */ W(() => e(i) === null || !e(g).length ? null : Vo(e(h), e(i))), b = /* @__PURE__ */ W(() => {
    const N = Array.from({ length: 12 }, (I, Z) => Ff(`2001-${String(Z + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? N.reverse() : N;
  });
  Rt(() => {
    const N = e(o)?.slice(0, 4);
    if (e(c) || !N) return;
    const I = setTimeout(() => x(d, N, !0), s);
    return () => clearTimeout(I);
  });
  let w = null;
  Rt(() => {
    r() || !a().length || (w = null, en(y));
  });
  function M({ day: N, top: I }) {
    window.scrollTo(0, I), w = { day: N, y: window.scrollY }, y();
  }
  function y() {
    w?.y !== window.scrollY && (w = null);
    const N = w ? w.day : n.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && x(o, N, !0), e(o) && x(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Rt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), cn(() => (window.addEventListener("scroll", y, { passive: !0 }), () => window.removeEventListener("scroll", y)));
  const E = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function P(N) {
    N.button !== 0 || !e(g).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), x(c, !0), x(i, E(N), !0), M(Vo(e(h), e(i))));
  }
  function z(N) {
    const I = e(i);
    x(i, E(N), !0), e(c) && e(i) !== I && M(Vo(e(h), e(i)));
  }
  function O(N) {
    x(c, !1), x(i, null), N.pointerType !== "mouse" && x(u, !1);
  }
  function B() {
    e(c) || (x(u, !1), x(i, null));
  }
  var Y = em();
  let U, R;
  pt(Y, 21, () => a().length > 1 ? e(g) : [], (N) => N.year, (N, I) => {
    const Z = /* @__PURE__ */ W(() => e(o)?.startsWith(e(I).year));
    var q = $1();
    let he, Q;
    var J = f(q);
    let G;
    var ye = f(J), fe = p(J, 2);
    pt(fe, 17, () => e(I).slots, Zn, (ve, ce, H) => {
      var te = Q1();
      let me;
      Lt(te, "", {}, { "--slot": H + 1 });
      var ge = f(te);
      F(
        (Me) => {
          me = He(te, 1, "svelte-13u5rpl", null, me, Me), j(ge, e(ce) ? e(b)[H] : "");
        },
        [
          () => ({
            none: !e(ce),
            here: e(Z) && e(ce)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ce) && e(ce).day === e(S)?.day
          })
        ]
      ), k(ve, te);
    }), F(
      (ve, ce) => {
        he = He(q, 1, "rung svelte-13u5rpl", null, he, { open: e(h).named && e(I).year === e(d) }), Q = Lt(q, "", Q, { "--y": `${e(I).y ?? ""}px` }), G = He(J, 1, "svelte-13u5rpl", null, G, ve), j(ye, ce);
      },
      [
        () => ({
          here: e(Z),
          aim: e(S)?.day.startsWith(e(I).year)
        }),
        () => e(I).year.slice(2)
      ]
    ), k(N, q);
  }), F(() => {
    U = He(Y, 1, "edge svelte-13u5rpl", null, U, { using: e(u) }), de(Y, "hidden", r()), R = Lt(Y, "", R, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), kt("pointerenter", Y, () => x(u, !0)), ne("pointerdown", Y, P), ne("pointermove", Y, z), ne("pointerup", Y, O), kt("pointercancel", Y, O), kt("pointerleave", Y, B), Ya(Y, "clientHeight", (N) => x(l, N)), k(t, Y), Mt();
}
Pt(["pointerdown", "pointermove", "pointerup"]);
const er = 640, nm = er * er / 2, ma = 32, Ni = 24, Ii = 8, am = 3, rm = 15e3, sm = 2, om = 4, lm = 80;
function im(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), b = 0, w = 0, M = 0, y = 0, E = !1, P = !1;
  function z(I) {
    if (!P) {
      v = I.slice(0, ma * (E ? s.length : Ni)), h = new Set(v);
      for (let Z = v.length - 1; Z >= 0; Z--) {
        const q = o.get(v[Z]);
        q !== void 0 && (o.delete(v[Z]), o.set(v[Z], q));
      }
      O();
    }
  }
  function O() {
    const I = performance.now();
    for (; !P && M < am && u.length < Ii * 2; ) {
      const Z = [];
      for (const q of v)
        if (!(o.has(q) || i.has(q) || I - (c.get(q) ?? -1 / 0) < rm) && Z.push(q) === Ii)
          break;
      if (!Z.length) return;
      for (const q of Z) i.add(q);
      B(Z);
    }
  }
  async function B(I) {
    M++;
    try {
      const Z = await fetch("/g?l=" + I.join("."));
      if (!Z.ok) throw new Error(String(Z.status));
      const q = new Uint8Array(await Z.arrayBuffer());
      let he = I.length;
      I.forEach((Q, J) => {
        if (q[J] !== 1) {
          c.set(Q, performance.now()), i.delete(Q);
          return;
        }
        u.push({ hash: Q, data: q.subarray(he, he += nm) });
      });
    } catch {
      for (const Z of I)
        c.set(Z, performance.now()), i.delete(Z);
    }
    M--, !P && (u.length && !y && (y = requestAnimationFrame(R)), O());
  }
  function Y() {
    for (; !E; ) U();
    if (l.length) return l.pop();
    for (const [I, Z] of o)
      if (!(h.has(I) || g.has(I)))
        return o.delete(I), Z;
    return null;
  }
  function U() {
    const I = t.createTexture();
    if (t.bindTexture(r, I), t.texStorage3D(r, 1, n, er, er, ma), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(I), E = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const Z = s.push(I) * ma - ma;
    for (let q = ma - 1; q >= 0; q--) l.push(Z + q);
    E = s.length === Ni;
  }
  function R() {
    if (y = 0, P) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const I = performance.now() + 2;
    for (; u.length && d.length < om && performance.now() < I; ) {
      for (let Z = 0; Z < sm && u.length; ) {
        const { hash: q, data: he } = u.shift();
        if (i.delete(q), !h.has(q)) continue;
        const Q = Y();
        if (Q === null) {
          c.set(q, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(Q / ma)]), t.compressedTexSubImage3D(r, 0, 0, 0, Q % ma, er, er, 1, n, he), o.set(q, Q), S.add(q), Z++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (y = requestAnimationFrame(R)), S.size && !w && (w = setTimeout(N, Math.max(0, b + lm - performance.now()))), O();
  }
  function N() {
    w = 0, b = performance.now();
    const I = S;
    S = /* @__PURE__ */ new Set(), a(I);
  }
  return {
    SIDE: er,
    want: z,
    /** Where a photograph's is, or null. */
    find(I) {
      const Z = o.get(I);
      return Z === void 0 ? null : { texture: s[Math.floor(Z / ma)], layer: Z % ma };
    },
    /** These stay where they are until something else is pinned. */
    pin(I) {
      g = I;
    },
    stop() {
      P = !0, cancelAnimationFrame(y), clearTimeout(w), u.length = 0, o.clear();
    }
  };
}
const Da = 256, Di = Da * Da / 2, cm = 0.9, xr = 256, um = 128, dm = 64, Fi = 2, fm = 2, hm = 5e3, vm = 8, gm = 16, pm = 4, mm = 5, ji = 1, Bi = [4, 4, 4, 4, 3, 2], Xo = 21, Vl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, bm = 12, _m = `#version 300 es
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
}`, wm = `#version 300 es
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
function _l(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function qi(t, n, { x: a, y: r, w: s, h: o }) {
  return Wl(t, n, s, o).map(({ rest: l }) => {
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
const wl = (t) => t > Da * cm;
function ym(t, n, a, r, s) {
  const o = s ? a - n * (1 + ji) : n * ji;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function xm(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, _m], [t.FRAGMENT_SHADER, wm]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function km(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? xm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, S = !1, b = !1;
  r.useProgram(o);
  const w = (De) => r.getUniformLocation(o, De), M = w("size"), y = w("from"), E = w("to"), P = w("turn"), z = w("spread"), O = w("side"), B = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, B);
  for (const De of Bi.keys())
    r.enableVertexAttribArray(De), r.vertexAttribDivisor(De, 1);
  r.enable(r.BLEND);
  const Y = im(r, l, (De) => {
    for (const Qe of De) Ae.has(Qe) && (pe = !0);
    pe && n.arrived();
  }), U = [];
  let R = 0, N = !1, I = 0, Z = 0;
  function q() {
    for (; !b && !S && !N && R < Fi && R + U.length < Fi + fm; ) {
      const De = n.next(dm);
      if (!De.length) break;
      for (const Qe of De) d.add(Qe);
      Q(De);
    }
    b || R || U.length || (v.size && !S && !Z && I < vm && (Z = setTimeout(he, hm * 2 ** Math.min(I++, 4))), n.idle());
  }
  function he() {
    clearTimeout(Z), Z = 0, N = !1;
    for (const De of v) d.delete(De);
    v.clear(), q();
  }
  async function Q(De) {
    R++;
    try {
      const Qe = await fetch("/g?s=" + De.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const st = new Uint8Array(await Qe.arrayBuffer()), tt = De.filter((Xe, je) => st[je] === 1);
      tt.length && (U.push({ hashes: tt, data: st.subarray(De.length) }), I = 0), De.forEach((Xe, je) => st[je] === 1 || v.add(Xe));
    } catch {
      for (const Qe of De) v.add(Qe);
      N = !0;
    }
    R--, !b && (U.length && ye(), q());
  }
  const J = [];
  let G = 0;
  function ye() {
    !G && !b && (G = requestAnimationFrame(fe));
  }
  function fe() {
    if (G = 0, b) return;
    for (; J.length && r.getSyncParameter(J[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(J.shift());
    const De = performance.now() + 2;
    let Qe = !1;
    for (; U.length && !S && J.length < pm && performance.now() < De; ) {
      const st = U[0], tt = g % xr;
      if (tt === 0 && !ve()) break;
      const Xe = Math.min(gm, st.hashes.length, xr - tt);
      r.bindTexture(i, h[Math.floor(g / xr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        tt,
        Da,
        Da,
        Xe,
        l,
        st.data.subarray(0, Xe * Di)
      );
      for (const je of st.hashes.splice(0, Xe))
        u.set(je, g++), Me.has(je) && (pe = !0);
      st.data = st.data.subarray(Xe * Di), st.hashes.length || U.shift(), J.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    S && (U.length = 0), Qe && n.arrived(), U.length && ye(), q();
  }
  function ve() {
    if (h.length >= um)
      return S = !0, !1;
    const De = r.createTexture();
    return r.bindTexture(i, De), r.texStorage3D(i, 1, l, Da, Da, xr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(De), S = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(De), !0);
  }
  let ce = 0, H = 0, te = 0, me = 0, ge = !0;
  const Me = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Set();
  let Fe = /* @__PURE__ */ new Set(), pe = !1, Ee = "";
  function X() {
    const De = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (De === Ee && !ge) return !1;
    Ee = De;
    const { rim: Qe, ink: st, drops: tt, shine: Xe, dim: je } = Vl[Ee];
    return r.uniform1f(w("px"), me), r.uniform4fv(w("rim"), Qe), r.uniform3fv(w("shadow"), st), r.uniform3fv(w("drops"), tt), r.uniform1f(w("shine"), Xe), r.uniform1f(w("dim"), je), !0;
  }
  function ie(De, Qe, st) {
    Qe === H && De === te && st === me || (H = Qe, te = De, me = st, a.width = Math.round(De * st), a.height = Math.round(Qe * st), a.style.width = De + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(M, a.width, a.height), ge = !0);
  }
  function Ie({ rows: De, items: Qe, width: st, look: tt, top: Xe, upward: je, vh: mt, whole: Ot, between: Ht }) {
    if (b || st <= 0) return;
    const re = window.devicePixelRatio || 1, ue = Math.min(mt * mm, Math.ceil(Ot), Math.floor(c / re));
    if (a.hidden = ue <= 0, a.hidden) return;
    ie(st, ue, re), X() && (ge = !0);
    const Oe = ym(Xe, mt, H, Ot, je), Pe = Xe - ce < mt * (je ? 2 : 0.25) && ce > 0 || ce + H - Xe - mt < mt * (je ? 0.25 : 2) && ce + H < Ot;
    if (!ge && (!Pe || Oe === ce)) return;
    ge = !1, ce = Oe, a.style.transform = "translateY(" + ce + "px)";
    const rt = [], lt = Ht(ce, ce + H);
    for (let K = lt ? lt[0] : 0; lt && K <= lt[1]; K++) {
      const { top: xe, height: Le } = De[K];
      for (const { index: le, x: _e, w: Se, dy: ee } of Ea(De[K], Qe, st, tt)) {
        const be = { x: _e, y: xe + ee, w: Se, h: Le - ee };
        rt.push({ index: le, a: be, b: be, fade: 0 });
      }
    }
    const et = Ue(rt, Qe, tt, ce, ce);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, B), r.bufferData(r.ARRAY_BUFFER, et.data, r.STREAM_DRAW), ze(et);
  }
  function Ue(De, Qe, st, tt, Xe) {
    const je = me;
    Me.clear(), Ae.clear(), Fe = /* @__PURE__ */ new Set(), pe = !1;
    const mt = [[], []];
    let Ot = 0;
    const Ht = (Pe, rt, lt, et, K, xe, Le) => {
      let le = u.get(Pe.s);
      le === void 0 && (Me.add(Pe.s), le = u.get(rt.s), Pe = rt);
      let _e = le === void 0 ? null : h[Math.floor(le / xr)], Se = le === void 0 ? -1 : le % xr;
      const ee = wl(Math.max(et.w, et.h, K.w, K.h) * je);
      if (xe <= 0 && (ee || le === void 0)) {
        const Ye = Y.find(Pe.s);
        Ye && ({ texture: _e, layer: Se } = Ye), ee && (Ye ? Fe : Ae).add(Pe.s);
      }
      const [be, We] = _l(Pe, et.w, et.h), [Je, nt] = et === K ? [be, We] : _l(Pe, K.w, K.h), Ne = mt[Le ? 0 : 1][Math.max(0, xe)] ??= /* @__PURE__ */ new Map();
      let Be = Ne.get(_e);
      Be || Ne.set(_e, Be = []), Be.push(
        et.x * je,
        (et.y - tt) * je,
        et.w * je,
        et.h * je,
        K.x * je,
        (K.y - Xe) * je,
        K.w * je,
        K.h * je,
        be,
        We,
        Je,
        nt,
        Se,
        (xe < 0 ? 3 : 5) * je,
        xe,
        Le,
        lt[0],
        lt[1],
        lt[2],
        Math.min(et.shown ?? et.h, et.h) * je,
        Math.min(K.shown ?? K.h, K.h) * je
      ), Ot++;
    };
    for (const { index: Pe, a: rt, b: lt, fade: et } of De) {
      const K = Qe[Pe], xe = u.has(K.s) ? [0, 0, 0] : n.colour(K);
      if (!xe) {
        Me.add(K.s);
        continue;
      }
      const Le = vs(st, K);
      if (Ht(K, K, xe, rt, lt, Le.length ? 0 : -1, et), !Le.length) continue;
      const le = qi(st, Le.length, rt), _e = rt === lt ? le : qi(st, Le.length, lt);
      Le.forEach((Se, ee) => Ht(Se, K, xe, le[ee], _e[ee], ee + 1, et));
    }
    for (const Pe of mt) Pe.reverse();
    const re = new Float32Array(Ot * Xo);
    let ue = 0;
    for (const Pe of mt.flat())
      for (const rt of Pe?.values() ?? [])
        re.set(rt, ue), ue += rt.length;
    const Oe = mt.map(
      (Pe) => Pe.filter(Boolean).map(
        (rt) => [...rt].map(([lt, et]) => ({ texture: lt, floats: et.length }))
      )
    );
    return { data: re, passes: Oe };
  }
  function ze({ passes: De }) {
    let Qe = 0;
    for (const st of De)
      for (const tt of st) {
        st.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, bm * me), Re(Qe, tt.reduce((Xe, { floats: je }) => Xe + je, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, 0);
        for (const { texture: Xe, floats: je } of tt)
          r.bindTexture(i, Xe), r.uniform1f(O, h.includes(Xe) ? Da : Y.SIDE), Re(Qe, je), Qe += je;
      }
  }
  function Re(De, Qe) {
    let st = De * 4;
    Bi.forEach((tt, Xe) => {
      r.vertexAttribPointer(Xe, tt, r.FLOAT, !1, Xo * 4, st), st += tt * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Xo);
  }
  const Ve = r.createBuffer();
  let at = null;
  function $e(De, Qe, st, { width: tt, top: Xe, vh: je }) {
    if (b) return;
    const mt = window.devicePixelRatio || 1;
    a.hidden = !1, ie(tt, Math.max(H, je), mt), (Xe < ce || Xe + je > ce + H) && (ce = Xe < ce ? Xe : Xe + je - H, a.style.transform = "translateY(" + ce + "px)"), X(), ge = !0, r.bindBuffer(r.ARRAY_BUFFER, Ve), (at?.near !== De.near || pe) && (at = { near: De.near, set: Ue(De.near, De.items, De.look, ...De.down) }, r.bufferData(r.ARRAY_BUFFER, at.set.data, r.STATIC_DRAW), Y.pin(Fe)), r.uniform1f(y, (Qe[0] + Xe - ce) * mt), r.uniform1f(E, (Qe[1] + Xe - ce) * mt), r.uniform1f(P, st), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ce + H - Xe - je) * mt), a.width, Math.ceil(je * mt) + 1), ze(at.set), r.disable(r.SCISSOR_TEST);
  }
  function ft() {
    at = null, Y.pin(/* @__PURE__ */ new Set()), r.uniform1f(y, 0), r.uniform1f(P, 0), ge = !0;
  }
  function yt() {
    b = !0, clearTimeout(Z), cancelAnimationFrame(G), U.length = 0, u.clear(), Y.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (yt(), n.lost());
  }), t.prepend(a), {
    paint: Ie,
    glide: $e,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ft,
    /** Whether a photograph's picture is here to draw. */
    has: (De) => u.has(De),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: Y.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (De) => Fe.has(De),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (De) => d.has(De),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      I = 0, N ? he() : q();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ge = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return pe && (ge = !0), pe;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Ja = 18, Ia = 5, bo = 24, Sm = 3, Mm = 40, Em = 380, Hi = 50, Tm = 16, Pu = (t, n, a) => t + (n - t) * a;
function Zo(t, n, a, r, s = () => 0) {
  return Wl(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = Pu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Pr = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Yi = /* @__PURE__ */ new Map();
function Am(t, n) {
  const a = `${t} ${n}`;
  let r = Yi.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Vl[t];
  r = document.createElement("canvas"), r.width = Math.round((bo * 2 + 1) * n), r.height = Math.round(($t * 2 + Ja + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, bo * 2 + 1 - ($t - u) * 2, 200, Ia + u);
  };
  c(0), i.fillStyle = Pr(o);
  for (const [u, d, v] of [l.slice(3), l.slice(0, 3)])
    v && (i.shadowColor = Pr(o, v), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pr(s, s[3]), i.fill(), Yi.set(a, r), r;
}
function Rm(t, n, a) {
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let l = [];
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  let d = 0;
  function v(y) {
    y && i.add(y), d ||= requestAnimationFrame((E) => {
      d = 0;
      for (const O of c) O.draw(E);
      const P = performance.now() + Sm, z = [...i].map((O) => ({ one: O, near: n(O.el) }));
      z.sort((O, B) => Number(B.near) - Number(O.near));
      for (const { one: O, near: B } of z) {
        if (!B && performance.now() > P) break;
        i.delete(O), O.draw(E);
      }
      (i.size || c.size) && v();
    });
  }
  async function h(y, E, P = !1) {
    const z = new AbortController();
    let O = null, B = null;
    if (P) {
      if (B = new Image(), B.fetchPriority = "low", B.src = t(y), B.complete && B.naturalWidth) {
        g(y, B);
        return;
      }
      z.signal.addEventListener("abort", () => B.removeAttribute("src"));
    }
    s.set(y, { halt: z, decks: E });
    try {
      if (B)
        await B.decode(), O = B;
      else {
        const Y = await fetch(t(y), { priority: "low", signal: z.signal });
        Y.ok && (O = await createImageBitmap(await Y.blob()));
      }
    } catch {
    }
    if (!z.signal.aborted) {
      s.delete(y), O ? g(y, O) : o.add(y), S();
      for (const Y of E) Y.came(y);
    }
  }
  function g(y, E) {
    o.delete(y), r.set(y, E), r.size > a && r.delete(r.keys().next().value);
  }
  function S() {
    for (; l.length && s.size < Mm; ) {
      const y = l.shift();
      !b(y) && !s.has(y) && !o.has(y) && h(y, /* @__PURE__ */ new Set());
    }
  }
  function b(y) {
    const E = r.get(y);
    return E ? (r.delete(y), r.set(y, E), !0) : !1;
  }
  function w(y, E, P) {
    return b(y) ? !0 : (s.has(y) ? s.get(y).decks.add(E) : h(y, /* @__PURE__ */ new Set([E]), P), r.has(y));
  }
  function M() {
    const y = document.createElement("canvas");
    y.className = "deck", y.setAttribute("aria-hidden", "true"), y.hidden = !0;
    const E = y.getContext("2d", { willReadFrequently: !0 }), P = /* @__PURE__ */ new Set();
    let z = null, O = !1, B = 0, Y = 0, U = [], R = [];
    const N = { el: y, came: I, draw: Z };
    function I(Q) {
      P.delete(Q), P.size || v(N);
    }
    function Z(Q, J = !1) {
      if (!z) return;
      const { frames: G, w: ye, h: fe, look: ve, tint: ce } = z;
      let H = !1;
      R = G.map((ie, Ie) => {
        const Ue = Math.min(1, Math.max(0, (Q - Y - Hi - (Ie + 1) * Tm) / Em));
        return H ||= Ue < 1 && U[Ie] !== B, Pu(U[Ie] ?? 0, B, 1 - (1 - Ue) ** 3);
      }), H ? c.add(N) : c.delete(N);
      const te = window.devicePixelRatio || 1, me = Zo(ve, G.length, ye, fe, () => 1), ge = Math.ceil($t - me[me.length - 1].y), Me = Math.round((ye + $t * 2) * te), Ae = Math.round((ge + Ja) * te);
      (y.width !== Me || y.height !== Ae) && (y.width = Me, y.height = Ae, y.style.width = ye + $t * 2 + "px", y.style.height = ge + Ja + "px", y.style.top = -ge + "px", y.style.left = -$t + "px");
      const Fe = document.documentElement.dataset.theme === "light" ? "light" : "dark", pe = O ? getComputedStyle(y).getPropertyValue("--accent") : "";
      E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, Me, Ae), E.setTransform(te, 0, 0, te, $t * te, ge * te);
      const Ee = Zo(ve, G.length, ye, fe, (ie) => R[ie]);
      for (let ie = Ee.length - 1; ie >= 0; ie--)
        q(Ee[ie], G[ie], ce, ie + 1, Fe, te, pe, J);
      if (J) return;
      const X = E.createLinearGradient(0, Ia - 1, 0, Ja);
      X.addColorStop(0, "rgb(0 0 0 / 0)"), X.addColorStop(1, "rgb(0 0 0 / 1)"), E.globalCompositeOperation = "destination-out", E.fillStyle = X, E.fillRect(-$t, Ia - 1, ye + $t * 2, Ja), E.globalCompositeOperation = "source-over";
    }
    function q({ x: Q, y: J, w: G, h: ye }, fe, ve, ce, H, te, me, ge) {
      const { shine: Me, dim: Ae, rim: Fe } = Vl[H];
      if (ge) {
        const ze = (Re, Ve) => {
          E.beginPath(), E.roundRect(Q - Re, J - Re, G + Re * 2, Ja - J + Ia * 2, Ia + Re), E.fillStyle = Ve, E.fill();
        };
        ze(1, Pr(Fe, Fe[3])), ze(0, Pr(ve.map((Re) => Re * (1 - Ae * ce))));
        return;
      }
      const pe = Am(H, te), Ee = Math.min(bo, G / 2 + $t) * te, X = Math.min(ye, Ja - J), ie = (ze, Re, Ve, at, $e) => E.drawImage(pe, ze, 0, Re, $e * te, Ve, J - $t, at, $e);
      ie(0, Ee, Q - $t, Ee / te, $t + X), ie(bo * te, te, Q - $t + Ee / te, G + $t * 2 - Ee * 2 / te, $t + 1), ie(pe.width - Ee, Ee, Q + G + $t - Ee / te, Ee / te, $t + X);
      const Ie = (ze = 0) => E.roundRect(Q, J + ze, G, X + Ia, [Ia, Ia, 0, 0]);
      E.save(), E.beginPath(), Ie(), E.fillStyle = Pr(ve), E.fill(), E.clip();
      const Ue = r.get(fe.s);
      if (Ue) {
        const [ze, Re] = _l({ w: Ue.width, h: Ue.height }, G, ye), [Ve, at] = [Ue.width * ze, Ue.height * Re], [$e, ft] = [(Ue.width - Ve) / 2, (Ue.height - at) / 2];
        E.drawImage(Ue, $e, ft, Ve, at * X / ye, Q, J, G, X);
      }
      E.globalAlpha = me ? 0.5 : Ae * ce, E.fillStyle = me || "#000", E.fillRect(Q, J, G, X), Me && (E.beginPath(), Ie(), Ie(1), E.globalAlpha = Me, E.fillStyle = "#fff", E.fill("evenodd")), E.restore();
    }
    function he() {
      for (const Q of P) {
        const J = s.get(Q);
        J && (J.decks.delete(N), !J.decks.size && (J.halt.abort(), s.delete(Q)));
      }
      P.clear();
    }
    return {
      el: y,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `urgent` is
       * for one in the window. */
      show(Q, J, G, ye, fe, ve = !1) {
        he(), z = { frames: Q, w: J, h: G, look: ye, tint: fe ?? [0.12, 0.12, 0.14] }, y.hidden = !1, u.add(N), [B, Y, U] = [0, 0, Q.map(() => 0)];
        for (const { s: ce } of Q)
          w(ce, N, ve) || P.add(ce);
        Z(performance.now(), P.size > 0);
      },
      /** The cover is another size. */
      resize(Q, J) {
        z && (Object.assign(z, { w: Q, h: J }), Z(performance.now()));
      },
      hide() {
        z && (he(), z = null, O = !1, y.hidden = !0, u.delete(N), i.delete(N), c.delete(N));
      },
      /** Pointed at, or not any more. */
      open(Q) {
        !z || B === Number(Q) || ([U, B, Y] = [R, Number(Q), performance.now()], Q || (Y -= Hi), c.add(N), v(N));
      },
      /** Selected, or not any more. */
      wash(Q) {
        O !== Q && (O = Q, z && v(N));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!z) return /* @__PURE__ */ new Map();
        const Q = Zo(z.look, z.frames.length, z.w, z.h, (J) => R[J]);
        return new Map(z.frames.map(({ id: J }, G) => [J, Q[G]]));
      }
    };
  }
  return {
    create: M,
    /** Fetch the pictures of decks that are coming, the nearest first, and no longer those that
     * were coming the last time and are not now. */
    ahead(y) {
      const E = new Set(y.slice(0, a / 3));
      for (const [P, { halt: z, decks: O }] of s)
        O.size || E.has(P) || (z.abort(), s.delete(P));
      l = [...E], S();
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(y) {
      return new Promise((E) => {
        const P = new Set(y), z = {
          came(O) {
            P.delete(O), P.size || E();
          }
        };
        for (const O of y) w(O, z, !0) && P.delete(O);
        P.size || E();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const y of u) v(y);
    },
    destroy() {
      cancelAnimationFrame(d), l = [];
      for (const { halt: y } of s.values()) y.abort();
      s.clear(), r.clear();
    }
  };
}
const Pm = 1.35, zm = 1.55, Cm = 1.1, Om = 25, Lm = 15;
function Nm({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? Om : Lm, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: v };
}
function Ui(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = Kl.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? zm : Pm));
  return a ? l.find((i) => s(a(i), a(t)) >= Cm) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Wi = (t, n, a) => Math.log(t / n) / Math.log(a / n);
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
    const M = b.rows[w];
    return Ea(M, b.items, b.width, b.look).map(({ index: y, x: E, w: P, dy: z }) => ({
      index: y,
      x: E,
      y: M.top + z,
      w: P,
      h: M.height - z,
      top: M.top
    }));
  }, o = yn(t.rows, ...a), l = yn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = Bm(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), v = [], h = ({ x: b, w }) => b + w <= 0 || b >= t.width, g = (b, [w, M]) => b.top + b.height >= w && b.top <= M;
  for (const [b, w] of u) {
    if (!g(t.rows[b], a) && !g(n.rows[w], r)) continue;
    const M = s(t, b), y = s(n, w), E = Math.max(M[0].index, y[0].index), P = Math.min(M[M.length - 1].index, y[y.length - 1].index), z = (O, B) => O[B - O[0].index];
    for (const O of M) {
      const { index: B } = O, Y = B >= E && B <= P, U = B < E ? E : P, R = Y ? z(y, B) : Ki(O, z(M, U), z(y, U));
      v.push({ index: B, a: O, b: R, only: Y ? 0 : -1, fade: Y || h(R) ? 0 : -1 });
    }
    for (const O of y) {
      const { index: B } = O;
      if (B >= E && B <= P) continue;
      const Y = B < E ? E : P, U = Ki(O, z(y, Y), z(M, Y));
      v.push({ index: B, a: U, b: O, only: 1, fade: h(U) ? 0 : 1 });
    }
  }
  const S = (b, w, M, y, E) => {
    const [P, z] = _o(b.rows, i, c);
    for (let O = P; O <= z; O++) {
      if (y.has(O) || !g(b.rows[O], M)) continue;
      const B = qm(b, w, y, O);
      for (const Y of s(b, O)) {
        const U = B(Y);
        v.push({ index: Y.index, a: E < 0 ? Y : U, b: E < 0 ? U : Y, only: E, fade: E });
      }
    }
  };
  return S(t, n, a, u, -1), S(n, t, r, d, 1), v;
}
function _o(t, n, a) {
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
  let [r] = _o(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function Bm(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = _o(t, a, r), [c, u] = _o(n, a, r), d = [];
  for (let g = l, S = c; g <= i && S <= u; ) {
    const b = Math.min(t[g].to, n[S].to) - Math.max(t[g].from, n[S].from), w = Math.abs(t[g].top + t[g].height / 2 - s);
    b > 0 && d.push({ i: g, j: S, worth: b / (1 + 2 * w / o) }), t[g].to < n[S].to ? g++ : S++;
  }
  d.sort((g, S) => S.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: S } of d)
    v.has(g) || h.has(S) || (v.set(g, S), h.set(S, g));
  return { ofA: v, ofB: h };
}
function Ki(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function qm(t, n, a, r) {
  const s = n.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = r + h; t.rows[g] && Math.abs(g - r) < 12; g += h)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(n.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - i, top: h.top + v - i });
}
const Gi = 2500, Hm = 6e4, Ym = 1500, Vi = 2, Um = 200, Xi = 0.5, Wm = 2, Km = 2, Gm = 3e3, Vm = 4, Zi = 1, Jo = 2, Ji = 4, Xm = 3e7, Us = 1.2, Ws = 110, Zm = 40, Jm = 2200, Qi = 120, Qm = 450, $m = 4, e0 = 80, $i = 150, t0 = 900, n0 = 4, a0 = 400, ec = 4, tc = 1, r0 = 200, Xt = /* @__PURE__ */ new WeakMap();
function s0(t) {
  return Xt.get(t).photo.getBoundingClientRect();
}
function o0(t) {
  const { cards: n, photo: a, deck: r } = Xt.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function l0(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const v = Rm(
    ui,
    (_) => ee.has(Number(_.parentElement?.dataset.index)),
    fn ? 1200 : 400
  );
  let h = 0, g = a.look ?? "plain", S = g, b = a.order ?? null, w = a.beside ?? !1, M = a.tall ?? qr, y = Rr(M), E = 0, P = null, z = null, O = null, B = null, Y = !1, U = !1, R = 0, N = 0, I = 0, Z = a.onState || (() => {
  }), q = !0, he = 0, Q = !1, J = !1, G = null, ye = !1;
  function fe(_) {
    if (R <= 0) return;
    const T = s.length, L = Ce ? Ce.began : y;
    if (h = eo(s, r, h, R, _, g, b, w, L), s.length > T) {
      const D = s[s.length - 1];
      E = D.top + D.height + tn;
      for (const $ of s.slice(T)) o.push(...Uo($, r, R, g));
    }
    ce();
  }
  function ve() {
    if (z === null || Y || R <= 0 || h >= z) return 0;
    const _ = s.length ? h / s.length : Math.max(1, R / y), T = s.length ? E / s.length : y + tn, L = Math.round((z - h) / _ * T);
    return Math.max(0, Math.min(L, Xm - E));
  }
  function ce() {
    t.style.height = E + ve() + "px", n.style.top = Math.max(0, E - 1) + "px";
  }
  function H() {
    return window.scrollY - t.offsetTop;
  }
  function te(_) {
    for (const $ of [c, i])
      for (let m = $.length - 1; m >= 0; m--)
        if ($[m].classList.contains("stacked") === _) return $.splice(m, 1)[0];
    const T = document.createElement("div");
    T.className = _ ? "tile stacked" : "tile", T.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const D = document.createElement("img");
    return D.decoding = "async", D.draggable = !1, D.addEventListener("load", () => {
      Xt.get(T).thumbed = !0, at(T);
    }), D.addEventListener("error", () => T.classList.add("missing")), L.appendChild(D), T.appendChild(L), Xt.set(T, { img: D, photo: L, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function me(_, T, L = !1) {
    const D = Xt.get(T);
    for (const $ of [D.img, ...D.cards.map((m) => m.firstChild)])
      $.complete || $.removeAttribute("src");
    if (Ve(D), D.deck?.hide(), D.asked = D.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), D.photo.style.backgroundImage = "", l.delete(_), Se.delete(_), D.kept = L && !T.contains(document.activeElement), D.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function ge(_) {
    const T = Xt.get(_);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((D) => D.firstChild.complete) && _.classList.add("dealt");
  }
  function Me(_, T) {
    const L = Xt.get(_);
    for (!d && !L.deck && (L.deck = v.create(), _.insertBefore(L.deck.el, L.photo)); d && L.cards.length < T; ) {
      const D = document.createElement("div");
      D.className = "print", D.hidden = !0;
      const $ = document.createElement("img");
      $.decoding = "async", $.draggable = !1, $.fetchPriority = "low", $.addEventListener("load", () => {
        D.classList.add("in"), ge(_);
      }), $.addEventListener("error", () => ge(_)), D.appendChild($), _.insertBefore(D, _.firstChild), D.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(D);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function Ae(_, T, L, D, $, m) {
    const C = Xt.get(_);
    L.length && Me(_, L.length), _.classList.remove("dealt"), C.frames = d ? L : [], C.w = D, C.h = $, !d && L.length && C.deck.show(L, D, $, g, ue(T), m);
    for (const V of C.cards)
      V.hidden || (V.hidden = !0, V.className = "print");
    C.tally && (C.tally.firstChild.data = String(T.n));
  }
  function Fe(_, T) {
    const L = Wl(g, _.frames.length, _.w, _.h);
    _.frames.forEach((D, $) => {
      const m = _.cards[$];
      m.dataset.id = String(D.id), m.className = T ? "print" : "print prompt", m.style.setProperty("--rest", De(L[$].rest)), m.style.setProperty("--open", De(L[$].open)), m.hidden = !1, m.firstChild.src = ui(D.s);
    });
  }
  const pe = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let X = 0;
  const ie = (_, T) => a.sharp && !pe.has(_.s) && wg(_, T.w, T.h, devicePixelRatio);
  function Ie(_ = H(), T = window.innerHeight) {
    if (!a.sharp || !q || Ce || d && je >= Us) return;
    const L = d ? 0 : Math.min(T, je * $i) * (Q ? -1 : 1), D = [];
    for (const [$, m] of l) {
      const C = Xt.get(m), V = r[$];
      if (!C.edge && !ie(V, C)) continue;
      const ke = C.y + C.h / 2 - _ - T / 2, Te = Math.abs(ke - L) - C.h / 2, ot = Math.max(C.w, C.h) * devicePixelRatio;
      C.edge && Te > T * 2 ? (Ve(C), at(m)) : Qa(ot) > C.edge && Te < T && D.push({ el: m, item: V, away: Te, long: ot });
    }
    D.sort(($, m) => $.away - m.away);
    for (const { el: $, item: m, long: C } of D.slice(0, $m - X)) Ue($, m.s, C);
  }
  async function Ue(_, T, L) {
    const D = Xt.get(_), $ = new Image();
    Re(D), D.coming = $;
    const m = new Promise((C, V) => D.halt = V);
    D.edge = Qa(L), $.alt = "", $.draggable = !1, $.src = co(T, L), X++;
    try {
      const C = $.decode().catch((V) => {
        if (D.coming !== $ || fn || D.edge === Qa(1 / 0)) throw V;
        return D.edge = Qa(1 / 0), $.src = co(T), $.decode();
      });
      await Promise.race([C, m]), D.coming === $ && ze(D, T, $);
    } catch {
      D.coming === $ && (D.coming = null, D.sharp || (D.edge = 0, pe.add(T)));
    }
    at(_), X--, Ie(mt.top, mt.vh);
  }
  function ze(_, T, L) {
    _.sharp?.remove(), _.sharp = L, _.coming = null, _.img.after(L), Ee.delete(T), Ee.set(T, { img: L, edge: _.edge }), Ee.size > e0 && Ee.delete(Ee.keys().next().value);
  }
  function Re(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Ve(_) {
    _.sharp?.remove(), Re(_), _.sharp = null, _.edge = 0;
  }
  function at(_) {
    const T = Xt.get(_), L = r[Number(_.dataset.index)];
    if (!L || !T.thumbed) return;
    const D = !T.sharp && _.classList.contains("backed") && d?.clear(L.s) && ie(L, T);
    _.classList.toggle("loaded", !D);
  }
  let $e = null, ft = 0;
  function yt(_, T) {
    if (!d) return;
    const L = je === 0;
    if (clearTimeout(ft), L || (ft = setTimeout(() => {
      !q || Ce || (je = 0, yt(H(), window.innerHeight));
    }, Ws)), $e && $e.tall === y && $e.still === L && $e.count === s.length && Math.abs($e.top - _) < T / 4) return;
    $e = { top: _, tall: y, still: L, count: s.length };
    const $ = Q ? -1 : 1, m = _ + T / 2 + je * $i * $, [C, V] = Q ? [ec, tc] : [tc, ec], ke = yn(s, m - T * (0.5 + C), m + T * (0.5 + V));
    if (!ke) return d.want([]);
    const Te = [];
    for (let ut = ke[0]; ut <= ke[1]; ut++) {
      const wt = s[ut], dt = (wt.top + wt.height / 2 - m) * $;
      Te.push({ row: wt, away: dt < 0 ? -dt * 2 : dt });
    }
    Te.sort((ut, wt) => ut.away - wt.away);
    const ot = [];
    for (const { row: ut } of Te)
      for (const { index: wt, w: dt } of Ea(ut, r, R, g))
        (wl(Math.max(dt, ut.height) * devicePixelRatio) || L && ot.length < r0) && ot.push(r[wt].s);
    d.want(ot);
  }
  const De = ({ y: _, s: T }) => `translateY(${_.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Qe = 0;
  function st(_ = H()) {
    if (clearTimeout(Qe), Qe = 0, g === "plain" || !q || !d) return;
    const T = window.innerHeight, L = _ - T / 2, D = yn(s, L, L + T * 2);
    if (D)
      for (let $ = s[D[0]].from; $ < s[D[1]].to; $++) {
        const m = Xt.get(l.get($));
        if (!m || m.asked || (m.asked = !0, !m.frames.length)) continue;
        const C = l.get($).classList.contains("backed");
        Fe(m, je === 0 && !m.kept && !C && ee.has($));
      }
  }
  let tt = 0, Xe = 0, je = 0, mt = { top: 0, vh: window.innerHeight };
  function Ot({ top: _, vh: T }) {
    je < Us ? (st(_), Ie(_, T)) : (d || Ie(_, T), clearTimeout(Qe), Qe = setTimeout(() => {
      je = 0, st(), Ie();
    }, Ws));
  }
  function Ht(_, T, L, D, $, m) {
    let C = l.get(_);
    const V = r[_];
    if (Se.delete(_)) {
      const ke = Xt.get(C);
      ke.w = D, ke.h = $, ke.deck?.resize(D, $), C.classList.contains("loaded") || u.push(_);
    }
    if (!C) {
      const ke = vs(g, V);
      C = te(ke.length > 0), C.dataset.index = String(_);
      const Te = Xt.get(C).img;
      Ae(C, V, ke, D, $, m), Te.fetchPriority = m ? "high" : "low", C.classList.remove("loaded", "missing"), Te.src = Sr(V.s), Te.complete && Te.naturalWidth && (Xt.get(C).thumbed = !0, C.classList.add("loaded"));
      const ot = d?.has(V.s) ?? !1;
      C.classList.toggle("backed", ot);
      const ut = ie(V, Xt.get(C)) ? Ee.get(V.s) : null;
      ut && !ut.img.isConnected && ut.edge >= Qa(Math.max(D, $) * devicePixelRatio) && (Xt.get(C).edge = ut.edge, ze(Xt.get(C), V.s, ut.img)), ot || u.push(_), a.fill && a.fill(C, V), re(C), C.isConnected || t.appendChild(C), l.set(_, C);
    }
    Xt.get(C).y = L, C.style.width = D + "px", C.style.height = $ + "px", C.style.transform = "translate(" + T + "px," + L + "px)";
  }
  function re(_) {
    Xt.get(_).deck?.wash(_.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function ue(_) {
    return _.tint === void 0 && (_.tint = _.th ? a.average(_.th) : null), _.tint;
  }
  function Oe(_, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (Xt.get(_).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Pe() {
    I = 0;
    const _ = performance.now() + Vm, T = [];
    for (const D of u) {
      const $ = l.get(D);
      $ && !$.classList.contains("loaded") && T.push(D);
    }
    T.sort((D, $) => Number(ee.has($)) - Number(ee.has(D)));
    let L = 0;
    for (; L < T.length && performance.now() < _; ) {
      const D = T[L++];
      Oe(l.get(D), r[D]);
    }
    u.length = 0;
    for (const D of T.slice(L)) u.push(D);
    u.length && (I = requestAnimationFrame(Pe));
  }
  const rt = /* @__PURE__ */ new Map(), lt = [];
  let et = "";
  function K(_, T) {
    const L = o.length ? yn(o, _ - T, _ + T * 2) : null, D = L ? L.join() : "";
    if (D !== et) {
      et = D;
      for (const [$, m] of rt)
        L && $ >= L[0] && $ <= L[1] || (rt.delete($), m.remove(), lt.push(m));
      for (let $ = L?.[0] ?? 0; L && $ <= L[1]; $++) {
        if (rt.has($)) continue;
        const m = o[$], C = lt.pop() ?? a.makeHead();
        C.dataset.head = String($), xe(C, m), t.appendChild(C), rt.set($, C);
      }
    }
  }
  function xe(_, T) {
    _.style.width = T.w + "px", _.style.height = T.height + "px", _.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(_, T, le(T.at));
  }
  function Le() {
    for (const _ of rt.values())
      _.remove(), lt.push(_);
    rt.clear(), o.length = 0, et = "";
  }
  function le(_) {
    const T = ka(r, _, b);
    let L = _ + 1;
    for (; L < r.length && ka(r, L, b) === T; ) L++;
    return r.slice(_, L);
  }
  let _e = 0;
  const Se = /* @__PURE__ */ new Set(), ee = /* @__PURE__ */ new Set();
  let be = 0, We = 0;
  function Je(_, T, L) {
    cancelAnimationFrame(be), be = 0;
    const D = L ? 1 / 0 : performance.now() + Km, $ = s[_[0]].from, m = s[_[1]].to, C = [];
    for (const bt of l.keys()) (bt < $ || bt >= m) && C.push(bt);
    const V = [];
    for (let bt = _[0]; bt <= _[1]; bt++) V.push(bt);
    const ke = window.innerHeight, Te = (bt) => bt.top < T + ke && bt.top + bt.height > T, ot = (bt) => Te(bt) ? 0 : bt.top < T === Q ? 1 : 2;
    V.sort((bt, Dt) => ot(s[bt]) - ot(s[Dt]) || (Q ? Dt - bt : bt - Dt)), ee.clear();
    for (const bt of V) {
      if (!Te(s[bt])) break;
      for (let Dt = s[bt].from; Dt < s[bt].to; Dt++) ee.add(Dt);
    }
    let ut = !1, wt = 0;
    const dt = !it(T, ke);
    for (const bt of V) {
      const Dt = s[bt];
      if (!(!Se.size && l.has(Dt.from) && l.has(Dt.to - 1))) {
        if (!(dt && Te(Dt)) && D < 1 / 0 && (ut = wt++ >= Wm || performance.now() > D))
          break;
        for (let gn = Dt.from; gn < Dt.to && C.length; gn++) {
          const Yt = C.pop();
          me(Yt, l.get(Yt), !0);
        }
        nt(Dt, Te(Dt));
      }
    }
    for (const bt of c) bt.remove();
    for (i.push(...c.splice(0)); C.length && !(ut ||= performance.now() > D); ) {
      const bt = C.pop();
      me(bt, l.get(bt));
    }
    ut && (be = requestAnimationFrame(() => Ne())), u.length && !I && (I = requestAnimationFrame(Pe));
  }
  function nt(_, T) {
    for (const L of Ea(_, r, R, g))
      Ht(L.index, L.x, _.top + L.dy, L.w, _.height - L.dy, T);
  }
  function Ne(_ = !1) {
    if (!q || Ce) return;
    const T = window.innerHeight, L = window.scrollY, D = L - t.offsetTop, $ = performance.now();
    if (mt = { top: D, vh: T }, L !== tt) {
      Q = L > 0 && L < tt;
      const Te = Math.max(1, $ - Xe);
      je += (Math.abs(L - tt) / Te - je) * (1 - Math.exp(-Te / Zm)), tt = he = L, Xe = $;
    } else $ - Xe >= Ws && (je = 0);
    d?.paint({
      rows: s,
      items: r,
      width: R,
      look: g,
      top: D,
      upward: Q,
      vh: T,
      whole: E,
      between: (Te, ot) => yn(s, Te, ot)
    }), yt(D, T), K(D, T);
    const m = it(D, T), C = m ? Xi : Q ? Jo : Zi, V = m ? Xi : Q ? Zi : Jo, ke = yn(s, D - T * C, D + T * (1 + V));
    if (ke) {
      if (L !== _e && (_e = L, Bt = Q ? Math.max(0, s[ke[0]].from - Um) : s[ke[0]].from), clearTimeout(We), !_ && je >= Us && m) {
        clearTimeout(Qe), We = setTimeout(Ne, Ws);
        return;
      }
      Je(ke, D, _), Ke(ke, T), Ot(mt);
    }
  }
  const Be = /* @__PURE__ */ new Map();
  let Ye = -1;
  function Ke(_, T) {
    if (d || !a.readAhead || je < Us) return;
    const L = Q ? -1 : 1, D = Math.min(je * t0, T * n0), $ = s[Q ? _[0] : _[1]];
    for (let V = (Q ? _[0] : _[1]) + L; s[V] && !(Math.abs(s[V].top - $.top) > D); V += L)
      for (let ke = s[V].from; ke < s[V].to; ke++) {
        const { s: Te } = r[ke];
        if (Be.has(Te)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = Sr(Te), Be.set(Te, ot);
      }
    for (const [V, ke] of Be) {
      if (Be.size <= a0) break;
      ke.complete || ke.removeAttribute("src"), Be.delete(V);
    }
    const m = Q ? _[0] : _[1];
    if (g === "plain" || m === Ye) return;
    Ye = m;
    const C = [];
    for (let V = Q ? _[1] : _[0]; s[V] && !((s[V].top - $.top) * L > D); V += L)
      for (let ke = s[V].from; ke < s[V].to; ke++)
        l.has(ke) || C.push(...vs(g, r[ke]).map(({ s: Te }) => Te));
    v.ahead(C);
  }
  function it(_, T) {
    const L = d && yn(s, _, _ + T);
    if (!L) return !1;
    const D = s[L[0]].from, $ = s[L[1]].to;
    let m = 0;
    for (let C = D; C < $; C++) d.has(r[C].s) || m++;
    return m <= ($ - D) * 0.1;
  }
  function vt(_ = H()) {
    return R <= 0 || !q ? !1 : E - (_ + window.innerHeight) < Gi;
  }
  function ht() {
    return a.readAhead && q && R > 0 && !Y && r.length < Hm;
  }
  function ct() {
    ht() ? xt(!0) : d ? d.load() : It();
  }
  function It() {
    for (let _ = 0; _ < Vi; _++) _n();
  }
  let Ft = Promise.resolve();
  function xt(_ = !1) {
    return U || Y || ye || (U = !0, Ft = Vt(_)), Ft;
  }
  function Wt(_) {
    typeof _.stacks == "number" ? (z = _.stacks, O = typeof _.total == "number" ? _.total : null, B = _.stacked ?? null) : typeof _.total == "number" && (z = _.total);
  }
  function we(_, T) {
    for (const L of _.photos) r.push(L);
    P = _.next, Y = P === null, Wt(_), fe(Y), d?.spoil(), Ne(), d?.load(), Z({ loading: !T, count: r.length, exhausted: Y, total: z, tiles: O, stacked: B });
  }
  async function qe() {
    const _ = N, T = G;
    let L = !1;
    Z({ loading: !0, exhausted: !1 });
    try {
      const D = await a.fetchPage(null);
      if (_ !== N) return;
      const $ = [];
      eo($, D.photos, 0, R, D.next === null, g, T.order, T.beside, y);
      const m = $.findIndex((V) => V.top > window.innerHeight - t.offsetTop), C = D.photos.slice(0, $[m < 0 ? $.length - 1 : m]?.to ?? 0);
      if (await Ze(C, T.pictures), _ !== N) return;
      _t(T.order, T.beside), we(D, !1);
    } catch (D) {
      if (L = !0, _ !== N) return;
      _t(T.order, T.beside), Z({ error: String(D) });
    } finally {
      _ === N && (U = !1, Z({ loading: !1, count: r.length, exhausted: Y, total: z, tiles: O, stacked: B }), !L && !Y && vt() ? xt() : L || ct());
    }
  }
  function Ze(_, T) {
    const L = _.filter(({ s: D }) => !d?.has(D)).map(({ s: D }) => {
      const $ = new Image();
      return T.push($), $.fetchPriority = "high", $.src = Sr(D), $.decode().catch(() => {
      });
    });
    return d || L.push(v.ready(_.flatMap((D) => vs(g, D).map(({ s: $ }) => $)))), Promise.race([Promise.all(L), new Promise((D) => setTimeout(D, Ym))]);
  }
  function _t(_, T) {
    G = null, Ca(), b = _, w = T;
    for (const [L, D] of Array.from(l)) me(L, D);
    v.ahead([]), Ye = -1, r.length = 0, s.length = 0, Le(), u.length = 0, h = 0, E = 0, wn = xn = null, P = null, z = null, O = null, B = null, Y = !1, t.style.height = "0px", d?.spoil(), he = 0, q && window.scrollTo(0, 0);
  }
  async function Vt(_) {
    const T = N;
    let L = !1;
    Z({ loading: !_, count: r.length, exhausted: Y, total: z, tiles: O, stacked: B });
    try {
      do {
        const D = await a.fetchPage(P);
        if (T !== N) return;
        we(D, _);
      } while (!Y && vt());
    } catch (D) {
      L = !0, T === N && Z({ error: String(D) });
    } finally {
      T === N && (U = !1, Z({ loading: !1, count: r.length, exhausted: Y, total: z, tiles: O, stacked: B }), L || ct());
    }
  }
  const Kt = /* @__PURE__ */ new Set();
  let jt = 0, Bt = 0;
  function bn(_) {
    for (let T = 0; T < r.length; T++) {
      Bt >= r.length && (Bt = 0);
      const L = _(r[Bt]);
      if (L) return L;
      Bt++;
    }
    return null;
  }
  const fa = () => bn(({ s: _ }) => Kt.has(_) || d?.has(_) ? null : _);
  function na(_) {
    const T = /* @__PURE__ */ new Set(), L = ({ s: m }) => !T.has(m) && !d.asked(m), D = (m) => L(m) ? m.s : null, $ = (m) => vs(g, m).find(L)?.s;
    for (const m of [D, $])
      for (let C; T.size < _ && (C = bn(m)); ) T.add(C);
    return [...T];
  }
  async function _n() {
    if (!a.readAhead || a.sparing || jt >= Vi) return;
    jt++;
    let _ = 0;
    for (let T; q && !U && _ < 3 && (T = fa()) !== null; ) {
      Kt.add(T);
      try {
        await (await fetch(Sr(T), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Kt.delete(T), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    jt--;
  }
  let rn = 0;
  function Kn() {
    q && (he = window.scrollY, !rn && (rn = requestAnimationFrame(() => {
      rn = 0;
      const _ = H();
      Ne(), qt && pr(), vt(_) && xt();
    })));
  }
  let wn = null;
  function ha() {
    const _ = yn(s, H(), H() + window.innerHeight), T = [];
    if (_)
      for (const L of s.slice(_[0], _[1] + 1))
        for (let D = L.from; D < L.to; D++)
          T.push({ id: r[D].id, at: D, offset: L.top - H() });
    return T;
  }
  function Ua() {
    if (wn?.y === window.scrollY) return [wn.anchor];
    const _ = ha(), T = _.filter((L) => L.offset >= t.offsetTop);
    return T.length ? T : _;
  }
  function za(_, T = null) {
    Ca(), xn = $e = null;
    const L = T ?? ha(), D = !d && !_ && g === S;
    S = g;
    for (const [V, ke] of Array.from(l))
      D && !ke.classList.contains("backed") ? Se.add(V) : me(V, ke);
    s.length = 0, Le(), u.length = 0, h = 0, E = 0, d?.spoil();
    const $ = L.find((V) => V.offset >= t.offsetTop) ?? L[0];
    let m = wn && wn.y === window.scrollY ? wn.anchor : $;
    if (_) {
      _();
      const V = new Map(r.flatMap((Te, ot) => (Te.m ?? [Te]).map((ut) => [ut.id, ot]))), ke = L.filter((Te) => V.has(Te.id)).map((Te) => ({ ...Te, at: V.get(Te.id), by: Math.abs(V.get(Te.id) - Te.at) }));
      m = ke.reduce((Te, ot) => ot.by < Te.by ? ot : Te, ke[0]);
    }
    fe(Y);
    const C = m && s.find((V) => V.to > m.at);
    C && window.scrollY > 0 ? (window.scrollTo(0, C.top + t.offsetTop - m.offset), wn = { anchor: m, y: window.scrollY }) : wn = null, Ne(!0);
    for (const V of Se) me(V, l.get(V));
    a.laid?.(), vt() && xt();
  }
  let Ce = null, xn = null;
  const Gn = () => q && d !== null && it(H(), window.innerHeight);
  function Hr(_, T) {
    const L = _.rows.find((D) => D.to > T.at) ?? _.rows[_.rows.length - 1];
    return _.middle = T.at < 0 ? 0 : L.top + L.height / 2, _;
  }
  function Yr(_) {
    const T = -dr(_), L = yn(_.rows, T, T + window.innerHeight) ?? [0, 0], { from: D } = _.rows[L[0]], { to: $ } = _.rows[L[1]];
    return (m) => jm(Wa(m).rows, D, $);
  }
  function Wa(_) {
    let T = Ce.views.get(_);
    if (T) return T;
    T = _ === Ce.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= eo(T.rows, r, 0, R, Y, g, b, w, _);
    const L = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: _, items: r, width: R, look: g, whole: L.top + L.height + tn }), Ce.views.set(_, Hr(T, Ce.anchor)), T;
  }
  function Rs() {
    const _ = window.scrollY;
    if (!Ce && xn?.y === _) return xn.anchor;
    if (_ <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [L] = yn(s, H() + T, H() + T), D = (m) => Math.abs(m.x + m.w / 2 - R / 2), { index: $ } = Ea(s[L], r, R, g).reduce((m, C) => D(C) < D(m) ? C : m);
    return { at: $, y: s[L].top + s[L].height / 2 - H() };
  }
  function Ps(_) {
    const T = performance.now();
    if (!Ce) {
      const L = Rs(), D = t.offsetTop;
      Ce = {
        began: y,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: L,
        size: y,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: D,
        foot: document.documentElement.scrollHeight - D - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(zs)
      }, Ce.a = Wa(y), clearTimeout(We), clearTimeout(Qe), cancelAnimationFrame(be);
    }
    Ce.dragged = T - Ce.since < Qi, Ce.since = T, M = _, y = Rr(_);
  }
  const dr = (_) => Dm({
    middle: _.middle,
    y: Ce.anchor.y,
    whole: _.whole,
    head: Ce.head,
    foot: Y ? Ce.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Po(_) {
    const T = Ce.dragged && _ - Ce.since < Qi;
    let L = T ? M : y;
    if (Ce.b && !T) {
      const { a: { size: D }, b: { size: $ } } = Ce;
      if (L > Math.min(D, $) && L < Math.max(D, $)) {
        const m = Yr(Ce.a);
        L = Wi(m(y), m(D), m($)) < 0.5 ? D : $;
      }
    }
    for (Object.assign(Ce, Nm(Ce, L, Math.min(40, _ - Ce.then), T), { then: _ }); ; ) {
      if (!Ce.b) {
        const { size: $, a: m } = Ce;
        if ($ === m.size) return 0;
        const C = $ > m.size ? Math.max($, L) : Math.min($, L), V = Ui(m.size, C, T ? Yr(m) : null);
        if (V === null) return 0;
        Ce.b = Wa(V);
      }
      const D = Wi(Ce.size, Ce.a.size, Ce.b.size);
      if (D > 0 && D < 1) return D;
      D >= 1 && (Ce.a = Ce.b), Ce.b = null;
    }
  }
  function zs() {
    const _ = performance.now(), T = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - Ce.y) > T) {
      Ce.anchor = Rs();
      for (const ot of Ce.views.values()) Hr(ot, Ce.anchor);
      Ce.near = Ce.ahead = null;
    } else L !== Ce.y && (Ce.anchor = { ...Ce.anchor, y: Ce.anchor.y - (L - Ce.y) });
    Ce.y = L;
    const D = Po(_), { a: $ } = Ce, m = Ce.b ?? $, C = [$, m].map(dr), V = (ot) => ot?.a === $ && ot.b === m && ot.spans.every(([ut, wt], dt) => -C[dt] >= ut && T - C[dt] <= wt);
    V(Ce.near) ? Ce.b && hr(T) : (Ce.near = V(Ce.ahead) ? Ce.ahead : fr($, m, T), Ce.ahead = null, Ur(Ce.near, T), vr());
    const { near: ke } = Ce, Te = L - Ce.head;
    t.classList.add("zooming"), d.glide(ke, C.map((ot, ut) => ot + ke.down[ut]), D, { width: R, top: Te, vh: T }), Kr(C, D, Te), !Ce.b && Ce.size === y && _ - Ce.since > Qm ? gr() : Ce.frame = requestAnimationFrame(zs);
  }
  function fr(_, T, L) {
    const D = L * 0.4, $ = [_, T].map(dr).map((V) => [-V - D, L - V + D]), m = Fm(_, T, $[0], $[1]), C = Wr(T, 1, m);
    return _ !== T && C.push(...Wr(_, 0, m)), { a: _, b: T, near: m, items: r, look: g, down: $.map(([V]) => V), spans: $, signs: C };
  }
  function Ur(_, T) {
    const [{ down: L }, D] = [_, T / 2 + T * 0.4], $ = [];
    for (const { index: m, a: C, b: V } of _.near)
      wl(Math.max(C.w, C.h, V.w, V.h) * devicePixelRatio) && $.push({ s: r[m].s, away: Math.abs(V.y + V.h / 2 - L[1] - D) });
    $e = null, d.want($.sort((m, C) => m.away - C.away).map(({ s: m }) => m));
  }
  function hr(_) {
    if (Ce.ahead) return;
    const { a: T, b: L } = Ce, D = L.size > T.size ? 1 / 0 : 0;
    let $ = !1;
    const m = Yr(L), C = Ui(L.size, D, (V) => Ce.views.has(V) ? m(V) : $ ? D : ($ = !0, m(V)));
    C !== null && !$ && (Ce.ahead = fr(L, Wa(C), _));
  }
  function vr() {
    for (const { el: _ } of Ce.signs) _.remove();
    Ce.signs = Ce.near.signs, t.append(...Ce.signs.map(({ el: _ }) => _));
  }
  function Wr(_, T, L) {
    const D = /* @__PURE__ */ new Map();
    for (const ke of L)
      (T ? ke.only >= 0 : ke.only < 0) && D.set(ke.index, ke);
    const $ = [];
    if (!D.size) return $;
    const m = Math.max(...D.keys()), C = Math.min(...D.keys()), V = _.rows.filter((ke) => ke.to > C && ke.from <= m);
    for (const ke of V.flatMap((Te) => Uo(Te, r, R, g))) {
      const Te = D.get(ke.at);
      if (!Te) continue;
      const ot = a.makeHead();
      ot.classList.add("adrift"), xe(ot, ke);
      const ut = T ? Te.b : Te.a;
      $.push({ el: ot, box: Te, right: ke.x - ut.x, down: ke.top - ut.top });
    }
    return $;
  }
  function Kr(_, T, L) {
    for (const { el: D, box: $, right: m, down: C } of Ce.signs) {
      const V = $.a.top + _[0], ke = $.a.x + ($.b.x - $.a.x) * T + m, Te = V + ($.b.top + _[1] - V) * T + C + L;
      D.style.transform = "translate(" + ke.toFixed(2) + "px," + Te.toFixed(2) + "px)", $.only && (D.style.opacity = Im($.only, T).toFixed(3));
    }
  }
  function Ca() {
    if (Ce) {
      cancelAnimationFrame(Ce.frame);
      for (const { el: _ } of Ce.signs) _.remove();
      Ce = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function gr() {
    const { a: _, anchor: T } = Ce, L = Math.round(Ce.head - dr(_));
    if (Ca(), _.rows !== s) {
      for (const [D, $] of Array.from(l)) me(D, $);
      Le(), u.length = 0, s.length = 0;
      for (const D of _.rows) {
        s.push(D);
        for (const $ of Uo(D, r, R, g)) o.push($);
      }
      h = _.packed, E = _.whole, fe(Y);
    }
    if (wn = null, !q) {
      he = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), tt = he = window.scrollY, Xe = performance.now(), je = 0, xn = { anchor: T, y: window.scrollY }, Ne(), a.laid?.(), vt() && xt();
  }
  function Ka() {
    Ce && (Ce.a = Wa(y), gr());
  }
  async function zo() {
    const _ = ++N;
    U = !0, Z({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const V = yn(s, H(), H() + window.innerHeight * (1 + Jo));
      return V ? s[V[1]].to : 0;
    }, L = [], D = /* @__PURE__ */ new Map(), $ = () => {
      if (!ye || window.scrollY <= 0) return L.length >= T();
      const V = Ua(), ke = V.filter((Te) => D.has(Te.id)).map((Te) => D.get(Te.id));
      return ke.length * 2 > V.length && L.length >= Math.max(...ke) + 2 * ha().length;
    };
    let m = null, C = !1;
    try {
      do {
        const ke = await a.fetchPage(m);
        if (_ !== N) return;
        for (const Te of ke.photos) {
          if (ye) for (const ot of Te.m ?? [Te]) D.set(ot.id, L.length);
          L.push(Te);
        }
        m = ke.next, Wt(ke);
      } while (m !== null && !$());
      const V = ye ? Ua() : null;
      ye = !1, U = !1, P = m, Y = m === null, za(() => {
        r.length = 0;
        for (const ke of L) r.push(ke);
      }, V);
    } catch (V) {
      C = !0, _ === N && Z({ error: String(V) });
    } finally {
      _ === N && (C && (U = !1), Z({ loading: !1, count: r.length, exhausted: Y, total: z, tiles: O, stacked: B }), C || ct());
    }
  }
  function Cs() {
    if (!q) return;
    const _ = t.clientWidth;
    _ === R || _ <= 0 || (R = _, za());
  }
  let Gr = !1, qt = null, Oa = 0, zn = null, Ga = !1;
  function Vr(_, T) {
    const L = t.getBoundingClientRect();
    return { x: _ - L.left, y: T - L.top };
  }
  function Xr(_) {
    zn || (zn = document.createElement("div"), zn.className = "marquee", t.appendChild(zn)), zn.hidden = !1, zn.style.width = _.right - _.left + "px", zn.style.height = _.bottom - _.top + "px", zn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function pr() {
    if (!qt) return;
    const { x: _, y: T } = Vr(qt.cx, qt.cy);
    if (!qt.live) {
      if (Math.abs(_ - qt.ax) < Ji && Math.abs(T - qt.ay) < Ji) return;
      qt.live = !0, a.sweepStart(qt.index === null ? null : r[qt.index], qt.index);
    }
    const L = {
      left: Math.min(qt.ax, _),
      right: Math.max(qt.ax, _),
      top: Math.min(qt.ay, T),
      bottom: Math.max(qt.ay, T)
    };
    Xr(L), a.sweepMove(Wo(s, r, R, L, g).map((D) => r[D]));
  }
  function Zr(_) {
    if (Ka(), Ga = !1, !Gr || _.button !== 0 || _.shiftKey) return;
    const { x: T, y: L } = Vr(_.clientX, _.clientY), $ = Wo(s, r, R, { left: T, top: L, right: T, bottom: L }, g);
    qt = {
      ax: T,
      ay: L,
      cx: _.clientX,
      cy: _.clientY,
      index: $.length ? $[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Jr), window.addEventListener("pointerup", La), window.addEventListener("pointercancel", La);
  }
  function Jr(_) {
    qt && (qt.cx = _.clientX, qt.cy = _.clientY, !Oa && (Oa = requestAnimationFrame(() => {
      Oa = 0, pr();
    })));
  }
  function La(_) {
    if (!qt) return;
    window.removeEventListener("pointermove", Jr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), cancelAnimationFrame(Oa), Oa = 0, qt.cx = _.clientX, qt.cy = _.clientY, pr();
    const T = qt.live;
    qt = null, zn && (zn.hidden = !0), T && (Ga = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Zr);
  function Qr(_) {
    const T = _.target.closest(".tile");
    if (T || !d) return T;
    const { x: L, y: D } = Vr(_.clientX, _.clientY), [$] = Wo(s, r, R, { left: L, top: D, right: L, bottom: D }, g);
    return $ === void 0 ? null : (Ne(!0), l.get($) ?? null);
  }
  function Os(_) {
    if (Ga) {
      Ga = !1;
      return;
    }
    const T = _.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], _);
      return;
    }
    const L = Qr(_);
    if (!L || !t.contains(L)) return;
    const D = Number(L.dataset.index), $ = r[D];
    $ && a.activate && a.activate($, _, L, D);
  }
  t.addEventListener("click", Os);
  let mr = null;
  const Co = matchMedia("(prefers-reduced-motion: reduce)");
  function Va(_) {
    const T = Xt.get(_.target.closest(".tile"));
    for (const D of T?.cards ?? []) D.classList.remove("prompt");
    const L = _.type === "pointerover" && _.pointerType === "mouse" && !Co.matches ? T?.deck : null;
    L !== mr && (mr?.open(!1), L?.open(!0), mr = L);
  }
  t.addEventListener("pointerover", Va), t.addEventListener("pointerleave", Va);
  const Ls = new MutationObserver(v.redraw);
  Ls.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Ns(_) {
    const T = a.menu && Qr(_);
    if (!T) return;
    const L = Number(T.dataset.index);
    r[L] && a.menu(r[L], _, T, L);
  }
  t.addEventListener("contextmenu", Ns), window.addEventListener("scroll", Kn, { passive: !0 });
  let $r = 0;
  const es = new ResizeObserver(() => {
    clearTimeout($r), $r = setTimeout(Cs, 100);
  });
  es.observe(t);
  const Is = new IntersectionObserver(
    (_) => {
      q && _.some((T) => T.isIntersecting) && xt();
    },
    { rootMargin: "0px 0px " + Gi + "px 0px" }
  );
  Is.observe(n);
  let Ds = 3, Fs = 0;
  function ts() {
    !a.readAhead || a.sparing || Ds-- <= 0 || ($e = null, d = km(t, {
      next: (_) => q ? na(_) : [],
      colour: ue,
      arrived: () => {
        d.freshen() && Ne();
      },
      idle: It,
      lost: () => {
        d = null, Ca(), za(), ct(), Fs = setTimeout(() => {
          ts(), ct();
        }, Gm);
      }
    }));
  }
  return R = t.clientWidth, xt(), ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, T = !1) {
      N++, ye = !1;
      for (const L of G?.pictures ?? []) L.complete || L.removeAttribute("src");
      if (a.readAhead && r.length) {
        G = { order: _, beside: T, pictures: [] }, U = !0, Ft = qe();
        return;
      }
      U = !1, _t(_, T), Ne(), xt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const T = typeof _ == "number" ? _ : null;
      T !== z && (z = T, ce(), Z({ total: z }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, T] of rt) a.fillHead(T, o[_], le(o[_].at));
      if (a.fill)
        for (const [_, T] of l)
          a.fill(T, r[_]), re(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, T = M, L = b, D = w) {
      G && (Object.assign(G, { order: L, beside: D }), [L, D] = [b, w]);
      const $ = _ === g && L === b && D === w;
      if (!($ && T === M)) {
        if ($ && (Ce || Gn())) {
          Ps(T);
          return;
        }
        g = _, M = T, y = Rr(T), b = L, w = D, R = t.clientWidth, za(), ct();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== q && (q = _, Ka(), clearTimeout(Qe), _ && (window.scrollTo(0, he), Cs(), Ne(!0), J ? this.refresh() : vt() ? xt() : ct()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return J = !q, J ? Promise.resolve() : (G ? this.reset(G.order, G.beside) : Ft = zo(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ye = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: r[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const T = (D) => D.id === _ || D.m?.some(($) => $.id === _);
      let L = 0;
      for (; ; ) {
        for (; L < r.length; L++) if (T(r[L])) return L;
        if (Y) return -1;
        const D = r.length;
        if (await xt(), r.length === D) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      Ce && (Ka(), Ne(!0));
      const T = l.get(_);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Jm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (Ka(); _ >= h && !Y; ) {
        const $ = h;
        if (await xt(), h === $) break;
      }
      const T = s.find(($) => $.to > _);
      if (!T) return null;
      const L = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - L)), Ne(!0);
      const D = l.get(_);
      return D ? { item: r[_], tile: D } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Ka,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Gr = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const T = N, L = ka(r, _, b);
      let D = _;
      for (; D > 0 && ka(r, D - 1, b) === L; ) D--;
      for (; ; ) {
        const $ = le(D), m = r.length;
        if (Y || D + $.length < m - Ul) return { from: D, day: L, items: $ };
        if (await xt(), T !== N || r.length === m) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, T) {
      return r.slice(Math.min(_, T), Math.max(_, T) + 1);
    },
    destroy() {
      N++, q = !1, t.removeEventListener("click", Os), t.removeEventListener("pointerover", Va), t.removeEventListener("pointerleave", Va), Ls.disconnect(), v.destroy(), t.removeEventListener("contextmenu", Ns), clearTimeout(Qe), t.removeEventListener("pointerdown", Zr), window.removeEventListener("pointermove", Jr), window.removeEventListener("pointerup", La), window.removeEventListener("pointercancel", La), window.removeEventListener("scroll", Kn), es.disconnect(), Is.disconnect(), clearTimeout($r), clearTimeout(We), clearTimeout(Fs), cancelAnimationFrame(be), cancelAnimationFrame(I), Ca(), d?.destroy(), cancelAnimationFrame(Oa), zn?.remove();
    }
  };
}
var i0 = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function nc(t, n) {
  St(n, !0);
  let a = oe(n, "key", 3, ""), r = oe(n, "grouped", 3, ""), s = oe(n, "total", 3, null), o = oe(n, "triage", 3, !1), l = oe(n, "look", 3, "plain"), i = oe(n, "tall", 3, qr), c = oe(n, "active", 3, !0), u = oe(n, "dated", 3, null), d = oe(n, "dates", 3, "above"), v = oe(n, "excludedDirs", 19, () => []), h = oe(n, "selecting", 3, !1), g = oe(n, "selectedKeys", 19, () => []), S = oe(n, "onActivate", 3, () => {
  }), b = oe(n, "onMenu", 3, null), w = oe(n, "onDay", 3, () => {
  }), M = oe(n, "onOverride", 3, async () => null), y = oe(n, "onExcludeFolder", 3, () => {
  }), E = oe(n, "onState", 3, () => {
  }), P = oe(n, "onSweepStart", 3, () => {
  }), z = oe(n, "onSweepMove", 3, () => {
  }), O = oe(n, "onSweepEnd", 3, () => {
  }), B = /* @__PURE__ */ se(null), Y = /* @__PURE__ */ se(null), U = /* @__PURE__ */ se(null), R = null, N = "", I = "";
  const Z = /* @__PURE__ */ W(() => new Set(g())), q = { null: "exclude", exclude: "include", include: "clear" };
  function he(K) {
    const xe = K.toLowerCase().startsWith(Ir.toLowerCase()) ? K.slice(Ir.length + 1) : K;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function Q(K) {
    const xe = document.createElement("div");
    xe.className = "tile-path", K.appendChild(xe);
    const Le = document.createElement("button");
    Le.className = "chip", Le.type = "button", K.appendChild(Le);
    const le = document.createElement("button");
    le.className = "dirchip", le.type = "button", le.textContent = "Exclude folder", K.appendChild(le);
  }
  function J(K, xe) {
    const Le = K.querySelector(".tile-path");
    Le && (Le.textContent = xe.p ? he(xe.p) : "");
    const le = K.querySelector(".dirchip");
    if (le) {
      const Se = hu(xe.p ?? ""), ee = Se !== "" && Hl(v(), Se);
      le.hidden = Se === "", le.disabled = ee, le.dataset.state = ee ? "exclude" : "none", le.title = ee ? `Already excluded: ${Se}` : `Exclude everything in ${Se}, subfolders too`;
    }
    const _e = K.querySelector(".chip");
    _e && (_e.dataset.state = xe.o || "none", _e.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", _e.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const G = /* @__PURE__ */ W(() => d() === "off" ? null : u()), ye = /* @__PURE__ */ W(() => d() === "beside"), fe = X1();
  let ve = !0, ce = !1;
  function H() {
    if (ve && e(B).clientWidth > 0) {
      const K = Rr(i());
      fe.update(R.itemsBetween(0, 1 / 0), e(B).clientWidth, l(), ce, e(G), e(ye), K), ve = !1;
    }
    return fe;
  }
  const te = (K) => c() ? H().dayAt(K) : void 0;
  let me = /* @__PURE__ */ se(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ge() {
    ve = !0, e(G) && requestIdleCallback(() => {
      e(B) && e(G) && x(me, H() && ce ? fe.months() : []);
    });
  }
  let Me = null;
  function Ae(K) {
    const xe = K.target.closest(".tile");
    if (!xe || K.ctrlKey || K.altKey || K.metaKey) return;
    const Le = Number(xe.dataset.index);
    if (K.key === "Tab" && K.shiftKey) {
      e(U).tabIndex = -1, setTimeout(() => e(U).tabIndex = 0);
      return;
    }
    if (K.key === "Enter" || K.key === " " && h()) {
      K.preventDefault(), K.repeat || S()(R.at(Le).item, xe, Le, K.shiftKey);
      return;
    }
    const le = H().step(Le, K.key, window.innerHeight - e(B).offsetTop, Me);
    le && (K.preventDefault(), Me = le.goal, le.at !== Le && Fe(le.at));
  }
  async function Fe(K) {
    pe(K), R.at(K).tile || await R.walkTo(K), R.focus(K);
  }
  function pe(K) {
    const { top: xe, height: Le, lead: le } = fe.rowOf(K), _e = xe - le, Se = Le + le, ee = h() ? 78 : 14, be = _e + Se + e(B).offsetTop + ee - window.innerHeight;
    window.scrollY > _e ? window.scrollTo(0, _e) : window.scrollY < be && window.scrollTo(0, be);
  }
  function Ee() {
    R.finishZoom();
    const K = H().firstBelow(window.scrollY);
    K >= 0 && Fe(K);
  }
  function X(K) {
    const xe = K.target.closest(".tile"), Le = xe && R.at(Number(xe.dataset.index)).item;
    if (!Le) return;
    const le = Le.d ? Ma(Le.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Le.n > 1 ? `${le}, stack of ${Le.n}` : le);
  }
  function ie() {
    e(U).tabIndex = 0, e(U).addEventListener("focus", Ee), e(B).addEventListener("keydown", Ae), e(B).addEventListener("pointerdown", () => Me = null), e(B).addEventListener("focusin", X);
  }
  function Ie(K) {
    const xe = document.createElement("span");
    xe.className = "tick", K.appendChild(xe);
  }
  function Ue(K, xe) {
    K.dataset.selected = e(Z).has(mo(xe)) ? "on" : "off";
  }
  function ze() {
    const K = document.createElement("div");
    K.className = "day", K.setAttribute("role", "heading"), K.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Le = document.createElement("button");
    return Le.type = "button", Le.className = "day-all", Le.tabIndex = -1, K.append(xe, Le), K;
  }
  function Re(K, xe, Le, le) {
    const _e = jf(xe, Le);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((Se) => {
      const ee = document.createElement("span");
      return ee.className = Se, ee.textContent = _e[Se], ee;
    })), K.classList.toggle("first", Le), K.classList.toggle("leads", le);
  }
  function Ve(K, { day: xe, month: Le, w: le, beside: _e, leads: Se }, ee) {
    K.classList.toggle("beside", _e === !0);
    const [be, We] = K.children;
    _e ? Re(be, xe, Le, Se) : be.replaceChildren(...Bf(xe, Le, le).flatMap(([Be, Ye], Ke) => {
      const it = document.createElement("strong");
      return it.textContent = Be, [Ke ? " · " : "", it, Ye && " " + Ye];
    }));
    const Je = xe ? Ma(xe) : "No date";
    be.title = h() || !xe ? "" : `See only ${Je}`;
    const nt = h() ? ee.filter((Be) => e(Z).has(mo(Be))).length : 0, Ne = nt ? nt === ee.length ? "all" : "some" : "none";
    We.dataset.state = Ne, We.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", We.setAttribute("aria-label", `Select the whole day, ${Je}`), We.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  cn(() => (R = l0(e(B), e(Y), {
    fetchPage: (K) => n.fetchPage(K),
    thumbHash: jl,
    average: Ph,
    readAhead: !o(),
    sparing: fn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? Q : Ie,
    fill: o() ? J : Ue,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => e(G)),
    beside: en(() => e(ye)),
    makeHead: ze,
    fillHead: Ve,
    head: ({ day: K, at: xe }, Le) => {
      Le.target.closest(".day-all, .day-name") && w()(K, xe);
    },
    laid: ge,
    menu: b() ? (K, xe, Le, le) => {
      xe.preventDefault(), b()(K, Le, le, xe.clientX, xe.clientY);
    } : null,
    onState: (K) => {
      ce = K.exhausted ?? ce, ge(), E()(K);
    },
    sweepStart: (K, xe) => P()(K, xe),
    sweepMove: (K) => z()(K),
    sweepEnd: () => O()(),
    activate: async (K, xe, Le, le) => {
      if (xe.target.closest(".dirchip")) {
        y()(K);
        return;
      }
      if (!xe.target.closest(".chip")) {
        S()(K, Le, le, xe.shiftKey);
        return;
      }
      const _e = q[K.o ?? "null"];
      K.o = await M()(K, _e), J(Le, K);
    }
  }), N = a(), I = r(), R.setSweeping(h()), R.setActive(c()), o() || ie(), () => R?.destroy())), Rt(() => {
    R?.setSweeping(h());
  }), Rt(() => {
    const K = a(), xe = r(), Le = s(), le = c(), _e = l(), Se = i(), ee = e(G), be = e(ye);
    R && (R.setActive(le), le && (ve = !0, K !== N ? (N = K, x(me, []), R.setLook(_e, Se), R.reset(ee, be)) : (R.setLook(_e, Se, ee, be), xe !== I && R.regroup()), I = xe, Le !== null && R.setTotal(Le)));
  });
  function at() {
    R?.finishZoom();
  }
  function $e(K) {
    return R?.walkTo(K);
  }
  function ft() {
    return R?.refresh();
  }
  function yt(K) {
    return R?.at(K);
  }
  function De(K) {
    R?.focus(K);
  }
  async function Qe(K) {
    return await R?.indexOf(K) ?? -1;
  }
  function st(K) {
    R?.flash(K);
  }
  function tt(K, xe) {
    return R?.itemsBetween(K, xe) ?? [];
  }
  async function Xe(K) {
    return await R?.dayAround(K) ?? { from: K, day: null, items: [] };
  }
  let je = "";
  Rt(() => {
    const K = v().join(`
`);
    !R || K === je || (je = K, R.refill());
  });
  let mt = null, Ot = !1;
  Rt(() => {
    const K = g(), xe = h();
    !R || K === mt && xe === Ot || (mt = K, Ot = xe, R.refill());
  });
  var Ht = {
    finishZoom: at,
    walkTo: $e,
    refresh: ft,
    tileAt: yt,
    focusTile: De,
    indexOf: Qe,
    flash: st,
    itemsBetween: tt,
    dayAround: Xe
  }, re = i0();
  kt("resize", Qt, () => ve = !0);
  var ue = Ge(re);
  {
    var Oe = (K) => {
      {
        let xe = /* @__PURE__ */ W(() => !c());
        tm(K, {
          dayAt: te,
          get months() {
            return e(me);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    ae(ue, (K) => {
      e(G) && K(Oe);
    });
  }
  var Pe = p(ue, 2);
  mn(Pe, (K) => x(U, K), () => e(U));
  var rt = p(Pe, 2);
  let lt;
  var et = f(rt);
  return mn(et, (K) => x(Y, K), () => e(Y)), mn(rt, (K) => x(B, K), () => e(B)), F(() => {
    de(Pe, "hidden", !c()), lt = He(rt, 1, "canvas", null, lt, { selecting: h() }), de(rt, "hidden", !c());
  }), k(t, re), Mt(Ht);
}
const zu = "photos.stack", ac = { on: !0, level: null };
function c0(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...ac };
  }
  return n === null || typeof n != "object" ? { ...ac } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function u0() {
  return c0(localStorage.getItem(zu));
}
function rc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(zu, JSON.stringify(a)), a;
}
function d0(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function sc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var f0 = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), h0 = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), v0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), g0 = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), p0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), m0 = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), b0 = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), _0 = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), w0 = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function y0(t, n) {
  St(n, !0);
  let a = oe(n, "rows", 19, () => []), r = oe(n, "rules", 19, () => []), s = oe(n, "root", 3, null), o = oe(n, "picked", 3, null), l = oe(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => n.screen.rule !== !1);
  function c(S) {
    const b = n.screen.id === 0 && r().find((w) => w.predicate === S.key)?.term;
    return b ? vo(b) : n.screen.label ? n.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ W(() => new Map(a().map((S) => [
    S.key,
    n.screen.rule === !1 ? null : vu(r(), n.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Ln(), h = Ge(v);
  {
    var g = (S) => {
      var b = w0(), w = f(b), M = f(w), y = f(M);
      {
        var E = (U) => {
          var R = f0();
          k(U, R);
        };
        ae(y, (U) => {
          e(i) && U(E);
        });
      }
      var P = p(y), z = f(P), O = p(P, 3);
      {
        var B = (U) => {
          var R = h0(), N = f(R);
          F(() => j(N, n.screen.heading[1])), k(U, R);
        };
        ae(O, (U) => {
          n.screen.heading[1] && U(B);
        });
      }
      var Y = p(w);
      pt(Y, 21, a, Zn, (U, R, N) => {
        const I = /* @__PURE__ */ W(() => e(u).get(e(R).key));
        var Z = _0();
        let q;
        var he = f(Z);
        {
          var Q = (pe) => {
            const Ee = /* @__PURE__ */ W(() => l().has(e(R).key));
            var X = g0(), ie = f(X);
            let Ie;
            var Ue = f(ie);
            {
              var ze = (Re) => {
                var Ve = v0();
                k(Re, Ve);
              };
              ae(Ue, (Re) => {
                e(Ee) && Re(ze);
              });
            }
            F(
              (Re) => {
                Ie = He(ie, 1, "check svelte-1v3p82v", null, Ie, { on: e(Ee) }), de(ie, "aria-checked", e(Ee)), de(ie, "aria-label", `Tick ${Re ?? ""}`);
              },
              [() => c(e(R))]
            ), ne("click", ie, (Re) => {
              Re.stopPropagation(), n.oncheck(e(R), N, Re.shiftKey);
            }), k(pe, X);
          };
          ae(he, (pe) => {
            e(i) && pe(Q);
          });
        }
        var J = p(he), G = f(J), ye = f(G);
        {
          var fe = (pe) => {
            var Ee = p0(), X = f(Ee);
            F(() => {
              de(Ee, "aria-label", d[e(I)]), de(X, "d", e(I) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(pe, Ee);
          };
          ae(ye, (pe) => {
            e(I) && pe(fe);
          });
        }
        var ve = p(G, 2);
        {
          var ce = (pe) => {
            var Ee = m0(), X = f(Ee);
            F(
              (ie) => {
                de(Ee, "aria-pressed", o() === e(R).key), j(X, ie);
              },
              [() => c(e(R))]
            ), k(pe, Ee);
          }, H = (pe) => {
            var Ee = Gt();
            F((X) => j(Ee, X), [() => c(e(R))]), k(pe, Ee);
          };
          ae(ve, (pe) => {
            n.screen.sheet !== !1 ? pe(ce) : pe(H, -1);
          });
        }
        var te = p(J), me = f(te), ge = p(te), Me = f(ge), Ae = p(ge);
        {
          var Fe = (pe) => {
            var Ee = b0(), X = f(Ee);
            F(() => j(X, e(R).detail ?? "")), k(pe, Ee);
          };
          ae(Ae, (pe) => {
            n.screen.heading[1] && pe(Fe);
          });
        }
        F(
          (pe, Ee) => {
            q = He(Z, 1, "svelte-1v3p82v", null, q, {
              picked: o() === e(R).key,
              clickable: n.screen.sheet !== !1
            }), He(G, 1, `mark ${e(I) ?? "" ?? ""}`, "svelte-1v3p82v"), de(G, "title", d[e(I)] ?? ""), j(me, pe), j(Me, Ee);
          },
          [() => gt(e(R).paths), () => In(e(R).bytes)]
        ), ne("click", Z, () => n.onpick(e(R))), k(U, Z);
      }), F(() => j(z, n.screen.heading[0] ?? "")), k(S, b);
    };
    ae(h, (S) => {
      a().length && S(g);
    });
  }
  k(t, v), Mt();
}
Pt(["click"]);
var x0 = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), k0 = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), S0 = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), M0 = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function oc(t, n) {
  St(n, !0);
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
  var u = M0();
  let d;
  var v = f(u);
  {
    var h = (E) => {
      var P = x0();
      k(E, P);
    };
    ae(v, (E) => {
      a() && E(h);
    });
  }
  var g = p(v, 2), S = f(g), b = p(g, 2);
  {
    var w = (E) => {
      var P = k0(), z = f(P);
      F(() => j(z, r().label)), ne("click", P, () => {
        r().run(), s()();
      }), k(E, P);
    };
    ae(b, (E) => {
      r() && E(w);
    });
  }
  var M = p(b, 2);
  {
    var y = (E) => {
      var P = S0();
      ne("click", P, () => s()()), k(E, P);
    };
    ae(M, (E) => {
      a() && E(y);
    });
  }
  nn(u, (E) => an?.(E)), F(() => {
    d = He(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(S, n.text);
  }), kt("pointerenter", u, i), kt("pointerleave", u, c), ne("focusin", u, i), ne("focusout", u, c), ta(1, u, () => ho, () => ({ duration: 180 })), ta(2, u, () => ho, () => ({ duration: 120 })), k(t, u), Mt();
}
Pt(["focusin", "focusout", "click"]);
var E0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), T0 = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), A0 = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), R0 = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), P0 = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), z0 = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), C0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), O0 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), L0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), N0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), I0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function D0(t, n) {
  St(n, !0);
  let a = oe(n, "version", 3, 0), r = oe(n, "excludedDirs", 19, () => []), s = oe(n, "picked", 3, null), o = oe(n, "busy", 3, !1), l = /* @__PURE__ */ se(At(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ se(At(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ se(At(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ se(At(/* @__PURE__ */ new Set()));
  async function d(M) {
    x(c, new Set(e(c)).add(M), !0);
    const y = await n.onload(M), E = new Map(e(l)), P = new Set(e(u));
    y ? (E.set(M, y), P.delete(M)) : P.add(M), x(l, E, !0), x(u, P, !0), x(c, new Set([...e(c)].filter((z) => z !== M)), !0);
  }
  function v(M) {
    if (e(i).has(M)) {
      x(i, new Set([...e(i)].filter((y) => y !== M)), !0);
      return;
    }
    x(i, new Set(e(i)).add(M), !0), e(l).has(M) || d(M);
  }
  let h = -1;
  Rt(() => {
    const M = a();
    if (M !== h) {
      h = M, e(i).has(n.root) || x(i, new Set(e(i)).add(n.root), !0);
      for (const y of e(i)) d(y);
    }
  });
  const g = /* @__PURE__ */ W(() => {
    const M = [], y = (O, B, Y, U, R, N) => {
      const I = e(l).get(O), Z = e(i).has(O);
      if (M.push({
        key: O,
        name: B,
        depth: Y,
        paths: U,
        bytes: R,
        deeper: N,
        expanded: Z,
        here: I?.here ?? null,
        truncated: !!I?.truncated,
        loading: e(c).has(O),
        failed: e(u).has(O),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Hl(r(), O)
      }), !(!Z || !I))
        for (const q of I.children)
          y(q.path, q.name, Y + 1, q.paths, q.bytes, q.deeper);
    }, E = e(l).get(n.root), P = E ? E.children.reduce((O, B) => O + B.paths, 0) + E.here.paths : 0, z = E ? E.children.reduce((O, B) => O + B.bytes, 0) + E.here.bytes : 0;
    return y(n.root, n.root, 0, P, z, !0), M;
  }), S = 8;
  var b = I0(), w = p(f(b), 2);
  pt(w, 17, () => e(g), (M) => M.key, (M, y) => {
    var E = N0(), P = Ge(E);
    let z;
    var O = f(P);
    let B;
    var Y = p(O, 2);
    {
      var U = (ge) => {
        var Me = T0(), Ae = f(Me);
        {
          var Fe = (Ee) => {
            var X = Gt("…");
            k(Ee, X);
          }, pe = (Ee) => {
            var X = E0(), ie = f(X);
            F(() => de(ie, "d", e(y).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Ee, X);
          };
          ae(Ae, (Ee) => {
            e(y).loading ? Ee(Fe) : Ee(pe, -1);
          });
        }
        F(() => {
          de(Me, "aria-expanded", e(y).expanded), de(Me, "aria-label", `${e(y).expanded ? "Close" : "Open"} ${e(y).name ?? ""}`), de(Me, "title", e(y).expanded ? "Close" : "Open");
        }), ne("click", Me, () => v(e(y).key)), k(ge, Me);
      }, R = (ge) => {
        var Me = A0();
        k(ge, Me);
      };
      ae(Y, (ge) => {
        e(y).deeper ? ge(U) : ge(R, -1);
      });
    }
    var N = p(Y, 2);
    {
      var I = (ge) => {
        var Me = R0(), Ae = f(Me);
        F(() => j(Ae, e(y).key)), k(ge, Me);
      }, Z = (ge) => {
        var Me = P0(), Ae = f(Me);
        F(() => {
          de(Me, "title", `Show the kept files in ${e(y).key ?? ""}`), j(Ae, e(y).name);
        }), ne("click", Me, () => n.onpick(e(y))), k(ge, Me);
      };
      ae(N, (ge) => {
        e(y).depth === 0 ? ge(I) : ge(Z, -1);
      });
    }
    var q = p(N, 2), he = f(q), Q = p(q, 2), J = f(Q), G = p(Q, 2), ye = f(G);
    {
      var fe = (ge) => {
        var Me = z0();
        F(() => {
          Me.disabled = o() || e(y).excluded, de(Me, "aria-label", `Exclude ${e(y).name ?? ""}`), de(Me, "title", e(y).excluded ? "Already excluded" : `Exclude everything in ${e(y).key}, subfolders included. Saved at once.`);
        }), ne("click", Me, () => n.onexclude(e(y))), k(ge, Me);
      };
      ae(ye, (ge) => {
        e(y).depth > 0 && ge(fe);
      });
    }
    var ve = p(P, 2);
    {
      var ce = (ge) => {
        var Me = C0();
        let Ae;
        F((Fe) => Ae = Lt(Me, "", Ae, Fe), [
          () => ({
            "padding-left": `${Math.min(e(y).depth, S) * 11 + 24}px`
          })
        ]), k(ge, Me);
      }, H = (ge) => {
        var Me = O0();
        let Ae;
        var Fe = f(Me);
        F(
          (pe, Ee, X) => {
            Ae = Lt(Me, "", Ae, pe), j(Fe, `${Ee ?? ""} files directly inside · ${X ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(y).depth, S) * 11 + 24}px`
            }),
            () => gt(e(y).here.paths),
            () => In(e(y).here.bytes)
          ]
        ), k(ge, Me);
      };
      ae(ve, (ge) => {
        e(y).expanded && e(y).failed ? ge(ce) : e(y).expanded && e(y).here && e(y).here.paths > 0 && ge(H, 1);
      });
    }
    var te = p(ve, 2);
    {
      var me = (ge) => {
        var Me = L0();
        let Ae;
        F((Fe) => Ae = Lt(Me, "", Ae, Fe), [
          () => ({
            "padding-left": `${Math.min(e(y).depth, S) * 11 + 24}px`
          })
        ]), k(ge, Me);
      };
      ae(te, (ge) => {
        e(y).truncated && ge(me);
      });
    }
    F(
      (ge, Me, Ae) => {
        z = He(P, 1, "row svelte-pucy57", null, z, {
          picked: s() === e(y).key,
          gone: e(y).excluded
        }), B = Lt(O, "", B, ge), j(he, Me), j(J, Ae);
      },
      [
        () => ({ width: `${Math.min(e(y).depth, S) * 11}px` }),
        () => gt(e(y).paths),
        () => In(e(y).bytes)
      ]
    ), k(M, E);
  }), k(t, b), Mt();
}
Pt(["click"]);
var F0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), j0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), B0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), q0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), H0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Y0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), U0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), W0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function K0(t, n) {
  St(n, !0);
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
        ["headerSide", "Sides", 0, (I) => Math.floor(I / 2), 1],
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
  let i = /* @__PURE__ */ se(At(Gf())), c = /* @__PURE__ */ se(!0), u = /* @__PURE__ */ se(!1), d = /* @__PURE__ */ se(At(Bl())), v = /* @__PURE__ */ se(At(window.innerWidth));
  const h = (I) => e(d) === "light" ? I.light : I.dark, g = (I) => I in $a ? $a : xa, S = (I) => `rgba(${I.r}, ${I.g}, ${I.b}, ${I.a})`, b = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  cn(() => {
    const I = localStorage.getItem(a);
    if (I)
      try {
        x(i, jo(JSON.parse(I)), !0);
        return;
      } catch {
      }
    Il();
  });
  function w(I) {
    x(i, jo({ ...e(i), ...I }), !0), localStorage.setItem(a, JSON.stringify(e(i))), x(u, !1);
  }
  function M(I) {
    x(i, jo(I), !0), localStorage.setItem(a, JSON.stringify(e(i))), x(u, !1);
  }
  function y(I) {
    w({ [I]: g(I)[I] });
  }
  function E() {
    x(d, ql(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(e(b)), x(u, !0);
  }
  var z = W0();
  let O;
  var B = f(z), Y = p(f(B), 4), U = f(Y), R = p(B, 2);
  {
    var N = (I) => {
      var Z = U0();
      {
        const Ie = (ze, Re = Ct, Ve = Ct, at = Ct) => {
          var $e = F0();
          let ft;
          F(() => {
            ft = He($e, 1, "undo svelte-1hh0fwb", null, ft, { idle: !Ve() }), de($e, "aria-label", `Reset ${Re() ?? ""}`);
          }), ne("click", $e, function(...yt) {
            at()?.apply(this, yt);
          }), k(ze, $e);
        };
        var q = p(f(Z), 2);
        pt(q, 17, () => r, Zn, (ze, Re) => {
          var Ve = B0(), at = f(Ve), $e = f(at), ft = p(at, 2), yt = f(ft), De = p(ft, 2);
          pt(De, 17, () => e(Re).rows, Zn, (Qe, st) => {
            var tt = /* @__PURE__ */ W(() => ar(e(st), 5));
            let Xe = () => e(tt)[0], je = () => e(tt)[1], mt = () => e(tt)[2], Ot = () => e(tt)[3], Ht = () => e(tt)[4];
            const re = /* @__PURE__ */ W(() => e(i)[Xe()] !== g(Xe())[Xe()]), ue = /* @__PURE__ */ W(() => typeof Ot() == "function" ? Ot()(e(v)) : Ot());
            var Oe = j0();
            let Pe;
            var rt = f(Oe), lt = f(rt), et = p(rt, 2), K = p(et, 2), xe = p(K, 2);
            Ie(xe, je, () => e(re), () => () => y(Xe())), F(() => {
              Pe = He(Oe, 1, "row svelte-1hh0fwb", null, Pe, { moved: e(re) }), j(lt, je()), de(et, "min", mt()), de(et, "max", e(ue)), de(et, "step", Ht()), de(et, "aria-label", je()), ya(et, e(i)[Xe()]), de(K, "min", mt()), de(K, "max", e(ue)), de(K, "step", Ht()), de(K, "aria-label", `${je() ?? ""} value`), ya(K, e(i)[Xe()]);
            }), ne("input", et, (Le) => w({ [Xe()]: Number(Le.currentTarget.value) })), ne("input", K, (Le) => w({ [Xe()]: Number(Le.currentTarget.value) })), k(Qe, Oe);
          }), F(() => {
            j($e, e(Re).title), j(yt, e(Re).note);
          }), k(ze, Ve);
        });
        var he = p(q, 2), Q = f(he), J = p(he, 2), G = f(J), ye = p(J, 2);
        pt(ye, 17, () => Kf, Zn, (ze, Re) => {
          const Ve = /* @__PURE__ */ W(() => h(e(Re))), at = /* @__PURE__ */ W(() => e(i)[e(Ve)]), $e = /* @__PURE__ */ W(() => e(Re).base[e(Ve)]);
          var ft = H0(), yt = f(ft), De = f(yt), Qe = p(De), st = f(Qe), tt = p(yt, 2), Xe = f(tt), je = p(tt, 2);
          pt(je, 17, () => o, Zn, (re, ue) => {
            var Oe = /* @__PURE__ */ W(() => ar(e(ue), 3));
            let Pe = () => e(Oe)[0], rt = () => e(Oe)[1], lt = () => e(Oe)[2];
            const et = /* @__PURE__ */ W(() => e(at)[Pe()] !== e($e)[Pe()]);
            var K = q0();
            let xe;
            var Le = f(K), le = f(Le), _e = p(Le, 2), Se = p(_e, 2), ee = p(Se, 2);
            Ie(ee, rt, () => e(et), () => () => w({
              [e(Ve)]: { ...e(at), [Pe()]: e($e)[Pe()] }
            })), F(() => {
              xe = He(K, 1, "row svelte-1hh0fwb", null, xe, { moved: e(et) }), j(le, rt()), de(_e, "max", lt()), de(_e, "step", lt() === 1 ? 0.01 : 1), de(_e, "aria-label", `${e(d) ?? ""} ${s[e(Re).dark].title ?? ""} ${rt() ?? ""}`), ya(_e, e(at)[Pe()]), de(Se, "max", lt()), de(Se, "step", lt() === 1 ? 0.01 : 1), de(Se, "aria-label", `${e(d) ?? ""} ${s[e(Re).dark].title ?? ""} ${rt() ?? ""} value`), ya(Se, e(at)[Pe()]);
            }), ne("input", _e, (be) => w({
              [e(Ve)]: {
                ...e(at),
                [Pe()]: Number(be.currentTarget.value)
              }
            })), ne("input", Se, (be) => w({
              [e(Ve)]: {
                ...e(at),
                [Pe()]: Number(be.currentTarget.value)
              }
            })), k(re, K);
          });
          var mt = p(je, 2);
          let Ot;
          var Ht = f(mt);
          F(
            (re, ue) => {
              j(De, `${s[e(Re).dark].title ?? ""} `), j(st, e(d)), j(Xe, s[e(Re).dark].note), Ot = Lt(mt, "", Ot, re), j(Ht, ue);
            },
            [
              () => ({ background: S(e(at)) }),
              () => S(e(at))
            ]
          ), k(ze, ft);
        });
        var fe = p(ye, 2), ve = p(f(fe), 4);
        let Ue;
        var ce = f(ve), H = f(ce), te = p(ce, 2);
        Ie(te, () => "Blur at the edge", () => e(i).blurEdge !== $a.blurEdge, () => () => y("blurEdge"));
        var me = p(fe, 2), ge = p(f(me), 4);
        pt(ge, 21, () => l, Zn, (ze, Re) => {
          var Ve = /* @__PURE__ */ W(() => ar(e(Re), 2));
          let at = () => e(Ve)[0], $e = () => e(Ve)[1];
          var ft = Y0(), yt = f(ft), De = f(yt), Qe = p(yt);
          F(() => {
            j(De, at()), j(Qe, ` — ${$e() ?? ""}`);
          }), k(ze, ft);
        });
        var Me = p(me, 2), Ae = p(f(Me), 4), Fe = f(Ae), pe = p(Fe, 2), Ee = p(pe, 2), X = f(Ee), ie = p(Ae, 2);
        F(() => {
          j(Q, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(G, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ue = He(ve, 1, "row toggle svelte-1hh0fwb", null, Ue, { moved: e(i).blurEdge !== $a.blurEdge }), Sf(H, e(i).blurEdge), j(X, e(u) ? "Copied" : "Copy"), ya(ie, e(b));
        }), ne("click", J, E), ne("change", H, (ze) => w({ blurEdge: ze.currentTarget.checked })), ne("click", Fe, () => M(xa)), ne("click", pe, () => M($a)), ne("click", Ee, P);
      }
      k(I, Z);
    };
    ae(R, (I) => {
      e(c) && I(N);
    });
  }
  F(() => {
    O = He(z, 1, "tuner svelte-1hh0fwb", null, O, { folded: !e(c) }), de(Y, "title", e(c) ? "Fold away" : "Open"), j(U, e(c) ? "–" : "+");
  }), eu("innerWidth", (I) => x(v, I, !0)), ne("click", Y, () => x(c, !e(c))), k(t, z), Mt();
}
Pt(["click", "input", "change"]);
function Qo(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var G0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), V0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), X0 = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Z0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), J0 = /* @__PURE__ */ A("<h2> </h2>"), Q0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), $0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), eb = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), tb = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), nb = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), ab = /* @__PURE__ */ A("<!> <!> <!>", 1), rb = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), sb = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), ob = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), lb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), ib = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), cb = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), ub = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), db = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), fb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), hb = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), vb = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), gb = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), pb = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function mb(t, n) {
  St(n, !0);
  const a = location.pathname === "/tune", r = new Dv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? Up : dp);
  let o = /* @__PURE__ */ se("grid"), l = /* @__PURE__ */ se(0), i = /* @__PURE__ */ se(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ se(At([])), u = /* @__PURE__ */ se(null), d = /* @__PURE__ */ se(null), v = /* @__PURE__ */ se(At(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ se(null), g = /* @__PURE__ */ se(null), S = /* @__PURE__ */ se(null), b = /* @__PURE__ */ se(null), w = /* @__PURE__ */ se(null), M = /* @__PURE__ */ se(!1), y = /* @__PURE__ */ se(!1), E = /* @__PURE__ */ se(!1), P = /* @__PURE__ */ se(!1), z = /* @__PURE__ */ se(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), O = /* @__PURE__ */ se(null), B = /* @__PURE__ */ se(null), Y = /* @__PURE__ */ se(null), U = /* @__PURE__ */ se(0);
  function R() {
    const m = new URLSearchParams(location.search).get("person");
    return !m || !/^[1-9][0-9]*$/.test(m) ? {} : (history.replaceState(null, "", location.pathname), { person: [m] });
  }
  let N = /* @__PURE__ */ se(null), I = /* @__PURE__ */ se(At(R())), Z = /* @__PURE__ */ se("newest");
  const q = /* @__PURE__ */ W(() => e(Z) === "newest" || e(Z) === "oldest");
  let he = /* @__PURE__ */ se(At(
    og()
    // how much each style counts in Best photos, remembered too
  ));
  const Q = /* @__PURE__ */ W(() => e(N)?.mix?.sorts.includes(e(Z)) ? e(N).mix.groups : null);
  let J = /* @__PURE__ */ se(At(
    qf()
    // "above" their days, "beside" them, or "off"
  )), G = /* @__PURE__ */ se(At(u0())), ye = /* @__PURE__ */ se(At(
    jg()
    // how large the photographs are drawn, remembered too
  )), fe = /* @__PURE__ */ se(null), ve = /* @__PURE__ */ se(null), ce = /* @__PURE__ */ se(null), H = /* @__PURE__ */ se(null), te = /* @__PURE__ */ se(At({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const me = /* @__PURE__ */ W(() => e(ce) ? e(H) : e(ve)), ge = /* @__PURE__ */ W(() => e(ce) ? e(te) : e(z)), Me = /* @__PURE__ */ W(() => e(o) === "grid" && !e(ce) && e(z).total === null ? e(B) : null);
  let Ae = /* @__PURE__ */ se(null), Fe = /* @__PURE__ */ se(!1), pe = /* @__PURE__ */ se(At([])), Ee = /* @__PURE__ */ se(null), X = null;
  const ie = /* @__PURE__ */ W(() => wi[e(l)]), Ie = /* @__PURE__ */ W(() => e(ie).table !== !1), Ue = /* @__PURE__ */ W(() => e(Ie) || e(ie).tree === !0), ze = /* @__PURE__ */ W(() => e(ie).sheet !== !1 && (e(d) !== null || !e(Ue))), Re = /* @__PURE__ */ W(() => ({
    sort: e(Z),
    ...e(Q) && { mix: rg(ag(e(he), e(Q))) },
    ...Object.fromEntries(Object.entries(e(I)).filter(([, m]) => m.length > 0))
  })), Ve = /* @__PURE__ */ W(() => ({ ...e(Re), ...sc(e(G)) })), at = /* @__PURE__ */ W(() => e(I).kind?.length ? { kind: e(I).kind } : {}), $e = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(ce)?.day, ...e(at) })), ft = /* @__PURE__ */ W(() => ({ ...e($e), ...sc(e(G)) })), yt = /* @__PURE__ */ W(() => e(G).on ? "deck" : "plain"), De = /* @__PURE__ */ W(() => e(pe).map((m) => m.key)), Qe = /* @__PURE__ */ W(() => K1(e(pe))), st = /* @__PURE__ */ W(() => Au(e(G)));
  Rt(() => {
    e(st), en(() => {
      x(pe, [], !0), e(
        Y
        // it would bring back stacks that are gone
      )?.undo && x(Y, null);
    });
  }), Rt(() => {
    e(Ve), en(() => {
      x(Ee, null);
    });
  });
  const tt = (m) => e(o) === "grid" ? `grid:${JSON.stringify(m)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Xe = /* @__PURE__ */ W(() => tt(e(Re))), je = /* @__PURE__ */ W(() => tt(e(Ve))), mt = /* @__PURE__ */ W(() => e(ie).rule === !1 || e(v).size === 0 ? [] : e(c).filter((m) => e(v).has(m.key)).map((m) => e(ie).toRule(m, e(i))).filter((m) => m && vu(e(g)?.rules ?? [], m) !== "exclude")), Ot = /* @__PURE__ */ W(() => (e(g)?.rules ?? []).filter((m) => m.decision === "exclude" && m.term?.column === "dir_under").map((m) => String(m.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ht = Of();
  function re(m, C = null) {
    const { text: V, again: ke, soon: Te } = Gp(m, fn);
    if (fn && C && ke && e(o) === "grid" && !e(ce) && e(z).total === null) {
      const ut = String(m).includes("/api/") ? "Your photos did not load" : V;
      x(
        B,
        {
          text: ut,
          soon: Te,
          retries: new Set(e(B)?.retries).add(C)
        },
        !0
      );
      return;
    }
    const ot = new Set(e(O)?.retries);
    C && ke && ot.add(C), x(O, { text: V, retries: ot }, !0);
  }
  function ue() {
    const { retries: m } = e(O);
    x(O, null);
    for (const C of m) C();
  }
  function Oe() {
    for (const m of e(B).retries) m();
  }
  Rt(() => {
    if (!e(Me)?.soon) return;
    const m = setInterval(() => document.hidden || Oe(), 2e4);
    return () => clearInterval(m);
  });
  async function Pe(m, C = null) {
    try {
      return e(O)?.retries.size || x(O, null), await m();
    } catch (V) {
      return re(V, C), null;
    }
  }
  function rt(m, { undo: C = null } = {}) {
    x(Y, { text: m, undo: C }, !0);
  }
  const lt = () => e(me)?.refresh();
  async function et(m) {
    const C = await m;
    return e(O)?.retries.has(lt) && x(O, null), C;
  }
  function K({ error: m, ...C }) {
    return m && re(m, lt), C;
  }
  const xe = nu(
    () => {
      x(y, !0), Pe(async () => {
        const m = e(d), C = m?.at === "end" || m?.at === void 0 ? void 0 : 0, { stale: V, value: ke } = await Ht(() => Nt.counts(m, C));
        V || (x(g, ke, !0), x(S, m, !0));
      }).finally(() => {
        x(y, !1);
      });
    },
    220
  );
  async function Le() {
    x(b, "loading");
    const m = await Pe(() => Nt.files());
    x(b, m, !0), x(M, !1), x(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function le(m = !1) {
    if (e(o) !== "triage" || !e(Ie)) {
      x(c, [], !0);
      return;
    }
    x(P, !0);
    const C = e(ie).name === "source_folder" && e(i) ? { root: e(i) } : {};
    m && (C.live = "1");
    const V = await Pe(() => Nt.screen(e(ie).name, C));
    x(c, V?.rows ?? [], !0), x(P, !1);
  }
  let _e = !1;
  Rt(() => {
    e(l), e(o), en(() => {
      x(u, null), x(d, null), x(i, null), Je(), e(o) === "triage" && (le(), xe.now(), _e || (_e = !0, Le()));
    });
  }), Rt(() => {
    e(i), en(() => {
      e(o) === "triage" && (Je(), le());
    });
  });
  async function Se() {
    await Pe(
      async () => {
        x(N, await Nt.facets(), !0);
      },
      Se
    );
  }
  cn(Se), Rt(() => {
    if (!e(N)) return;
    const m = e(N).stacking?.levels ?? [];
    en(() => {
      const C = d0(e(G), m);
      C !== e(G) && x(G, rc(C), !0);
    });
  });
  function ee(m, C) {
    x(I, { ...e(I), [m]: C }, !0);
  }
  function be(m) {
    if (e(ie).sheet !== !1) {
      if (e(ie).drill && !e(i)) {
        x(u, m.key, !0), x(
          d,
          {
            ...e(ie).toRule(m, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, m.key, !0), xe();
        return;
      }
      x(u, m.key, !0), x(
        d,
        {
          ...e(ie).toRule(m, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), xe();
    }
  }
  function We(m, C, V) {
    const ke = new Set(e(v)), Te = !ke.has(m.key), ot = V && e(h) !== null ? e(c).findIndex((dt) => dt.key === e(h)) : -1, [ut, wt] = ot < 0 ? [C, C] : ot < C ? [ot, C] : [C, ot];
    for (let dt = ut; dt <= wt; dt++)
      Te ? ke.add(e(c)[dt].key) : ke.delete(e(c)[dt].key);
    x(v, ke, !0), x(h, m.key, !0);
  }
  function Je() {
    x(v, /* @__PURE__ */ new Set(), !0), x(h, null);
  }
  function nt(m) {
    x(d, m, !0), x(
      u,
      null
      // it no longer corresponds to a row
    ), xe();
  }
  function Ne(m = !1) {
    x(d, null), x(u, null), m && x(i, null), xe.now();
  }
  async function Be() {
    x(
      M,
      !0
      // the distinct-content number now says so on its face
    ), zc(U), await le(), xe.now();
  }
  async function Ye() {
    if (!e(d)) return;
    x(E, !0);
    const m = e(d).at === "end" ? void 0 : 0, C = await Pe(() => Nt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ie).id} ${e(ie).title}`
      },
      m
    ));
    x(E, !1), C && (x(d, null), x(u, null), await Be());
  }
  async function Ke() {
    const m = e(mt);
    if (!m.length) {
      Je();
      return;
    }
    x(E, !0);
    for (const C of m)
      if (!await Pe(() => Nt.addRule({
        column: C.column,
        op: C.op,
        value: C.value,
        decision: "exclude",
        note: `screen ${e(ie).id} ${e(ie).title}`
      }))) break;
    x(E, !1), Je(), x(d, null), x(u, null), await Be();
  }
  async function it(m) {
    if (!m || Hl(e(Ot), m)) return;
    x(E, !0);
    const C = await Pe(() => Nt.addRule({
      column: "dir_under",
      op: "=",
      value: m,
      decision: "exclude",
      note: `screen ${e(ie).id} ${e(ie).title}`
    }));
    x(E, !1), C && await Be();
  }
  const vt = (m) => it(hu(m.p ?? "")), ht = (m) => it(m.key);
  async function ct(m) {
    x(E, !0), await Pe(() => Nt.deleteRule(m.id)), x(E, !1), await Be();
  }
  async function It(m, C) {
    x(E, !0), await Pe(() => Nt.moveRule(m.id, C)), x(E, !1), await Be();
  }
  async function Ft() {
    await Pe(async () => {
      x(N, await Nt.facets(), !0);
    });
  }
  async function xt(m, C) {
    const V = await Pe(() => Nt.override(m.s, C));
    return V ? (x(M, !0), xe(), V.decision) : m.o ?? null;
  }
  async function Wt(m) {
    if (e(o) !== "grid") return Nt.page(e(d), m);
    const C = e(je), V = m ? 1e3 : 200, ke = await et(Nt.photos({ limit: V, ...e(Ve), ...m || {} }));
    return e(pe).length && C === e(je) && x(pe, U1(e(pe), ke.photos.map(yr)), !0), ke;
  }
  const we = (m) => m.m ?? [{ id: m.id, s: m.s, w: m.w, h: m.h }];
  function qe(m, C, V, ke = !1) {
    if (e(o) === "grid") {
      if (e(Fe) && !e(ce)) {
        if (ke && e(Ee) !== null) {
          const Te = e(ve)?.itemsBetween(e(Ee), V) ?? [];
          x(pe, Go(e(pe), Te.map(yr), !_t(m)), !0);
        } else
          x(pe, Li(e(pe), yr(m)), !0);
        x(Ee, V, !0);
        return;
      }
      Ze(m, C, V);
      return;
    }
    Pe(() => Nt.revealOrigin(m.id));
  }
  function Ze(m, C, V) {
    x(
      fe,
      {
        name: m.k ?? null,
        frames: we(m),
        cover: m.id,
        origin: C && s0(C),
        prints: C ? o0(C) : /* @__PURE__ */ new Map(),
        at: V,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const _t = (m) => e(pe).some((C) => C.key === mo(m));
  function Vt(m, C) {
    X = {
      from: e(pe),
      adding: m === null || !_t(m)
    }, C !== null && x(Ee, C, !0);
  }
  function Kt(m) {
    x(pe, Go(X.from, m.map(yr), X.adding), !0);
  }
  function jt() {
    X = null;
  }
  function Bt() {
    x(pe, [], !0), x(Ee, null);
  }
  function bn() {
    const m = e(pe);
    Bt(), !(m.length < 2) && rt("Selection cleared", {
      undo: () => {
        x(Fe, !0), x(pe, m, !0);
      }
    });
  }
  function fa(m, C) {
    x(Fe, !0), x(pe, Li(e(pe), yr(m)), !0), x(Ee, C, !0);
  }
  async function na(m, C = !1) {
    const V = e(je), { from: ke, items: Te } = await e(ve)?.dayAround(m) ?? { from: m, items: [] };
    !Te.length || V !== e(je) || (x(Fe, !0), x(pe, Go(e(pe), Te.map(yr), C || !Te.every(_t)), !0), x(Ee, ke, !0));
  }
  function _n(m, C) {
    e(Fe) ? na(C) : m && vr({ day: m }, C);
  }
  const rn = /* @__PURE__ */ W(() => e(fe) !== null && Qo(e(fe).at, -1, e(ge).count, e(ge).exhausted) !== null), Kn = /* @__PURE__ */ W(() => e(fe) !== null && Qo(e(fe).at, 1, e(ge).count, e(ge).exhausted) !== null), wn = 120;
  let ha = !1, Ua = 0;
  async function za(m, C = !1) {
    const V = performance.now();
    if (!e(fe) || ha || C && V - Ua < wn) return;
    const ke = Qo(e(fe).at, m, e(ge).count, e(ge).exhausted);
    if (ke !== null) {
      Ua = V, ha = !0;
      try {
        const Te = await e(me)?.walkTo(ke);
        if (!Te || !e(fe)) return;
        Ze(Te.item, Te.tile, ke), e(fe).still = !0;
      } finally {
        ha = !1;
      }
    }
  }
  Rt(() => {
    const m = e(fe)?.at;
    if (m === void 0 || fn && !e(fe).still) return;
    const C = setTimeout(
      () => {
        for (const V of [m + 1, m - 1]) {
          const ke = V >= 0 && V < e(ge).count ? e(me)?.tileAt(V)?.item : null;
          ke && !(fn && ke.m) && (new Image().src = co(ke.s));
        }
      },
      200
    );
    return () => clearTimeout(C);
  });
  async function Ce() {
    const m = e(fe)?.at ?? null;
    x(fe, null), await Ha(), m !== null && e(me)?.focusTile(m);
  }
  function xn(m) {
    Pe(() => Nt.revealPhoto(m.id));
  }
  let Gn = /* @__PURE__ */ se(!1);
  async function Hr(m) {
    if (e(Gn)) return !1;
    x(Gn, !0);
    try {
      return await Pe(async () => (await Nt.fixStack(m), !0)) ? (e(
        ce
        // hidden, so it waits until it is shown
      ) && e(ve)?.refresh(), await e(me)?.refresh(), !0) : !1;
    } finally {
      x(Gn, !1);
    }
  }
  async function Yr(m, C) {
    const { frames: V, cover: ke, taken: Te } = e(fe), ot = m === "cover" ? Qp(V, C) : m === "remove" ? $p(C) : e1(V, Te);
    if (!await Hr(ot) || (rt(m === "reset" && V.length === 1 ? "Put back in its stack" : Wa[m]), !e(fe))) return;
    const ut = m === "remove" ? V.filter((gn) => gn.id !== C.id) : V, wt = m === "cover" ? C : ut.find((gn) => gn.id === ke) ?? ut[0], dt = await e(me)?.indexOf(wt.id) ?? -1;
    if (!e(fe)) return;
    if (dt < 0) {
      x(fe, null);
      return;
    }
    const { item: bt, tile: Dt } = e(me).tileAt(dt);
    Ze(bt, Dt, dt), e(fe).still = !0, e(fe).taken = m === "remove" ? [...Te, C.s] : m === "reset" ? [] : Te;
  }
  const Wa = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Rs() {
    const [m] = e(pe)[0].ids, { photos: C } = e(Qe);
    if (!await Hr(Jp(e(pe)))) return;
    Bt(), rt(`Stacked ${gt(C)} photos`);
    const V = await e(ve)?.indexOf(m) ?? -1;
    V >= 0 && e(ve).flash(V);
  }
  function Ps(m, C, V, ke, Te) {
    x(Ae, { item: m, tile: C, at: V, x: ke, y: Te }, !0);
  }
  function dr() {
    const m = e(Ae)?.at ?? null;
    x(Ae, null), m !== null && e(me)?.focusTile(m);
  }
  function Po({ item: m, tile: C, at: V }) {
    return [
      {
        label: m.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ze(m, C, V)
      },
      ...e(ce) ? [] : [
        {
          label: "Same day",
          run: () => vr({ photo: m.id }, V)
        }
      ],
      ...fn ? [] : [{ label: "Show in folder", run: () => xn(m) }],
      ...e(ce) ? [] : [
        {
          label: _t(m) ? "Deselect" : "Select",
          run: () => fa(m, V)
        }
      ],
      ...e(Fe) && !e(ce) && e(q) && e(J) !== "off" ? [{ label: "Select whole day", run: () => na(V, !0) }] : []
    ];
  }
  const zs = (m) => Nt.day({ photo: m, ...e(at) }).catch(() => null), fr = (m) => location.pathname + (m ? `?day=${m}` : "");
  async function Ur(m, C) {
    const V = await Pe(() => Nt.day({ ...m, ...e(at) }), C);
    return V && !V.day && rt("That photo has no date, so it is not in any day"), V?.day ? V : null;
  }
  let hr = null;
  async function vr(m, C) {
    const V = await Ur(m, () => vr(m, C));
    if (!V || e(ce)) return;
    const ke = m.photo ?? null;
    x(fe, null), hr = C, e(
      ve
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ke, entered: !0 }, "", fr(V.day)), x(ce, { ...V, photo: ke }, !0);
  }
  async function Wr(m) {
    const C = await Ur({ day: m }, () => Wr(m));
    !C || !e(ce) || (history.replaceState({ ...history.state, photo: null }, "", fr(C.day)), x(ce, { ...C, photo: null }, !0));
  }
  function Kr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fr(null)), Ca();
  }
  async function Ca() {
    x(fe, null), x(Ae, null), e(ce) && (x(ce, null), await Ha(), hr !== null && e(ve)?.flash(hr), hr = null);
  }
  async function gr() {
    const m = new URLSearchParams(location.search).get("day"), C = m ? await Ur({ day: m }, gr) : null;
    if (!C) {
      Ca();
      return;
    }
    x(fe, null), x(Ae, null), x(ce, { ...C, photo: history.state?.photo ?? null }, !0);
  }
  cn(gr), Rt(() => {
    const m = e(ce)?.photo, C = e(H);
    !m || !C || en(async () => {
      const V = await C.indexOf(m);
      V < 0 || e(ce)?.photo !== m || (await C.walkTo(V), C.flash(V));
    });
  });
  const Ka = (m) => et(Nt.photos({ limit: 500, ...e(ft), ...m || {} }));
  async function zo() {
    const { photos: m } = e(Qe);
    try {
      await navigator.clipboard.writeText(V1(
        {
          stacking: e(G),
          sort: e(Z),
          filters: e(I)
        },
        e(pe)
      )), rt(`Copied the ${m === 1 ? "id" : "ids"} of ${gt(m)} ${m === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        O,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Cs(m) {
    m.key !== "Escape" || e(o) !== "grid" || e(fe) || e(Ae) || document.querySelector(".popover") || (e(ce) ? Kr() : e(pe).length ? bn() : x(Fe, !1));
  }
  Rt(() => {
    document.title = e(ce) ? `${Ma(e(ce).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Gr = pb();
  kt("popstate", Qt, gr), kt("keydown", Qt, Cs, !0);
  var qt = Ge(Gr);
  {
    var Oa = (m) => {
      var C = X0(), V = f(C);
      {
        var ke = (ut) => {
          var wt = G0();
          k(ut, wt);
        }, Te = (ut) => {
          var wt = V0(), dt = Ge(wt), bt = f(dt), Dt = p(dt, 2);
          F(() => j(bt, e(Me).text)), ne("click", Dt, Oe), k(ut, wt);
        };
        ae(V, (ut) => {
          e(Me).soon ? ut(ke) : ut(Te, -1);
        });
      }
      var ot = p(V, 2);
      ne("click", ot, () => Pe(Nt.signOut)), k(m, C);
    }, zn = (m) => {
      var C = Ln(), V = Ge(C);
      {
        let ke = /* @__PURE__ */ W(() => e(q) ? e(J) : null), Te = /* @__PURE__ */ W(() => !fn && e(G).on && e(pe).length > 1 ? Rs : null), ot = /* @__PURE__ */ W(() => fn ? () => Pe(Nt.signOut) : null);
        ff(V, () => e(s), (ut, wt) => {
          wt(ut, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(I);
            },
            get sort() {
              return e(Z);
            },
            get dates() {
              return e(ke);
            },
            get stacking() {
              return e(G);
            },
            get total() {
              return e(ge).total;
            },
            get tiles() {
              return e(ge).tiles;
            },
            get stacked() {
              return e(ge).stacked;
            },
            get loading() {
              return e(ge).loading;
            },
            get day() {
              return e(ce);
            },
            onday: Wr,
            onleaveday: Kr,
            get selecting() {
              return e(Fe);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: ee,
            onsort: (dt) => x(Z, dt, !0),
            get mixes() {
              return e(Q);
            },
            get mix() {
              return e(he);
            },
            onmix: (dt) => x(he, lg(dt), !0),
            ondates: (dt) => x(J, Hf(dt), !0),
            onstack: (dt) => x(G, rc(dt), !0),
            get size() {
              return e(ye);
            },
            onzoom: (dt) => x(ye, Bg(dt), !0),
            onclear: () => x(I, {}, !0),
            onselecting: (dt) => {
              x(Fe, dt, !0), dt || bn();
            },
            oncopy: zo,
            get onstackthese() {
              return e(Te);
            },
            get fixing() {
              return e(Gn);
            },
            ondeselect: bn,
            ontriage: () => x(o, "triage"),
            get onsignout() {
              return e(ot);
            }
          });
        });
      }
      k(m, C);
    };
    ae(qt, (m) => {
      e(Me) ? m(Oa) : e(o) === "grid" && m(zn, 1);
    });
  }
  var Ga = p(qt, 2);
  {
    var Vr = (m) => {
      K0(m, {});
    };
    ae(Ga, (m) => {
      a && m(Vr);
    });
  }
  var Xr = p(Ga, 2);
  let pr;
  var Zr = f(Xr);
  {
    var Jr = (m) => {
      var C = rb(), V = f(C), ke = p(V, 4);
      pt(ke, 21, () => wi, Zn, (Yt, un, aa) => {
        var Ut = Z0();
        let Tn;
        var Vn = f(Ut), va = f(Vn), dn = p(Vn, 1, !0);
        F(() => {
          Tn = He(Ut, 1, "nav svelte-1n46o8q", null, Tn, { on: aa === e(l) }), de(Ut, "aria-current", aa === e(l) ? "page" : void 0), j(va, e(un).id), j(dn, e(un).title);
        }), ne("click", Ut, () => x(l, aa, !0)), k(Yt, Ut);
      });
      var Te = p(ke, 2);
      {
        var ot = (Yt) => {
          var un = J0(), aa = f(un);
          F(() => j(aa, e(ie).picker)), k(Yt, un);
        };
        ae(Te, (Yt) => {
          e(ie).picker && Yt(ot);
        });
      }
      var ut = p(Te, 2);
      {
        var wt = (Yt) => {
          var un = ab(), aa = Ge(un);
          {
            var Ut = (dn) => {
              var kn = tb(), Sn = f(kn);
              {
                var Xn = (sa) => {
                  var oa = Q0(), Mn = Ge(oa), la = /* @__PURE__ */ W(() => Ne.bind(null, !0)), ns = p(Mn, 2), as = f(ns);
                  F(() => j(as, `in ${e(i) ?? ""}`)), ne("click", Mn, function(...rs) {
                    e(la)?.apply(this, rs);
                  }), k(sa, oa);
                }, ra = (sa) => {
                  var oa = eb(), Mn = Ge(oa), la = f(Mn), ns = p(Mn, 2);
                  {
                    var as = (rs) => {
                      var Lu = $0();
                      k(rs, Lu);
                    };
                    ae(ns, (rs) => {
                      e(c)[0]?.scope === "whole inventory" && rs(as);
                    });
                  }
                  F(() => j(la, e(ie).relive)), ne("click", Mn, () => le(!0)), k(sa, oa);
                };
                ae(Sn, (sa) => {
                  e(ie).drill && e(i) ? sa(Xn) : sa(ra, -1);
                });
              }
              k(dn, kn);
            };
            ae(aa, (dn) => {
              (e(ie).drill && e(i) || e(ie).relive) && dn(Ut);
            });
          }
          var Tn = p(aa, 2);
          {
            var Vn = (dn) => {
              var kn = nb();
              k(dn, kn);
            };
            ae(Tn, (dn) => {
              e(P) && dn(Vn);
            });
          }
          var va = p(Tn, 2);
          {
            let dn = /* @__PURE__ */ W(() => e(g)?.rules ?? []);
            y0(va, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ie);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(v);
              },
              get rules() {
                return e(dn);
              },
              get picked() {
                return e(u);
              },
              onpick: be,
              oncheck: We
            });
          }
          k(Yt, un);
        };
        ae(ut, (Yt) => {
          e(Ie) && Yt(wt);
        });
      }
      var dt = p(ut, 2);
      {
        var bt = (Yt) => {
          D0(Yt, {
            get root() {
              return Ir;
            },
            get version() {
              return e(U);
            },
            get excludedDirs() {
              return e(Ot);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(E);
            },
            onload: (un) => Pe(() => Nt.tree(un)),
            onpick: be,
            onexclude: ht
          });
        };
        ae(dt, (Yt) => {
          e(ie).tree && Yt(bt);
        });
      }
      var Dt = p(dt, 2);
      {
        let Yt = /* @__PURE__ */ W(() => e(g)?.rules ?? []), un = /* @__PURE__ */ W(() => e(g)?.unmatched ?? null);
        Y1(Dt, {
          get rules() {
            return e(Yt);
          },
          get unmatched() {
            return e(un);
          },
          get busy() {
            return e(E);
          },
          ondelete: ct,
          onmove: It
        });
      }
      var gn = p(Dt, 2);
      L1(gn, { oncomplete: Ft }), ne("click", V, () => x(o, "grid")), k(m, C);
    };
    ae(Zr, (m) => {
      e(o) === "triage" && m(Jr);
    });
  }
  var La = p(Zr, 2), Qr = f(La);
  {
    var Os = (m) => {
      var C = ub(), V = Ge(C), ke = f(V), Te = p(V, 2), ot = f(Te), ut = p(Te, 2);
      Hv(ut, {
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
          return e(M);
        },
        get busy() {
          return e(y);
        },
        onfiles: Le
      });
      var wt = p(ut, 2);
      {
        var dt = (Ut) => {
          k1(Ut, {});
        };
        ae(wt, (Ut) => {
          e(ie).name === "dimensions" && Ut(dt);
        });
      }
      var bt = p(wt, 2);
      {
        var Dt = (Ut) => {
          var Tn = sb(), Vn = f(Tn), va = f(Vn), dn = p(Vn, 2), kn = f(dn);
          {
            var Sn = (Mn) => {
              var la = Gt("Already excluded.");
              k(Mn, la);
            }, Xn = (Mn) => {
              var la = Gt();
              F(
                (ns, as) => j(la, `Saves ${ns ?? ""} exclude ${e(mt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${as ?? ""}`),
                [
                  () => gt(e(mt).length),
                  () => e(mt).length < e(v).size ? ` ${gt(e(v).size - e(mt).length)} already excluded.` : ""
                ]
              ), k(Mn, la);
            };
            ae(kn, (Mn) => {
              e(mt).length ? Mn(Xn, -1) : Mn(Sn);
            });
          }
          var ra = p(dn, 2), sa = f(ra), oa = p(ra, 2);
          F(
            (Mn, la) => {
              j(va, `${Mn ?? ""} ticked`), ra.disabled = e(E) || !e(mt).length, j(sa, la), oa.disabled = e(E);
            },
            [
              () => gt(e(v).size),
              () => e(E) ? "Saving…" : `Exclude ${gt(e(mt).length)}`
            ]
          ), ne("click", ra, Ke), ne("click", oa, Je), k(Ut, Tn);
        };
        ae(bt, (Ut) => {
          e(v).size && Ut(Dt);
        });
      }
      var gn = p(bt, 2);
      {
        let Ut = /* @__PURE__ */ W(() => e(S) === e(d) ? e(g) : null);
        F1(gn, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ie);
          },
          get saving() {
            return e(E);
          },
          get counts() {
            return e(Ut);
          },
          get busy() {
            return e(y);
          },
          onedit: nt,
          onconfirm: Ye,
          onclear: Ne
        });
      }
      var Yt = p(gn, 2);
      {
        var un = (Ut) => {
          var Tn = ob(), Vn = f(Tn), va = f(Vn);
          {
            var dn = (Sn) => {
              var Xn = Gt("No kept files match.");
              k(Sn, Xn);
            }, kn = (Sn) => {
              var Xn = Gt();
              F((ra) => j(Xn, `${ra ?? ""} files${e(z).loading ? " · loading…" : ""}`), [() => gt(e(z).total ?? e(z).count)]), k(Sn, Xn);
            };
            ae(va, (Sn) => {
              e(z).exhausted && !e(z).count ? Sn(dn) : Sn(kn, -1);
            });
          }
          k(Ut, Tn);
        }, aa = (Ut) => {
          var Tn = cb(), Vn = f(Tn);
          {
            var va = (kn) => {
              var Sn = lb();
              k(kn, Sn);
            }, dn = (kn) => {
              var Sn = ib(), Xn = Ge(Sn), ra = f(Xn), sa = p(Xn, 2), oa = f(sa);
              F(() => {
                j(ra, `${e(ie).prompt ?? ""} on the left`), j(oa, `Its files appear here${e(ie).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            ae(Vn, (kn) => {
              e(ie).sheet === !1 ? kn(va) : kn(dn, -1);
            });
          }
          k(Ut, Tn);
        };
        ae(Yt, (Ut) => {
          e(ze) ? Ut(un) : Ut(aa, -1);
        });
      }
      F(() => {
        j(ke, e(ie).title), j(ot, e(ie).blurb);
      }), k(m, C);
    };
    ae(Qr, (m) => {
      e(o) === "triage" && m(Os);
    });
  }
  var mr = p(Qr, 2);
  {
    var Co = (m) => {
      var C = Ln(), V = Ge(C);
      lo(V, () => e(o), (ke) => {
        {
          let Te = /* @__PURE__ */ W(() => e(o) === "grid" ? e(st) : ""), ot = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), ut = /* @__PURE__ */ W(() => e(o) === "triage"), wt = /* @__PURE__ */ W(() => e(o) === "grid" && e(Fe)), dt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(yt) : "plain"), bt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(ye) : void 0), Dt = /* @__PURE__ */ W(() => !e(ce)), gn = /* @__PURE__ */ W(() => e(o) === "grid" && e(q) ? e(Z) : null), Yt = /* @__PURE__ */ W(() => e(o) === "grid" ? Ps : null);
          mn(
            nc(ke, {
              get key() {
                return e(Xe);
              },
              get grouped() {
                return e(Te);
              },
              fetchPage: Wt,
              get total() {
                return e(ot);
              },
              get triage() {
                return e(ut);
              },
              get excludedDirs() {
                return e(Ot);
              },
              get selecting() {
                return e(wt);
              },
              get selectedKeys() {
                return e(De);
              },
              get look() {
                return e(dt);
              },
              get tall() {
                return e(bt);
              },
              get active() {
                return e(Dt);
              },
              get dated() {
                return e(gn);
              },
              get dates() {
                return e(J);
              },
              onDay: _n,
              get onMenu() {
                return e(Yt);
              },
              onActivate: qe,
              onOverride: xt,
              onExcludeFolder: vt,
              onSweepStart: Vt,
              onSweepMove: Kt,
              onSweepEnd: jt,
              onState: (un) => x(z, { ...e(z), ...K(un) }, !0)
            }),
            (un) => x(ve, un, !0),
            () => e(ve)
          );
        }
      }), k(m, C);
    };
    ae(mr, (m) => {
      (e(ze) || e(o) === "grid") && m(Co);
    });
  }
  var Va = p(mr, 2);
  {
    var Ls = (m) => {
      var C = gb(), V = f(C);
      {
        var ke = (wt) => {
          var dt = db(), bt = p(Ge(dt), 2);
          ne("click", bt, Kr), k(wt, dt);
        }, Te = (wt) => {
          var dt = fb(), bt = p(Ge(dt), 2);
          ne("click", bt, () => x(I, {}, !0)), k(wt, dt);
        }, ot = /* @__PURE__ */ W(() => Object.values(e(I)).some((wt) => wt.length)), ut = (wt) => {
          var dt = vb(), bt = p(Ge(dt), 2);
          {
            var Dt = (gn) => {
              var Yt = hb();
              ne("click", Yt, () => location.assign("/add")), k(gn, Yt);
            };
            ae(bt, (gn) => {
              fn || gn(Dt);
            });
          }
          k(wt, dt);
        };
        ae(V, (wt) => {
          e(ce) ? wt(ke) : e(ot) ? wt(Te, 1) : wt(ut, -1);
        });
      }
      k(m, C);
    };
    ae(Va, (m) => {
      e(o) === "grid" && e(ge).total === 0 && !e(ge).loading && m(Ls);
    });
  }
  var Ns = p(Va, 2);
  {
    var $r = (m) => {
      {
        let C = /* @__PURE__ */ W(() => JSON.stringify(e($e)));
        mn(
          nc(m, {
            get key() {
              return e(C);
            },
            get grouped() {
              return e(st);
            },
            fetchPage: Ka,
            get look() {
              return e(yt);
            },
            get tall() {
              return e(ye);
            },
            onMenu: Ps,
            onActivate: qe,
            onState: (V) => x(te, { ...e(te), ...K(V) }, !0)
          }),
          (V) => x(H, V, !0),
          () => e(H)
        );
      }
    };
    ae(Ns, (m) => {
      e(ce) && m($r);
    });
  }
  var es = p(Xr, 2);
  {
    var Is = (m) => {
      {
        let C = /* @__PURE__ */ W(() => fn ? null : e(fe).name), V = /* @__PURE__ */ W(() => e(ce) ? null : (Te) => vr({ photo: Te }, e(fe).at)), ke = /* @__PURE__ */ W(() => fn ? null : xn);
        b1(m, {
          get frames() {
            return e(fe).frames;
          },
          get cover() {
            return e(fe).cover;
          },
          get origin() {
            return e(fe).origin;
          },
          get prints() {
            return e(fe).prints;
          },
          get name() {
            return e(C);
          },
          get still() {
            return e(fe).still;
          },
          get fixing() {
            return e(Gn);
          },
          onfix: Yr,
          caption: zs,
          get onsameday() {
            return e(V);
          },
          get back() {
            return e(rn);
          },
          get forward() {
            return e(Kn);
          },
          onstep: za,
          get onreveal() {
            return e(ke);
          },
          onclose: Ce
        });
      }
    };
    ae(es, (m) => {
      e(fe) && m(Is);
    });
  }
  var Ds = p(es, 2);
  {
    var Fs = (m) => {
      {
        let C = /* @__PURE__ */ W(() => Po(e(Ae)));
        ou(m, {
          get x() {
            return e(Ae).x;
          },
          get y() {
            return e(Ae).y;
          },
          get items() {
            return e(C);
          },
          onclose: dr
        });
      }
    };
    ae(Ds, (m) => {
      e(Ae) && m(Fs);
    });
  }
  var ts = p(Ds, 2);
  let _;
  var T = f(ts);
  {
    var L = (m) => {
      {
        let C = /* @__PURE__ */ W(() => e(O)?.text), V = /* @__PURE__ */ W(() => e(O)?.retries.size ? { label: "Try again", run: ue } : null);
        oc(m, {
          error: !0,
          get text() {
            return e(C);
          },
          get action() {
            return e(V);
          },
          onclose: () => x(O, null)
        });
      }
    };
    ae(T, (m) => {
      e(O) && m(L);
    });
  }
  var D = p(T, 2);
  {
    var $ = (m) => {
      var C = Ln(), V = Ge(C);
      lo(V, () => e(Y), (ke) => {
        {
          let Te = /* @__PURE__ */ W(() => e(Y)?.text), ot = /* @__PURE__ */ W(() => e(Y)?.undo ? { label: "Undo", run: e(Y).undo } : null);
          oc(ke, {
            get text() {
              return e(Te);
            },
            get action() {
              return e(ot);
            },
            onclose: () => x(Y, null)
          });
        }
      }), k(m, C);
    };
    ae(D, (m) => {
      e(Y) && m($);
    });
  }
  F(() => {
    pr = He(Xr, 1, "shell", null, pr, { bare: e(o) === "grid" }), _ = He(ts, 1, "status", null, _, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(fe) || e(Fe) && !e(ce))
    });
  }), k(t, Gr), Mt();
}
Pt(["click"]);
const Ks = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. The largest are first." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function bb(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function _b(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const wb = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, lc = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var yb = /* @__PURE__ */ A('<span class="svelte-g686va"> </span>'), xb = /* @__PURE__ */ A('<button class="svelte-g686va"> <!></button>'), kb = /* @__PURE__ */ A('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Sb = /* @__PURE__ */ A('<p class="failed svelte-g686va" role="alert"> </p>'), Mb = /* @__PURE__ */ A('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> Hidden from Claude</span>'), Eb = /* @__PURE__ */ A('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/>'), Tb = /* @__PURE__ */ A('<span class="none svelte-g686va"> </span>'), Ab = /* @__PURE__ */ A('<span class="badge svelte-g686va"> </span>'), Rb = /* @__PURE__ */ A("<button><!> <!></button>"), Pb = /* @__PURE__ */ A('<p class="svelte-g686va">Loading…</p>'), zb = /* @__PURE__ */ A('<p class="svelte-g686va"> </p>'), Cb = /* @__PURE__ */ A('<img class="large svelte-g686va" alt=""/>'), Ob = /* @__PURE__ */ A('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"></nav> <p class="svelte-g686va"> <!></p> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!>', 1);
function Lb(t, n) {
  St(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ se((() => {
    const H = new URLSearchParams(location.search).get("list");
    return Ks.find((te) => te.list === H) ?? Ks[0];
  })()), o = /* @__PURE__ */ se([]), l = /* @__PURE__ */ se(null), i = /* @__PURE__ */ se(null), c = /* @__PURE__ */ se(!1), u = /* @__PURE__ */ se(""), d = null, v = /* @__PURE__ */ se(null), h = 0, g = /* @__PURE__ */ se(
    null
    // the photo the pointer rests on, `{s, x, y}`
  ), S = 0;
  async function b(H = !1) {
    if (H && (e(c) || !e(l))) return;
    const te = H ? h : ++h;
    x(c, !0), x(u, "");
    try {
      const me = await Nt.out({ list: e(s).list, ...H ? e(l) : {} });
      if (te !== h) return;
      x(o, H ? [...e(o), ...me.photos] : me.photos), x(l, me.next), me.counts && x(i, me.counts);
    } catch (me) {
      te === h && x(u, me.message, !0);
    } finally {
      te === h && x(c, !1);
    }
  }
  function w(H) {
    history.replaceState(null, "", H === Ks[0] ? "/out" : `/out?list=${H.list}`), x(s, H), x(o, []), x(l, null), d = null, E(), scrollTo(0, 0), b();
  }
  async function M(H, te) {
    E();
    const me = H.shiftKey ? d : null, ge = me === null ? !e(o)[te].hidden : e(o)[me].hidden, Me = bb(e(o), te, me);
    d = te;
    try {
      const Ae = await Nt.hide(Me, ge);
      x(o, _b(e(o), Ae.photos, Ae.hidden)), x(i, { ...e(i), marked: Ae.marked }), x(u, "");
    } catch (Ae) {
      x(u, Ae.message, !0);
    }
  }
  function y(H, te) {
    if (H.pointerType !== "mouse" || te.hidden || !te.th) return;
    const me = H.currentTarget.getBoundingClientRect();
    clearTimeout(S), S = setTimeout(
      () => {
        const ge = me.right + 540 < document.documentElement.clientWidth;
        x(g, {
          s: te.s,
          x: ge ? me.right + 10 : Math.max(10, me.left - 530),
          y: Math.max(10, Math.min(me.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function E() {
    clearTimeout(S), x(g, null);
  }
  cn(() => (document.title = "Triaged out", b(), E)), Rt(() => {
    if (e(o), !e(v) || !e(l)) return;
    const H = new IntersectionObserver(([te]) => te.isIntersecting && b(!0), { rootMargin: "1200px" });
    return H.observe(e(v)), () => H.disconnect();
  });
  var P = Ob();
  kt("scroll", Qt, E);
  var z = Ge(P);
  Ao(z, { title: "Triaged out" });
  var O = p(z, 2), B = f(O);
  pt(B, 21, () => Ks, (H) => H.list, (H, te) => {
    var me = xb(), ge = f(me), Me = p(ge);
    {
      var Ae = (Fe) => {
        var pe = yb(), Ee = f(pe);
        F((X) => j(Ee, X), [() => gt(e(i)[e(te).list])]), k(Fe, pe);
      };
      ae(Me, (Fe) => {
        e(i) && Fe(Ae);
      });
    }
    F(() => {
      de(me, "aria-pressed", e(te) === e(s)), j(ge, e(te).title);
    }), ne("click", me, () => w(e(te))), k(H, me);
  });
  var Y = p(B, 2), U = f(Y), R = p(U);
  {
    var N = (H) => {
      var te = Gt();
      F((me) => j(te, `Another ${me ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), k(H, te);
    };
    ae(R, (H) => {
      e(s).list === "rules" && e(i)?.no_preview && H(N);
    });
  }
  var I = p(Y, 2);
  {
    var Z = (H) => {
      var te = kb();
      k(H, te);
    };
    ae(I, (H) => {
      e(s).list !== "marked" && H(Z);
    });
  }
  var q = p(I, 2);
  {
    var he = (H) => {
      var te = Sb(), me = f(te);
      F(() => j(me, `That did not work: ${e(u) ?? ""}`)), k(H, te);
    };
    ae(q, (H) => {
      e(u) && H(he);
    });
  }
  var Q = p(q, 2);
  pt(Q, 23, () => e(o), (H) => H.s, (H, te, me) => {
    var ge = Rb();
    let Me, Ae;
    var Fe = f(ge);
    {
      var pe = (ze) => {
        var Re = Mb();
        k(ze, Re);
      }, Ee = (ze) => {
        var Re = Eb();
        F(() => de(Re, "src", `/o/${e(te).s ?? ""}.webp`)), k(ze, Re);
      }, X = (ze) => {
        var Re = Tb(), Ve = f(Re);
        F(() => j(Ve, e(te).name ?? "No preview")), k(ze, Re);
      };
      ae(Fe, (ze) => {
        e(te).hidden ? ze(pe) : e(te).th ? ze(Ee, 1) : ze(X, -1);
      });
    }
    var ie = p(Fe, 2);
    {
      var Ie = (ze) => {
        var Re = Ab(), Ve = f(Re);
        F((at) => j(Ve, at), [() => lc(e(te))]), k(ze, Re);
      }, Ue = /* @__PURE__ */ W(() => lc(e(te)));
      ae(ie, (ze) => {
        e(Ue) && ze(Ie);
      });
    }
    F(
      (ze) => {
        Me = He(ge, 1, "photo svelte-g686va", null, Me, { hidden: e(te).hidden }), de(ge, "aria-pressed", e(te).hidden), de(ge, "aria-label", `${e(te).name ?? "Unnamed" ?? ""}${e(te).hidden ? ", hidden from Claude" : ""}`), de(ge, "title", e(te).name), Ae = Lt(ge, "", Ae, ze);
      },
      [
        () => ({
          "--shape": wb(e(te)),
          "background-image": e(te).hidden && e(te).th ? `url(${jl(e(te).th)})` : null
        })
      ]
    ), ne("click", ge, (ze) => M(ze, e(me))), kt("pointerenter", ge, (ze) => y(ze, e(te))), kt("pointerleave", ge, E), k(H, ge);
  });
  var J = p(Q, 2);
  {
    var G = (H) => {
      var te = Pb();
      k(H, te);
    }, ye = (H) => {
      var te = zb(), me = f(te);
      F(() => j(me, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), k(H, te);
    };
    ae(J, (H) => {
      e(c) ? H(G) : !e(o).length && !e(u) && H(ye, 1);
    });
  }
  var fe = p(J, 2);
  mn(fe, (H) => x(v, H), () => e(v));
  var ve = p(O, 2);
  {
    var ce = (H) => {
      var te = Cb();
      let me;
      F(() => {
        de(te, "src", `/o/${e(g).s ?? ""}.webp?large`), me = Lt(te, "", me, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), k(H, te);
    };
    ae(ve, (H) => {
      e(g) && H(ce);
    });
  }
  F(() => j(U, `${e(s).about ?? ""} `)), k(t, P), Mt();
}
Pt(["click"]);
var Nb = /* @__PURE__ */ A('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), Ib = /* @__PURE__ */ A('<img class="whole svelte-1v0n1ex" alt=""/>'), Db = /* @__PURE__ */ A('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Cu(t, n) {
  St(n, !0);
  let a = oe(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = oe(n, "onpress", 3, () => {
  }), s = oe(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ se(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(S, b) {
    if (S.pointerType !== "mouse") return;
    const w = S.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const M = w.right + 340 < document.documentElement.clientWidth;
        x(
          l,
          {
            s: b.s,
            x: M ? w.right + 10 : w.left - 330,
            y: Math.max(10, Math.min(w.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), x(l, null);
  }
  Rt(() => () => clearTimeout(i));
  var d = Db();
  kt("scroll", Qt, u);
  var v = Ge(d);
  pt(v, 23, () => n.faces, (S) => S.id, (S, b, w) => {
    var M = Nb();
    let y;
    var E = f(M);
    F(
      (P, z, O) => {
        de(M, "aria-pressed", P), de(M, "aria-label", `Face ${e(w) + 1}${z ?? ""}`), y = He(M, 1, "svelte-1v0n1ex", null, y, O), de(E, "src", `/f/${e(b).id ?? ""}`);
      },
      [
        () => a().has(e(b).id),
        () => a().has(e(b).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(b).id) })
      ]
    ), ne("click", M, () => r()(e(b))), kt("pointerenter", M, (P) => c(P, e(b))), kt("pointerleave", M, u), k(S, M);
  });
  var h = p(v, 2);
  {
    var g = (S) => {
      var b = Ib();
      let w;
      F(
        (M) => {
          de(b, "src", M), w = Lt(b, "", w, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Sr(e(l).s)]
      ), k(S, b);
    };
    ae(h, (S) => {
      e(l) && S(g);
    });
  }
  k(t, d), Mt();
}
Pt(["click"]);
const ic = 40;
function Fb(t) {
  return {
    likely: t.filter((n) => n.friend),
    others: t.filter((n) => !n.friend)
  };
}
const ja = (t) => t.trim().split(/\s+/).join(" ");
function jb(t, n, a, r) {
  return r.size ? { action: "name", name: ja(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: ja(t), grp: n.grp };
}
const Bb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function qb(t) {
  return Bb.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function Ou(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var Hb = /* @__PURE__ */ A('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Yb = /* @__PURE__ */ A('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Ub = /* @__PURE__ */ A('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function Wb(t, n) {
  St(n, !0);
  let a = oe(n, "busy", 3, !1), r = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ se(At(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      x(s, null), x(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      x(s, (await Nt.faces({ grp: n.group.grp })).faces, !0);
    } catch (z) {
      n.onfail(z);
    }
  }
  function i(z) {
    z.preventDefault(), ja(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(jb(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = Ub(), u = f(c);
  pt(u, 20, () => n.group.faces.slice(0, 8), (z) => z, (z, O) => {
    var B = Hb();
    F(() => de(B, "src", `/f/${O ?? ""}`)), k(z, B);
  });
  var d = p(u, 2), v = f(d), h = p(v, 2), g = p(d, 2), S = f(g), b = f(S), w = p(S, 2), M = f(w), y = p(w, 2), E = p(g, 2);
  {
    var P = (z) => {
      var O = Yb(), B = f(O), Y = f(B), U = p(B, 2);
      Cu(U, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => x(o, Ou(e(o), R.id), !0)
      }), F((R) => j(Y, R), [
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), k(z, O);
    };
    ae(E, (z) => {
      e(s) && z(P);
    });
  }
  F(
    (z, O) => {
      de(v, "aria-label", `Name of this person, in ${n.group.photos ?? ""} photos`), h.disabled = z, j(b, `${O ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), de(w, "aria-expanded", e(s) !== null), j(M, e(s) ? "Hide faces" : "See all faces"), y.disabled = a();
    },
    [
      () => a() || !ja(e(r)),
      () => gt(n.group.photos)
    ]
  ), kt("submit", d, i), ws(v, () => e(r), (z) => x(r, z)), ne("click", w, l), ne("click", y, () => n.onanswer({ action: "nobody", grp: n.group.grp })), k(t, c), Mt();
}
Pt(["click"]);
var Kb = /* @__PURE__ */ A('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Gb = /* @__PURE__ */ A('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Vb = /* @__PURE__ */ A('<p class="svelte-16n09hc">Loading…</p>'), Xb = /* @__PURE__ */ A('<p class="svelte-16n09hc"> </p>'), Zb = /* @__PURE__ */ A('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Jb = /* @__PURE__ */ A('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Qb = /* @__PURE__ */ A("<button> </button>"), $b = /* @__PURE__ */ A('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), e_ = /* @__PURE__ */ A('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), t_ = /* @__PURE__ */ A('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function n_(t, n) {
  St(n, !0);
  let a = oe(n, "busy", 3, !1), r = /* @__PURE__ */ se(null), s = /* @__PURE__ */ se(At(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ se(""), l = /* @__PURE__ */ se(""), i = /* @__PURE__ */ se(!1);
  Rt(() => {
    n.version;
    const R = n.person.id;
    let N = !0;
    return Nt.faces({ person: R }).then(
      (I) => {
        if (!N) return;
        x(r, I.faces);
        const Z = new Set(e(r).map((q) => q.id));
        x(s, new Set([...e(s)].filter((q) => Z.has(q))), !0);
      },
      (I) => N && n.onfail(I)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ W(() => qb(e(r) ?? [])), u = (R) => x(s, Ou(e(s), R.id), !0);
  async function d(R) {
    await n.onanswer(R) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function v(R) {
    R.preventDefault();
    const N = ja(e(l));
    if (!N || N === n.person.name) return x(i, !1);
    const I = n.people.find((Z) => Z.id !== n.person.id && Z.name.toLowerCase() === N.toLowerCase());
    I && !confirm(`${I.name} is already here. Make ${n.person.name} and ${I.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: N }) && x(i, !1);
  }
  function h() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const g = (R) => n.onanswer({ action: "yes", person: n.person.id, faces: R });
  var S = t_(), b = Ge(S), w = f(b);
  {
    var M = (R) => {
      var N = Kb(), I = f(N);
      Sl(I);
      var Z = p(I, 2), q = p(Z, 2);
      F(() => Z.disabled = a()), kt("submit", N, v), ws(I, () => e(l), (he) => x(l, he)), ne("click", q, () => x(i, !1)), k(R, N);
    }, y = (R) => {
      var N = Gb(), I = Ge(N), Z = f(I), q = p(I, 2), he = f(q), Q = p(q, 2), J = p(Q, 2);
      F(
        (G) => {
          j(Z, n.person.name), j(he, `See ${G ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), J.disabled = a();
        },
        [() => gt(n.person.photos)]
      ), ne("click", q, () => location.assign(`/?person=${n.person.id}`)), ne("click", Q, () => (x(l, n.person.name, !0), x(i, !0))), ne("click", J, h), k(R, N);
    };
    ae(w, (R) => {
      e(i) ? R(M) : R(y, -1);
    });
  }
  var E = p(b, 2);
  {
    var P = (R) => {
      var N = Vb();
      k(R, N);
    }, z = (R) => {
      var N = Xb(), I = f(N);
      F(() => j(I, `No faces are ${n.person.name ?? ""}’s any more.`)), k(R, N);
    }, O = (R) => {
      var N = Jb(), I = Ge(N);
      pt(I, 21, () => e(c), (he) => he.level, (he, Q) => {
        var J = Zb(), G = f(J), ye = p(G), fe = f(ye);
        F(
          (ve) => {
            j(G, `${e(Q).title ?? ""} `), j(fe, ve);
          },
          [() => gt(e(Q).faces.length)]
        ), ne("click", J, () => document.getElementById(e(Q).level)?.scrollIntoView({ behavior: "smooth" })), k(he, J);
      });
      var Z = p(I, 2), q = f(Z);
      F(() => j(q, `Press the ones that are not ${n.person.name ?? ""}.`)), k(R, N);
    };
    ae(E, (R) => {
      e(r) === null ? R(P) : e(c).length ? R(O, -1) : R(z, 1);
    });
  }
  var B = p(E, 2);
  pt(B, 17, () => e(c), (R) => R.level, (R, N) => {
    const I = /* @__PURE__ */ W(() => e(N).faces.filter((ce) => !e(s).has(ce.id)).map((ce) => ce.id));
    var Z = $b(), q = f(Z), he = f(q), Q = f(he), J = p(he, 2);
    {
      var G = (ce) => {
        var H = Qb(), te = f(H);
        F(() => {
          H.disabled = a() || !e(I).length, j(te, e(I).length < e(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), ne("click", H, () => g(e(I))), k(ce, H);
      };
      ae(J, (ce) => {
        e(N).level !== "said" && ce(G);
      });
    }
    var ye = p(q, 2), fe = f(ye), ve = p(ye, 2);
    Cu(ve, {
      get faces() {
        return e(N).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      de(Z, "id", e(N).level), j(Q, e(N).title), j(fe, e(N).about);
    }), k(R, Z);
  });
  var Y = p(B, 2);
  {
    var U = (R) => {
      var N = e_(), I = f(N), Z = f(I), q = p(I, 2), he = f(q), Q = p(q, 2), J = p(Q, 2), G = p(J, 2);
      F(
        (ye, fe) => {
          j(Z, ye), q.disabled = a(), j(he, `Not ${n.person.name ?? ""}`), J.disabled = fe;
        },
        [
          () => gt(e(s).size),
          () => a() || !ja(e(o))
        ]
      ), kt("submit", N, (ye) => {
        ye.preventDefault(), ja(e(o)) && d({
          action: "name",
          name: ja(e(o)),
          faces: [...e(s)]
        });
      }), ne("click", q, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), ws(Q, () => e(o), (ye) => x(o, ye)), ne("click", G, () => x(s, /* @__PURE__ */ new Set(), !0)), k(R, N);
    };
    ae(Y, (R) => {
      e(s).size && R(U);
    });
  }
  k(t, S), Mt();
}
Pt(["click"]);
var a_ = /* @__PURE__ */ A("<option></option>"), r_ = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert"> </p>'), s_ = /* @__PURE__ */ A('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), o_ = /* @__PURE__ */ A('<p class="svelte-1rro77u">Loading…</p>'), l_ = /* @__PURE__ */ A('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), i_ = /* @__PURE__ */ A('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), c_ = /* @__PURE__ */ A('<img alt="" draggable="false" class="svelte-1rro77u"/>'), u_ = /* @__PURE__ */ A('<span class="blank svelte-1rro77u"></span>'), d_ = /* @__PURE__ */ A('<span class="unsure svelte-1rro77u"> </span>'), f_ = /* @__PURE__ */ A('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), h_ = /* @__PURE__ */ A('<section class="named svelte-1rro77u" aria-label="Named"></section>'), v_ = /* @__PURE__ */ A("<button>Show more</button>"), g_ = /* @__PURE__ */ A("<button> </button>"), p_ = /* @__PURE__ */ A('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), m_ = /* @__PURE__ */ A('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function b_(t, n) {
  St(n, !0);
  let a = /* @__PURE__ */ se(null), r = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se(0), l = /* @__PURE__ */ se(At(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ se(At(ic)), c = /* @__PURE__ */ se(!1);
  const u = /* @__PURE__ */ W(() => e(a)?.people.find((q) => q.id === e(l)) ?? null), d = /* @__PURE__ */ W(() => Fb(e(a)?.groups ?? [])), v = /* @__PURE__ */ W(() => e(c) ? [...e(d).likely, ...e(d).others] : e(d).likely), h = (q) => x(r, q.message, !0);
  let g = 0;
  async function S() {
    clearTimeout(g);
    try {
      x(a, await Nt.people()), zc(o);
    } catch (q) {
      h(q);
    }
    e(a)?.matching && (g = setTimeout(S, 1200));
  }
  async function b(q) {
    if (e(s)) return !1;
    x(s, !0), x(r, "");
    try {
      const { person: he } = await Nt.name(q);
      return await S(), q.action === "rename" && w(he, !0), !0;
    } catch (he) {
      return h(he), !1;
    } finally {
      x(s, !1);
    }
  }
  function w(q, he = !1) {
    const Q = q ? `/people?who=${q}` : "/people";
    he ? history.replaceState(null, "", Q) : history.pushState(null, "", Q), x(l, q, !0), scrollTo(0, 0);
  }
  cn(() => (S(), () => clearTimeout(g))), Rt(() => {
    document.title = e(u) ? `${e(u).name} · People` : "People";
  });
  var M = m_();
  kt("popstate", Qt, () => x(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var y = Ge(M);
  Ao(y, { title: "People" });
  var E = p(y, 2);
  pt(E, 21, () => e(a)?.people ?? [], (q) => q.id, (q, he) => {
    var Q = a_(), J = {};
    F(() => {
      J !== (J = e(he).name) && (Q.value = (Q.__value = e(he).name) ?? "");
    }), k(q, Q);
  });
  var P = p(E, 2), z = f(P);
  {
    var O = (q) => {
      var he = r_(), Q = f(he);
      F(() => j(Q, `That did not work: ${e(r) ?? ""}`)), k(q, he);
    };
    ae(z, (q) => {
      e(r) && q(O);
    });
  }
  var B = p(z, 2);
  {
    var Y = (q) => {
      var he = s_();
      k(q, he);
    };
    ae(B, (q) => {
      e(a)?.failed && q(Y);
    });
  }
  var U = p(B, 2);
  {
    var R = (q) => {
      var he = Ln(), Q = Ge(he);
      {
        var J = (G) => {
          var ye = o_();
          k(G, ye);
        };
        ae(Q, (G) => {
          e(r) || G(J);
        });
      }
      k(q, he);
    }, N = (q) => {
      var he = l_();
      k(q, he);
    }, I = (q) => {
      var he = i_(), Q = Ge(he), J = p(Q, 2);
      lo(J, () => e(u).id, (G) => {
        n_(G, {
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
          onfail: h
        });
      }), ne("click", Q, () => w(null)), k(q, he);
    }, Z = (q) => {
      var he = p_(), Q = Ge(he);
      {
        var J = (X) => {
          var ie = h_();
          pt(ie, 21, () => e(a).people, (Ie) => Ie.id, (Ie, Ue) => {
            var ze = f_(), Re = f(ze);
            {
              var Ve = (tt) => {
                var Xe = c_();
                F(() => de(Xe, "src", `/f/${e(Ue).face ?? ""}`)), k(tt, Xe);
              }, at = (tt) => {
                var Xe = u_();
                k(tt, Xe);
              };
              ae(Re, (tt) => {
                e(Ue).face ? tt(Ve) : tt(at, -1);
              });
            }
            var $e = p(Re, 2), ft = f($e), yt = p($e, 2), De = f(yt), Qe = p(yt, 2);
            {
              var st = (tt) => {
                var Xe = d_(), je = f(Xe);
                F((mt) => j(je, `${mt ?? ""} to check`), [() => gt(e(Ue).unsure)]), k(tt, Xe);
              };
              ae(Qe, (tt) => {
                e(Ue).unsure && tt(st);
              });
            }
            F(
              (tt) => {
                j(ft, e(Ue).name), j(De, `${tt ?? ""} ${e(Ue).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e(Ue).photos)]
            ), ne("click", ze, () => w(e(Ue).id)), k(Ie, ze);
          }), k(X, ie);
        };
        ae(Q, (X) => {
          e(a).people.length && X(J);
        });
      }
      var G = p(Q, 2), ye = f(G), fe = f(ye), ve = p(ye, 2), ce = f(ve);
      {
        var H = (X) => {
          var ie = Gt("Finding more photos of the people you named…");
          k(X, ie);
        }, te = (X) => {
          var ie = Gt();
          F((Ie) => j(ie, `${Ie ?? ""} ${e(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(d).likely.length)]), k(X, ie);
        }, me = (X) => {
          var ie = Gt("Everybody you seem to know has a name.");
          k(X, ie);
        };
        ae(ce, (X) => {
          e(a).matching ? X(H) : e(d).likely.length ? X(te, 1) : X(me, -1);
        });
      }
      var ge = p(ve, 2);
      pt(ge, 17, () => e(v).slice(0, e(i)), (X) => X.grp, (X, ie) => {
        Wb(X, {
          get group() {
            return e(ie);
          },
          get busy() {
            return e(s);
          },
          onanswer: b,
          onfail: h
        });
      });
      var Me = p(ge, 2), Ae = f(Me);
      {
        var Fe = (X) => {
          var ie = v_();
          ne("click", ie, () => x(i, e(i) + ic)), k(X, ie);
        };
        ae(Ae, (X) => {
          e(v).length > e(i) && X(Fe);
        });
      }
      var pe = p(Ae, 2);
      {
        var Ee = (X) => {
          var ie = g_(), Ie = f(ie);
          F((Ue) => j(Ie, `Include ${Ue ?? ""} who look like strangers`), [() => gt(e(d).others.length)]), ne("click", ie, () => x(c, !0)), k(X, ie);
        };
        ae(pe, (X) => {
          e(d).others.length && !e(c) && X(Ee);
        });
      }
      F(() => j(fe, e(a).people.length ? "Who else is here" : "Who is here")), k(q, he);
    };
    ae(U, (q) => {
      e(a) === null ? q(R) : e(a).ready ? e(u) ? q(I, 2) : q(Z, -1) : q(N, 1);
    });
  }
  k(t, M), Mt();
}
Pt(["click"]);
Nh();
Il();
const __ = { "/add": Ov, "/people": b_, "/out": Lb };
rf(__[location.pathname] ?? mb, { target: document.getElementById("app") });
