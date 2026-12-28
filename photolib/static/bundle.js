var vo = Array.isArray, zu = Array.prototype.indexOf, Vs = Array.prototype.includes, go = Array.from, Cu = Object.defineProperty, Tr = Object.getOwnPropertyDescriptor, Ou = Object.getOwnPropertyDescriptors, sc = Object.prototype, Lu = Array.prototype, _l = Object.getPrototypeOf, Wl = Object.isExtensible;
function Nu(t) {
  return typeof t == "function";
}
const Ct = () => {
};
function Iu(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
function oc() {
  var t, e, a = new Promise((r, s) => {
    t = r, e = s;
  });
  return { promise: a, resolve: t, reject: e };
}
function wl(t, e, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    e()
  ) : (
    /** @type {V} */
    e
  ) : t;
}
function dr(t, e) {
  if (Array.isArray(t))
    return t;
  if (e === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === e) break;
  return a;
}
const mn = 2, Cr = 4, po = 8, lc = 1 << 24, Jn = 16, $n = 32, Ia = 64, Xo = 128, Qn = 512, fn = 1024, hn = 2048, ua = 4096, Rn = 8192, Bn = 16384, br = 32768, Zo = 1 << 25, Da = 65536, Xs = 1 << 17, Du = 1 << 18, jr = 1 << 19, Fu = 1 << 20, _a = 1 << 25, pr = 65536, Zs = 1 << 21, Ar = 1 << 22, Va = 1 << 23, fr = Symbol("$state"), ju = Symbol("legacy props"), Bu = Symbol(""), ic = Symbol("attributes"), Jo = Symbol("class"), Qo = Symbol("style"), $o = Symbol("text"), qs = Symbol("form reset"), ks = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), qu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function cc(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Hu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Yu(t, e, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Uu(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ku() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Wu(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Gu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Vu(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Xu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Zu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ju() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Qu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const $u = 1, ed = 2, uc = 4, td = 8, nd = 16, ad = 1, rd = 4, sd = 8, od = 16, ld = 1, id = 2, cd = 4, dc = 1, ud = 2, dn = Symbol("uninitialized"), dd = "http://www.w3.org/1999/xhtml";
function fd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function hd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function vd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function fc(t) {
  return t === this.v;
}
function gd(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function hc(t) {
  return !gd(t, this.v);
}
const pd = [];
function Gl(t, e = !1, a = !1) {
  return Hs(t, /* @__PURE__ */ new Map(), "", pd, null, a);
}
function Hs(t, e, a, r, s = null, o = !1) {
  if (typeof t == "object" && t !== null) {
    var l = e.get(t);
    if (l !== void 0) return l;
    if (t instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(t)
    );
    if (t instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(t)
    );
    if (vo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      e.set(t, i), s !== null && e.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var d = t[c];
        c in t && (i[c] = Hs(d, e, a, r, null, o));
      }
      return i;
    }
    if (_l(t) === sc) {
      i = {}, e.set(t, i), s !== null && e.set(s, i);
      for (var u of Object.keys(t))
        i[u] = Hs(
          // @ts-expect-error
          t[u],
          e,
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
      return Hs(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        e,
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
let yn = null;
function Or(t) {
  yn = t;
}
function Mt(t, e = !1, a) {
  yn = {
    p: yn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      St
    ),
    l: null
  };
}
function Et(t) {
  var e = (
    /** @type {ComponentContext} */
    yn
  ), a = e.e;
  if (a !== null) {
    e.e = null;
    for (var r of a)
      Oc(r);
  }
  return t !== void 0 && (e.x = t), e.i = !0, yn = e.p, t ?? /** @type {T} */
  {};
}
function vc() {
  return !0;
}
let cr = [];
function gc() {
  var t = cr;
  cr = [], Iu(t);
}
function la(t) {
  if (cr.length === 0 && !gs) {
    var e = cr;
    queueMicrotask(() => {
      e === cr && gc();
    });
  }
  cr.push(t);
}
function md() {
  for (; cr.length > 0; )
    gc();
}
function pc(t) {
  var e = St;
  if (e === null)
    return Pt.f |= Va, t;
  if ((e.f & br) === 0 && (e.f & Cr) === 0)
    throw t;
  Wa(t, e);
}
function Wa(t, e) {
  if (!(e !== null && (e.f & Bn) !== 0)) {
    for (; e !== null; ) {
      if ((e.f & Xo) !== 0) {
        if ((e.f & br) === 0)
          throw t;
        try {
          e.b.error(t);
          return;
        } catch (a) {
          t = a;
        }
      }
      e = e.parent;
    }
    throw t;
  }
}
const bd = -7169;
function en(t, e) {
  t.f = t.f & bd | e;
}
function yl(t) {
  (t.f & Qn) !== 0 || t.deps === null ? en(t, fn) : en(t, ua);
}
function mc(t) {
  if (t !== null)
    for (const e of t)
      (e.f & mn) === 0 || (e.f & pr) === 0 || (e.f ^= pr, mc(
        /** @type {Derived} */
        e.deps
      ));
}
function bc(t, e, a) {
  (t.f & hn) !== 0 ? e.add(t) : (t.f & ua) !== 0 && a.add(t), mc(t.deps), en(t, fn);
}
let Ns = !1;
function _d(t) {
  var e = Ns;
  try {
    return Ns = !1, [t(), Ns];
  } finally {
    Ns = e;
  }
}
function xl(t, e) {
  {
    const a = document.body;
    t.autofocus = !0, la(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Vl = !1;
function wd() {
  Vl || (Vl = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const e of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            e[qs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function yd(t, e, a, r = !0) {
  r && a();
  for (var s of e)
    t.addEventListener(s, a);
  Es(() => {
    for (var o of e)
      t.removeEventListener(o, a);
  });
}
function xa(t) {
  var e = Pt, a = St;
  ea(null), ya(null);
  try {
    return t();
  } finally {
    ea(e), ya(a);
  }
}
function xd(t, e, a, r = a) {
  t.addEventListener(e, () => xa(a));
  const s = (
    /** @type {any} */
    t[qs]
  );
  s ? t[qs] = () => {
    s(), r(!0);
  } : t[qs] = () => r(!0), wd();
}
function _c(t) {
  let e = 0, a = mr(0), r;
  return () => {
    El() && (n(a), mo(() => (e === 0 && (r = on(() => t(() => ps(a)))), e += 1, () => {
      la(() => {
        e -= 1, e === 0 && (r?.(), r = void 0, ps(a));
      });
    })));
  };
}
var kd = Da | jr;
function Sd(t, e, a, r) {
  new Md(t, e, a, r);
}
class Md {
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
  #b = _c(() => (this.#d = mr(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(e, a, r, s) {
    this.#e = e, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        St
      );
      l.b = this, l.f |= Xo, r(o);
    }, this.parent = /** @type {Effect} */
    St.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = qr(() => {
      this.#h();
    }, kd);
  }
  #m() {
    try {
      this.#o = Xn(() => this.#l(this.#e));
    } catch (e) {
      this.error(e);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(e) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(e);
    la(s), a && (this.#i = Xn(() => {
      a(
        this.#e,
        () => e,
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
  #_(e) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        vd();
        return;
      }
      a = !0, r && Qu(), this.#i !== null && vr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(e, s), r = !1;
      } catch (l) {
        Wa(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const e = this.#t.pending;
    e && (this.is_pending = !0, this.#a = Xn(() => e(this.#e)), la(() => {
      var a = this.#s = document.createDocumentFragment(), r = Oa();
      a.append(r), this.#o = this.#v(() => Xn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, vr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        kt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Xn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var e = this.#s = document.createDocumentFragment();
        Al(this.#o, e);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Xn(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          kt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(e) {
    this.is_pending = !1, e.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(e) {
    bc(e, this.#f, this.#p);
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
  #v(e) {
    var a = St, r = Pt, s = yn;
    ya(this.#r), ea(this.#r), Or(this.#r.ctx);
    try {
      return Xa.ensure(), e();
    } catch (o) {
      return pc(o), null;
    } finally {
      ya(a), ea(r), Or(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(e, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(e, a);
      return;
    }
    this.#c += e, this.#c === 0 && (this.#w(a), this.#a && vr(this.#a, () => {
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
  update_pending_count(e, a) {
    this.#k(e, a), this.#g += e, !(!this.#d || this.#u) && (this.#u = !0, la(() => {
      this.#u = !1, this.#d && Lr(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(e) {
    if (!this.#t.onerror && !this.#t.failed)
      throw e;
    kt?.is_fork ? (this.#o && kt.skip_effect(this.#o), this.#a && kt.skip_effect(this.#a), this.#i && kt.skip_effect(this.#i), kt.oncommit(() => {
      this.#S(e);
    })) : this.#S(e);
  }
  /**
   * @param {unknown} error
   */
  #S(e) {
    this.#o && (Ln(this.#o), this.#o = null), this.#a && (Ln(this.#a), this.#a = null), this.#i && (Ln(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Xn(() => {
            var i = (
              /** @type {Effect} */
              St
            );
            i.b = this, i.f |= Xo, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Wa(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    la(() => {
      var s;
      try {
        s = this.transform_error(e);
      } catch (o) {
        Wa(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Wa(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Ed(t, e, a, r) {
  const s = bs;
  var o = t.filter((g) => !g.settled), l = e.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    St
  ), c = Td(), d = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function u(g) {
    if ((i.f & Bn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (w) {
        Wa(w, i);
      }
      Js();
    }
  }
  var h = wc();
  if (a.length === 0) {
    d.then(() => u([])).finally(h);
    return;
  }
  function v() {
    Promise.all(a.map((g) => /* @__PURE__ */ Ad(g))).then(u).catch((g) => Wa(g, i)).finally(h);
  }
  d ? d.then(() => {
    c(), v(), Js();
  }) : v();
}
function Td() {
  var t = (
    /** @type {Effect} */
    St
  ), e = Pt, a = yn, r = (
    /** @type {Batch} */
    kt
  );
  return function(o = !0) {
    ya(t), ea(e), Or(a), o && (t.f & Bn) === 0 && (r?.activate(), r?.apply());
  };
}
function Js(t = !0) {
  ya(null), ea(null), Or(null), t && kt?.deactivate();
}
function wc() {
  var t = (
    /** @type {Effect} */
    St
  ), e = t.b, a = (
    /** @type {Batch} */
    kt
  ), r = !!e?.is_rendered();
  return e?.update_pending_count(1, a), a.increment(r, t), () => {
    e?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function bs(t) {
  var e = mn | hn;
  return St !== null && (St.f |= jr), {
    ctx: yn,
    deps: null,
    effects: null,
    equals: fc,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      dn
    ),
    wv: 0,
    parent: St,
    ac: null
  };
}
const us = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ad(t, e, a) {
  let r = (
    /** @type {Effect | null} */
    St
  );
  r === null && Hu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = mr(
    /** @type {V} */
    dn
  ), l = !Pt, i = /* @__PURE__ */ new Set();
  return Yd(() => {
    var c = (
      /** @type {Effect} */
      St
    ), d = oc();
    s = d.promise;
    try {
      Promise.resolve(t()).then(d.resolve, (g) => {
        g !== ks && d.reject(g);
      }).finally(Js);
    } catch (g) {
      d.reject(g), Js();
    }
    var u = (
      /** @type {Batch} */
      kt
    );
    if (l) {
      if ((c.f & br) !== 0)
        var h = wc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        u.async_deriveds.get(c)?.reject(us);
      else
        for (const g of i.values())
          g.reject(us);
      i.add(d), u.async_deriveds.set(c, d);
    }
    const v = (g, w = void 0) => {
      h?.(), i.delete(d), w !== us && (u.activate(), w ? (o.f |= Va, Lr(o, w)) : ((o.f & Va) !== 0 && (o.f ^= Va), Lr(o, g)), u.deactivate());
    };
    d.promise.then(v, (g) => v(null, g || "unknown"));
  }), Es(() => {
    for (const c of i)
      c.reject(us);
  }), new Promise((c) => {
    function d(u) {
      function h() {
        u === s ? c(o) : d(s);
      }
      u.then(h, h);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function H(t) {
  const e = /* @__PURE__ */ bs(t);
  return Fc(e), e;
}
// @__NO_SIDE_EFFECTS__
function Ss(t) {
  const e = /* @__PURE__ */ bs(t);
  return e.equals = hc, e;
}
function Rd(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var a = 0; a < e.length; a += 1)
      Ln(
        /** @type {Effect} */
        e[a]
      );
  }
}
function kl(t) {
  var e, a = St, r = t.parent;
  if (!Fa && r !== null && t.v !== dn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Bn | Rn)) !== 0)
    return fd(), t.v;
  ya(r);
  try {
    t.f &= ~pr, Rd(t), e = Hc(t);
  } finally {
    ya(a);
  }
  return e;
}
function yc(t) {
  var e = kl(t);
  if (!t.equals(e) && (t.wv = Bc(), (!kt?.is_fork || t.deps === null) && (kt !== null ? (kt.capture(t, e, !0), el?.capture(t, e, !0)) : t.v = e, t.deps === null))) {
    en(t, fn);
    return;
  }
  Fa || (ia !== null ? (El() || kt?.is_fork) && ia.set(t, e) : yl(t));
}
function Pd(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      (e.teardown || e.ac) && (e.teardown?.(), e.ac !== null && xa(() => {
        e.ac.abort(ks), e.ac = null;
      }), e.fn !== null && (e.teardown = Ct), _s(e, 0), Tl(e));
}
function xc(t) {
  if (t.effects !== null)
    for (const e of t.effects)
      e.teardown && e.fn !== null && Nr(e);
}
let Ao = null, wr = null, kt = null, el = null, ia = null, tl = null, gs = !1, Ro = !1, Mr = null, Ys = null;
var Xl = 0;
let zd = 1;
class Xa {
  id = zd++;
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
    wr === null ? Ao = wr = this : (wr.#t = this, this.#n = wr), wr = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var e = r, a = !1; e.parent !== null; ) {
        if (this.#f.has(e)) {
          a = !0;
          break;
        }
        e = e.parent;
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
  skip_effect(e) {
    this.#f.has(e) || this.#f.set(e, { d: [], m: [] }), this.#p.delete(e);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(e, a = (r) => this.schedule(r)) {
    var r = this.#f.get(e);
    if (r) {
      this.#f.delete(e);
      for (var s of r.d)
        en(s, hn), a(s);
      for (s of r.m)
        en(s, ua), a(s);
    }
    this.#p.add(e);
  }
  #m() {
    this.#e = !0, Xl++ > 1e3 && (this.#v(), Od());
    for (const c of this.#c)
      this.#u.delete(c), en(c, hn), this.schedule(c);
    for (const c of this.#u)
      en(c, ua), this.schedule(c);
    const e = this.#s;
    this.#s = [], this.apply();
    var a = Mr = [], r = [], s = Ys = [];
    for (const c of e)
      try {
        this.#y(c, a, r);
      } catch (d) {
        throw Mc(c), this.#b() || this.discard(), d;
      }
    if (kt = null, s.length > 0) {
      var o = Xa.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Mr = null, Ys = null, this.#b()) {
      this.#h(r), this.#h(a);
      for (const [c, d] of this.#f)
        Sc(c, d);
      s.length > 0 && /** @type {unknown} */
      kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), el = this, Zl(r), Zl(a), el = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      kt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((d) => !c.#s.includes(d)));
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
  #y(e, a, r) {
    e.f ^= fn;
    for (var s = e.first; s !== null; ) {
      var o = s.f, l = (o & ($n | Ia)) !== 0, i = l && (o & fn) !== 0, c = i || (o & Rn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= fn : (o & Cr) !== 0 ? a.push(s) : Ts(s) && ((o & Jn) !== 0 && this.#u.add(s), Nr(s));
        var d = s.first;
        if (d !== null) {
          s = d;
          continue;
        }
      }
      for (; s !== null; ) {
        var u = s.next;
        if (u !== null) {
          s = u;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var e = this.#n; e !== null; ) {
      if (!e.is_fork) {
        for (const [a, [, r]] of this.current)
          if (e.current.has(a) && !r)
            return e;
      }
      e = e.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(e) {
    for (const [r, s] of e.current)
      !this.previous.has(r) && e.previous.has(r) && this.previous.set(r, e.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of e.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    e.async_deriveds.clear(), this.transfer_effects(e.#c, e.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & mn) !== 0 && (r.f & (hn | ua)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & mn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ar | Jn) && !this.async_deriveds.has(l) && (this.#u.delete(l), en(l, hn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => e.discard()), e.#v(), kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(e) {
    for (var a = 0; a < e.length; a += 1)
      bc(e[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(e, a, r = !1) {
    e.v !== dn && !this.previous.has(e) && this.previous.set(e, e.v), (e.f & Va) === 0 && (this.current.set(e, [a, r]), ia?.set(e, a)), this.is_fork || (e.v = a);
  }
  activate() {
    kt = this;
  }
  deactivate() {
    kt = null, ia = null;
  }
  flush() {
    try {
      Ro = !0, kt = this, this.#m();
    } finally {
      Xl = 0, tl = null, Mr = null, Ys = null, Ro = !1, kt = null, ia = null, hr.clear();
    }
  }
  discard() {
    for (const e of this.#r) e(this);
    this.#r.clear();
    for (const e of this.async_deriveds.values())
      e.reject(us);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(e) {
    this.#g.push(e);
  }
  #w() {
    for (let h = Ao; h !== null; h = h.#t) {
      var e = h.id < this.id, a = [];
      for (const [v, [g, w]] of this.current) {
        if (h.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (e && g !== r)
            h.current.set(v, [g, w]);
          else
            continue;
        }
        a.push(v);
      }
      if (e)
        for (const [v, g] of this.async_deriveds) {
          const w = h.async_deriveds.get(v);
          w && g.promise.then(w.resolve).catch(w.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          e && h.discard();
        else if (a.length > 0) {
          if (e)
            for (const v of this.#p)
              h.unskip_effect(v, (g) => {
                (g.f & (Jn | Ar)) !== 0 ? h.schedule(g) : h.#h([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            kc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var d = [...h.current].filter(([v, g]) => {
            const w = this.current.get(v);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (d.length > 0)
            for (const v of this.#g)
              (v.f & (Bn | Rn | Xs)) === 0 && Sl(v, d, i) && ((v.f & (Ar | Jn)) !== 0 ? (en(v, hn), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var u of h.#s)
              h.#y(u, [], []);
            h.#s = [];
          }
          h.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(e, a) {
    if (this.#o += 1, e) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(e, a) {
    if (this.#o -= 1, e) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, la(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(e, a) {
    for (const r of e)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    e.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(e) {
    this.#l.add(e);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(e) {
    this.#r.add(e);
  }
  settled() {
    return (this.#i ??= oc()).promise;
  }
  static ensure() {
    if (kt === null) {
      const e = kt = new Xa();
      !Ro && !gs && la(() => {
        e.#e || e.flush();
      });
    }
    return kt;
  }
  apply() {
    {
      ia = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(e) {
    if (tl = e, e.b?.is_pending && (e.f & (Cr | po | lc)) !== 0 && (e.f & br) === 0) {
      e.b.defer_effect(e);
      return;
    }
    for (var a = e; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Mr !== null && a === St && (Pt === null || (Pt.f & mn) === 0))
        return;
      if ((r & (Ia | $n)) !== 0) {
        if ((r & fn) === 0)
          return;
        a.f ^= fn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var e = this.#n, a = this.#t;
      e === null ? Ao = a : e.#t = a, a === null ? wr = e : a.#n = e, this.linked = !1;
    }
  }
}
function Cd(t) {
  var e = gs;
  gs = !0;
  try {
    for (var a; ; ) {
      if (md(), kt === null)
        return (
          /** @type {T} */
          a
        );
      kt.flush();
    }
  } finally {
    gs = e;
  }
}
function Od() {
  try {
    Gu();
  } catch (t) {
    Wa(t, tl);
  }
}
let Ta = null;
function Zl(t) {
  var e = t.length;
  if (e !== 0) {
    for (var a = 0; a < e; ) {
      var r = t[a++];
      if ((r.f & (Bn | Rn)) === 0 && Ts(r) && (Ta = /* @__PURE__ */ new Set(), Nr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Nc(r), Ta?.size > 0)) {
        hr.clear();
        for (const s of Ta) {
          if ((s.f & (Bn | Rn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Ta.has(l) && (Ta.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Bn | Rn)) === 0 && Nr(c);
          }
        }
        Ta.clear();
      }
    }
    Ta = null;
  }
}
function kc(t, e, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & mn) !== 0 ? kc(
        /** @type {Derived} */
        s,
        e,
        a,
        r
      ) : (o & (Ar | Jn)) !== 0 && (o & hn) === 0 && Sl(s, e, r) && (en(s, hn), Ml(
        /** @type {Effect} */
        s
      ));
    }
}
function Sl(t, e, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Vs.call(e, s))
        return !0;
      if ((s.f & mn) !== 0 && Sl(
        /** @type {Derived} */
        s,
        e,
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
function Ml(t) {
  kt.schedule(t);
}
function Sc(t, e) {
  if (!((t.f & $n) !== 0 && (t.f & fn) !== 0)) {
    (t.f & hn) !== 0 ? e.d.push(t) : (t.f & ua) !== 0 && e.m.push(t), en(t, fn);
    for (var a = t.first; a !== null; )
      Sc(a, e), a = a.next;
  }
}
function Mc(t) {
  en(t, fn);
  for (var e = t.first; e !== null; )
    Mc(e), e = e.next;
}
let Qs = /* @__PURE__ */ new Set();
const hr = /* @__PURE__ */ new Map();
let Ec = !1;
function mr(t, e) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: fc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function ae(t, e) {
  const a = mr(t);
  return Fc(a), a;
}
// @__NO_SIDE_EFFECTS__
function Ld(t, e = !1, a = !0) {
  const r = mr(t);
  return e || (r.equals = hc), r;
}
function y(t, e, a = !1) {
  Pt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ca || (Pt.f & Xs) !== 0) && vc() && (Pt.f & (mn | Jn | Ar | Xs)) !== 0 && (wa === null || !wa.has(t)) && Ju();
  let r = a ? Tt(e) : e;
  return Lr(t, r, Ys);
}
function Lr(t, e, a = null) {
  if (!t.equals(e)) {
    hr.set(t, Fa ? e : t.v);
    var r = Xa.ensure();
    if (r.capture(t, e), (t.f & mn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & hn) !== 0 && kl(s), ia === null && yl(s);
    }
    t.wv = Bc(), Ac(t, hn, a), St !== null && (St.f & fn) !== 0 && (St.f & ($n | Ia)) === 0 && (Gn === null ? Wd([t]) : Gn.push(t)), !r.is_fork && Qs.size > 0 && !Ec && Nd();
  }
  return e;
}
function Nd() {
  Ec = !1;
  for (const t of Qs) {
    (t.f & fn) !== 0 && en(t, ua);
    let e;
    try {
      e = Ts(t);
    } catch {
      e = !0;
    }
    e && Nr(t);
  }
  Qs.clear();
}
function Tc(t, e = 1) {
  var a = n(t), r = e === 1 ? a++ : a--;
  return y(t, a), r;
}
function ps(t) {
  y(t, t.v + 1);
}
function Ac(t, e, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & hn) === 0;
      if (c && en(l, e), (i & Xs) !== 0)
        Qs.add(
          /** @type {Effect} */
          l
        );
      else if ((i & mn) !== 0) {
        var d = (
          /** @type {Derived} */
          l
        );
        ia?.delete(d), (i & pr) === 0 && (i & Qn && (St === null || (St.f & Zs) === 0) && (l.f |= pr), Ac(d, ua, a));
      } else if (c) {
        var u = (
          /** @type {Effect} */
          l
        );
        (i & Jn) !== 0 && Ta !== null && Ta.add(u), a !== null ? a.push(u) : Ml(u);
      }
    }
}
function Tt(t) {
  if (typeof t != "object" || t === null || fr in t)
    return t;
  const e = _l(t);
  if (e !== sc && e !== Lu)
    return t;
  var a = /* @__PURE__ */ new Map(), r = vo(t), s = /* @__PURE__ */ ae(0), o = gr, l = (i) => {
    if (gr === o)
      return i();
    var c = Pt, d = gr;
    ea(null), $l(o);
    var u = i();
    return ea(c), $l(d), u;
  };
  return r && a.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && Xu();
        var u = a.get(c);
        return u === void 0 ? l(() => {
          var h = /* @__PURE__ */ ae(d.value);
          return a.set(c, h), h;
        }) : y(u, d.value, !0), !0;
      },
      deleteProperty(i, c) {
        var d = a.get(c);
        if (d === void 0) {
          if (c in i) {
            const u = l(() => /* @__PURE__ */ ae(dn));
            a.set(c, u), ps(s);
          }
        } else
          y(d, dn), ps(s);
        return !0;
      },
      get(i, c, d) {
        if (c === fr)
          return t;
        var u = a.get(c), h = c in i;
        if (u === void 0 && (!h || Tr(i, c)?.writable) && (u = l(() => {
          var g = Tt(h ? i[c] : dn), w = /* @__PURE__ */ ae(g);
          return w;
        }), a.set(c, u)), u !== void 0) {
          var v = n(u);
          return v === dn ? void 0 : v;
        }
        return Reflect.get(i, c, d);
      },
      getOwnPropertyDescriptor(i, c) {
        var d = Reflect.getOwnPropertyDescriptor(i, c);
        if (d && "value" in d) {
          var u = a.get(c);
          u && (d.value = n(u));
        } else if (d === void 0) {
          var h = a.get(c), v = h?.v;
          if (h !== void 0 && v !== dn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return d;
      },
      has(i, c) {
        if (c === fr)
          return !0;
        var d = a.get(c), u = d !== void 0 && d.v !== dn || Reflect.has(i, c);
        if (d !== void 0 || St !== null && (!u || Tr(i, c)?.writable)) {
          d === void 0 && (d = l(() => {
            var v = u ? Tt(i[c]) : dn, g = /* @__PURE__ */ ae(v);
            return g;
          }), a.set(c, d));
          var h = n(d);
          if (h === dn)
            return !1;
        }
        return u;
      },
      set(i, c, d, u) {
        var h = a.get(c), v = c in i;
        if (r && c === "length")
          for (var g = d; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var w = a.get(g + "");
            w !== void 0 ? y(w, dn) : g in i && (w = l(() => /* @__PURE__ */ ae(dn)), a.set(g + "", w));
          }
        if (h === void 0)
          (!v || Tr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ ae(void 0)), y(h, Tt(d)), a.set(c, h));
        else {
          v = h.v !== dn;
          var m = l(() => Tt(d));
          y(h, m);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(u, d), !v) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && y(k, S + 1);
          }
          ps(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = a.get(h);
          return v === void 0 || v.v !== dn;
        });
        for (var [d, u] of a)
          u.v !== dn && !(d in i) && c.push(d);
        return c;
      },
      setPrototypeOf() {
        Zu();
      }
    }
  );
}
function Jl(t) {
  try {
    if (t !== null && typeof t == "object" && fr in t)
      return t[fr];
  } catch {
  }
  return t;
}
function Id(t, e) {
  return Object.is(Jl(t), Jl(e));
}
var an, Rc, Pc, zc;
function Dd() {
  if (an === void 0) {
    an = window, Rc = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype, a = Text.prototype;
    Pc = Tr(e, "firstChild").get, zc = Tr(e, "nextSibling").get, Wl(t) && (t[Jo] = void 0, t[ic] = null, t[Qo] = void 0, t.__e = void 0), Wl(a) && (a[$o] = void 0);
  }
}
function Oa(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function Aa(t) {
  return (
    /** @type {TemplateNode | null} */
    Pc.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function Ms(t) {
  return (
    /** @type {TemplateNode | null} */
    zc.call(t)
  );
}
function f(t, e) {
  return /* @__PURE__ */ Aa(t);
}
function We(t, e = !1) {
  {
    var a = /* @__PURE__ */ Aa(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Ms(a) : a;
  }
}
function p(t, e = 1, a = !1) {
  let r = t;
  for (; e--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Ms(r);
  return r;
}
function Fd(t) {
  t.textContent = "";
}
function Cc() {
  return !1;
}
function jd(t, e, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Bd(t) {
  St === null && (Pt === null && Wu(), Ku()), Fa && Uu();
}
function qd(t, e) {
  var a = e.last;
  a === null ? e.last = e.first = t : (a.next = t, t.prev = a, e.last = t);
}
function ja(t, e) {
  var a = St;
  a !== null && (a.f & Rn) !== 0 && (t |= Rn);
  var r = {
    ctx: yn,
    deps: null,
    nodes: null,
    f: t | hn | Qn,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  kt?.register_created_effect(r);
  var s = r;
  if ((t & Cr) !== 0)
    Mr !== null ? Mr.push(r) : Xa.ensure().schedule(r);
  else if (e !== null) {
    try {
      Nr(r);
    } catch (l) {
      throw Ln(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & jr) === 0 && (s = s.first, (t & Jn) !== 0 && (t & Da) !== 0 && s !== null && (s.f |= Da));
  }
  if (s !== null && (s.parent = a, a !== null && qd(s, a), Pt !== null && (Pt.f & mn) !== 0 && (t & Ia) === 0)) {
    var o = (
      /** @type {Derived} */
      Pt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function El() {
  return Pt !== null && !ca;
}
function Es(t) {
  const e = ja(po, null);
  return en(e, fn), e.teardown = t, e;
}
function zt(t) {
  Bd();
  var e = (
    /** @type {Effect} */
    St.f
  ), a = !Pt && (e & $n) !== 0 && yn !== null && !yn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      yn
    );
    (r.e ??= []).push(t);
  } else
    return Oc(t);
}
function Oc(t) {
  return ja(Cr | Fu, t);
}
function Hd(t) {
  Xa.ensure();
  const e = ja(Ia | jr, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? vr(e, () => {
      Ln(e), r(void 0);
    }) : (Ln(e), r(void 0));
  });
}
function Br(t) {
  return ja(Cr, t);
}
function Yd(t) {
  return ja(Ar | jr, t);
}
function mo(t, e = 0) {
  return ja(po | e, t);
}
function B(t, e = [], a = [], r = []) {
  Ed(r, e, a, (s) => {
    ja(po, () => {
      t(...s.map(n));
    });
  });
}
function qr(t, e = 0) {
  var a = ja(Jn | e, t);
  return a;
}
function Xn(t) {
  return ja($n | jr, t);
}
function Lc(t) {
  var e = t.teardown;
  if (e !== null) {
    const a = Fa, r = Pt;
    Ql(!0), ea(null);
    try {
      e.call(null);
    } finally {
      Ql(a), ea(r);
    }
  }
}
function Tl(t, e = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && xa(() => {
      s.abort(ks);
    });
    var r = a.next;
    (a.f & Ia) !== 0 ? a.parent = null : Ln(a, e), a = r;
  }
}
function Ud(t) {
  for (var e = t.first; e !== null; ) {
    var a = e.next;
    (e.f & $n) === 0 && Ln(e), e = a;
  }
}
function Ln(t, e = !0) {
  var a = !1;
  (e || (t.f & Du) !== 0) && t.nodes !== null && t.nodes.end !== null && (Kd(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= Zo, Tl(t, e && !a), _s(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Lc(t), t.f ^= Zo, t.f |= Bn;
  var s = t.parent;
  s !== null && s.first !== null && Nc(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Kd(t, e) {
  for (; t !== null; ) {
    var a = t === e ? null : /* @__PURE__ */ Ms(t);
    t.remove(), t = a;
  }
}
function Nc(t) {
  var e = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), e !== null && (e.first === t && (e.first = r), e.last === t && (e.last = a));
}
function vr(t, e, a = !0) {
  var r = [];
  Ic(t, r, !0);
  var s = () => {
    a && Ln(t), e && e();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Ic(t, e, a) {
  if ((t.f & Rn) === 0) {
    t.f ^= Rn;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && e.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ia) === 0) {
        var l = (s.f & Da) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & $n) !== 0 && (t.f & Jn) !== 0;
        Ic(s, e, l ? a : !1);
      }
      s = o;
    }
  }
}
function $s(t) {
  Dc(t, !0);
}
function Dc(t, e) {
  if ((t.f & Rn) !== 0) {
    t.f ^= Rn, (t.f & fn) === 0 && (en(t, hn), Xa.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & Da) !== 0 || (a.f & $n) !== 0;
      Dc(a, s ? e : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || e) && l.in();
  }
}
function Al(t, e) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Ms(a);
      e.append(a), a = s;
    }
}
let Us = !1, Fa = !1;
function Ql(t) {
  Fa = t;
}
let Pt = null, ca = !1;
function ea(t) {
  Pt = t;
}
let St = null;
function ya(t) {
  St = t;
}
let wa = null;
function Fc(t) {
  Pt !== null && (wa ??= /* @__PURE__ */ new Set()).add(t);
}
let On = null, Fn = 0, Gn = null;
function Wd(t) {
  Gn = t;
}
let jc = 1, ur = 0, gr = ur;
function $l(t) {
  gr = t;
}
function Bc() {
  return ++jc;
}
function Ts(t) {
  var e = t.f;
  if ((e & hn) !== 0)
    return !0;
  if (e & mn && (t.f &= ~pr), (e & ua) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ts(
        /** @type {Derived} */
        o
      ) && yc(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (e & Qn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ia === null && en(t, fn);
  }
  return !1;
}
function qc(t, e, a = !0) {
  var r = t.reactions;
  if (r !== null && !(wa !== null && wa.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & mn) !== 0 ? qc(
        /** @type {Derived} */
        o,
        e,
        !1
      ) : e === o && (a ? en(o, hn) : (o.f & fn) !== 0 && en(o, ua), Ml(
        /** @type {Effect} */
        o
      ));
    }
}
function Hc(t) {
  var e = On, a = Fn, r = Gn, s = Pt, o = wa, l = yn, i = ca, c = gr, d = t.f;
  On = /** @type {null | Value[]} */
  null, Fn = 0, Gn = null, Pt = (d & ($n | Ia)) === 0 ? t : null, wa = null, Or(t.ctx), ca = !1, gr = ++ur, t.ac !== null && (xa(() => {
    t.ac.abort(ks);
  }), t.ac = null);
  try {
    t.f |= Zs;
    var u = (
      /** @type {Function} */
      t.fn
    ), h = u();
    t.f |= br;
    var v = t.deps, g = kt?.is_fork;
    if (On !== null) {
      var w;
      if (g || _s(t, Fn), v !== null && Fn > 0)
        for (v.length = Fn + On.length, w = 0; w < On.length; w++)
          v[Fn + w] = On[w];
      else
        t.deps = v = On;
      if (El() && (t.f & Qn) !== 0)
        for (w = Fn; w < v.length; w++)
          (v[w].reactions ??= []).push(t);
    } else !g && v !== null && Fn < v.length && (_s(t, Fn), v.length = Fn);
    if (vc() && Gn !== null && !ca && v !== null && (t.f & (mn | ua | hn)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Gn.length; w++)
        qc(
          Gn[w],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (ur++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = ur;
      if (e !== null)
        for (const m of e)
          m.rv = ur;
      Gn !== null && (r === null ? r = Gn : r.push(.../** @type {Source[]} */
      Gn));
    }
    return (t.f & Va) !== 0 && (t.f ^= Va), h;
  } catch (m) {
    return pc(m);
  } finally {
    t.f ^= Zs, On = e, Fn = a, Gn = r, Pt = s, wa = o, Or(l), ca = i, gr = c;
  }
}
function Gd(t, e) {
  let a = e.reactions;
  if (a !== null) {
    var r = zu.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = e.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (e.f & mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (On === null || !Vs.call(On, e))) {
    var o = (
      /** @type {Derived} */
      e
    );
    (o.f & Qn) !== 0 && (o.f ^= Qn, o.f &= ~pr), o.v !== dn && yl(o), o.ac !== null && xa(() => {
      o.ac.abort(ks), o.ac = null, en(o, hn);
    }), Pd(o), _s(o, 0);
  }
}
function _s(t, e) {
  var a = t.deps;
  if (a !== null)
    for (var r = e; r < a.length; r++)
      Gd(t, a[r]);
}
function Nr(t) {
  var e = t.f;
  if ((e & Bn) === 0) {
    en(t, fn);
    var a = St, r = Us;
    St = t, Us = (e & ($n | Ia)) === 0;
    try {
      (e & (Jn | lc)) !== 0 ? Ud(t) : Tl(t), Lc(t);
      var s = Hc(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = jc;
      var o;
    } finally {
      Us = r, St = a;
    }
  }
}
async function Za() {
  await Promise.resolve(), Cd();
}
function n(t) {
  var e = t.f, a = (e & mn) !== 0;
  if (Pt !== null && !ca) {
    var r = St !== null && (St.f & Bn) !== 0;
    if (!r && (wa === null || !wa.has(t))) {
      var s = Pt.deps;
      if ((Pt.f & Zs) !== 0)
        t.rv < ur && (t.rv = ur, On === null && s !== null && s[Fn] === t ? Fn++ : On === null ? On = [t] : On.push(t));
      else {
        Pt.deps ??= [], Vs.call(Pt.deps, t) || Pt.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Pt] : Vs.call(o, Pt) || o.push(Pt);
      }
    }
  }
  if (Fa && hr.has(t))
    return hr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (Fa) {
      var i = l.v;
      return ((l.f & fn) === 0 && l.reactions !== null || Uc(l)) && (i = kl(l)), hr.set(l, i), i;
    }
    var c = (l.f & Qn) === 0 && !ca && Pt !== null && (Us || (Pt.f & Qn) !== 0), d = (l.f & br) === 0;
    Ts(l) && (c && (l.f |= Qn), yc(l)), c && !d && (xc(l), Yc(l));
  }
  if (ia?.has(t))
    return ia.get(t);
  if ((t.f & Va) !== 0)
    throw t.v;
  return t.v;
}
function Yc(t) {
  if (t.f |= Qn, t.deps !== null)
    for (const e of t.deps)
      (e.reactions ??= []).push(t), (e.f & mn) !== 0 && (e.f & Qn) === 0 && (xc(
        /** @type {Derived} */
        e
      ), Yc(
        /** @type {Derived} */
        e
      ));
}
function Uc(t) {
  if (t.v === dn) return !0;
  if (t.deps === null) return !1;
  for (const e of t.deps)
    if (hr.has(e) || (e.f & mn) !== 0 && Uc(
      /** @type {Derived} */
      e
    ))
      return !0;
  return !1;
}
function on(t) {
  var e = ca;
  try {
    return ca = !0, t();
  } finally {
    ca = e;
  }
}
const Vd = ["touchstart", "touchmove"];
function Xd(t) {
  return Vd.includes(t);
}
const ds = Symbol("events"), Kc = /* @__PURE__ */ new Set(), nl = /* @__PURE__ */ new Set();
function Wc(t, e, a, r = {}) {
  function s(o) {
    if (r.capture || al.call(e, o), !o.cancelBubble)
      return xa(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? la(() => {
    e.addEventListener(t, s, r);
  }) : e.addEventListener(t, s, r), s;
}
function Zd(t, e, a, r = {}) {
  var s = Wc(e, t, a, r);
  return () => {
    t.removeEventListener(e, s, r);
  };
}
function At(t, e, a, r, s) {
  var o = { capture: r, passive: s }, l = Wc(t, e, a, o);
  (e === document.body || // @ts-ignore
  e === window || // @ts-ignore
  e === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  e instanceof HTMLMediaElement) && Es(() => {
    e.removeEventListener(t, l, o);
  });
}
function Z(t, e, a) {
  (e[ds] ??= {})[t] = a;
}
function Ot(t) {
  for (var e = 0; e < t.length; e++)
    Kc.add(t[e]);
  for (var a of nl)
    a(t);
}
let ei = null;
function al(t) {
  var e = this, a = (
    /** @type {Node} */
    e.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  ei = t;
  var l = 0, i = ei === t && t[ds];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t[ds] = e;
      return;
    }
    var d = s.indexOf(e);
    if (d === -1)
      return;
    c <= d && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== e) {
    Cu(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var u = Pt, h = St;
    ea(null), ya(null);
    try {
      for (var v, g = []; o !== null && o !== e; ) {
        try {
          var w = o[ds]?.[r];
          w != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && w.call(o, t);
        } catch (m) {
          v ? g.push(m) : v = m;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let m of g)
          queueMicrotask(() => {
            throw m;
          });
        throw v;
      }
    } finally {
      t[ds] = e, delete t.currentTarget, ea(u), ya(h);
    }
  }
}
const Jd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function Qd(t) {
  return (
    /** @type {string} */
    Jd?.createHTML(t) ?? t
  );
}
function Gc(t) {
  var e = jd("template");
  return e.innerHTML = Qd(t.replaceAll("<!>", "<!---->")), e.content;
}
function Ir(t, e) {
  var a = (
    /** @type {Effect} */
    St
  );
  a.nodes === null && (a.nodes = { start: t, end: e, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(t, e) {
  var a = (e & dc) !== 0, r = (e & ud) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Gc(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Aa(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Rc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ir(i, c);
    } else
      Ir(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function $d(t, e, a = "svg") {
  var r = !t.startsWith("<!>"), s = (e & dc) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Gc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Aa(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Aa(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Aa(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Aa(c);
    }
    var d = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Aa(d)
      ), h = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Ir(u, h);
    } else
      Ir(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function Nn(t, e) {
  return /* @__PURE__ */ $d(t, e, "svg");
}
function tn(t = "") {
  {
    var e = Oa(t + "");
    return Ir(e, e), e;
  }
}
function jn() {
  var t = document.createDocumentFragment(), e = document.createComment(""), a = Oa();
  return t.append(e, a), Ir(e, a), t;
}
function x(t, e) {
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
let rl = !0;
function j(t, e) {
  var a = e == null ? "" : typeof e == "object" ? `${e}` : e;
  a !== /** @type {any} */
  (t[$o] ??= t.nodeValue) && (t[$o] = a, t.nodeValue = `${a}`);
}
function ef(t, e) {
  return tf(t, e);
}
const Is = /* @__PURE__ */ new Map();
function tf(t, { target: e, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Dd();
  var c = void 0, d = Hd(() => {
    var u = a ?? e.appendChild(Oa());
    Sd(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (g) => {
        Mt({});
        var w = (
          /** @type {ComponentContext} */
          yn
        );
        o && (w.c = o), s && (r.$$events = s), rl = l, c = t(g, r) || {}, rl = !0, Et();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var w = 0; w < g.length; w++) {
        var m = g[w];
        if (!h.has(m)) {
          h.add(m);
          var b = Xd(m);
          for (const T of [e, document]) {
            var k = Is.get(T);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Is.set(T, k));
            var S = k.get(m);
            S === void 0 ? (T.addEventListener(m, al, { passive: b }), k.set(m, 1)) : k.set(m, S + 1);
          }
        }
      }
    };
    return v(go(Kc)), nl.add(v), () => {
      for (var g of h)
        for (const b of [e, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Is.get(b)
          ), m = (
            /** @type {number} */
            w.get(g)
          );
          --m == 0 ? (b.removeEventListener(g, al), w.delete(g), w.size === 0 && Is.delete(b)) : w.set(g, m);
        }
      nl.delete(v), u !== a && u.parentNode?.removeChild(u);
    };
  });
  return nf.set(c, d), c;
}
let nf = /* @__PURE__ */ new WeakMap();
class bo {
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
  constructor(e, a = !0) {
    this.anchor = e, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (e) => {
    if (this.#e.has(e)) {
      var a = (
        /** @type {Key} */
        this.#e.get(e)
      ), r = this.#n.get(a);
      if (r)
        $s(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && ($s(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === e)
          break;
        const i = this.#t.get(l);
        i && (Ln(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var d = document.createDocumentFragment();
            Al(l, d), d.append(Oa()), this.#t.set(o, { effect: l, fragment: d });
          } else
            Ln(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), vr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (e) => {
    this.#e.delete(e);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (Ln(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(e, a) {
    var r = (
      /** @type {Batch} */
      kt
    ), s = Cc();
    if (a && !this.#n.has(e) && !this.#t.has(e))
      if (s) {
        var o = document.createDocumentFragment(), l = Oa();
        o.append(l), this.#t.set(e, {
          effect: Xn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          e,
          Xn(() => a(this.anchor))
        );
    if (this.#e.set(r, e), s) {
      for (const [i, c] of this.#n)
        i === e ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === e ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function $(t, e, a = !1) {
  var r = new bo(t), s = a ? Da : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  qr(() => {
    var l = !1;
    e((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const af = Symbol("NaN");
function eo(t, e, a) {
  var r = new bo(t);
  qr(() => {
    var s = e();
    s !== s && (s = /** @type {any} */
    af), r.ensure(s, a);
  });
}
function oa(t, e) {
  return e;
}
function rf(t, e, a) {
  for (var r = [], s = e.length, o, l = e.length, i = 0; i < s; i++) {
    let h = e[i];
    vr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            sl(t, go(o.done)), v.delete(o), v.size === 0 && (t.outrogroups = null);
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
      var d = (
        /** @type {Element} */
        a
      ), u = (
        /** @type {Element} */
        d.parentNode
      );
      Fd(u), u.append(d), t.items.clear();
    }
    sl(t, e, !c);
  } else
    o = {
      pending: new Set(e),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function sl(t, e, a = !0) {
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
  for (var s = 0; s < e.length; s++) {
    var o = e[s];
    if (r?.has(o)) {
      o.f |= _a;
      const l = document.createDocumentFragment();
      Al(o, l);
    } else
      Ln(e[s], a);
  }
}
var ti;
function pt(t, e, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (e & uc) !== 0;
  if (c) {
    var d = (
      /** @type {Element} */
      t
    );
    l = d.appendChild(Oa());
  }
  var u = null, h = /* @__PURE__ */ Ss(() => {
    var T = a();
    return (
      /** @type {V[]} */
      vo(T) ? T : T == null ? [] : go(T)
    );
  }), v, g = /* @__PURE__ */ new Map(), w = !0;
  function m(T) {
    (S.effect.f & Bn) === 0 && (S.pending.delete(T), S.fallback = u, sf(S, v, l, e, r), u !== null && (v.length === 0 ? (u.f & _a) === 0 ? $s(u) : (u.f ^= _a, fs(u, null, l)) : vr(u, () => {
      u = null;
    })));
  }
  function b(T) {
    S.pending.delete(T);
  }
  var k = qr(() => {
    v = /** @type {V[]} */
    n(h);
    for (var T = v.length, P = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      kt
    ), F = Cc(), U = 0; U < T; U += 1) {
      var C = v[U], O = r(C, U), M = w ? null : i.get(O);
      M ? (M.v && Lr(M.v, C), M.i && Lr(M.i, U), F && z.unskip_effect(M.e)) : (M = of(
        i,
        w ? l : ti ??= Oa(),
        C,
        O,
        U,
        s,
        e,
        a
      ), w || (M.e.f |= _a), i.set(O, M)), P.add(O);
    }
    if (T === 0 && o && !u && (w ? u = Xn(() => o(l)) : (u = Xn(() => o(ti ??= Oa())), u.f |= _a)), T > P.size && Yu(), !w)
      if (g.set(z, P), F) {
        for (const [I, N] of i)
          P.has(I) || z.skip_effect(N.e);
        z.oncommit(m), z.ondiscard(b);
      } else
        m(z);
    n(h);
  }), S = { effect: k, items: i, pending: g, outrogroups: null, fallback: u };
  w = !1;
}
function os(t) {
  for (; t !== null && (t.f & $n) === 0; )
    t = t.next;
  return t;
}
function sf(t, e, a, r, s) {
  var o = (r & td) !== 0, l = e.length, i = t.items, c = os(t.effect.first), d, u = null, h, v = [], g = [], w, m, b, k;
  if (o)
    for (k = 0; k < l; k += 1)
      w = e[k], m = s(w, k), b = /** @type {EachItem} */
      i.get(m).e, (b.f & _a) === 0 && (b.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(b));
  for (k = 0; k < l; k += 1) {
    if (w = e[k], m = s(w, k), b = /** @type {EachItem} */
    i.get(m).e, t.outrogroups !== null)
      for (const M of t.outrogroups)
        M.pending.delete(b), M.done.delete(b);
    if ((b.f & Rn) !== 0 && ($s(b), o && (b.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & _a) !== 0)
      if (b.f ^= _a, b === c)
        fs(b, null, a);
      else {
        var S = u ? u.next : c;
        b === t.effect.last && (t.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), Ha(t, u, b), Ha(t, b, S), fs(b, S, a), u = b, v = [], g = [], c = os(u.next);
        continue;
      }
    if (b !== c) {
      if (d !== void 0 && d.has(b)) {
        if (v.length < g.length) {
          var T = g[0], P;
          u = T.prev;
          var z = v[0], F = v[v.length - 1];
          for (P = 0; P < v.length; P += 1)
            fs(v[P], T, a);
          for (P = 0; P < g.length; P += 1)
            d.delete(g[P]);
          Ha(t, z.prev, F.next), Ha(t, u, z), Ha(t, F, T), c = T, u = F, k -= 1, v = [], g = [];
        } else
          d.delete(b), fs(b, c, a), Ha(t, b.prev, b.next), Ha(t, b, u === null ? t.effect.first : u.next), Ha(t, u, b), u = b;
        continue;
      }
      for (v = [], g = []; c !== null && c !== b; )
        (d ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = os(c.next);
      if (c === null)
        continue;
    }
    (b.f & _a) === 0 && v.push(b), u = b, c = os(b.next);
  }
  if (t.outrogroups !== null) {
    for (const M of t.outrogroups)
      M.pending.size === 0 && (sl(t, go(M.done)), t.outrogroups?.delete(M));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || d !== void 0) {
    var U = [];
    if (d !== void 0)
      for (b of d)
        (b.f & Rn) === 0 && U.push(b);
    for (; c !== null; )
      (c.f & Rn) === 0 && c !== t.fallback && U.push(c), c = os(c.next);
    var C = U.length;
    if (C > 0) {
      var O = (r & uc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < C; k += 1)
          U[k].nodes?.a?.measure();
        for (k = 0; k < C; k += 1)
          U[k].nodes?.a?.fix();
      }
      rf(t, U, O);
    }
  }
  o && la(() => {
    if (h !== void 0)
      for (b of h)
        b.nodes?.a?.apply();
  });
}
function of(t, e, a, r, s, o, l, i) {
  var c = (l & $u) !== 0 ? (l & nd) === 0 ? /* @__PURE__ */ Ld(a, !1, !1) : mr(a) : null, d = (l & ed) !== 0 ? mr(s) : null;
  return {
    v: c,
    i: d,
    e: Xn(() => (o(e, c ?? a, d ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function fs(t, e, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = e && (e.f & _a) === 0 ? (
      /** @type {EffectNodes} */
      e.nodes.start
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
function Ha(t, e, a) {
  e === null ? t.effect.first = a : e.next = a, a === null ? t.effect.last = e : a.prev = e;
}
function As(t, e, ...a) {
  var r = new bo(t);
  qr(() => {
    const s = e() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Da);
}
function lf(t, e, a) {
  var r = new bo(t);
  qr(() => {
    var s = e() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Da);
}
const cf = () => performance.now(), Ra = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => cf(),
  tasks: /* @__PURE__ */ new Set()
};
function Vc() {
  const t = Ra.now();
  Ra.tasks.forEach((e) => {
    e.c(t) || (Ra.tasks.delete(e), e.f());
  }), Ra.tasks.size !== 0 && Ra.tick(Vc);
}
function uf(t) {
  let e;
  return Ra.tasks.size === 0 && Ra.tick(Vc), {
    promise: new Promise((a) => {
      Ra.tasks.add(e = { c: t, f: a });
    }),
    abort() {
      Ra.tasks.delete(e);
    }
  };
}
function Ds(t, e) {
  xa(() => {
    t.dispatchEvent(new CustomEvent(e));
  });
}
function df(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const e = t.split("-");
  return e.length === 1 ? e[0] : e[0] + e.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function ni(t) {
  const e = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = df(s.trim());
    e[l] = o.trim();
  }
  return e;
}
const ff = (t) => t;
function hf(t, e, a) {
  var r = (
    /** @type {Effect} */
    St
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
        const d = e()(this.element, { from: o, to: l }, a?.());
        i = to(
          this.element,
          d,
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
        var { position: d, width: u, height: h } = getComputedStyle(t);
        if (d !== "absolute" && d !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = u, v.height = h;
          var g = t.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var w = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${w}` : w;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var d = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        d.position = c.position, d.width = c.width, d.height = c.height, d.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function da(t, e, a, r) {
  var s = (t & ld) !== 0, o = (t & id) !== 0, l = s && o, i = (t & cd) !== 0, c = l ? "both" : s ? "in" : "out", d, u = e.inert, h = e.style.overflow, v, g;
  function w() {
    return xa(() => d ??= a()(e, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (e.inert = u, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = to(
        e,
        w(),
        g,
        1,
        () => {
          Ds(e, "introstart");
        },
        () => {
          Ds(e, "introend"), v?.abort(), v = d = void 0, e.style.overflow = h;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), d = void 0;
        return;
      }
      e.inert = !0, g = to(
        e,
        w(),
        v,
        0,
        () => {
          Ds(e, "outrostart");
        },
        () => {
          Ds(e, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, b = (
    /** @type {Effect & { nodes: EffectNodes }} */
    St
  );
  if ((b.nodes.t ??= []).push(m), s && rl) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        b.parent
      ); S && (S.f & Da) !== 0; )
        for (; (S = S.parent) && (S.f & Jn) === 0; )
          ;
      k = !S || (S.f & br) !== 0;
    }
    k && Br(() => {
      on(() => m.in());
    });
  }
}
function to(t, e, a, r, s, o) {
  var l = r === 1;
  if (Nu(e)) {
    var i, c = !1;
    return la(() => {
      if (!c) {
        var k = e({ direction: l ? "in" : "out" });
        i = to(t, k, a, r, s, o);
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
  if (a?.deactivate(), !e?.duration && !e?.delay)
    return s(), o(), {
      abort: Ct,
      deactivate: Ct,
      reset: Ct,
      t: () => r
    };
  const { delay: d = 0, css: u, tick: h, easing: v = ff } = e;
  var g = [];
  if (l && a === void 0 && (h && h(0, 1), u)) {
    var w = ni(u(0, 1));
    g.push(w, w);
  }
  var m = () => 1 - r, b = t.animate(g, { duration: d, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, T = (
      /** @type {number} */
      e.duration * Math.abs(S)
    ), P = [];
    if (T > 0) {
      var z = !1;
      if (u)
        for (var F = Math.ceil(T / 16.666666666666668), U = 0; U <= F; U += 1) {
          var C = k + S * v(U / F), O = ni(u(C, 1 - C));
          P.push(O), z ||= O.overflow === "hidden";
        }
      z && (t.style.overflow = "hidden"), m = () => {
        var M = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return k + S * v(M / T);
      }, h && uf(() => {
        if (b.playState !== "running") return !1;
        var M = m();
        return h(M, 1 - M), !0;
      });
    }
    b = t.animate(P, { duration: T, fill: "forwards" }), b.onfinish = () => {
      m = () => r, h?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = Ct);
    },
    deactivate: () => {
      o = Ct;
    },
    reset: () => {
      r === 0 && h?.(1, 0);
    },
    t: () => m()
  };
}
function cn(t, e, a) {
  Br(() => {
    var r = on(() => e(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Xc(t) {
  var e, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (e = 0; e < s; e++) t[e] && (a = Xc(t[e])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function vf() {
  for (var t, e, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (e = Xc(t)) && (r && (r += " "), r += e);
  return r;
}
function _o(t) {
  return typeof t == "object" ? vf(t) : t ?? "";
}
const ai = [...` 	
\r\f \v\uFEFF`];
function gf(t, e, a) {
  var r = t == null ? "" : "" + t;
  if (e && (r = r ? r + " " + e : e), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ai.includes(r[l - 1])) && (i === r.length || ai.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function ri(t, e = !1) {
  var a = e ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function pf(t, e) {
  if (e) {
    var a = "", r, s;
    return Array.isArray(e) ? (r = e[0], s = e[1]) : r = e, r && (a += ri(r)), s && (a += ri(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function He(t, e, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[Jo]
  );
  if (l !== a || l === void 0) {
    var i = gf(a, r, o);
    i == null ? t.removeAttribute("class") : e ? t.className = i : t.setAttribute("class", i), t[Jo] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var d = !!o[c];
      (s == null || d !== !!s[c]) && t.classList.toggle(c, d);
    }
  return o;
}
function Po(t, e = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    e[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function It(t, e, a, r) {
  var s = (
    /** @type {any} */
    t[Qo]
  );
  if (s !== e) {
    var o = pf(e, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[Qo] = e;
  } else r && (Array.isArray(r) ? (Po(t, a?.[0], r[0]), Po(t, a?.[1], r[1], "important")) : Po(t, a, r));
  return r;
}
function hs(t, e, a = !1) {
  if (t.multiple) {
    if (e == null)
      return;
    if (!vo(e))
      return hd();
    for (var r of t.options)
      r.selected = e.includes(si(r));
    return;
  }
  for (r of t.options) {
    var s = si(r);
    if (Id(s, e)) {
      r.selected = !0;
      return;
    }
  }
  (!a || e !== void 0) && (t.selectedIndex = -1);
}
function Fs(t) {
  var e = new MutationObserver(() => {
    "__value" in t && hs(t, t.__value);
  });
  e.observe(t, {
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
    e.disconnect();
  });
}
function si(t) {
  return "__value" in t ? t.__value : t.value;
}
const mf = Symbol("is custom element"), bf = Symbol("is html"), _f = qu ? "progress" : "PROGRESS";
function Pa(t, e) {
  var a = Rl(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  e ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === e && (e !== 0 || t.nodeName !== _f) || (t.value = e ?? "");
}
function wf(t, e) {
  var a = Rl(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  e ?? void 0) && (t.checked = e);
}
function ce(t, e, a, r) {
  var s = Rl(t);
  s[e] !== (s[e] = a) && (e === "loading" && (t[Bu] = a), a == null ? t.removeAttribute(e) : typeof a != "string" && yf(t).includes(e) ? t[e] = a : t.setAttribute(e, a));
}
function Rl(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[ic] ??= {
      [mf]: t.nodeName.includes("-"),
      [bf]: t.namespaceURI === dd
    }
  );
}
var oi = /* @__PURE__ */ new Map();
function yf(t) {
  var e = t.getAttribute("is") || t.nodeName, a = oi.get(e);
  if (a) return a;
  oi.set(e, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Ou(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = _l(s);
  }
  return a;
}
function ws(t, e, a = e) {
  var r = /* @__PURE__ */ new WeakSet();
  xd(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = zo(t) ? Co(o) : o, a(o), kt !== null && r.add(kt), await Za(), o !== (o = e())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var d = t.value.length;
        l === i && i === c && d > c ? (t.selectionStart = d, t.selectionEnd = d) : (t.selectionStart = l, t.selectionEnd = Math.min(i, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  on(e) == null && t.value && (a(zo(t) ? Co(t.value) : t.value), kt !== null && r.add(kt)), mo(() => {
    var s = e();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        kt
      );
      if (r.has(o))
        return;
    }
    zo(t) && s === Co(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function zo(t) {
  var e = t.type;
  return e === "number" || e === "range";
}
function Co(t) {
  return t === "" ? null : +t;
}
class Pl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(e) {
    this.#t = e;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(e, a) {
    var r = this.#e.get(e) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(e, r), this.#l().observe(e, this.#t), () => {
      var s = this.#e.get(e);
      s.delete(a), s.size === 0 && (this.#e.delete(e), this.#n.unobserve(e));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (e) => {
        for (var a of e) {
          Pl.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var xf = /* @__PURE__ */ new Pl({
  box: "border-box"
});
function Ja(t, e, a) {
  var r = xf.observe(t, () => a(t[e]));
  Br(() => (on(() => a(t[e])), r));
}
function Oo(t, e) {
  return t === e || t?.[fr] === e;
}
function Mn(t = {}, e, a, r) {
  var s = (
    /** @type {ComponentContext} */
    yn.r
  ), o = (
    /** @type {Effect} */
    St
  );
  return Br(() => {
    var l, i;
    return mo(() => {
      l = i, i = [], on(() => {
        Oo(a(...i), t) || (e(t, ...i), l && Oo(a(...l), t) && e(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Zo; )
        c = c.parent;
      const d = () => {
        i && Oo(a(...i), t) && e(null, ...i);
      }, u = c.teardown;
      c.teardown = () => {
        d(), u?.();
      };
    };
  }), t;
}
function kf(t, e, a = e) {
  var r = t === "x", s = () => xa(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  mo(() => {
    var d = e();
    c ? c = !1 : !o && d != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, d), l = setTimeout(i, 100));
  }), Br(s), Es(() => {
    removeEventListener("scroll", s);
  });
}
function Zc(t, e) {
  yd(window, ["resize"], () => xa(() => e(window[t])));
}
function re(t, e, a, r) {
  var s = !0, o = (a & sd) !== 0, l = (a & od) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), u = () => l && s ? (d ??= /* @__PURE__ */ bs(
    /** @type {() => V} */
    r
  ), n(d)) : (c && (c = !1, i = l ? on(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let h;
  if (o) {
    var v = fr in t || ju in t;
    h = Tr(t, e)?.set ?? (v && e in t ? (P) => t[e] = P : void 0);
  }
  var g, w = !1;
  o ? [g, w] = _d(() => (
    /** @type {V} */
    t[e]
  )) : g = /** @type {V} */
  t[e], g === void 0 && r !== void 0 && (g = u(), h && (Vu(), h(g)));
  var m;
  if (m = () => {
    var P = (
      /** @type {V} */
      t[e]
    );
    return P === void 0 ? u() : (c = !0, P);
  }, (a & rd) === 0)
    return m;
  if (h) {
    var b = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, z) {
        return arguments.length > 0 ? ((!z || b || w) && h(z ? m() : P), P) : m();
      })
    );
  }
  var k = !1, S = ((a & ad) !== 0 ? bs : Ss)(() => (k = !1, m()));
  o && n(S);
  var T = (
    /** @type {Effect} */
    St
  );
  return (
    /** @type {() => V} */
    (function(P, z) {
      if (arguments.length > 0) {
        const F = z ? n(S) : o ? Tt(P) : P;
        return y(S, F), k = !0, i !== void 0 && (i = F), P;
      }
      return Fa && k || (T.f & Bn) !== 0 ? S.v : n(S);
    })
  );
}
function bn(t) {
  yn === null && cc(), zt(() => {
    const e = on(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function Sf(t) {
  yn === null && cc(), bn(() => () => on(t));
}
const Mf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Mf);
function Ef(t) {
  const e = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) e.append(r, String(o));
      else
        e.set(r, String(s));
  const a = e.toString();
  return a ? "?" + a : "";
}
async function Kn(t, e = {}) {
  const a = await fetch(t + Ef(e));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const r = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  }
  return a.json();
}
async function Ya(t, e) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(e)
  });
  if (a.status === 204) return null;
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function li(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Bt = {
  // --- reads
  photos: (t) => Kn("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Kn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => Kn("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, e) => Kn("/api/triage/counts", { ...li(t), at: e }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Kn("/api/triage/files"),
  screen: (t, e = {}) => Kn("/api/triage/screen", { name: t, ...e }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => Kn("/api/triage/tree", { path: t }),
  page: (t, e, a = 500) => Kn("/api/triage/page", { ...li(t), limit: a, ...e || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Kn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, e) => Ya("/api/triage/rules/add", { ...t, at: e }),
  deleteRule: (t) => Ya("/api/triage/rules/delete", { id: t }),
  moveRule: (t, e) => Ya("/api/triage/rules/move", { id: t, at: e }),
  override: (t, e) => Ya("/api/triage/override", { sha256: t, decision: e }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Kn("/api/people"),
  faces: (t) => Kn("/api/people/faces", t),
  name: (t) => Ya("/api/people", t),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Ya("/api/stack", t),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const e = await fetch("/logout", { method: "POST" });
      if (!e.ok) throw new Error(`/logout ${e.status}`);
      location.replace("/login");
    } catch (e) {
      throw t.classList.remove("leaving"), e;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Ya("/api/reveal", { id: t }),
  revealOrigin: (t) => Ya("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), e = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return e;
  },
  rebuildStatus: () => Kn("/api/triage/rebuild")
};
function Tf() {
  let t = 0, e = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= e ? { stale: !0, value: void 0 } : (e = s, { stale: !1, value: o });
  };
}
function Jc(t, e) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), e);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const ii = ["B", "KB", "MB", "GB", "TB"];
function qn(t) {
  let e = Number(t) || 0, a = 0;
  for (; e >= 1e3 && a < ii.length - 1; )
    e /= 1e3, a++;
  return `${e < 10 && a > 0 ? e.toFixed(2) : Math.round(e).toLocaleString()} ${ii[a]}`;
}
function gt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Af, Rf] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function La(t, e = "long") {
  return (e === "long" ? Af : Rf).format(wo(t));
}
const Pf = new Intl.DateTimeFormat(void 0, { month: "long" }), zl = new Intl.DateTimeFormat(void 0, { month: "short" }), zf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Qc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function wo(t) {
  const [e, a, r] = t.split("-").map(Number);
  return new Date(e, a - 1, r);
}
function Cf(t) {
  return t ? { name: zl.format(wo(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Of(t, e) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = wo(t);
  return {
    month: zl.format(a),
    year: e ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Qc.format(a)
  };
}
function Lf(t, e, a) {
  if (!t) return [["No date", ""]];
  const r = wo(t), s = t.slice(0, 4), o = zf.format(r), l = Qc.format(r);
  return e && a >= 164 ? [[(a >= 202 ? Pf : zl).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, e ? s : l]];
}
const Cl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], $c = "photos.days";
function Nf() {
  const t = localStorage.getItem($c);
  return Cl.some(({ value: e }) => e === t) ? t : "above";
}
function If(t) {
  return localStorage.setItem($c, t), t;
}
async function Ma(t, e) {
  let a;
  try {
    a = await fetch(`/api/import${t}`, e === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const ci = 2e3, Vn = {
  status: () => Ma(""),
  drives: () => Ma("/drives"),
  shots: () => Ma("/shots"),
  pick: () => Ma("/pick", {}),
  scan: (t) => Ma("/scan", t === void 0 ? {} : { source: t }),
  add: () => Ma("/add", {}),
  stop: () => Ma("/stop", {}),
  drop: () => Ma("/drop", {}),
  choose: async (t, e) => {
    for (let a = 0; a < e.length; a += ci)
      await Ma("/choose", { [t]: e.slice(a, a + ci) });
  }
}, ol = (t) => `/api/import/t/${t.s}.webp`, Df = (t) => `/api/import/p/${t.s}.webp`, Ff = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, no = (t) => Ff[t.hint], eu = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", ll = (t) => t ? La(t) : "No reliable date";
function jf(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const e = Math.round(t / 60);
  return e < 60 ? `about ${e} min left` : `about ${Math.floor(e / 60)} h ${e % 60} min left`;
}
function yo(t, e = 46) {
  if (t.length <= e) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= e; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const il = (t, e, a = e + "s") => `${gt(t)} ${t === 1 ? e : a}`, cl = (t, e) => [t && il(t, "photo"), e && il(e, "video")].filter(Boolean).join(" and "), ul = "http://www.w3.org/2000/svg", or = {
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
}, za = {
  ...or,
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
}, Bf = [
  { dark: "tint", light: "tintLight", base: or },
  { dark: "sheet", light: "sheetLight", base: za },
  { dark: "control", light: "controlLight", base: za },
  { dark: "ink", light: "inkLight", base: za },
  { dark: "tally", light: "tallyLight", base: za },
  { dark: "tallyInk", light: "tallyInkLight", base: za }
], dl = /* @__PURE__ */ new Set();
let Zn = { ...za };
function qf() {
  return Zn;
}
function Lo(t) {
  Zn = Uf(t), Ol();
  for (const e of dl) e(Zn);
  return Zn;
}
function Hf(t) {
  return dl.add(t), () => dl.delete(t);
}
function vs(t, e) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : e;
}
function Yf(t, e) {
  return !t || typeof t != "object" ? { ...e } : {
    r: pn(vs(t.r, e.r), 0, 255),
    g: pn(vs(t.g, e.g), 0, 255),
    b: pn(vs(t.b, e.b), 0, 255),
    a: pn(vs(t.a, e.a), 0, 1)
  };
}
function Uf(t) {
  const e = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(za))
    typeof s == "boolean" ? a[r] = e[r] === void 0 ? s : !!e[r] : typeof s == "object" ? a[r] = Yf(e[r], s) : a[r] = vs(e[r], s);
  return a;
}
function Wn({ r: t, g: e, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(e)}, ${Math.round(a)}, ${$t(r, 3)})`;
}
function $t(t, e = 2) {
  const a = 10 ** e;
  return Math.round(t * a) / a;
}
function ui(t, e) {
  const a = 0.4 + pn(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - pn(e, 0, 100) / 100) };
}
function di(t, e) {
  const a = (t - Math.PI / 4 + e.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? pn(e.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(e.glareFactor, 0) / 100;
  return pn(o ** (0.1 + pn(e.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Kf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Wf(t, e, a) {
  const r = pn(a.shapeRoundness, 2, 7), s = t / 2, o = e / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, d = 8, u = [];
  for (let g = 0; g <= d; g++) {
    const w = g / d * (Math.PI / 2);
    u.push([l * Math.cos(w) ** (2 / r), l * Math.sin(w) ** (2 / r)]);
  }
  const h = [], v = (g, w, m, b) => {
    let k = Math.atan2(g, -w);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(b, m);
    S < 0 && (S += Math.PI * 2);
    const T = $t(di(S, a), 3);
    h.push(`rgba(255, 255, 255, ${T}) ${$t(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, w, m] of Kf)
    for (let b = 0; b <= d; b++) {
      const [k, S] = u[m ? d - b : b];
      v(g * (i + k), w * (c + S), g * k ** (r - 1), -w * S ** (r - 1));
    }
  return h.push(`rgba(255, 255, 255, ${$t(di(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function Ol() {
  const t = Zn, e = document.documentElement.style, a = ui(t.refFresnelRange, t.refFresnelHardness), r = ui(t.glareRange, t.glareHardness);
  e.setProperty("--glass-blur", `${$t(t.blurRadius)}px`), e.setProperty("--glass-saturate", `${$t(Math.max(t.saturation, 0))}%`), e.setProperty("--glass-tint-dark", Wn(t.tint)), e.setProperty("--glass-tint-light", Wn(t.tintLight)), e.setProperty("--glass-tint-sheet-dark", Wn(t.sheet)), e.setProperty("--glass-tint-sheet-light", Wn(t.sheetLight)), e.setProperty("--glass-ctl-dark", Wn(t.control)), e.setProperty("--glass-ctl-light", Wn(t.controlLight)), e.setProperty("--glass-text-dark", Wn(t.ink)), e.setProperty("--glass-text-light", Wn(t.inkLight)), e.setProperty("--glass-tint-tally-dark", Wn(t.tally)), e.setProperty("--glass-tint-tally-light", Wn(t.tallyLight)), e.setProperty("--glass-text-tally-dark", Wn(t.tallyInk)), e.setProperty("--glass-text-tally-light", Wn(t.tallyInkLight)), e.setProperty("--glass-tally-h", `${$t(Math.max(t.tallyHeight, 0))}px`), e.setProperty("--header-top", `${$t(Math.max(t.headerTop, 0))}px`), e.setProperty("--header-side", `${$t(Math.max(t.headerSide, 0))}px`), e.setProperty("--page-top", `${$t(Math.max(t.pageTop, 0))}px`), e.setProperty(
    "--glass-shadow-geometry",
    `${$t(t.shadowX)}px ${$t(-t.shadowY)}px ${$t(t.shadowExpand)}px`
  ), e.setProperty(
    "--glass-shadow-alpha",
    String($t(pn(t.shadowFactor, 0, 100) / 100, 3))
  ), e.setProperty("--glass-radius", `${$t(t.shapeRadius, 1)}px`), e.setProperty("--glass-roundness", String($t(Math.log2(pn(t.shapeRoundness, 2, 7)), 3))), e.setProperty("--glass-fresnel-w", `${$t(a.width)}px`), e.setProperty("--glass-fresnel-blur", `${$t(a.blur)}px`), e.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${$t(pn(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), e.setProperty("--glass-glare-w", `${$t(r.width)}px`), e.setProperty("--glass-glare-blur", `${$t(r.blur)}px`);
}
function pn(t, e, a) {
  return t < e ? e : t > a ? a : t;
}
function Gf(t, e, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(e) - r + s, c = Math.max(l, 0), d = Math.max(i, 0), u = o === 2 ? Math.hypot(c, d) : (c ** o + d ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + u - s;
}
const Vf = 0.75;
function Xf(t, e, a) {
  const r = t / 2, s = e / 2, o = pn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, e) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, e) / 2.5)), c = Math.max(1.0001, a.refFactor), d = (v, g) => Gf(v - r, g - s, r, s, l, o), u = 256, h = new Float32Array(u + 1);
  for (let v = 0; v <= u; v++) {
    const g = 1 - v / u, w = Math.asin(pn(g * g, 0, 1)), m = Math.asin(pn(Math.sin(w) / c, 0, 1));
    h[v] = Math.tan(w - m) * i;
  }
  return (v, g) => {
    const w = Math.max(-d(v, g), Vf);
    if (w >= i) return null;
    const m = h[Math.round(w / i * u)];
    if (m === 0) return null;
    const b = 0.75, k = d(v + b, g) - d(v - b, g), S = d(v, g + b) - d(v, g - b), T = Math.hypot(k, S);
    if (T === 0) return null;
    const P = -m / T;
    return { dx: k * P, dy: S * P };
  };
}
function Zf(t, e, a, r) {
  const s = Math.round(t * a), o = Math.round(e * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), d = c.data, u = s * o, h = new Float32Array(u), v = new Float32Array(u);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let b = 0; b < s; b++) {
      const k = r((b + 0.5) / a, (m + 0.5) / a);
      if (!k) continue;
      const S = m * s + b;
      h[S] = k.dx, v[S] = k.dy;
      const T = Math.hypot(k.dx, k.dy);
      T > g && (g = T);
    }
  const w = g > 0 ? 127 / g : 0;
  for (let m = 0; m < u; m++) {
    const b = m * 4;
    d[b] = 128 + pn(Math.round(h[m] * w), -127, 127), d[b + 1] = 128 + pn(Math.round(v[m] * w), -127, 127), d[b + 2] = 128, d[b + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const No = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Io(t, e, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${$t(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${e}" result="${a}"/>`;
}
const Jf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let yr = null, Qf = 0;
function $f() {
  if (yr) return yr;
  const t = document.createElementNS(ul, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), yr = document.createElementNS(ul, "defs"), t.appendChild(yr), document.body.appendChild(t), yr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Jf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, yr;
}
function un(t) {
  const e = `glass-refract-${++Qf}`, a = document.createElementNS(ul, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), $f().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let d = null, u = "";
  const h = matchMedia("(pointer: coarse)").matches;
  function v() {
    t.style.setProperty("--glass-pre", Zn.blurEdge ? "" : u), t.style.setProperty("--glass-post", Zn.blurEdge ? u : "");
  }
  function g() {
    const z = getComputedStyle(t), F = z.borderTopLeftRadius, U = Number.parseFloat(z.getPropertyValue("--glass-roundness"));
    return {
      ...Zn,
      shapeRadius: F.endsWith("px") ? Number.parseFloat(F) : Zn.shapeRadius,
      shapeRoundness: U ? 2 ** U : Zn.shapeRoundness
    };
  }
  function w() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", Wf(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const z = g(), F = Zf(r, s, o, Xf(r, s, z)), U = z.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${F.url}" result="map"/>` + Io(F.scale * (1 + U), No[0], "r") + Io(F.scale, No[1], "g") + Io(F.scale * (1 - U), No[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${e}-${++l}`, u = `url(#${a.id})`, v();
    const C = getComputedStyle(t).backdropFilter.includes("url(");
    C || (u = "", v()), t.classList.toggle("bends", C), d = c.map((O) => Zn[O]).join(" ");
  }
  function b() {
    h || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const k = new ResizeObserver(([z]) => {
    const F = z.borderBoxSize?.[0], U = F ? { w: Math.round(F.inlineSize), h: Math.round(F.blockSize) } : { w: Math.round(z.contentRect.width), h: Math.round(z.contentRect.height) };
    U.w === r && U.h === s || (r = U.w, s = U.h, w(), b());
  });
  k.observe(t);
  let S = null;
  function T() {
    S?.removeEventListener("change", T), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", T), b();
  }
  T();
  const P = Hf(() => {
    w(), c.map((z) => Zn[z]).join(" ") !== d ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), k.disconnect(), S.removeEventListener("change", T), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var eh = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), th = /* @__PURE__ */ E("<section><!> <!></section>");
function Ll(t, e) {
  let a = re(e, "title", 3, ""), r = re(e, "middle", 3, !1);
  var s = th();
  let o;
  var l = f(s);
  {
    var i = (d) => {
      var u = eh(), h = f(u);
      B(() => j(h, a())), x(d, u);
    };
    $(l, (d) => {
      a() && d(i);
    });
  }
  var c = p(l, 2);
  As(c, () => e.children), cn(s, (d) => un?.(d)), B(() => o = He(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), x(t, s);
}
var nh = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), ah = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), rh = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), sh = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), oh = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), lh = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ih = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), ch = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), uh = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), dh = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function fh(t, e) {
  Mt(e, !0);
  const a = (i) => {
    var c = nh(), d = f(c);
    B(
      (u) => {
        ce(c, "title", e.batch.source), j(d, u);
      },
      [() => yo(e.batch.source)]
    ), x(i, c);
  }, r = /* @__PURE__ */ H(() => e.batch.summary), s = /* @__PURE__ */ H(() => Object.values(n(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ H(() => Object.keys(n(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ H(() => [
    [
      "Added",
      cl(n(r).photos, n(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(r).bytes && qn(n(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(r).discarded && gt(n(r).discarded)
    ],
    [
      "Already in the library",
      n(r).library && gt(n(r).library)
    ],
    [
      "Turned down before",
      n(r).turned_down && gt(n(r).turned_down)
    ],
    [
      "Repeats of another here",
      n(r).repeats && gt(n(r).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && gt(n(s))
    ]
  ].filter((i) => i[1]));
  Ll(t, {
    middle: !0,
    children: (i, c) => {
      var d = dh(), u = We(d);
      let h;
      var v = p(f(u));
      {
        var g = (C) => {
          var O = ah();
          x(C, O);
        }, w = (C) => {
          var O = rh();
          x(C, O);
        };
        $(v, (C) => {
          n(r).complete ? C(g) : C(w, -1);
        });
      }
      var m = p(u, 2);
      {
        var b = (C) => {
          var O = sh(), M = p(We(O), 2), I = p(f(M));
          a(I), x(C, O);
        }, k = (C) => {
          var O = oh(), M = p(We(O), 2), I = f(M);
          a(I), x(C, O);
        }, S = (C) => {
          var O = ch(), M = p(We(O), 2), I = f(M), N = p(I);
          a(N);
          var K = p(N), D = p(M, 2), ue = f(D);
          pt(ue, 17, () => n(r).problems, (W) => W.name + W.why, (W, ke) => {
            var fe = lh(), he = f(fe), ne = f(he), le = p(he, 2), ye = f(le);
            B(() => {
              j(ne, n(ke).name), j(ye, n(ke).why);
            }), x(W, fe);
          });
          var te = p(ue, 2);
          {
            var ee = (W) => {
              var ke = ih(), fe = f(ke);
              B((he) => j(fe, `and ${he ?? ""} more`), [
                () => gt(n(r).problem_count - n(r).problems.length)
              ]), x(W, ke);
            };
            $(te, (W) => {
              n(r).problem_count > n(r).problems.length && W(ee);
            });
          }
          B(
            (W) => {
              j(I, `${W ?? ""} in `), j(K, ` ${n(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => il(n(r).problem_count, "file")]
          ), x(C, O);
        };
        $(m, (C) => {
          n(r).complete ? C(b) : n(r).checked ? C(S, -1) : C(k, 1);
        });
      }
      var T = p(m, 2);
      pt(T, 21, () => n(l), ([C, O]) => C, (C, O) => {
        var M = /* @__PURE__ */ H(() => dr(n(O), 2));
        let I = () => n(M)[0], N = () => n(M)[1];
        var K = uh(), D = f(K), ue = f(D), te = p(D), ee = f(te);
        B(() => {
          j(ue, I()), j(ee, N());
        }), x(C, K);
      });
      var P = p(T, 2), z = f(P), F = p(z, 2), U = f(F);
      B(() => {
        h = He(u, 0, "mark svelte-7wjaef", null, h, { bad: !n(r).complete }), j(U, n(r).photos || n(r).videos ? "See them in the library" : "Go to the library");
      }), Z("click", z, function(...C) {
        e.onread?.apply(this, C);
      }), Z("click", F, () => {
        e.onread(), location.assign("/");
      }), x(i, d);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ot(["click"]);
const hh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Nl(t) {
  const e = (
    /** @type {HTMLElement} */
    t.target
  ), a = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (e instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = e.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = ls(s), l = o.indexOf(e);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, d] = hh[t.key] ?? [];
    if (!c) return;
    const u = e.closest("[data-row]");
    if (u && c === "x") i = ls(u)[ls(u).indexOf(e) + d];
    else if (u) {
      const h = ls(u);
      i = o[o.indexOf(d > 0 ? h[h.length - 1] : h[0]) + d];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + d];
    else {
      const h = [...a.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + d], g = v ? ls(v) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function ls(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function ao(t, { duration: e = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function ro(t, { duration: e = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : e,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var vh = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), gh = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function tu(t, e) {
  Mt(e, !0);
  let a = re(e, "items", 19, () => []), r = re(e, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ae(null), o = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(0);
  zt(() => {
    y(o, Math.max(8, Math.min(e.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(e.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), bn(() => {
    const u = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && u?.focus({ preventScroll: !0 });
    };
  });
  function i(u) {
    r()(), u.run();
  }
  var c = gh();
  At("pointerdown", an, (u) => n(s) && !n(s).contains(u.target) && r()()), At("scroll", an, () => r()()), At("blur", an, () => r()()), At("keydown", an, (u) => (u.key === "Escape" || u.key === "Tab") && r()());
  let d;
  pt(c, 21, a, (u) => u.label, (u, h) => {
    var v = vh(), g = f(v), w = f(g);
    B(() => j(w, n(h).label)), Z("click", v, () => i(n(h))), x(u, v);
  }), Mn(c, (u) => y(s, u), () => n(s)), cn(c, (u) => un?.(u)), B(() => d = It(c, "", d, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...u) {
    Nl?.apply(this, u);
  }), Z("contextmenu", c, (u) => u.preventDefault()), da(1, c, () => ao, () => ({ duration: 140 })), da(2, c, () => ao, () => ({ duration: 90 })), x(t, c), Et();
}
Ot(["keydown", "contextmenu", "click"]);
var ph = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), mh = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Do(t, e) {
  Mt(e, !0);
  let a = re(e, "no", 3, "Keep reviewing"), r = re(e, "lasting", 3, !1), s = /* @__PURE__ */ ae(void 0);
  zt(() => {
    n(s).showModal(), n(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = mh(), l = f(o), i = f(l), c = f(i), d = p(i, 2);
  As(d, () => e.children);
  var u = p(d, 2), h = f(u);
  {
    var v = (b) => {
      var k = ph(), S = f(k);
      B(() => j(S, a())), Z("click", k, function(...T) {
        e.onno?.apply(this, T);
      }), x(b, k);
    };
    $(h, (b) => {
      a() && b(v);
    });
  }
  var g = p(h, 2);
  let w;
  var m = f(g);
  cn(o, (b) => un?.(b)), Mn(o, (b) => y(s, b), () => n(s)), B(() => {
    ce(o, "aria-label", e.title), j(c, e.title), w = He(g, 1, "menu svelte-boz1c", null, w, { go: !r(), lasting: r() }), j(m, e.yes);
  }), At("cancel", o, (b) => {
    b.preventDefault(), e.onno();
  }), Z("click", o, (b) => b.target === n(s) && e.onno()), Z("keydown", o, (b) => b.stopPropagation()), Z("click", g, function(...b) {
    e.onyes?.apply(this, b);
  }), x(t, o), Et();
}
Ot(["click", "keydown"]);
const ar = 236, bh = 300, Er = 6, Ks = 8, fl = 12, _h = 42, fi = 58, nu = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function au(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    e.has(a.g) || e.set(a.g, { g: a.g, day: eu(a), items: [], twins: [] });
    const s = e.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...e.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function wh(t, e) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = hi(a, s, r, e)), s = [];
  }, l = au(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((u) => u.day === i), d = c.flatMap((u) => u.items.flatMap((h) => h.index ?? []));
    a.push({ day: i, top: r, height: fi, indices: d }), r += fi;
    for (const u of c) {
      const h = { unit: u, items: u.items, first: !0, last: !0 };
      if (rr([h], e) < ar * 0.8) {
        o();
        const w = [[]];
        for (const b of u.items)
          rr([{ unit: u, items: w.at(-1) }], e) <= ar && w.push([]), w.at(-1).push(b);
        const m = rr([{ unit: u, items: w[0] }], e);
        w.forEach((b, k) => {
          const S = k === w.length - 1;
          r = hi(a, [{ unit: u, items: b, first: !k, last: S }], r, e, m);
        });
        continue;
      }
      const v = rr(s, e), g = rr([...s, h], e);
      s.length && g < ar && ar / g > v / ar && o(), s.push(h), rr(s, e) <= ar && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Rr = (t) => t.unit.items.length > 1;
function ru(t, e) {
  return Rr(t) || Rr(e) ? fl : Er;
}
function rr(t, e) {
  let a = e, r = 0;
  return t.forEach((s, o) => {
    a -= Er * (s.items.length - 1) + (Rr(s) ? Ks * 2 : 0), o && (a -= ru(t[o - 1], s));
    for (const l of s.items) r += nu(l);
  }), r ? a / r : 1 / 0;
}
function hi(t, e, a, r, s = 0) {
  const o = rr(e, r), l = s ? Math.min(o, s) : o <= bh ? o : ar, i = Math.round(l), c = e.some(Rr), { first: d, last: u } = e[0], h = c && d ? _h : 0, v = u ? Ks : Er;
  c && t.at(-1)?.panels?.length === 0 && (a += fl - Er);
  const g = [], w = [];
  let m = 0;
  e.forEach((k, S) => {
    S && (m += ru(e[S - 1], k));
    const T = Math.round(m);
    if (Rr(k) && (m += Ks), k.items.forEach((P, z) => {
      z && (m += Er);
      const F = Math.round(m);
      m += nu(P) * l, g.push({ index: P.index, twin: P.twin, x: F, y: h, w: Math.round(m) - F, h: i });
    }), Rr(k)) {
      m += Ks;
      const { g: P, size: z } = k.unit, F = s ? r : Math.round(m) - T;
      w.push({ g: P, size: z, x: T, w: F, h: h + i + v, label: d, last: u });
    }
  });
  const b = h + i + (c ? v : 0);
  return t.push({ top: a, height: b, tiles: g, panels: w }), a + b + (c ? u ? fl : 0 : Er);
}
function yh(t, e, a) {
  const r = t.filter((c) => c.tiles).map((c) => c.tiles.filter((d) => d.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((d) => d.index === e));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), d = c.findIndex((u) => u.index === e) + (a === "ArrowRight" ? 1 : -1);
    return c[d]?.index ?? e;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return e;
  const l = r[s].find((c) => c.index === e), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, d) => Math.abs(i(d) - i(l)) < Math.abs(i(c) - i(l)) ? d : c
  ).index;
}
function xh(t, e, a) {
  let r = e;
  for (; t[r]?.g === t[e].g; ) r += a;
  if (!t[r]) return e;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function Fo(t) {
  return t.reduce((e, a) => (a.score ?? -1e9) > (e.score ?? -1e9) ? a : e);
}
const Ws = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, e) => !t.old && (e.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, e, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function su(t) {
  const e = /* @__PURE__ */ new Map();
  for (const a of t)
    e.has(a.g) ? e.get(a.g).push(a) : e.set(a.g, [a]);
  return e;
}
const kh = (t) => t.map((e) => e.old ? { ...e, g: `old ${e.g}` } : e);
function vi(t, e, a, r = su(e)) {
  const s = e.filter((l) => Ws[t].has(l, r, a)), o = au(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Sh(t) {
  try {
    const e = atob(t), a = e.charCodeAt(0) | e.charCodeAt(1) << 8 | e.charCodeAt(2) << 16;
    if (e.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ou(t) {
  try {
    const e = Uint8Array.from(atob(t), (N) => N.charCodeAt(0)), a = e[0] | e[1] << 8 | e[2] << 16, r = e[3] | e[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, d = (r >> 3 & 63) / 63, u = (r >> 9 & 63) / 63, h = r >> 15, v = Math.max(3, h ? c ? 5 : 7 : r & 7), g = Math.max(3, h ? r & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, m = 0;
    const b = (N, K, D) => {
      const ue = [];
      for (let te = 0; te < K; te++)
        for (let ee = te ? 0 : 1; ee * K < N * (K - te); ee++) {
          const W = e[w + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          ue.push((W / 7.5 - 1) * D);
        }
      return ue;
    }, k = b(v, g, i), S = b(3, 3, d * 1.25), T = b(3, 3, u * 1.25), P = v / g, z = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), F = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), U = document.createElement("canvas");
    U.width = z, U.height = F;
    const C = U.getContext("2d", { willReadFrequently: !0 }), O = C.createImageData(z, F), M = [], I = [];
    for (let N = 0, K = 0; N < F; N++)
      for (let D = 0; D < z; D++, K += 4) {
        let ue = s, te = o, ee = l;
        for (let he = 0; he < v; he++) M[he] = Math.cos(Math.PI / z * (D + 0.5) * he);
        for (let he = 0; he < g; he++) I[he] = Math.cos(Math.PI / F * (N + 0.5) * he);
        for (let he = 0, ne = 0; he < g; he++)
          for (let le = he ? 0 : 1; le * g < v * (g - he); le++, ne++)
            ue += k[ne] * M[le] * I[he] * 2;
        for (let he = 0, ne = 0; he < 3; he++)
          for (let le = he ? 0 : 1; le < 3 - he; le++, ne++) {
            const ye = M[le] * I[he] * 2;
            te += S[ne] * ye, ee += T[ne] * ye;
          }
        const W = ue - 2 / 3 * te, ke = (3 * ue - W + ee) / 2, fe = ke - ee;
        O.data[K] = Math.max(0, Math.min(255, Math.round(255 * ke))), O.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), O.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * W))), O.data[K + 3] = 255;
      }
    return C.putImageData(O, 0, 0), U.toDataURL();
  } catch {
    return null;
  }
}
var Mh = /* @__PURE__ */ E("<span> </span>"), Eh = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Th = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Ah(t, e) {
  Mt(e, !0);
  const a = /* @__PURE__ */ H(() => [
    e.best && "Best",
    no(e.shot),
    e.shot.k === "video" && "Video",
    e.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Th();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  pt(c, 20, () => n(a), (g) => g, (g, w) => {
    var m = Mh();
    let b;
    var k = f(m);
    B(
      (S) => {
        b = He(m, 1, "svelte-1q5l86f", null, b, S), j(k, w);
      },
      [
        () => ({ best: w === "Best", hint: w === no(e.shot) })
      ]
    ), x(g, m);
  });
  var d = p(c, 2), u = f(d);
  {
    var h = (g) => {
      var w = tn("Discard");
      x(g, w);
    }, v = (g) => {
      var w = Eh(), m = We(w), b = f(m);
      B(() => j(b, e.shot.old ? "Turned down before" : "Discarded")), x(g, w);
    };
    $(u, (g) => {
      e.kept ? g(h) : g(v, -1);
    });
  }
  B(
    (g, w) => {
      s = He(r, 1, "shot svelte-1q5l86f", null, s, { out: !e.kept, focused: e.focused }), ce(r, "data-shot", e.shot.s), ce(r, "data-at", e.box.index), o = It(r, "", o, g), ce(l, "aria-label", e.shot.files[0]), ce(i, "src", w), ce(d, "title", e.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${e.box.x ?? ""}px`,
        top: `${e.box.y ?? ""}px`,
        width: `${e.box.w ?? ""}px`,
        height: `${e.box.h ?? ""}px`,
        "background-image": e.shot.th ? `url(${ou(e.shot.th)})` : null
      }),
      () => ol(e.shot)
    ]
  ), Z("contextmenu", r, function(...g) {
    e.onmenu?.apply(this, g);
  }), Z("click", l, function(...g) {
    e.onopen?.apply(this, g);
  }), Z("click", d, function(...g) {
    e.onflip?.apply(this, g);
  }), x(t, r), Et();
}
Ot(["contextmenu", "click"]);
const lu = "photos.theme", iu = "dark";
function Il() {
  return document.documentElement.dataset.theme === "light" ? "light" : iu;
}
function Rh() {
  const t = localStorage.getItem(lu), e = t === "dark" || t === "light" ? t : iu;
  return document.documentElement.dataset.theme = e, e;
}
function Dl(t) {
  return document.documentElement.dataset.theme = t, localStorage.setItem(lu, t), t;
}
var Ph = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), zh = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Ch = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function hl(t, e) {
  Mt(e, !0);
  let a = /* @__PURE__ */ ae(Tt(Il()));
  const r = /* @__PURE__ */ H(() => n(a) === "dark" ? "White background" : "Black background");
  var s = Ch(), o = f(s), l = f(o);
  {
    var i = (d) => {
      var u = Ph();
      x(d, u);
    }, c = (d) => {
      var u = zh();
      x(d, u);
    };
    $(l, (d) => {
      n(a) === "dark" ? d(i) : d(c, -1);
    });
  }
  B(() => {
    ce(s, "title", n(r)), ce(s, "aria-label", n(r));
  }), Z("click", s, () => y(a, Dl(n(a) === "dark" ? "light" : "dark"), !0)), x(t, s), Et();
}
Ot(["click"]);
var Oh = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), Lh = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fl(t, e) {
  Mt(e, !0);
  let a = re(e, "title", 3, "Add photos"), r = re(e, "children", 3, void 0), s = re(e, "wide", 3, !1), o = re(e, "height", 15, 0);
  var l = Lh();
  let i;
  var c = f(l), d = f(c), u = f(d), h = p(d, 2), v = f(h);
  {
    var g = (k) => {
      var S = jn(), T = We(S);
      As(T, r), x(k, S);
    }, w = (k) => {
      var S = Oh(), T = f(S);
      B(() => j(T, a())), x(k, S);
    };
    $(v, (k) => {
      r() ? k(g) : k(w, -1);
    });
  }
  var m = p(h, 2), b = f(m);
  hl(b, {}), cn(c, (k) => un?.(k)), Br(() => Ja(c, "clientHeight", o)), B(() => i = He(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Z("click", u, () => location.assign("/")), x(t, l), Et();
}
Ot(["click"]);
var Nh = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Ih = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Dh = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Fh = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), jh = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Bh = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), qh = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), Hh = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Yh = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Uh(t, e) {
  Mt(e, !0);
  const a = 15, r = /* @__PURE__ */ H(() => e.members[e.index]), s = /* @__PURE__ */ H(() => n(r).twin ?? e.group.find((V) => V.twin)?.twin), o = /* @__PURE__ */ H(() => {
    const V = e.members.findIndex((tt) => tt.g === n(r).g), ie = e.members.filter((tt) => tt.g === n(r).g).length, Ue = ie > a ? e.index : V + Math.floor((ie - 1) / 2), rt = Math.max(0, Math.min(Ue - Math.floor(a / 2), e.members.length - a));
    return e.members.slice(rt, rt + a).map((tt, Ke) => ({ item: tt, at: rt + Ke }));
  }), l = /* @__PURE__ */ H(() => e.members.map((V, ie) => ({ item: V, at: ie })).filter(({ item: V, at: ie }) => Math.abs(ie - e.index) < 2 || V.g === n(r).g && Math.abs(ie - e.index) < 12));
  let i = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(0);
  function d(V) {
    if (!V.w || !V.h) return { w: n(i), h: n(c) };
    const ie = Math.min(n(i) / V.w, n(c) / V.h);
    return { w: Math.round(V.w * ie), h: Math.round(V.h * ie) };
  }
  let u = /* @__PURE__ */ ae(null);
  zt(() => {
    n(u).showModal(), n(u).focus();
  });
  let h = /* @__PURE__ */ ae(null);
  zt(() => {
    e.index, n(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Yh(), g = f(v), w = f(g), m = f(w), b = p(w, 2), k = f(b), S = p(b, 2);
  {
    var T = (V) => {
      var ie = Nh(), Ue = f(ie);
      B((rt) => j(Ue, rt), [() => no(n(r))]), x(V, ie);
    }, P = /* @__PURE__ */ H(() => no(n(r)));
    $(S, (V) => {
      n(P) && V(T);
    });
  }
  var z = p(S, 4), F = f(z), U = p(z, 2);
  cn(U, (V) => un?.(V));
  var C = p(g, 2), O = f(C);
  cn(O, (V) => un?.(V));
  var M = p(O, 2);
  let I;
  var N = f(M);
  pt(N, 21, () => n(l), ({ item: V, at: ie }) => V.s, (V, ie) => {
    let Ue = () => n(ie).item, rt = () => n(ie).at;
    const tt = /* @__PURE__ */ H(() => d(Ue()));
    var Ke = Ih();
    let at, et;
    B(
      (ut, ht) => {
        ce(Ke, "src", ut), at = He(Ke, 1, "svelte-nogjv9", null, at, { now: rt() === e.index }), et = It(Ke, "", et, ht);
      },
      [
        () => Df(Ue()),
        () => ({
          width: `${n(tt).w ?? ""}px`,
          height: `${n(tt).h ?? ""}px`,
          "background-image": `url(${ol(Ue()) ?? ""})`
        })
      ]
    ), x(V, Ke);
  });
  var K = p(N, 2);
  {
    var D = (V) => {
      var ie = Dh();
      x(V, ie);
    };
    $(K, (V) => {
      n(s) && V(D);
    });
  }
  var ue = p(M, 2);
  {
    var te = (V) => {
      const ie = /* @__PURE__ */ H(() => d(n(s)));
      var Ue = Fh(), rt = f(Ue), tt = f(rt);
      let Ke;
      var at = p(rt, 2), et = f(at);
      B(
        (ut) => {
          ce(tt, "src", `/d/${n(s).s ?? ""}.webp`), Ke = It(tt, "", Ke, {
            width: `${n(ie).w ?? ""}px`,
            height: `${n(ie).h ?? ""}px`
          }), j(et, `Already in your library${ut ?? ""}`);
        },
        [
          () => n(s).t ? `, ${ll(n(s).t.slice(0, 10))}` : ""
        ]
      ), x(V, Ue);
    };
    $(ue, (V) => {
      n(s) && V(te);
    });
  }
  var ee = p(ue, 2);
  cn(ee, (V) => un?.(V));
  var W = p(C, 2), ke = f(W);
  pt(ke, 21, () => n(o), ({ item: V, at: ie }) => V.s, (V, ie) => {
    let Ue = () => n(ie).item, rt = () => n(ie).at;
    var tt = jh();
    let Ke;
    var at = f(tt);
    B(
      (et) => {
        Ke = He(tt, 1, "small svelte-nogjv9", null, Ke, {
          now: rt() === e.index,
          out: !e.kept[Ue().s],
          linked: rt() > 0 && e.members[rt() - 1].g === Ue().g
        }), ce(tt, "aria-label", Ue().files[0]), ce(at, "src", et);
      },
      [() => ol(Ue())]
    ), Z("click", tt, () => e.ongo(rt() - e.index)), x(V, tt);
  }), Mn(ke, (V) => y(h, V), () => n(h));
  var fe = p(ke, 2), he = f(fe);
  {
    var ne = (V) => {
      var ie = qh(), Ue = f(ie);
      {
        var rt = (Ke) => {
          var at = Bh(), et = p(We(at));
          B(() => j(et, ` of ${e.group.length ?? ""}`)), x(Ke, at);
        }, tt = (Ke) => {
          var at = tn();
          B((et) => j(at, `${et ?? ""} of ${e.group.length ?? ""}`), [() => e.group.indexOf(n(r)) + 1]), x(Ke, at);
        };
        $(Ue, (Ke) => {
          e.best ? Ke(rt) : Ke(tt, -1);
        });
      }
      x(V, ie);
    };
    $(he, (V) => {
      e.group.length > 1 && V(ne);
    });
  }
  var le = p(he, 2);
  let ye;
  var Ee = f(le), we = p(le, 2), xe = f(we), Oe = p(xe), Le = f(Oe), de = p(we, 2);
  {
    var Ae = (V) => {
      var ie = Hh();
      Z("click", ie, function(...Ue) {
        e.onbest?.apply(this, Ue);
      }), x(V, ie);
    };
    $(de, (V) => {
      e.group.length > 1 && V(Ae);
    });
  }
  cn(fe, (V) => un?.(V)), Mn(v, (V) => y(u, V), () => n(u)), B(
    (V, ie, Ue, rt) => {
      ce(v, "aria-label", n(r).files[0]), j(m, V), j(k, `${ie ?? ""}${Ue ?? ""} · ${rt ?? ""}`), j(F, `${e.index + 1} of ${e.members.length ?? ""}`), O.disabled = e.index === 0, I = He(M, 1, "svelte-nogjv9", null, I, { out: !e.kept[n(r).s] }), ee.disabled = e.index === e.members.length - 1, ye = He(le, 1, "state svelte-nogjv9", null, ye, { gone: !e.kept[n(r).s] }), j(Ee, e.kept[n(r).s] ? "Keeping" : "Discarded"), j(xe, `${e.kept[n(r).s] ? "Discard" : "Keep"} `), j(Le, e.kept[n(r).s] ? "X" : "K");
    },
    [
      () => ll(eu(n(r))),
      () => n(r).sure ? n(r).t.slice(11, 16) + " · " : "",
      () => n(r).files.join(" + "),
      () => qn(n(r).bytes)
    ]
  ), At("cancel", v, (V) => {
    V.preventDefault(), e.onclose();
  }), At("wheel", v, (V) => V.preventDefault()), Z("click", U, function(...V) {
    e.onclose?.apply(this, V);
  }), Z("click", O, () => e.ongo(-1)), Ja(N, "clientWidth", (V) => y(i, V)), Ja(N, "clientHeight", (V) => y(c, V)), Z("click", ee, () => e.ongo(1)), Z("click", we, function(...V) {
    e.onflip?.apply(this, V);
  }), x(t, v), Et();
}
Ot(["click"]);
var Kh = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Wh = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Gh = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Vh = /* @__PURE__ */ E("<div><!></div>"), Xh = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Zh = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), Jh = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Qh = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), $h = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ev = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), gi = /* @__PURE__ */ E("<li> </li>"), tv = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), nv = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), av = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), rv = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), sv = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ov = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function lv(t, e) {
  Mt(e, !0);
  let a = re(e, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ ae([]), o = /* @__PURE__ */ ae(Tt({})), l = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(""), c = /* @__PURE__ */ ae("all"), d = /* @__PURE__ */ ae([]), u = /* @__PURE__ */ ae(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ ae(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ ae(!1), w = /* @__PURE__ */ ae(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ae([]), b = /* @__PURE__ */ ae(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ ae(0), S = /* @__PURE__ */ ae(0), T = /* @__PURE__ */ ae(800), P = /* @__PURE__ */ ae(56);
  const z = /* @__PURE__ */ H(() => su(n(s))), F = /* @__PURE__ */ H(() => new Set([...n(z).values()].filter((X) => X.length > 1).map((X) => Fo(X).s))), U = /* @__PURE__ */ H(() => wh(n(d), n(k))), C = /* @__PURE__ */ H(() => n(U).rows.filter((X) => X.top + X.height > n(S) - r && X.top < n(S) + n(T) + r)), O = /* @__PURE__ */ H(() => {
    const X = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of n(s))
      n(o)[oe.s] ? (X.keeping += 1, X.bytes += oe.bytes, oe.k === "video" && (X.videos += 1)) : oe.old || (X.discarding += 1);
    return X;
  }), M = /* @__PURE__ */ H(() => cl(n(O).keeping - n(O).videos, n(O).videos)), I = /* @__PURE__ */ H(() => Object.keys(Ws).map((X) => [
    X,
    n(s).reduce((oe, Pe) => oe + (Ws[X].has(Pe, n(z), n(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      y(s, kh((await Vn.shots()).shots)), y(o, Object.fromEntries(n(s).map((X) => [X.s, X.keep])), !0), n(l) ? y(d, vi(n(c), n(s), n(o))) : await te(D.view ?? n(c)), y(l, !0);
    } catch (X) {
      y(i, X.message, !0);
    }
  }
  const K = "photos.import.places";
  let D = {};
  const ue = () => {
    n(l) && (D = {
      ...D,
      of: e.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(D)));
  };
  bn(() => {
    const X = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    X.of === e.batch.created_at && (D = X), N();
  });
  async function te(X) {
    ue();
    const oe = X === n(c) && n(l) ? 0 : D[X] ?? 0;
    y(c, X, !0), y(d, vi(X, n(s), n(o), n(z))), y(u, 0), y(h, v = !1, !0), await Za(), scrollTo(0, oe);
  }
  let ee = Promise.resolve();
  function W(X) {
    for (const [oe, Pe] of X) n(o)[oe] = Pe;
    ee = ee.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Pe = X.filter((Te) => Te[1] === oe).map((Te) => Te[0]);
          Pe.length && await Vn.choose(oe ? "keep" : "discard", Pe);
        }
        y(i, "");
      } catch (oe) {
        await N(), y(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function ke(X) {
    const oe = X.filter(([Pe, Te]) => n(o)[Pe.s] !== Te).map(([Pe, Te]) => [Pe.s, Te]);
    return oe.length ? (y(m, [
      ...n(m),
      oe.map(([Pe, Te]) => [Pe, !Te])
    ]), W(oe), !0) : !1;
  }
  function fe() {
    const X = n(m).at(-1);
    if (!X) return;
    y(m, n(m).slice(0, -1)), W(X);
    const oe = n(d).findIndex((Pe) => Pe.s === X[0][0]);
    oe >= 0 && Ee(oe);
  }
  const he = (X, oe) => ke(n(z).get(X).map((Pe) => [Pe, oe]));
  function ne(X) {
    const oe = Fo(n(z).get(X));
    ke(n(z).get(X).map((Pe) => [Pe, Pe === oe])), n(g) && n(d).includes(oe) && Ee(n(d).indexOf(oe));
  }
  function le(X) {
    y(u, X, !0), v = y(g, !0);
  }
  function ye(X) {
    const oe = [
      { label: "Open", run: () => le(n(d).indexOf(X)) },
      {
        label: n(o)[X.s] ? "Discard" : "Keep",
        run: () => ke([[X, !n(o)[X.s]]])
      }
    ];
    return n(z).get(X.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ne(X.g)
      },
      { label: "Keep all alike", run: () => he(X.g, !0) },
      { label: "Discard all alike", run: () => he(X.g, !1) }
    ];
  }
  async function Ee(X) {
    y(u, Math.min(Math.max(X, 0), n(d).length - 1), !0), y(h, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Za();
    const oe = we(n(u));
    if (!oe) return;
    const Pe = n(P) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Pe > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Pe - innerHeight + 90 });
  }
  const we = (X) => n(U).rows.find((oe) => oe.tiles?.some((Pe) => Pe.index === X));
  function xe() {
    const X = we(n(u)), oe = X && X.top + n(P) + 30 - scrollY;
    return v && X && oe + X.height > n(P) && oe < innerHeight;
  }
  function Oe(X) {
    if (!X.movementX && !X.movementY) return;
    const oe = X.target.closest("[data-shot]");
    oe && (y(u, Number(oe.dataset.at), !0), v = !0, y(h, !1));
  }
  function Le(X) {
    if (n(w) || n(b) || !n(d).length || X.altKey || X.metaKey) return;
    const oe = X.key.length === 1 ? X.key.toLowerCase() : X.key, Pe = n(d)[n(u)];
    if (X.ctrlKey) {
      if (oe !== "z") return;
      fe();
    } else if (oe === "Escape") y(g, !1);
    else if (oe === "?") y(w, "keys");
    else if (oe === "u") fe();
    else {
      if ((oe === "Enter" || oe === " ") && X.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (de.has(oe)) {
        if (!n(g) && !xe()) Ee(V());
        else if (n(g) && (oe === "ArrowUp" || oe === "ArrowDown"))
          Ee(xh(n(d), n(u), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) Ee(yh(n(U).rows, n(u), oe));
        else if (oe === "Enter" || oe === " ")
          y(g, !n(g)), y(h, !0);
        else if (oe === "a") he(Pe.g, !0);
        else if (oe === "b") ne(Pe.g);
        else if (oe === "k") ke([[Pe, !0]]);
        else if ((oe === "x" || oe === "Delete") && X.shiftKey) he(Pe.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const Te = n(o)[Pe.s];
          ke([[Pe, !Te]]), Te && n(g) && Ee(n(u) + 1);
        }
      } else return;
    }
    !n(g) && !X.ctrlKey && oe.length === 1 && y(h, v, !0), X.preventDefault();
  }
  const de = /* @__PURE__ */ new Set([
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
  function Ae(X) {
    const oe = X.filter((Pe) => n(d)[Pe].k === "video").length;
    return cl(X.length - oe, oe);
  }
  function V() {
    return n(U).rows.find((oe) => oe.tiles?.some((Pe) => Pe.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function ie(X) {
    const oe = n(z).get(X.g), Pe = oe.filter((st) => n(o)[st.s]), Te = X.size < oe.length ? `${X.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? Te : "Like one you have",
      twin: oe.length > 1 && oe.some((st) => st.twin) ? "and like one you have" : "",
      keeping: Pe.length < oe.length ? `keeping ${Pe.length ? gt(Pe.length) : "none"}` : "",
      best: Pe.length === 1 && Pe[0] === Fo(oe),
      all: Pe.length === oe.length,
      none: !Pe.length
    };
  }
  var Ue = ov();
  At("keydown", an, Le), At("pagehide", an, ue);
  var rt = We(Ue);
  Fl(rt, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(X) {
      y(P, X, !0);
    },
    children: (X, oe) => {
      var Pe = jn(), Te = We(Pe);
      pt(Te, 17, () => n(I), ([st, lt]) => st, (st, lt) => {
        var $e = /* @__PURE__ */ H(() => dr(n(lt), 2));
        let Y = () => n($e)[0], be = () => n($e)[1];
        var Ce = jn(), se = We(Ce);
        {
          var ge = (_e) => {
            var G = Kh();
            let pe;
            var Xe = f(G), Ze = p(Xe), je = f(Ze);
            B(
              (Be) => {
                pe = He(G, 1, "menu", null, pe, { on: n(c) === Y() }), ce(G, "aria-pressed", n(c) === Y()), j(Xe, `${Ws[Y()].label ?? ""} `), j(je, Be);
              },
              [() => gt(be())]
            ), Z("click", G, () => te(Y())), x(_e, G);
          };
          $(se, (_e) => {
            (be() || Y() === "all" || Y() === n(c)) && _e(ge);
          });
        }
        x(st, Ce);
      }), x(X, Pe);
    },
    $$slots: { default: !0 }
  });
  var tt = p(rt, 2);
  let Ke;
  var at = f(tt);
  let et;
  pt(at, 21, () => n(C), (X) => X.top, (X, oe) => {
    var Pe = jn(), Te = We(Pe);
    {
      var st = ($e) => {
        var Y = Zh();
        let be;
        var Ce = f(Y);
        pt(Ce, 17, () => n(oe).panels, (ge) => ge.x, (ge, _e) => {
          var G = Vh();
          let pe, Xe;
          var Ze = f(G);
          {
            var je = (Be) => {
              const Ne = /* @__PURE__ */ H(() => ie(n(_e)));
              var Ye = Gh(), Fe = We(Ye), dt = f(Fe), vt = f(dt), ot = p(dt, 2);
              {
                var bt = (Dt) => {
                  var Ut = tn();
                  B((me) => j(Ut, me), [
                    () => [n(Ne).twin, n(Ne).keeping].filter(Boolean).join(", ")
                  ]), x(Dt, Ut);
                };
                $(ot, (Dt) => {
                  n(_e).w > 480 && Dt(bt);
                });
              }
              var qt = p(Fe, 2);
              {
                var Gt = (Dt) => {
                  var Ut = Wh(), me = We(Ut), Ie = p(me, 2), Ge = p(Ie, 2);
                  B(() => {
                    me.disabled = n(Ne).best, Ie.disabled = n(Ne).all, Ge.disabled = n(Ne).none;
                  }), Z("click", me, () => ne(n(_e).g)), Z("click", Ie, () => he(n(_e).g, !0)), Z("click", Ge, () => he(n(_e).g, !1)), x(Dt, Ut);
                };
                $(qt, (Dt) => {
                  n(Ne).several && Dt(Gt);
                });
              }
              B(() => j(vt, n(Ne).says)), x(Be, Ye);
            };
            $(Ze, (Be) => {
              n(_e).label && Be(je);
            });
          }
          B(() => {
            pe = He(G, 1, "panel svelte-1bn1j5r", null, pe, { first: n(_e).label, last: n(_e).last }), Xe = It(G, "", Xe, {
              left: `${n(_e).x ?? ""}px`,
              width: `${n(_e).w ?? ""}px`,
              height: `${n(_e).h ?? ""}px`
            });
          }), x(ge, G);
        });
        var se = p(Ce, 2);
        pt(se, 17, () => n(oe).tiles, (ge) => ge.twin ? `twin ${ge.x}` : n(d)[ge.index].s, (ge, _e) => {
          var G = jn(), pe = We(G);
          {
            var Xe = (je) => {
              var Be = Xh();
              let Ne;
              var Ye = f(Be);
              B(() => {
                Ne = It(Be, "", Ne, {
                  left: `${n(_e).x ?? ""}px`,
                  top: `${n(_e).y ?? ""}px`,
                  width: `${n(_e).w ?? ""}px`,
                  height: `${n(_e).h ?? ""}px`
                }), ce(Ye, "src", `/t/${n(_e).twin.s ?? ""}.webp`);
              }), x(je, Be);
            }, Ze = (je) => {
              const Be = /* @__PURE__ */ H(() => n(d)[n(_e).index]);
              {
                let Ne = /* @__PURE__ */ H(() => n(F).has(n(Be).s)), Ye = /* @__PURE__ */ H(() => n(h) && n(u) === n(_e).index);
                Ah(je, {
                  get shot() {
                    return n(Be);
                  },
                  get box() {
                    return n(_e);
                  },
                  get kept() {
                    return n(o)[n(Be).s];
                  },
                  get best() {
                    return n(Ne);
                  },
                  get focused() {
                    return n(Ye);
                  },
                  onopen: () => le(n(_e).index),
                  onflip: () => ke([[n(Be), !n(o)[n(Be).s]]]),
                  onmenu: (Fe) => {
                    Fe.preventDefault(), y(u, n(_e).index, !0), y(b, { x: Fe.clientX, y: Fe.clientY, shot: n(Be) });
                  }
                });
              }
            };
            $(pe, (je) => {
              n(_e).twin ? je(Xe) : je(Ze, -1);
            });
          }
          x(ge, G);
        }), B(() => be = It(Y, "", be, {
          top: `${n(oe).top ?? ""}px`,
          height: `${n(oe).height ?? ""}px`
        })), x($e, Y);
      }, lt = ($e) => {
        var Y = Jh();
        let be;
        var Ce = f(Y), se = p(Ce), ge = f(se);
        B(
          (_e, G) => {
            be = It(Y, "", be, { top: `${n(oe).top ?? ""}px` }), j(Ce, `${_e ?? ""} `), j(ge, G);
          },
          [
            () => ll(n(oe).day),
            () => Ae(n(oe).indices)
          ]
        ), x($e, Y);
      };
      $(Te, ($e) => {
        n(oe).tiles ? $e(st) : $e(lt, -1);
      });
    }
    x(X, Pe);
  });
  var ut = p(at, 2);
  {
    var ht = (X) => {
      var oe = Qh(), Pe = f(oe);
      B(() => j(Pe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), x(X, oe);
    };
    $(ut, (X) => {
      n(l) && !n(d).length && X(ht);
    });
  }
  var wt = p(tt, 2);
  {
    var ze = (X) => {
      var oe = ev(), Pe = f(oe);
      {
        var Te = (je) => {
          var Be = $h(), Ne = f(Be);
          B(() => j(Ne, n(i) || a())), x(je, Be);
        };
        $(Pe, (je) => {
          (n(i) || a()) && je(Te);
        });
      }
      var st = p(Pe, 2), lt = f(st);
      let $e;
      var Y = p(f(lt)), be = f(Y), Ce = p(Y, 4);
      let se;
      var ge = f(Ce), _e = p(lt, 2), G = p(_e, 2), pe = p(G, 2), Xe = p(pe, 2), Ze = f(Xe);
      cn(st, (je) => un?.(je)), B(
        (je, Be, Ne) => {
          $e = It(lt, "", $e, je), j(be, Be), se = He(Ce, 1, "svelte-1bn1j5r", null, se, { some: n(O).discarding }), j(ge, Ne), pe.disabled = !n(m).length, Xe.disabled = !n(l), j(Ze, n(M) ? `Add ${n(M)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(n(s).length).length ?? ""}ch` }),
          () => gt(n(O).keeping),
          () => gt(n(O).discarding)
        ]
      ), Z("click", _e, () => y(w, "cancel")), Z("click", G, () => y(w, "keys")), Z("click", pe, fe), Z("click", Xe, () => y(w, "add")), x(X, oe);
    };
    $(wt, (X) => {
      (n(l) || n(i)) && X(ze);
    });
  }
  var nt = p(wt, 2);
  {
    var Je = (X) => {
      {
        let oe = /* @__PURE__ */ H(() => ye(n(b).shot));
        tu(X, {
          get x() {
            return n(b).x;
          },
          get y() {
            return n(b).y;
          },
          get items() {
            return n(oe);
          },
          onclose: () => y(b, null)
        });
      }
    };
    $(nt, (X) => {
      n(b) && X(Je);
    });
  }
  var Qe = p(nt, 2);
  {
    var De = (X) => {
      const oe = /* @__PURE__ */ H(() => n(z).get(n(d)[n(u)].g));
      {
        let Pe = /* @__PURE__ */ H(() => n(F).has(n(d)[n(u)].s));
        Uh(X, {
          get members() {
            return n(d);
          },
          get index() {
            return n(u);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(Pe);
          },
          get group() {
            return n(oe);
          },
          ongo: (Te) => Ee(n(u) + Te),
          onflip: () => ke([
            [
              n(d)[n(u)],
              !n(o)[n(d)[n(u)].s]
            ]
          ]),
          onbest: () => ne(n(d)[n(u)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    $(Qe, (X) => {
      n(g) && n(d)[n(u)] && X(De);
    });
  }
  var Ve = p(Qe, 2);
  {
    var mt = (X) => {
      {
        let oe = /* @__PURE__ */ H(() => n(M) ? `Add ${n(M)}?` : "Finish without adding any?"), Pe = /* @__PURE__ */ H(() => n(M) ? `Add ${n(M)}` : "Finish");
        Do(X, {
          get title() {
            return n(oe);
          },
          get yes() {
            return n(Pe);
          },
          onno: () => y(w, ""),
          onyes: async () => {
            y(w, ""), await ee, e.onadd();
          },
          children: (Te, st) => {
            var lt = tv(), $e = f(lt);
            {
              var Y = (G) => {
                var pe = gi(), Xe = f(pe);
                B((Ze) => j(Xe, `${Ze ?? ""} will be copied into the library.`), [() => qn(n(O).bytes)]), x(G, pe);
              };
              $($e, (G) => {
                n(M) && G(Y);
              });
            }
            var be = p($e, 2);
            {
              var Ce = (G) => {
                var pe = gi(), Xe = f(pe);
                B((Ze) => j(Xe, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => gt(n(O).discarding)]), x(G, pe);
              };
              $(be, (G) => {
                n(O).discarding && G(Ce);
              });
            }
            var se = p(be, 2), ge = p(f(se)), _e = f(ge);
            B(
              (G) => {
                ce(ge, "title", e.batch.source), j(_e, G);
              },
              [() => yo(e.batch.source)]
            ), x(Te, lt);
          },
          $$slots: { default: !0 }
        });
      }
    }, Lt = (X) => {
      Do(X, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(w, ""),
        get onyes() {
          return e.oncancel;
        },
        children: (oe, Pe) => {
          var Te = nv();
          x(oe, Te);
        },
        $$slots: { default: !0 }
      });
    }, Yt = (X) => {
      Do(X, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(w, ""),
        onyes: () => y(w, ""),
        children: (oe, Pe) => {
          var Te = sv(), st = We(Te);
          pt(
            st,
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
            ([lt, $e]) => lt,
            (lt, $e) => {
              var Y = /* @__PURE__ */ H(() => dr($e, 2));
              let be = () => n(Y)[0], Ce = () => n(Y)[1];
              var se = rv(), ge = We(se);
              pt(ge, 20, () => be().split(" "), (pe) => pe, (pe, Xe) => {
                var Ze = av(), je = f(Ze);
                B(() => j(je, Xe)), x(pe, Ze);
              });
              var _e = p(ge, 2), G = f(_e);
              B(() => j(G, Ce())), x(lt, se);
            }
          ), x(oe, Te);
        },
        $$slots: { default: !0 }
      });
    };
    $(Ve, (X) => {
      n(w) === "add" ? X(mt) : n(w) === "cancel" ? X(Lt, 1) : n(w) === "keys" && X(Yt, 2);
    });
  }
  B(() => {
    Ke = It(tt, "", Ke, { "padding-top": `${n(P) + 30}px` }), et = It(at, "", et, { height: `${n(U).height ?? ""}px` });
  }), kf("y", () => n(S), (X) => y(S, X, !0)), Zc("innerHeight", (X) => y(T, X, !0)), Z("pointermove", at, Oe), Ja(at, "clientWidth", (X) => y(k, X)), x(t, Ue), Et();
}
Ot(["click", "pointermove"]);
var iv = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), cv = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), uv = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), dv = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function fv(t, e) {
  Mt(e, !0);
  let a = re(e, "error", 3, ""), r = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(""), c = /* @__PURE__ */ ae(void 0);
  async function d() {
    y(s, (await Vn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    d();
    const v = setInterval(d, 4e3);
    return () => clearInterval(v);
  });
  async function u() {
    y(o, !0), y(i, "");
    try {
      const v = (await Vn.pick()).path;
      v && (y(r, v, !0), await Za(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      y(i, v.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function h(v) {
    y(l, v, !0), y(i, ""), await e.onscan(v), y(l, "");
  }
  Ll(t, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var w = dv(), m = p(We(w), 2);
      pt(
        m,
        17,
        () => n(s) ?? [],
        (M) => M.path,
        (M, I) => {
          var N = iv(), K = p(f(N), 2), D = f(K), ue = f(D), te = p(D, 2), ee = f(te), W = p(K, 2), ke = f(W);
          B(
            (fe, he) => {
              N.disabled = !!n(l), ce(N, "title", n(I).path), j(ue, n(I).label || "Card"), j(ee, `${fe ?? ""} · ${he ?? ""} on it`), j(ke, n(l) === n(I).path ? "Starting…" : "Find new photos");
            },
            [
              () => yo(n(I).path, 40),
              () => qn(n(I).used)
            ]
          ), Z("click", N, () => h(n(I).path)), x(M, N);
        },
        (M) => {
          var I = cv(), N = f(I);
          B(() => j(N, n(s) ? "Put a card in and it will show up here." : "")), x(M, I);
        }
      );
      var b = p(m, 2), k = p(f(b), 2), S = f(k);
      xl(S);
      var T = p(S, 2), P = f(T), z = p(T, 2);
      let F;
      var U = f(z);
      Mn(z, (M) => y(c, M), () => n(c));
      var C = p(b, 2);
      {
        var O = (M) => {
          var I = uv(), N = f(I);
          B(() => j(N, n(i) || a())), x(M, I);
        };
        $(C, (M) => {
          (n(i) || a()) && M(O);
        });
      }
      B(
        (M, I) => {
          ce(S, "title", n(r)), T.disabled = n(o), j(P, n(o) ? "Choosing…" : "Choose…"), F = He(z, 1, "menu", null, F, M), z.disabled = I, j(U, n(l) && n(l) === n(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(r).trim() }),
          () => !n(r).trim() || !!n(l)
        ]
      ), At("submit", b, (M) => {
        M.preventDefault(), h(n(r));
      }), ws(S, () => n(r), (M) => y(r, M)), Z("click", T, u), x(v, w);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ot(["click"]);
var hv = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), vv = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), gv = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), pv = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), mv = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), bv = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), _v = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), wv = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), yv = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), xv = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function kv(t, e) {
  Mt(e, !0);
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
  ], s = /* @__PURE__ */ H(() => e.running === "add" || e.batch?.phase === "adding"), o = /* @__PURE__ */ H(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ H(() => n(o).includes(e.batch?.progress?.step) ? e.batch.progress : null), i = /* @__PURE__ */ H(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ H(() => n(l)?.step === "reading" || n(l)?.step === "copying"), d = (w) => n(c) ? qn(w) : gt(w), u = /* @__PURE__ */ H(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), h = /* @__PURE__ */ H(() => n(u) > 0.05 ? jf(n(l).left) : ""), v = /* @__PURE__ */ H(() => r.filter(([w]) => w === "new" || e.batch?.counts[w])), g = /* @__PURE__ */ H(() => e.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ H(() => e.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ll(t, {
      get title() {
        return n(w);
      },
      children: (m, b) => {
        var k = xv(), S = We(k), T = f(S), P = p(S, 2);
        {
          var z = (F) => {
            var U = yv(), C = We(U);
            eo(C, () => n(i), (fe) => {
              var he = hv();
              let ne;
              var le = f(he);
              let ye;
              B(
                (Ee) => {
                  ne = He(he, 1, "track svelte-1p70u5a", null, ne, { unknown: e.running && !n(u) }), ce(he, "aria-label", a[n(o)[n(i)]]), ce(he, "aria-valuenow", Ee), ye = It(le, "", ye, {
                    width: `${(n(u) || (e.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(u) === null ? void 0 : Math.round(n(u) * 100)
                ]
              ), x(fe, he);
            });
            var O = p(C, 2), M = f(O), I = f(M), N = p(M, 2), K = f(N), D = p(O, 2);
            pt(D, 22, () => n(o), (fe) => fe, (fe, he, ne) => {
              var le = gv();
              let ye;
              var Ee = f(le), we = f(Ee);
              {
                var xe = (Le) => {
                  var de = vv();
                  x(Le, de);
                };
                $(we, (Le) => {
                  n(ne) < n(i) && Le(xe);
                });
              }
              var Oe = p(Ee);
              B(() => {
                ce(le, "aria-current", n(ne) === n(i) ? "step" : void 0), ye = He(le, 1, "svelte-1p70u5a", null, ye, {
                  done: n(ne) < n(i),
                  now: n(ne) === n(i),
                  still: !e.running
                }), j(Oe, ` ${a[he] ?? ""}`);
              }), x(fe, le);
            });
            var ue = p(D, 2);
            {
              var te = (fe) => {
                var he = mv(), ne = f(he), le = f(ne), ye = f(le), Ee = p(le), we = f(Ee), xe = p(ne, 2);
                pt(xe, 17, () => n(v), ([Oe, Le]) => Oe, (Oe, Le) => {
                  var de = /* @__PURE__ */ H(() => dr(n(Le), 2));
                  let Ae = () => n(de)[0], V = () => n(de)[1];
                  var ie = pv(), Ue = f(ie), rt = f(Ue), tt = p(Ue), Ke = f(tt);
                  B(
                    (at) => {
                      He(ie, 1, _o(Ae()), "svelte-1p70u5a"), j(rt, at), j(Ke, V());
                    },
                    [
                      () => e.batch?.files ? gt(e.batch.counts[Ae()] ?? 0) : "–"
                    ]
                  ), x(Oe, ie);
                }), B(
                  (Oe, Le) => {
                    j(ye, Oe), j(we, `found${Le ?? ""}`);
                  },
                  [
                    () => e.batch?.files ? gt(e.batch.files) : "–",
                    () => e.batch?.files ? `, ${qn(e.batch.bytes)}` : ""
                  ]
                ), x(fe, he);
              };
              $(ue, (fe) => {
                n(s) || fe(te);
              });
            }
            var ee = p(ue, 2);
            {
              var W = (fe) => {
                var he = bv(), ne = p(f(he), 2);
                Z("click", ne, function(...le) {
                  e.onstop?.apply(this, le);
                }), x(fe, he);
              }, ke = (fe) => {
                var he = wv(), ne = f(he);
                let le;
                var ye = f(ne), Ee = p(ne, 2);
                {
                  var we = (Oe) => {
                    var Le = _v();
                    Z("click", Le, function(...de) {
                      e.oncancel?.apply(this, de);
                    }), x(Oe, Le);
                  };
                  $(Ee, (Oe) => {
                    n(s) || Oe(we);
                  });
                }
                var xe = p(Ee, 2);
                B(
                  (Oe) => {
                    le = He(ne, 1, "svelte-1p70u5a", null, le, Oe), j(ye, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Z("click", xe, function(...Oe) {
                  e.oncontinue?.apply(this, Oe);
                }), x(fe, he);
              };
              $(ee, (fe) => {
                e.running ? fe(W) : fe(ke, -1);
              });
            }
            B(
              (fe) => {
                j(I, `${fe ?? ""} `), j(K, e.running ? n(h) : "");
              },
              [
                () => n(l)?.total ? `${d(n(l).done)} of ${d(n(l).total)}` : ""
              ]
            ), x(F, U);
          };
          $(P, (F) => {
            e.running !== "drop" && F(z);
          });
        }
        B(
          (F) => {
            ce(S, "title", e.batch?.source), j(T, `${F ?? ""} `);
          },
          [
            () => e.batch ? yo(e.batch.source, 72) : ""
          ]
        ), x(m, k);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Ot(["click"]);
var Sv = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), Mv = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Ev = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Tv(t, e) {
  Mt(e, !0);
  let a = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ae(Tt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ H(() => n(a)?.batch ?? null), i = /* @__PURE__ */ H(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      y(a, await Vn.status(), !0), y(r, "");
    } catch (m) {
      y(r, m.message, !0);
    }
  }
  async function d(m) {
    try {
      await m(), await c();
    } catch (b) {
      await c(), y(r, b.message, !0);
    }
  }
  zt(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[n(a)?.running], b = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = m ? `${m}…` : b ?? "Add photos";
  }), bn(() => {
    let m = 0;
    const b = async () => {
      (n(a) === null || n(a).running || !n(r)) && await c(), m = setTimeout(b, n(a)?.running ? 600 : 5e3);
    };
    return b(), () => clearTimeout(m);
  });
  function u() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var h = jn(), v = We(h);
  {
    var g = (m) => {
      {
        let b = /* @__PURE__ */ H(() => n(a).error || n(r));
        lv(m, {
          get batch() {
            return n(l);
          },
          onadd: () => d(Vn.add),
          oncancel: () => d(Vn.drop),
          get error() {
            return n(b);
          }
        });
      }
    }, w = (m) => {
      var b = Ev(), k = We(b);
      Fl(k, {});
      var S = p(k, 2), T = f(S);
      {
        var P = (O) => {
          var M = Sv(), I = f(M);
          B(() => j(I, n(r) || "Loading…")), x(O, M);
        }, z = (O) => {
          var M = Mv();
          x(O, M);
        }, F = (O) => {
          {
            let M = /* @__PURE__ */ H(() => n(r) || n(a).error);
            fv(O, {
              onscan: (I) => d(() => Vn.scan(I)),
              get error() {
                return n(M);
              }
            });
          }
        }, U = (O) => {
          fh(O, {
            get batch() {
              return n(l);
            },
            onread: u
          });
        }, C = (O) => {
          {
            let M = /* @__PURE__ */ H(() => n(i) === "start" ? null : n(l)), I = /* @__PURE__ */ H(() => n(r) || n(a).error);
            kv(O, {
              get batch() {
                return n(M);
              },
              get running() {
                return n(a).running;
              },
              get error() {
                return n(I);
              },
              onstop: () => d(Vn.stop),
              oncontinue: () => d(() => n(i) === "adding" ? Vn.add() : Vn.scan()),
              oncancel: () => d(Vn.drop)
            });
          }
        };
        $(T, (O) => {
          n(a) === null ? O(P) : n(a).ready ? n(i) === "start" && n(a).running !== "scan" ? O(F, 2) : n(i) === "done" && !n(a).running ? O(U, 3) : O(C, -1) : O(z, 1);
        });
      }
      x(m, b);
    };
    $(v, (m) => {
      n(i) === "review" && !n(a).running ? m(g) : m(w, -1);
    });
  }
  x(t, h), Et();
}
class Av {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(e, a) {
    this.#e = e, this.#n = _c(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Rv = /\(.+\)/, Pv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class zv extends Av {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(e, a) {
    let r = Rv.test(e) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    e.split(/[\s,]+/).some((o) => Pv.has(o.trim())) ? e : `(${e})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Zd(s, "change", o)
    );
  }
}
const Dr = "G:\\photos", pi = [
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
    toRule: (t, e) => ({
      column: "dir_under",
      op: "=",
      value: e ? `${Dr}\\${e}\\${t.key}` : `${Dr}\\${t.key}`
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
function cu(t) {
  const e = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (e <= 0) return "";
  const a = t.slice(0, e), r = Dr.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function jl(t, e) {
  const a = e.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Cv(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const mi = { width: "wide", height: "tall", long_edge: "on the long side" };
function so(t) {
  const { column: e, op: a, value: r } = t;
  if (e in mi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${mi[e]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return e === "dir_segment" ? `Every folder named “${r}”` : e === "dir_under" ? `Everything in ${r}` : e === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : e === "root" ? `Everything in the top folder ${s}` : e === "kind" ? `Files of kind ${s}` : e === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Ov(t, e) {
  return typeof t == "string" && typeof e == "string" ? t.toLowerCase() === e.toLowerCase() : t === e;
}
function uu(t, e) {
  if (!e) return null;
  const a = t.find(
    (r) => r.term && r.term.column === e.column && r.term.op === e.op && Ov(r.term.value, e.value)
  );
  return a ? a.decision : null;
}
const js = (t, e = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = Lv(), l = f(o), i = f(l), c = p(l, 2), d = f(c), u = f(d), h = p(d, 2), v = f(h);
  B(
    (g, w) => {
      He(l, 1, _o(e()), "svelte-1vgp6n7"), j(i, a()), j(u, g), j(v, w);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : qn(s())
    ]
  ), x(t, o);
};
var Lv = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Nv = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Iv(t, e) {
  Mt(e, !0);
  let a = re(e, "counts", 3, null), r = re(e, "files", 3, null), s = re(e, "filesAt", 3, null), o = re(e, "stale", 3, !1), l = re(e, "busy", 3, !1);
  const i = /* @__PURE__ */ H(() => r() === "loading");
  var c = Nv(), d = f(c);
  let u;
  var h = p(f(d), 2), v = f(h);
  js(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(v, 2);
  js(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var w = p(d, 2), m = p(f(w), 2), b = f(m);
  let k;
  var S = f(b);
  js(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = p(S, 2);
  js(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var P = p(b, 2), z = f(P), F = p(m, 2);
  let U;
  var C = f(F);
  {
    var O = (K) => {
      var D = tn("This can take half a minute.");
      x(K, D);
    }, M = (K) => {
      var D = tn("Rules changed since this count. Recounting can take half a minute.");
      x(K, D);
    }, I = (K) => {
      var D = tn();
      B(() => j(D, `Saved rules only, counted at ${s() ?? ""}.`)), x(K, D);
    }, N = (K) => {
      var D = tn("Not counted yet.");
      x(K, D);
    };
    $(C, (K) => {
      n(i) ? K(O) : o() ? K(M, 1) : r() ? K(I, 2) : K(N, -1);
    });
  }
  B(() => {
    u = He(d, 1, "svelte-1vgp6n7", null, u, { busy: l() }), k = He(b, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), P.disabled = n(i), j(z, n(i) ? "Counting…" : "Recount"), U = He(F, 1, "svelte-1vgp6n7", null, U, { stale: o() });
  }), Z("click", P, function(...K) {
    e.onfiles?.apply(this, K);
  }), x(t, c), Et();
}
Ot(["click"]);
function du(t, e) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || e[r.name]?.length
  );
}
function Dv(t, e, a) {
  const r = e[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function Fv(t, e, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = e[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function fu(t, e) {
  return t.flatMap(
    (a) => (e[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
const Gs = [768, 1536], jv = 0.9, wn = globalThis.document?.documentElement.dataset.hosted !== void 0, oo = (t, e = wn) => e ? `/p/384/${t}` : `/t/${t}.webp`, bi = (t, e = wn) => e ? `/p/160/${t}` : `/t/${t}.webp`, lr = (t) => Gs.find((e) => t * jv <= e) ?? Gs[Gs.length - 1], lo = (t, e = 1 / 0, a = wn) => a ? `/p/${lr(e)}/${t}` : `/${lr(e) === Gs[0] ? "m" : "d"}/${t}.webp`;
let _i = "";
var Bv = /* @__PURE__ */ E('<span class="badge"> </span>'), qv = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Hv = /* @__PURE__ */ E('<button class="link">Name people</button>'), Yv = /* @__PURE__ */ E('<button class="link">Clear</button>'), Uv = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Kv = /* @__PURE__ */ E('<span class="n"> </span>'), Wv = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Gv = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), Vv = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Xv = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function hu(t, e) {
  Mt(e, !0);
  let a = re(e, "dimensions", 19, () => []), r = re(e, "filters", 19, () => ({})), s = re(e, "onfilter", 3, () => {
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
    const [z, F] = [
      l[a()[P - 1]?.name],
      l[a()[P].name]
    ];
    return z !== void 0 && F !== void 0 && z !== F;
  };
  let c = /* @__PURE__ */ ae(Tt(_i)), d = /* @__PURE__ */ ae("");
  const u = (P) => r()[P] ?? [], h = /* @__PURE__ */ H(() => a().find((P) => P.name === n(c)) ?? a().find((P) => u(P.name).length > 0) ?? a().find(({ one: P, options: z }) => !P && z.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ H(() => n(d).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ H(() => (n(h)?.options ?? []).filter((P) => n(v).every((z) => P.label.toLowerCase().includes(z))));
  function w(P) {
    y(c, _i = P, !0), y(d, "");
  }
  function m(P) {
    P.key !== "Escape" || !n(d) || (P.preventDefault(), P.stopPropagation(), y(d, ""));
  }
  var b = Xv(), k = f(b);
  pt(k, 23, a, (P) => P.name, (P, z, F, U) => {
    const C = /* @__PURE__ */ H(() => u(n(z).name).length);
    var O = qv();
    let M;
    var I = f(O), N = f(I), K = p(I, 2);
    {
      var D = (ue) => {
        var te = Bv(), ee = f(te);
        B(() => j(ee, n(C))), x(ue, te);
      };
      $(K, (ue) => {
        n(C) && ue(D);
      });
    }
    B(
      (ue) => {
        M = He(O, 1, "item kind svelte-19tg5h7", null, M, ue), ce(O, "aria-selected", n(z) === n(h)), ce(O, "data-current", n(z) === n(h)), j(N, n(z).title);
      },
      [
        () => ({
          here: n(z) === n(h),
          starts: i(n(F))
        })
      ]
    ), Z("click", O, () => w(n(z).name)), x(P, O);
  });
  var S = p(k, 2);
  {
    var T = (P) => {
      var z = Vv(), F = f(z), U = f(F), C = f(U), O = p(U, 2);
      {
        var M = (ee) => {
          var W = Hv();
          Z("click", W, () => location.assign("/people")), x(ee, W);
        };
        $(O, (ee) => {
          n(h).name === "person" && !wn && ee(M);
        });
      }
      var I = p(O, 2);
      {
        var N = (ee) => {
          var W = Yv();
          Z("click", W, () => s()(n(h).name, [])), x(ee, W);
        }, K = /* @__PURE__ */ H(() => u(n(h).name).length);
        $(I, (ee) => {
          n(K) && ee(N);
        });
      }
      var D = p(F, 2);
      {
        var ue = (ee) => {
          var W = Uv();
          B(() => ce(W, "aria-label", `Search ${n(h).title ?? ""}`)), Z("keydown", W, m), ws(W, () => n(d), (ke) => y(d, ke)), x(ee, W);
        };
        $(D, (ee) => {
          n(h).options.length > o && ee(ue);
        });
      }
      var te = p(D, 2);
      pt(
        te,
        21,
        () => n(g),
        (ee) => ee.value,
        (ee, W) => {
          const ke = /* @__PURE__ */ H(() => Dv(n(h), r(), n(W).value));
          var fe = Wv();
          let he;
          var ne = f(fe), le = p(ne, 2), ye = f(le), Ee = p(le, 2);
          {
            var we = (xe) => {
              var Oe = Kv(), Le = f(Oe);
              B((de) => j(Le, de), [() => gt(n(W).count)]), x(xe, Oe);
            };
            $(Ee, (xe) => {
              n(W).count !== null && xe(we);
            });
          }
          B(() => {
            he = He(fe, 1, "item", null, he, { on: n(ke) }), ce(fe, "role", n(h).one ? "radio" : "checkbox"), ce(fe, "aria-checked", n(ke)), ce(fe, "title", n(W).label), He(ne, 1, _o(n(h).one ? "tickmark" : "box")), j(ye, n(W).label);
          }), Z("click", fe, () => s()(n(h).name, Fv(n(h), r(), n(W).value))), x(ee, fe);
        },
        (ee) => {
          var W = Gv(), ke = f(W);
          B((fe) => j(ke, fe), [
            () => n(d) ? `Nothing matches “${n(d).trim()}”` : "Nothing here"
          ]), x(ee, W);
        }
      ), B(() => {
        ce(z, "aria-label", n(h).title), j(C, n(h).title), ce(te, "role", n(h).one ? "radiogroup" : null), ce(te, "aria-label", n(h).one ? n(h).title : null);
      }), x(P, z);
    };
    $(S, (P) => {
      n(h) && P(T);
    });
  }
  x(t, b), Et();
}
Ot(["click", "keydown"]);
const vu = "photolib.mix";
function Zv(t, e) {
  return t[e.name] ?? e.start;
}
function Jv(t, e, a) {
  const { [e.name]: r, ...s } = t;
  return a === e.start ? s : { ...s, [e.name]: a };
}
function gu(t) {
  return Object.keys(t).length > 0;
}
function Qv(t, e) {
  const a = new Set(e.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function $v(t) {
  const e = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return e.length ? e.join(",") : void 0;
}
function eg(t, e = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = e() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(e() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(e() * 13);
  }
  return r;
}
function tg() {
  try {
    const t = JSON.parse(localStorage.getItem(vu) ?? "{}"), e = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(e);
  } catch {
    return {};
  }
}
function ng(t) {
  try {
    localStorage.setItem(vu, JSON.stringify(t));
  } catch {
  }
  return t;
}
var ag = /* @__PURE__ */ E('<button class="link">Reset</button>'), rg = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), sg = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), og = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function pu(t, e) {
  Mt(e, !0);
  let a = re(e, "groups", 19, () => []), r = re(e, "mix", 19, () => ({})), s = re(e, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ae(Tt({ ...r() }));
  const l = Jc((k) => s()(k), 220);
  Sf(() => l.now(Gl(n(o))));
  const i = /* @__PURE__ */ H(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    y(o, Jv(n(o), k, S), !0), l(Gl(n(o)));
  }
  function d(k) {
    y(o, k, !0), l.now(k);
  }
  var u = og(), h = f(u), v = p(f(h), 2), g = p(v, 2);
  {
    var w = (k) => {
      var S = ag();
      Z("click", S, () => d({})), x(k, S);
    }, m = /* @__PURE__ */ H(() => gu(n(o)));
    $(g, (k) => {
      n(m) && k(w);
    });
  }
  var b = p(h, 2);
  pt(b, 21, a, (k) => k.title, (k, S) => {
    var T = sg(), P = f(T), z = f(P), F = p(P, 2);
    pt(F, 17, () => n(S).sliders, (U) => U.name, (U, C) => {
      const O = /* @__PURE__ */ H(() => Zv(n(o), n(C)));
      var M = rg();
      let I;
      var N = f(M), K = f(N), D = p(N, 2);
      let ue;
      var te = f(D);
      B(
        (ee) => {
          ce(M, "title", n(C).about), I = He(M, 1, "svelte-1t49skv", null, I, { moved: n(C).name in n(o) }), j(K, n(C).label), ue = It(D, "", ue, { "--at": (n(O) + 100) / 200 }), Pa(te, n(O)), ce(te, "aria-label", n(C).label), ce(te, "aria-valuetext", ee);
        },
        [
          () => n(O) === 0 ? "Not counted" : `${Math.abs(n(O))}% ${n(O) < 0 ? "less" : "more"}`
        ]
      ), Z("input", te, (ee) => c(n(C), ee.currentTarget.valueAsNumber)), Z("dblclick", te, () => c(n(C), n(C).start)), x(U, M);
    }), B(() => j(z, n(S).title)), x(k, T);
  }), Z("click", v, () => d(eg(n(i)))), x(t, u), Et();
}
Ot(["click", "input", "dblclick"]);
var lg = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function is(t, e) {
  Mt(e, !0);
  let a = re(e, "left", 3, 0), r = /* @__PURE__ */ ae(null);
  bn(() => {
    const i = n(r).querySelector('[data-item][data-current="true"]') ?? n(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = lg();
  let o;
  var l = f(s);
  As(l, () => e.children), Mn(s, (i) => y(r, i), () => n(r)), cn(s, (i) => un?.(i)), B(() => {
    ce(s, "aria-label", e.label), o = It(s, "", o, { left: `${a() ?? ""}px`, width: `${e.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    Nl?.apply(this, i);
  }), da(1, s, () => ao, () => ({ duration: 180 })), da(2, s, () => ao, () => ({ duration: 110 })), x(t, s), Et();
}
Ot(["keydown"]);
var ig = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), cg = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), ug = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dg = /* @__PURE__ */ E("<!> <!>", 1), fg = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hg = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function mu(t, e) {
  Mt(e, !0);
  let a = re(e, "offered", 3, null), r = re(e, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(e, "none", 3, !1), o = re(e, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ H(() => a()?.levels ?? []), i = /* @__PURE__ */ H(() => e.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ ae(null);
  function d(T) {
    const P = { ...e.stacking, ...T };
    r().photos > 0 ? y(c, P, !0) : o()(P);
  }
  function u(T) {
    T !== n(i) && d({ level: T === a().default ? null : T });
  }
  var h = hg(), v = f(h), g = p(f(v), 2);
  let w;
  var m = p(v, 2);
  {
    var b = (T) => {
      var P = dg(), z = We(P);
      {
        var F = (O) => {
          var M = cg(), I = p(f(M), 2);
          pt(I, 21, () => n(l), (D) => D.value, (D, ue) => {
            var te = ig();
            let ee;
            var W = f(te);
            B(() => {
              ee = He(te, 1, "segment", null, ee, { on: n(ue).value === n(i) }), ce(te, "aria-checked", n(ue).value === n(i)), j(W, n(ue).label);
            }), Z("click", te, () => u(n(ue).value)), x(D, te);
          });
          var N = p(I, 2), K = f(N);
          B((D) => j(K, D), [
            () => n(l).find((D) => D.value === n(i))?.hint ?? ""
          ]), x(O, M);
        };
        $(z, (O) => {
          n(l).length && O(F);
        });
      }
      var U = p(z, 2);
      {
        var C = (O) => {
          var M = ug();
          x(O, M);
        };
        $(U, (O) => {
          s() && O(C);
        });
      }
      x(T, P);
    };
    $(m, (T) => {
      e.stacking.on && T(b);
    });
  }
  var k = p(m, 2);
  {
    var S = (T) => {
      var P = fg(), z = f(P), F = f(z), U = p(z, 2), C = f(U), O = p(C, 2);
      B(
        (M) => j(F, `This clears your selection of ${M ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), Z("click", C, () => y(c, null)), Z("click", O, () => {
        const M = n(c);
        y(c, null), o()(M);
      }), x(T, P);
    };
    $(k, (T) => {
      n(c) && T(S);
    });
  }
  B(() => {
    ce(v, "aria-checked", e.stacking.on), w = He(g, 1, "switch", null, w, { on: e.stacking.on });
  }), Z("click", v, () => d({ on: !e.stacking.on })), x(t, h), Et();
}
Ot(["click"]);
const ln = 4, Hr = 220, bu = 380, io = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, wi = 384, vg = 0.9;
function gg(t, e, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= wi ? !1 : Math.max(e, a) * r >= wi * vg;
}
const pg = 3;
function _u(t, e) {
  const a = (e.m?.length ?? 1) - 1;
  return (io[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function xo(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Bl = 28, vl = 34, mg = 24, co = 28, wu = 14, yi = 6, bg = 2, _g = 0.375, wg = 0.95, yg = 2e-3, xg = 0.01, kg = 0.12, Sg = 960, Mg = 0.02, Eg = 800, Tg = 640, Ag = 1.5, Rg = 3, ql = 8;
function Ca(t, e, a) {
  let r = t[e].d ?? "";
  for (let s = e + 1; a && s <= e + ql && s < t.length; s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const xi = 2 ** 20;
function Pg(t, e, a, r, s, o) {
  const l = new Float64Array(t.length - e + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let d = s && e > 0 ? Ca(t, e - 1, s) : void 0;
  for (let h = e; h < t.length; h++) {
    const v = Math.round(xo(t[h]) * xi) / xi, g = s ? Ca(t, h, s) : d;
    l[h - e + 1] = l[h - e] + v, i[h - e + 1] = i[h - e] + v * _u(r, t[h]), c[h - e + 1] = c[h - e] + (g === d ? 0 : 1), d = g;
  }
  const u = (h, v) => c[v - e] - c[h - e];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, v) => l[v - e] - l[h - e],
    /** How many days start from `a` up to `b`. */
    started: u,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => u(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, v) {
      const g = u(h + 1, v), w = o ? (co + ln) * u(h, v) + wu * g : (Bl - ln) * g;
      return (a - ln * (v - h - 1) - w + i[v - e] - i[h - e]) / (l[v - e] - l[h - e]);
    }
  };
}
function zg(t, e, a, r, s, { fill: o, starts: l, started: i }) {
  const c = e - t, d = new Uint8Array(c);
  for (let m = t, b; m < e; m = b) {
    for (b = m + 1; b < e && !l(b); ) b++;
    (s || !l(m) || o(m, b) < a * wg) && d.fill(1, m - t, b - t);
  }
  const u = (m) => m === t || m === e || l(m) || d[m - t] === 1, h = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  h[0] = 0;
  for (let m = t + 1; m <= e; m++) {
    if (!u(m)) continue;
    const b = m === e ? r : l(m), k = d[m - 1 - t];
    for (let S = m - 1; S >= t && !(d[S - t] !== k || k && !s && i(S + 1, m)); S--) {
      if (!u(S)) continue;
      const T = o(S, m);
      let P = Math.log(T / a) ** 2;
      if (T < a && P >= h[m - t]) break;
      let z = 0;
      if (T > a) {
        const U = yg + (b ? xg : kg) * (1 - a / T);
        m === e && !r ? P = 0 : !s && U < P && ([P, z] = [U, 1]);
      }
      s && !l(S) && i(S + 1, m) && (P += Mg);
      const F = h[S - t] + P;
      F < h[m - t] && (h[m - t] = F, v[m - t] = S, g[m - t] = z);
    }
  }
  const w = [];
  for (let m = e; m > t; m = w[0].from) {
    const b = v[m - t];
    w.unshift({ from: b, to: m, height: o(b, m), short: g[m - t] === 1 });
  }
  return w;
}
function Cg(t, e, a, r, s, o, l, i, c) {
  const d = r || !l ? t.length : t.length - ql, u = Pg(t, e, a, o, l, i), h = a <= Tg && c >= bu, v = h ? a * Ag : c / (1 + _g * c / a), g = h ? a * Rg : Eg, w = a <= Sg;
  let m = e, b = e;
  for (; m < d; ) {
    for (; b < d && u.wide(m, b) * v < a * yi; ) b++;
    const k = u.wide(m, b) * v < a * yi;
    if (k && !r) break;
    const S = zg(m, b, v, k, w, u);
    k || (S.length = Math.max(1, S.length - bg));
    for (const T of S) {
      const P = T.short || T.height > g;
      s(T.from, T.to, Math.round(P ? v : T.height), P), m = T.to;
    }
  }
  return m;
}
function gl(t, e, a, r, s, o, l = null, i = !1, c = Hr) {
  const d = t[t.length - 1];
  let u = d ? d.top + d.height + ln : 0;
  return Cg(e, a, r, s, (v, g, w, m = !1) => {
    const b = [];
    for (let S = v; l && S < g; S++) {
      const T = Ca(e, S, l), P = S > 0 ? Ca(e, S - 1, l) : void 0;
      T !== P && b.push({ at: S, day: T, month: P === void 0 || T?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const k = b.length && !i ? vl + (v > 0 ? mg : 0) : 0;
    t.push({ top: u + k, height: w, from: v, to: g, lead: k, loose: m, days: b, beside: i }), u += k + w + ln;
  }, o, l, i, c);
}
function Na(t, e, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((u) => u.at === l) && (t.beside ? o += co + ln + (l > t.from ? wu : 0) : l > t.from && (o += Bl - ln));
    const i = _u(r, e[l]), c = Math.round(xo(e[l]) * (t.height - i)), d = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: d, dy: i }), o += d + ln;
  }
  return s;
}
function jo(t, e, a, r) {
  if (!t.days.length) return [];
  const s = Na(t, e, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - ln - co;
    return { ...o, beside: !0, leads: l === 0, x: i, w: co, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], d = c ? s[c.at - t.from].x - Bl / 2 : a;
    return { ...o, x: i.x, w: d - i.x, top: t.top - vl, height: vl };
  });
}
function Og(t, e) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= e ? a : Array.from({ length: e }, (r, s) => a[Math.floor((s + 0.5) * a.length / e)]);
}
function pl(t, e) {
  return io[t] ? Og(e, io[t].steps.length) : [];
}
function Hl(t, e, a, r) {
  const { steps: s, lean: o } = io[t], l = Math.min(o, a * 0.1 / s.reduce((c, d) => c + d, 0));
  let i = 0;
  return s.slice(0, e).map((c, d) => {
    i += c;
    const u = 1 - 2 * i * l / a, h = (v) => ({ y: -v - r * (1 - u) / 2, s: u });
    return { rest: h(i), open: h(i + pg * (d + 1) / e) };
  });
}
function Bo(t, e, a, r, s) {
  const o = Sn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const d of Na(c, e, a, s))
        c.top + d.dy > r.bottom || d.x <= r.right && d.x + d.w >= r.left && l.push(d.index);
  }
  return l;
}
function Sn(t, e, a) {
  if (!t.length) return null;
  let r = 0, s = t.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    t[l].top + t[l].height < e ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = t.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    t[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Fr = [95, 125, 165, Hr, 290, bu], Yl = Fr.flatMap((t, e) => e ? [Math.round(Math.sqrt(Fr[e - 1] * t)), t] : [t]);
function Pr(t) {
  const e = (a) => Math.abs(Math.log(a / t));
  return Yl.reduce((a, r) => e(r) < e(a) ? r : a);
}
const ys = Fr[0], Ul = Fr[Fr.length - 1], yu = "photos.zoom";
function ms(t, e, a = Fr) {
  const r = Pr(t);
  return (e > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function xu(t) {
  return 100 * Math.log(t / ys) / Math.log(Ul / ys);
}
function ku(t) {
  return Math.round(ys * (Ul / ys) ** (t / 100));
}
function Lg() {
  const t = Number(localStorage.getItem(yu));
  return t >= ys && t <= Ul ? t : Hr;
}
function Ng(t) {
  return localStorage.setItem(yu, String(t)), t;
}
var Ig = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Dg = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ki(t, e) {
  Mt(e, !0);
  const a = (h, v = Ct, g = Ct, w = Ct, m = Ct, b = Ct, k = Ct, S = Ct, T = Ct) => {
    const P = /* @__PURE__ */ H(() => ms(e.size, v()));
    var z = Ig(), F = f(z), U = f(F);
    B(() => {
      ce(z, "title", w()), ce(z, "aria-label", g()), ce(z, "aria-disabled", n(P) === null), ce(U, "x", m()), ce(U, "y", b()), ce(U, "width", k()), ce(U, "height", S()), ce(U, "rx", T());
    }), Z("click", z, () => n(P) !== null && e.onzoom(n(P))), x(h, z);
  }, r = /* @__PURE__ */ H(() => xu(e.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const g = ms(e.size, v, Yl);
    g !== null && e.onzoom(g);
  }
  var o = Dg(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var d = p(f(i), 6), u = p(i, 2);
  a(u, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), B(
    (h) => {
      c = It(i, "", c, { "--at": n(r) / 100 }), ce(d, "aria-valuetext", `${h ?? ""} pixels tall`), Pa(d, n(r));
    },
    [() => Pr(e.size)]
  ), Z("keydown", d, s), Z("input", d, (h) => e.onzoom(ku(h.currentTarget.valueAsNumber))), x(t, o), Et();
}
Ot(["click", "keydown", "input"]);
var Fg = /* @__PURE__ */ E('<span class="badge"> </span>'), jg = /* @__PURE__ */ E("Filters<!>", 1), Bg = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), qg = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Hg = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Yg = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ug = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), Kg = /* @__PURE__ */ E("<div><!> <!></div>"), Wg = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Gg = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Vg = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), Xg = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Zg = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Jg = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Qg = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), $g = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), ep = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), tp = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), np = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), ap = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), rp = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), sp = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function op(t, e) {
  Mt(e, !0);
  const a = (G, pe = Ct, Xe) => {
    let Ze = /* @__PURE__ */ Ss(() => wl(Xe?.(), !1));
    var je = Bg();
    let Be;
    var Ne = f(je);
    {
      var Ye = (ot) => {
        var bt = tn();
        B(() => j(bt, n(Ee))), x(ot, bt);
      }, Fe = (ot) => {
        var bt = tn("Style");
        x(ot, bt);
      }, dt = (ot) => {
        var bt = jg(), qt = p(We(bt));
        {
          var Gt = (Dt) => {
            var Ut = Fg(), me = f(Ut);
            B(() => j(me, n(we))), x(Dt, Ut);
          };
          $(qt, (Dt) => {
            n(we) && Dt(Gt);
          });
        }
        x(ot, bt);
      }, vt = (ot) => {
        var bt = tn();
        B(() => j(bt, i().on ? "Stacks" : "Stacks off")), x(ot, bt);
      };
      $(Ne, (ot) => {
        pe() === "sort" ? ot(Ye) : pe() === "mix" ? ot(Fe, 1) : pe() === "filters" ? ot(dt, 2) : ot(vt, -1);
      });
    }
    B(() => {
      Be = He(je, 1, "menu svelte-zne36e", null, Be, { open: n(ee) === pe(), on: n(Ze) }), ce(je, "aria-expanded", n(ee) === pe());
    }), Z("click", je, (ot) => Ue(pe(), ot)), x(G, je);
  };
  let r = re(e, "facets", 3, null), s = re(e, "filters", 19, () => ({})), o = re(e, "sort", 3, "newest"), l = re(e, "dates", 3, null), i = re(e, "stacking", 19, () => ({ on: !1, level: null })), c = re(e, "total", 3, null), d = re(e, "tiles", 3, null), u = re(e, "stacked", 3, null), h = re(e, "loading", 3, !1), v = re(e, "day", 3, null), g = re(e, "selecting", 3, !1), w = re(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = re(e, "onfilter", 3, () => {
  }), b = re(e, "onsort", 3, () => {
  }), k = re(e, "mixes", 3, null), S = re(e, "mix", 19, () => ({})), T = re(e, "onmix", 3, () => {
  }), P = re(e, "ondates", 3, () => {
  }), z = re(e, "onstack", 3, () => {
  }), F = re(e, "onzoom", 3, () => {
  }), U = re(e, "onclear", 3, () => {
  }), C = re(e, "onday", 3, () => {
  }), O = re(e, "onleaveday", 3, () => {
  }), M = re(e, "onselecting", 3, () => {
  }), I = re(e, "oncopy", 3, () => {
  }), N = re(e, "ondeselect", 3, () => {
  }), K = re(e, "onstackthese", 3, null), D = re(e, "fixing", 3, !1), ue = re(e, "ontriage", 3, () => {
  }), te = re(e, "onsignout", 3, null), ee = /* @__PURE__ */ ae(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ ae(null), ke = /* @__PURE__ */ ae(0), fe = /* @__PURE__ */ ae(null);
  const he = /* @__PURE__ */ H(() => d() ?? c()), ne = /* @__PURE__ */ H(() => i().on ? u() ?? 0 : 0), le = /* @__PURE__ */ H(() => du(r(), s())), ye = /* @__PURE__ */ H(() => r()?.sorts ?? []), Ee = /* @__PURE__ */ H(() => n(ye).find((G) => G.value === o())?.label ?? o()), we = /* @__PURE__ */ H(() => Object.values(s()).reduce((G, pe) => G + pe.length, 0)), xe = /* @__PURE__ */ H(() => fu(n(le), s()));
  function Oe(G) {
    m()(G.dimension, s()[G.dimension].filter((pe) => pe !== G.value));
  }
  let Le = /* @__PURE__ */ ae(!1);
  const de = /* @__PURE__ */ H(() => n(ee) === "filters" ? n(Le) : n(xe).length > 0), Ae = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, V = /* @__PURE__ */ H(() => Math.min(Ae[n(ee)] ?? 0, n(ke))), ie = /* @__PURE__ */ H(() => Math.max(0, Math.min((n(fe)?.offsetLeft ?? 0) - 13, n(ke) - n(V))));
  function Ue(G, pe) {
    y(fe, pe.currentTarget, !0), y(Le, n(xe).length > 0), y(ee, n(ee) === G ? "" : G, !0);
  }
  function rt() {
    y(ee, ""), n(fe)?.focus({ preventScroll: !0 });
  }
  function tt(G) {
    G.key === "Escape" && n(ee) && rt();
  }
  function Ke(G) {
    n(ee) && !G.target.closest(".popover, [aria-haspopup]") && y(ee, "");
  }
  function at(G) {
    n(ee) && !G.target.closest(".popover, [aria-haspopup]") && y(ee, "");
  }
  zt(() => {
    v()?.day, y(ee, "");
  }), bn(() => {
    const G = new ResizeObserver(([pe]) => {
      const Xe = Math.round(pe.borderBoxSize?.[0]?.blockSize ?? pe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Xe + "px");
    });
    return G.observe(n(W)), () => {
      G.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var et = sp();
  At("keydown", an, tt), At("pointerdown", an, Ke), At("focusin", an, at);
  var ut = We(et), ht = f(ut), wt = f(ht);
  let ze;
  var nt = f(wt), Je = f(nt), Qe = f(Je), De = p(Je, 2), Ve = f(De), mt = p(De, 2);
  {
    var Lt = (G) => {
      var pe = qg(), Xe = p(We(pe), 2), Ze = f(Xe), je = p(Xe, 2), Be = f(je);
      B(
        (Ne) => {
          j(Ze, Ne), j(Be, n(ne) === 1 ? "stack" : "stacks");
        },
        [() => gt(n(ne))]
      ), x(G, pe);
    };
    $(mt, (G) => {
      n(ne) && G(Lt);
    });
  }
  cn(wt, (G) => un?.(G));
  var Yt = p(ht, 2), X = f(Yt);
  let oe;
  var Pe = f(X);
  {
    var Te = (G) => {
      var pe = Hg(), Xe = We(pe), Ze = f(Xe), je = p(Xe, 2), Be = f(je), Ne = p(Be, 2), Ye = f(Ne), Fe = p(Ne, 2), dt = p(je, 2), vt = f(dt);
      a(vt, () => "stacks", () => !i().on);
      var ot = p(vt, 2);
      ki(ot, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return F();
        }
      });
      var bt = p(ot, 2);
      hl(bt, {}), B(
        (qt, Gt, Dt) => {
          ce(Be, "title", qt), Be.disabled = !v().previous, j(Ye, Gt), ce(Fe, "title", Dt), Fe.disabled = !v().next;
        },
        [
          () => v().previous ? La(v().previous) : "No earlier photos",
          () => La(v().day),
          () => v().next ? La(v().next) : "No later photos"
        ]
      ), Z("click", Ze, () => O()()), Z("click", Be, () => C()(v().previous)), Z("click", Fe, () => C()(v().next)), x(G, pe);
    }, st = (G) => {
      var pe = Wg(), Xe = We(pe), Ze = f(Xe);
      a(Ze, () => "sort");
      var je = p(Ze, 2);
      {
        var Be = (me) => {
          {
            let Ie = /* @__PURE__ */ H(() => gu(S()));
            a(me, () => "mix", () => n(Ie));
          }
        };
        $(je, (me) => {
          k() && me(Be);
        });
      }
      var Ne = p(je, 2);
      a(Ne, () => "filters", () => n(we) > 0);
      var Ye = p(Ne, 2);
      a(Ye, () => "stacks", () => !i().on);
      var Fe = p(Ye, 2);
      let dt;
      var vt = p(Fe, 2);
      {
        var ot = (me) => {
          var Ie = Kg();
          let Ge;
          var yt = f(Ie);
          pt(yt, 17, () => n(xe), (Nt) => Nt.dimension + " " + Nt.value, (Nt, Kt) => {
            var xn = Yg(), Hn = f(xn), Re = f(Hn);
            B(() => {
              ce(xn, "title", `${n(Kt).title ?? ""}: ${n(Kt).label ?? ""}`), ce(xn, "aria-label", `Remove ${n(Kt).title ?? ""}: ${n(Kt).label ?? ""}`), j(Re, n(Kt).label);
            }), Z("click", xn, () => Oe(n(Kt))), x(Nt, xn);
          });
          var Vt = p(yt, 2);
          {
            var Jt = (Nt) => {
              var Kt = Ug();
              Z("click", Kt, () => U()()), x(Nt, Kt);
            };
            $(Vt, (Nt) => {
              n(xe).length > 1 && Nt(Jt);
            });
          }
          B(() => Ge = He(Ie, 1, "chips svelte-zne36e", null, Ge, { waiting: !n(de) })), x(me, Ie);
        };
        $(vt, (me) => {
          (n(xe).length || n(de)) && me(ot);
        });
      }
      var bt = p(Xe, 2), qt = f(bt);
      ki(qt, {
        get size() {
          return e.size;
        },
        get onzoom() {
          return F();
        }
      });
      var Gt = p(qt, 2);
      hl(Gt, {});
      var Dt = p(Gt, 2);
      let Ut;
      B(() => {
        dt = He(Fe, 1, "menu svelte-zne36e", null, dt, { on: g() }), ce(Fe, "aria-checked", g()), Ut = He(Dt, 1, "menu round svelte-zne36e", null, Ut, { open: n(ee) === "more" }), ce(Dt, "aria-expanded", n(ee) === "more");
      }), Z("click", Fe, () => M()(!g())), Z("click", Dt, (me) => Ue("more", me)), x(G, pe);
    };
    $(Pe, (G) => {
      v() ? G(Te) : G(st, -1);
    });
  }
  cn(X, (G) => un?.(G));
  var lt = p(X, 2);
  {
    var $e = (G) => {
      is(G, {
        label: "Sort",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (pe, Xe) => {
          var Ze = Zg(), je = We(Ze);
          pt(je, 23, () => n(ye), (Ye) => Ye.value, (Ye, Fe, dt) => {
            var vt = Gg();
            let ot;
            var bt = f(vt), qt = f(bt);
            B(() => {
              ot = He(vt, 1, "item svelte-zne36e", null, ot, {
                pair: n(dt) > 0 && n(dt) % 2 === 0,
                on: n(Fe).value === o()
              }), ce(vt, "aria-checked", n(Fe).value === o()), ce(vt, "data-current", n(Fe).value === o()), j(qt, n(Fe).label);
            }), Z("click", vt, () => {
              b()(n(Fe).value), rt();
            }), x(Ye, vt);
          });
          var Be = p(je, 2);
          {
            var Ne = (Ye) => {
              var Fe = Xg(), dt = p(f(Fe), 2);
              pt(dt, 21, () => Cl, (vt) => vt.value, (vt, ot) => {
                var bt = Vg();
                let qt;
                var Gt = f(bt);
                B(() => {
                  qt = He(bt, 1, "segment", null, qt, { on: n(ot).value === l() }), ce(bt, "aria-checked", n(ot).value === l()), j(Gt, n(ot).label);
                }), Z("click", bt, () => P()(n(ot).value)), x(vt, bt);
              }), x(Ye, Fe);
            };
            $(Be, (Ye) => {
              l() !== null && Ye(Ne);
            });
          }
          x(pe, Ze);
        },
        $$slots: { default: !0 }
      });
    }, Y = (G) => {
      is(G, {
        label: "Style",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (pe, Xe) => {
          pu(pe, {
            get groups() {
              return k();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, be = (G) => {
      is(G, {
        label: "Filters",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (pe, Xe) => {
          hu(pe, {
            get dimensions() {
              return n(le);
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
    }, Ce = (G) => {
      is(G, {
        label: "Stacks",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (pe, Xe) => {
          {
            let Ze = /* @__PURE__ */ H(() => r()?.stacking), je = /* @__PURE__ */ H(() => !h() && c() !== null && c() === d());
            mu(pe, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ze);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(je);
              },
              get onstack() {
                return z();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, se = (G) => {
      is(G, {
        label: "More",
        get left() {
          return n(ie);
        },
        get width() {
          return n(V);
        },
        children: (pe, Xe) => {
          var Ze = $g(), je = f(Ze);
          {
            var Be = (Ye) => {
              var Fe = Jg();
              Z("click", Fe, () => te()()), x(Ye, Fe);
            }, Ne = (Ye) => {
              var Fe = Qg(), dt = We(Fe), vt = p(dt, 2), ot = p(vt, 2);
              Z("click", dt, () => location.assign("/add")), Z("click", vt, () => location.assign("/people")), Z("click", ot, () => ue()()), x(Ye, Fe);
            };
            $(je, (Ye) => {
              te() ? Ye(Be) : Ye(Ne, -1);
            });
          }
          x(pe, Ze);
        },
        $$slots: { default: !0 }
      });
    };
    $(lt, (G) => {
      n(ee) === "sort" ? G($e) : n(ee) === "mix" && k() ? G(Y, 1) : n(ee) === "filters" ? G(be, 2) : n(ee) === "stacks" ? G(Ce, 3) : n(ee) === "more" && G(se, 4);
    });
  }
  Mn(ut, (G) => y(W, G), () => n(W));
  var ge = p(ut, 2);
  {
    var _e = (G) => {
      var pe = rp(), Xe = f(pe);
      {
        var Ze = (Be) => {
          var Ne = np(), Ye = We(Ne), Fe = f(Ye), dt = f(Fe), vt = p(Fe, 2), ot = f(vt), bt = p(vt, 2);
          {
            var qt = (Ie) => {
              var Ge = ep(), yt = p(We(Ge), 2), Vt = f(yt), Jt = p(yt, 2), Nt = f(Jt);
              B(
                (Kt) => {
                  j(Vt, Kt), j(Nt, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(w().stacks)]
              ), x(Ie, Ge);
            };
            $(bt, (Ie) => {
              w().stacks && Ie(qt);
            });
          }
          var Gt = p(Ye, 2);
          {
            var Dt = (Ie) => {
              var Ge = tp();
              B(() => Ge.disabled = D()), Z("click", Ge, () => K()()), x(Ie, Ge);
            };
            $(Gt, (Ie) => {
              K() && Ie(Dt);
            });
          }
          var Ut = p(Gt, 2), me = p(Ut, 2);
          B(
            (Ie) => {
              j(dt, Ie), j(ot, w().photos === 1 ? "photo" : "photos");
            },
            [() => gt(w().photos)]
          ), Z("click", Ut, () => I()()), Z("click", me, () => N()()), x(Be, Ne);
        }, je = (Be) => {
          var Ne = ap(), Ye = p(We(Ne), 2);
          Z("click", Ye, () => M()(!1)), x(Be, Ne);
        };
        $(Xe, (Be) => {
          w().photos ? Be(Ze) : Be(je, -1);
        });
      }
      cn(pe, (Be) => un?.(Be)), da(1, pe, () => ro, () => ({ duration: 180 })), da(2, pe, () => ro, () => ({ duration: 120 })), x(G, pe);
    };
    $(ge, (G) => {
      g() && !v() && G(_e);
    });
  }
  B(
    (G) => {
      ze = He(wt, 1, "glass lifts tally svelte-zne36e", null, ze, { paired: i().on, loading: h() }), ce(wt, "aria-busy", h()), j(Qe, G), j(Ve, n(he) === 1 ? "photo" : "photos"), oe = He(X, 1, "glass lifts bar svelte-zne36e", null, oe, { chipped: n(de) });
    },
    [() => n(he) === null ? "…" : gt(n(he))]
  ), Ja(Yt, "clientWidth", (G) => y(ke, G)), x(t, et), Et();
}
Ot(["click"]);
function lp(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function ip(t, { delay: e = 0, duration: a = 400, easing: r = lp, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), d = s === "y" ? ["top", "bottom"] : ["left", "right"], u = d.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), h = parseFloat(o[`padding${u[0]}`]), v = parseFloat(o[`padding${u[1]}`]), g = parseFloat(o[`margin${u[0]}`]), w = parseFloat(o[`margin${u[1]}`]), m = parseFloat(
    o[`border${u[0]}Width`]
  ), b = parseFloat(
    o[`border${u[1]}Width`]
  );
  return {
    delay: e,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${d[0]}: ${k * h}px;padding-${d[1]}: ${k * v}px;margin-${d[0]}: ${k * g}px;margin-${d[1]}: ${k * w}px;border-${d[0]}-width: ${k * m}px;border-${d[1]}-width: ${k * b}px;min-${i}: 0`
  };
}
var cp = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function xs(t, e) {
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
  var r = cp(), s = f(r);
  B(() => ce(s, "d", a[e.name])), x(t, r);
}
var up = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function cs(t, e) {
  Mt(e, !0);
  let a = re(e, "slim", 3, !1), r = /* @__PURE__ */ ae(null);
  bn(() => n(r).focus({ preventScroll: !0 }));
  function s(c, { duration: d }) {
    const u = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${e.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: u ? 0 : d,
      css: (h) => {
        const v = (1 - h) ** 3;
        return `opacity: ${Math.min(1, h * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = up();
  let l;
  var i = f(o);
  As(i, () => e.children), Mn(o, (c) => y(r, c), () => n(r)), cn(o, (c) => un?.(c)), B(() => {
    l = He(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ce(o, "aria-label", e.label);
  }), Z("keydown", o, function(...c) {
    Nl?.apply(this, c);
  }), da(1, o, () => s, () => ({ duration: 240 })), da(2, o, () => s, () => ({ duration: 120 })), x(t, o), Et();
}
Ot(["keydown"]);
var dp = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function fp(t, e) {
  Mt(e, !0);
  let a = /* @__PURE__ */ ae(!1);
  const r = /* @__PURE__ */ H(() => xu(e.size) / 100);
  function s(m) {
    const b = ms(e.size, m);
    b !== null && e.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = dp();
  let i, c;
  var d = f(l), u = f(d);
  xs(u, { name: "smaller" });
  var h = p(d, 2), v = p(f(h), 4), g = p(h, 2), w = f(g);
  xs(w, { name: "larger" }), B(
    (m, b) => {
      i = He(l, 1, "zoom svelte-ta6yz", null, i, { held: n(a) }), c = It(l, "", c, { "--at": n(r) }), d.disabled = m, ce(v, "aria-valuetext", `${e.size ?? ""} pixels tall`), Pa(v, n(r) * 100), g.disabled = b;
    },
    [
      () => ms(e.size, -1) === null,
      () => ms(e.size, 1) === null
    ]
  ), Z("click", d, () => s(-1)), Z("input", v, (m) => e.onzoom(ku(m.currentTarget.valueAsNumber))), Z("keydown", v, o), Z("pointerdown", v, () => y(a, !0)), Z("pointerup", v, () => y(a, !1)), At("pointercancel", v, () => y(a, !1)), Z("change", v, () => y(a, !1)), Z("click", g, () => s(1)), x(t, l), Et();
}
Ot([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const xr = (t, e = Ct, a = Ct, r = Ct, s) => {
  let o = /* @__PURE__ */ Ss(() => wl(s?.(), !1));
  var l = gp(), i = f(l);
  xs(i, {
    get name() {
      return e();
    }
  }), B(() => {
    ce(l, "aria-label", a()), l.disabled = n(o);
  }), Z("click", l, function(...c) {
    r()?.apply(this, c);
  }), x(t, l);
}, Si = (t, e = Ct, a = Ct, r = Ct, s = Ct) => {
  var o = bp();
  pt(o, 21, a, (l) => l.value, (l, i) => {
    var c = mp();
    let d;
    var u = f(c);
    B(() => {
      d = He(c, 1, "segment svelte-cmxzsd", null, d, { on: n(i).value === r() }), ce(c, "aria-checked", n(i).value === r()), j(u, n(i).label);
    }), Z("click", c, () => s()(n(i).value)), x(l, c);
  }), B(() => ce(o, "aria-label", e())), x(t, o);
};
var hp = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), vp = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), gp = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), pp = /* @__PURE__ */ E("<!> <!> <!>", 1), mp = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), bp = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), _p = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), wp = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), yp = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), xp = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), kp = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Sp = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), Mp = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), Ep = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Tp = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Ap = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), Rp = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), Pp = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), zp = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Cp = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Op = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), Lp = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Np = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Ip = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), Dp = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), Fp = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function jp(t, e) {
  Mt(e, !0);
  const a = (se, ge = Ct, _e = Ct, G = Ct, pe) => {
    let Xe = /* @__PURE__ */ Ss(() => wl(pe?.(), 0));
    var Ze = vp();
    let je;
    var Be = f(Ze);
    xs(Be, {
      get name() {
        return _e();
      }
    });
    var Ne = p(Be, 2);
    {
      var Ye = (Fe) => {
        var dt = hp(), vt = f(dt);
        B(() => j(vt, n(Xe))), x(Fe, dt);
      };
      $(Ne, (Fe) => {
        n(Xe) && Fe(Ye);
      });
    }
    B(() => {
      je = He(Ze, 1, "tool svelte-cmxzsd", null, je, { on: n(te) === ge() }), ce(Ze, "aria-label", G()), ce(Ze, "aria-expanded", n(te) === ge());
    }), Z("click", Ze, (Fe) => Ue(ge(), Fe)), x(se, Ze);
  }, r = (se) => {
    var ge = pp(), _e = We(ge);
    a(_e, () => "stacks", () => "stacks", () => "Stacks");
    var G = p(_e, 2);
    a(G, () => "zoom", () => "zoom", () => "Zoom");
    var pe = p(G, 2);
    xr(pe, () => n(fe) === "dark" ? "sun" : "moon", () => n(fe) === "dark" ? "White background" : "Black background", () => () => y(fe, Dl(n(fe) === "dark" ? "light" : "dark"), !0)), x(se, ge);
  };
  let s = re(e, "facets", 3, null), o = re(e, "filters", 19, () => ({})), l = re(e, "sort", 3, "newest"), i = re(e, "dates", 3, null), c = re(e, "stacking", 19, () => ({ on: !1, level: null })), d = re(e, "total", 3, null), u = re(e, "tiles", 3, null), h = re(e, "stacked", 3, null), v = re(e, "loading", 3, !1), g = re(e, "day", 3, null), w = re(e, "selecting", 3, !1), m = re(e, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(e, "onfilter", 3, () => {
  }), k = re(e, "onsort", 3, () => {
  }), S = re(e, "mixes", 3, null), T = re(e, "mix", 19, () => ({})), P = re(e, "onmix", 3, () => {
  }), z = re(e, "ondates", 3, () => {
  }), F = re(e, "onstack", 3, () => {
  }), U = re(e, "onzoom", 3, () => {
  }), C = re(e, "onclear", 3, () => {
  }), O = re(e, "onday", 3, () => {
  }), M = re(e, "onleaveday", 3, () => {
  }), I = re(e, "onselecting", 3, () => {
  }), N = re(e, "oncopy", 3, () => {
  }), K = re(e, "onstackthese", 3, null), D = re(e, "fixing", 3, !1), ue = re(
    e,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), te = /* @__PURE__ */ ae(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ee = /* @__PURE__ */ ae(0), W = null, ke = /* @__PURE__ */ ae(null), fe = /* @__PURE__ */ ae(Tt(Il())), he = /* @__PURE__ */ ae(
    !1
    // the corner's icon has opened into its words
  );
  const ne = /* @__PURE__ */ H(() => u() ?? d()), le = /* @__PURE__ */ H(() => c().on ? h() ?? 0 : 0), ye = /* @__PURE__ */ H(() => du(s(), o())), Ee = /* @__PURE__ */ H(() => fu(n(ye), o())), we = /* @__PURE__ */ H(() => w() && !g()), xe = (se, ge) => `${gt(se)} ${se === 1 ? ge : ge + "s"}`, Oe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Le = /* @__PURE__ */ H(() => s()?.sorts ?? []), de = /* @__PURE__ */ H(() => n(Le).flatMap((se, ge) => ge % 2 ? [] : [
    {
      name: Oe[se.value] ?? se.label,
      ways: n(Le).slice(ge, ge + 2)
    }
  ])), Ae = /* @__PURE__ */ H(() => n(de).find(({ ways: se }) => se.some((ge) => ge.value === l()))), V = /* @__PURE__ */ H(() => n(Le).find((se) => se.value === l())?.label ?? "");
  function ie(se) {
    b()(se.dimension, o()[se.dimension].filter((ge) => ge !== se.value));
  }
  function Ue(se, ge) {
    W = ge.currentTarget;
    const { left: _e, width: G } = W.getBoundingClientRect();
    y(ee, _e + G / 2), y(te, n(te) === se ? "" : se, !0);
  }
  function rt(se) {
    se.key !== "Escape" || !n(te) || (y(te, ""), W?.focus({ preventScroll: !0 }));
  }
  function tt() {
    n(he) && ue()(), y(he, !n(he));
  }
  zt(() => {
    if (!n(he)) return;
    const se = setTimeout(() => y(he, !1), 5e3);
    return () => clearTimeout(se);
  });
  function Ke(se) {
    se.target.closest(".out") || y(he, !1), !(!n(te) || se.target.closest(".popover, .pill")) && (se.preventDefault(), se.stopPropagation(), y(te, ""));
  }
  zt(() => {
    g()?.day, n(we), y(te, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", n(te) ? "hidden" : "visible"));
  const at = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const se = document.documentElement.style, ge = new ResizeObserver(() => se.setProperty("--header-h", `calc(${n(ke).offsetHeight}px - var(--header-top))`));
    ge.observe(n(ke));
    for (const [_e, G] of Object.entries(at)) se.setProperty(_e, G);
    return () => {
      ge.disconnect();
      for (const _e in at) se.removeProperty(_e);
    };
  });
  var et = Fp();
  At("keydown", an, rt), At("click", an, Ke, !0);
  var ut = We(et), ht = f(ut);
  let wt;
  var ze = f(ht), nt = p(ht, 2), Je = f(nt), Qe = p(nt, 2);
  {
    var De = (se) => {
      var ge = _p();
      let _e;
      var G = f(ge);
      xs(G, { name: "out" }), B(() => {
        _e = He(ge, 1, "out svelte-cmxzsd", null, _e, { open: n(he) }), ce(ge, "aria-expanded", n(he));
      }), Z("click", ge, tt), x(se, ge);
    };
    $(Qe, (se) => {
      ue() && !g() && se(De);
    });
  }
  var Ve = p(Qe, 2);
  {
    var mt = (se) => {
      var ge = yp();
      pt(ge, 21, () => n(Ee), (_e) => _e.dimension + " " + _e.value, (_e, G) => {
        var pe = wp(), Xe = f(pe), Ze = f(Xe);
        B(() => {
          ce(pe, "aria-label", `Remove ${n(G).title ?? ""}: ${n(G).label ?? ""}`), j(Ze, n(G).label);
        }), Z("click", pe, () => ie(n(G))), x(_e, pe);
      }), x(se, ge);
    };
    $(Ve, (se) => {
      n(Ee).length && !g() && se(mt);
    });
  }
  Mn(ut, (se) => y(ke, se), () => n(ke));
  var Lt = p(ut, 2);
  let Yt;
  var X = f(Lt);
  {
    var oe = (se) => {
      var ge = Tp(), _e = We(ge);
      xr(_e, () => "close", () => "Stop selecting", () => () => I()(!1));
      var G = p(_e, 2), pe = f(G);
      {
        var Xe = (Ne) => {
          var Ye = kp(), Fe = We(Ye), dt = f(Fe), vt = p(Fe, 2);
          {
            var ot = (bt) => {
              var qt = xp(), Gt = f(qt);
              B((Dt) => j(Gt, Dt), [() => xe(m().stacks, "stack")]), x(bt, qt);
            };
            $(vt, (bt) => {
              m().stacks && bt(ot);
            });
          }
          B((bt) => j(dt, bt), [() => xe(m().photos, "photo")]), x(Ne, Ye);
        }, Ze = (Ne) => {
          var Ye = Sp();
          x(Ne, Ye);
        };
        $(pe, (Ne) => {
          m().photos ? Ne(Xe) : Ne(Ze, -1);
        });
      }
      var je = p(G, 2);
      {
        var Be = (Ne) => {
          var Ye = Ep(), Fe = We(Ye), dt = p(Fe, 2);
          {
            var vt = (ot) => {
              var bt = Mp();
              B(() => bt.disabled = D()), Z("click", bt, () => K()()), x(ot, bt);
            };
            $(dt, (ot) => {
              K() && ot(vt);
            });
          }
          Z("click", Fe, () => N()()), x(Ne, Ye);
        };
        $(je, (Ne) => {
          m().photos && Ne(Be);
        });
      }
      x(se, ge);
    }, Pe = (se) => {
      var ge = Ap(), _e = We(ge);
      xr(_e, () => "close", () => "Back to all photos", () => () => M()());
      var G = p(_e, 2);
      xr(G, () => "back", () => "Previous day", () => () => O()(g().previous), () => !g().previous);
      var pe = p(G, 2);
      xr(pe, () => "next", () => "Next day", () => () => O()(g().next), () => !g().next);
      var Xe = p(pe, 2);
      r(Xe), x(se, ge);
    }, Te = (se) => {
      var ge = Rp(), _e = We(ge);
      a(_e, () => "filters", () => "filter", () => "Filters", () => n(Ee).length);
      var G = p(_e, 2);
      a(G, () => "sort", () => "sort", () => "Sort");
      var pe = p(G, 2);
      {
        var Xe = (Be) => {
          a(Be, () => "mix", () => "mix", () => "Style");
        };
        $(pe, (Be) => {
          S() && Be(Xe);
        });
      }
      var Ze = p(pe, 2);
      r(Ze);
      var je = p(Ze, 2);
      xr(je, () => "select", () => "Select", () => () => I()(!0)), x(se, ge);
    };
    $(X, (se) => {
      n(we) ? se(oe) : g() ? se(Pe, 1) : se(Te, -1);
    });
  }
  cn(Lt, (se) => un?.(se));
  var st = p(Lt, 2);
  {
    var lt = (se) => {
      cs(se, {
        label: "Filters",
        get from() {
          return n(ee);
        },
        children: (ge, _e) => {
          var G = zp(), pe = We(G), Xe = p(f(pe), 2);
          {
            var Ze = (Ne) => {
              var Ye = Pp(), Fe = We(Ye), dt = f(Fe), vt = p(Fe, 2);
              B((ot) => j(dt, ot), [
                () => n(ne) === null ? "" : xe(n(ne), "photo")
              ]), Z("click", vt, () => C()()), x(Ne, Ye);
            };
            $(Xe, (Ne) => {
              n(Ee).length && Ne(Ze);
            });
          }
          var je = p(pe, 2), Be = f(je);
          hu(Be, {
            get dimensions() {
              return n(ye);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), x(ge, G);
        },
        $$slots: { default: !0 }
      });
    }, $e = (se) => {
      cs(se, {
        label: "Sort",
        get from() {
          return n(ee);
        },
        children: (ge, _e) => {
          var G = Np(), pe = p(We(G), 2), Xe = f(pe);
          pt(Xe, 21, () => n(de), (Ye) => Ye.name, (Ye, Fe) => {
            var dt = Cp();
            let vt;
            var ot = f(dt), bt = f(ot);
            B(() => {
              vt = He(dt, 1, "item svelte-cmxzsd", null, vt, { on: n(Fe) === n(Ae) }), ce(dt, "aria-checked", n(Fe) === n(Ae)), j(bt, n(Fe).name);
            }), Z("click", dt, () => n(Fe) !== n(Ae) && k()(n(Fe).ways[0].value)), x(Ye, dt);
          });
          var Ze = p(Xe, 2);
          {
            var je = (Ye) => {
              var Fe = Op(), dt = f(Fe);
              Si(dt, () => "Order", () => n(Ae).ways, l, k), x(Ye, Fe);
            };
            $(Ze, (Ye) => {
              n(Ae) && Ye(je);
            });
          }
          var Be = p(Ze, 2);
          {
            var Ne = (Ye) => {
              var Fe = Lp(), dt = p(f(Fe), 2);
              Si(dt, () => "Dates", () => Cl, i, z), da(3, Fe, () => ip, () => ({ duration: 200 })), x(Ye, Fe);
            };
            $(Be, (Ye) => {
              i() !== null && Ye(Ne);
            });
          }
          x(ge, G);
        },
        $$slots: { default: !0 }
      });
    }, Y = (se) => {
      cs(se, {
        label: "Style",
        get from() {
          return n(ee);
        },
        children: (ge, _e) => {
          var G = Ip(), pe = f(G);
          pu(pe, {
            get groups() {
              return S();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return P();
            }
          }), x(ge, G);
        },
        $$slots: { default: !0 }
      });
    }, be = (se) => {
      cs(se, {
        label: "Stacks",
        get from() {
          return n(ee);
        },
        children: (ge, _e) => {
          var G = Dp(), pe = f(G);
          {
            let Xe = /* @__PURE__ */ H(() => s()?.stacking), Ze = /* @__PURE__ */ H(() => !v() && d() !== null && d() === u());
            mu(pe, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Xe);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Ze);
              },
              get onstack() {
                return F();
              }
            });
          }
          x(ge, G);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (se) => {
      cs(se, {
        label: "Zoom",
        get from() {
          return n(ee);
        },
        slim: !0,
        children: (ge, _e) => {
          fp(ge, {
            get size() {
              return e.size;
            },
            get onzoom() {
              return U();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    $(st, (se) => {
      n(te) === "filters" ? se(lt) : n(te) === "sort" ? se($e, 1) : n(te) === "mix" && S() ? se(Y, 2) : n(te) === "stacks" ? se(be, 3) : n(te) === "zoom" && se(Ce, 4);
    });
  }
  B(
    (se, ge) => {
      ce(ht, "aria-busy", v()), wt = He(ht, 1, "svelte-cmxzsd", null, wt, { loading: v() }), j(ze, se), j(Je, ge), Yt = He(Lt, 1, "glass pill svelte-cmxzsd", null, Yt, { picking: n(we) });
    },
    [
      () => g() ? La(g().day, "short") : n(ne) === null ? "Photos" : xe(n(ne), "photo"),
      () => [
        g() ? n(ne) !== null && xe(n(ne), "photo") : n(V),
        n(le) > 0 && xe(n(le), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), x(t, et), Et();
}
Ot(["click"]);
const Bp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Mi = "That photo is no longer in the library.", Ei = "The file for that photo is not where it should be.", qp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Mi,
  "/api/reveal 404": Mi,
  "/api/reveal 403": Ei,
  "/api/reveal 409": Ei
};
function Hp(t, e = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Bp.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: qp[`${r} ${s}`] ?? o, again: !1 };
    const l = e && a.includes("503 (library)");
    return { text: e ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: e ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Yp(t) {
  const e = t - 1;
  return e * e * e + 1;
}
function Up(t, { from: e, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (F) => Math.sqrt(F) * 120, easing: l = Yp } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [d, u] = i.transformOrigin.split(" ").map(parseFloat);
  d /= t.clientWidth, u /= t.clientHeight;
  var h = Kp(t), v = t.clientWidth / a.width / h, g = t.clientHeight / a.height / h, w = e.left + e.width * d, m = e.top + e.height * u, b = a.left + a.width * d, k = a.top + a.height * u, S = (w - b) * v, T = (m - k) * g, P = e.width / a.width, z = e.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + T * T)) : o,
    easing: l,
    css: (F, U) => {
      var C = U * S, O = U * T, M = F + U * P, I = F + U * z;
      return `transform: ${c} translate(${C}px, ${O}px) scale(${M}, ${I});`;
    }
  };
}
function Kp(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var e = t, a = 1; e !== null; )
    a *= +getComputedStyle(e).zoom, e = /** @type {Element | null} */
    e.parentElement;
  return a;
}
function Wp(t) {
  const e = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: e.key };
}
function Gp(t, e) {
  const a = t.filter((r) => r.id !== e.id).map((r) => r.s);
  return { action: "cover", photos: [e.s], over: a };
}
function Vp(t) {
  return { action: "remove", photos: [t.s] };
}
function Xp(t, e = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...e] };
}
function Zp(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Jp = 25;
function Ti(t, e, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = xo(o) * a;
    s + ln + l > e && (r.push([]), s = -ln), r.at(-1).push(l), s += ln + l;
  }
  return r;
}
function Ai(t, e, a) {
  if (!t.length || e <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, e / Math.max(...t.map(xo)));
  const o = (u) => {
    const h = Ti(t, e, u).length;
    return h * u + ln * (h - 1) <= a;
  };
  o(s) && (r = s);
  for (let u = 0; u < Jp && r < s; u++) {
    const h = (r + s) / 2;
    o(h) ? r = h : s = h;
  }
  const l = Ti(t, e, r), i = (u) => u.reduce((h, v) => h + v, 0) + ln * (u.length - 1), c = (e - Math.max(...l.map(i))) / 2, d = (a - l.length * r - ln * (l.length - 1)) / 2;
  return l.flatMap((u, h) => {
    let v = c;
    return u.map((g) => {
      const w = {
        x: Math.round(v),
        y: Math.round(d + h * (r + ln)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return v += g + ln, w;
    });
  });
}
function Ri(t, e) {
  if (!t || !e.w || !e.h) return null;
  const a = t.x + t.w / 2 - (e.x + e.w / 2), r = t.y + t.h / 2 - (e.y + e.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / e.w}, ${t.h / e.h})`;
}
function Qp(t, e) {
  if (!e || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === e.id);
  return a >= 0 ? a : Math.min(e.at, t.length - 1);
}
const qo = (t) => {
  var e = $p();
  x(t, e);
};
var $p = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), e1 = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), t1 = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), n1 = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), a1 = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), r1 = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), s1 = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), o1 = /* @__PURE__ */ E("<div><!> <!></div>"), l1 = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), i1 = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), c1 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), u1 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), d1 = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), f1 = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function h1(t, e) {
  Mt(e, !0);
  const a = (me, Ie = Ct, Ge = Ct, yt = Ct) => {
    var Vt = e1(), Jt = We(Vt), Nt = p(Jt, 2);
    let Kt;
    B(
      (xn, Hn, Re) => {
        ce(Jt, "src", xn), ce(Jt, "decoding", wn && !yt() ? "async" : "sync"), ce(Nt, "src", Hn), ce(Nt, "decoding", n(W) >= 0 ? "sync" : "async"), Kt = He(Nt, 1, "svelte-5g1i2z", null, Kt, Re);
      },
      [
        () => oo(Ie().s),
        () => lo(Ie().s, Math.max(Ge().w, Ge().h) * devicePixelRatio),
        () => ({ loaded: n(K).has(Ie().id) })
      ]
    ), At("load", Nt, () => y(K, new Set(n(K)).add(Ie().id), !0)), x(me, Vt);
  };
  let r = re(e, "frames", 19, () => []), s = re(e, "cover", 3, null), o = re(e, "origin", 3, null), l = re(e, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(e, "caption", 3, async () => null), c = re(e, "onsameday", 3, null), d = re(e, "name", 3, null), u = re(e, "onfix", 3, () => {
  }), h = re(e, "fixing", 3, !1), v = re(e, "still", 3, !1), g = re(e, "back", 3, !1), w = re(e, "forward", 3, !1), m = re(e, "onstep", 3, () => {
  }), b = re(e, "onreveal", 3, null), k = re(e, "onclose", 3, () => {
  }), S = /* @__PURE__ */ ae(Tt(document.documentElement.clientWidth)), T = /* @__PURE__ */ ae(Tt(document.documentElement.clientHeight));
  const P = 84, z = 44, F = /* @__PURE__ */ H(() => n(S) < 640), U = /* @__PURE__ */ H(() => n(F) ? 64 : 28), C = /* @__PURE__ */ H(() => n(F) ? 12 : 72), O = /* @__PURE__ */ H(() => r().length > 1), M = /* @__PURE__ */ H(() => n(O) ? `${r().length} photos in this stack` : "One photo"), I = /* @__PURE__ */ H(() => r().findIndex((me) => me.id === s()));
  let N = /* @__PURE__ */ ae(null), K = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set()));
  const D = /* @__PURE__ */ H(() => Math.max(0, n(S) - n(C) * 2)), ue = /* @__PURE__ */ H(() => Math.max(0, n(T) - n(U) - P)), te = /* @__PURE__ */ H(() => Ai(r(), n(D), n(ue)));
  let ee = /* @__PURE__ */ ae(null);
  const W = /* @__PURE__ */ H(() => Qp(r(), n(ee))), ke = /* @__PURE__ */ H(() => n(te).map((me, Ie) => Ie === n(W) ? Ai([r()[Ie]], n(D), n(ue))[0] : me)), fe = /* @__PURE__ */ H(() => n(W) >= 0 ? `${n(W) + 1} of ${r().length}` : `${r().length} photos`), he = /* @__PURE__ */ H(() => r()[n(W) >= 0 ? n(W) : Math.max(0, n(I))]);
  function ne(me, Ie, Ge) {
    const yt = me.id === s() || Ge === n(W) ? o() : l().get(me.id);
    return yt ? Ri(
      {
        x: yt.left - n(C),
        y: yt.top - n(ye) - n(U),
        w: yt.width,
        h: yt.height
      },
      Ie
    ) : null;
  }
  let le = window.scrollY, ye = /* @__PURE__ */ ae(0);
  zt(() => {
    o(), le = window.scrollY;
  });
  let Ee = /* @__PURE__ */ ae(null);
  const we = /* @__PURE__ */ H(() => n(he)?.id);
  zt(() => {
    const me = n(we);
    let Ie = !0;
    const Ge = setTimeout(
      async () => {
        const yt = await i()(me);
        Ie && y(Ee, yt, !0);
      },
      90
    );
    return () => {
      Ie = !1, clearTimeout(Ge);
    };
  });
  const xe = 220, Oe = 110, Le = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let de = /* @__PURE__ */ ae(null), Ae = null, V = 0;
  const ie = (me) => n(N)?.querySelectorAll(".frame")[me];
  function Ue() {
    Ae?.cancel(), Ae = null, y(de, null);
  }
  async function rt(me, Ie) {
    const Ge = n(N).querySelector(".frames").getBoundingClientRect(), yt = ie(me).getBoundingClientRect();
    if (Ue(), y(ee, Ie, !0), Le() || (y(de, r()[me].id, !0), await Za(), !n(
      N
      // closed meanwhile
    ))) return;
    const Vt = {
      x: yt.left - Ge.left,
      y: yt.top - Ge.top,
      w: yt.width,
      h: yt.height
    }, Jt = ie(me)?.animate({ transform: [Ri(Vt, n(ke)[me]) ?? "none", "none"] }, {
      duration: xe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return Ue();
    Ae = Jt, Jt.onfinish = () => Ae === Jt && Ue();
  }
  let tt = !1;
  function Ke(me, Ie) {
    n(Je) || (tt = Ie, rt(me, { id: r()[me].id, at: me }), n(N).focus({ preventScroll: !0 }));
  }
  async function at() {
    const me = n(W);
    await rt(me, null), tt && n(N) && ie(me)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function et(me) {
    const Ie = n(W) + me;
    Ie < 0 || Ie >= r().length || (Ue(), y(ee, { id: r()[Ie].id, at: Ie }, !0));
  }
  zt(() => {
    n(W), r().length < 2 && y(ee, null), Za().then(() => {
      document.activeElement === document.body && n(N)?.focus({ preventScroll: !0 });
    });
  });
  const ut = 1600;
  let ht = /* @__PURE__ */ ae(!1), wt = 0;
  function ze() {
    y(ht, !1), clearTimeout(wt), wt = setTimeout(() => y(ht, !0), ut);
  }
  const nt = 220;
  let Je = /* @__PURE__ */ ae(!1), Qe = 0;
  function De() {
    n(Je) || (Ue(), y(ye, window.scrollY - le), y(Je, !0), Qe = setTimeout(k(), nt));
  }
  function Ve(me, Ie = !1) {
    if (n(Je)) return;
    if (n(W) < 0) {
      m()(me, Ie);
      return;
    }
    const Ge = performance.now();
    Ie && Ge - V < Oe || (V = Ge, et(me));
  }
  function mt(me) {
    const Ie = [...n(N).querySelectorAll("button:not(:disabled)")].filter((Vt) => Vt.checkVisibility({ visibilityProperty: !0 })), Ge = Ie.indexOf(document.activeElement), yt = Ge >= 0 || document.activeElement === n(N);
    (me.shiftKey ? Ge > 0 : yt && Ge < Ie.length - 1) || (me.preventDefault(), Ie.at(me.shiftKey ? -1 : 0)?.focus());
  }
  function Lt(me) {
    if (!(me.altKey || me.ctrlKey || me.metaKey)) {
      if (me.key === "Tab") {
        mt(me);
        return;
      }
      if (me.key === "Escape") {
        n(W) >= 0 && !n(Je) ? at() : De();
        return;
      }
      if ((me.key === "Enter" || me.key === " ") && me.target === n(N)) {
        if (me.preventDefault(), me.repeat || !n(O)) return;
        n(W) >= 0 ? at() : Ke(Math.max(0, n(I)), !1);
        return;
      }
      me.key !== "ArrowLeft" && me.key !== "ArrowRight" || (me.preventDefault(), Ve(me.key === "ArrowLeft" ? -1 : 1, me.repeat));
    }
  }
  function Yt(me) {
    me.button !== 0 || !n(N).contains(me.target) || me.target.closest(".frame, .lane, .actions") || De();
  }
  bn(() => (n(N)?.focus(), ze(), () => {
    Ae?.cancel(), clearTimeout(wt), clearTimeout(Qe);
  }));
  var X = f1();
  At("keydown", an, Lt), At("pointerdown", an, Yt), At("pointermove", an, ze);
  let oe;
  It(X, "", {}, { "--leave": "220ms" });
  var Pe = f(X);
  let Te, st;
  pt(Pe, 31, r, (me) => me.id, (me, Ie, Ge) => {
    var yt = o1();
    let Vt, Jt;
    var Nt = f(yt);
    {
      var Kt = (rn) => {
        var _n = t1(), ta = f(_n);
        a(ta, () => n(Ie), () => n(ke)[n(Ge)], () => n(Ge) === n(I)), B(() => ce(_n, "aria-label", n(Ge) === n(W) ? "Back to the whole stack" : `Enlarge photo ${n(Ge) + 1} of ${r().length}${n(Ge) === n(I) ? ", the cover" : ""}`)), Z("click", _n, (fa) => n(Ge) === n(W) ? at() : Ke(n(Ge), fa.detail === 0)), x(rn, _n);
      }, xn = (rn) => {
        var _n = n1(), ta = f(_n);
        a(ta, () => n(Ie), () => n(ke)[n(Ge)], () => !0), x(rn, _n);
      };
      $(Nt, (rn) => {
        n(O) ? rn(Kt) : rn(xn, -1);
      });
    }
    var Hn = p(Nt, 2);
    {
      var Re = (rn) => {
        var _n = s1();
        let ta;
        var fa = f(_n);
        {
          var na = (In) => {
            var aa = a1(), Yn = f(aa);
            qo(Yn), x(In, aa);
          }, Qa = (In) => {
            var aa = r1(), Yn = f(aa);
            qo(Yn), Z("click", aa, () => u()("cover", n(Ie))), x(In, aa);
          };
          $(fa, (In) => {
            n(Ge) === n(I) ? In(na) : In(Qa, -1);
          });
        }
        var Yr = p(fa, 2);
        B(() => ta = He(_n, 1, "tools svelte-5g1i2z", null, ta, {
          small: n(ke)[n(Ge)].w < 264,
          tiny: n(ke)[n(Ge)].w < 130
        })), Z("click", Yr, () => u()("remove", n(Ie))), x(rn, _n);
      };
      $(Hn, (rn) => {
        n(O) && d() && rn(Re);
      });
    }
    B(
      (rn, _n) => {
        Vt = He(yt, 1, "frame svelte-5g1i2z", null, Vt, rn), Jt = It(yt, "", Jt, _n);
      },
      [
        () => ({
          cover: n(Ge) === n(I),
          large: n(Ge) === n(W),
          top: n(Ie).id === n(de),
          flies: n(Ge) === n(I) || l().has(n(Ie).id) || n(Je) && n(Ge) === n(W)
        }),
        () => ({
          left: `${n(ke)[n(Ge)].x ?? ""}px`,
          top: `${n(ke)[n(Ge)].y ?? ""}px`,
          width: `${n(ke)[n(Ge)].w ?? ""}px`,
          height: `${n(ke)[n(Ge)].h ?? ""}px`,
          "--flight": ne(n(Ie), n(ke)[n(Ge)], n(Ge))
        })
      ]
    ), hf(yt, () => Up, () => ({ duration: n(W) >= 0 || Le() ? 0 : 220 })), x(me, yt);
  });
  var lt = p(Pe, 2);
  let $e;
  var Y = f(lt);
  {
    var be = (me) => {
      var Ie = l1(), Ge = f(Ie);
      B(() => j(Ge, n(fe))), x(me, Ie);
    };
    $(Y, (me) => {
      n(O) && me(be);
    });
  }
  var Ce = p(Y, 2), se = f(Ce), ge = p(Ce, 2);
  {
    var _e = (me) => {
      var Ie = i1(), Ge = We(Ie);
      let yt;
      var Vt = f(Ge);
      qo(Vt);
      var Jt = p(Vt, 1, !0), Nt = p(Ge, 2), Kt = f(Nt);
      B(() => {
        yt = He(Ge, 1, "crown svelte-5g1i2z", null, yt, { on: n(W) === n(I) }), ce(Ge, "aria-disabled", n(W) === n(I)), j(Jt, n(W) === n(I) ? "Cover" : "Make cover"), j(Kt, n(F) ? "Take out" : "Take out of stack");
      }), Z("click", Ge, () => n(W) !== n(I) && u()("cover", n(he))), Z("click", Nt, () => u()("remove", n(he))), x(me, Ie);
    }, G = (me) => {
      var Ie = c1(), Ge = p(f(Ie)), yt = f(Ge);
      B(
        (Vt) => {
          Ie.disabled = !n(Ee)?.day, j(yt, Vt);
        },
        [() => n(Ee)?.day ? gt(n(Ee).count) : ""]
      ), Z("click", Ie, () => c()(s())), x(me, Ie);
    };
    $(ge, (me) => {
      n(W) >= 0 && d() ? me(_e) : c() && me(G, 1);
    });
  }
  var pe = p(ge, 2);
  {
    var Xe = (me) => {
      var Ie = u1();
      B(() => ce(Ie, "title", n(O) && n(W) < 0 ? "Show the cover in its folder" : null)), Z("click", Ie, () => b()(n(he))), x(me, Ie);
    };
    $(pe, (me) => {
      b() && !(n(F) && n(W) >= 0) && me(Xe);
    });
  }
  var Ze = p(pe, 2);
  {
    var je = (me) => {
      var Ie = d1(), Ge = f(Ie);
      B(() => j(Ge, n(O) ? "Reset stack" : "Put back in stack")), Z("click", Ie, () => u()("reset")), x(me, Ie);
    }, Be = /* @__PURE__ */ H(() => n(W) < 0 && d() && (n(O) || Zp(d())));
    $(Ze, (me) => {
      n(Be) && me(je);
    });
  }
  cn(lt, (me) => un?.(me));
  var Ne = p(lt, 2);
  let Ye, Fe;
  var dt = f(Ne);
  cn(dt, (me) => un?.(me));
  var vt = p(Ne, 2);
  let ot, bt;
  var qt = f(vt);
  cn(qt, (me) => un?.(me));
  var Gt = p(vt, 2);
  let Dt;
  var Ut = f(Gt);
  cn(Ut, (me) => un?.(me)), Mn(X, (me) => y(N, me), () => n(N)), B(
    (me) => {
      oe = He(X, 1, "glass pane svelte-5g1i2z", null, oe, {
        resting: n(ht),
        leaving: n(Je),
        still: v(),
        fixing: h()
      }), ce(X, "aria-label", n(M)), Te = He(Pe, 1, "frames svelte-5g1i2z", null, Te, { one: n(W) >= 0, moving: n(de) !== null }), st = It(Pe, "", st, { inset: `${n(U) ?? ""}px ${n(C) ?? ""}px 84px` }), $e = He(lt, 1, "glass actions svelte-5g1i2z", null, $e, { narrow: n(F) }), j(se, me), Ye = He(Ne, 1, "lane svelte-5g1i2z", null, Ye, { narrow: n(F) }), Fe = It(Ne, "", Fe, {
        width: "44px",
        left: `${(n(F) ? n(C) : (n(C) - z) / 2) ?? ""}px`
      }), ce(dt, "title", `${n(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(dt, "aria-label", n(W) >= 0 ? "Previous in this stack" : "Previous"), dt.disabled = n(W) >= 0 ? n(W) === 0 : !g(), ot = He(vt, 1, "lane svelte-5g1i2z", null, ot, { narrow: n(F) }), bt = It(vt, "", bt, {
        width: "44px",
        right: `${(n(F) ? n(C) : (n(C) - z) / 2) ?? ""}px`
      }), ce(qt, "title", `${n(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(qt, "aria-label", n(W) >= 0 ? "Next in this stack" : "Next"), qt.disabled = n(W) >= 0 ? n(W) === r().length - 1 : !w(), Dt = It(Gt, "", Dt, {
        width: "44px",
        right: `${(n(F) ? n(C) : (n(C) - z) / 2) ?? ""}px`
      }), ce(Ut, "title", n(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ee)?.day ? La(n(Ee).day, n(F) ? "short" : "long") : ""
    ]
  ), Z("click", dt, () => Ve(-1)), Z("click", qt, () => Ve(1)), Z("click", Ut, De), Ja(X, "clientWidth", (me) => y(S, me)), Ja(X, "clientHeight", (me) => y(T, me)), x(t, X), Et();
}
Ot(["click"]);
var v1 = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), g1 = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), p1 = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), m1 = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function b1(t, e) {
  Mt(e, !0);
  let a = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(null);
  async function o() {
    y(r, !0), y(s, null);
    try {
      y(a, await Bt.probe(), !0);
    } catch (v) {
      y(s, String(v), !0);
    } finally {
      y(r, !1);
    }
  }
  var l = m1(), i = f(l), c = f(i), d = p(i, 2);
  {
    var u = (v) => {
      var g = v1(), w = f(g);
      B(() => j(w, n(s))), x(v, g);
    }, h = (v) => {
      var g = jn(), w = We(g);
      {
        var m = (k) => {
          var S = g1(), T = f(S);
          B(
            (P) => j(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(a).formats.join(" ")]
          ), x(k, S);
        }, b = (k) => {
          var S = p1(), T = f(S), P = f(T), z = p(T, 2), F = f(z);
          B(
            (U) => {
              j(P, U), j(F, n(a).command);
            },
            [() => gt(n(a).worklist)]
          ), x(k, S);
        };
        $(w, (k) => {
          n(a).worklist === 0 ? k(m) : k(b, -1);
        });
      }
      x(v, g);
    };
    $(d, (v) => {
      n(s) ? v(u) : n(a) && v(h, 1);
    });
  }
  B(() => {
    i.disabled = n(r), j(c, n(r) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), x(t, l), Et();
}
Ot(["click"]);
var _1 = /* @__PURE__ */ E("<button> </button>"), w1 = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), y1 = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), x1 = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), k1 = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), S1 = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), M1 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), E1 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), T1 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), A1 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function R1(t, e) {
  Mt(e, !0);
  const a = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ ae(null), s = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(null), l = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(null);
  const c = /* @__PURE__ */ H(() => n(r)?.state === "running"), d = /* @__PURE__ */ H(() => n(r)?.snapshot ? n(r).snapshot.split(/[\\/]/).pop() : null), u = /* @__PURE__ */ H(() => n(r)?.steps.find((le) => le.state === "failed"));
  zt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function h() {
    try {
      const le = await Bt.rebuildStatus();
      y(r, le, !0), y(o, null), le.state === "done" && le.started_at !== n(i) && (y(i, le.started_at, !0), e.oncomplete?.());
    } catch (le) {
      y(o, String(le), !0);
    }
  }
  bn(() => {
    h();
  }), zt(() => {
    if (!n(c)) return;
    const le = setInterval(h, 700);
    return () => clearInterval(le);
  });
  async function v() {
    y(s, !0), y(o, null);
    try {
      y(r, await Bt.rebuild(), !0);
    } catch (le) {
      y(o, String(le), !0);
    }
  }
  var g = A1(), w = We(g), m = f(w), b = f(m), k = p(m, 2);
  {
    var S = (le) => {
      var ye = _1();
      let Ee;
      var we = f(ye);
      B(() => {
        Ee = He(ye, 1, "link svelte-1xjbga", null, Ee, { bad: n(r).state === "failed" }), j(we, n(c) ? "Show progress" : n(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", ye, () => y(s, !0)), x(le, ye);
    };
    $(k, (le) => {
      n(r) && n(r).state !== "idle" && le(S);
    });
  }
  var T = p(w, 2), P = f(T), z = f(P), F = f(z), U = p(z, 2);
  {
    var C = (le) => {
      var ye = w1(), Ee = f(ye);
      B(() => j(Ee, n(o))), x(le, ye);
    };
    $(U, (le) => {
      n(o) && le(C);
    });
  }
  var O = p(U, 2), M = f(O);
  {
    var I = (le) => {
      var ye = tn();
      B(() => j(ye, `${n(u) ? `Stopped at “${a[n(u).name] ?? n(u).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), x(le, ye);
    }, N = (le) => {
      var ye = tn("The grid now matches your rules.");
      x(le, ye);
    }, K = (le) => {
      var ye = tn("This can take a few minutes. You can close this and it carries on.");
      x(le, ye);
    };
    $(M, (le) => {
      n(r)?.state === "failed" ? le(I) : n(r)?.state === "done" ? le(N, 1) : n(c) && le(K, 2);
    });
  }
  var D = p(O, 2);
  {
    var ue = (le) => {
      var ye = y1(), Ee = f(ye);
      B(() => j(Ee, n(r).error)), x(le, ye);
    };
    $(D, (le) => {
      n(r)?.state === "failed" && le(ue);
    });
  }
  var te = p(D, 2);
  pt(te, 21, () => n(r)?.steps ?? [], oa, (le, ye) => {
    var Ee = E1(), we = f(Ee), xe = f(we), Oe = f(xe);
    {
      var Le = (ut) => {
        var ht = x1();
        x(ut, ht);
      }, de = (ut) => {
        var ht = k1();
        x(ut, ht);
      }, Ae = (ut) => {
        var ht = S1();
        B(() => ce(ht, "r", n(ye).state === "running" ? 4 : 2)), x(ut, ht);
      };
      $(Oe, (ut) => {
        n(ye).state === "done" ? ut(Le) : n(ye).state === "failed" ? ut(de, 1) : ut(Ae, -1);
      });
    }
    var V = p(we, 2), ie = f(V), Ue = p(ie), rt = f(Ue), tt = p(V, 2), Ke = f(tt), at = p(tt, 2);
    {
      var et = (ut) => {
        var ht = M1(), wt = p(f(ht), 2), ze = f(wt);
        B(
          (nt) => {
            ht.open = n(ye).state === "failed", j(ze, nt);
          },
          [() => n(ye).log.join(`
`)]
        ), x(ut, ht);
      };
      $(at, (ut) => {
        n(ye).log.length && ut(et);
      });
    }
    B(() => {
      He(Ee, 1, _o(n(ye).state), "svelte-1xjbga"), j(ie, a[n(ye).name] ?? n(ye).name), j(rt, `, ${n(ye).state ?? ""}`), j(Ke, n(ye).seconds === null ? "" : n(ye).seconds + " s");
    }), x(le, Ee);
  });
  var ee = p(te, 2);
  {
    var W = (le) => {
      var ye = T1(), Ee = p(f(ye), 6), we = f(Ee);
      B(() => j(we, `python -m photolib.restore_state ${n(d) ?? ""}`)), x(le, ye);
    };
    $(ee, (le) => {
      n(d) && le(W);
    });
  }
  var ke = p(ee, 2), fe = f(ke), he = f(fe), ne = p(fe, 2);
  xl(ne), Mn(T, (le) => y(l, le), () => n(l)), B(() => {
    m.disabled = n(c), j(b, n(c) ? "Applying…" : "Apply to grid"), j(F, n(r)?.state === "done" ? "Applied" : n(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(he, `${n(r)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", m, v), At("close", T, () => y(s, !1)), Z("click", T, (le) => le.target === n(l) && y(s, !1)), Z("click", ne, () => y(s, !1)), x(t, g), Et();
}
Ot(["click"]);
var P1 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Pi = /* @__PURE__ */ E("<option> </option>"), z1 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), C1 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function O1(t, e) {
  Mt(e, !0);
  let a = re(e, "candidate", 3, null), r = re(e, "saving", 3, !1), s = re(e, "counts", 3, null), o = re(e, "busy", 3, !1);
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
  }, d = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, u = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ H(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ H(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ H(() => (a()?.decision ?? "exclude") === "exclude"), w = /* @__PURE__ */ H(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, z = qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const F = `${gt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${z})`;
    return P > 0 ? `Excludes ${F} more.` : `Brings back ${F}.`;
  });
  function m(P, z) {
    const F = { ...a(), [P]: z };
    if (P === "column") {
      const U = i[z] ?? ["="];
      U.includes(F.op) || (F.op = U[0]), F.value = u.has(z) ? 0 : "";
    }
    P === "op" && z === "is null" && (F.value = null), P === "value" && u.has(F.column) && (F.value = Number(z) || 0), e.onedit(F);
  }
  var b = jn(), k = We(b);
  {
    var S = (P) => {
      var z = P1(), F = f(z), U = f(F), C = p(F, 2);
      B((O) => j(U, `Showing ${O ?? ""}.`), [() => so(a()).toLowerCase()]), Z("click", C, function(...O) {
        e.onclear?.apply(this, O);
      }), x(P, z);
    }, T = (P) => {
      var z = C1(), F = f(z), U = f(F), C = f(U);
      C.value = C.__value = "exclude";
      var O = p(C);
      O.value = O.__value = "include";
      var M;
      Fs(U);
      var I = p(U, 2);
      pt(I, 21, () => l, oa, (de, Ae) => {
        var V = Pi(), ie = f(V), Ue = {};
        B(() => {
          j(ie, c[n(Ae)]), Ue !== (Ue = n(Ae)) && (V.value = (V.__value = n(Ae)) ?? "");
        }), x(de, V);
      });
      var N;
      Fs(I);
      var K = p(I, 2);
      pt(K, 21, () => n(h), oa, (de, Ae) => {
        var V = Pi(), ie = f(V), Ue = {};
        B(() => {
          j(ie, d[n(Ae)]), Ue !== (Ue = n(Ae)) && (V.value = (V.__value = n(Ae)) ?? "");
        }), x(de, V);
      });
      var D;
      Fs(K);
      var ue = p(K, 2);
      {
        var te = (de) => {
          var Ae = z1();
          B(() => Pa(Ae, a().value ?? "")), Z("input", Ae, (V) => m("value", V.currentTarget.value)), x(de, Ae);
        };
        $(ue, (de) => {
          n(v) && de(te);
        });
      }
      var ee = p(ue, 2), W = f(ee);
      W.value = W.__value = "end";
      var ke = p(W);
      ke.value = ke.__value = "0";
      var fe;
      Fs(ee);
      var he = p(F, 2), ne = f(he), le = f(ne), ye = f(le), Ee = p(le, 2), we = f(Ee), xe = p(ne, 2), Oe = f(xe), Le = p(xe, 2);
      B(
        (de, Ae, V) => {
          M !== (M = a().decision ?? "exclude") && (U.value = (U.__value = a().decision ?? "exclude") ?? "", hs(U, a().decision ?? "exclude")), N !== (N = a().column) && (I.value = (I.__value = a().column) ?? "", hs(I, a().column)), D !== (D = a().op) && (K.value = (K.__value = a().op) ?? "", hs(K, a().op)), fe !== (fe = de) && (ee.value = (ee.__value = de) ?? "", hs(ee, de)), j(ye, n(w)), ce(Ee, "title", Ae), j(we, V), xe.disabled = r(), j(Oe, r() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Cv(a()),
          () => so(a())
        ]
      ), Z("change", U, (de) => m("decision", de.currentTarget.value)), Z("change", I, (de) => m("column", de.currentTarget.value)), Z("change", K, (de) => m("op", de.currentTarget.value)), Z("change", ee, (de) => m("at", de.currentTarget.value)), Z("click", xe, function(...de) {
        e.onconfirm?.apply(this, de);
      }), Z("click", Le, function(...de) {
        e.onclear?.apply(this, de);
      }), x(P, z);
    };
    $(k, (P) => {
      a() && e.screen.rule === !1 ? P(S) : a() && P(T, 1);
    });
  }
  x(t, b), Et();
}
Ot(["click", "change", "input"]);
var L1 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), N1 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), I1 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), D1 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function F1(t, e) {
  Mt(e, !0);
  let a = re(e, "rules", 19, () => []), r = re(e, "unmatched", 3, null), s = re(e, "busy", 3, !1);
  var o = D1(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var b = L1(), k = f(b);
      B(() => j(k, a().length)), x(m, b);
    };
    $(i, (m) => {
      a().length && m(c);
    });
  }
  var d = p(l, 2), u = f(d), h = p(d, 2), v = f(h);
  pt(v, 19, a, (m) => m.id, (m, b, k) => {
    var S = N1(), T = f(S), P = f(T), z = p(T, 2), F = f(z), U = p(z, 2);
    let C;
    var O = f(U), M = p(U, 2), I = f(M), N = p(M, 2), K = f(N), D = p(K, 2), ue = p(D, 2);
    B(
      (te, ee, W) => {
        j(P, n(k) + 1), ce(z, "title", n(b).predicate), j(F, te), C = He(U, 1, "dec svelte-aof9c2", null, C, { exclude: n(b).decision === "exclude" }), j(O, n(b).decision === "exclude" ? "Exclude" : "Keep"), j(I, `${ee ?? ""} files · ${W ?? ""}`), K.disabled = s() || n(k) === 0, ce(K, "aria-label", `Move rule ${n(k) + 1} up`), D.disabled = s() || n(k) === a().length - 1, ce(D, "aria-label", `Move rule ${n(k) + 1} down`), ue.disabled = s(), ce(ue, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => so(n(b).term),
        () => gt(n(b).paths),
        () => qn(n(b).bytes)
      ]
    ), Z("click", K, () => e.onmove(n(b), n(k) - 1)), Z("click", D, () => e.onmove(n(b), n(k) + 1)), Z("click", ue, () => e.ondelete(n(b))), x(m, S);
  });
  var g = p(v, 2);
  {
    var w = (m) => {
      var b = I1(), k = p(f(b), 6), S = f(k);
      B((T, P) => j(S, `${T ?? ""} files · ${P ?? ""}`), [
        () => gt(r().paths),
        () => qn(r().bytes)
      ]), x(m, b);
    };
    $(g, (m) => {
      r() && m(w);
    });
  }
  B(() => j(u, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), x(t, o), Et();
}
Ot(["click"]);
function uo(t) {
  return t.k ?? t.s;
}
function kr(t) {
  const e = t.m ?? [t];
  return {
    key: uo(t),
    ids: e.map((a) => a.id),
    shas: e.map((a) => a.s)
  };
}
function j1(t, e) {
  const a = new Map(e.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || B1(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function B1(t, e) {
  return t.length === e.length && t.every((a, r) => a === e[r]);
}
function zi(t, e) {
  const a = t.filter((r) => r.key !== e.key);
  return a.length === t.length ? [...t, e] : a;
}
function Ho(t, e, a) {
  if (!a) {
    const s = new Set(e.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...e.filter((s) => !r.has(s.key))];
}
function q1(t) {
  return {
    stacks: t.filter((e) => e.ids.length > 1).length,
    photos: t.reduce((e, a) => e + a.ids.length, 0)
  };
}
function H1(t) {
  const e = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Su(t.stacking)} sort=${t.sort} filters=${e.length ? e.join(",") : "none"}`;
}
function Su(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function Y1(t, e) {
  const a = e.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return H1(t) + `
` + a;
}
function U1() {
  let t = [], e = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, u, h, v = null, g = !1, w = Hr) {
      (!(d === r && u === s && v === o && g === l && w === i) || c[0] !== t[0] || c.length < a) && (e = [], a = 0, r = d, s = u, o = v, l = g, i = w), t = c, !(r <= 0) && (a = gl(e, t, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const d = Sn(e, c, c);
      return d ? Ca(t, e[d[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => e.flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => e[Mu(e, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = Sn(e, c, c);
      if (!d) return -1;
      const u = e[d[0]];
      return (u.top < c ? e[d[0] + 1] ?? u : u).from;
    },
    step: (c, d, u, h) => K1({ rows: e, items: t, width: r, look: s }, c, d, u, h)
  };
}
function Mu(t, e) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= e ? a = s + 1 : r = s;
  }
  return a;
}
function K1({ rows: t, items: e, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, d = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (d !== void 0) return { at: Math.max(0, Math.min(c, d)), goal: null };
  const u = Mu(t, s);
  let h;
  if (o === "ArrowUp") h = u - 1;
  else if (o === "ArrowDown") h = u + 1;
  else if (o === "PageUp") h = Math.min(u - 1, b(t[u].top - l));
  else if (o === "PageDown") h = Math.max(u + 1, b(t[u].top + l));
  else return null;
  const v = Na(t[u], e, a, r)[s - t[u].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= t.length) return { at: s, goal: g };
  const w = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: Na(t[h], e, a, r).reduce(
    (k, S) => w(S) < w(k) ? S : k
  ).index, goal: g };
  function b(k) {
    return Sn(t, k, k)[0];
  }
}
function W1(t, e, a, r = null) {
  const s = [];
  if (t.forEach(({ day: m, top: b }, k) => {
    if (!m) return;
    const S = m.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: m, top: b, end: Math.max(b, Math.min(e, t[k + 1]?.top ?? e)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), d = Math.min(36, Math.floor((a - 12 * c) / i));
  const u = d >= 14;
  u || (c = 14, d = Math.min(36, a / i));
  const h = u ? s.find((m) => m.year === r) ?? s[0] : null, v = i * d + (u ? 12 * c : 0) - Math.max(0, d - c);
  let g = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const b = { year: m.year, y: g, tall: d + (m === h ? 12 * c : 0), slots: Array(12).fill(null) }, k = m === h ? c : Math.max(0, d - c) / 12;
    for (const S of m.held) {
      const T = Number(S.day.slice(5, 7)) - 1, P = l ? 11 - T : T;
      b.slots[P] = { ...S, y: g + c + P * k, tall: k };
    }
    return g += b.tall, b;
  }), pitch: c, named: u, newest: l };
}
function Yo({ rungs: t }, e) {
  const r = (t.filter((l) => l.y <= e).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= e).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (e - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var G1 = /* @__PURE__ */ E("<b> </b>"), V1 = /* @__PURE__ */ E("<div><span> </span> <!></div>"), X1 = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function Z1(t, e) {
  Mt(e, !0);
  let a = re(e, "months", 19, () => []), r = re(e, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ae(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ae(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ae(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ae(!1), d = /* @__PURE__ */ ae(
    !1
    // the pointer is at the edge
  ), u = /* @__PURE__ */ ae(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ H(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ H(() => W1(a(), n(h), n(l), n(u))), g = /* @__PURE__ */ H(() => n(v).rungs), w = /* @__PURE__ */ H(() => n(i) === null || !n(g).length ? null : Yo(n(v), n(i))), m = /* @__PURE__ */ H(() => {
    const I = Array.from({ length: 12 }, (N, K) => Cf(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return n(v).newest ? I.reverse() : I;
  });
  zt(() => {
    const I = n(o)?.slice(0, 4);
    if (n(c) || !I) return;
    const N = setTimeout(() => y(u, I, !0), s);
    return () => clearTimeout(N);
  });
  let b = null;
  zt(() => {
    r() || !a().length || (b = null, on(S));
  });
  function k({ day: I, top: N }) {
    window.scrollTo(0, N), b = { day: I, y: window.scrollY }, S();
  }
  function S() {
    b?.y !== window.scrollY && (b = null);
    const I = b ? b.day : e.dayAt(window.scrollY);
    I !== void 0 && I?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, I, !0), n(o) && y(u, n(u) ?? n(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const T = (I) => Math.max(0, Math.min(n(l), I.clientY - I.currentTarget.getBoundingClientRect().top));
  function P(I) {
    I.button !== 0 || !n(g).length || (I.preventDefault(), I.currentTarget.setPointerCapture(I.pointerId), y(c, !0), y(i, T(I), !0), k(Yo(n(v), n(i))));
  }
  function z(I) {
    const N = n(i);
    y(i, T(I), !0), n(c) && n(i) !== N && k(Yo(n(v), n(i)));
  }
  function F(I) {
    y(c, !1), y(i, null), I.pointerType !== "mouse" && y(d, !1);
  }
  function U() {
    n(c) || (y(d, !1), y(i, null));
  }
  var C = X1();
  let O, M;
  pt(C, 21, () => a().length > 1 ? n(g) : [], (I) => I.year, (I, N) => {
    const K = /* @__PURE__ */ H(() => n(o)?.startsWith(n(N).year));
    var D = V1();
    let ue, te;
    var ee = f(D);
    let W;
    var ke = f(ee), fe = p(ee, 2);
    pt(fe, 17, () => n(N).slots, oa, (he, ne, le) => {
      var ye = G1();
      let Ee;
      It(ye, "", {}, { "--slot": le + 1 });
      var we = f(ye);
      B(
        (xe) => {
          Ee = He(ye, 1, "svelte-13u5rpl", null, Ee, xe), j(we, n(ne) ? n(m)[le] : "");
        },
        [
          () => ({
            none: !n(ne),
            here: n(K) && n(ne)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ne) && n(ne).day === n(w)?.day
          })
        ]
      ), x(he, ye);
    }), B(
      (he, ne) => {
        ue = He(D, 1, "rung svelte-13u5rpl", null, ue, { open: n(v).named && n(N).year === n(u) }), te = It(D, "", te, { "--y": `${n(N).y ?? ""}px` }), W = He(ee, 1, "svelte-13u5rpl", null, W, he), j(ke, ne);
      },
      [
        () => ({
          here: n(K),
          aim: n(w)?.day.startsWith(n(N).year)
        }),
        () => n(N).year.slice(2)
      ]
    ), x(I, D);
  }), B(() => {
    O = He(C, 1, "edge svelte-13u5rpl", null, O, { using: n(d) }), ce(C, "hidden", r()), M = It(C, "", M, { "--pitch": `${n(v).pitch ?? ""}px` });
  }), At("pointerenter", C, () => y(d, !0)), Z("pointerdown", C, P), Z("pointermove", C, z), Z("pointerup", C, F), At("pointercancel", C, F), At("pointerleave", C, U), Ja(C, "clientHeight", (I) => y(l, I)), x(t, C), Et();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const ir = 640, J1 = ir * ir / 2, Ea = 32, Ci = 24, Oi = 8, Q1 = 3, $1 = 15e3, em = 2, tm = 4, nm = 80;
function am(t, e, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), d = [], u = [];
  let h = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), m = 0, b = 0, k = 0, S = 0, T = !1, P = !1;
  function z(N) {
    if (!P) {
      h = N.slice(0, Ea * (T ? s.length : Ci)), v = new Set(h);
      for (let K = h.length - 1; K >= 0; K--) {
        const D = o.get(h[K]);
        D !== void 0 && (o.delete(h[K]), o.set(h[K], D));
      }
      F();
    }
  }
  function F() {
    const N = performance.now();
    for (; !P && k < Q1 && d.length < Oi * 2; ) {
      const K = [];
      for (const D of h)
        if (!(o.has(D) || i.has(D) || N - (c.get(D) ?? -1 / 0) < $1) && K.push(D) === Oi)
          break;
      if (!K.length) return;
      for (const D of K) i.add(D);
      U(K);
    }
  }
  async function U(N) {
    k++;
    try {
      const K = await fetch("/g?l=" + N.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const D = new Uint8Array(await K.arrayBuffer());
      let ue = N.length;
      N.forEach((te, ee) => {
        if (D[ee] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        d.push({ hash: te, data: D.subarray(ue, ue += J1) });
      });
    } catch {
      for (const K of N)
        c.set(K, performance.now()), i.delete(K);
    }
    k--, !P && (d.length && !S && (S = requestAnimationFrame(M)), F());
  }
  function C() {
    for (; !T; ) O();
    if (l.length) return l.pop();
    for (const [N, K] of o)
      if (!(v.has(N) || g.has(N)))
        return o.delete(N), K;
    return null;
  }
  function O() {
    const N = t.createTexture();
    if (t.bindTexture(r, N), t.texStorage3D(r, 1, e, ir, ir, Ea), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(N), T = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const K = s.push(N) * Ea - Ea;
    for (let D = Ea - 1; D >= 0; D--) l.push(K + D);
    T = s.length === Ci;
  }
  function M() {
    if (S = 0, P) return;
    for (; u.length && t.getSyncParameter(u[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(u.shift());
    const N = performance.now() + 2;
    for (; d.length && u.length < tm && performance.now() < N; ) {
      for (let K = 0; K < em && d.length; ) {
        const { hash: D, data: ue } = d.shift();
        if (i.delete(D), !v.has(D)) continue;
        const te = C();
        if (te === null) {
          c.set(D, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(te / Ea)]), t.compressedTexSubImage3D(r, 0, 0, 0, te % Ea, ir, ir, 1, e, ue), o.set(D, te), w.add(D), K++;
      }
      u.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    d.length && (S = requestAnimationFrame(M)), w.size && !b && (b = setTimeout(I, Math.max(0, m + nm - performance.now()))), F();
  }
  function I() {
    b = 0, m = performance.now();
    const N = w;
    w = /* @__PURE__ */ new Set(), a(N);
  }
  return {
    SIDE: ir,
    want: z,
    /** Where a photograph's is, or null. */
    find(N) {
      const K = o.get(N);
      return K === void 0 ? null : { texture: s[Math.floor(K / Ea)], layer: K % Ea };
    },
    /** These stay where they are until something else is pinned. */
    pin(N) {
      g = N;
    },
    stop() {
      P = !0, cancelAnimationFrame(S), clearTimeout(b), d.length = 0, o.clear();
    }
  };
}
const Ka = 256, Li = Ka * Ka / 2, rm = 0.9, Sr = 256, sm = 128, om = 64, Ni = 2, lm = 2, im = 5e3, cm = 8, um = 16, dm = 4, fm = 5, Ii = 1, Di = [4, 4, 4, 4, 3, 2], Uo = 21, Kl = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, hm = 12, vm = `#version 300 es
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
}`, gm = `#version 300 es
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
function ml(t, e, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = e / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Fi(t, e, { x: a, y: r, w: s, h: o }) {
  return Hl(t, e, s, o).map(({ rest: l }) => {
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
const bl = (t) => t > Ka * rm;
function pm(t, e, a, r, s) {
  const o = s ? a - e * (1 + Ii) : e * Ii;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function mm(t) {
  const e = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, vm], [t.FRAGMENT_SHADER, gm]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(e, s);
  }
  return t.linkProgram(e), t.getProgramParameter(e, t.LINK_STATUS) ? e : null;
}
function bm(t, e) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? mm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, w = !1, m = !1;
  r.useProgram(o);
  const b = (ze) => r.getUniformLocation(o, ze), k = b("size"), S = b("from"), T = b("to"), P = b("turn"), z = b("spread"), F = b("side"), U = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, U);
  for (const ze of Di.keys())
    r.enableVertexAttribArray(ze), r.vertexAttribDivisor(ze, 1);
  r.enable(r.BLEND);
  const C = am(r, l, (ze) => {
    for (const nt of ze) Oe.has(nt) && (de = !0);
    de && e.arrived();
  }), O = [];
  let M = 0, I = !1, N = 0, K = 0;
  function D() {
    for (; !m && !w && !I && M < Ni && M + O.length < Ni + lm; ) {
      const ze = e.next(om);
      if (!ze.length) break;
      for (const nt of ze) u.add(nt);
      te(ze);
    }
    m || M || O.length || (h.size && !w && !K && N < cm && (K = setTimeout(ue, im * 2 ** Math.min(N++, 4))), e.idle());
  }
  function ue() {
    clearTimeout(K), K = 0, I = !1;
    for (const ze of h) u.delete(ze);
    h.clear(), D();
  }
  async function te(ze) {
    M++;
    try {
      const nt = await fetch("/g?s=" + ze.join("."));
      if (!nt.ok) throw new Error(String(nt.status));
      const Je = new Uint8Array(await nt.arrayBuffer()), Qe = ze.filter((De, Ve) => Je[Ve] === 1);
      Qe.length && (O.push({ hashes: Qe, data: Je.subarray(ze.length) }), N = 0), ze.forEach((De, Ve) => Je[Ve] === 1 || h.add(De));
    } catch {
      for (const nt of ze) h.add(nt);
      I = !0;
    }
    M--, !m && (O.length && ke(), D());
  }
  const ee = [];
  let W = 0;
  function ke() {
    !W && !m && (W = requestAnimationFrame(fe));
  }
  function fe() {
    if (W = 0, m) return;
    for (; ee.length && r.getSyncParameter(ee[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(ee.shift());
    const ze = performance.now() + 2;
    let nt = !1;
    for (; O.length && !w && ee.length < dm && performance.now() < ze; ) {
      const Je = O[0], Qe = g % Sr;
      if (Qe === 0 && !he()) break;
      const De = Math.min(um, Je.hashes.length, Sr - Qe);
      r.bindTexture(i, v[Math.floor(g / Sr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        Qe,
        Ka,
        Ka,
        De,
        l,
        Je.data.subarray(0, De * Li)
      );
      for (const Ve of Je.hashes.splice(0, De))
        d.set(Ve, g++), xe.has(Ve) && (de = !0);
      Je.data = Je.data.subarray(De * Li), Je.hashes.length || O.shift(), ee.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), nt = !0;
    }
    w && (O.length = 0), nt && e.arrived(), O.length && ke(), D();
  }
  function he() {
    if (v.length >= sm)
      return w = !0, !1;
    const ze = r.createTexture();
    return r.bindTexture(i, ze), r.texStorage3D(i, 1, l, Ka, Ka, Sr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(ze), w = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(ze), !0);
  }
  let ne = 0, le = 0, ye = 0, Ee = 0, we = !0;
  const xe = /* @__PURE__ */ new Set(), Oe = /* @__PURE__ */ new Set();
  let Le = /* @__PURE__ */ new Set(), de = !1, Ae = "";
  function V() {
    const ze = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ze === Ae && !we) return !1;
    Ae = ze;
    const { rim: nt, ink: Je, drops: Qe, shine: De, dim: Ve } = Kl[Ae];
    return r.uniform1f(b("px"), Ee), r.uniform4fv(b("rim"), nt), r.uniform3fv(b("shadow"), Je), r.uniform3fv(b("drops"), Qe), r.uniform1f(b("shine"), De), r.uniform1f(b("dim"), Ve), !0;
  }
  function ie(ze, nt, Je) {
    nt === le && ze === ye && Je === Ee || (le = nt, ye = ze, Ee = Je, a.width = Math.round(ze * Je), a.height = Math.round(nt * Je), a.style.width = ze + "px", a.style.height = nt + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), we = !0);
  }
  function Ue({ rows: ze, items: nt, width: Je, look: Qe, top: De, upward: Ve, vh: mt, whole: Lt, between: Yt }) {
    if (m || Je <= 0) return;
    const X = window.devicePixelRatio || 1, oe = Math.min(mt * fm, Math.ceil(Lt), Math.floor(c / X));
    if (a.hidden = oe <= 0, a.hidden) return;
    ie(Je, oe, X), V() && (we = !0);
    const Pe = pm(De, mt, le, Lt, Ve), Te = De - ne < mt * (Ve ? 2 : 0.25) && ne > 0 || ne + le - De - mt < mt * (Ve ? 0.25 : 2) && ne + le < Lt;
    if (!we && (!Te || Pe === ne)) return;
    we = !1, ne = Pe, a.style.transform = "translateY(" + ne + "px)";
    const st = [], lt = Yt(ne, ne + le);
    for (let Y = lt ? lt[0] : 0; lt && Y <= lt[1]; Y++) {
      const { top: be, height: Ce } = ze[Y];
      for (const { index: se, x: ge, w: _e, dy: G } of Na(ze[Y], nt, Je, Qe)) {
        const pe = { x: ge, y: be + G, w: _e, h: Ce - G };
        st.push({ index: se, a: pe, b: pe, fade: 0 });
      }
    }
    const $e = rt(st, nt, Qe, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, U), r.bufferData(r.ARRAY_BUFFER, $e.data, r.STREAM_DRAW), tt($e);
  }
  function rt(ze, nt, Je, Qe, De) {
    const Ve = Ee;
    xe.clear(), Oe.clear(), Le = /* @__PURE__ */ new Set(), de = !1;
    const mt = [[], []];
    let Lt = 0;
    const Yt = (Te, st, lt, $e, Y, be, Ce) => {
      let se = d.get(Te.s);
      se === void 0 && (xe.add(Te.s), se = d.get(st.s), Te = st);
      let ge = se === void 0 ? null : v[Math.floor(se / Sr)], _e = se === void 0 ? -1 : se % Sr;
      const G = bl(Math.max($e.w, $e.h, Y.w, Y.h) * Ve);
      if (be <= 0 && (G || se === void 0)) {
        const Ye = C.find(Te.s);
        Ye && ({ texture: ge, layer: _e } = Ye), G && (Ye ? Le : Oe).add(Te.s);
      }
      const [pe, Xe] = ml(Te, $e.w, $e.h), [Ze, je] = $e === Y ? [pe, Xe] : ml(Te, Y.w, Y.h), Be = mt[Ce ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let Ne = Be.get(ge);
      Ne || Be.set(ge, Ne = []), Ne.push(
        $e.x * Ve,
        ($e.y - Qe) * Ve,
        $e.w * Ve,
        $e.h * Ve,
        Y.x * Ve,
        (Y.y - De) * Ve,
        Y.w * Ve,
        Y.h * Ve,
        pe,
        Xe,
        Ze,
        je,
        _e,
        (be < 0 ? 3 : 5) * Ve,
        be,
        Ce,
        lt[0],
        lt[1],
        lt[2],
        Math.min($e.shown ?? $e.h, $e.h) * Ve,
        Math.min(Y.shown ?? Y.h, Y.h) * Ve
      ), Lt++;
    };
    for (const { index: Te, a: st, b: lt, fade: $e } of ze) {
      const Y = nt[Te], be = d.has(Y.s) ? [0, 0, 0] : e.colour(Y);
      if (!be) {
        xe.add(Y.s);
        continue;
      }
      const Ce = pl(Je, Y);
      if (Yt(Y, Y, be, st, lt, Ce.length ? 0 : -1, $e), !Ce.length) continue;
      const se = Fi(Je, Ce.length, st), ge = st === lt ? se : Fi(Je, Ce.length, lt);
      Ce.forEach((_e, G) => Yt(_e, Y, be, se[G], ge[G], G + 1, $e));
    }
    for (const Te of mt) Te.reverse();
    const X = new Float32Array(Lt * Uo);
    let oe = 0;
    for (const Te of mt.flat())
      for (const st of Te?.values() ?? [])
        X.set(st, oe), oe += st.length;
    const Pe = mt.map(
      (Te) => Te.filter(Boolean).map(
        (st) => [...st].map(([lt, $e]) => ({ texture: lt, floats: $e.length }))
      )
    );
    return { data: X, passes: Pe };
  }
  function tt({ passes: ze }) {
    let nt = 0;
    for (const Je of ze)
      for (const Qe of Je) {
        Je.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, hm * Ee), Ke(nt, Qe.reduce((De, { floats: Ve }) => De + Ve, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, 0);
        for (const { texture: De, floats: Ve } of Qe)
          r.bindTexture(i, De), r.uniform1f(F, v.includes(De) ? Ka : C.SIDE), Ke(nt, Ve), nt += Ve;
      }
  }
  function Ke(ze, nt) {
    let Je = ze * 4;
    Di.forEach((Qe, De) => {
      r.vertexAttribPointer(De, Qe, r.FLOAT, !1, Uo * 4, Je), Je += Qe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, nt / Uo);
  }
  const at = r.createBuffer();
  let et = null;
  function ut(ze, nt, Je, { width: Qe, top: De, vh: Ve }) {
    if (m) return;
    const mt = window.devicePixelRatio || 1;
    a.hidden = !1, ie(Qe, Math.max(le, Ve), mt), (De < ne || De + Ve > ne + le) && (ne = De < ne ? De : De + Ve - le, a.style.transform = "translateY(" + ne + "px)"), V(), we = !0, r.bindBuffer(r.ARRAY_BUFFER, at), (et?.near !== ze.near || de) && (et = { near: ze.near, set: rt(ze.near, ze.items, ze.look, ...ze.down) }, r.bufferData(r.ARRAY_BUFFER, et.set.data, r.STATIC_DRAW), C.pin(Le)), r.uniform1f(S, (nt[0] + De - ne) * mt), r.uniform1f(T, (nt[1] + De - ne) * mt), r.uniform1f(P, Je), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + le - De - Ve) * mt), a.width, Math.ceil(Ve * mt) + 1), tt(et.set), r.disable(r.SCISSOR_TEST);
  }
  function ht() {
    et = null, C.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(P, 0), we = !0;
  }
  function wt() {
    m = !0, clearTimeout(K), cancelAnimationFrame(W), O.length = 0, d.clear(), C.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (wt(), e.lost());
  }), t.prepend(a), {
    paint: Ue,
    glide: ut,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ht,
    /** Whether a photograph's picture is here to draw. */
    has: (ze) => d.has(ze),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (ze) => Le.has(ze),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ze) => u.has(ze),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, I ? ue() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      we = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return de && (we = !0), de;
    },
    destroy() {
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const sn = 8, sr = 18, Ua = 5, fo = 24, _m = 1, wm = 400, ym = 380, ji = 50, xm = 16, Eu = (t, e, a) => t + (e - t) * a;
function Ko(t, e, a, r, s = () => 0) {
  return Hl(t, e, a, r).map(({ rest: o, open: l }, i) => {
    const c = Eu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const zr = ([t, e, a], r = 1) => `rgb(${t * 255} ${e * 255} ${a * 255} / ${r})`, Bi = /* @__PURE__ */ new Map();
function km(t, e) {
  const a = `${t} ${e}`;
  let r = Bi.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Kl[t];
  r = document.createElement("canvas"), r.width = Math.round((fo * 2 + 1) * e), r.height = Math.round((sn * 2 + sr + 24) * e);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(e, e);
  const c = (d) => {
    i.beginPath(), i.roundRect(sn - d, sn - d, fo * 2 + 1 - (sn - d) * 2, 200, Ua + d);
  };
  c(0), i.fillStyle = zr(o);
  for (const [d, u, h] of [l.slice(3), l.slice(0, 3)])
    h && (i.shadowColor = zr(o, h), i.shadowOffsetY = d * e, i.shadowBlur = u * 2 * e, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = zr(s, s[3]), i.fill(), Bi.set(a, r), r;
}
function Sm(t) {
  const e = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  let l = 0;
  function i(u) {
    u && r.add(u), l ||= requestAnimationFrame((h) => {
      l = 0;
      for (const v of s) v.draw(h);
      for (const v of [...r].slice(0, _m))
        r.delete(v), v.draw(h);
      (r.size || s.size) && i();
    });
  }
  async function c(u, h) {
    const v = new AbortController();
    a.set(u, { halt: v, decks: h });
    let g = null;
    try {
      const w = await fetch(t(u), { priority: "low", signal: v.signal });
      w.ok && (g = await createImageBitmap(await w.blob()));
    } catch {
    }
    if (!v.signal.aborted) {
      a.delete(u), g && (e.set(u, g), e.size > wm && e.delete(e.keys().next().value));
      for (const w of h) w.came(u);
    }
  }
  function d() {
    const u = document.createElement("canvas");
    u.className = "deck", u.setAttribute("aria-hidden", "true"), u.hidden = !0;
    const h = u.getContext("2d", { willReadFrequently: !0 }), v = /* @__PURE__ */ new Set();
    let g = null, w = !1, m = 0, b = 0, k = [], S = [];
    const T = { came: P, draw: z };
    function P(C) {
      v.delete(C), v.size || i(T);
    }
    function z(C, O = !1) {
      if (!g) return;
      const { frames: M, w: I, h: N, look: K, tint: D } = g;
      let ue = !1;
      S = M.map((Ee, we) => {
        const xe = Math.min(1, Math.max(0, (C - b - ji - (we + 1) * xm) / ym));
        return ue ||= xe < 1 && k[we] !== m, Eu(k[we] ?? 0, m, 1 - (1 - xe) ** 3);
      }), ue ? s.add(T) : s.delete(T);
      const te = window.devicePixelRatio || 1, ee = Ko(K, M.length, I, N, () => 1), W = Math.ceil(sn - ee[ee.length - 1].y), ke = Math.round((I + sn * 2) * te), fe = Math.round((W + sr) * te);
      (u.width !== ke || u.height !== fe) && (u.width = ke, u.height = fe, u.style.width = I + sn * 2 + "px", u.style.height = W + sr + "px", u.style.top = -W + "px", u.style.left = -sn + "px");
      const he = document.documentElement.dataset.theme === "light" ? "light" : "dark", ne = w ? getComputedStyle(u).getPropertyValue("--accent") : "";
      h.setTransform(1, 0, 0, 1, 0, 0), h.clearRect(0, 0, ke, fe), h.setTransform(te, 0, 0, te, sn * te, W * te);
      const le = Ko(K, M.length, I, N, (Ee) => S[Ee]);
      for (let Ee = le.length - 1; Ee >= 0; Ee--)
        F(le[Ee], M[Ee], D, Ee + 1, he, te, ne, O);
      if (O) return;
      const ye = h.createLinearGradient(0, Ua - 1, 0, sr);
      ye.addColorStop(0, "rgb(0 0 0 / 0)"), ye.addColorStop(1, "rgb(0 0 0 / 1)"), h.globalCompositeOperation = "destination-out", h.fillStyle = ye, h.fillRect(-sn, Ua - 1, I + sn * 2, sr), h.globalCompositeOperation = "source-over";
    }
    function F({ x: C, y: O, w: M, h: I }, N, K, D, ue, te, ee, W) {
      const { shine: ke, dim: fe, rim: he } = Kl[ue];
      if (W) {
        const Oe = (Le, de) => {
          h.beginPath(), h.roundRect(C - Le, O - Le, M + Le * 2, sr - O + Ua * 2, Ua + Le), h.fillStyle = de, h.fill();
        };
        Oe(1, zr(he, he[3])), Oe(0, zr(K.map((Le) => Le * (1 - fe * D))));
        return;
      }
      const ne = km(ue, te), le = Math.min(fo, M / 2 + sn) * te, ye = Math.min(I, sr - O), Ee = (Oe, Le, de, Ae, V) => h.drawImage(ne, Oe, 0, Le, V * te, de, O - sn, Ae, V);
      Ee(0, le, C - sn, le / te, sn + ye), Ee(fo * te, te, C - sn + le / te, M + sn * 2 - le * 2 / te, sn + 1), Ee(ne.width - le, le, C + M + sn - le / te, le / te, sn + ye);
      const we = (Oe = 0) => h.roundRect(C, O + Oe, M, ye + Ua, [Ua, Ua, 0, 0]);
      h.save(), h.beginPath(), we(), h.fillStyle = zr(K), h.fill(), h.clip();
      const xe = e.get(N.s);
      if (xe) {
        const [Oe, Le] = ml({ w: xe.width, h: xe.height }, M, I), [de, Ae] = [xe.width * Oe, xe.height * Le], [V, ie] = [(xe.width - de) / 2, (xe.height - Ae) / 2];
        h.drawImage(xe, V, ie, de, Ae * ye / I, C, O, M, ye);
      }
      h.globalAlpha = ee ? 0.5 : fe * D, h.fillStyle = ee || "#000", h.fillRect(C, O, M, ye), ke && (h.beginPath(), we(), we(1), h.globalAlpha = ke, h.fillStyle = "#fff", h.fill("evenodd")), h.restore();
    }
    function U() {
      for (const C of v) {
        const O = a.get(C);
        O && (O.decks.delete(T), !O.decks.size && (O.halt.abort(), a.delete(C)));
      }
      v.clear();
    }
    return {
      el: u,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. */
      show(C, O, M, I, N) {
        U(), g = { frames: C, w: O, h: M, look: I, tint: N ?? [0.12, 0.12, 0.14] }, u.hidden = !1, o.add(T), [m, b, k] = [0, 0, C.map(() => 0)];
        for (const { s: K } of C) {
          const D = e.get(K);
          if (D) {
            e.delete(K), e.set(K, D);
            continue;
          }
          v.add(K), a.has(K) ? a.get(K).decks.add(T) : c(K, /* @__PURE__ */ new Set([T]));
        }
        z(performance.now(), v.size > 0);
      },
      /** The cover is another size. */
      resize(C, O) {
        g && (Object.assign(g, { w: C, h: O }), z(performance.now()));
      },
      hide() {
        g && (U(), g = null, w = !1, u.hidden = !0, o.delete(T), r.delete(T), s.delete(T));
      },
      /** Pointed at, or not any more. */
      open(C) {
        !g || m === Number(C) || ([k, m, b] = [S, Number(C), performance.now()], C || (b -= ji), s.add(T), i(T));
      },
      /** Selected, or not any more. */
      wash(C) {
        w !== C && (w = C, g && i(T));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!g) return /* @__PURE__ */ new Map();
        const C = Ko(g.look, g.frames.length, g.w, g.h, (O) => S[O]);
        return new Map(g.frames.map(({ id: O }, M) => [O, C[M]]));
      }
    };
  }
  return {
    create: d,
    /** The light on them has changed. */
    redraw() {
      for (const u of o) i(u);
    },
    destroy() {
      cancelAnimationFrame(l);
      for (const { halt: u } of a.values()) u.abort();
      a.clear(), e.clear();
    }
  };
}
const Mm = 1.35, Em = 1.55, Tm = 1.1, Am = 25, Rm = 15;
function Pm({ size: t, speed: e }, a, r, s = !1) {
  const o = s ? Am : Rm, l = r / 1e3, i = Math.log(t / a), c = (e + o * i) * l, d = Math.exp(-o * l), u = (i + c) * d, h = (e - o * c) * d;
  return Math.abs(u) < 4e-4 && Math.abs(h) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(u), speed: h };
}
function qi(t, e, a = null) {
  const r = e > t, s = (i, c) => r ? i / c : c / i, o = Yl.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? Em : Mm));
  return a ? l.find((i) => s(a(i), a(t)) >= Tm) ?? l.at(-1) ?? null : l.filter((i) => s(e, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hi = (t, e, a) => Math.log(t / e) / Math.log(a / e);
function zm(t, e) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - e : e) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Cm({ middle: t, y: e, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, e - t));
}
function Om(t, e, a, r) {
  const s = (m, b) => {
    const k = m.rows[b];
    return Na(k, m.items, m.width, m.look).map(({ index: S, x: T, w: P, dy: z }) => ({
      index: S,
      x: T,
      y: k.top + z,
      w: P,
      h: k.height - z,
      top: k.top
    }));
  }, o = Sn(t.rows, ...a), l = Sn(e.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, e.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, e.rows[l[1]].to), { ofA: d, ofB: u } = Nm(t.rows, e.rows, i, c, t.middle, a[1] - a[0]), h = [], v = ({ x: m, w: b }) => m + b <= 0 || m >= t.width, g = (m, [b, k]) => m.top + m.height >= b && m.top <= k;
  for (const [m, b] of d) {
    if (!g(t.rows[m], a) && !g(e.rows[b], r)) continue;
    const k = s(t, m), S = s(e, b), T = Math.max(k[0].index, S[0].index), P = Math.min(k[k.length - 1].index, S[S.length - 1].index), z = (F, U) => F[U - F[0].index];
    for (const F of k) {
      const { index: U } = F, C = U >= T && U <= P, O = U < T ? T : P, M = C ? z(S, U) : Yi(F, z(k, O), z(S, O));
      h.push({ index: U, a: F, b: M, only: C ? 0 : -1, fade: C || v(M) ? 0 : -1 });
    }
    for (const F of S) {
      const { index: U } = F;
      if (U >= T && U <= P) continue;
      const C = U < T ? T : P, O = Yi(F, z(S, C), z(k, C));
      h.push({ index: U, a: O, b: F, only: 1, fade: v(O) ? 0 : 1 });
    }
  }
  const w = (m, b, k, S, T) => {
    const [P, z] = ho(m.rows, i, c);
    for (let F = P; F <= z; F++) {
      if (S.has(F) || !g(m.rows[F], k)) continue;
      const U = Im(m, b, S, F);
      for (const C of s(m, F)) {
        const O = U(C);
        h.push({ index: C.index, a: T < 0 ? C : O, b: T < 0 ? O : C, only: T, fade: T });
      }
    }
  };
  return w(t, e, a, d, -1), w(e, t, r, u, 1), h;
}
function ho(t, e, a) {
  const r = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(e), r(a - 1)];
}
function Lm(t, e, a) {
  let [r] = ho(t, e, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(e, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - e));
}
function Nm(t, e, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ho(t, a, r), [c, d] = ho(e, a, r), u = [];
  for (let g = l, w = c; g <= i && w <= d; ) {
    const m = Math.min(t[g].to, e[w].to) - Math.max(t[g].from, e[w].from), b = Math.abs(t[g].top + t[g].height / 2 - s);
    m > 0 && u.push({ i: g, j: w, worth: m / (1 + 2 * b / o) }), t[g].to < e[w].to ? g++ : w++;
  }
  u.sort((g, w) => w.worth - g.worth);
  const h = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: g, j: w } of u)
    h.has(g) || v.has(w) || (h.set(g, w), v.set(w, g));
  return { ofA: h, ofB: v };
}
function Yi(t, e, a) {
  const r = a.h / e.h, o = t.x > e.x ? a.x + a.w + (t.x - e.x - e.w) * r : a.x + (t.x - e.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function Im(t, e, a, r) {
  const s = e.size / t.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = r + v; t.rows[g] && Math.abs(g - r) < 12; g += v)
      if (a.has(g)) return { here: o(t.rows[g]), there: o(e.rows[a.get(g)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), d = l(1), u = c ?? d ?? { here: t.middle, there: e.middle }, h = c && d ? c.there + (d.there - c.there) * (i - c.here) / (d.here - c.here) : u.there + (i - u.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const Ui = 2500, Dm = 6e4, Ki = 2, Fm = 200, Wi = 0.5, jm = 2, Bm = 2, qm = 3e3, Hm = 4, Gi = 1, Wo = 2, Vi = 4, Ym = 3e7, Go = 1.2, Bs = 110, Um = 40, Km = 2200, Xi = 120, Wm = 450, Gm = 4, Vm = 80, Zi = 150, Ji = 4, Qi = 1, Xm = 200, nn = /* @__PURE__ */ new WeakMap();
function Zm(t) {
  return nn.get(t).photo.getBoundingClientRect();
}
function Jm(t) {
  const { cards: e, photo: a, deck: r } = nn.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: d, h: u }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, d, u));
  for (const l of e)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Qm(t, e, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], d = [];
  let u = null;
  const h = Sm(bi);
  let v = 0, g = a.look ?? "plain", w = g, m = a.order ?? null, b = a.beside ?? !1, k = a.tall ?? Hr, S = Pr(k), T = 0, P = null, z = null, F = null, U = null, C = !1, O = !1, M = 0, I = 0, N = 0, K = a.onState || (() => {
  }), D = !0, ue = 0, te = !1, ee = !1, W = !1;
  function ke(_) {
    if (M <= 0) return;
    const A = s.length, L = Re ? Re.began : S;
    if (v = gl(s, r, v, M, _, g, m, b, L), s.length > A) {
      const q = s[s.length - 1];
      T = q.top + q.height + ln;
      for (const J of s.slice(A)) o.push(...jo(J, r, M, g));
    }
    he();
  }
  function fe() {
    if (z === null || C || M <= 0 || v >= z) return 0;
    const _ = s.length ? v / s.length : Math.max(1, M / S), A = s.length ? T / s.length : S + ln, L = Math.round((z - v) / _ * A);
    return Math.max(0, Math.min(L, Ym - T));
  }
  function he() {
    t.style.height = T + fe() + "px", e.style.top = Math.max(0, T - 1) + "px";
  }
  function ne() {
    return window.scrollY - t.offsetTop;
  }
  function le(_) {
    for (const J of [c, i])
      for (let ve = J.length - 1; ve >= 0; ve--)
        if (J[ve].classList.contains("stacked") === _) return J.splice(ve, 1)[0];
    const A = document.createElement("div");
    A.className = _ ? "tile stacked" : "tile", A.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const q = document.createElement("img");
    return q.decoding = "async", q.draggable = !1, q.addEventListener("load", () => {
      nn.get(A).thumbed = !0, at(A);
    }), q.addEventListener("error", () => A.classList.add("missing")), L.appendChild(q), A.appendChild(L), nn.set(A, { img: q, photo: L, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function ye(_, A, L = !1) {
    const q = nn.get(A);
    for (const J of [q.img, ...q.cards.map((ve) => ve.firstChild)])
      J.complete || J.removeAttribute("src");
    if (Ke(q), q.deck?.hide(), q.asked = q.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), q.photo.style.backgroundImage = "", l.delete(_), ge.delete(_), q.kept = L && !A.contains(document.activeElement), q.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function Ee(_) {
    const A = nn.get(_);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((q) => q.firstChild.complete) && _.classList.add("dealt");
  }
  function we(_, A) {
    const L = nn.get(_);
    for (!u && !L.deck && (L.deck = h.create(), _.insertBefore(L.deck.el, L.photo)); u && L.cards.length < A; ) {
      const q = document.createElement("div");
      q.className = "print", q.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        q.classList.add("in"), Ee(_);
      }), J.addEventListener("error", () => Ee(_)), q.appendChild(J), _.insertBefore(q, _.firstChild), q.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(q);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function xe(_, A, L, q, J) {
    const ve = nn.get(_);
    L.length && we(_, L.length), _.classList.remove("dealt"), ve.frames = u ? L : [], ve.w = q, ve.h = J, !u && L.length && ve.deck.show(L, q, J, g, X(A));
    for (const Me of ve.cards)
      Me.hidden || (Me.hidden = !0, Me.className = "print");
    ve.tally && (ve.tally.firstChild.data = String(A.n));
  }
  function Oe(_, A) {
    const L = Hl(g, _.frames.length, _.w, _.h);
    _.frames.forEach((q, J) => {
      const ve = _.cards[J];
      ve.dataset.id = String(q.id), ve.className = A ? "print" : "print prompt", ve.style.setProperty("--rest", wt(L[J].rest)), ve.style.setProperty("--open", wt(L[J].open)), ve.hidden = !1, ve.firstChild.src = bi(q.s);
    });
  }
  const Le = /* @__PURE__ */ new Set(), de = /* @__PURE__ */ new Map();
  let Ae = 0;
  const V = (_, A) => a.sharp && !Le.has(_.s) && gg(_, A.w, A.h, devicePixelRatio);
  function ie(_ = ne(), A = window.innerHeight) {
    if (!a.sharp || !D || Re || u && De >= Go) return;
    const L = u ? 0 : Math.min(A, De * Zi) * (te ? -1 : 1), q = [];
    for (const [J, ve] of l) {
      const Me = nn.get(ve), qe = r[J];
      if (!Me.edge && !V(qe, Me)) continue;
      const it = Me.y + Me.h / 2 - _ - A / 2, ct = Math.abs(it - L) - Me.h / 2, Rt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && ct > A * 2 ? (Ke(Me), at(ve)) : lr(Rt) > Me.edge && ct < A && q.push({ el: ve, item: qe, away: ct, long: Rt });
    }
    q.sort((J, ve) => J.away - ve.away);
    for (const { el: J, item: ve, long: Me } of q.slice(0, Gm - Ae)) Ue(J, ve.s, Me);
  }
  async function Ue(_, A, L) {
    const q = nn.get(_), J = new Image();
    tt(q), q.coming = J;
    const ve = new Promise((Me, qe) => q.halt = qe);
    q.edge = lr(L), J.alt = "", J.draggable = !1, J.src = lo(A, L), Ae++;
    try {
      const Me = J.decode().catch((qe) => {
        if (q.coming !== J || wn || q.edge === lr(1 / 0)) throw qe;
        return q.edge = lr(1 / 0), J.src = lo(A), J.decode();
      });
      await Promise.race([Me, ve]), q.coming === J && rt(q, A, J);
    } catch {
      q.coming === J && (q.coming = null, q.sharp || (q.edge = 0, Le.add(A)));
    }
    at(_), Ae--, ie(Ve.top, Ve.vh);
  }
  function rt(_, A, L) {
    _.sharp?.remove(), _.sharp = L, _.coming = null, _.img.after(L), de.delete(A), de.set(A, { img: L, edge: _.edge }), de.size > Vm && de.delete(de.keys().next().value);
  }
  function tt(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Ke(_) {
    _.sharp?.remove(), tt(_), _.sharp = null, _.edge = 0;
  }
  function at(_) {
    const A = nn.get(_), L = r[Number(_.dataset.index)];
    if (!L || !A.thumbed) return;
    const q = !A.sharp && _.classList.contains("backed") && u?.clear(L.s) && V(L, A);
    _.classList.toggle("loaded", !q);
  }
  let et = null, ut = 0;
  function ht(_, A) {
    if (!u) return;
    const L = De === 0;
    if (clearTimeout(ut), L || (ut = setTimeout(() => {
      !D || Re || (De = 0, ht(ne(), window.innerHeight));
    }, Bs)), et && et.tall === S && et.still === L && et.count === s.length && Math.abs(et.top - _) < A / 4) return;
    et = { top: _, tall: S, still: L, count: s.length };
    const J = te ? -1 : 1, ve = _ + A / 2 + De * Zi * J, [Me, qe] = te ? [Ji, Qi] : [Qi, Ji], it = Sn(s, ve - A * (0.5 + Me), ve + A * (0.5 + qe));
    if (!it) return u.want([]);
    const ct = [];
    for (let Ft = it[0]; Ft <= it[1]; Ft++) {
      const Dn = s[Ft], R = (Dn.top + Dn.height / 2 - ve) * J;
      ct.push({ row: Dn, away: R < 0 ? -R * 2 : R });
    }
    ct.sort((Ft, Dn) => Ft.away - Dn.away);
    const Rt = [];
    for (const { row: Ft } of ct)
      for (const { index: Dn, w: R } of Na(Ft, r, M, g))
        (bl(Math.max(R, Ft.height) * devicePixelRatio) || L && Rt.length < Xm) && Rt.push(r[Dn].s);
    u.want(Rt);
  }
  const wt = ({ y: _, s: A }) => `translateY(${_.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let ze = 0;
  function nt(_ = ne()) {
    if (clearTimeout(ze), ze = 0, g === "plain" || !D || !u) return;
    const A = window.innerHeight, L = _ - A / 2, q = Sn(s, L, L + A * 2);
    if (q)
      for (let J = s[q[0]].from; J < s[q[1]].to; J++) {
        const ve = nn.get(l.get(J));
        if (!ve || ve.asked || (ve.asked = !0, !ve.frames.length)) continue;
        const Me = l.get(J).classList.contains("backed");
        Oe(ve, De === 0 && !ve.kept && !Me && _e.has(J));
      }
  }
  let Je = 0, Qe = 0, De = 0, Ve = { top: 0, vh: window.innerHeight };
  function mt({ top: _, vh: A }) {
    De < Go ? (nt(_), ie(_, A)) : (u || ie(_, A), clearTimeout(ze), ze = setTimeout(() => {
      De = 0, nt(), ie();
    }, Bs));
  }
  function Lt(_, A, L, q, J, ve) {
    let Me = l.get(_);
    const qe = r[_];
    if (ge.delete(_)) {
      const it = nn.get(Me);
      it.w = q, it.h = J, it.deck?.resize(q, J), Me.classList.contains("loaded") || d.push(_);
    }
    if (!Me) {
      const it = pl(g, qe);
      Me = le(it.length > 0), Me.dataset.index = String(_);
      const ct = nn.get(Me).img;
      xe(Me, qe, it, q, J), ct.fetchPriority = ve ? "high" : "low", Me.classList.remove("loaded", "missing"), ct.src = oo(qe.s);
      const Rt = u?.has(qe.s) ?? !1;
      Me.classList.toggle("backed", Rt);
      const Ft = V(qe, nn.get(Me)) ? de.get(qe.s) : null;
      Ft && !Ft.img.isConnected && Ft.edge >= lr(Math.max(q, J) * devicePixelRatio) && (nn.get(Me).edge = Ft.edge, rt(nn.get(Me), qe.s, Ft.img)), Rt || d.push(_), a.fill && a.fill(Me, qe), Yt(Me), Me.isConnected || t.appendChild(Me), l.set(_, Me);
    }
    nn.get(Me).y = L, Me.style.width = q + "px", Me.style.height = J + "px", Me.style.transform = "translate(" + A + "px," + L + "px)";
  }
  function Yt(_) {
    nn.get(_).deck?.wash(_.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function X(_) {
    return _.tint === void 0 && (_.tint = _.th ? a.average(_.th) : null), _.tint;
  }
  function oe(_, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (nn.get(_).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Pe() {
    N = 0;
    const _ = performance.now() + Hm, A = [];
    for (const q of d) {
      const J = l.get(q);
      J && !J.classList.contains("loaded") && A.push(q);
    }
    A.sort((q, J) => Number(_e.has(J)) - Number(_e.has(q)));
    let L = 0;
    for (; L < A.length && performance.now() < _; ) {
      const q = A[L++];
      oe(l.get(q), r[q]);
    }
    d.length = 0;
    for (const q of A.slice(L)) d.push(q);
    d.length && (N = requestAnimationFrame(Pe));
  }
  const Te = /* @__PURE__ */ new Map(), st = [];
  let lt = "";
  function $e(_, A) {
    const L = o.length ? Sn(o, _ - A, _ + A * 2) : null, q = L ? L.join() : "";
    if (q !== lt) {
      lt = q;
      for (const [J, ve] of Te)
        L && J >= L[0] && J <= L[1] || (Te.delete(J), ve.remove(), st.push(ve));
      for (let J = L?.[0] ?? 0; L && J <= L[1]; J++) {
        if (Te.has(J)) continue;
        const ve = o[J], Me = st.pop() ?? a.makeHead();
        Me.dataset.head = String(J), Y(Me, ve), t.appendChild(Me), Te.set(J, Me);
      }
    }
  }
  function Y(_, A) {
    _.style.width = A.w + "px", _.style.height = A.height + "px", _.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(_, A, Ce(A.at));
  }
  function be() {
    for (const _ of Te.values())
      _.remove(), st.push(_);
    Te.clear(), o.length = 0, lt = "";
  }
  function Ce(_) {
    const A = Ca(r, _, m);
    let L = _ + 1;
    for (; L < r.length && Ca(r, L, m) === A; ) L++;
    return r.slice(_, L);
  }
  let se = 0;
  const ge = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let G = 0, pe = 0;
  function Xe(_, A, L) {
    cancelAnimationFrame(G), G = 0;
    const q = L ? 1 / 0 : performance.now() + Bm, J = s[_[0]].from, ve = s[_[1]].to, Me = [];
    for (const Q of l.keys()) (Q < J || Q >= ve) && Me.push(Q);
    const qe = [];
    for (let Q = _[0]; Q <= _[1]; Q++) qe.push(Q);
    const it = window.innerHeight, ct = (Q) => Q.top < A + it && Q.top + Q.height > A, Rt = (Q) => ct(Q) ? 0 : Q.top < A === te ? 1 : 2;
    qe.sort((Q, Se) => Rt(s[Q]) - Rt(s[Se]) || (te ? Se - Q : Q - Se)), _e.clear();
    for (const Q of qe) {
      if (!ct(s[Q])) break;
      for (let Se = s[Q].from; Se < s[Q].to; Se++) _e.add(Se);
    }
    let Ft = !1, Dn = 0;
    const R = !Be(A, it);
    for (const Q of qe) {
      const Se = s[Q];
      if (!(!ge.size && l.has(Se.from) && l.has(Se.to - 1))) {
        if (!(R && ct(Se)) && q < 1 / 0 && (Ft = Dn++ >= jm || performance.now() > q))
          break;
        for (let ft = Se.from; ft < Se.to && Me.length; ft++) {
          const xt = Me.pop();
          ye(xt, l.get(xt), !0);
        }
        Ze(Se, ct(Se));
      }
    }
    for (const Q of c) Q.remove();
    for (i.push(...c.splice(0)); Me.length && !(Ft ||= performance.now() > q); ) {
      const Q = Me.pop();
      ye(Q, l.get(Q));
    }
    Ft && (G = requestAnimationFrame(() => je())), d.length && !N && (N = requestAnimationFrame(Pe));
  }
  function Ze(_, A) {
    for (const L of Na(_, r, M, g))
      Lt(L.index, L.x, _.top + L.dy, L.w, _.height - L.dy, A);
  }
  function je(_ = !1) {
    if (!D || Re) return;
    const A = window.innerHeight, L = window.scrollY, q = L - t.offsetTop, J = performance.now();
    if (Ve = { top: q, vh: A }, L !== Je) {
      te = L > 0 && L < Je;
      const ct = Math.max(1, J - Qe);
      De += (Math.abs(L - Je) / ct - De) * (1 - Math.exp(-ct / Um)), Je = ue = L, Qe = J;
    } else J - Qe >= Bs && (De = 0);
    u?.paint({
      rows: s,
      items: r,
      width: M,
      look: g,
      top: q,
      upward: te,
      vh: A,
      whole: T,
      between: (ct, Rt) => Sn(s, ct, Rt)
    }), ht(q, A), $e(q, A);
    const ve = Be(q, A), Me = ve ? Wi : te ? Wo : Gi, qe = ve ? Wi : te ? Gi : Wo, it = Sn(s, q - A * Me, q + A * (1 + qe));
    if (it) {
      if (L !== se && (se = L, Ut = te ? Math.max(0, s[it[0]].from - Fm) : s[it[0]].from), clearTimeout(pe), !_ && De >= Go && ve) {
        clearTimeout(ze), pe = setTimeout(je, Bs);
        return;
      }
      Xe(it, q, _), mt(Ve);
    }
  }
  function Be(_, A) {
    const L = u && Sn(s, _, _ + A);
    if (!L) return !1;
    const q = s[L[0]].from, J = s[L[1]].to;
    let ve = 0;
    for (let Me = q; Me < J; Me++) u.has(r[Me].s) || ve++;
    return ve <= (J - q) * 0.1;
  }
  function Ne(_ = ne()) {
    return M <= 0 || !D ? !1 : T - (_ + window.innerHeight) < Ui;
  }
  function Ye() {
    return a.readAhead && D && M > 0 && !C && r.length < Dm;
  }
  function Fe() {
    Ye() ? ot(!0) : u ? u.load() : dt();
  }
  function dt() {
    for (let _ = 0; _ < Ki; _++) yt();
  }
  let vt = Promise.resolve();
  function ot(_ = !1) {
    return O || C || W || (O = !0, vt = qt(_)), vt;
  }
  function bt(_) {
    typeof _.stacks == "number" ? (z = _.stacks, F = typeof _.total == "number" ? _.total : null, U = _.stacked ?? null) : typeof _.total == "number" && (z = _.total);
  }
  async function qt(_) {
    const A = I;
    let L = !1;
    K({ loading: !_, count: r.length, exhausted: C, total: z, tiles: F, stacked: U });
    try {
      do {
        const q = await a.fetchPage(P);
        if (A !== I) return;
        for (const J of q.photos) r.push(J);
        P = q.next, C = P === null, bt(q), ke(C), u?.spoil(), je(), u?.load(), K({ loading: !_, count: r.length, exhausted: C, total: z, tiles: F, stacked: U });
      } while (!C && Ne());
    } catch (q) {
      L = !0, A === I && K({ error: String(q) });
    } finally {
      A === I && (O = !1, K({ loading: !1, count: r.length, exhausted: C, total: z, tiles: F, stacked: U }), L || Fe());
    }
  }
  const Gt = /* @__PURE__ */ new Set();
  let Dt = 0, Ut = 0;
  function me(_) {
    for (let A = 0; A < r.length; A++) {
      Ut >= r.length && (Ut = 0);
      const L = _(r[Ut]);
      if (L) return L;
      Ut++;
    }
    return null;
  }
  const Ie = () => me(({ s: _ }) => Gt.has(_) || u?.has(_) ? null : _);
  function Ge(_) {
    const A = /* @__PURE__ */ new Set(), L = ({ s: ve }) => !A.has(ve) && !u.asked(ve), q = (ve) => L(ve) ? ve.s : null, J = (ve) => pl(g, ve).find(L)?.s;
    for (const ve of [q, J])
      for (let Me; A.size < _ && (Me = me(ve)); ) A.add(Me);
    return [...A];
  }
  async function yt() {
    if (!a.readAhead || a.sparing || Dt >= Ki) return;
    Dt++;
    let _ = 0;
    for (let A; D && !O && _ < 3 && (A = Ie()) !== null; ) {
      Gt.add(A);
      try {
        await (await fetch(oo(A), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Gt.delete(A), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    Dt--;
  }
  let Vt = 0;
  function Jt() {
    D && (ue = window.scrollY, !Vt && (Vt = requestAnimationFrame(() => {
      Vt = 0;
      const _ = ne();
      je(), Ht && Vr(), Ne(_) && ot();
    })));
  }
  let Nt = null;
  function Kt() {
    const _ = Sn(s, ne(), ne() + window.innerHeight), A = [];
    if (_)
      for (const L of s.slice(_[0], _[1] + 1))
        for (let q = L.from; q < L.to; q++)
          A.push({ id: r[q].id, at: q, offset: L.top - ne() });
    return A;
  }
  function xn() {
    if (Nt?.y === window.scrollY) return [Nt.anchor];
    const _ = Kt(), A = _.filter((L) => L.offset >= t.offsetTop);
    return A.length ? A : _;
  }
  function Hn(_, A = null) {
    $a(), rn = et = null;
    const L = A ?? Kt(), q = !u && !_ && g === w;
    w = g;
    for (const [qe, it] of Array.from(l))
      q && !it.classList.contains("backed") ? ge.add(qe) : ye(qe, it);
    s.length = 0, be(), d.length = 0, v = 0, T = 0, u?.spoil();
    const J = L.find((qe) => qe.offset >= t.offsetTop) ?? L[0];
    let ve = Nt && Nt.y === window.scrollY ? Nt.anchor : J;
    if (_) {
      _();
      const qe = new Map(r.flatMap((ct, Rt) => (ct.m ?? [ct]).map((Ft) => [Ft.id, Rt]))), it = L.filter((ct) => qe.has(ct.id)).map((ct) => ({ ...ct, at: qe.get(ct.id), by: Math.abs(qe.get(ct.id) - ct.at) }));
      ve = it.reduce((ct, Rt) => Rt.by < ct.by ? Rt : ct, it[0]);
    }
    ke(C);
    const Me = ve && s.find((qe) => qe.to > ve.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + t.offsetTop - ve.offset), Nt = { anchor: ve, y: window.scrollY }) : Nt = null, je(!0);
    for (const qe of ge) ye(qe, l.get(qe));
    a.laid?.(), Ne() && ot();
  }
  let Re = null, rn = null;
  const _n = () => D && u !== null && Be(ne(), window.innerHeight);
  function ta(_, A) {
    const L = _.rows.find((q) => q.to > A.at) ?? _.rows[_.rows.length - 1];
    return _.middle = A.at < 0 ? 0 : L.top + L.height / 2, _;
  }
  function fa(_) {
    const A = -In(_), L = Sn(_.rows, A, A + window.innerHeight) ?? [0, 0], { from: q } = _.rows[L[0]], { to: J } = _.rows[L[1]];
    return (ve) => Lm(na(ve).rows, q, J);
  }
  function na(_) {
    let A = Re.views.get(_);
    if (A) return A;
    A = _ === Re.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= gl(A.rows, r, 0, M, C, g, m, b, _);
    const L = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: _, items: r, width: M, look: g, whole: L.top + L.height + ln }), Re.views.set(_, ta(A, Re.anchor)), A;
  }
  function Qa() {
    const _ = window.scrollY;
    if (!Re && rn?.y === _) return rn.anchor;
    if (_ <= 0) return { at: -1, y: t.offsetTop };
    const A = (t.offsetTop + window.innerHeight) / 2, [L] = Sn(s, ne() + A, ne() + A), q = (ve) => Math.abs(ve.x + ve.w / 2 - M / 2), { index: J } = Na(s[L], r, M, g).reduce((ve, Me) => q(Me) < q(ve) ? Me : ve);
    return { at: J, y: s[L].top + s[L].height / 2 - ne() };
  }
  function Yr(_) {
    const A = performance.now();
    if (!Re) {
      const L = Qa(), q = t.offsetTop;
      Re = {
        began: S,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: L,
        size: S,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: q,
        foot: document.documentElement.scrollHeight - q - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Yn)
      }, Re.a = na(S), clearTimeout(pe), clearTimeout(ze), cancelAnimationFrame(G);
    }
    Re.dragged = A - Re.since < Xi, Re.since = A, k = _, S = Pr(_);
  }
  const In = (_) => Cm({
    middle: _.middle,
    y: Re.anchor.y,
    whole: _.whole,
    head: Re.head,
    foot: C ? Re.foot : 1 / 0,
    vh: window.innerHeight
  });
  function aa(_) {
    const A = Re.dragged && _ - Re.since < Xi;
    let L = A ? k : S;
    if (Re.b && !A) {
      const { a: { size: q }, b: { size: J } } = Re;
      if (L > Math.min(q, J) && L < Math.max(q, J)) {
        const ve = fa(Re.a);
        L = Hi(ve(S), ve(q), ve(J)) < 0.5 ? q : J;
      }
    }
    for (Object.assign(Re, Pm(Re, L, Math.min(40, _ - Re.then), A), { then: _ }); ; ) {
      if (!Re.b) {
        const { size: J, a: ve } = Re;
        if (J === ve.size) return 0;
        const Me = J > ve.size ? Math.max(J, L) : Math.min(J, L), qe = qi(ve.size, Me, A ? fa(ve) : null);
        if (qe === null) return 0;
        Re.b = na(qe);
      }
      const q = Hi(Re.size, Re.a.size, Re.b.size);
      if (q > 0 && q < 1) return q;
      q >= 1 && (Re.a = Re.b), Re.b = null;
    }
  }
  function Yn() {
    const _ = performance.now(), A = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - Re.y) > A) {
      Re.anchor = Qa();
      for (const Rt of Re.views.values()) ta(Rt, Re.anchor);
      Re.near = Re.ahead = null;
    } else L !== Re.y && (Re.anchor = { ...Re.anchor, y: Re.anchor.y - (L - Re.y) });
    Re.y = L;
    const q = aa(_), { a: J } = Re, ve = Re.b ?? J, Me = [J, ve].map(In), qe = (Rt) => Rt?.a === J && Rt.b === ve && Rt.spans.every(([Ft, Dn], R) => -Me[R] >= Ft && A - Me[R] <= Dn);
    qe(Re.near) ? Re.b && So(A) : (Re.near = qe(Re.ahead) ? Re.ahead : Ur(J, ve, A), Re.ahead = null, ko(Re.near, A), Mo());
    const { near: it } = Re, ct = L - Re.head;
    t.classList.add("zooming"), u.glide(it, Me.map((Rt, Ft) => Rt + it.down[Ft]), q, { width: M, top: ct, vh: A }), Eo(Me, q, ct), !Re.b && Re.size === S && _ - Re.since > Wm ? Rs() : Re.frame = requestAnimationFrame(Yn);
  }
  function Ur(_, A, L) {
    const q = L * 0.4, J = [_, A].map(In).map((qe) => [-qe - q, L - qe + q]), ve = Om(_, A, J[0], J[1]), Me = Kr(A, 1, ve);
    return _ !== A && Me.push(...Kr(_, 0, ve)), { a: _, b: A, near: ve, items: r, look: g, down: J.map(([qe]) => qe), spans: J, signs: Me };
  }
  function ko(_, A) {
    const [{ down: L }, q] = [_, A / 2 + A * 0.4], J = [];
    for (const { index: ve, a: Me, b: qe } of _.near)
      bl(Math.max(Me.w, Me.h, qe.w, qe.h) * devicePixelRatio) && J.push({ s: r[ve].s, away: Math.abs(qe.y + qe.h / 2 - L[1] - q) });
    et = null, u.want(J.sort((ve, Me) => ve.away - Me.away).map(({ s: ve }) => ve));
  }
  function So(_) {
    if (Re.ahead) return;
    const { a: A, b: L } = Re, q = L.size > A.size ? 1 / 0 : 0;
    let J = !1;
    const ve = fa(L), Me = qi(L.size, q, (qe) => Re.views.has(qe) ? ve(qe) : J ? q : (J = !0, ve(qe)));
    Me !== null && !J && (Re.ahead = Ur(L, na(Me), _));
  }
  function Mo() {
    for (const { el: _ } of Re.signs) _.remove();
    Re.signs = Re.near.signs, t.append(...Re.signs.map(({ el: _ }) => _));
  }
  function Kr(_, A, L) {
    const q = /* @__PURE__ */ new Map();
    for (const it of L)
      (A ? it.only >= 0 : it.only < 0) && q.set(it.index, it);
    const J = [];
    if (!q.size) return J;
    const ve = Math.max(...q.keys()), Me = Math.min(...q.keys()), qe = _.rows.filter((it) => it.to > Me && it.from <= ve);
    for (const it of qe.flatMap((ct) => jo(ct, r, M, g))) {
      const ct = q.get(it.at);
      if (!ct) continue;
      const Rt = a.makeHead();
      Rt.classList.add("adrift"), Y(Rt, it);
      const Ft = A ? ct.b : ct.a;
      J.push({ el: Rt, box: ct, right: it.x - Ft.x, down: it.top - Ft.top });
    }
    return J;
  }
  function Eo(_, A, L) {
    for (const { el: q, box: J, right: ve, down: Me } of Re.signs) {
      const qe = J.a.top + _[0], it = J.a.x + (J.b.x - J.a.x) * A + ve, ct = qe + (J.b.top + _[1] - qe) * A + Me + L;
      q.style.transform = "translate(" + it.toFixed(2) + "px," + ct.toFixed(2) + "px)", J.only && (q.style.opacity = zm(J.only, A).toFixed(3));
    }
  }
  function $a() {
    if (Re) {
      cancelAnimationFrame(Re.frame);
      for (const { el: _ } of Re.signs) _.remove();
      Re = null, t.classList.remove("zooming"), u?.rest();
    }
  }
  function Rs() {
    const { a: _, anchor: A } = Re, L = Math.round(Re.head - In(_));
    if ($a(), _.rows !== s) {
      for (const [q, J] of Array.from(l)) ye(q, J);
      be(), d.length = 0, s.length = 0;
      for (const q of _.rows) {
        s.push(q);
        for (const J of jo(q, r, M, g)) o.push(J);
      }
      v = _.packed, T = _.whole, ke(C);
    }
    if (Nt = null, !D) {
      ue = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), Je = ue = window.scrollY, Qe = performance.now(), De = 0, rn = { anchor: A, y: window.scrollY }, je(), a.laid?.(), Ne() && ot();
  }
  function ka() {
    Re && (Re.a = na(S), Rs());
  }
  async function Wr() {
    const _ = ++I;
    O = !0, K({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const qe = Sn(s, ne(), ne() + window.innerHeight * (1 + Wo));
      return qe ? s[qe[1]].to : 0;
    }, L = [], q = /* @__PURE__ */ new Map(), J = () => {
      if (!W || window.scrollY <= 0) return L.length >= A();
      const qe = xn(), it = qe.filter((ct) => q.has(ct.id)).map((ct) => q.get(ct.id));
      return it.length * 2 > qe.length && L.length >= Math.max(...it) + 2 * Kt().length;
    };
    let ve = null, Me = !1;
    try {
      do {
        const it = await a.fetchPage(ve);
        if (_ !== I) return;
        for (const ct of it.photos) {
          if (W) for (const Rt of ct.m ?? [ct]) q.set(Rt.id, L.length);
          L.push(ct);
        }
        ve = it.next, bt(it);
      } while (ve !== null && !J());
      const qe = W ? xn() : null;
      W = !1, O = !1, P = ve, C = ve === null, Hn(() => {
        r.length = 0;
        for (const it of L) r.push(it);
      }, qe);
    } catch (qe) {
      Me = !0, _ === I && K({ error: String(qe) });
    } finally {
      _ === I && (Me && (O = !1), K({ loading: !1, count: r.length, exhausted: C, total: z, tiles: F, stacked: U }), Me || Fe());
    }
  }
  function er() {
    if (!D) return;
    const _ = t.clientWidth;
    _ === M || _ <= 0 || (M = _, Hn());
  }
  let tr = !1, Ht = null, ha = 0, Pn = null, Ba = !1;
  function Gr(_, A) {
    const L = t.getBoundingClientRect();
    return { x: _ - L.left, y: A - L.top };
  }
  function To(_) {
    Pn || (Pn = document.createElement("div"), Pn.className = "marquee", t.appendChild(Pn)), Pn.hidden = !1, Pn.style.width = _.right - _.left + "px", Pn.style.height = _.bottom - _.top + "px", Pn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function Vr() {
    if (!Ht) return;
    const { x: _, y: A } = Gr(Ht.cx, Ht.cy);
    if (!Ht.live) {
      if (Math.abs(_ - Ht.ax) < Vi && Math.abs(A - Ht.ay) < Vi) return;
      Ht.live = !0, a.sweepStart(Ht.index === null ? null : r[Ht.index], Ht.index);
    }
    const L = {
      left: Math.min(Ht.ax, _),
      right: Math.max(Ht.ax, _),
      top: Math.min(Ht.ay, A),
      bottom: Math.max(Ht.ay, A)
    };
    To(L), a.sweepMove(Bo(s, r, M, L, g).map((q) => r[q]));
  }
  function Xr(_) {
    if (ka(), Ba = !1, !tr || _.button !== 0 || _.shiftKey) return;
    const { x: A, y: L } = Gr(_.clientX, _.clientY), J = Bo(s, r, M, { left: A, top: L, right: A, bottom: L }, g);
    Ht = {
      ax: A,
      ay: L,
      cx: _.clientX,
      cy: _.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", _r), window.addEventListener("pointerup", qa), window.addEventListener("pointercancel", qa);
  }
  function _r(_) {
    Ht && (Ht.cx = _.clientX, Ht.cy = _.clientY, !ha && (ha = requestAnimationFrame(() => {
      ha = 0, Vr();
    })));
  }
  function qa(_) {
    if (!Ht) return;
    window.removeEventListener("pointermove", _r), window.removeEventListener("pointerup", qa), window.removeEventListener("pointercancel", qa), cancelAnimationFrame(ha), ha = 0, Ht.cx = _.clientX, Ht.cy = _.clientY, Vr();
    const A = Ht.live;
    Ht = null, Pn && (Pn.hidden = !0), A && (Ba = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Xr);
  function Ps(_) {
    const A = _.target.closest(".tile");
    if (A || !u) return A;
    const { x: L, y: q } = Gr(_.clientX, _.clientY), [J] = Bo(s, r, M, { left: L, top: q, right: L, bottom: q }, g);
    return J === void 0 ? null : (je(!0), l.get(J) ?? null);
  }
  function Zr(_) {
    if (Ba) {
      Ba = !1;
      return;
    }
    const A = _.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], _);
      return;
    }
    const L = Ps(_);
    if (!L || !t.contains(L)) return;
    const q = Number(L.dataset.index), J = r[q];
    J && a.activate && a.activate(J, _, L, q);
  }
  t.addEventListener("click", Zr);
  let Jr = null;
  const Qr = matchMedia("(prefers-reduced-motion: reduce)");
  function nr(_) {
    const A = nn.get(_.target.closest(".tile"));
    for (const q of A?.cards ?? []) q.classList.remove("prompt");
    const L = _.type === "pointerover" && _.pointerType === "mouse" && !Qr.matches ? A?.deck : null;
    L !== Jr && (Jr?.open(!1), L?.open(!0), Jr = L);
  }
  t.addEventListener("pointerover", nr), t.addEventListener("pointerleave", nr);
  const $r = new MutationObserver(h.redraw);
  $r.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function zs(_) {
    const A = a.menu && Ps(_);
    if (!A) return;
    const L = Number(A.dataset.index);
    r[L] && a.menu(r[L], _, A, L);
  }
  t.addEventListener("contextmenu", zs), window.addEventListener("scroll", Jt, { passive: !0 });
  let es = 0;
  const ts = new ResizeObserver(() => {
    clearTimeout(es), es = setTimeout(er, 100);
  });
  ts.observe(t);
  const Cs = new IntersectionObserver(
    (_) => {
      D && _.some((A) => A.isIntersecting) && ot();
    },
    { rootMargin: "0px 0px " + Ui + "px 0px" }
  );
  Cs.observe(e);
  let Os = 3, Ls = 0;
  function ns() {
    !a.readAhead || a.sparing || Os-- <= 0 || (et = null, u = bm(t, {
      next: (_) => D ? Ge(_) : [],
      colour: X,
      arrived: () => {
        u.freshen() && je();
      },
      idle: dt,
      lost: () => {
        u = null, $a(), Hn(), Fe(), Ls = setTimeout(() => {
          ns(), Fe();
        }, qm);
      }
    }));
  }
  return M = t.clientWidth, ot(), ns(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, A = !1) {
      I++, $a(), m = _, b = A, O = !1, W = !1;
      for (const [L, q] of Array.from(l)) ye(L, q);
      r.length = 0, s.length = 0, be(), d.length = 0, v = 0, T = 0, Nt = rn = null, P = null, z = null, F = null, U = null, C = !1, t.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), je(), ot();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const A = typeof _ == "number" ? _ : null;
      A !== z && (z = A, he(), K({ total: z }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, A] of Te) a.fillHead(A, o[_], Ce(o[_].at));
      if (a.fill)
        for (const [_, A] of l)
          a.fill(A, r[_]), Yt(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, A = k, L = m, q = b) {
      const J = _ === g && L === m && q === b;
      if (!(J && A === k)) {
        if (J && (Re || _n())) {
          Yr(A);
          return;
        }
        g = _, k = A, S = Pr(A), m = L, b = q, M = t.clientWidth, Hn(), Fe();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== D && (D = _, ka(), clearTimeout(ze), _ && (window.scrollTo(0, ue), er(), je(!0), ee ? this.refresh() : Ne() ? ot() : Fe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ee = !D, ee ? Promise.resolve() : (vt = Wr(), vt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return W = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: r[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const A = (q) => q.id === _ || q.m?.some((J) => J.id === _);
      let L = 0;
      for (; ; ) {
        for (; L < r.length; L++) if (A(r[L])) return L;
        if (C) return -1;
        const q = r.length;
        if (await ot(), r.length === q) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      Re && (ka(), je(!0));
      const A = l.get(_);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Km));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (ka(); _ >= v && !C; ) {
        const J = v;
        if (await ot(), v === J) break;
      }
      const A = s.find((J) => J.to > _);
      if (!A) return null;
      const L = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + A.top - L)), je(!0);
      const q = l.get(_);
      return q ? { item: r[_], tile: q } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ka,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      tr = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const A = I, L = Ca(r, _, m);
      let q = _;
      for (; q > 0 && Ca(r, q - 1, m) === L; ) q--;
      for (; ; ) {
        const J = Ce(q), ve = r.length;
        if (C || q + J.length < ve - ql) return { from: q, day: L, items: J };
        if (await ot(), A !== I || r.length === ve) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, A) {
      return r.slice(Math.min(_, A), Math.max(_, A) + 1);
    },
    destroy() {
      I++, D = !1, t.removeEventListener("click", Zr), t.removeEventListener("pointerover", nr), t.removeEventListener("pointerleave", nr), $r.disconnect(), h.destroy(), t.removeEventListener("contextmenu", zs), clearTimeout(ze), t.removeEventListener("pointerdown", Xr), window.removeEventListener("pointermove", _r), window.removeEventListener("pointerup", qa), window.removeEventListener("pointercancel", qa), window.removeEventListener("scroll", Jt), ts.disconnect(), Cs.disconnect(), clearTimeout(es), clearTimeout(pe), clearTimeout(Ls), cancelAnimationFrame(G), cancelAnimationFrame(N), $a(), u?.destroy(), cancelAnimationFrame(ha), Pn?.remove();
    }
  };
}
var $m = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $i(t, e) {
  Mt(e, !0);
  let a = re(e, "key", 3, ""), r = re(e, "grouped", 3, ""), s = re(e, "total", 3, null), o = re(e, "triage", 3, !1), l = re(e, "look", 3, "plain"), i = re(e, "tall", 3, Hr), c = re(e, "active", 3, !0), d = re(e, "dated", 3, null), u = re(e, "dates", 3, "above"), h = re(e, "excludedDirs", 19, () => []), v = re(e, "selecting", 3, !1), g = re(e, "selectedKeys", 19, () => []), w = re(e, "onActivate", 3, () => {
  }), m = re(e, "onMenu", 3, null), b = re(e, "onDay", 3, () => {
  }), k = re(e, "onOverride", 3, async () => null), S = re(e, "onExcludeFolder", 3, () => {
  }), T = re(e, "onState", 3, () => {
  }), P = re(e, "onSweepStart", 3, () => {
  }), z = re(e, "onSweepMove", 3, () => {
  }), F = re(e, "onSweepEnd", 3, () => {
  }), U = /* @__PURE__ */ ae(null), C = /* @__PURE__ */ ae(null), O = /* @__PURE__ */ ae(null), M = null, I = "", N = "";
  const K = /* @__PURE__ */ H(() => new Set(g())), D = { null: "exclude", exclude: "include", include: "clear" };
  function ue(Y) {
    const be = Y.toLowerCase().startsWith(Dr.toLowerCase()) ? Y.slice(Dr.length + 1) : Y;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function te(Y) {
    const be = document.createElement("div");
    be.className = "tile-path", Y.appendChild(be);
    const Ce = document.createElement("button");
    Ce.className = "chip", Ce.type = "button", Y.appendChild(Ce);
    const se = document.createElement("button");
    se.className = "dirchip", se.type = "button", se.textContent = "Exclude folder", Y.appendChild(se);
  }
  function ee(Y, be) {
    const Ce = Y.querySelector(".tile-path");
    Ce && (Ce.textContent = be.p ? ue(be.p) : "");
    const se = Y.querySelector(".dirchip");
    if (se) {
      const _e = cu(be.p ?? ""), G = _e !== "" && jl(h(), _e);
      se.hidden = _e === "", se.disabled = G, se.dataset.state = G ? "exclude" : "none", se.title = G ? `Already excluded: ${_e}` : `Exclude everything in ${_e}, subfolders too`;
    }
    const ge = Y.querySelector(".chip");
    ge && (ge.dataset.state = be.o || "none", ge.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", ge.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const W = /* @__PURE__ */ H(() => u() === "off" ? null : d()), ke = /* @__PURE__ */ H(() => u() === "beside"), fe = U1();
  let he = !0, ne = !1;
  function le() {
    if (he && n(U).clientWidth > 0) {
      const Y = Pr(i());
      fe.update(M.itemsBetween(0, 1 / 0), n(U).clientWidth, l(), ne, n(W), n(ke), Y), he = !1;
    }
    return fe;
  }
  const ye = (Y) => c() ? le().dayAt(Y) : void 0;
  let Ee = /* @__PURE__ */ ae(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function we() {
    he = !0, n(W) && requestIdleCallback(() => {
      n(U) && n(W) && y(Ee, le() && ne ? fe.months() : []);
    });
  }
  let xe = null;
  function Oe(Y) {
    const be = Y.target.closest(".tile");
    if (!be || Y.ctrlKey || Y.altKey || Y.metaKey) return;
    const Ce = Number(be.dataset.index);
    if (Y.key === "Tab" && Y.shiftKey) {
      n(O).tabIndex = -1, setTimeout(() => n(O).tabIndex = 0);
      return;
    }
    if (Y.key === "Enter" || Y.key === " " && v()) {
      Y.preventDefault(), Y.repeat || w()(M.at(Ce).item, be, Ce, Y.shiftKey);
      return;
    }
    const se = le().step(Ce, Y.key, window.innerHeight - n(U).offsetTop, xe);
    se && (Y.preventDefault(), xe = se.goal, se.at !== Ce && Le(se.at));
  }
  async function Le(Y) {
    de(Y), M.at(Y).tile || await M.walkTo(Y), M.focus(Y);
  }
  function de(Y) {
    const { top: be, height: Ce, lead: se } = fe.rowOf(Y), ge = be - se, _e = Ce + se, G = v() ? 78 : 14, pe = ge + _e + n(U).offsetTop + G - window.innerHeight;
    window.scrollY > ge ? window.scrollTo(0, ge) : window.scrollY < pe && window.scrollTo(0, pe);
  }
  function Ae() {
    M.finishZoom();
    const Y = le().firstBelow(window.scrollY);
    Y >= 0 && Le(Y);
  }
  function V(Y) {
    const be = Y.target.closest(".tile"), Ce = be && M.at(Number(be.dataset.index)).item;
    if (!Ce) return;
    const se = Ce.d ? La(Ce.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Ce.n > 1 ? `${se}, stack of ${Ce.n}` : se);
  }
  function ie() {
    n(O).tabIndex = 0, n(O).addEventListener("focus", Ae), n(U).addEventListener("keydown", Oe), n(U).addEventListener("pointerdown", () => xe = null), n(U).addEventListener("focusin", V);
  }
  function Ue(Y) {
    const be = document.createElement("span");
    be.className = "tick", Y.appendChild(be);
  }
  function rt(Y, be) {
    Y.dataset.selected = n(K).has(uo(be)) ? "on" : "off";
  }
  function tt() {
    const Y = document.createElement("div");
    Y.className = "day", Y.setAttribute("role", "heading"), Y.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Ce = document.createElement("button");
    return Ce.type = "button", Ce.className = "day-all", Ce.tabIndex = -1, Y.append(be, Ce), Y;
  }
  function Ke(Y, be, Ce, se) {
    const ge = Of(be, Ce);
    Y.replaceChildren(...["date", "weekday", "month", "year"].map((_e) => {
      const G = document.createElement("span");
      return G.className = _e, G.textContent = ge[_e], G;
    })), Y.classList.toggle("first", Ce), Y.classList.toggle("leads", se);
  }
  function at(Y, { day: be, month: Ce, w: se, beside: ge, leads: _e }, G) {
    Y.classList.toggle("beside", ge === !0);
    const [pe, Xe] = Y.children;
    ge ? Ke(pe, be, Ce, _e) : pe.replaceChildren(...Lf(be, Ce, se).flatMap(([Ne, Ye], Fe) => {
      const dt = document.createElement("strong");
      return dt.textContent = Ne, [Fe ? " · " : "", dt, Ye && " " + Ye];
    }));
    const Ze = be ? La(be) : "No date";
    pe.title = v() || !be ? "" : `See only ${Ze}`;
    const je = v() ? G.filter((Ne) => n(K).has(uo(Ne))).length : 0, Be = je ? je === G.length ? "all" : "some" : "none";
    Xe.dataset.state = Be, Xe.title = Be === "all" ? "Deselect the whole day" : "Select the whole day", Xe.setAttribute("aria-label", `Select the whole day, ${Ze}`), Xe.setAttribute("aria-pressed", Be === "some" ? "mixed" : String(Be === "all"));
  }
  bn(() => (M = Qm(n(U), n(C), {
    fetchPage: (Y) => e.fetchPage(Y),
    thumbHash: ou,
    average: Sh,
    readAhead: !o(),
    sparing: wn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : Ue,
    fill: o() ? ee : rt,
    look: on(() => l()),
    tall: on(() => i()),
    order: on(() => n(W)),
    beside: on(() => n(ke)),
    makeHead: tt,
    fillHead: at,
    head: ({ day: Y, at: be }, Ce) => {
      Ce.target.closest(".day-all, .day-name") && b()(Y, be);
    },
    laid: we,
    menu: m() ? (Y, be, Ce, se) => {
      be.preventDefault(), m()(Y, Ce, se, be.clientX, be.clientY);
    } : null,
    onState: (Y) => {
      ne = Y.exhausted ?? ne, we(), T()(Y);
    },
    sweepStart: (Y, be) => P()(Y, be),
    sweepMove: (Y) => z()(Y),
    sweepEnd: () => F()(),
    activate: async (Y, be, Ce, se) => {
      if (be.target.closest(".dirchip")) {
        S()(Y);
        return;
      }
      if (!be.target.closest(".chip")) {
        w()(Y, Ce, se, be.shiftKey);
        return;
      }
      const ge = D[Y.o ?? "null"];
      Y.o = await k()(Y, ge), ee(Ce, Y);
    }
  }), I = a(), N = r(), M.setSweeping(v()), M.setActive(c()), o() || ie(), () => M?.destroy())), zt(() => {
    M?.setSweeping(v());
  }), zt(() => {
    const Y = a(), be = r(), Ce = s(), se = c(), ge = l(), _e = i(), G = n(W), pe = n(ke);
    M && (M.setActive(se), se && (he = !0, Y !== I ? (I = Y, y(Ee, []), M.setLook(ge, _e), M.reset(G, pe)) : (M.setLook(ge, _e, G, pe), be !== N && M.regroup()), N = be, Ce !== null && M.setTotal(Ce)));
  });
  function et() {
    M?.finishZoom();
  }
  function ut(Y) {
    return M?.walkTo(Y);
  }
  function ht() {
    return M?.refresh();
  }
  function wt(Y) {
    return M?.at(Y);
  }
  function ze(Y) {
    M?.focus(Y);
  }
  async function nt(Y) {
    return await M?.indexOf(Y) ?? -1;
  }
  function Je(Y) {
    M?.flash(Y);
  }
  function Qe(Y, be) {
    return M?.itemsBetween(Y, be) ?? [];
  }
  async function De(Y) {
    return await M?.dayAround(Y) ?? { from: Y, day: null, items: [] };
  }
  let Ve = "";
  zt(() => {
    const Y = h().join(`
`);
    !M || Y === Ve || (Ve = Y, M.refill());
  });
  let mt = null, Lt = !1;
  zt(() => {
    const Y = g(), be = v();
    !M || Y === mt && be === Lt || (mt = Y, Lt = be, M.refill());
  });
  var Yt = {
    finishZoom: et,
    walkTo: ut,
    refresh: ht,
    tileAt: wt,
    focusTile: ze,
    indexOf: nt,
    flash: Je,
    itemsBetween: Qe,
    dayAround: De
  }, X = $m();
  At("resize", an, () => he = !0);
  var oe = We(X);
  {
    var Pe = (Y) => {
      {
        let be = /* @__PURE__ */ H(() => !c());
        Z1(Y, {
          dayAt: ye,
          get months() {
            return n(Ee);
          },
          get hidden() {
            return n(be);
          }
        });
      }
    };
    $(oe, (Y) => {
      n(W) && Y(Pe);
    });
  }
  var Te = p(oe, 2);
  Mn(Te, (Y) => y(O, Y), () => n(O));
  var st = p(Te, 2);
  let lt;
  var $e = f(st);
  return Mn($e, (Y) => y(C, Y), () => n(C)), Mn(st, (Y) => y(U, Y), () => n(U)), B(() => {
    ce(Te, "hidden", !c()), lt = He(st, 1, "canvas", null, lt, { selecting: v() }), ce(st, "hidden", !c());
  }), x(t, X), Et(Yt);
}
const Tu = "photos.stack", ec = { on: !0, level: null };
function e0(t) {
  let e = null;
  try {
    e = JSON.parse(t ?? "");
  } catch {
    return { ...ec };
  }
  return e === null || typeof e != "object" ? { ...ec } : {
    on: e.on !== !1,
    level: typeof e.level == "string" && e.level ? e.level : null
  };
}
function t0() {
  return e0(localStorage.getItem(Tu));
}
function tc({ on: t, level: e }) {
  const a = { on: t, level: e };
  return localStorage.setItem(Tu, JSON.stringify(a)), a;
}
function n0(t, e) {
  return t.level === null || e.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function nc(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var a0 = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), r0 = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), s0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), o0 = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), l0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), i0 = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), c0 = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), u0 = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), d0 = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function f0(t, e) {
  Mt(e, !0);
  let a = re(e, "rows", 19, () => []), r = re(e, "rules", 19, () => []), s = re(e, "root", 3, null), o = re(e, "picked", 3, null), l = re(e, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ H(() => e.screen.rule !== !1);
  function c(w) {
    const m = e.screen.id === 0 && r().find((b) => b.predicate === w.key)?.term;
    return m ? so(m) : e.screen.label ? e.screen.label(w) : w.key;
  }
  const d = /* @__PURE__ */ H(() => new Map(a().map((w) => [
    w.key,
    e.screen.rule === !1 ? null : uu(r(), e.screen.toRule(w, s()))
  ]))), u = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = jn(), v = We(h);
  {
    var g = (w) => {
      var m = d0(), b = f(m), k = f(b), S = f(k);
      {
        var T = (O) => {
          var M = a0();
          x(O, M);
        };
        $(S, (O) => {
          n(i) && O(T);
        });
      }
      var P = p(S), z = f(P), F = p(P, 3);
      {
        var U = (O) => {
          var M = r0(), I = f(M);
          B(() => j(I, e.screen.heading[1])), x(O, M);
        };
        $(F, (O) => {
          e.screen.heading[1] && O(U);
        });
      }
      var C = p(b);
      pt(C, 21, a, oa, (O, M, I) => {
        const N = /* @__PURE__ */ H(() => n(d).get(n(M).key));
        var K = u0();
        let D;
        var ue = f(K);
        {
          var te = (de) => {
            const Ae = /* @__PURE__ */ H(() => l().has(n(M).key));
            var V = o0(), ie = f(V);
            let Ue;
            var rt = f(ie);
            {
              var tt = (Ke) => {
                var at = s0();
                x(Ke, at);
              };
              $(rt, (Ke) => {
                n(Ae) && Ke(tt);
              });
            }
            B(
              (Ke) => {
                Ue = He(ie, 1, "check svelte-1v3p82v", null, Ue, { on: n(Ae) }), ce(ie, "aria-checked", n(Ae)), ce(ie, "aria-label", `Tick ${Ke ?? ""}`);
              },
              [() => c(n(M))]
            ), Z("click", ie, (Ke) => {
              Ke.stopPropagation(), e.oncheck(n(M), I, Ke.shiftKey);
            }), x(de, V);
          };
          $(ue, (de) => {
            n(i) && de(te);
          });
        }
        var ee = p(ue), W = f(ee), ke = f(W);
        {
          var fe = (de) => {
            var Ae = l0(), V = f(Ae);
            B(() => {
              ce(Ae, "aria-label", u[n(N)]), ce(V, "d", n(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), x(de, Ae);
          };
          $(ke, (de) => {
            n(N) && de(fe);
          });
        }
        var he = p(W, 2);
        {
          var ne = (de) => {
            var Ae = i0(), V = f(Ae);
            B(
              (ie) => {
                ce(Ae, "aria-pressed", o() === n(M).key), j(V, ie);
              },
              [() => c(n(M))]
            ), x(de, Ae);
          }, le = (de) => {
            var Ae = tn();
            B((V) => j(Ae, V), [() => c(n(M))]), x(de, Ae);
          };
          $(he, (de) => {
            e.screen.sheet !== !1 ? de(ne) : de(le, -1);
          });
        }
        var ye = p(ee), Ee = f(ye), we = p(ye), xe = f(we), Oe = p(we);
        {
          var Le = (de) => {
            var Ae = c0(), V = f(Ae);
            B(() => j(V, n(M).detail ?? "")), x(de, Ae);
          };
          $(Oe, (de) => {
            e.screen.heading[1] && de(Le);
          });
        }
        B(
          (de, Ae) => {
            D = He(K, 1, "svelte-1v3p82v", null, D, {
              picked: o() === n(M).key,
              clickable: e.screen.sheet !== !1
            }), He(W, 1, `mark ${n(N) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(W, "title", u[n(N)] ?? ""), j(Ee, de), j(xe, Ae);
          },
          [() => gt(n(M).paths), () => qn(n(M).bytes)]
        ), Z("click", K, () => e.onpick(n(M))), x(O, K);
      }), B(() => j(z, e.screen.heading[0] ?? "")), x(w, m);
    };
    $(v, (w) => {
      a().length && w(g);
    });
  }
  x(t, h), Et();
}
Ot(["click"]);
var h0 = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), v0 = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), g0 = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), p0 = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ac(t, e) {
  Mt(e, !0);
  let a = re(e, "error", 3, !1), r = re(e, "action", 3, null), s = re(e, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var d = p0();
  let u;
  var h = f(d);
  {
    var v = (T) => {
      var P = h0();
      x(T, P);
    };
    $(h, (T) => {
      a() && T(v);
    });
  }
  var g = p(h, 2), w = f(g), m = p(g, 2);
  {
    var b = (T) => {
      var P = v0(), z = f(P);
      B(() => j(z, r().label)), Z("click", P, () => {
        r().run(), s()();
      }), x(T, P);
    };
    $(m, (T) => {
      r() && T(b);
    });
  }
  var k = p(m, 2);
  {
    var S = (T) => {
      var P = g0();
      Z("click", P, () => s()()), x(T, P);
    };
    $(k, (T) => {
      a() && T(S);
    });
  }
  cn(d, (T) => un?.(T)), B(() => {
    u = He(d, 1, "glass foot toast svelte-1q6vvua", null, u, { error: a() }), j(w, e.text);
  }), At("pointerenter", d, i), At("pointerleave", d, c), Z("focusin", d, i), Z("focusout", d, c), da(1, d, () => ro, () => ({ duration: 180 })), da(2, d, () => ro, () => ({ duration: 120 })), x(t, d), Et();
}
Ot(["focusin", "focusout", "click"]);
var m0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), b0 = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), _0 = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), w0 = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), y0 = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), x0 = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), k0 = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), S0 = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), M0 = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), E0 = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), T0 = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function A0(t, e) {
  Mt(e, !0);
  let a = re(e, "version", 3, 0), r = re(e, "excludedDirs", 19, () => []), s = re(e, "picked", 3, null), o = re(e, "busy", 3, !1), l = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set()));
  async function u(k) {
    y(c, new Set(n(c)).add(k), !0);
    const S = await e.onload(k), T = new Map(n(l)), P = new Set(n(d));
    S ? (T.set(k, S), P.delete(k)) : P.add(k), y(l, T, !0), y(d, P, !0), y(c, new Set([...n(c)].filter((z) => z !== k)), !0);
  }
  function h(k) {
    if (n(i).has(k)) {
      y(i, new Set([...n(i)].filter((S) => S !== k)), !0);
      return;
    }
    y(i, new Set(n(i)).add(k), !0), n(l).has(k) || u(k);
  }
  let v = -1;
  zt(() => {
    const k = a();
    if (k !== v) {
      v = k, n(i).has(e.root) || y(i, new Set(n(i)).add(e.root), !0);
      for (const S of n(i)) u(S);
    }
  });
  const g = /* @__PURE__ */ H(() => {
    const k = [], S = (F, U, C, O, M, I) => {
      const N = n(l).get(F), K = n(i).has(F);
      if (k.push({
        key: F,
        name: U,
        depth: C,
        paths: O,
        bytes: M,
        deeper: I,
        expanded: K,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: n(c).has(F),
        failed: n(d).has(F),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: jl(r(), F)
      }), !(!K || !N))
        for (const D of N.children)
          S(D.path, D.name, C + 1, D.paths, D.bytes, D.deeper);
    }, T = n(l).get(e.root), P = T ? T.children.reduce((F, U) => F + U.paths, 0) + T.here.paths : 0, z = T ? T.children.reduce((F, U) => F + U.bytes, 0) + T.here.bytes : 0;
    return S(e.root, e.root, 0, P, z, !0), k;
  }), w = 8;
  var m = T0(), b = p(f(m), 2);
  pt(b, 17, () => n(g), (k) => k.key, (k, S) => {
    var T = E0(), P = We(T);
    let z;
    var F = f(P);
    let U;
    var C = p(F, 2);
    {
      var O = (we) => {
        var xe = b0(), Oe = f(xe);
        {
          var Le = (Ae) => {
            var V = tn("…");
            x(Ae, V);
          }, de = (Ae) => {
            var V = m0(), ie = f(V);
            B(() => ce(ie, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), x(Ae, V);
          };
          $(Oe, (Ae) => {
            n(S).loading ? Ae(Le) : Ae(de, -1);
          });
        }
        B(() => {
          ce(xe, "aria-expanded", n(S).expanded), ce(xe, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(xe, "title", n(S).expanded ? "Close" : "Open");
        }), Z("click", xe, () => h(n(S).key)), x(we, xe);
      }, M = (we) => {
        var xe = _0();
        x(we, xe);
      };
      $(C, (we) => {
        n(S).deeper ? we(O) : we(M, -1);
      });
    }
    var I = p(C, 2);
    {
      var N = (we) => {
        var xe = w0(), Oe = f(xe);
        B(() => j(Oe, n(S).key)), x(we, xe);
      }, K = (we) => {
        var xe = y0(), Oe = f(xe);
        B(() => {
          ce(xe, "title", `Show the kept files in ${n(S).key ?? ""}`), j(Oe, n(S).name);
        }), Z("click", xe, () => e.onpick(n(S))), x(we, xe);
      };
      $(I, (we) => {
        n(S).depth === 0 ? we(N) : we(K, -1);
      });
    }
    var D = p(I, 2), ue = f(D), te = p(D, 2), ee = f(te), W = p(te, 2), ke = f(W);
    {
      var fe = (we) => {
        var xe = x0();
        B(() => {
          xe.disabled = o() || n(S).excluded, ce(xe, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(xe, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), Z("click", xe, () => e.onexclude(n(S))), x(we, xe);
      };
      $(ke, (we) => {
        n(S).depth > 0 && we(fe);
      });
    }
    var he = p(P, 2);
    {
      var ne = (we) => {
        var xe = k0();
        let Oe;
        B((Le) => Oe = It(xe, "", Oe, Le), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), x(we, xe);
      }, le = (we) => {
        var xe = S0();
        let Oe;
        var Le = f(xe);
        B(
          (de, Ae, V) => {
            Oe = It(xe, "", Oe, de), j(Le, `${Ae ?? ""} files directly inside · ${V ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => gt(n(S).here.paths),
            () => qn(n(S).here.bytes)
          ]
        ), x(we, xe);
      };
      $(he, (we) => {
        n(S).expanded && n(S).failed ? we(ne) : n(S).expanded && n(S).here && n(S).here.paths > 0 && we(le, 1);
      });
    }
    var ye = p(he, 2);
    {
      var Ee = (we) => {
        var xe = M0();
        let Oe;
        B((Le) => Oe = It(xe, "", Oe, Le), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), x(we, xe);
      };
      $(ye, (we) => {
        n(S).truncated && we(Ee);
      });
    }
    B(
      (we, xe, Oe) => {
        z = He(P, 1, "row svelte-pucy57", null, z, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), U = It(F, "", U, we), j(ue, xe), j(ee, Oe);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => gt(n(S).paths),
        () => qn(n(S).bytes)
      ]
    ), x(k, T);
  }), x(t, m), Et();
}
Ot(["click"]);
var R0 = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), P0 = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), z0 = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), C0 = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), O0 = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), L0 = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), N0 = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), I0 = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function D0(t, e) {
  Mt(e, !0);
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
        ["headerSide", "Sides", 0, (N) => Math.floor(N / 2), 1],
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
  let i = /* @__PURE__ */ ae(Tt(qf())), c = /* @__PURE__ */ ae(!0), d = /* @__PURE__ */ ae(!1), u = /* @__PURE__ */ ae(Tt(Il())), h = /* @__PURE__ */ ae(Tt(window.innerWidth));
  const v = (N) => n(u) === "light" ? N.light : N.dark, g = (N) => N in or ? or : za, w = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, m = /* @__PURE__ */ H(() => JSON.stringify(n(i), null, 2));
  bn(() => {
    const N = localStorage.getItem(a);
    if (N)
      try {
        y(i, Lo(JSON.parse(N)), !0);
        return;
      } catch {
      }
    Ol();
  });
  function b(N) {
    y(i, Lo({ ...n(i), ...N }), !0), localStorage.setItem(a, JSON.stringify(n(i))), y(d, !1);
  }
  function k(N) {
    y(i, Lo(N), !0), localStorage.setItem(a, JSON.stringify(n(i))), y(d, !1);
  }
  function S(N) {
    b({ [N]: g(N)[N] });
  }
  function T() {
    y(u, Dl(n(u) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(m)), y(d, !0);
  }
  var z = I0();
  let F;
  var U = f(z), C = p(f(U), 4), O = f(C), M = p(U, 2);
  {
    var I = (N) => {
      var K = N0();
      {
        const Ue = (tt, Ke = Ct, at = Ct, et = Ct) => {
          var ut = R0();
          let ht;
          B(() => {
            ht = He(ut, 1, "undo svelte-1hh0fwb", null, ht, { idle: !at() }), ce(ut, "aria-label", `Reset ${Ke() ?? ""}`);
          }), Z("click", ut, function(...wt) {
            et()?.apply(this, wt);
          }), x(tt, ut);
        };
        var D = p(f(K), 2);
        pt(D, 17, () => r, oa, (tt, Ke) => {
          var at = z0(), et = f(at), ut = f(et), ht = p(et, 2), wt = f(ht), ze = p(ht, 2);
          pt(ze, 17, () => n(Ke).rows, oa, (nt, Je) => {
            var Qe = /* @__PURE__ */ H(() => dr(n(Je), 5));
            let De = () => n(Qe)[0], Ve = () => n(Qe)[1], mt = () => n(Qe)[2], Lt = () => n(Qe)[3], Yt = () => n(Qe)[4];
            const X = /* @__PURE__ */ H(() => n(i)[De()] !== g(De())[De()]), oe = /* @__PURE__ */ H(() => typeof Lt() == "function" ? Lt()(n(h)) : Lt());
            var Pe = P0();
            let Te;
            var st = f(Pe), lt = f(st), $e = p(st, 2), Y = p($e, 2), be = p(Y, 2);
            Ue(be, Ve, () => n(X), () => () => S(De())), B(() => {
              Te = He(Pe, 1, "row svelte-1hh0fwb", null, Te, { moved: n(X) }), j(lt, Ve()), ce($e, "min", mt()), ce($e, "max", n(oe)), ce($e, "step", Yt()), ce($e, "aria-label", Ve()), Pa($e, n(i)[De()]), ce(Y, "min", mt()), ce(Y, "max", n(oe)), ce(Y, "step", Yt()), ce(Y, "aria-label", `${Ve() ?? ""} value`), Pa(Y, n(i)[De()]);
            }), Z("input", $e, (Ce) => b({ [De()]: Number(Ce.currentTarget.value) })), Z("input", Y, (Ce) => b({ [De()]: Number(Ce.currentTarget.value) })), x(nt, Pe);
          }), B(() => {
            j(ut, n(Ke).title), j(wt, n(Ke).note);
          }), x(tt, at);
        });
        var ue = p(D, 2), te = f(ue), ee = p(ue, 2), W = f(ee), ke = p(ee, 2);
        pt(ke, 17, () => Bf, oa, (tt, Ke) => {
          const at = /* @__PURE__ */ H(() => v(n(Ke))), et = /* @__PURE__ */ H(() => n(i)[n(at)]), ut = /* @__PURE__ */ H(() => n(Ke).base[n(at)]);
          var ht = O0(), wt = f(ht), ze = f(wt), nt = p(ze), Je = f(nt), Qe = p(wt, 2), De = f(Qe), Ve = p(Qe, 2);
          pt(Ve, 17, () => o, oa, (X, oe) => {
            var Pe = /* @__PURE__ */ H(() => dr(n(oe), 3));
            let Te = () => n(Pe)[0], st = () => n(Pe)[1], lt = () => n(Pe)[2];
            const $e = /* @__PURE__ */ H(() => n(et)[Te()] !== n(ut)[Te()]);
            var Y = C0();
            let be;
            var Ce = f(Y), se = f(Ce), ge = p(Ce, 2), _e = p(ge, 2), G = p(_e, 2);
            Ue(G, st, () => n($e), () => () => b({
              [n(at)]: { ...n(et), [Te()]: n(ut)[Te()] }
            })), B(() => {
              be = He(Y, 1, "row svelte-1hh0fwb", null, be, { moved: n($e) }), j(se, st()), ce(ge, "max", lt()), ce(ge, "step", lt() === 1 ? 0.01 : 1), ce(ge, "aria-label", `${n(u) ?? ""} ${s[n(Ke).dark].title ?? ""} ${st() ?? ""}`), Pa(ge, n(et)[Te()]), ce(_e, "max", lt()), ce(_e, "step", lt() === 1 ? 0.01 : 1), ce(_e, "aria-label", `${n(u) ?? ""} ${s[n(Ke).dark].title ?? ""} ${st() ?? ""} value`), Pa(_e, n(et)[Te()]);
            }), Z("input", ge, (pe) => b({
              [n(at)]: {
                ...n(et),
                [Te()]: Number(pe.currentTarget.value)
              }
            })), Z("input", _e, (pe) => b({
              [n(at)]: {
                ...n(et),
                [Te()]: Number(pe.currentTarget.value)
              }
            })), x(X, Y);
          });
          var mt = p(Ve, 2);
          let Lt;
          var Yt = f(mt);
          B(
            (X, oe) => {
              j(ze, `${s[n(Ke).dark].title ?? ""} `), j(Je, n(u)), j(De, s[n(Ke).dark].note), Lt = It(mt, "", Lt, X), j(Yt, oe);
            },
            [
              () => ({ background: w(n(et)) }),
              () => w(n(et))
            ]
          ), x(tt, ht);
        });
        var fe = p(ke, 2), he = p(f(fe), 4);
        let rt;
        var ne = f(he), le = f(ne), ye = p(ne, 2);
        Ue(ye, () => "Blur at the edge", () => n(i).blurEdge !== or.blurEdge, () => () => S("blurEdge"));
        var Ee = p(fe, 2), we = p(f(Ee), 4);
        pt(we, 21, () => l, oa, (tt, Ke) => {
          var at = /* @__PURE__ */ H(() => dr(n(Ke), 2));
          let et = () => n(at)[0], ut = () => n(at)[1];
          var ht = L0(), wt = f(ht), ze = f(wt), nt = p(wt);
          B(() => {
            j(ze, et()), j(nt, ` — ${ut() ?? ""}`);
          }), x(tt, ht);
        });
        var xe = p(Ee, 2), Oe = p(f(xe), 4), Le = f(Oe), de = p(Le, 2), Ae = p(de, 2), V = f(Ae), ie = p(Oe, 2);
        B(() => {
          j(te, `The five colours below are per theme, and you are editing the ${n(u) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(W, `Edit the ${n(u) === "dark" ? "light" : "dark"} colours`), rt = He(he, 1, "row toggle svelte-1hh0fwb", null, rt, { moved: n(i).blurEdge !== or.blurEdge }), wf(le, n(i).blurEdge), j(V, n(d) ? "Copied" : "Copy"), Pa(ie, n(m));
        }), Z("click", ee, T), Z("change", le, (tt) => b({ blurEdge: tt.currentTarget.checked })), Z("click", Le, () => k(za)), Z("click", de, () => k(or)), Z("click", Ae, P);
      }
      x(N, K);
    };
    $(M, (N) => {
      n(c) && N(I);
    });
  }
  B(() => {
    F = He(z, 1, "tuner svelte-1hh0fwb", null, F, { folded: !n(c) }), ce(C, "title", n(c) ? "Fold away" : "Open"), j(O, n(c) ? "–" : "+");
  }), Zc("innerWidth", (N) => y(h, N, !0)), Z("click", C, () => y(c, !n(c))), x(t, z), Et();
}
Ot(["click", "input", "change"]);
function Vo(t, e, a, r) {
  const s = t + e;
  return s < 0 || s >= a && r ? null : s;
}
var F0 = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), j0 = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), B0 = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), q0 = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), H0 = /* @__PURE__ */ E("<h2> </h2>"), Y0 = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), U0 = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), K0 = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), W0 = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), G0 = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), V0 = /* @__PURE__ */ E("<!> <!> <!>", 1), X0 = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Z0 = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), J0 = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Q0 = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), $0 = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), eb = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), tb = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), nb = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), ab = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), rb = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), sb = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), ob = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), lb = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function ib(t, e) {
  Mt(e, !0);
  const a = location.pathname === "/tune", r = new zv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ H(() => r.current ? jp : op);
  let o = /* @__PURE__ */ ae("grid"), l = /* @__PURE__ */ ae(0), i = /* @__PURE__ */ ae(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ae(Tt([])), d = /* @__PURE__ */ ae(null), u = /* @__PURE__ */ ae(null), h = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ ae(null), g = /* @__PURE__ */ ae(null), w = /* @__PURE__ */ ae(null), m = /* @__PURE__ */ ae(null), b = /* @__PURE__ */ ae(null), k = /* @__PURE__ */ ae(!1), S = /* @__PURE__ */ ae(!1), T = /* @__PURE__ */ ae(!1), P = /* @__PURE__ */ ae(!1), z = /* @__PURE__ */ ae(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), F = /* @__PURE__ */ ae(null), U = /* @__PURE__ */ ae(null), C = /* @__PURE__ */ ae(null), O = /* @__PURE__ */ ae(0);
  function M() {
    const R = new URLSearchParams(location.search).get("person");
    return !R || !/^[1-9][0-9]*$/.test(R) ? {} : (history.replaceState(null, "", location.pathname), { person: [R] });
  }
  let I = /* @__PURE__ */ ae(null), N = /* @__PURE__ */ ae(Tt(M())), K = /* @__PURE__ */ ae("newest");
  const D = /* @__PURE__ */ H(() => n(K) === "newest" || n(K) === "oldest");
  let ue = /* @__PURE__ */ ae(Tt(
    tg()
    // how much each style counts in Best photos, remembered too
  ));
  const te = /* @__PURE__ */ H(() => n(I)?.mix?.sorts.includes(n(K)) ? n(I).mix.groups : null);
  let ee = /* @__PURE__ */ ae(Tt(
    Nf()
    // "above" their days, "beside" them, or "off"
  )), W = /* @__PURE__ */ ae(Tt(t0())), ke = /* @__PURE__ */ ae(Tt(
    Lg()
    // how large the photographs are drawn, remembered too
  )), fe = /* @__PURE__ */ ae(null), he = /* @__PURE__ */ ae(null), ne = /* @__PURE__ */ ae(null), le = /* @__PURE__ */ ae(null), ye = /* @__PURE__ */ ae(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ H(() => n(ne) ? n(le) : n(he)), we = /* @__PURE__ */ H(() => n(ne) ? n(ye) : n(z)), xe = /* @__PURE__ */ H(() => n(o) === "grid" && !n(ne) && n(z).total === null ? n(U) : null);
  let Oe = /* @__PURE__ */ ae(null), Le = /* @__PURE__ */ ae(!1), de = /* @__PURE__ */ ae(Tt([])), Ae = /* @__PURE__ */ ae(null), V = null;
  const ie = /* @__PURE__ */ H(() => pi[n(l)]), Ue = /* @__PURE__ */ H(() => n(ie).table !== !1), rt = /* @__PURE__ */ H(() => n(Ue) || n(ie).tree === !0), tt = /* @__PURE__ */ H(() => n(ie).sheet !== !1 && (n(u) !== null || !n(rt))), Ke = /* @__PURE__ */ H(() => ({
    sort: n(K),
    ...n(te) && { mix: $v(Qv(n(ue), n(te))) },
    ...Object.fromEntries(Object.entries(n(N)).filter(([, R]) => R.length > 0))
  })), at = /* @__PURE__ */ H(() => ({ ...n(Ke), ...nc(n(W)) })), et = /* @__PURE__ */ H(() => n(N).kind?.length ? { kind: n(N).kind } : {}), ut = /* @__PURE__ */ H(() => ({ sort: "oldest", day: n(ne)?.day, ...n(et) })), ht = /* @__PURE__ */ H(() => ({ ...n(ut), ...nc(n(W)) })), wt = /* @__PURE__ */ H(() => n(W).on ? "deck" : "plain"), ze = /* @__PURE__ */ H(() => n(de).map((R) => R.key)), nt = /* @__PURE__ */ H(() => q1(n(de))), Je = /* @__PURE__ */ H(() => Su(n(W)));
  zt(() => {
    n(Je), on(() => {
      y(de, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && y(C, null);
    });
  }), zt(() => {
    n(at), on(() => {
      y(Ae, null);
    });
  });
  const Qe = (R) => n(o) === "grid" ? `grid:${JSON.stringify(R)}` : `triage:${n(l)}:${JSON.stringify(n(u))}`, De = /* @__PURE__ */ H(() => Qe(n(Ke))), Ve = /* @__PURE__ */ H(() => Qe(n(at))), mt = /* @__PURE__ */ H(() => n(ie).rule === !1 || n(h).size === 0 ? [] : n(c).filter((R) => n(h).has(R.key)).map((R) => n(ie).toRule(R, n(i))).filter((R) => R && uu(n(g)?.rules ?? [], R) !== "exclude")), Lt = /* @__PURE__ */ H(() => (n(g)?.rules ?? []).filter((R) => R.decision === "exclude" && R.term?.column === "dir_under").map((R) => String(R.term.value).replace(/[\\/]+$/, "").toLowerCase())), Yt = Tf();
  function X(R, Q = null) {
    const { text: Se, again: ft, soon: xt } = Hp(R, wn);
    if (wn && Q && ft && n(o) === "grid" && !n(ne) && n(z).total === null) {
      const Wt = String(R).includes("/api/") ? "Your photos did not load" : Se;
      y(
        U,
        {
          text: Wt,
          soon: xt,
          retries: new Set(n(U)?.retries).add(Q)
        },
        !0
      );
      return;
    }
    const Zt = new Set(n(F)?.retries);
    Q && ft && Zt.add(Q), y(F, { text: Se, retries: Zt }, !0);
  }
  function oe() {
    const { retries: R } = n(F);
    y(F, null);
    for (const Q of R) Q();
  }
  function Pe() {
    for (const R of n(U).retries) R();
  }
  zt(() => {
    if (!n(xe)?.soon) return;
    const R = setInterval(() => document.hidden || Pe(), 2e4);
    return () => clearInterval(R);
  });
  async function Te(R, Q = null) {
    try {
      return n(F)?.retries.size || y(F, null), await R();
    } catch (Se) {
      return X(Se, Q), null;
    }
  }
  function st(R, { undo: Q = null } = {}) {
    y(C, { text: R, undo: Q }, !0);
  }
  const lt = () => n(Ee)?.refresh();
  async function $e(R) {
    const Q = await R;
    return n(F)?.retries.has(lt) && y(F, null), Q;
  }
  function Y({ error: R, ...Q }) {
    return R && X(R, lt), Q;
  }
  const be = Jc(
    () => {
      y(S, !0), Te(async () => {
        const R = n(u), Q = R?.at === "end" || R?.at === void 0 ? void 0 : 0, { stale: Se, value: ft } = await Yt(() => Bt.counts(R, Q));
        Se || (y(g, ft, !0), y(w, R, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function Ce() {
    y(m, "loading");
    const R = await Te(() => Bt.files());
    y(m, R, !0), y(k, !1), y(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function se(R = !1) {
    if (n(o) !== "triage" || !n(Ue)) {
      y(c, [], !0);
      return;
    }
    y(P, !0);
    const Q = n(ie).name === "source_folder" && n(i) ? { root: n(i) } : {};
    R && (Q.live = "1");
    const Se = await Te(() => Bt.screen(n(ie).name, Q));
    y(c, Se?.rows ?? [], !0), y(P, !1);
  }
  let ge = !1;
  zt(() => {
    n(l), n(o), on(() => {
      y(d, null), y(u, null), y(i, null), Ze(), n(o) === "triage" && (se(), be.now(), ge || (ge = !0, Ce()));
    });
  }), zt(() => {
    n(i), on(() => {
      n(o) === "triage" && (Ze(), se());
    });
  });
  async function _e() {
    await Te(
      async () => {
        y(I, await Bt.facets(), !0);
      },
      _e
    );
  }
  bn(_e), zt(() => {
    if (!n(I)) return;
    const R = n(I).stacking?.levels ?? [];
    on(() => {
      const Q = n0(n(W), R);
      Q !== n(W) && y(W, tc(Q), !0);
    });
  });
  function G(R, Q) {
    y(N, { ...n(N), [R]: Q }, !0);
  }
  function pe(R) {
    if (n(ie).sheet !== !1) {
      if (n(ie).drill && !n(i)) {
        y(d, R.key, !0), y(
          u,
          {
            ...n(ie).toRule(R, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, R.key, !0), be();
        return;
      }
      y(d, R.key, !0), y(
        u,
        {
          ...n(ie).toRule(R, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Xe(R, Q, Se) {
    const ft = new Set(n(h)), xt = !ft.has(R.key), Zt = Se && n(v) !== null ? n(c).findIndex((_t) => _t.key === n(v)) : -1, [Wt, jt] = Zt < 0 ? [Q, Q] : Zt < Q ? [Zt, Q] : [Q, Zt];
    for (let _t = Wt; _t <= jt; _t++)
      xt ? ft.add(n(c)[_t].key) : ft.delete(n(c)[_t].key);
    y(h, ft, !0), y(v, R.key, !0);
  }
  function Ze() {
    y(h, /* @__PURE__ */ new Set(), !0), y(v, null);
  }
  function je(R) {
    y(u, R, !0), y(
      d,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Be(R = !1) {
    y(u, null), y(d, null), R && y(i, null), be.now();
  }
  async function Ne() {
    y(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Tc(O), await se(), be.now();
  }
  async function Ye() {
    if (!n(u)) return;
    y(T, !0);
    const R = n(u).at === "end" ? void 0 : 0, Q = await Te(() => Bt.addRule(
      {
        column: n(u).column,
        op: n(u).op,
        value: n(u).value,
        decision: n(u).decision ?? "exclude",
        note: `screen ${n(ie).id} ${n(ie).title}`
      },
      R
    ));
    y(T, !1), Q && (y(u, null), y(d, null), await Ne());
  }
  async function Fe() {
    const R = n(mt);
    if (!R.length) {
      Ze();
      return;
    }
    y(T, !0);
    for (const Q of R)
      if (!await Te(() => Bt.addRule({
        column: Q.column,
        op: Q.op,
        value: Q.value,
        decision: "exclude",
        note: `screen ${n(ie).id} ${n(ie).title}`
      }))) break;
    y(T, !1), Ze(), y(u, null), y(d, null), await Ne();
  }
  async function dt(R) {
    if (!R || jl(n(Lt), R)) return;
    y(T, !0);
    const Q = await Te(() => Bt.addRule({
      column: "dir_under",
      op: "=",
      value: R,
      decision: "exclude",
      note: `screen ${n(ie).id} ${n(ie).title}`
    }));
    y(T, !1), Q && await Ne();
  }
  const vt = (R) => dt(cu(R.p ?? "")), ot = (R) => dt(R.key);
  async function bt(R) {
    y(T, !0), await Te(() => Bt.deleteRule(R.id)), y(T, !1), await Ne();
  }
  async function qt(R, Q) {
    y(T, !0), await Te(() => Bt.moveRule(R.id, Q)), y(T, !1), await Ne();
  }
  async function Gt() {
    await Te(async () => {
      y(I, await Bt.facets(), !0);
    });
  }
  async function Dt(R, Q) {
    const Se = await Te(() => Bt.override(R.s, Q));
    return Se ? (y(k, !0), be(), Se.decision) : R.o ?? null;
  }
  async function Ut(R) {
    if (n(o) !== "grid") return Bt.page(n(u), R);
    const Q = n(Ve), Se = R ? 1e3 : 200, ft = await $e(Bt.photos({ limit: Se, ...n(at), ...R || {} }));
    return n(de).length && Q === n(Ve) && y(de, j1(n(de), ft.photos.map(kr)), !0), ft;
  }
  const me = (R) => R.m ?? [{ id: R.id, s: R.s, w: R.w, h: R.h }];
  function Ie(R, Q, Se, ft = !1) {
    if (n(o) === "grid") {
      if (n(Le) && !n(ne)) {
        if (ft && n(Ae) !== null) {
          const xt = n(he)?.itemsBetween(n(Ae), Se) ?? [];
          y(de, Ho(n(de), xt.map(kr), !yt(R)), !0);
        } else
          y(de, zi(n(de), kr(R)), !0);
        y(Ae, Se, !0);
        return;
      }
      Ge(R, Q, Se);
      return;
    }
    Te(() => Bt.revealOrigin(R.id));
  }
  function Ge(R, Q, Se) {
    y(
      fe,
      {
        name: R.k ?? null,
        frames: me(R),
        cover: R.id,
        origin: Q && Zm(Q),
        prints: Q ? Jm(Q) : /* @__PURE__ */ new Map(),
        at: Se,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const yt = (R) => n(de).some((Q) => Q.key === uo(R));
  function Vt(R, Q) {
    V = {
      from: n(de),
      adding: R === null || !yt(R)
    }, Q !== null && y(Ae, Q, !0);
  }
  function Jt(R) {
    y(de, Ho(V.from, R.map(kr), V.adding), !0);
  }
  function Nt() {
    V = null;
  }
  function Kt() {
    y(de, [], !0), y(Ae, null);
  }
  function xn() {
    const R = n(de);
    Kt(), !(R.length < 2) && st("Selection cleared", {
      undo: () => {
        y(Le, !0), y(de, R, !0);
      }
    });
  }
  function Hn(R, Q) {
    y(Le, !0), y(de, zi(n(de), kr(R)), !0), y(Ae, Q, !0);
  }
  async function Re(R, Q = !1) {
    const Se = n(Ve), { from: ft, items: xt } = await n(he)?.dayAround(R) ?? { from: R, items: [] };
    !xt.length || Se !== n(Ve) || (y(Le, !0), y(de, Ho(n(de), xt.map(kr), Q || !xt.every(yt)), !0), y(Ae, ft, !0));
  }
  function rn(R, Q) {
    n(Le) ? Re(Q) : R && tr({ day: R }, Q);
  }
  const _n = /* @__PURE__ */ H(() => n(fe) !== null && Vo(n(fe).at, -1, n(we).count, n(we).exhausted) !== null), ta = /* @__PURE__ */ H(() => n(fe) !== null && Vo(n(fe).at, 1, n(we).count, n(we).exhausted) !== null), fa = 120;
  let na = !1, Qa = 0;
  async function Yr(R, Q = !1) {
    const Se = performance.now();
    if (!n(fe) || na || Q && Se - Qa < fa) return;
    const ft = Vo(n(fe).at, R, n(we).count, n(we).exhausted);
    if (ft !== null) {
      Qa = Se, na = !0;
      try {
        const xt = await n(Ee)?.walkTo(ft);
        if (!xt || !n(fe)) return;
        Ge(xt.item, xt.tile, ft), n(fe).still = !0;
      } finally {
        na = !1;
      }
    }
  }
  zt(() => {
    const R = n(fe)?.at;
    if (R === void 0 || wn && !n(fe).still) return;
    const Q = setTimeout(
      () => {
        for (const Se of [R + 1, R - 1]) {
          const ft = Se >= 0 && Se < n(we).count ? n(Ee)?.tileAt(Se)?.item : null;
          ft && !(wn && ft.m) && (new Image().src = lo(ft.s));
        }
      },
      200
    );
    return () => clearTimeout(Q);
  });
  async function In() {
    const R = n(fe)?.at ?? null;
    y(fe, null), await Za(), R !== null && n(Ee)?.focusTile(R);
  }
  function aa(R) {
    Te(() => Bt.revealPhoto(R.id));
  }
  let Yn = /* @__PURE__ */ ae(!1);
  async function Ur(R) {
    if (n(Yn)) return !1;
    y(Yn, !0);
    try {
      return await Te(async () => (await Bt.fixStack(R), !0)) ? (n(
        ne
        // hidden, so it waits until it is shown
      ) && n(he)?.refresh(), await n(Ee)?.refresh(), !0) : !1;
    } finally {
      y(Yn, !1);
    }
  }
  async function ko(R, Q) {
    const { frames: Se, cover: ft, taken: xt } = n(fe), Zt = R === "cover" ? Gp(Se, Q) : R === "remove" ? Vp(Q) : Xp(Se, xt);
    if (!await Ur(Zt) || (st(R === "reset" && Se.length === 1 ? "Put back in its stack" : So[R]), !n(fe))) return;
    const Wt = R === "remove" ? Se.filter((zn) => zn.id !== Q.id) : Se, jt = R === "cover" ? Q : Wt.find((zn) => zn.id === ft) ?? Wt[0], _t = await n(Ee)?.indexOf(jt.id) ?? -1;
    if (!n(fe)) return;
    if (_t < 0) {
      y(fe, null);
      return;
    }
    const { item: kn, tile: Un } = n(Ee).tileAt(_t);
    Ge(kn, Un, _t), n(fe).still = !0, n(fe).taken = R === "remove" ? [...xt, Q.s] : R === "reset" ? [] : xt;
  }
  const So = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Mo() {
    const [R] = n(de)[0].ids, { photos: Q } = n(nt);
    if (!await Ur(Wp(n(de)))) return;
    Kt(), st(`Stacked ${gt(Q)} photos`);
    const Se = await n(he)?.indexOf(R) ?? -1;
    Se >= 0 && n(he).flash(Se);
  }
  function Kr(R, Q, Se, ft, xt) {
    y(Oe, { item: R, tile: Q, at: Se, x: ft, y: xt }, !0);
  }
  function Eo() {
    const R = n(Oe)?.at ?? null;
    y(Oe, null), R !== null && n(Ee)?.focusTile(R);
  }
  function $a({ item: R, tile: Q, at: Se }) {
    return [
      {
        label: R.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ge(R, Q, Se)
      },
      ...n(ne) ? [] : [
        {
          label: "Same day",
          run: () => tr({ photo: R.id }, Se)
        }
      ],
      ...wn ? [] : [{ label: "Show in folder", run: () => aa(R) }],
      ...n(ne) ? [] : [
        {
          label: yt(R) ? "Deselect" : "Select",
          run: () => Hn(R, Se)
        }
      ],
      ...n(Le) && !n(ne) && n(D) && n(ee) !== "off" ? [{ label: "Select whole day", run: () => Re(Se, !0) }] : []
    ];
  }
  const Rs = (R) => Bt.day({ photo: R, ...n(et) }).catch(() => null), ka = (R) => location.pathname + (R ? `?day=${R}` : "");
  async function Wr(R, Q) {
    const Se = await Te(() => Bt.day({ ...R, ...n(et) }), Q);
    return Se && !Se.day && st("That photo has no date, so it is not in any day"), Se?.day ? Se : null;
  }
  let er = null;
  async function tr(R, Q) {
    const Se = await Wr(R, () => tr(R, Q));
    if (!Se || n(ne)) return;
    const ft = R.photo ?? null;
    y(fe, null), er = Q, n(
      he
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ft, entered: !0 }, "", ka(Se.day)), y(ne, { ...Se, photo: ft }, !0);
  }
  async function Ht(R) {
    const Q = await Wr({ day: R }, () => Ht(R));
    !Q || !n(ne) || (history.replaceState({ ...history.state, photo: null }, "", ka(Q.day)), y(ne, { ...Q, photo: null }, !0));
  }
  function ha() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ka(null)), Pn();
  }
  async function Pn() {
    y(fe, null), y(Oe, null), n(ne) && (y(ne, null), await Za(), er !== null && n(he)?.flash(er), er = null);
  }
  async function Ba() {
    const R = new URLSearchParams(location.search).get("day"), Q = R ? await Wr({ day: R }, Ba) : null;
    if (!Q) {
      Pn();
      return;
    }
    y(fe, null), y(Oe, null), y(ne, { ...Q, photo: history.state?.photo ?? null }, !0);
  }
  bn(Ba), zt(() => {
    const R = n(ne)?.photo, Q = n(le);
    !R || !Q || on(async () => {
      const Se = await Q.indexOf(R);
      Se < 0 || n(ne)?.photo !== R || (await Q.walkTo(Se), Q.flash(Se));
    });
  });
  const Gr = (R) => $e(Bt.photos({ limit: 500, ...n(ht), ...R || {} }));
  async function To() {
    const { photos: R } = n(nt);
    try {
      await navigator.clipboard.writeText(Y1(
        {
          stacking: n(W),
          sort: n(K),
          filters: n(N)
        },
        n(de)
      )), st(`Copied the ${R === 1 ? "id" : "ids"} of ${gt(R)} ${R === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        F,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Vr(R) {
    R.key !== "Escape" || n(o) !== "grid" || n(fe) || n(Oe) || document.querySelector(".popover") || (n(ne) ? ha() : n(de).length ? xn() : y(Le, !1));
  }
  zt(() => {
    document.title = n(ne) ? `${La(n(ne).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Xr = lb();
  At("popstate", an, Ba), At("keydown", an, Vr, !0);
  var _r = We(Xr);
  {
    var qa = (R) => {
      var Q = B0(), Se = f(Q);
      {
        var ft = (Wt) => {
          var jt = F0();
          x(Wt, jt);
        }, xt = (Wt) => {
          var jt = j0(), _t = We(jt), kn = f(_t), Un = p(_t, 2);
          B(() => j(kn, n(xe).text)), Z("click", Un, Pe), x(Wt, jt);
        };
        $(Se, (Wt) => {
          n(xe).soon ? Wt(ft) : Wt(xt, -1);
        });
      }
      var Zt = p(Se, 2);
      Z("click", Zt, () => Te(Bt.signOut)), x(R, Q);
    }, Ps = (R) => {
      var Q = jn(), Se = We(Q);
      {
        let ft = /* @__PURE__ */ H(() => n(D) ? n(ee) : null), xt = /* @__PURE__ */ H(() => !wn && n(W).on && n(de).length > 1 ? Mo : null), Zt = /* @__PURE__ */ H(() => wn ? () => Te(Bt.signOut) : null);
        lf(Se, () => n(s), (Wt, jt) => {
          jt(Wt, {
            get facets() {
              return n(I);
            },
            get filters() {
              return n(N);
            },
            get sort() {
              return n(K);
            },
            get dates() {
              return n(ft);
            },
            get stacking() {
              return n(W);
            },
            get total() {
              return n(we).total;
            },
            get tiles() {
              return n(we).tiles;
            },
            get stacked() {
              return n(we).stacked;
            },
            get loading() {
              return n(we).loading;
            },
            get day() {
              return n(ne);
            },
            onday: Ht,
            onleaveday: ha,
            get selecting() {
              return n(Le);
            },
            get selectedTally() {
              return n(nt);
            },
            onfilter: G,
            onsort: (_t) => y(K, _t, !0),
            get mixes() {
              return n(te);
            },
            get mix() {
              return n(ue);
            },
            onmix: (_t) => y(ue, ng(_t), !0),
            ondates: (_t) => y(ee, If(_t), !0),
            onstack: (_t) => y(W, tc(_t), !0),
            get size() {
              return n(ke);
            },
            onzoom: (_t) => y(ke, Ng(_t), !0),
            onclear: () => y(N, {}, !0),
            onselecting: (_t) => {
              y(Le, _t, !0), _t || xn();
            },
            oncopy: To,
            get onstackthese() {
              return n(xt);
            },
            get fixing() {
              return n(Yn);
            },
            ondeselect: xn,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(Zt);
            }
          });
        });
      }
      x(R, Q);
    };
    $(_r, (R) => {
      n(xe) ? R(qa) : n(o) === "grid" && R(Ps, 1);
    });
  }
  var Zr = p(_r, 2);
  {
    var Jr = (R) => {
      D0(R, {});
    };
    $(Zr, (R) => {
      a && R(Jr);
    });
  }
  var Qr = p(Zr, 2);
  let nr;
  var $r = f(Qr);
  {
    var zs = (R) => {
      var Q = X0(), Se = f(Q), ft = p(Se, 4);
      pt(ft, 21, () => pi, oa, (Qt, vn, va) => {
        var Xt = q0();
        let Cn;
        var ra = f(Xt), Sa = f(ra), gn = p(ra, 1, !0);
        B(() => {
          Cn = He(Xt, 1, "nav svelte-1n46o8q", null, Cn, { on: va === n(l) }), ce(Xt, "aria-current", va === n(l) ? "page" : void 0), j(Sa, n(vn).id), j(gn, n(vn).title);
        }), Z("click", Xt, () => y(l, va, !0)), x(Qt, Xt);
      });
      var xt = p(ft, 2);
      {
        var Zt = (Qt) => {
          var vn = H0(), va = f(vn);
          B(() => j(va, n(ie).picker)), x(Qt, vn);
        };
        $(xt, (Qt) => {
          n(ie).picker && Qt(Zt);
        });
      }
      var Wt = p(xt, 2);
      {
        var jt = (Qt) => {
          var vn = V0(), va = We(vn);
          {
            var Xt = (gn) => {
              var En = W0(), Tn = f(En);
              {
                var sa = (pa) => {
                  var ma = Y0(), An = We(ma), ba = /* @__PURE__ */ H(() => Be.bind(null, !0)), as = p(An, 2), rs = f(as);
                  B(() => j(rs, `in ${n(i) ?? ""}`)), Z("click", An, function(...ss) {
                    n(ba)?.apply(this, ss);
                  }), x(pa, ma);
                }, ga = (pa) => {
                  var ma = K0(), An = We(ma), ba = f(An), as = p(An, 2);
                  {
                    var rs = (ss) => {
                      var Pu = U0();
                      x(ss, Pu);
                    };
                    $(as, (ss) => {
                      n(c)[0]?.scope === "whole inventory" && ss(rs);
                    });
                  }
                  B(() => j(ba, n(ie).relive)), Z("click", An, () => se(!0)), x(pa, ma);
                };
                $(Tn, (pa) => {
                  n(ie).drill && n(i) ? pa(sa) : pa(ga, -1);
                });
              }
              x(gn, En);
            };
            $(va, (gn) => {
              (n(ie).drill && n(i) || n(ie).relive) && gn(Xt);
            });
          }
          var Cn = p(va, 2);
          {
            var ra = (gn) => {
              var En = G0();
              x(gn, En);
            };
            $(Cn, (gn) => {
              n(P) && gn(ra);
            });
          }
          var Sa = p(Cn, 2);
          {
            let gn = /* @__PURE__ */ H(() => n(g)?.rules ?? []);
            f0(Sa, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(ie);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(h);
              },
              get rules() {
                return n(gn);
              },
              get picked() {
                return n(d);
              },
              onpick: pe,
              oncheck: Xe
            });
          }
          x(Qt, vn);
        };
        $(Wt, (Qt) => {
          n(Ue) && Qt(jt);
        });
      }
      var _t = p(Wt, 2);
      {
        var kn = (Qt) => {
          A0(Qt, {
            get root() {
              return Dr;
            },
            get version() {
              return n(O);
            },
            get excludedDirs() {
              return n(Lt);
            },
            get picked() {
              return n(d);
            },
            get busy() {
              return n(T);
            },
            onload: (vn) => Te(() => Bt.tree(vn)),
            onpick: pe,
            onexclude: ot
          });
        };
        $(_t, (Qt) => {
          n(ie).tree && Qt(kn);
        });
      }
      var Un = p(_t, 2);
      {
        let Qt = /* @__PURE__ */ H(() => n(g)?.rules ?? []), vn = /* @__PURE__ */ H(() => n(g)?.unmatched ?? null);
        F1(Un, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(vn);
          },
          get busy() {
            return n(T);
          },
          ondelete: bt,
          onmove: qt
        });
      }
      var zn = p(Un, 2);
      R1(zn, { oncomplete: Gt }), Z("click", Se, () => y(o, "grid")), x(R, Q);
    };
    $($r, (R) => {
      n(o) === "triage" && R(zs);
    });
  }
  var es = p($r, 2), ts = f(es);
  {
    var Cs = (R) => {
      var Q = tb(), Se = We(Q), ft = f(Se), xt = p(Se, 2), Zt = f(xt), Wt = p(xt, 2);
      Iv(Wt, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(m);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: Ce
      });
      var jt = p(Wt, 2);
      {
        var _t = (Xt) => {
          b1(Xt, {});
        };
        $(jt, (Xt) => {
          n(ie).name === "dimensions" && Xt(_t);
        });
      }
      var kn = p(jt, 2);
      {
        var Un = (Xt) => {
          var Cn = Z0(), ra = f(Cn), Sa = f(ra), gn = p(ra, 2), En = f(gn);
          {
            var Tn = (An) => {
              var ba = tn("Already excluded.");
              x(An, ba);
            }, sa = (An) => {
              var ba = tn();
              B(
                (as, rs) => j(ba, `Saves ${as ?? ""} exclude ${n(mt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${rs ?? ""}`),
                [
                  () => gt(n(mt).length),
                  () => n(mt).length < n(h).size ? ` ${gt(n(h).size - n(mt).length)} already excluded.` : ""
                ]
              ), x(An, ba);
            };
            $(En, (An) => {
              n(mt).length ? An(sa, -1) : An(Tn);
            });
          }
          var ga = p(gn, 2), pa = f(ga), ma = p(ga, 2);
          B(
            (An, ba) => {
              j(Sa, `${An ?? ""} ticked`), ga.disabled = n(T) || !n(mt).length, j(pa, ba), ma.disabled = n(T);
            },
            [
              () => gt(n(h).size),
              () => n(T) ? "Saving…" : `Exclude ${gt(n(mt).length)}`
            ]
          ), Z("click", ga, Fe), Z("click", ma, Ze), x(Xt, Cn);
        };
        $(kn, (Xt) => {
          n(h).size && Xt(Un);
        });
      }
      var zn = p(kn, 2);
      {
        let Xt = /* @__PURE__ */ H(() => n(w) === n(u) ? n(g) : null);
        O1(zn, {
          get candidate() {
            return n(u);
          },
          get screen() {
            return n(ie);
          },
          get saving() {
            return n(T);
          },
          get counts() {
            return n(Xt);
          },
          get busy() {
            return n(S);
          },
          onedit: je,
          onconfirm: Ye,
          onclear: Be
        });
      }
      var Qt = p(zn, 2);
      {
        var vn = (Xt) => {
          var Cn = J0(), ra = f(Cn), Sa = f(ra);
          {
            var gn = (Tn) => {
              var sa = tn("No kept files match.");
              x(Tn, sa);
            }, En = (Tn) => {
              var sa = tn();
              B((ga) => j(sa, `${ga ?? ""} files${n(z).loading ? " · loading…" : ""}`), [() => gt(n(z).total ?? n(z).count)]), x(Tn, sa);
            };
            $(Sa, (Tn) => {
              n(z).exhausted && !n(z).count ? Tn(gn) : Tn(En, -1);
            });
          }
          x(Xt, Cn);
        }, va = (Xt) => {
          var Cn = eb(), ra = f(Cn);
          {
            var Sa = (En) => {
              var Tn = Q0();
              x(En, Tn);
            }, gn = (En) => {
              var Tn = $0(), sa = We(Tn), ga = f(sa), pa = p(sa, 2), ma = f(pa);
              B(() => {
                j(ga, `${n(ie).prompt ?? ""} on the left`), j(ma, `Its files appear here${n(ie).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), x(En, Tn);
            };
            $(ra, (En) => {
              n(ie).sheet === !1 ? En(Sa) : En(gn, -1);
            });
          }
          x(Xt, Cn);
        };
        $(Qt, (Xt) => {
          n(tt) ? Xt(vn) : Xt(va, -1);
        });
      }
      B(() => {
        j(ft, n(ie).title), j(Zt, n(ie).blurb);
      }), x(R, Q);
    };
    $(ts, (R) => {
      n(o) === "triage" && R(Cs);
    });
  }
  var Os = p(ts, 2);
  {
    var Ls = (R) => {
      var Q = jn(), Se = We(Q);
      eo(Se, () => n(o), (ft) => {
        {
          let xt = /* @__PURE__ */ H(() => n(o) === "grid" ? n(Je) : ""), Zt = /* @__PURE__ */ H(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), Wt = /* @__PURE__ */ H(() => n(o) === "triage"), jt = /* @__PURE__ */ H(() => n(o) === "grid" && n(Le)), _t = /* @__PURE__ */ H(() => n(o) === "grid" ? n(wt) : "plain"), kn = /* @__PURE__ */ H(() => n(o) === "grid" ? n(ke) : void 0), Un = /* @__PURE__ */ H(() => !n(ne)), zn = /* @__PURE__ */ H(() => n(o) === "grid" && n(D) ? n(K) : null), Qt = /* @__PURE__ */ H(() => n(o) === "grid" ? Kr : null);
          Mn(
            $i(ft, {
              get key() {
                return n(De);
              },
              get grouped() {
                return n(xt);
              },
              fetchPage: Ut,
              get total() {
                return n(Zt);
              },
              get triage() {
                return n(Wt);
              },
              get excludedDirs() {
                return n(Lt);
              },
              get selecting() {
                return n(jt);
              },
              get selectedKeys() {
                return n(ze);
              },
              get look() {
                return n(_t);
              },
              get tall() {
                return n(kn);
              },
              get active() {
                return n(Un);
              },
              get dated() {
                return n(zn);
              },
              get dates() {
                return n(ee);
              },
              onDay: rn,
              get onMenu() {
                return n(Qt);
              },
              onActivate: Ie,
              onOverride: Dt,
              onExcludeFolder: vt,
              onSweepStart: Vt,
              onSweepMove: Jt,
              onSweepEnd: Nt,
              onState: (vn) => y(z, { ...n(z), ...Y(vn) }, !0)
            }),
            (vn) => y(he, vn, !0),
            () => n(he)
          );
        }
      }), x(R, Q);
    };
    $(Os, (R) => {
      (n(tt) || n(o) === "grid") && R(Ls);
    });
  }
  var ns = p(Os, 2);
  {
    var _ = (R) => {
      var Q = ob(), Se = f(Q);
      {
        var ft = (jt) => {
          var _t = nb(), kn = p(We(_t), 2);
          Z("click", kn, ha), x(jt, _t);
        }, xt = (jt) => {
          var _t = ab(), kn = p(We(_t), 2);
          Z("click", kn, () => y(N, {}, !0)), x(jt, _t);
        }, Zt = /* @__PURE__ */ H(() => Object.values(n(N)).some((jt) => jt.length)), Wt = (jt) => {
          var _t = sb(), kn = p(We(_t), 2);
          {
            var Un = (zn) => {
              var Qt = rb();
              Z("click", Qt, () => location.assign("/add")), x(zn, Qt);
            };
            $(kn, (zn) => {
              wn || zn(Un);
            });
          }
          x(jt, _t);
        };
        $(Se, (jt) => {
          n(ne) ? jt(ft) : n(Zt) ? jt(xt, 1) : jt(Wt, -1);
        });
      }
      x(R, Q);
    };
    $(ns, (R) => {
      n(o) === "grid" && n(we).total === 0 && !n(we).loading && R(_);
    });
  }
  var A = p(ns, 2);
  {
    var L = (R) => {
      {
        let Q = /* @__PURE__ */ H(() => JSON.stringify(n(ut)));
        Mn(
          $i(R, {
            get key() {
              return n(Q);
            },
            get grouped() {
              return n(Je);
            },
            fetchPage: Gr,
            get look() {
              return n(wt);
            },
            get tall() {
              return n(ke);
            },
            onMenu: Kr,
            onActivate: Ie,
            onState: (Se) => y(ye, { ...n(ye), ...Y(Se) }, !0)
          }),
          (Se) => y(le, Se, !0),
          () => n(le)
        );
      }
    };
    $(A, (R) => {
      n(ne) && R(L);
    });
  }
  var q = p(Qr, 2);
  {
    var J = (R) => {
      {
        let Q = /* @__PURE__ */ H(() => wn ? null : n(fe).name), Se = /* @__PURE__ */ H(() => n(ne) ? null : (xt) => tr({ photo: xt }, n(fe).at)), ft = /* @__PURE__ */ H(() => wn ? null : aa);
        h1(R, {
          get frames() {
            return n(fe).frames;
          },
          get cover() {
            return n(fe).cover;
          },
          get origin() {
            return n(fe).origin;
          },
          get prints() {
            return n(fe).prints;
          },
          get name() {
            return n(Q);
          },
          get still() {
            return n(fe).still;
          },
          get fixing() {
            return n(Yn);
          },
          onfix: ko,
          caption: Rs,
          get onsameday() {
            return n(Se);
          },
          get back() {
            return n(_n);
          },
          get forward() {
            return n(ta);
          },
          onstep: Yr,
          get onreveal() {
            return n(ft);
          },
          onclose: In
        });
      }
    };
    $(q, (R) => {
      n(fe) && R(J);
    });
  }
  var ve = p(q, 2);
  {
    var Me = (R) => {
      {
        let Q = /* @__PURE__ */ H(() => $a(n(Oe)));
        tu(R, {
          get x() {
            return n(Oe).x;
          },
          get y() {
            return n(Oe).y;
          },
          get items() {
            return n(Q);
          },
          onclose: Eo
        });
      }
    };
    $(ve, (R) => {
      n(Oe) && R(Me);
    });
  }
  var qe = p(ve, 2);
  let it;
  var ct = f(qe);
  {
    var Rt = (R) => {
      {
        let Q = /* @__PURE__ */ H(() => n(F)?.text), Se = /* @__PURE__ */ H(() => n(F)?.retries.size ? { label: "Try again", run: oe } : null);
        ac(R, {
          error: !0,
          get text() {
            return n(Q);
          },
          get action() {
            return n(Se);
          },
          onclose: () => y(F, null)
        });
      }
    };
    $(ct, (R) => {
      n(F) && R(Rt);
    });
  }
  var Ft = p(ct, 2);
  {
    var Dn = (R) => {
      var Q = jn(), Se = We(Q);
      eo(Se, () => n(C), (ft) => {
        {
          let xt = /* @__PURE__ */ H(() => n(C)?.text), Zt = /* @__PURE__ */ H(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          ac(ft, {
            get text() {
              return n(xt);
            },
            get action() {
              return n(Zt);
            },
            onclose: () => y(C, null)
          });
        }
      }), x(R, Q);
    };
    $(Ft, (R) => {
      n(C) && R(Dn);
    });
  }
  B(() => {
    nr = He(Qr, 1, "shell", null, nr, { bare: n(o) === "grid" }), it = He(qe, 1, "status", null, it, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(fe) || n(Le) && !n(ne))
    });
  }), x(t, Xr), Et();
}
Ot(["click"]);
var cb = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), ub = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), db = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Au(t, e) {
  Mt(e, !0);
  let a = re(e, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(e, "onpress", 3, () => {
  }), s = re(e, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ae(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(w, m) {
    if (w.pointerType !== "mouse") return;
    const b = w.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = b.right + 340 < document.documentElement.clientWidth;
        y(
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
  function d() {
    clearTimeout(i), y(l, null);
  }
  zt(() => () => clearTimeout(i));
  var u = db();
  At("scroll", an, d);
  var h = We(u);
  pt(h, 23, () => e.faces, (w) => w.id, (w, m, b) => {
    var k = cb();
    let S;
    var T = f(k);
    B(
      (P, z, F) => {
        ce(k, "aria-pressed", P), ce(k, "aria-label", `Face ${n(b) + 1}${z ?? ""}`), S = He(k, 1, "svelte-1v0n1ex", null, S, F), ce(T, "src", `/f/${n(m).id ?? ""}`);
      },
      [
        () => a().has(n(m).id),
        () => a().has(n(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(n(m).id) })
      ]
    ), Z("click", k, () => r()(n(m))), At("pointerenter", k, (P) => c(P, n(m))), At("pointerleave", k, d), x(w, k);
  });
  var v = p(h, 2);
  {
    var g = (w) => {
      var m = ub();
      let b;
      B(
        (k) => {
          ce(m, "src", k), b = It(m, "", b, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => oo(n(l).s)]
      ), x(w, m);
    };
    $(v, (w) => {
      n(l) && w(g);
    });
  }
  x(t, u), Et();
}
Ot(["click"]);
const rc = 40;
function fb(t) {
  return {
    likely: t.filter((e) => e.friend),
    others: t.filter((e) => !e.friend)
  };
}
const Ga = (t) => t.trim().split(/\s+/).join(" ");
function hb(t, e, a, r) {
  return r.size ? { action: "name", name: Ga(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Ga(t), grp: e.grp };
}
const vb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function gb(t) {
  return vb.map((e) => ({ ...e, faces: t.filter((a) => a.level === e.level) })).filter((e) => e.faces.length);
}
function Ru(t, e) {
  const a = new Set(t);
  return a.delete(e) || a.add(e), a;
}
var pb = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), mb = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), bb = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function _b(t, e) {
  Mt(e, !0);
  let a = re(e, "busy", 3, !1), r = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ae(Tt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (n(s)) {
      y(s, null), y(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      y(s, (await Bt.faces({ grp: e.group.grp })).faces, !0);
    } catch (z) {
      e.onfail(z);
    }
  }
  function i(z) {
    z.preventDefault(), Ga(n(r)) && n(o).size < (n(s)?.length ?? 1 / 0) && e.onanswer(hb(n(r), e.group, n(s) ?? [], n(o)));
  }
  var c = bb(), d = f(c);
  pt(d, 20, () => e.group.faces.slice(0, 8), (z) => z, (z, F) => {
    var U = pb();
    B(() => ce(U, "src", `/f/${F ?? ""}`)), x(z, U);
  });
  var u = p(d, 2), h = f(u), v = p(h, 2), g = p(u, 2), w = f(g), m = f(w), b = p(w, 2), k = f(b), S = p(b, 2), T = p(g, 2);
  {
    var P = (z) => {
      var F = mb(), U = f(F), C = f(U), O = p(U, 2);
      Au(O, {
        get faces() {
          return n(s);
        },
        get marked() {
          return n(o);
        },
        word: "left out",
        onpress: (M) => y(o, Ru(n(o), M.id), !0)
      }), B((M) => j(C, M), [
        () => n(o).size ? `${gt(n(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), x(z, F);
    };
    $(T, (z) => {
      n(s) && z(P);
    });
  }
  B(
    (z, F) => {
      ce(h, "aria-label", `Name of this person, in ${e.group.photos ?? ""} photos`), v.disabled = z, j(m, `${F ?? ""} ${e.group.photos === 1 ? "photo" : "photos"}`), ce(b, "aria-expanded", n(s) !== null), j(k, n(s) ? "Hide faces" : "See all faces"), S.disabled = a();
    },
    [
      () => a() || !Ga(n(r)),
      () => gt(e.group.photos)
    ]
  ), At("submit", u, i), ws(h, () => n(r), (z) => y(r, z)), Z("click", b, l), Z("click", S, () => e.onanswer({ action: "nobody", grp: e.group.grp })), x(t, c), Et();
}
Ot(["click"]);
var wb = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), yb = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), xb = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), kb = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), Sb = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Mb = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Eb = /* @__PURE__ */ E("<button> </button>"), Tb = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Ab = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Rb = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Pb(t, e) {
  Mt(e, !0);
  let a = re(e, "busy", 3, !1), r = /* @__PURE__ */ ae(null), s = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ae(""), l = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(!1);
  zt(() => {
    e.version;
    const M = e.person.id;
    let I = !0;
    return Bt.faces({ person: M }).then(
      (N) => {
        if (!I) return;
        y(r, N.faces);
        const K = new Set(n(r).map((D) => D.id));
        y(s, new Set([...n(s)].filter((D) => K.has(D))), !0);
      },
      (N) => I && e.onfail(N)
    ), () => I = !1;
  });
  const c = /* @__PURE__ */ H(() => gb(n(r) ?? [])), d = (M) => y(s, Ru(n(s), M.id), !0);
  async function u(M) {
    await e.onanswer(M) && (y(s, /* @__PURE__ */ new Set(), !0), y(o, ""));
  }
  async function h(M) {
    M.preventDefault();
    const I = Ga(n(l));
    if (!I || I === e.person.name) return y(i, !1);
    const N = e.people.find((K) => K.id !== e.person.id && K.name.toLowerCase() === I.toLowerCase());
    N && !confirm(`${N.name} is already here. Make ${e.person.name} and ${N.name} one person?`) || await e.onanswer({ action: "rename", person: e.person.id, name: I }) && y(i, !1);
  }
  function v() {
    confirm(`Remove the name ${e.person.name}? Their photos stay. The faces go back to being unnamed.`) && e.onanswer({ action: "forget", person: e.person.id });
  }
  const g = (M) => e.onanswer({ action: "yes", person: e.person.id, faces: M });
  var w = Rb(), m = We(w), b = f(m);
  {
    var k = (M) => {
      var I = wb(), N = f(I);
      xl(N);
      var K = p(N, 2), D = p(K, 2);
      B(() => K.disabled = a()), At("submit", I, h), ws(N, () => n(l), (ue) => y(l, ue)), Z("click", D, () => y(i, !1)), x(M, I);
    }, S = (M) => {
      var I = yb(), N = We(I), K = f(N), D = p(N, 2), ue = f(D), te = p(D, 2), ee = p(te, 2);
      B(
        (W) => {
          j(K, e.person.name), j(ue, `See ${W ?? ""} ${e.person.photos === 1 ? "photo" : "photos"}`), ee.disabled = a();
        },
        [() => gt(e.person.photos)]
      ), Z("click", D, () => location.assign(`/?person=${e.person.id}`)), Z("click", te, () => (y(l, e.person.name, !0), y(i, !0))), Z("click", ee, v), x(M, I);
    };
    $(b, (M) => {
      n(i) ? M(k) : M(S, -1);
    });
  }
  var T = p(m, 2);
  {
    var P = (M) => {
      var I = xb();
      x(M, I);
    }, z = (M) => {
      var I = kb(), N = f(I);
      B(() => j(N, `No faces are ${e.person.name ?? ""}’s any more.`)), x(M, I);
    }, F = (M) => {
      var I = Mb(), N = We(I);
      pt(N, 21, () => n(c), (ue) => ue.level, (ue, te) => {
        var ee = Sb(), W = f(ee), ke = p(W), fe = f(ke);
        B(
          (he) => {
            j(W, `${n(te).title ?? ""} `), j(fe, he);
          },
          [() => gt(n(te).faces.length)]
        ), Z("click", ee, () => document.getElementById(n(te).level)?.scrollIntoView({ behavior: "smooth" })), x(ue, ee);
      });
      var K = p(N, 2), D = f(K);
      B(() => j(D, `Press the ones that are not ${e.person.name ?? ""}.`)), x(M, I);
    };
    $(T, (M) => {
      n(r) === null ? M(P) : n(c).length ? M(F, -1) : M(z, 1);
    });
  }
  var U = p(T, 2);
  pt(U, 17, () => n(c), (M) => M.level, (M, I) => {
    const N = /* @__PURE__ */ H(() => n(I).faces.filter((ne) => !n(s).has(ne.id)).map((ne) => ne.id));
    var K = Tb(), D = f(K), ue = f(D), te = f(ue), ee = p(ue, 2);
    {
      var W = (ne) => {
        var le = Eb(), ye = f(le);
        B(() => {
          le.disabled = a() || !n(N).length, j(ye, n(N).length < n(I).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Z("click", le, () => g(n(N))), x(ne, le);
      };
      $(ee, (ne) => {
        n(I).level !== "said" && ne(W);
      });
    }
    var ke = p(D, 2), fe = f(ke), he = p(ke, 2);
    Au(he, {
      get faces() {
        return n(I).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: d
    }), B(() => {
      ce(K, "id", n(I).level), j(te, n(I).title), j(fe, n(I).about);
    }), x(M, K);
  });
  var C = p(U, 2);
  {
    var O = (M) => {
      var I = Ab(), N = f(I), K = f(N), D = p(N, 2), ue = f(D), te = p(D, 2), ee = p(te, 2), W = p(ee, 2);
      B(
        (ke, fe) => {
          j(K, ke), D.disabled = a(), j(ue, `Not ${e.person.name ?? ""}`), ee.disabled = fe;
        },
        [
          () => gt(n(s).size),
          () => a() || !Ga(n(o))
        ]
      ), At("submit", I, (ke) => {
        ke.preventDefault(), Ga(n(o)) && u({
          action: "name",
          name: Ga(n(o)),
          faces: [...n(s)]
        });
      }), Z("click", D, () => u({
        action: "not",
        person: e.person.id,
        faces: [...n(s)]
      })), ws(te, () => n(o), (ke) => y(o, ke)), Z("click", W, () => y(s, /* @__PURE__ */ new Set(), !0)), x(M, I);
    };
    $(C, (M) => {
      n(s).size && M(O);
    });
  }
  x(t, w), Et();
}
Ot(["click"]);
var zb = /* @__PURE__ */ E("<option></option>"), Cb = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), Ob = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Lb = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), Nb = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Ib = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Db = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Fb = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), jb = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Bb = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), qb = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Hb = /* @__PURE__ */ E("<button>Show more</button>"), Yb = /* @__PURE__ */ E("<button> </button>"), Ub = /* @__PURE__ */ E('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Kb = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Wb(t, e) {
  Mt(e, !0);
  let a = /* @__PURE__ */ ae(null), r = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(Tt(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ ae(Tt(rc)), c = /* @__PURE__ */ ae(!1);
  const d = /* @__PURE__ */ H(() => n(a)?.people.find((D) => D.id === n(l)) ?? null), u = /* @__PURE__ */ H(() => fb(n(a)?.groups ?? [])), h = /* @__PURE__ */ H(() => n(c) ? [...n(u).likely, ...n(u).others] : n(u).likely), v = (D) => y(r, D.message, !0);
  let g = 0;
  async function w() {
    clearTimeout(g);
    try {
      y(a, await Bt.people()), Tc(o);
    } catch (D) {
      v(D);
    }
    n(a)?.matching && (g = setTimeout(w, 1200));
  }
  async function m(D) {
    if (n(s)) return !1;
    y(s, !0), y(r, "");
    try {
      const { person: ue } = await Bt.name(D);
      return await w(), D.action === "rename" && b(ue, !0), !0;
    } catch (ue) {
      return v(ue), !1;
    } finally {
      y(s, !1);
    }
  }
  function b(D, ue = !1) {
    const te = D ? `/people?who=${D}` : "/people";
    ue ? history.replaceState(null, "", te) : history.pushState(null, "", te), y(l, D, !0), scrollTo(0, 0);
  }
  bn(() => (w(), () => clearTimeout(g))), zt(() => {
    document.title = n(d) ? `${n(d).name} · People` : "People";
  });
  var k = Kb();
  At("popstate", an, () => y(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var S = We(k);
  Fl(S, { title: "People" });
  var T = p(S, 2);
  pt(T, 21, () => n(a)?.people ?? [], (D) => D.id, (D, ue) => {
    var te = zb(), ee = {};
    B(() => {
      ee !== (ee = n(ue).name) && (te.value = (te.__value = n(ue).name) ?? "");
    }), x(D, te);
  });
  var P = p(T, 2), z = f(P);
  {
    var F = (D) => {
      var ue = Cb(), te = f(ue);
      B(() => j(te, `That did not work: ${n(r) ?? ""}`)), x(D, ue);
    };
    $(z, (D) => {
      n(r) && D(F);
    });
  }
  var U = p(z, 2);
  {
    var C = (D) => {
      var ue = Ob();
      x(D, ue);
    };
    $(U, (D) => {
      n(a)?.failed && D(C);
    });
  }
  var O = p(U, 2);
  {
    var M = (D) => {
      var ue = jn(), te = We(ue);
      {
        var ee = (W) => {
          var ke = Lb();
          x(W, ke);
        };
        $(te, (W) => {
          n(r) || W(ee);
        });
      }
      x(D, ue);
    }, I = (D) => {
      var ue = Nb();
      x(D, ue);
    }, N = (D) => {
      var ue = Ib(), te = We(ue), ee = p(te, 2);
      eo(ee, () => n(d).id, (W) => {
        Pb(W, {
          get person() {
            return n(d);
          },
          get people() {
            return n(a).people;
          },
          get version() {
            return n(o);
          },
          get busy() {
            return n(s);
          },
          onanswer: m,
          onfail: v
        });
      }), Z("click", te, () => b(null)), x(D, ue);
    }, K = (D) => {
      var ue = Ub(), te = We(ue);
      {
        var ee = (V) => {
          var ie = qb();
          pt(ie, 21, () => n(a).people, (Ue) => Ue.id, (Ue, rt) => {
            var tt = Bb(), Ke = f(tt);
            {
              var at = (Qe) => {
                var De = Db();
                B(() => ce(De, "src", `/f/${n(rt).face ?? ""}`)), x(Qe, De);
              }, et = (Qe) => {
                var De = Fb();
                x(Qe, De);
              };
              $(Ke, (Qe) => {
                n(rt).face ? Qe(at) : Qe(et, -1);
              });
            }
            var ut = p(Ke, 2), ht = f(ut), wt = p(ut, 2), ze = f(wt), nt = p(wt, 2);
            {
              var Je = (Qe) => {
                var De = jb(), Ve = f(De);
                B((mt) => j(Ve, `${mt ?? ""} to check`), [() => gt(n(rt).unsure)]), x(Qe, De);
              };
              $(nt, (Qe) => {
                n(rt).unsure && Qe(Je);
              });
            }
            B(
              (Qe) => {
                j(ht, n(rt).name), j(ze, `${Qe ?? ""} ${n(rt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(n(rt).photos)]
            ), Z("click", tt, () => b(n(rt).id)), x(Ue, tt);
          }), x(V, ie);
        };
        $(te, (V) => {
          n(a).people.length && V(ee);
        });
      }
      var W = p(te, 2), ke = f(W), fe = f(ke), he = p(ke, 2), ne = f(he);
      {
        var le = (V) => {
          var ie = tn("Finding more photos of the people you named…");
          x(V, ie);
        }, ye = (V) => {
          var ie = tn();
          B((Ue) => j(ie, `${Ue ?? ""} ${n(u).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(n(u).likely.length)]), x(V, ie);
        }, Ee = (V) => {
          var ie = tn("Everybody you seem to know has a name.");
          x(V, ie);
        };
        $(ne, (V) => {
          n(a).matching ? V(le) : n(u).likely.length ? V(ye, 1) : V(Ee, -1);
        });
      }
      var we = p(he, 2);
      pt(we, 17, () => n(h).slice(0, n(i)), (V) => V.grp, (V, ie) => {
        _b(V, {
          get group() {
            return n(ie);
          },
          get busy() {
            return n(s);
          },
          onanswer: m,
          onfail: v
        });
      });
      var xe = p(we, 2), Oe = f(xe);
      {
        var Le = (V) => {
          var ie = Hb();
          Z("click", ie, () => y(i, n(i) + rc)), x(V, ie);
        };
        $(Oe, (V) => {
          n(h).length > n(i) && V(Le);
        });
      }
      var de = p(Oe, 2);
      {
        var Ae = (V) => {
          var ie = Yb(), Ue = f(ie);
          B((rt) => j(Ue, `Include ${rt ?? ""} who look like strangers`), [() => gt(n(u).others.length)]), Z("click", ie, () => y(c, !0)), x(V, ie);
        };
        $(de, (V) => {
          n(u).others.length && !n(c) && V(Ae);
        });
      }
      B(() => j(fe, n(a).people.length ? "Who else is here" : "Who is here")), x(D, ue);
    };
    $(O, (D) => {
      n(a) === null ? D(M) : n(a).ready ? n(d) ? D(N, 2) : D(K, -1) : D(I, 1);
    });
  }
  x(t, k), Et();
}
Ot(["click"]);
Rh();
Ol();
const Gb = { "/add": Tv, "/people": Wb };
ef(Gb[location.pathname] ?? ib, { target: document.getElementById("app") });
