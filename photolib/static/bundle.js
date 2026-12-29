var _o = Array.isArray, zu = Array.prototype.indexOf, eo = Array.prototype.includes, wo = Array.from, Cu = Object.defineProperty, Ea = Object.getOwnPropertyDescriptor, Ou = Object.getOwnPropertyDescriptors, sc = Object.prototype, Lu = Array.prototype, _l = Object.getPrototypeOf, Kl = Object.isExtensible;
function Nu(e) {
  return typeof e == "function";
}
const zt = () => {
};
function Iu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function oc() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function wl(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ra(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const hn = 2, za = 4, yo = 8, lc = 1 << 24, Hn = 16, Un = 32, Er = 64, Jo = 128, Yn = 512, on = 1024, ln = 2048, er = 4096, En = 8192, Ln = 16384, ua = 32768, Qo = 1 << 25, Tr = 65536, to = 1 << 17, Du = 1 << 18, Fa = 1 << 19, Fu = 1 << 20, ir = 1 << 25, ia = 65536, no = 1 << 21, Ta = 1 << 22, Br = 1 << 23, aa = Symbol("$state"), ju = Symbol("legacy props"), Bu = Symbol(""), ic = Symbol("attributes"), $o = Symbol("class"), el = Symbol("style"), tl = Symbol("text"), Ks = Symbol("form reset"), ks = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), qu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function cc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Hu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Yu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Uu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Wu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ku(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Gu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Vu(e) {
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
const $u = 1, ed = 2, uc = 4, td = 8, nd = 16, rd = 1, ad = 4, sd = 8, od = 16, ld = 1, id = 2, cd = 4, dc = 1, ud = 2, sn = Symbol("uninitialized"), dd = "http://www.w3.org/1999/xhtml";
function fd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function hd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function vd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function fc(e) {
  return e === this.v;
}
function gd(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function hc(e) {
  return !gd(e, this.v);
}
const pd = [];
function Gl(e, t = !1, r = !1) {
  return Gs(e, /* @__PURE__ */ new Map(), "", pd, null, r);
}
function Gs(e, t, r, a, s = null, o = !1) {
  if (typeof e == "object" && e !== null) {
    var l = t.get(e);
    if (l !== void 0) return l;
    if (e instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(e)
    );
    if (e instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(e)
    );
    if (_o(e)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, i), s !== null && t.set(s, i);
      for (var c = 0; c < e.length; c += 1) {
        var u = e[c];
        c in e && (i[c] = Gs(u, t, r, a, null, o));
      }
      return i;
    }
    if (_l(e) === sc) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var d of Object.keys(e))
        i[d] = Gs(
          // @ts-expect-error
          e[d],
          t,
          r,
          a,
          null,
          o
        );
      return i;
    }
    if (e instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(e)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    e.toJSON == "function" && !o)
      return Gs(
        /** @type {T & { toJSON(): any } } */
        e.toJSON(),
        t,
        r,
        a,
        // Associate the instance with the toJSON clone
        e
      );
  }
  if (e instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      e
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(e)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      e
    );
  }
}
let pn = null;
function Ca(e) {
  pn = e;
}
function Mt(e, t = !1, r) {
  pn = {
    p: pn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      St
    ),
    l: null
  };
}
function Et(e) {
  var t = (
    /** @type {ComponentContext} */
    pn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Oc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, pn = t.p, e ?? /** @type {T} */
  {};
}
function vc() {
  return !0;
}
let ta = [];
function gc() {
  var e = ta;
  ta = [], Iu(e);
}
function Jn(e) {
  if (ta.length === 0 && !gs) {
    var t = ta;
    queueMicrotask(() => {
      t === ta && gc();
    });
  }
  ta.push(e);
}
function md() {
  for (; ta.length > 0; )
    gc();
}
function pc(e) {
  var t = St;
  if (t === null)
    return Rt.f |= Br, e;
  if ((t.f & ua) === 0 && (t.f & za) === 0)
    throw e;
  Fr(e, t);
}
function Fr(e, t) {
  if (!(t !== null && (t.f & Ln) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Jo) !== 0) {
        if ((t.f & ua) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const bd = -7169;
function Zt(e, t) {
  e.f = e.f & bd | t;
}
function yl(e) {
  (e.f & Yn) !== 0 || e.deps === null ? Zt(e, on) : Zt(e, er);
}
function mc(e) {
  if (e !== null)
    for (const t of e)
      (t.f & hn) === 0 || (t.f & ia) === 0 || (t.f ^= ia, mc(
        /** @type {Derived} */
        t.deps
      ));
}
function bc(e, t, r) {
  (e.f & ln) !== 0 ? t.add(e) : (e.f & er) !== 0 && r.add(e), mc(e.deps), Zt(e, on);
}
let js = !1;
function _d(e) {
  var t = js;
  try {
    return js = !1, [e(), js];
  } finally {
    js = t;
  }
}
function xl(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Jn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Vl = !1;
function wd() {
  Vl || (Vl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Ks]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function yd(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  Es(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function dr(e) {
  var t = Rt, r = St;
  Wn(null), ur(null);
  try {
    return e();
  } finally {
    Wn(t), ur(r);
  }
}
function xd(e, t, r, a = r) {
  e.addEventListener(t, () => dr(r));
  const s = (
    /** @type {any} */
    e[Ks]
  );
  s ? e[Ks] = () => {
    s(), a(!0);
  } : e[Ks] = () => a(!0), wd();
}
function _c(e) {
  let t = 0, r = ca(0), a;
  return () => {
    El() && (n(r), xo(() => (t === 0 && (a = en(() => e(() => ps(r)))), t += 1, () => {
      Jn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ps(r));
      });
    })));
  };
}
var kd = Tr | Fa;
function Sd(e, t, r, a) {
  new Md(e, t, r, a);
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
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #r = null;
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
  #b = _c(() => (this.#d = ca(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        St
      );
      l.b = this, l.f |= Jo, a(o);
    }, this.parent = /** @type {Effect} */
    St.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ba(() => {
      this.#h();
    }, kd);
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
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Jn(s), r && (this.#i = Bn(() => {
      r(
        this.#e,
        () => t,
        () => a
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        vd();
        return;
      }
      r = !0, a && Qu(), this.#i !== null && oa(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Fr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Bn(() => t(this.#e)), Jn(() => {
      var r = this.#s = document.createDocumentFragment(), a = kr();
      r.append(a), this.#o = this.#v(() => Bn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, oa(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        kt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Al(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Bn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          kt
        );
    } catch (r) {
      this.error(r);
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
    bc(t, this.#f, this.#p);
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
    var r = St, a = Rt, s = pn;
    ur(this.#a), Wn(this.#a), Ca(this.#a.ctx);
    try {
      return qr.ensure(), t();
    } catch (o) {
      return pc(o), null;
    } finally {
      ur(r), Wn(a), Ca(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && oa(this.#r, () => {
      this.#r = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, r) {
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Jn(() => {
      this.#u = !1, this.#d && Oa(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    kt?.is_fork ? (this.#o && kt.skip_effect(this.#o), this.#r && kt.skip_effect(this.#r), this.#i && kt.skip_effect(this.#i), kt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Rn(this.#o), this.#o = null), this.#r && (Rn(this.#r), this.#r = null), this.#i && (Rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              St
            );
            i.b = this, i.f |= Jo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Fr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Jn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Fr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Fr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function Ed(e, t, r, a) {
  const s = bs;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    St
  ), c = Td(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Ln) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (S) {
        Fr(S, i);
      }
      ro();
    }
  }
  var v = wc();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function h() {
    Promise.all(r.map((g) => /* @__PURE__ */ Ad(g))).then(d).catch((g) => Fr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), h(), ro();
  }) : h();
}
function Td() {
  var e = (
    /** @type {Effect} */
    St
  ), t = Rt, r = pn, a = (
    /** @type {Batch} */
    kt
  );
  return function(o = !0) {
    ur(e), Wn(t), Ca(r), o && (e.f & Ln) === 0 && (a?.activate(), a?.apply());
  };
}
function ro(e = !0) {
  ur(null), Wn(null), Ca(null), e && kt?.deactivate();
}
function wc() {
  var e = (
    /** @type {Effect} */
    St
  ), t = e.b, r = (
    /** @type {Batch} */
    kt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function bs(e) {
  var t = hn | ln;
  return St !== null && (St.f |= Fa), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: fc,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      sn
    ),
    wv: 0,
    parent: St,
    ac: null
  };
}
const cs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ad(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    St
  );
  a === null && Hu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ca(
    /** @type {V} */
    sn
  ), l = !Rt, i = /* @__PURE__ */ new Set();
  return Yd(() => {
    var c = (
      /** @type {Effect} */
      St
    ), u = oc();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== ks && u.reject(g);
      }).finally(ro);
    } catch (g) {
      u.reject(g), ro();
    }
    var d = (
      /** @type {Batch} */
      kt
    );
    if (l) {
      if ((c.f & ua) !== 0)
        var v = wc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(cs);
      else
        for (const g of i.values())
          g.reject(cs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, S = void 0) => {
      v?.(), i.delete(u), S !== cs && (d.activate(), S ? (o.f |= Br, Oa(o, S)) : ((o.f & Br) !== 0 && (o.f ^= Br), Oa(o, g)), d.deactivate());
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
function U(e) {
  const t = /* @__PURE__ */ bs(e);
  return Fc(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ss(e) {
  const t = /* @__PURE__ */ bs(e);
  return t.equals = hc, t;
}
function Rd(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Rn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function kl(e) {
  var t, r = St, a = e.parent;
  if (!Ar && a !== null && e.v !== sn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ln | En)) !== 0)
    return fd(), e.v;
  ur(a);
  try {
    e.f &= ~ia, Rd(e), t = Hc(e);
  } finally {
    ur(r);
  }
  return t;
}
function yc(e) {
  var t = kl(e);
  if (!e.equals(t) && (e.wv = Bc(), (!kt?.is_fork || e.deps === null) && (kt !== null ? (kt.capture(e, t, !0), nl?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Zt(e, on);
    return;
  }
  Ar || (Qn !== null ? (El() || kt?.is_fork) && Qn.set(e, t) : yl(e));
}
function Pd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && dr(() => {
        t.ac.abort(ks), t.ac = null;
      }), t.fn !== null && (t.teardown = zt), _s(t, 0), Tl(t));
}
function xc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && La(t);
}
let zo = null, ba = null, kt = null, nl = null, Qn = null, rl = null, gs = !1, Co = !1, ka = null, Vs = null;
var Xl = 0;
let zd = 1;
class qr {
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
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #r = /* @__PURE__ */ new Map();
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
    ba === null ? zo = ba = this : (ba.#t = this, this.#n = ba), ba = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
      for (var t = a, r = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          r = !0;
          break;
        }
        t = t.parent;
      }
      if (!r)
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
  unskip_effect(t, r = (a) => this.schedule(a)) {
    var a = this.#f.get(t);
    if (a) {
      this.#f.delete(t);
      for (var s of a.d)
        Zt(s, ln), r(s);
      for (s of a.m)
        Zt(s, er), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Xl++ > 1e3 && (this.#v(), Od());
    for (const c of this.#c)
      this.#u.delete(c), Zt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Zt(c, er), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ka = [], a = [], s = Vs = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw Mc(c), this.#b() || this.discard(), u;
      }
    if (kt = null, s.length > 0) {
      var o = qr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ka = null, Vs = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        Sc(c, u);
      s.length > 0 && /** @type {unknown} */
      kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), nl = this, Zl(a), Zl(r), nl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      kt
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
  #y(t, r, a) {
    t.f ^= on;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Un | Er)) !== 0, i = l && (o & on) !== 0, c = i || (o & En) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= on : (o & za) !== 0 ? r.push(s) : Ts(s) && ((o & Hn) !== 0 && this.#u.add(s), La(s));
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
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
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
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & hn) !== 0 && (a.f & (ln | er)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & hn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ta | Hn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Zt(l, ln), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      bc(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== sn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Br) === 0 && (this.current.set(t, [r, a]), Qn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    kt = this;
  }
  deactivate() {
    kt = null, Qn = null;
  }
  flush() {
    try {
      Co = !0, kt = this, this.#m();
    } finally {
      Xl = 0, rl = null, ka = null, Vs = null, Co = !1, kt = null, Qn = null, sa.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(cs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let v = zo; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [h, [g, S]] of this.current) {
        if (v.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(h)[0]
          );
          if (t && g !== a)
            v.current.set(h, [g, S]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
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
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#p)
              v.unskip_effect(h, (g) => {
                (g.f & (Hn | Ta)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            kc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([h, g]) => {
            const S = this.current.get(h);
            return S ? S[0] !== g[0] || S[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (Ln | En | to)) === 0 && Sl(h, u, i) && ((h.f & (Ta | Hn)) !== 0 ? (Zt(h, ln), v.schedule(h)) : v.#c.add(h));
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
  increment(t, r) {
    if (this.#o += 1, t) {
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#r.get(r) ?? 0;
      a === 1 ? this.#r.delete(r) : this.#r.set(r, a - 1);
    }
    this.#d || (this.#d = !0, Jn(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, r) {
    for (const a of t)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    t.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= oc()).promise;
  }
  static ensure() {
    if (kt === null) {
      const t = kt = new qr();
      !Co && !gs && Jn(() => {
        t.#e || t.flush();
      });
    }
    return kt;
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
    if (rl = t, t.b?.is_pending && (t.f & (za | yo | lc)) !== 0 && (t.f & ua) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ka !== null && r === St && (Rt === null || (Rt.f & hn) === 0))
        return;
      if ((a & (Er | Un)) !== 0) {
        if ((a & on) === 0)
          return;
        r.f ^= on;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? zo = r : t.#t = r, r === null ? ba = t : r.#n = t, this.linked = !1;
    }
  }
}
function Cd(e) {
  var t = gs;
  gs = !0;
  try {
    for (var r; ; ) {
      if (md(), kt === null)
        return (
          /** @type {T} */
          r
        );
      kt.flush();
    }
  } finally {
    gs = t;
  }
}
function Od() {
  try {
    Gu();
  } catch (e) {
    Fr(e, rl);
  }
}
let mr = null;
function Zl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Ln | En)) === 0 && Ts(a) && (mr = /* @__PURE__ */ new Set(), La(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Nc(a), mr?.size > 0)) {
        sa.clear();
        for (const s of mr) {
          if ((s.f & (Ln | En)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            mr.has(l) && (mr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Ln | En)) === 0 && La(c);
          }
        }
        mr.clear();
      }
    }
    mr = null;
  }
}
function kc(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & hn) !== 0 ? kc(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ta | Hn)) !== 0 && (o & ln) === 0 && Sl(s, t, a) && (Zt(s, ln), Ml(
        /** @type {Effect} */
        s
      ));
    }
}
function Sl(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (eo.call(t, s))
        return !0;
      if ((s.f & hn) !== 0 && Sl(
        /** @type {Derived} */
        s,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function Ml(e) {
  kt.schedule(e);
}
function Sc(e, t) {
  if (!((e.f & Un) !== 0 && (e.f & on) !== 0)) {
    (e.f & ln) !== 0 ? t.d.push(e) : (e.f & er) !== 0 && t.m.push(e), Zt(e, on);
    for (var r = e.first; r !== null; )
      Sc(r, t), r = r.next;
  }
}
function Mc(e) {
  Zt(e, on);
  for (var t = e.first; t !== null; )
    Mc(t), t = t.next;
}
let ao = /* @__PURE__ */ new Set();
const sa = /* @__PURE__ */ new Map();
let Ec = !1;
function ca(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: fc,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ae(e, t) {
  const r = ca(e);
  return Fc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ld(e, t = !1, r = !0) {
  const a = ca(e);
  return t || (a.equals = hc), a;
}
function x(e, t, r = !1) {
  Rt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!$n || (Rt.f & to) !== 0) && vc() && (Rt.f & (hn | Hn | Ta | to)) !== 0 && (cr === null || !cr.has(e)) && Ju();
  let a = r ? Tt(t) : t;
  return Oa(e, a, Vs);
}
function Oa(e, t, r = null) {
  if (!e.equals(t)) {
    sa.set(e, Ar ? t : e.v);
    var a = qr.ensure();
    if (a.capture(e, t), (e.f & hn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & ln) !== 0 && kl(s), Qn === null && yl(s);
    }
    e.wv = Bc(), Ac(e, ln, r), St !== null && (St.f & on) !== 0 && (St.f & (Un | Er)) === 0 && (Fn === null ? Kd([e]) : Fn.push(e)), !a.is_fork && ao.size > 0 && !Ec && Nd();
  }
  return t;
}
function Nd() {
  Ec = !1;
  for (const e of ao) {
    (e.f & on) !== 0 && Zt(e, er);
    let t;
    try {
      t = Ts(e);
    } catch {
      t = !0;
    }
    t && La(e);
  }
  ao.clear();
}
function Tc(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return x(e, r), a;
}
function ps(e) {
  x(e, e.v + 1);
}
function Ac(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & ln) === 0;
      if (c && Zt(l, t), (i & to) !== 0)
        ao.add(
          /** @type {Effect} */
          l
        );
      else if ((i & hn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Qn?.delete(u), (i & ia) === 0 && (i & Yn && (St === null || (St.f & no) === 0) && (l.f |= ia), Ac(u, er, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Hn) !== 0 && mr !== null && mr.add(d), r !== null ? r.push(d) : Ml(d);
      }
    }
}
function Tt(e) {
  if (typeof e != "object" || e === null || aa in e)
    return e;
  const t = _l(e);
  if (t !== sc && t !== Lu)
    return e;
  var r = /* @__PURE__ */ new Map(), a = _o(e), s = /* @__PURE__ */ ae(0), o = la, l = (i) => {
    if (la === o)
      return i();
    var c = Rt, u = la;
    Wn(null), $l(o);
    var d = i();
    return Wn(c), $l(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ ae(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Xu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ ae(u.value);
          return r.set(c, v), v;
        }) : x(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ae(sn));
            r.set(c, d), ps(s);
          }
        } else
          x(u, sn), ps(s);
        return !0;
      },
      get(i, c, u) {
        if (c === aa)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Ea(i, c)?.writable) && (d = l(() => {
          var g = Tt(v ? i[c] : sn), S = /* @__PURE__ */ ae(g);
          return S;
        }), r.set(c, d)), d !== void 0) {
          var h = n(d);
          return h === sn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), h = v?.v;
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
        if (c === aa)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== sn || Reflect.has(i, c);
        if (u !== void 0 || St !== null && (!d || Ea(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Tt(i[c]) : sn, g = /* @__PURE__ */ ae(h);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === sn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), h = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var S = r.get(g + "");
            S !== void 0 ? x(S, sn) : g in i && (S = l(() => /* @__PURE__ */ ae(sn)), r.set(g + "", S));
          }
        if (v === void 0)
          (!h || Ea(i, c)?.writable) && (v = l(() => /* @__PURE__ */ ae(void 0)), x(v, Tt(u)), r.set(c, v));
        else {
          h = v.v !== sn;
          var b = l(() => Tt(u));
          x(v, b);
        }
        var w = Reflect.getOwnPropertyDescriptor(i, c);
        if (w?.set && w.set.call(d, u), !h) {
          if (a && typeof c == "string") {
            var M = (
              /** @type {Source<number>} */
              r.get("length")
            ), y = Number(c);
            Number.isInteger(y) && y >= M.v && x(M, y + 1);
          }
          ps(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var h = r.get(v);
          return h === void 0 || h.v !== sn;
        });
        for (var [u, d] of r)
          d.v !== sn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Zu();
      }
    }
  );
}
function Jl(e) {
  try {
    if (e !== null && typeof e == "object" && aa in e)
      return e[aa];
  } catch {
  }
  return e;
}
function Id(e, t) {
  return Object.is(Jl(e), Jl(t));
}
var Qt, Rc, Pc, zc;
function Dd() {
  if (Qt === void 0) {
    Qt = window, Rc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Pc = Ea(t, "firstChild").get, zc = Ea(t, "nextSibling").get, Kl(e) && (e[$o] = void 0, e[ic] = null, e[el] = void 0, e.__e = void 0), Kl(r) && (r[tl] = void 0);
  }
}
function kr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function br(e) {
  return (
    /** @type {TemplateNode | null} */
    Pc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Ms(e) {
  return (
    /** @type {TemplateNode | null} */
    zc.call(e)
  );
}
function f(e, t) {
  return /* @__PURE__ */ br(e);
}
function Ge(e, t = !1) {
  {
    var r = /* @__PURE__ */ br(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ms(r) : r;
  }
}
function p(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ Ms(a);
  return a;
}
function Fd(e) {
  e.textContent = "";
}
function Cc() {
  return !1;
}
function jd(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Bd(e) {
  St === null && (Rt === null && Ku(), Wu()), Ar && Uu();
}
function qd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Rr(e, t) {
  var r = St;
  r !== null && (r.f & En) !== 0 && (e |= En);
  var a = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: e | ln | Yn,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  kt?.register_created_effect(a);
  var s = a;
  if ((e & za) !== 0)
    ka !== null ? ka.push(a) : qr.ensure().schedule(a);
  else if (t !== null) {
    try {
      La(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fa) === 0 && (s = s.first, (e & Hn) !== 0 && (e & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && qd(s, r), Rt !== null && (Rt.f & hn) !== 0 && (e & Er) === 0)) {
    var o = (
      /** @type {Derived} */
      Rt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function El() {
  return Rt !== null && !$n;
}
function Es(e) {
  const t = Rr(yo, null);
  return Zt(t, on), t.teardown = e, t;
}
function Pt(e) {
  Bd();
  var t = (
    /** @type {Effect} */
    St.f
  ), r = !Rt && (t & Un) !== 0 && pn !== null && !pn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      pn
    );
    (a.e ??= []).push(e);
  } else
    return Oc(e);
}
function Oc(e) {
  return Rr(za | Fu, e);
}
function Hd(e) {
  qr.ensure();
  const t = Rr(Er | Fa, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? oa(t, () => {
      Rn(t), a(void 0);
    }) : (Rn(t), a(void 0));
  });
}
function ja(e) {
  return Rr(za, e);
}
function Yd(e) {
  return Rr(Ta | Fa, e);
}
function xo(e, t = 0) {
  return Rr(yo | t, e);
}
function q(e, t = [], r = [], a = []) {
  Ed(a, t, r, (s) => {
    Rr(yo, () => {
      e(...s.map(n));
    });
  });
}
function Ba(e, t = 0) {
  var r = Rr(Hn | t, e);
  return r;
}
function Bn(e) {
  return Rr(Un | Fa, e);
}
function Lc(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ar, a = Rt;
    Ql(!0), Wn(null);
    try {
      t.call(null);
    } finally {
      Ql(r), Wn(a);
    }
  }
}
function Tl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && dr(() => {
      s.abort(ks);
    });
    var a = r.next;
    (r.f & Er) !== 0 ? r.parent = null : Rn(r, t), r = a;
  }
}
function Ud(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Un) === 0 && Rn(t), t = r;
  }
}
function Rn(e, t = !0) {
  var r = !1;
  (t || (e.f & Du) !== 0) && e.nodes !== null && e.nodes.end !== null && (Wd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Qo, Tl(e, t && !r), _s(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Lc(e), e.f ^= Qo, e.f |= Ln;
  var s = e.parent;
  s !== null && s.first !== null && Nc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Wd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ Ms(e);
    e.remove(), e = r;
  }
}
function Nc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function oa(e, t, r = !0) {
  var a = [];
  Ic(e, a, !0);
  var s = () => {
    r && Rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Ic(e, t, r) {
  if ((e.f & En) === 0) {
    e.f ^= En;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Er) === 0) {
        var l = (s.f & Tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Un) !== 0 && (e.f & Hn) !== 0;
        Ic(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function so(e) {
  Dc(e, !0);
}
function Dc(e, t) {
  if ((e.f & En) !== 0) {
    e.f ^= En, (e.f & on) === 0 && (Zt(e, ln), qr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & Un) !== 0;
      Dc(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Al(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ Ms(r);
      t.append(r), r = s;
    }
}
let Xs = !1, Ar = !1;
function Ql(e) {
  Ar = e;
}
let Rt = null, $n = !1;
function Wn(e) {
  Rt = e;
}
let St = null;
function ur(e) {
  St = e;
}
let cr = null;
function Fc(e) {
  Rt !== null && (cr ??= /* @__PURE__ */ new Set()).add(e);
}
let An = null, Cn = 0, Fn = null;
function Kd(e) {
  Fn = e;
}
let jc = 1, na = 0, la = na;
function $l(e) {
  la = e;
}
function Bc() {
  return ++jc;
}
function Ts(e) {
  var t = e.f;
  if ((t & ln) !== 0)
    return !0;
  if (t & hn && (e.f &= ~ia), (t & er) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (Ts(
        /** @type {Derived} */
        o
      ) && yc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Yn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Qn === null && Zt(e, on);
  }
  return !1;
}
function qc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(cr !== null && cr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & hn) !== 0 ? qc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Zt(o, ln) : (o.f & on) !== 0 && Zt(o, er), Ml(
        /** @type {Effect} */
        o
      ));
    }
}
function Hc(e) {
  var t = An, r = Cn, a = Fn, s = Rt, o = cr, l = pn, i = $n, c = la, u = e.f;
  An = /** @type {null | Value[]} */
  null, Cn = 0, Fn = null, Rt = (u & (Un | Er)) === 0 ? e : null, cr = null, Ca(e.ctx), $n = !1, la = ++na, e.ac !== null && (dr(() => {
    e.ac.abort(ks);
  }), e.ac = null);
  try {
    e.f |= no;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= ua;
    var h = e.deps, g = kt?.is_fork;
    if (An !== null) {
      var S;
      if (g || _s(e, Cn), h !== null && Cn > 0)
        for (h.length = Cn + An.length, S = 0; S < An.length; S++)
          h[Cn + S] = An[S];
      else
        e.deps = h = An;
      if (El() && (e.f & Yn) !== 0)
        for (S = Cn; S < h.length; S++)
          (h[S].reactions ??= []).push(e);
    } else !g && h !== null && Cn < h.length && (_s(e, Cn), h.length = Cn);
    if (vc() && Fn !== null && !$n && h !== null && (e.f & (hn | er | ln)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Fn.length; S++)
        qc(
          Fn[S],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (na++, s.deps !== null)
        for (let b = 0; b < r; b += 1)
          s.deps[b].rv = na;
      if (t !== null)
        for (const b of t)
          b.rv = na;
      Fn !== null && (a === null ? a = Fn : a.push(.../** @type {Source[]} */
      Fn));
    }
    return (e.f & Br) !== 0 && (e.f ^= Br), v;
  } catch (b) {
    return pc(b);
  } finally {
    e.f ^= no, An = t, Cn = r, Fn = a, Rt = s, cr = o, Ca(l), $n = i, la = c;
  }
}
function Gd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = zu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & hn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !eo.call(An, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Yn) !== 0 && (o.f ^= Yn, o.f &= ~ia), o.v !== sn && yl(o), o.ac !== null && dr(() => {
      o.ac.abort(ks), o.ac = null, Zt(o, ln);
    }), Pd(o), _s(o, 0);
  }
}
function _s(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Gd(e, r[a]);
}
function La(e) {
  var t = e.f;
  if ((t & Ln) === 0) {
    Zt(e, on);
    var r = St, a = Xs;
    St = e, Xs = (t & (Un | Er)) === 0;
    try {
      (t & (Hn | lc)) !== 0 ? Ud(e) : Tl(e), Lc(e);
      var s = Hc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = jc;
      var o;
    } finally {
      Xs = a, St = r;
    }
  }
}
async function Hr() {
  await Promise.resolve(), Cd();
}
function n(e) {
  var t = e.f, r = (t & hn) !== 0;
  if (Rt !== null && !$n) {
    var a = St !== null && (St.f & Ln) !== 0;
    if (!a && (cr === null || !cr.has(e))) {
      var s = Rt.deps;
      if ((Rt.f & no) !== 0)
        e.rv < na && (e.rv = na, An === null && s !== null && s[Cn] === e ? Cn++ : An === null ? An = [e] : An.push(e));
      else {
        Rt.deps ??= [], eo.call(Rt.deps, e) || Rt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Rt] : eo.call(o, Rt) || o.push(Rt);
      }
    }
  }
  if (Ar && sa.has(e))
    return sa.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Ar) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || Uc(l)) && (i = kl(l)), sa.set(l, i), i;
    }
    var c = (l.f & Yn) === 0 && !$n && Rt !== null && (Xs || (Rt.f & Yn) !== 0), u = (l.f & ua) === 0;
    Ts(l) && (c && (l.f |= Yn), yc(l)), c && !u && (xc(l), Yc(l));
  }
  if (Qn?.has(e))
    return Qn.get(e);
  if ((e.f & Br) !== 0)
    throw e.v;
  return e.v;
}
function Yc(e) {
  if (e.f |= Yn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & hn) !== 0 && (t.f & Yn) === 0 && (xc(
        /** @type {Derived} */
        t
      ), Yc(
        /** @type {Derived} */
        t
      ));
}
function Uc(e) {
  if (e.v === sn) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (sa.has(t) || (t.f & hn) !== 0 && Uc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function en(e) {
  var t = $n;
  try {
    return $n = !0, e();
  } finally {
    $n = t;
  }
}
const Vd = ["touchstart", "touchmove"];
function Xd(e) {
  return Vd.includes(e);
}
const us = Symbol("events"), Wc = /* @__PURE__ */ new Set(), al = /* @__PURE__ */ new Set();
function Kc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || sl.call(t, o), !o.cancelBubble)
      return dr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Jn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Zd(e, t, r, a = {}) {
  var s = Kc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function At(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Kc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Es(() => {
    t.removeEventListener(e, l, o);
  });
}
function te(e, t, r) {
  (t[us] ??= {})[e] = r;
}
function Ct(e) {
  for (var t = 0; t < e.length; t++)
    Wc.add(e[t]);
  for (var r of al)
    r(e);
}
let ei = null;
function sl(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  ei = e;
  var l = 0, i = ei === e && e[us];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[us] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Cu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = Rt, v = St;
    Wn(null), ur(null);
    try {
      for (var h, g = []; o !== null && o !== t; ) {
        try {
          var S = o[us]?.[a];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && S.call(o, e);
        } catch (b) {
          h ? g.push(b) : h = b;
        }
        if (e.cancelBubble) break;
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
      e[us] = t, delete e.currentTarget, Wn(d), ur(v);
    }
  }
}
const Jd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Qd(e) {
  return (
    /** @type {string} */
    Jd?.createHTML(e) ?? e
  );
}
function Gc(e) {
  var t = jd("template");
  return t.innerHTML = Qd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Na(e, t) {
  var r = (
    /** @type {Effect} */
    St
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(e, t) {
  var r = (t & dc) !== 0, a = (t & ud) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Gc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ br(s)));
    var l = (
      /** @type {TemplateNode} */
      a || Rc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ br(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Na(i, c);
    } else
      Na(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function $d(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & dc) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Gc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ br(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ br(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ br(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ br(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ br(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Na(d, v);
    } else
      Na(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Pn(e, t) {
  return /* @__PURE__ */ $d(e, t, "svg");
}
function Jt(e = "") {
  {
    var t = kr(e + "");
    return Na(t, t), t;
  }
}
function On() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = kr();
  return e.append(t, r), Na(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let ol = !0;
function B(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[tl] ??= e.nodeValue) && (e[tl] = r, e.nodeValue = `${r}`);
}
function ef(e, t) {
  return tf(e, t);
}
const Bs = /* @__PURE__ */ new Map();
function tf(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Dd();
  var c = void 0, u = Hd(() => {
    var d = r ?? t.appendChild(kr());
    Sd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Mt({});
        var S = (
          /** @type {ComponentContext} */
          pn
        );
        o && (S.c = o), s && (a.$$events = s), ol = l, c = e(g, a) || {}, ol = !0, Et();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), h = (g) => {
      for (var S = 0; S < g.length; S++) {
        var b = g[S];
        if (!v.has(b)) {
          v.add(b);
          var w = Xd(b);
          for (const E of [t, document]) {
            var M = Bs.get(E);
            M === void 0 && (M = /* @__PURE__ */ new Map(), Bs.set(E, M));
            var y = M.get(b);
            y === void 0 ? (E.addEventListener(b, sl, { passive: w }), M.set(b, 1)) : M.set(b, y + 1);
          }
        }
      }
    };
    return h(wo(Wc)), al.add(h), () => {
      for (var g of v)
        for (const w of [t, document]) {
          var S = (
            /** @type {Map<string, number>} */
            Bs.get(w)
          ), b = (
            /** @type {number} */
            S.get(g)
          );
          --b == 0 ? (w.removeEventListener(g, sl), S.delete(g), S.size === 0 && Bs.delete(w)) : S.set(g, b);
        }
      al.delete(h), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return nf.set(c, u), c;
}
let nf = /* @__PURE__ */ new WeakMap();
class ko {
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
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#n.get(r);
      if (a)
        so(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (so(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Al(l, u), u.append(kr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Rn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), oa(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      kt
    ), s = Cc();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = kr();
        o.append(l), this.#t.set(t, {
          effect: Bn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Bn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#n)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function ne(e, t, r = !1) {
  var a = new ko(e), s = r ? Tr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ba(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const rf = Symbol("NaN");
function oo(e, t, r) {
  var a = new ko(e);
  Ba(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    rf), a.ensure(s, r);
  });
}
function Zn(e, t) {
  return t;
}
function af(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    oa(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ll(e, wo(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Fd(d), d.append(u), e.items.clear();
    }
    ll(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ll(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= ir;
      const l = document.createDocumentFragment();
      Al(o, l);
    } else
      Rn(t[s], r);
  }
}
var ti;
function mt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & uc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(kr());
  }
  var d = null, v = /* @__PURE__ */ Ss(() => {
    var E = r();
    return (
      /** @type {V[]} */
      _o(E) ? E : E == null ? [] : wo(E)
    );
  }), h, g = /* @__PURE__ */ new Map(), S = !0;
  function b(E) {
    (y.effect.f & Ln) === 0 && (y.pending.delete(E), y.fallback = d, sf(y, h, l, t, a), d !== null && (h.length === 0 ? (d.f & ir) === 0 ? so(d) : (d.f ^= ir, ds(d, null, l)) : oa(d, () => {
      d = null;
    })));
  }
  function w(E) {
    y.pending.delete(E);
  }
  var M = Ba(() => {
    h = /** @type {V[]} */
    n(v);
    for (var E = h.length, P = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      kt
    ), L = Cc(), F = 0; F < E; F += 1) {
      var H = h[F], Y = a(H, F), A = S ? null : i.get(Y);
      A ? (A.v && Oa(A.v, H), A.i && Oa(A.i, F), L && z.unskip_effect(A.e)) : (A = of(
        i,
        S ? l : ti ??= kr(),
        H,
        Y,
        F,
        s,
        t,
        r
      ), S || (A.e.f |= ir), i.set(Y, A)), P.add(Y);
    }
    if (E === 0 && o && !d && (S ? d = Bn(() => o(l)) : (d = Bn(() => o(ti ??= kr())), d.f |= ir)), E > P.size && Yu(), !S)
      if (g.set(z, P), L) {
        for (const [N, D] of i)
          P.has(N) || z.skip_effect(D.e);
        z.oncommit(b), z.ondiscard(w);
      } else
        b(z);
    n(v);
  }), y = { effect: M, items: i, pending: g, outrogroups: null, fallback: d };
  S = !1;
}
function ss(e) {
  for (; e !== null && (e.f & Un) === 0; )
    e = e.next;
  return e;
}
function sf(e, t, r, a, s) {
  var o = (a & td) !== 0, l = t.length, i = e.items, c = ss(e.effect.first), u, d = null, v, h = [], g = [], S, b, w, M;
  if (o)
    for (M = 0; M < l; M += 1)
      S = t[M], b = s(S, M), w = /** @type {EachItem} */
      i.get(b).e, (w.f & ir) === 0 && (w.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(w));
  for (M = 0; M < l; M += 1) {
    if (S = t[M], b = s(S, M), w = /** @type {EachItem} */
    i.get(b).e, e.outrogroups !== null)
      for (const A of e.outrogroups)
        A.pending.delete(w), A.done.delete(w);
    if ((w.f & En) !== 0 && (so(w), o && (w.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & ir) !== 0)
      if (w.f ^= ir, w === c)
        ds(w, null, r);
      else {
        var y = d ? d.next : c;
        w === e.effect.last && (e.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Lr(e, d, w), Lr(e, w, y), ds(w, y, r), d = w, h = [], g = [], c = ss(d.next);
        continue;
      }
    if (w !== c) {
      if (u !== void 0 && u.has(w)) {
        if (h.length < g.length) {
          var E = g[0], P;
          d = E.prev;
          var z = h[0], L = h[h.length - 1];
          for (P = 0; P < h.length; P += 1)
            ds(h[P], E, r);
          for (P = 0; P < g.length; P += 1)
            u.delete(g[P]);
          Lr(e, z.prev, L.next), Lr(e, d, z), Lr(e, L, E), c = E, d = L, M -= 1, h = [], g = [];
        } else
          u.delete(w), ds(w, c, r), Lr(e, w.prev, w.next), Lr(e, w, d === null ? e.effect.first : d.next), Lr(e, d, w), d = w;
        continue;
      }
      for (h = [], g = []; c !== null && c !== w; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ss(c.next);
      if (c === null)
        continue;
    }
    (w.f & ir) === 0 && h.push(w), d = w, c = ss(w.next);
  }
  if (e.outrogroups !== null) {
    for (const A of e.outrogroups)
      A.pending.size === 0 && (ll(e, wo(A.done)), e.outrogroups?.delete(A));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var F = [];
    if (u !== void 0)
      for (w of u)
        (w.f & En) === 0 && F.push(w);
    for (; c !== null; )
      (c.f & En) === 0 && c !== e.fallback && F.push(c), c = ss(c.next);
    var H = F.length;
    if (H > 0) {
      var Y = (a & uc) !== 0 && l === 0 ? r : null;
      if (o) {
        for (M = 0; M < H; M += 1)
          F[M].nodes?.a?.measure();
        for (M = 0; M < H; M += 1)
          F[M].nodes?.a?.fix();
      }
      af(e, F, Y);
    }
  }
  o && Jn(() => {
    if (v !== void 0)
      for (w of v)
        w.nodes?.a?.apply();
  });
}
function of(e, t, r, a, s, o, l, i) {
  var c = (l & $u) !== 0 ? (l & nd) === 0 ? /* @__PURE__ */ Ld(r, !1, !1) : ca(r) : null, u = (l & ed) !== 0 ? ca(s) : null;
  return {
    v: c,
    i: u,
    e: Bn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ds(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & ir) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ms(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Lr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function As(e, t, ...r) {
  var a = new ko(e);
  Ba(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
function lf(e, t, r) {
  var a = new ko(e);
  Ba(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Tr);
}
const cf = () => performance.now(), _r = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => cf(),
  tasks: /* @__PURE__ */ new Set()
};
function Vc() {
  const e = _r.now();
  _r.tasks.forEach((t) => {
    t.c(e) || (_r.tasks.delete(t), t.f());
  }), _r.tasks.size !== 0 && _r.tick(Vc);
}
function uf(e) {
  let t;
  return _r.tasks.size === 0 && _r.tick(Vc), {
    promise: new Promise((r) => {
      _r.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      _r.tasks.delete(t);
    }
  };
}
function qs(e, t) {
  dr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function df(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function ni(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = df(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ff = (e) => e;
function hf(e, t, r) {
  var a = (
    /** @type {Effect} */
    St
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        i = lo(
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
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = v;
          var g = e.getBoundingClientRect();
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
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function tr(e, t, r, a) {
  var s = (e & ld) !== 0, o = (e & id) !== 0, l = s && o, i = (e & cd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, h, g;
  function S() {
    return dr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = lo(
        t,
        S(),
        g,
        1,
        () => {
          qs(t, "introstart");
        },
        () => {
          qs(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      t.inert = !0, g = lo(
        t,
        S(),
        h,
        0,
        () => {
          qs(t, "outrostart");
        },
        () => {
          qs(t, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      h?.abort(), g?.abort();
    }
  }, w = (
    /** @type {Effect & { nodes: EffectNodes }} */
    St
  );
  if ((w.nodes.t ??= []).push(b), s && ol) {
    var M = i;
    if (!M) {
      for (var y = (
        /** @type {Effect | null} */
        w.parent
      ); y && (y.f & Tr) !== 0; )
        for (; (y = y.parent) && (y.f & Hn) === 0; )
          ;
      M = !y || (y.f & ua) !== 0;
    }
    M && ja(() => {
      en(() => b.in());
    });
  }
}
function lo(e, t, r, a, s, o) {
  var l = a === 1;
  if (Nu(t)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var M = t({ direction: l ? "in" : "out" });
        i = lo(e, M, r, a, s, o);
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
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: zt,
      deactivate: zt,
      reset: zt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: h = ff } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var S = ni(d(0, 1));
    g.push(S, S);
  }
  var b = () => 1 - a, w = e.animate(g, { duration: u, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var M = r?.t() ?? 1 - a;
    r?.abort();
    var y = a - M, E = (
      /** @type {number} */
      t.duration * Math.abs(y)
    ), P = [];
    if (E > 0) {
      var z = !1;
      if (d)
        for (var L = Math.ceil(E / 16.666666666666668), F = 0; F <= L; F += 1) {
          var H = M + y * h(F / L), Y = ni(d(H, 1 - H));
          P.push(Y), z ||= Y.overflow === "hidden";
        }
      z && (e.style.overflow = "hidden"), b = () => {
        var A = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return M + y * h(A / E);
      }, v && uf(() => {
        if (w.playState !== "running") return !1;
        var A = b();
        return v(A, 1 - A), !0;
      });
    }
    w = e.animate(P, { duration: E, fill: "forwards" }), w.onfinish = () => {
      b = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = zt);
    },
    deactivate: () => {
      o = zt;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => b()
  };
}
function nn(e, t, r) {
  ja(() => {
    var a = en(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Xc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Xc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function vf() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Xc(e)) && (a && (a += " "), a += t);
  return a;
}
function So(e) {
  return typeof e == "object" ? vf(e) : e ?? "";
}
const ri = [...` 	
\r\f \v\uFEFF`];
function gf(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ri.includes(a[l - 1])) && (i === a.length || ri.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function ai(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function pf(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ai(a)), s && (r += ai(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Be(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[$o]
  );
  if (l !== r || l === void 0) {
    var i = gf(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[$o] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function Oo(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Lt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[el]
  );
  if (s !== t) {
    var o = pf(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[el] = t;
  } else a && (Array.isArray(a) ? (Oo(e, r?.[0], a[0]), Oo(e, r?.[1], a[1], "important")) : Oo(e, r, a));
  return a;
}
function fs(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!_o(t))
      return hd();
    for (var a of e.options)
      a.selected = t.includes(si(a));
    return;
  }
  for (a of e.options) {
    var s = si(a);
    if (Id(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Hs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && fs(e, e.__value);
  });
  t.observe(e, {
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
function si(e) {
  return "__value" in e ? e.__value : e.value;
}
const mf = Symbol("is custom element"), bf = Symbol("is html"), _f = qu ? "progress" : "PROGRESS";
function wr(e, t) {
  var r = Rl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== _f) || (e.value = t ?? "");
}
function wf(e, t) {
  var r = Rl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ue(e, t, r, a) {
  var s = Rl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Bu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && yf(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Rl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[ic] ??= {
      [mf]: e.nodeName.includes("-"),
      [bf]: e.namespaceURI === dd
    }
  );
}
var oi = /* @__PURE__ */ new Map();
function yf(e) {
  var t = e.getAttribute("is") || e.nodeName, r = oi.get(t);
  if (r) return r;
  oi.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Ou(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = _l(s);
  }
  return r;
}
function ws(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  xd(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Lo(e) ? No(o) : o, r(o), kt !== null && a.add(kt), await Hr(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var u = e.value.length;
        l === i && i === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  en(t) == null && e.value && (r(Lo(e) ? No(e.value) : e.value), kt !== null && a.add(kt)), xo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        kt
      );
      if (a.has(o))
        return;
    }
    Lo(e) && s === No(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Lo(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function No(e) {
  return e === "" ? null : +e;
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
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, r) {
    var a = this.#e.get(t) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(t, a), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          Pl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var xf = /* @__PURE__ */ new Pl({
  box: "border-box"
});
function Yr(e, t, r) {
  var a = xf.observe(e, () => r(e[t]));
  ja(() => (en(() => r(e[t])), a));
}
function Io(e, t) {
  return e === t || e?.[aa] === t;
}
function yn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    St
  );
  return ja(() => {
    var l, i;
    return xo(() => {
      l = i, i = [], en(() => {
        Io(r(...i), e) || (t(e, ...i), l && Io(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Qo; )
        c = c.parent;
      const u = () => {
        i && Io(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function kf(e, t, r = t) {
  var a = e === "x", s = () => dr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  xo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ja(s), Es(() => {
    removeEventListener("scroll", s);
  });
}
function Zc(e, t) {
  yd(window, ["resize"], () => dr(() => t(window[e])));
}
function se(e, t, r, a) {
  var s = !0, o = (r & sd) !== 0, l = (r & od) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ bs(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var h = aa in e || ju in e;
    v = Ea(e, t)?.set ?? (h && t in e ? (P) => e[t] = P : void 0);
  }
  var g, S = !1;
  o ? [g, S] = _d(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (Vu(), v(g)));
  var b;
  if (b = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (r & ad) === 0)
    return b;
  if (v) {
    var w = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, z) {
        return arguments.length > 0 ? ((!z || w || S) && v(z ? b() : P), P) : b();
      })
    );
  }
  var M = !1, y = ((r & rd) !== 0 ? bs : Ss)(() => (M = !1, b()));
  o && n(y);
  var E = (
    /** @type {Effect} */
    St
  );
  return (
    /** @type {() => V} */
    (function(P, z) {
      if (arguments.length > 0) {
        const L = z ? n(y) : o ? Tt(P) : P;
        return x(y, L), M = !0, i !== void 0 && (i = L), P;
      }
      return Ar && M || (E.f & Ln) !== 0 ? y.v : n(y);
    })
  );
}
function vn(e) {
  pn === null && cc(), Pt(() => {
    const t = en(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Sf(e) {
  pn === null && cc(), vn(() => () => en(e));
}
const Mf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Mf);
function Ef(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(a, String(o));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function In(e, t = {}) {
  const r = await fetch(e + Ef(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Nr(e, t) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function li(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const It = {
  // --- reads
  photos: (e) => In("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => In("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => In("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => In("/api/triage/counts", { ...li(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => In("/api/triage/files"),
  screen: (e, t = {}) => In("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => In("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => In("/api/triage/page", { ...li(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => In("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Nr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Nr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Nr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Nr("/api/triage/override", { sha256: e, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => In("/api/people"),
  faces: (e) => In("/api/people/faces", e),
  name: (e) => Nr("/api/people", e),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Nr("/api/stack", e),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const e = document.documentElement;
    e.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw e.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (e) => Nr("/api/reveal", { id: e }),
  revealOrigin: (e) => Nr("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return t;
  },
  rebuildStatus: () => In("/api/triage/rebuild")
};
function Tf() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Jc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const ii = ["B", "KB", "MB", "GB", "TB"];
function Nn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < ii.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ii[r]}`;
}
function pt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [Af, Rf] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Sr(e, t = "long") {
  return (t === "long" ? Af : Rf).format(Mo(e));
}
const Pf = new Intl.DateTimeFormat(void 0, { month: "long" }), zl = new Intl.DateTimeFormat(void 0, { month: "short" }), zf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Qc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Mo(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Cf(e) {
  return e ? { name: zl.format(Mo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Of(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = Mo(e);
  return {
    month: zl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Qc.format(r)
  };
}
function Lf(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = Mo(e), s = e.slice(0, 4), o = zf.format(a), l = Qc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Pf : zl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Cl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], $c = "photos.days";
function Nf() {
  const e = localStorage.getItem($c);
  return Cl.some(({ value: t }) => t === e) ? e : "above";
}
function If(e) {
  return localStorage.setItem($c, e), e;
}
async function gr(e, t) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const ci = 2e3, jn = {
  status: () => gr(""),
  drives: () => gr("/drives"),
  shots: () => gr("/shots"),
  pick: () => gr("/pick", {}),
  scan: (e) => gr("/scan", e === void 0 ? {} : { source: e }),
  add: () => gr("/add", {}),
  stop: () => gr("/stop", {}),
  drop: () => gr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += ci)
      await gr("/choose", { [e]: t.slice(r, r + ci) });
  }
}, il = (e) => `/api/import/t/${e.s}.webp`, Df = (e) => `/api/import/p/${e.s}.webp`, Ff = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, io = (e) => Ff[e.hint], eu = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", cl = (e) => e ? Sr(e) : "No reliable date";
function jf(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Eo(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const ul = (e, t, r = t + "s") => `${pt(e)} ${e === 1 ? t : r}`, dl = (e, t) => [e && ul(e, "photo"), t && ul(t, "video")].filter(Boolean).join(" and "), fl = "http://www.w3.org/2000/svg", Qr = {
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
}, yr = {
  ...Qr,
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
  { dark: "tint", light: "tintLight", base: Qr },
  { dark: "sheet", light: "sheetLight", base: yr },
  { dark: "control", light: "controlLight", base: yr },
  { dark: "ink", light: "inkLight", base: yr },
  { dark: "tally", light: "tallyLight", base: yr },
  { dark: "tallyInk", light: "tallyInkLight", base: yr }
], hl = /* @__PURE__ */ new Set();
let qn = { ...yr };
function qf() {
  return qn;
}
function Do(e) {
  qn = Uf(e), Ol();
  for (const t of hl) t(qn);
  return qn;
}
function Hf(e) {
  return hl.add(e), () => hl.delete(e);
}
function hs(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Yf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: fn(hs(e.r, t.r), 0, 255),
    g: fn(hs(e.g, t.g), 0, 255),
    b: fn(hs(e.b, t.b), 0, 255),
    a: fn(hs(e.a, t.a), 0, 1)
  };
}
function Uf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(yr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Yf(t[a], s) : r[a] = hs(t[a], s);
  return r;
}
function Dn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Xt(a, 3)})`;
}
function Xt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function ui(e, t) {
  const r = 0.4 + fn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - fn(t, 0, 100) / 100) };
}
function di(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? fn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return fn(o ** (0.1 + fn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Wf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Kf(e, t, r) {
  const a = fn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const S = g / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / a), l * Math.sin(S) ** (2 / a)]);
  }
  const v = [], h = (g, S, b, w) => {
    let M = Math.atan2(g, -S);
    M < 0 && (M += Math.PI * 2);
    let y = Math.atan2(w, b);
    y < 0 && (y += Math.PI * 2);
    const E = Xt(di(y, r), 3);
    v.push(`rgba(255, 255, 255, ${E}) ${Xt(M / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, S, b] of Wf)
    for (let w = 0; w <= u; w++) {
      const [M, y] = d[b ? u - w : w];
      h(g * (i + M), S * (c + y), g * M ** (a - 1), -S * y ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Xt(di(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function Ol() {
  const e = qn, t = document.documentElement.style, r = ui(e.refFresnelRange, e.refFresnelHardness), a = ui(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Xt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Xt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(e.tint)), t.setProperty("--glass-tint-light", Dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(e.control)), t.setProperty("--glass-ctl-light", Dn(e.controlLight)), t.setProperty("--glass-text-dark", Dn(e.ink)), t.setProperty("--glass-text-light", Dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(e.tally)), t.setProperty("--glass-tint-tally-light", Dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Xt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Xt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Xt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Xt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Xt(e.shadowX)}px ${Xt(-e.shadowY)}px ${Xt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Xt(fn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Xt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Xt(Math.log2(fn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Xt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Xt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Xt(fn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Xt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Xt(a.blur)}px`);
}
function fn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Gf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Vf = 0.75;
function Xf(e, t, r) {
  const a = e / 2, s = t / 2, o = fn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (h, g) => Gf(h - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, S = Math.asin(fn(g * g, 0, 1)), b = Math.asin(fn(Math.sin(S) / c, 0, 1));
    v[h] = Math.tan(S - b) * i;
  }
  return (h, g) => {
    const S = Math.max(-u(h, g), Vf);
    if (S >= i) return null;
    const b = v[Math.round(S / i * d)];
    if (b === 0) return null;
    const w = 0.75, M = u(h + w, g) - u(h - w, g), y = u(h, g + w) - u(h, g - w), E = Math.hypot(M, y);
    if (E === 0) return null;
    const P = -b / E;
    return { dx: M * P, dy: y * P };
  };
}
function Zf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let b = 0; b < o; b++)
    for (let w = 0; w < s; w++) {
      const M = a((w + 0.5) / r, (b + 0.5) / r);
      if (!M) continue;
      const y = b * s + w;
      v[y] = M.dx, h[y] = M.dy;
      const E = Math.hypot(M.dx, M.dy);
      E > g && (g = E);
    }
  const S = g > 0 ? 127 / g : 0;
  for (let b = 0; b < d; b++) {
    const w = b * 4;
    u[w] = 128 + fn(Math.round(v[b] * S), -127, 127), u[w + 1] = 128 + fn(Math.round(h[b] * S), -127, 127), u[w + 2] = 128, u[w + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Fo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function jo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Xt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Jf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _a = null, Qf = 0;
function $f() {
  if (_a) return _a;
  const e = document.createElementNS(fl, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), _a = document.createElementNS(fl, "defs"), e.appendChild(_a), document.body.appendChild(e), _a.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Jf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _a;
}
function rn(e) {
  const t = `glass-refract-${++Qf}`, r = document.createElementNS(fl, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), $f().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const v = matchMedia("(pointer: coarse)").matches;
  function h() {
    e.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), e.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function g() {
    const z = getComputedStyle(e), L = z.borderTopLeftRadius, F = Number.parseFloat(z.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : qn.shapeRadius,
      shapeRoundness: F ? 2 ** F : qn.shapeRoundness
    };
  }
  function S() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Kf(a, s, g()));
  }
  function b() {
    if (a < 2 || s < 2) return;
    const z = g(), L = Zf(a, s, o, Xf(a, s, z)), F = z.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + jo(L.scale * (1 + F), Fo[0], "r") + jo(L.scale, Fo[1], "g") + jo(L.scale * (1 - F), Fo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, h();
    const H = getComputedStyle(e).backdropFilter.includes("url(");
    H || (d = "", h()), e.classList.toggle("bends", H), u = c.map((Y) => qn[Y]).join(" ");
  }
  function w() {
    v || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const M = new ResizeObserver(([z]) => {
    const L = z.borderBoxSize?.[0], F = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(z.contentRect.width), h: Math.round(z.contentRect.height) };
    F.w === a && F.h === s || (a = F.w, s = F.h, S(), w());
  });
  M.observe(e);
  let y = null;
  function E() {
    y?.removeEventListener("change", E), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", E), w();
  }
  E();
  const P = Hf(() => {
    S(), c.map((z) => qn[z]).join(" ") !== u ? w() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), M.disconnect(), y.removeEventListener("change", E), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var eh = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), th = /* @__PURE__ */ R("<section><!> <!></section>");
function Ll(e, t) {
  let r = se(t, "title", 3, ""), a = se(t, "middle", 3, !1);
  var s = th();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = eh(), v = f(d);
      q(() => B(v, r())), k(u, d);
    };
    ne(l, (u) => {
      r() && u(i);
    });
  }
  var c = p(l, 2);
  As(c, () => t.children), nn(s, (u) => rn?.(u)), q(() => o = Be(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var nh = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), rh = /* @__PURE__ */ Pn('<path d="m15 25 6.5 6.5L34 18"></path>'), ah = /* @__PURE__ */ Pn('<path d="M24 14v13M24 33.5v.1"></path>'), sh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), oh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), lh = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ih = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), ch = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), uh = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), dh = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function fh(e, t) {
  Mt(t, !0);
  const r = (i) => {
    var c = nh(), u = f(c);
    q(
      (d) => {
        ue(c, "title", t.batch.source), B(u, d);
      },
      [() => Eo(t.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      dl(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Nn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && pt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && pt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && pt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && pt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && pt(n(s))
    ]
  ].filter((i) => i[1]));
  Ll(e, {
    middle: !0,
    children: (i, c) => {
      var u = dh(), d = Ge(u);
      let v;
      var h = p(f(d));
      {
        var g = (H) => {
          var Y = rh();
          k(H, Y);
        }, S = (H) => {
          var Y = ah();
          k(H, Y);
        };
        ne(h, (H) => {
          n(a).complete ? H(g) : H(S, -1);
        });
      }
      var b = p(d, 2);
      {
        var w = (H) => {
          var Y = sh(), A = p(Ge(Y), 2), N = p(f(A));
          r(N), k(H, Y);
        }, M = (H) => {
          var Y = oh(), A = p(Ge(Y), 2), N = f(A);
          r(N), k(H, Y);
        }, y = (H) => {
          var Y = ch(), A = p(Ge(Y), 2), N = f(A), D = p(N);
          r(D);
          var V = p(D), j = p(A, 2), fe = f(j);
          mt(fe, 17, () => n(a).problems, (K) => K.name + K.why, (K, we) => {
            var de = lh(), he = f(de), ce = f(he), re = p(he, 2), ye = f(re);
            q(() => {
              B(ce, n(we).name), B(ye, n(we).why);
            }), k(K, de);
          });
          var Q = p(fe, 2);
          {
            var X = (K) => {
              var we = ih(), de = f(we);
              q((he) => B(de, `and ${he ?? ""} more`), [
                () => pt(n(a).problem_count - n(a).problems.length)
              ]), k(K, we);
            };
            ne(Q, (K) => {
              n(a).problem_count > n(a).problems.length && K(X);
            });
          }
          q(
            (K) => {
              B(N, `${K ?? ""} in `), B(V, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ul(n(a).problem_count, "file")]
          ), k(H, Y);
        };
        ne(b, (H) => {
          n(a).complete ? H(w) : n(a).checked ? H(y, -1) : H(M, 1);
        });
      }
      var E = p(b, 2);
      mt(E, 21, () => n(l), ([H, Y]) => H, (H, Y) => {
        var A = /* @__PURE__ */ U(() => ra(n(Y), 2));
        let N = () => n(A)[0], D = () => n(A)[1];
        var V = uh(), j = f(V), fe = f(j), Q = p(j), X = f(Q);
        q(() => {
          B(fe, N()), B(X, D());
        }), k(H, V);
      });
      var P = p(E, 2), z = f(P), L = p(z, 2), F = f(L);
      q(() => {
        v = Be(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), B(F, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), te("click", z, function(...H) {
        t.onread?.apply(this, H);
      }), te("click", L, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ct(["click"]);
const hh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Nl(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = os(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = hh[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = os(d)[os(d).indexOf(t) + u];
    else if (d) {
      const v = os(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], h = v[v.indexOf(s) + u], g = h ? os(h) : [];
      i = g.find((S) => S.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function os(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function co(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function uo(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var vh = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), gh = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function tu(e, t) {
  Mt(t, !0);
  let r = se(t, "items", 19, () => []), a = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ae(null), o = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(0);
  Pt(() => {
    x(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), vn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = gh();
  At("pointerdown", Qt, (d) => n(s) && !n(s).contains(d.target) && a()()), At("scroll", Qt, () => a()()), At("blur", Qt, () => a()()), At("keydown", Qt, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  mt(c, 21, r, (d) => d.label, (d, v) => {
    var h = vh(), g = f(h), S = f(g);
    q(() => B(S, n(v).label)), te("click", h, () => i(n(v))), k(d, h);
  }), yn(c, (d) => x(s, d), () => n(s)), nn(c, (d) => rn?.(d)), q(() => u = Lt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), te("keydown", c, function(...d) {
    Nl?.apply(this, d);
  }), te("contextmenu", c, (d) => d.preventDefault()), tr(1, c, () => co, () => ({ duration: 140 })), tr(2, c, () => co, () => ({ duration: 90 })), k(e, c), Et();
}
Ct(["keydown", "contextmenu", "click"]);
var ph = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), mh = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Bo(e, t) {
  Mt(t, !0);
  let r = se(t, "no", 3, "Keep reviewing"), a = se(t, "lasting", 3, !1), s = /* @__PURE__ */ ae(void 0);
  Pt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = mh(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  As(u, () => t.children);
  var d = p(u, 2), v = f(d);
  {
    var h = (w) => {
      var M = ph(), y = f(M);
      q(() => B(y, r())), te("click", M, function(...E) {
        t.onno?.apply(this, E);
      }), k(w, M);
    };
    ne(v, (w) => {
      r() && w(h);
    });
  }
  var g = p(v, 2);
  let S;
  var b = f(g);
  nn(o, (w) => rn?.(w)), yn(o, (w) => x(s, w), () => n(s)), q(() => {
    ue(o, "aria-label", t.title), B(c, t.title), S = Be(g, 1, "menu svelte-boz1c", null, S, { go: !a(), lasting: a() }), B(b, t.yes);
  }), At("cancel", o, (w) => {
    w.preventDefault(), t.onno();
  }), te("click", o, (w) => w.target === n(s) && t.onno()), te("keydown", o, (w) => w.stopPropagation()), te("click", g, function(...w) {
    t.onyes?.apply(this, w);
  }), k(e, o), Et();
}
Ct(["click", "keydown"]);
const Xr = 236, bh = 300, Sa = 6, Zs = 8, vl = 12, _h = 42, fi = 58, nu = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function ru(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: eu(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function wh(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = hi(r, s, a, t)), s = [];
  }, l = ru(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: fi, indices: u }), a += fi;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([v], t) < Xr * 0.8) {
        o();
        const S = [[]];
        for (const w of d.items)
          Zr([{ unit: d, items: S.at(-1) }], t) <= Xr && S.push([]), S.at(-1).push(w);
        const b = Zr([{ unit: d, items: S[0] }], t);
        S.forEach((w, M) => {
          const y = M === S.length - 1;
          a = hi(r, [{ unit: d, items: w, first: !M, last: y }], a, t, b);
        });
        continue;
      }
      const h = Zr(s, t), g = Zr([...s, v], t);
      s.length && g < Xr && Xr / g > h / Xr && o(), s.push(v), Zr(s, t) <= Xr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Aa = (e) => e.unit.items.length > 1;
function au(e, t) {
  return Aa(e) || Aa(t) ? vl : Sa;
}
function Zr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Sa * (s.items.length - 1) + (Aa(s) ? Zs * 2 : 0), o && (r -= au(e[o - 1], s));
    for (const l of s.items) a += nu(l);
  }), a ? r / a : 1 / 0;
}
function hi(e, t, r, a, s = 0) {
  const o = Zr(t, a), l = s ? Math.min(o, s) : o <= bh ? o : Xr, i = Math.round(l), c = t.some(Aa), { first: u, last: d } = t[0], v = c && u ? _h : 0, h = d ? Zs : Sa;
  c && e.at(-1)?.panels?.length === 0 && (r += vl - Sa);
  const g = [], S = [];
  let b = 0;
  t.forEach((M, y) => {
    y && (b += au(t[y - 1], M));
    const E = Math.round(b);
    if (Aa(M) && (b += Zs), M.items.forEach((P, z) => {
      z && (b += Sa);
      const L = Math.round(b);
      b += nu(P) * l, g.push({ index: P.index, twin: P.twin, x: L, y: v, w: Math.round(b) - L, h: i });
    }), Aa(M)) {
      b += Zs;
      const { g: P, size: z } = M.unit, L = s ? a : Math.round(b) - E;
      S.push({ g: P, size: z, x: E, w: L, h: v + i + h, label: u, last: d });
    }
  });
  const w = v + i + (c ? h : 0);
  return e.push({ top: r, height: w, tiles: g, panels: S }), r + w + (c ? d ? vl : 0 : Sa);
}
function yh(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function xh(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function qo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Js = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function su(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const kh = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function vi(e, t, r, a = su(t)) {
  const s = t.filter((l) => Js[e].has(l, a, r)), o = ru(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Sh(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ou(e) {
  try {
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, h = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, b = 0;
    const w = (D, V, j) => {
      const fe = [];
      for (let Q = 0; Q < V; Q++)
        for (let X = Q ? 0 : 1; X * V < D * (V - Q); X++) {
          const K = t[S + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          fe.push((K / 7.5 - 1) * j);
        }
      return fe;
    }, M = w(h, g, i), y = w(3, 3, u * 1.25), E = w(3, 3, d * 1.25), P = h / g, z = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), L = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), F = document.createElement("canvas");
    F.width = z, F.height = L;
    const H = F.getContext("2d", { willReadFrequently: !0 }), Y = H.createImageData(z, L), A = [], N = [];
    for (let D = 0, V = 0; D < L; D++)
      for (let j = 0; j < z; j++, V += 4) {
        let fe = s, Q = o, X = l;
        for (let he = 0; he < h; he++) A[he] = Math.cos(Math.PI / z * (j + 0.5) * he);
        for (let he = 0; he < g; he++) N[he] = Math.cos(Math.PI / L * (D + 0.5) * he);
        for (let he = 0, ce = 0; he < g; he++)
          for (let re = he ? 0 : 1; re * g < h * (g - he); re++, ce++)
            fe += M[ce] * A[re] * N[he] * 2;
        for (let he = 0, ce = 0; he < 3; he++)
          for (let re = he ? 0 : 1; re < 3 - he; re++, ce++) {
            const ye = A[re] * N[he] * 2;
            Q += y[ce] * ye, X += E[ce] * ye;
          }
        const K = fe - 2 / 3 * Q, we = (3 * fe - K + X) / 2, de = we - X;
        Y.data[V] = Math.max(0, Math.min(255, Math.round(255 * we))), Y.data[V + 1] = Math.max(0, Math.min(255, Math.round(255 * de))), Y.data[V + 2] = Math.max(0, Math.min(255, Math.round(255 * K))), Y.data[V + 3] = 255;
      }
    return H.putImageData(Y, 0, 0), F.toDataURL();
  } catch {
    return null;
  }
}
var Mh = /* @__PURE__ */ R("<span> </span>"), Eh = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Th = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Ah(e, t) {
  Mt(t, !0);
  const r = /* @__PURE__ */ U(() => [
    t.best && "Best",
    io(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Th();
  let s, o;
  var l = f(a), i = f(l), c = p(l, 2);
  mt(c, 20, () => n(r), (g) => g, (g, S) => {
    var b = Mh();
    let w;
    var M = f(b);
    q(
      (y) => {
        w = Be(b, 1, "svelte-1q5l86f", null, w, y), B(M, S);
      },
      [
        () => ({ best: S === "Best", hint: S === io(t.shot) })
      ]
    ), k(g, b);
  });
  var u = p(c, 2), d = f(u);
  {
    var v = (g) => {
      var S = Jt("Discard");
      k(g, S);
    }, h = (g) => {
      var S = Eh(), b = Ge(S), w = f(b);
      q(() => B(w, t.shot.old ? "Turned down before" : "Discarded")), k(g, S);
    };
    ne(d, (g) => {
      t.kept ? g(v) : g(h, -1);
    });
  }
  q(
    (g, S) => {
      s = Be(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(a, "data-shot", t.shot.s), ue(a, "data-at", t.box.index), o = Lt(a, "", o, g), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", S), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${ou(t.shot.th)})` : null
      }),
      () => il(t.shot)
    ]
  ), te("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), te("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), te("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), Et();
}
Ct(["contextmenu", "click"]);
const lu = "photos.theme", iu = "dark";
function Il() {
  return document.documentElement.dataset.theme === "light" ? "light" : iu;
}
function Rh() {
  const e = localStorage.getItem(lu), t = e === "dark" || e === "light" ? e : iu;
  return document.documentElement.dataset.theme = t, t;
}
function Dl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(lu, e), e;
}
var Ph = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), zh = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Ch = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function gl(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ae(Tt(Il()));
  const a = /* @__PURE__ */ U(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Ch(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Ph();
      k(u, d);
    }, c = (u) => {
      var d = zh();
      k(u, d);
    };
    ne(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  q(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), te("click", s, () => x(r, Dl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), Et();
}
Ct(["click"]);
var Oh = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67"> </h1>'), Lh = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fl(e, t) {
  Mt(t, !0);
  let r = se(t, "title", 3, "Add photos"), a = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = Lh();
  let i;
  var c = f(l), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  {
    var g = (M) => {
      var y = On(), E = Ge(y);
      As(E, a), k(M, y);
    }, S = (M) => {
      var y = Oh(), E = f(y);
      q(() => B(E, r())), k(M, y);
    };
    ne(h, (M) => {
      a() ? M(g) : M(S, -1);
    });
  }
  var b = p(v, 2), w = f(b);
  gl(w, {}), nn(c, (M) => rn?.(M)), ja(() => Yr(c, "clientHeight", o)), q(() => i = Be(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), te("click", d, () => location.assign("/")), k(e, l), Et();
}
Ct(["click"]);
var Nh = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), Ih = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Dh = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Fh = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), jh = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Bh = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), qh = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Hh = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Yh = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Uh(e, t) {
  Mt(t, !0);
  const r = 15, a = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => n(a).twin ?? t.group.find((Z) => Z.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const Z = t.members.findIndex((Ke) => Ke.g === n(a).g), le = t.members.filter((Ke) => Ke.g === n(a).g).length, Le = le > r ? t.index : Z + Math.floor((le - 1) / 2), We = Math.max(0, Math.min(Le - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(We, We + r).map((Ke, Ne) => ({ item: Ke, at: We + Ne }));
  }), l = /* @__PURE__ */ U(() => t.members.map((Z, le) => ({ item: Z, at: le })).filter(({ item: Z, at: le }) => Math.abs(le - t.index) < 2 || Z.g === n(a).g && Math.abs(le - t.index) < 12));
  let i = /* @__PURE__ */ ae(0), c = /* @__PURE__ */ ae(0);
  function u(Z) {
    if (!Z.w || !Z.h) return { w: n(i), h: n(c) };
    const le = Math.min(n(i) / Z.w, n(c) / Z.h);
    return { w: Math.round(Z.w * le), h: Math.round(Z.h * le) };
  }
  let d = /* @__PURE__ */ ae(null);
  Pt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ ae(null);
  Pt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Yh(), g = f(h), S = f(g), b = f(S), w = p(S, 2), M = f(w), y = p(w, 2);
  {
    var E = (Z) => {
      var le = Nh(), Le = f(le);
      q((We) => B(Le, We), [() => io(n(a))]), k(Z, le);
    }, P = /* @__PURE__ */ U(() => io(n(a)));
    ne(y, (Z) => {
      n(P) && Z(E);
    });
  }
  var z = p(y, 4), L = f(z), F = p(z, 2);
  nn(F, (Z) => rn?.(Z));
  var H = p(g, 2), Y = f(H);
  nn(Y, (Z) => rn?.(Z));
  var A = p(Y, 2);
  let N;
  var D = f(A);
  mt(D, 21, () => n(l), ({ item: Z, at: le }) => Z.s, (Z, le) => {
    let Le = () => n(le).item, We = () => n(le).at;
    const Ke = /* @__PURE__ */ U(() => u(Le()));
    var Ne = Ih();
    let Qe, st;
    q(
      ($e, dt) => {
        ue(Ne, "src", $e), Qe = Be(Ne, 1, "svelte-nogjv9", null, Qe, { now: We() === t.index }), st = Lt(Ne, "", st, dt);
      },
      [
        () => Df(Le()),
        () => ({
          width: `${n(Ke).w ?? ""}px`,
          height: `${n(Ke).h ?? ""}px`,
          "background-image": `url(${il(Le()) ?? ""})`
        })
      ]
    ), k(Z, Ne);
  });
  var V = p(D, 2);
  {
    var j = (Z) => {
      var le = Dh();
      k(Z, le);
    };
    ne(V, (Z) => {
      n(s) && Z(j);
    });
  }
  var fe = p(A, 2);
  {
    var Q = (Z) => {
      const le = /* @__PURE__ */ U(() => u(n(s)));
      var Le = Fh(), We = f(Le), Ke = f(We);
      let Ne;
      var Qe = p(We, 2), st = f(Qe);
      q(
        ($e) => {
          ue(Ke, "src", `/d/${n(s).s ?? ""}.webp`), Ne = Lt(Ke, "", Ne, {
            width: `${n(le).w ?? ""}px`,
            height: `${n(le).h ?? ""}px`
          }), B(st, `Already in your library${$e ?? ""}`);
        },
        [
          () => n(s).t ? `, ${cl(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(Z, Le);
    };
    ne(fe, (Z) => {
      n(s) && Z(Q);
    });
  }
  var X = p(fe, 2);
  nn(X, (Z) => rn?.(Z));
  var K = p(H, 2), we = f(K);
  mt(we, 21, () => n(o), ({ item: Z, at: le }) => Z.s, (Z, le) => {
    let Le = () => n(le).item, We = () => n(le).at;
    var Ke = jh();
    let Ne;
    var Qe = f(Ke);
    q(
      (st) => {
        Ne = Be(Ke, 1, "small svelte-nogjv9", null, Ne, {
          now: We() === t.index,
          out: !t.kept[Le().s],
          linked: We() > 0 && t.members[We() - 1].g === Le().g
        }), ue(Ke, "aria-label", Le().files[0]), ue(Qe, "src", st);
      },
      [() => il(Le())]
    ), te("click", Ke, () => t.ongo(We() - t.index)), k(Z, Ke);
  }), yn(we, (Z) => x(v, Z), () => n(v));
  var de = p(we, 2), he = f(de);
  {
    var ce = (Z) => {
      var le = qh(), Le = f(le);
      {
        var We = (Ne) => {
          var Qe = Bh(), st = p(Ge(Qe));
          q(() => B(st, ` of ${t.group.length ?? ""}`)), k(Ne, Qe);
        }, Ke = (Ne) => {
          var Qe = Jt();
          q((st) => B(Qe, `${st ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Ne, Qe);
        };
        ne(Le, (Ne) => {
          t.best ? Ne(We) : Ne(Ke, -1);
        });
      }
      k(Z, le);
    };
    ne(he, (Z) => {
      t.group.length > 1 && Z(ce);
    });
  }
  var re = p(he, 2);
  let ye;
  var Te = f(re), ke = p(re, 2), Me = f(ke), Oe = p(Me), He = f(Oe), ve = p(ke, 2);
  {
    var Se = (Z) => {
      var le = Hh();
      te("click", le, function(...Le) {
        t.onbest?.apply(this, Le);
      }), k(Z, le);
    };
    ne(ve, (Z) => {
      t.group.length > 1 && Z(Se);
    });
  }
  nn(de, (Z) => rn?.(Z)), yn(h, (Z) => x(d, Z), () => n(d)), q(
    (Z, le, Le, We) => {
      ue(h, "aria-label", n(a).files[0]), B(b, Z), B(M, `${le ?? ""}${Le ?? ""} · ${We ?? ""}`), B(L, `${t.index + 1} of ${t.members.length ?? ""}`), Y.disabled = t.index === 0, N = Be(A, 1, "svelte-nogjv9", null, N, { out: !t.kept[n(a).s] }), X.disabled = t.index === t.members.length - 1, ye = Be(re, 1, "state svelte-nogjv9", null, ye, { gone: !t.kept[n(a).s] }), B(Te, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(Me, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B(He, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => cl(eu(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Nn(n(a).bytes)
    ]
  ), At("cancel", h, (Z) => {
    Z.preventDefault(), t.onclose();
  }), At("wheel", h, (Z) => Z.preventDefault()), te("click", F, function(...Z) {
    t.onclose?.apply(this, Z);
  }), te("click", Y, () => t.ongo(-1)), Yr(D, "clientWidth", (Z) => x(i, Z)), Yr(D, "clientHeight", (Z) => x(c, Z)), te("click", X, () => t.ongo(1)), te("click", ke, function(...Z) {
    t.onflip?.apply(this, Z);
  }), k(e, h), Et();
}
Ct(["click"]);
var Wh = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Kh = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Gh = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Vh = /* @__PURE__ */ R("<div><!></div>"), Xh = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Zh = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Jh = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Qh = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), $h = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ev = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), gi = /* @__PURE__ */ R("<li> </li>"), tv = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), nv = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), rv = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), av = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), sv = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ov = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function lv(e, t) {
  Mt(t, !0);
  let r = se(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ae([]), o = /* @__PURE__ */ ae(Tt({})), l = /* @__PURE__ */ ae(!1), i = /* @__PURE__ */ ae(""), c = /* @__PURE__ */ ae("all"), u = /* @__PURE__ */ ae([]), d = /* @__PURE__ */ ae(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ ae(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ ae(!1), S = /* @__PURE__ */ ae(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ ae([]), w = /* @__PURE__ */ ae(
    null
    // `{x, y, shot}` under a right click
  ), M = /* @__PURE__ */ ae(0), y = /* @__PURE__ */ ae(0), E = /* @__PURE__ */ ae(800), P = /* @__PURE__ */ ae(56);
  const z = /* @__PURE__ */ U(() => su(n(s))), L = /* @__PURE__ */ U(() => new Set([...n(z).values()].filter((ee) => ee.length > 1).map((ee) => qo(ee).s))), F = /* @__PURE__ */ U(() => wh(n(u), n(M))), H = /* @__PURE__ */ U(() => n(F).rows.filter((ee) => ee.top + ee.height > n(y) - a && ee.top < n(y) + n(E) + a)), Y = /* @__PURE__ */ U(() => {
    const ee = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ie of n(s))
      n(o)[ie.s] ? (ee.keeping += 1, ee.bytes += ie.bytes, ie.k === "video" && (ee.videos += 1)) : ie.old || (ee.discarding += 1);
    return ee;
  }), A = /* @__PURE__ */ U(() => dl(n(Y).keeping - n(Y).videos, n(Y).videos)), N = /* @__PURE__ */ U(() => Object.keys(Js).map((ee) => [
    ee,
    n(s).reduce((ie, Pe) => ie + (Js[ee].has(Pe, n(z), n(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      x(s, kh((await jn.shots()).shots)), x(o, Object.fromEntries(n(s).map((ee) => [ee.s, ee.keep])), !0), n(l) ? x(u, vi(n(c), n(s), n(o))) : await Q(j.view ?? n(c)), x(l, !0);
    } catch (ee) {
      x(i, ee.message, !0);
    }
  }
  const V = "photos.import.places";
  let j = {};
  const fe = () => {
    n(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(V, JSON.stringify(j)));
  };
  vn(() => {
    const ee = JSON.parse(sessionStorage.getItem(V) ?? "{}");
    ee.of === t.batch.created_at && (j = ee), D();
  });
  async function Q(ee) {
    fe();
    const ie = ee === n(c) && n(l) ? 0 : j[ee] ?? 0;
    x(c, ee, !0), x(u, vi(ee, n(s), n(o), n(z))), x(d, 0), x(v, h = !1, !0), await Hr(), scrollTo(0, ie);
  }
  let X = Promise.resolve();
  function K(ee) {
    for (const [ie, Pe] of ee) n(o)[ie] = Pe;
    X = X.then(async () => {
      try {
        for (const ie of [!0, !1]) {
          const Pe = ee.filter((Ae) => Ae[1] === ie).map((Ae) => Ae[0]);
          Pe.length && await jn.choose(ie ? "keep" : "discard", Pe);
        }
        x(i, "");
      } catch (ie) {
        await D(), x(i, `That was not saved. ${ie.message}`);
      }
    });
  }
  function we(ee) {
    const ie = ee.filter(([Pe, Ae]) => n(o)[Pe.s] !== Ae).map(([Pe, Ae]) => [Pe.s, Ae]);
    return ie.length ? (x(b, [
      ...n(b),
      ie.map(([Pe, Ae]) => [Pe, !Ae])
    ]), K(ie), !0) : !1;
  }
  function de() {
    const ee = n(b).at(-1);
    if (!ee) return;
    x(b, n(b).slice(0, -1)), K(ee);
    const ie = n(u).findIndex((Pe) => Pe.s === ee[0][0]);
    ie >= 0 && Te(ie);
  }
  const he = (ee, ie) => we(n(z).get(ee).map((Pe) => [Pe, ie]));
  function ce(ee) {
    const ie = qo(n(z).get(ee));
    we(n(z).get(ee).map((Pe) => [Pe, Pe === ie])), n(g) && n(u).includes(ie) && Te(n(u).indexOf(ie));
  }
  function re(ee) {
    x(d, ee, !0), h = x(g, !0);
  }
  function ye(ee) {
    const ie = [
      { label: "Open", run: () => re(n(u).indexOf(ee)) },
      {
        label: n(o)[ee.s] ? "Discard" : "Keep",
        run: () => we([[ee, !n(o)[ee.s]]])
      }
    ];
    return n(z).get(ee.g).length < 2 ? ie : [
      ...ie,
      {
        label: "Keep only the best alike",
        run: () => ce(ee.g)
      },
      { label: "Keep all alike", run: () => he(ee.g, !0) },
      { label: "Discard all alike", run: () => he(ee.g, !1) }
    ];
  }
  async function Te(ee) {
    x(d, Math.min(Math.max(ee, 0), n(u).length - 1), !0), x(v, h = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Hr();
    const ie = ke(n(d));
    if (!ie) return;
    const Pe = n(P) + 30;
    ie.top < scrollY ? scrollTo({ top: ie.top - 12 }) : ie.top + ie.height + Pe > scrollY + innerHeight - 90 && scrollTo({ top: ie.top + ie.height + Pe - innerHeight + 90 });
  }
  const ke = (ee) => n(F).rows.find((ie) => ie.tiles?.some((Pe) => Pe.index === ee));
  function Me() {
    const ee = ke(n(d)), ie = ee && ee.top + n(P) + 30 - scrollY;
    return h && ee && ie + ee.height > n(P) && ie < innerHeight;
  }
  function Oe(ee) {
    if (!ee.movementX && !ee.movementY) return;
    const ie = ee.target.closest("[data-shot]");
    ie && (x(d, Number(ie.dataset.at), !0), h = !0, x(v, !1));
  }
  function He(ee) {
    if (n(S) || n(w) || !n(u).length || ee.altKey || ee.metaKey) return;
    const ie = ee.key.length === 1 ? ee.key.toLowerCase() : ee.key, Pe = n(u)[n(d)];
    if (ee.ctrlKey) {
      if (ie !== "z") return;
      de();
    } else if (ie === "Escape") x(g, !1);
    else if (ie === "?") x(S, "keys");
    else if (ie === "u") de();
    else {
      if ((ie === "Enter" || ie === " ") && ee.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ve.has(ie)) {
        if (!n(g) && !Me()) Te(Z());
        else if (n(g) && (ie === "ArrowUp" || ie === "ArrowDown"))
          Te(xh(n(u), n(d), ie === "ArrowDown" ? 1 : -1));
        else if (ie.startsWith("Arrow")) Te(yh(n(F).rows, n(d), ie));
        else if (ie === "Enter" || ie === " ")
          x(g, !n(g)), x(v, !0);
        else if (ie === "a") he(Pe.g, !0);
        else if (ie === "b") ce(Pe.g);
        else if (ie === "k") we([[Pe, !0]]);
        else if ((ie === "x" || ie === "Delete") && ee.shiftKey) he(Pe.g, !1);
        else if (ie === "x" || ie === "Delete") {
          const Ae = n(o)[Pe.s];
          we([[Pe, !Ae]]), Ae && n(g) && Te(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !ee.ctrlKey && ie.length === 1 && x(v, h, !0), ee.preventDefault();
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
  function Se(ee) {
    const ie = ee.filter((Pe) => n(u)[Pe].k === "video").length;
    return dl(ee.length - ie, ie);
  }
  function Z() {
    return n(F).rows.find((ie) => ie.tiles?.some((Pe) => Pe.index !== void 0) && ie.top >= scrollY)?.tiles.find((ie) => ie.index !== void 0).index ?? 0;
  }
  function le(ee) {
    const ie = n(z).get(ee.g), Pe = ie.filter((rt) => n(o)[rt.s]), Ae = ee.size < ie.length ? `${ee.size} of ${ie.length} alike` : `${ie.length} alike`;
    return {
      several: ie.length > 1,
      says: ie.length > 1 ? Ae : "Like one you have",
      twin: ie.length > 1 && ie.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: Pe.length < ie.length ? `keeping ${Pe.length ? pt(Pe.length) : "none"}` : "",
      best: Pe.length === 1 && Pe[0] === qo(ie),
      all: Pe.length === ie.length,
      none: !Pe.length
    };
  }
  var Le = ov();
  At("keydown", Qt, He), At("pagehide", Qt, fe);
  var We = Ge(Le);
  Fl(We, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(ee) {
      x(P, ee, !0);
    },
    children: (ee, ie) => {
      var Pe = On(), Ae = Ge(Pe);
      mt(Ae, 17, () => n(N), ([rt, lt]) => rt, (rt, lt) => {
        var et = /* @__PURE__ */ U(() => ra(n(lt), 2));
        let W = () => n(et)[0], be = () => n(et)[1];
        var ze = On(), oe = Ge(ze);
        {
          var pe = (xe) => {
            var $ = Wh();
            let ge;
            var Ye = f($), Ze = p(Ye), nt = f(Ze);
            q(
              (Ce) => {
                ge = Be($, 1, "menu", null, ge, { on: n(c) === W() }), ue($, "aria-pressed", n(c) === W()), B(Ye, `${Js[W()].label ?? ""} `), B(nt, Ce);
              },
              [() => pt(be())]
            ), te("click", $, () => Q(W())), k(xe, $);
          };
          ne(oe, (xe) => {
            (be() || W() === "all" || W() === n(c)) && xe(pe);
          });
        }
        k(rt, ze);
      }), k(ee, Pe);
    },
    $$slots: { default: !0 }
  });
  var Ke = p(We, 2);
  let Ne;
  var Qe = f(Ke);
  let st;
  mt(Qe, 21, () => n(H), (ee) => ee.top, (ee, ie) => {
    var Pe = On(), Ae = Ge(Pe);
    {
      var rt = (et) => {
        var W = Zh();
        let be;
        var ze = f(W);
        mt(ze, 17, () => n(ie).panels, (pe) => pe.x, (pe, xe) => {
          var $ = Vh();
          let ge, Ye;
          var Ze = f($);
          {
            var nt = (Ce) => {
              const Fe = /* @__PURE__ */ U(() => le(n(xe)));
              var qe = Gh(), Ue = Ge(qe), it = f(Ue), ht = f(it), vt = p(it, 2);
              {
                var ft = (xt) => {
                  var Wt = Jt();
                  q((me) => B(Wt, me), [
                    () => [n(Fe).twin, n(Fe).keeping].filter(Boolean).join(", ")
                  ]), k(xt, Wt);
                };
                ne(vt, (xt) => {
                  n(xe).w > 480 && xt(ft);
                });
              }
              var Nt = p(Ue, 2);
              {
                var Ft = (xt) => {
                  var Wt = Kh(), me = Ge(Wt), je = p(me, 2), Xe = p(je, 2);
                  q(() => {
                    me.disabled = n(Fe).best, je.disabled = n(Fe).all, Xe.disabled = n(Fe).none;
                  }), te("click", me, () => ce(n(xe).g)), te("click", je, () => he(n(xe).g, !0)), te("click", Xe, () => he(n(xe).g, !1)), k(xt, Wt);
                };
                ne(Nt, (xt) => {
                  n(Fe).several && xt(Ft);
                });
              }
              q(() => B(ht, n(Fe).says)), k(Ce, qe);
            };
            ne(Ze, (Ce) => {
              n(xe).label && Ce(nt);
            });
          }
          q(() => {
            ge = Be($, 1, "panel svelte-1bn1j5r", null, ge, { first: n(xe).label, last: n(xe).last }), Ye = Lt($, "", Ye, {
              left: `${n(xe).x ?? ""}px`,
              width: `${n(xe).w ?? ""}px`,
              height: `${n(xe).h ?? ""}px`
            });
          }), k(pe, $);
        });
        var oe = p(ze, 2);
        mt(oe, 17, () => n(ie).tiles, (pe) => pe.twin ? `twin ${pe.x}` : n(u)[pe.index].s, (pe, xe) => {
          var $ = On(), ge = Ge($);
          {
            var Ye = (nt) => {
              var Ce = Xh();
              let Fe;
              var qe = f(Ce);
              q(() => {
                Fe = Lt(Ce, "", Fe, {
                  left: `${n(xe).x ?? ""}px`,
                  top: `${n(xe).y ?? ""}px`,
                  width: `${n(xe).w ?? ""}px`,
                  height: `${n(xe).h ?? ""}px`
                }), ue(qe, "src", `/t/${n(xe).twin.s ?? ""}.webp`);
              }), k(nt, Ce);
            }, Ze = (nt) => {
              const Ce = /* @__PURE__ */ U(() => n(u)[n(xe).index]);
              {
                let Fe = /* @__PURE__ */ U(() => n(L).has(n(Ce).s)), qe = /* @__PURE__ */ U(() => n(v) && n(d) === n(xe).index);
                Ah(nt, {
                  get shot() {
                    return n(Ce);
                  },
                  get box() {
                    return n(xe);
                  },
                  get kept() {
                    return n(o)[n(Ce).s];
                  },
                  get best() {
                    return n(Fe);
                  },
                  get focused() {
                    return n(qe);
                  },
                  onopen: () => re(n(xe).index),
                  onflip: () => we([[n(Ce), !n(o)[n(Ce).s]]]),
                  onmenu: (Ue) => {
                    Ue.preventDefault(), x(d, n(xe).index, !0), x(w, { x: Ue.clientX, y: Ue.clientY, shot: n(Ce) });
                  }
                });
              }
            };
            ne(ge, (nt) => {
              n(xe).twin ? nt(Ye) : nt(Ze, -1);
            });
          }
          k(pe, $);
        }), q(() => be = Lt(W, "", be, {
          top: `${n(ie).top ?? ""}px`,
          height: `${n(ie).height ?? ""}px`
        })), k(et, W);
      }, lt = (et) => {
        var W = Jh();
        let be;
        var ze = f(W), oe = p(ze), pe = f(oe);
        q(
          (xe, $) => {
            be = Lt(W, "", be, { top: `${n(ie).top ?? ""}px` }), B(ze, `${xe ?? ""} `), B(pe, $);
          },
          [
            () => cl(n(ie).day),
            () => Se(n(ie).indices)
          ]
        ), k(et, W);
      };
      ne(Ae, (et) => {
        n(ie).tiles ? et(rt) : et(lt, -1);
      });
    }
    k(ee, Pe);
  });
  var $e = p(Qe, 2);
  {
    var dt = (ee) => {
      var ie = Qh(), Pe = f(ie);
      q(() => B(Pe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(ee, ie);
    };
    ne($e, (ee) => {
      n(l) && !n(u).length && ee(dt);
    });
  }
  var yt = p(Ke, 2);
  {
    var Ie = (ee) => {
      var ie = ev(), Pe = f(ie);
      {
        var Ae = (nt) => {
          var Ce = $h(), Fe = f(Ce);
          q(() => B(Fe, n(i) || r())), k(nt, Ce);
        };
        ne(Pe, (nt) => {
          (n(i) || r()) && nt(Ae);
        });
      }
      var rt = p(Pe, 2), lt = f(rt);
      let et;
      var W = p(f(lt)), be = f(W), ze = p(W, 4);
      let oe;
      var pe = f(ze), xe = p(lt, 2), $ = p(xe, 2), ge = p($, 2), Ye = p(ge, 2), Ze = f(Ye);
      nn(rt, (nt) => rn?.(nt)), q(
        (nt, Ce, Fe) => {
          et = Lt(lt, "", et, nt), B(be, Ce), oe = Be(ze, 1, "svelte-1bn1j5r", null, oe, { some: n(Y).discarding }), B(pe, Fe), ge.disabled = !n(b).length, Ye.disabled = !n(l), B(Ze, n(A) ? `Add ${n(A)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(n(s).length).length ?? ""}ch` }),
          () => pt(n(Y).keeping),
          () => pt(n(Y).discarding)
        ]
      ), te("click", xe, () => x(S, "cancel")), te("click", $, () => x(S, "keys")), te("click", ge, de), te("click", Ye, () => x(S, "add")), k(ee, ie);
    };
    ne(yt, (ee) => {
      (n(l) || n(i)) && ee(Ie);
    });
  }
  var Je = p(yt, 2);
  {
    var at = (ee) => {
      {
        let ie = /* @__PURE__ */ U(() => ye(n(w).shot));
        tu(ee, {
          get x() {
            return n(w).x;
          },
          get y() {
            return n(w).y;
          },
          get items() {
            return n(ie);
          },
          onclose: () => x(w, null)
        });
      }
    };
    ne(Je, (ee) => {
      n(w) && ee(at);
    });
  }
  var tt = p(Je, 2);
  {
    var Ve = (ee) => {
      const ie = /* @__PURE__ */ U(() => n(z).get(n(u)[n(d)].g));
      {
        let Pe = /* @__PURE__ */ U(() => n(L).has(n(u)[n(d)].s));
        Uh(ee, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(Pe);
          },
          get group() {
            return n(ie);
          },
          ongo: (Ae) => Te(n(d) + Ae),
          onflip: () => we([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ce(n(u)[n(d)].g),
          onclose: () => x(g, !1)
        });
      }
    };
    ne(tt, (ee) => {
      n(g) && n(u)[n(d)] && ee(Ve);
    });
  }
  var De = p(tt, 2);
  {
    var gt = (ee) => {
      {
        let ie = /* @__PURE__ */ U(() => n(A) ? `Add ${n(A)}?` : "Finish without adding any?"), Pe = /* @__PURE__ */ U(() => n(A) ? `Add ${n(A)}` : "Finish");
        Bo(ee, {
          get title() {
            return n(ie);
          },
          get yes() {
            return n(Pe);
          },
          onno: () => x(S, ""),
          onyes: async () => {
            x(S, ""), await X, t.onadd();
          },
          children: (Ae, rt) => {
            var lt = tv(), et = f(lt);
            {
              var W = ($) => {
                var ge = gi(), Ye = f(ge);
                q((Ze) => B(Ye, `${Ze ?? ""} will be copied into the library.`), [() => Nn(n(Y).bytes)]), k($, ge);
              };
              ne(et, ($) => {
                n(A) && $(W);
              });
            }
            var be = p(et, 2);
            {
              var ze = ($) => {
                var ge = gi(), Ye = f(ge);
                q((Ze) => B(Ye, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => pt(n(Y).discarding)]), k($, ge);
              };
              ne(be, ($) => {
                n(Y).discarding && $(ze);
              });
            }
            var oe = p(be, 2), pe = p(f(oe)), xe = f(pe);
            q(
              ($) => {
                ue(pe, "title", t.batch.source), B(xe, $);
              },
              [() => Eo(t.batch.source)]
            ), k(Ae, lt);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ot = (ee) => {
      Bo(ee, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(S, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ie, Pe) => {
          var Ae = nv();
          k(ie, Ae);
        },
        $$slots: { default: !0 }
      });
    }, Ht = (ee) => {
      Bo(ee, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(S, ""),
        onyes: () => x(S, ""),
        children: (ie, Pe) => {
          var Ae = sv(), rt = Ge(Ae);
          mt(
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
              var W = /* @__PURE__ */ U(() => ra(et, 2));
              let be = () => n(W)[0], ze = () => n(W)[1];
              var oe = av(), pe = Ge(oe);
              mt(pe, 20, () => be().split(" "), (ge) => ge, (ge, Ye) => {
                var Ze = rv(), nt = f(Ze);
                q(() => B(nt, Ye)), k(ge, Ze);
              });
              var xe = p(pe, 2), $ = f(xe);
              q(() => B($, ze())), k(lt, oe);
            }
          ), k(ie, Ae);
        },
        $$slots: { default: !0 }
      });
    };
    ne(De, (ee) => {
      n(S) === "add" ? ee(gt) : n(S) === "cancel" ? ee(Ot, 1) : n(S) === "keys" && ee(Ht, 2);
    });
  }
  q(() => {
    Ne = Lt(Ke, "", Ne, { "padding-top": `${n(P) + 30}px` }), st = Lt(Qe, "", st, { height: `${n(F).height ?? ""}px` });
  }), kf("y", () => n(y), (ee) => x(y, ee, !0)), Zc("innerHeight", (ee) => x(E, ee, !0)), te("pointermove", Qe, Oe), Yr(Qe, "clientWidth", (ee) => x(M, ee)), k(e, Le), Et();
}
Ct(["click", "pointermove"]);
var iv = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), cv = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), uv = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), dv = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function fv(e, t) {
  Mt(t, !0);
  let r = se(t, "error", 3, ""), a = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ae(!1), l = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(""), c = /* @__PURE__ */ ae(void 0);
  async function u() {
    x(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  vn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    x(o, !0), x(i, "");
    try {
      const h = (await jn.pick()).path;
      h && (x(a, h, !0), await Hr(), n(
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
    x(l, h, !0), x(i, ""), await t.onscan(h), x(l, "");
  }
  Ll(e, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var S = dv(), b = p(Ge(S), 2);
      mt(
        b,
        17,
        () => n(s) ?? [],
        (A) => A.path,
        (A, N) => {
          var D = iv(), V = p(f(D), 2), j = f(V), fe = f(j), Q = p(j, 2), X = f(Q), K = p(V, 2), we = f(K);
          q(
            (de, he) => {
              D.disabled = !!n(l), ue(D, "title", n(N).path), B(fe, n(N).label || "Card"), B(X, `${de ?? ""} · ${he ?? ""} on it`), B(we, n(l) === n(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => Eo(n(N).path, 40),
              () => Nn(n(N).used)
            ]
          ), te("click", D, () => v(n(N).path)), k(A, D);
        },
        (A) => {
          var N = cv(), D = f(N);
          q(() => B(D, n(s) ? "Put a card in and it will show up here." : "")), k(A, N);
        }
      );
      var w = p(b, 2), M = p(f(w), 2), y = f(M);
      xl(y);
      var E = p(y, 2), P = f(E), z = p(E, 2);
      let L;
      var F = f(z);
      yn(z, (A) => x(c, A), () => n(c));
      var H = p(w, 2);
      {
        var Y = (A) => {
          var N = uv(), D = f(N);
          q(() => B(D, n(i) || r())), k(A, N);
        };
        ne(H, (A) => {
          (n(i) || r()) && A(Y);
        });
      }
      q(
        (A, N) => {
          ue(y, "title", n(a)), E.disabled = n(o), B(P, n(o) ? "Choosing…" : "Choose…"), L = Be(z, 1, "menu", null, L, A), z.disabled = N, B(F, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), At("submit", w, (A) => {
        A.preventDefault(), v(n(a));
      }), ws(y, () => n(a), (A) => x(a, A)), te("click", E, d), k(h, S);
    },
    $$slots: { default: !0 }
  }), Et();
}
Ct(["click"]);
var hv = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), vv = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), gv = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), pv = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), mv = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), bv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), _v = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), wv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), yv = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), xv = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function kv(e, t) {
  Mt(t, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ U(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (S) => n(c) ? Nn(S) : pt(S), d = /* @__PURE__ */ U(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ U(() => n(d) > 0.05 ? jf(n(l).left) : ""), h = /* @__PURE__ */ U(() => a.filter(([S]) => S === "new" || t.batch?.counts[S])), g = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ll(e, {
      get title() {
        return n(S);
      },
      children: (b, w) => {
        var M = xv(), y = Ge(M), E = f(y), P = p(y, 2);
        {
          var z = (L) => {
            var F = yv(), H = Ge(F);
            oo(H, () => n(i), (de) => {
              var he = hv();
              let ce;
              var re = f(he);
              let ye;
              q(
                (Te) => {
                  ce = Be(he, 1, "track svelte-1p70u5a", null, ce, { unknown: t.running && !n(d) }), ue(he, "aria-label", r[n(o)[n(i)]]), ue(he, "aria-valuenow", Te), ye = Lt(re, "", ye, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(de, he);
            });
            var Y = p(H, 2), A = f(Y), N = f(A), D = p(A, 2), V = f(D), j = p(Y, 2);
            mt(j, 22, () => n(o), (de) => de, (de, he, ce) => {
              var re = gv();
              let ye;
              var Te = f(re), ke = f(Te);
              {
                var Me = (He) => {
                  var ve = vv();
                  k(He, ve);
                };
                ne(ke, (He) => {
                  n(ce) < n(i) && He(Me);
                });
              }
              var Oe = p(Te);
              q(() => {
                ue(re, "aria-current", n(ce) === n(i) ? "step" : void 0), ye = Be(re, 1, "svelte-1p70u5a", null, ye, {
                  done: n(ce) < n(i),
                  now: n(ce) === n(i),
                  still: !t.running
                }), B(Oe, ` ${r[he] ?? ""}`);
              }), k(de, re);
            });
            var fe = p(j, 2);
            {
              var Q = (de) => {
                var he = mv(), ce = f(he), re = f(ce), ye = f(re), Te = p(re), ke = f(Te), Me = p(ce, 2);
                mt(Me, 17, () => n(h), ([Oe, He]) => Oe, (Oe, He) => {
                  var ve = /* @__PURE__ */ U(() => ra(n(He), 2));
                  let Se = () => n(ve)[0], Z = () => n(ve)[1];
                  var le = pv(), Le = f(le), We = f(Le), Ke = p(Le), Ne = f(Ke);
                  q(
                    (Qe) => {
                      Be(le, 1, So(Se()), "svelte-1p70u5a"), B(We, Qe), B(Ne, Z());
                    },
                    [
                      () => t.batch?.files ? pt(t.batch.counts[Se()] ?? 0) : "–"
                    ]
                  ), k(Oe, le);
                }), q(
                  (Oe, He) => {
                    B(ye, Oe), B(ke, `found${He ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? pt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Nn(t.batch.bytes)}` : ""
                  ]
                ), k(de, he);
              };
              ne(fe, (de) => {
                n(s) || de(Q);
              });
            }
            var X = p(fe, 2);
            {
              var K = (de) => {
                var he = bv(), ce = p(f(he), 2);
                te("click", ce, function(...re) {
                  t.onstop?.apply(this, re);
                }), k(de, he);
              }, we = (de) => {
                var he = wv(), ce = f(he);
                let re;
                var ye = f(ce), Te = p(ce, 2);
                {
                  var ke = (Oe) => {
                    var He = _v();
                    te("click", He, function(...ve) {
                      t.oncancel?.apply(this, ve);
                    }), k(Oe, He);
                  };
                  ne(Te, (Oe) => {
                    n(s) || Oe(ke);
                  });
                }
                var Me = p(Te, 2);
                q(
                  (Oe) => {
                    re = Be(ce, 1, "svelte-1p70u5a", null, re, Oe), B(ye, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), te("click", Me, function(...Oe) {
                  t.oncontinue?.apply(this, Oe);
                }), k(de, he);
              };
              ne(X, (de) => {
                t.running ? de(K) : de(we, -1);
              });
            }
            q(
              (de) => {
                B(N, `${de ?? ""} `), B(V, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(L, F);
          };
          ne(P, (L) => {
            t.running !== "drop" && L(z);
          });
        }
        q(
          (L) => {
            ue(y, "title", t.batch?.source), B(E, `${L ?? ""} `);
          },
          [
            () => t.batch ? Eo(t.batch.source, 72) : ""
          ]
        ), k(b, M);
      },
      $$slots: { default: !0 }
    });
  }
  Et();
}
Ct(["click"]);
var Sv = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), Mv = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Ev = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Tv(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ae(null), a = /* @__PURE__ */ ae("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ae(Tt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => n(r)?.batch ?? null), i = /* @__PURE__ */ U(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      x(r, await jn.status(), !0), x(a, "");
    } catch (b) {
      x(a, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (w) {
      await c(), x(a, w.message, !0);
    }
  }
  Pt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], w = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = b ? `${b}…` : w ?? "Add photos";
  }), vn(() => {
    let b = 0;
    const w = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), b = setTimeout(w, n(r)?.running ? 600 : 5e3);
    };
    return w(), () => clearTimeout(b);
  });
  function d() {
    x(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = On(), h = Ge(v);
  {
    var g = (b) => {
      {
        let w = /* @__PURE__ */ U(() => n(r).error || n(a));
        lv(b, {
          get batch() {
            return n(l);
          },
          onadd: () => u(jn.add),
          oncancel: () => u(jn.drop),
          get error() {
            return n(w);
          }
        });
      }
    }, S = (b) => {
      var w = Ev(), M = Ge(w);
      Fl(M, {});
      var y = p(M, 2), E = f(y);
      {
        var P = (Y) => {
          var A = Sv(), N = f(A);
          q(() => B(N, n(a) || "Loading…")), k(Y, A);
        }, z = (Y) => {
          var A = Mv();
          k(Y, A);
        }, L = (Y) => {
          {
            let A = /* @__PURE__ */ U(() => n(a) || n(r).error);
            fv(Y, {
              onscan: (N) => u(() => jn.scan(N)),
              get error() {
                return n(A);
              }
            });
          }
        }, F = (Y) => {
          fh(Y, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (Y) => {
          {
            let A = /* @__PURE__ */ U(() => n(i) === "start" ? null : n(l)), N = /* @__PURE__ */ U(() => n(a) || n(r).error);
            kv(Y, {
              get batch() {
                return n(A);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(N);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        ne(E, (Y) => {
          n(r) === null ? Y(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? Y(L, 2) : n(i) === "done" && !n(r).running ? Y(F, 3) : Y(H, -1) : Y(z, 1);
        });
      }
      k(b, w);
    };
    ne(h, (b) => {
      n(i) === "review" && !n(r).running ? b(g) : b(S, -1);
    });
  }
  k(e, v), Et();
}
class Av {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = _c(r);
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
  constructor(t, r) {
    let a = Rv.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Pv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Zd(s, "change", o)
    );
  }
}
const Ia = "G:\\photos", pi = [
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
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (e) => ({
      column: "camera",
      op: "=",
      value: e.key === "exif camera" ? 1 : 0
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
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Ia}\\${t}\\${e.key}` : `${Ia}\\${e.key}`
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
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function cu(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ia.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function jl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Cv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const mi = { width: "wide", height: "tall", long_edge: "on the long side" };
function fo(e) {
  const { column: t, op: r, value: a } = e;
  if (t in mi)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${mi[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Ov(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function uu(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Ov(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Ys = (e, t = zt, r = zt, a = zt, s = zt) => {
  var o = Lv(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), v = p(u, 2), h = f(v);
  q(
    (g, S) => {
      Be(l, 1, So(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(h, S);
    },
    [
      () => a() === void 0 ? "…" : pt(a()),
      () => a() === void 0 ? "" : Nn(s())
    ]
  ), k(e, o);
};
var Lv = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Nv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Iv(e, t) {
  Mt(t, !0);
  let r = se(t, "counts", 3, null), a = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => a() === "loading");
  var c = Nv(), u = f(c);
  let d;
  var v = p(f(u), 2), h = f(v);
  Ys(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = p(h, 2);
  Ys(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var S = p(u, 2), b = p(f(S), 2), w = f(b);
  let M;
  var y = f(w);
  Ys(y, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var E = p(y, 2);
  Ys(E, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = p(w, 2), z = f(P), L = p(b, 2);
  let F;
  var H = f(L);
  {
    var Y = (V) => {
      var j = Jt("This can take half a minute.");
      k(V, j);
    }, A = (V) => {
      var j = Jt("Rules changed since this count. Recounting can take half a minute.");
      k(V, j);
    }, N = (V) => {
      var j = Jt();
      q(() => B(j, `Saved rules only, counted at ${s() ?? ""}.`)), k(V, j);
    }, D = (V) => {
      var j = Jt("Not counted yet.");
      k(V, j);
    };
    ne(H, (V) => {
      n(i) ? V(Y) : o() ? V(A, 1) : a() ? V(N, 2) : V(D, -1);
    });
  }
  q(() => {
    d = Be(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), M = Be(w, 1, "svelte-1vgp6n7", null, M, { outdated: o() || n(i) }), P.disabled = n(i), B(z, n(i) ? "Counting…" : "Recount"), F = Be(L, 1, "svelte-1vgp6n7", null, F, { stale: o() });
  }), te("click", P, function(...V) {
    t.onfiles?.apply(this, V);
  }), k(e, c), Et();
}
Ct(["click"]);
function du(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function Dv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function Fv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function fu(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
const Qs = [768, 1536], jv = 0.9, dn = globalThis.document?.documentElement.dataset.hosted !== void 0, Ma = (e, t = dn) => t ? `/p/384/${e}` : `/t/${e}.webp`, bi = (e, t = dn) => t ? `/p/160/${e}` : `/t/${e}.webp`, $r = (e) => Qs.find((t) => e * jv <= t) ?? Qs[Qs.length - 1], ho = (e, t = 1 / 0, r = dn) => r ? `/p/${$r(t)}/${e}` : `/${$r(t) === Qs[0] ? "m" : "d"}/${e}.webp`;
let _i = "";
var Bv = /* @__PURE__ */ R('<span class="badge"> </span>'), qv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Hv = /* @__PURE__ */ R('<button class="link">Name people</button>'), Yv = /* @__PURE__ */ R('<button class="link">Clear</button>'), Uv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Wv = /* @__PURE__ */ R('<span class="n"> </span>'), Kv = /* @__PURE__ */ R('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Gv = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), Vv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Xv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function hu(e, t) {
  Mt(t, !0);
  let r = se(t, "dimensions", 19, () => []), a = se(t, "filters", 19, () => ({})), s = se(t, "onfilter", 3, () => {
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
    const [z, L] = [
      l[r()[P - 1]?.name],
      l[r()[P].name]
    ];
    return z !== void 0 && L !== void 0 && z !== L;
  };
  let c = /* @__PURE__ */ ae(Tt(_i)), u = /* @__PURE__ */ ae("");
  const d = (P) => a()[P] ?? [], v = /* @__PURE__ */ U(() => r().find((P) => P.name === n(c)) ?? r().find((P) => d(P.name).length > 0) ?? r().find(({ one: P, options: z }) => !P && z.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ U(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ U(() => (n(v)?.options ?? []).filter((P) => n(h).every((z) => P.label.toLowerCase().includes(z))));
  function S(P) {
    x(c, _i = P, !0), x(u, "");
  }
  function b(P) {
    P.key !== "Escape" || !n(u) || (P.preventDefault(), P.stopPropagation(), x(u, ""));
  }
  var w = Xv(), M = f(w);
  mt(M, 23, r, (P) => P.name, (P, z, L, F) => {
    const H = /* @__PURE__ */ U(() => d(n(z).name).length);
    var Y = qv();
    let A;
    var N = f(Y), D = f(N), V = p(N, 2);
    {
      var j = (fe) => {
        var Q = Bv(), X = f(Q);
        q(() => B(X, n(H))), k(fe, Q);
      };
      ne(V, (fe) => {
        n(H) && fe(j);
      });
    }
    q(
      (fe) => {
        A = Be(Y, 1, "item kind svelte-19tg5h7", null, A, fe), ue(Y, "aria-selected", n(z) === n(v)), ue(Y, "data-current", n(z) === n(v)), B(D, n(z).title);
      },
      [
        () => ({
          here: n(z) === n(v),
          starts: i(n(L))
        })
      ]
    ), te("click", Y, () => S(n(z).name)), k(P, Y);
  });
  var y = p(M, 2);
  {
    var E = (P) => {
      var z = Vv(), L = f(z), F = f(L), H = f(F), Y = p(F, 2);
      {
        var A = (X) => {
          var K = Hv();
          te("click", K, () => location.assign("/people")), k(X, K);
        };
        ne(Y, (X) => {
          n(v).name === "person" && !dn && X(A);
        });
      }
      var N = p(Y, 2);
      {
        var D = (X) => {
          var K = Yv();
          te("click", K, () => s()(n(v).name, [])), k(X, K);
        }, V = /* @__PURE__ */ U(() => d(n(v).name).length);
        ne(N, (X) => {
          n(V) && X(D);
        });
      }
      var j = p(L, 2);
      {
        var fe = (X) => {
          var K = Uv();
          q(() => ue(K, "aria-label", `Search ${n(v).title ?? ""}`)), te("keydown", K, b), ws(K, () => n(u), (we) => x(u, we)), k(X, K);
        };
        ne(j, (X) => {
          n(v).options.length > o && X(fe);
        });
      }
      var Q = p(j, 2);
      mt(
        Q,
        21,
        () => n(g),
        (X) => X.value,
        (X, K) => {
          const we = /* @__PURE__ */ U(() => Dv(n(v), a(), n(K).value));
          var de = Kv();
          let he;
          var ce = f(de), re = p(ce, 2), ye = f(re), Te = p(re, 2);
          {
            var ke = (Me) => {
              var Oe = Wv(), He = f(Oe);
              q((ve) => B(He, ve), [() => pt(n(K).count)]), k(Me, Oe);
            };
            ne(Te, (Me) => {
              n(K).count !== null && Me(ke);
            });
          }
          q(() => {
            he = Be(de, 1, "item", null, he, { on: n(we) }), ue(de, "role", n(v).one ? "radio" : "checkbox"), ue(de, "aria-checked", n(we)), ue(de, "title", n(K).label), Be(ce, 1, So(n(v).one ? "tickmark" : "box")), B(ye, n(K).label);
          }), te("click", de, () => s()(n(v).name, Fv(n(v), a(), n(K).value))), k(X, de);
        },
        (X) => {
          var K = Gv(), we = f(K);
          q((de) => B(we, de), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(X, K);
        }
      ), q(() => {
        ue(z, "aria-label", n(v).title), B(H, n(v).title), ue(Q, "role", n(v).one ? "radiogroup" : null), ue(Q, "aria-label", n(v).one ? n(v).title : null);
      }), k(P, z);
    };
    ne(y, (P) => {
      n(v) && P(E);
    });
  }
  k(e, w), Et();
}
Ct(["click", "keydown"]);
const vu = "photolib.mix";
function Zv(e, t) {
  return e[t.name] ?? t.start;
}
function Jv(e, t, r) {
  const { [t.name]: a, ...s } = e;
  return r === t.start ? s : { ...s, [t.name]: r };
}
function gu(e) {
  return Object.keys(e).length > 0;
}
function Qv(e, t) {
  const r = new Set(t.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([a]) => r.has(a)));
}
function $v(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function eg(e, t = Math.random) {
  const r = e.filter((s) => s.style), a = {};
  for (const s of e)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(t() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return a;
}
function tg() {
  try {
    const e = JSON.parse(localStorage.getItem(vu) ?? "{}"), t = Object.entries(e ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function ng(e) {
  try {
    localStorage.setItem(vu, JSON.stringify(e));
  } catch {
  }
  return e;
}
var rg = /* @__PURE__ */ R('<button class="link">Reset</button>'), ag = /* @__PURE__ */ R('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), sg = /* @__PURE__ */ R('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), og = /* @__PURE__ */ R('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function pu(e, t) {
  Mt(t, !0);
  let r = se(t, "groups", 19, () => []), a = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ae(Tt({ ...a() }));
  const l = Jc((M) => s()(M), 220);
  Sf(() => l.now(Gl(n(o))));
  const i = /* @__PURE__ */ U(() => r().flatMap((M) => M.sliders));
  function c(M, y) {
    x(o, Jv(n(o), M, y), !0), l(Gl(n(o)));
  }
  function u(M) {
    x(o, M, !0), l.now(M);
  }
  var d = og(), v = f(d), h = p(f(v), 2), g = p(h, 2);
  {
    var S = (M) => {
      var y = rg();
      te("click", y, () => u({})), k(M, y);
    }, b = /* @__PURE__ */ U(() => gu(n(o)));
    ne(g, (M) => {
      n(b) && M(S);
    });
  }
  var w = p(v, 2);
  mt(w, 21, r, (M) => M.title, (M, y) => {
    var E = sg(), P = f(E), z = f(P), L = p(P, 2);
    mt(L, 17, () => n(y).sliders, (F) => F.name, (F, H) => {
      const Y = /* @__PURE__ */ U(() => Zv(n(o), n(H)));
      var A = ag();
      let N;
      var D = f(A), V = f(D), j = p(D, 2);
      let fe;
      var Q = f(j);
      q(
        (X) => {
          ue(A, "title", n(H).about), N = Be(A, 1, "svelte-1t49skv", null, N, { moved: n(H).name in n(o) }), B(V, n(H).label), fe = Lt(j, "", fe, { "--at": (n(Y) + 100) / 200 }), wr(Q, n(Y)), ue(Q, "aria-label", n(H).label), ue(Q, "aria-valuetext", X);
        },
        [
          () => n(Y) === 0 ? "Not counted" : `${Math.abs(n(Y))}% ${n(Y) < 0 ? "less" : "more"}`
        ]
      ), te("input", Q, (X) => c(n(H), X.currentTarget.valueAsNumber)), te("dblclick", Q, () => c(n(H), n(H).start)), k(F, A);
    }), q(() => B(z, n(y).title)), k(M, E);
  }), te("click", h, () => u(eg(n(i)))), k(e, d), Et();
}
Ct(["click", "input", "dblclick"]);
var lg = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ls(e, t) {
  Mt(t, !0);
  let r = se(t, "left", 3, 0), a = /* @__PURE__ */ ae(null);
  vn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = lg();
  let o;
  var l = f(s);
  As(l, () => t.children), yn(s, (i) => x(a, i), () => n(a)), nn(s, (i) => rn?.(i)), q(() => {
    ue(s, "aria-label", t.label), o = Lt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), te("keydown", s, function(...i) {
    Nl?.apply(this, i);
  }), tr(1, s, () => co, () => ({ duration: 180 })), tr(2, s, () => co, () => ({ duration: 110 })), k(e, s), Et();
}
Ct(["keydown"]);
var ig = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), cg = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), ug = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dg = /* @__PURE__ */ R("<!> <!>", 1), fg = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hg = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function mu(e, t) {
  Mt(t, !0);
  let r = se(t, "offered", 3, null), a = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => r()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ae(null);
  function u(E) {
    const P = { ...t.stacking, ...E };
    a().photos > 0 ? x(c, P, !0) : o()(P);
  }
  function d(E) {
    E !== n(i) && u({ level: E === r().default ? null : E });
  }
  var v = hg(), h = f(v), g = p(f(h), 2);
  let S;
  var b = p(h, 2);
  {
    var w = (E) => {
      var P = dg(), z = Ge(P);
      {
        var L = (Y) => {
          var A = cg(), N = p(f(A), 2);
          mt(N, 21, () => n(l), (j) => j.value, (j, fe) => {
            var Q = ig();
            let X;
            var K = f(Q);
            q(() => {
              X = Be(Q, 1, "segment", null, X, { on: n(fe).value === n(i) }), ue(Q, "aria-checked", n(fe).value === n(i)), B(K, n(fe).label);
            }), te("click", Q, () => d(n(fe).value)), k(j, Q);
          });
          var D = p(N, 2), V = f(D);
          q((j) => B(V, j), [
            () => n(l).find((j) => j.value === n(i))?.hint ?? ""
          ]), k(Y, A);
        };
        ne(z, (Y) => {
          n(l).length && Y(L);
        });
      }
      var F = p(z, 2);
      {
        var H = (Y) => {
          var A = ug();
          k(Y, A);
        };
        ne(F, (Y) => {
          s() && Y(H);
        });
      }
      k(E, P);
    };
    ne(b, (E) => {
      t.stacking.on && E(w);
    });
  }
  var M = p(b, 2);
  {
    var y = (E) => {
      var P = fg(), z = f(P), L = f(z), F = p(z, 2), H = f(F), Y = p(H, 2);
      q(
        (A) => B(L, `This clears your selection of ${A ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(a().photos)]
      ), te("click", H, () => x(c, null)), te("click", Y, () => {
        const A = n(c);
        x(c, null), o()(A);
      }), k(E, P);
    };
    ne(M, (E) => {
      n(c) && E(y);
    });
  }
  q(() => {
    ue(h, "aria-checked", t.stacking.on), S = Be(g, 1, "switch", null, S, { on: t.stacking.on });
  }), te("click", h, () => u({ on: !t.stacking.on })), k(e, v), Et();
}
Ct(["click"]);
const tn = 4, qa = 220, bu = 380, vo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, wi = 384, vg = 0.9;
function gg(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= wi ? !1 : Math.max(t, r) * a >= wi * vg;
}
const pg = 3;
function _u(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (vo[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function To(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Bl = 28, pl = 34, mg = 24, go = 28, wu = 14, yi = 6, bg = 2, _g = 0.375, wg = 0.95, yg = 2e-3, xg = 0.01, kg = 0.12, Sg = 960, Mg = 0.02, Eg = 800, Tg = 640, Ag = 1.5, Rg = 3, ql = 8;
function xr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + ql && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const xi = 2 ** 20;
function Pg(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? xr(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const h = Math.round(To(e[v]) * xi) / xi, g = s ? xr(e, v, s) : u;
    l[v - t + 1] = l[v - t] + h, i[v - t + 1] = i[v - t] + h * _u(a, e[v]), c[v - t + 1] = c[v - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, h) => c[h - t] - c[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, h) => l[h - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, h) {
      const g = d(v + 1, h), S = o ? (go + tn) * d(v, h) + wu * g : (Bl - tn) * g;
      return (r - tn * (h - v - 1) - S + i[h - t] - i[v - t]) / (l[h - t] - l[v - t]);
    }
  };
}
function zg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let b = e, w; b < t; b = w) {
    for (w = b + 1; w < t && !l(w); ) w++;
    (s || !l(b) || o(b, w) < r * wg) && u.fill(1, b - e, w - e);
  }
  const d = (b) => b === e || b === t || l(b) || u[b - e] === 1, v = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let b = e + 1; b <= t; b++) {
    if (!d(b)) continue;
    const w = b === t ? a : l(b), M = u[b - 1 - e];
    for (let y = b - 1; y >= e && !(u[y - e] !== M || M && !s && i(y + 1, b)); y--) {
      if (!d(y)) continue;
      const E = o(y, b);
      let P = Math.log(E / r) ** 2;
      if (E < r && P >= v[b - e]) break;
      let z = 0;
      if (E > r) {
        const F = yg + (w ? xg : kg) * (1 - r / E);
        b === t && !a ? P = 0 : !s && F < P && ([P, z] = [F, 1]);
      }
      s && !l(y) && i(y + 1, b) && (P += Mg);
      const L = v[y - e] + P;
      L < v[b - e] && (v[b - e] = L, h[b - e] = y, g[b - e] = z);
    }
  }
  const S = [];
  for (let b = t; b > e; b = S[0].from) {
    const w = h[b - e];
    S.unshift({ from: w, to: b, height: o(w, b), short: g[b - e] === 1 });
  }
  return S;
}
function Cg(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - ql, d = Pg(e, t, r, o, l, i), v = r <= Tg && c >= bu, h = v ? r * Ag : c / (1 + _g * c / r), g = v ? r * Rg : Eg, S = r <= Sg;
  let b = t, w = t;
  for (; b < u; ) {
    for (; w < u && d.wide(b, w) * h < r * yi; ) w++;
    const M = d.wide(b, w) * h < r * yi;
    if (M && !a) break;
    const y = zg(b, w, h, M, S, d);
    M || (y.length = Math.max(1, y.length - bg));
    for (const E of y) {
      const P = E.short || E.height > g;
      s(E.from, E.to, Math.round(P ? h : E.height), P), b = E.to;
    }
  }
  return b;
}
function $s(e, t, r, a, s, o, l = null, i = !1, c = qa) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Cg(t, r, a, s, (h, g, S, b = !1) => {
    const w = [];
    for (let y = h; l && y < g; y++) {
      const E = xr(t, y, l), P = y > 0 ? xr(t, y - 1, l) : void 0;
      E !== P && w.push({ at: y, day: E, month: P === void 0 || E?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const M = w.length && !i ? pl + (h > 0 ? mg : 0) : 0;
    e.push({ top: d + M, height: S, from: h, to: g, lead: M, loose: b, days: w, beside: i }), d += M + S + tn;
  }, o, l, i, c);
}
function Mr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += go + tn + (l > e.from ? wu : 0) : l > e.from && (o += Bl - tn));
    const i = _u(a, t[l]), c = Math.round(To(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Ho(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Mr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - tn - go;
    return { ...o, beside: !0, leads: l === 0, x: i, w: go, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - Bl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - pl, height: pl };
  });
}
function Og(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function vs(e, t) {
  return vo[e] ? Og(t, vo[e].steps.length) : [];
}
function Hl(e, t, r, a) {
  const { steps: s, lean: o } = vo[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (h) => ({ y: -h - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + pg * (u + 1) / t) };
  });
}
function Yo(e, t, r, a, s) {
  const o = wn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Mr(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function wn(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const Da = [95, 125, 165, qa, 290, bu], Yl = Da.flatMap((e, t) => t ? [Math.round(Math.sqrt(Da[t - 1] * e)), e] : [e]);
function Ra(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Yl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const ys = Da[0], Ul = Da[Da.length - 1], yu = "photos.zoom";
function ms(e, t, r = Da) {
  const a = Ra(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function xu(e) {
  return 100 * Math.log(e / ys) / Math.log(Ul / ys);
}
function ku(e) {
  return Math.round(ys * (Ul / ys) ** (e / 100));
}
function Lg() {
  const e = Number(localStorage.getItem(yu));
  return e >= ys && e <= Ul ? e : qa;
}
function Ng(e) {
  return localStorage.setItem(yu, String(e)), e;
}
var Ig = /* @__PURE__ */ R('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Dg = /* @__PURE__ */ R('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ki(e, t) {
  Mt(t, !0);
  const r = (v, h = zt, g = zt, S = zt, b = zt, w = zt, M = zt, y = zt, E = zt) => {
    const P = /* @__PURE__ */ U(() => ms(t.size, h()));
    var z = Ig(), L = f(z), F = f(L);
    q(() => {
      ue(z, "title", S()), ue(z, "aria-label", g()), ue(z, "aria-disabled", n(P) === null), ue(F, "x", b()), ue(F, "y", w()), ue(F, "width", M()), ue(F, "height", y()), ue(F, "rx", E());
    }), te("click", z, () => n(P) !== null && t.onzoom(n(P))), k(v, z);
  }, a = /* @__PURE__ */ U(() => xu(t.size));
  function s(v) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!h) return;
    v.preventDefault();
    const g = ms(t.size, h, Yl);
    g !== null && t.onzoom(g);
  }
  var o = Dg(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (v) => {
      c = Lt(i, "", c, { "--at": n(a) / 100 }), ue(u, "aria-valuetext", `${v ?? ""} pixels tall`), wr(u, n(a));
    },
    [() => Ra(t.size)]
  ), te("keydown", u, s), te("input", u, (v) => t.onzoom(ku(v.currentTarget.valueAsNumber))), k(e, o), Et();
}
Ct(["click", "keydown", "input"]);
var Fg = /* @__PURE__ */ R('<span class="badge"> </span>'), jg = /* @__PURE__ */ R("Filters<!>", 1), Bg = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), qg = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Hg = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Yg = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ug = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Wg = /* @__PURE__ */ R("<div><!> <!></div>"), Kg = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Gg = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Vg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Xg = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Zg = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Jg = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Qg = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), $g = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><!></div>'), ep = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), tp = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), np = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), rp = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ap = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), sp = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function op(e, t) {
  Mt(t, !0);
  const r = ($, ge = zt, Ye) => {
    let Ze = /* @__PURE__ */ Ss(() => wl(Ye?.(), !1));
    var nt = Bg();
    let Ce;
    var Fe = f(nt);
    {
      var qe = (vt) => {
        var ft = Jt();
        q(() => B(ft, n(Te))), k(vt, ft);
      }, Ue = (vt) => {
        var ft = Jt("Style");
        k(vt, ft);
      }, it = (vt) => {
        var ft = jg(), Nt = p(Ge(ft));
        {
          var Ft = (xt) => {
            var Wt = Fg(), me = f(Wt);
            q(() => B(me, n(ke))), k(xt, Wt);
          };
          ne(Nt, (xt) => {
            n(ke) && xt(Ft);
          });
        }
        k(vt, ft);
      }, ht = (vt) => {
        var ft = Jt();
        q(() => B(ft, i().on ? "Stacks" : "Stacks off")), k(vt, ft);
      };
      ne(Fe, (vt) => {
        ge() === "sort" ? vt(qe) : ge() === "mix" ? vt(Ue, 1) : ge() === "filters" ? vt(it, 2) : vt(ht, -1);
      });
    }
    q(() => {
      Ce = Be(nt, 1, "menu svelte-zne36e", null, Ce, { open: n(X) === ge(), on: n(Ze) }), ue(nt, "aria-expanded", n(X) === ge());
    }), te("click", nt, (vt) => Le(ge(), vt)), k($, nt);
  };
  let a = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), u = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), v = se(t, "loading", 3, !1), h = se(t, "day", 3, null), g = se(t, "selecting", 3, !1), S = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = se(t, "onfilter", 3, () => {
  }), w = se(t, "onsort", 3, () => {
  }), M = se(t, "mixes", 3, null), y = se(t, "mix", 19, () => ({})), E = se(t, "onmix", 3, () => {
  }), P = se(t, "ondates", 3, () => {
  }), z = se(t, "onstack", 3, () => {
  }), L = se(t, "onzoom", 3, () => {
  }), F = se(t, "onclear", 3, () => {
  }), H = se(t, "onday", 3, () => {
  }), Y = se(t, "onleaveday", 3, () => {
  }), A = se(t, "onselecting", 3, () => {
  }), N = se(t, "oncopy", 3, () => {
  }), D = se(t, "ondeselect", 3, () => {
  }), V = se(t, "onstackthese", 3, null), j = se(t, "fixing", 3, !1), fe = se(t, "ontriage", 3, () => {
  }), Q = se(t, "onsignout", 3, null), X = /* @__PURE__ */ ae(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), K = /* @__PURE__ */ ae(null), we = /* @__PURE__ */ ae(0), de = /* @__PURE__ */ ae(null);
  const he = /* @__PURE__ */ U(() => u() ?? c()), ce = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), re = /* @__PURE__ */ U(() => du(a(), s())), ye = /* @__PURE__ */ U(() => a()?.sorts ?? []), Te = /* @__PURE__ */ U(() => n(ye).find(($) => $.value === o())?.label ?? o()), ke = /* @__PURE__ */ U(() => Object.values(s()).reduce(($, ge) => $ + ge.length, 0)), Me = /* @__PURE__ */ U(() => fu(n(re), s()));
  function Oe($) {
    b()($.dimension, s()[$.dimension].filter((ge) => ge !== $.value));
  }
  let He = /* @__PURE__ */ ae(!1);
  const ve = /* @__PURE__ */ U(() => n(X) === "filters" ? n(He) : n(Me).length > 0), Se = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Z = /* @__PURE__ */ U(() => Math.min(Se[n(X)] ?? 0, n(we))), le = /* @__PURE__ */ U(() => Math.max(0, Math.min((n(de)?.offsetLeft ?? 0) - 13, n(we) - n(Z))));
  function Le($, ge) {
    x(de, ge.currentTarget, !0), x(He, n(Me).length > 0), x(X, n(X) === $ ? "" : $, !0);
  }
  function We() {
    x(X, ""), n(de)?.focus({ preventScroll: !0 });
  }
  function Ke($) {
    $.key === "Escape" && n(X) && We();
  }
  function Ne($) {
    n(X) && !$.target.closest(".popover, [aria-haspopup]") && x(X, "");
  }
  function Qe($) {
    n(X) && !$.target.closest(".popover, [aria-haspopup]") && x(X, "");
  }
  Pt(() => {
    h()?.day, x(X, "");
  }), vn(() => {
    const $ = new ResizeObserver(([ge]) => {
      const Ye = Math.round(ge.borderBoxSize?.[0]?.blockSize ?? ge.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ye + "px");
    });
    return $.observe(n(K)), () => {
      $.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var st = sp();
  At("keydown", Qt, Ke), At("pointerdown", Qt, Ne), At("focusin", Qt, Qe);
  var $e = Ge(st), dt = f($e), yt = f(dt);
  let Ie;
  var Je = f(yt), at = f(Je), tt = f(at), Ve = p(at, 2), De = f(Ve), gt = p(Ve, 2);
  {
    var Ot = ($) => {
      var ge = qg(), Ye = p(Ge(ge), 2), Ze = f(Ye), nt = p(Ye, 2), Ce = f(nt);
      q(
        (Fe) => {
          B(Ze, Fe), B(Ce, n(ce) === 1 ? "stack" : "stacks");
        },
        [() => pt(n(ce))]
      ), k($, ge);
    };
    ne(gt, ($) => {
      n(ce) && $(Ot);
    });
  }
  nn(yt, ($) => rn?.($));
  var Ht = p(dt, 2), ee = f(Ht);
  let ie;
  var Pe = f(ee);
  {
    var Ae = ($) => {
      var ge = Hg(), Ye = Ge(ge), Ze = f(Ye), nt = p(Ye, 2), Ce = f(nt), Fe = p(Ce, 2), qe = f(Fe), Ue = p(Fe, 2), it = p(nt, 2), ht = f(it);
      r(ht, () => "stacks", () => !i().on);
      var vt = p(ht, 2);
      ki(vt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return L();
        }
      });
      var ft = p(vt, 2);
      gl(ft, {}), q(
        (Nt, Ft, xt) => {
          ue(Ce, "title", Nt), Ce.disabled = !h().previous, B(qe, Ft), ue(Ue, "title", xt), Ue.disabled = !h().next;
        },
        [
          () => h().previous ? Sr(h().previous) : "No earlier photos",
          () => Sr(h().day),
          () => h().next ? Sr(h().next) : "No later photos"
        ]
      ), te("click", Ze, () => Y()()), te("click", Ce, () => H()(h().previous)), te("click", Ue, () => H()(h().next)), k($, ge);
    }, rt = ($) => {
      var ge = Kg(), Ye = Ge(ge), Ze = f(Ye);
      r(Ze, () => "sort");
      var nt = p(Ze, 2);
      {
        var Ce = (me) => {
          {
            let je = /* @__PURE__ */ U(() => gu(y()));
            r(me, () => "mix", () => n(je));
          }
        };
        ne(nt, (me) => {
          M() && me(Ce);
        });
      }
      var Fe = p(nt, 2);
      r(Fe, () => "filters", () => n(ke) > 0);
      var qe = p(Fe, 2);
      r(qe, () => "stacks", () => !i().on);
      var Ue = p(qe, 2);
      let it;
      var ht = p(Ue, 2);
      {
        var vt = (me) => {
          var je = Wg();
          let Xe;
          var _t = f(je);
          mt(_t, 17, () => n(Me), (jt) => jt.dimension + " " + jt.value, (jt, Bt) => {
            var mn = Yg(), fr = f(mn), nr = f(fr);
            q(() => {
              ue(mn, "title", `${n(Bt).title ?? ""}: ${n(Bt).label ?? ""}`), ue(mn, "aria-label", `Remove ${n(Bt).title ?? ""}: ${n(Bt).label ?? ""}`), B(nr, n(Bt).label);
            }), te("click", mn, () => Oe(n(Bt))), k(jt, mn);
          });
          var Gt = p(_t, 2);
          {
            var Kt = (jt) => {
              var Bt = Ug();
              te("click", Bt, () => F()()), k(jt, Bt);
            };
            ne(Gt, (jt) => {
              n(Me).length > 1 && jt(Kt);
            });
          }
          q(() => Xe = Be(je, 1, "chips svelte-zne36e", null, Xe, { waiting: !n(ve) })), k(me, je);
        };
        ne(ht, (me) => {
          (n(Me).length || n(ve)) && me(vt);
        });
      }
      var ft = p(Ye, 2), Nt = f(ft);
      ki(Nt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return L();
        }
      });
      var Ft = p(Nt, 2);
      gl(Ft, {});
      var xt = p(Ft, 2);
      let Wt;
      q(() => {
        it = Be(Ue, 1, "menu svelte-zne36e", null, it, { on: g() }), ue(Ue, "aria-checked", g()), Wt = Be(xt, 1, "menu round svelte-zne36e", null, Wt, { open: n(X) === "more" }), ue(xt, "aria-expanded", n(X) === "more");
      }), te("click", Ue, () => A()(!g())), te("click", xt, (me) => Le("more", me)), k($, ge);
    };
    ne(Pe, ($) => {
      h() ? $(Ae) : $(rt, -1);
    });
  }
  nn(ee, ($) => rn?.($));
  var lt = p(ee, 2);
  {
    var et = ($) => {
      ls($, {
        label: "Sort",
        get left() {
          return n(le);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          var Ze = Zg(), nt = Ge(Ze);
          mt(nt, 23, () => n(ye), (qe) => qe.value, (qe, Ue, it) => {
            var ht = Gg();
            let vt;
            var ft = f(ht), Nt = f(ft);
            q(() => {
              vt = Be(ht, 1, "item svelte-zne36e", null, vt, {
                pair: n(it) > 0 && n(it) % 2 === 0,
                on: n(Ue).value === o()
              }), ue(ht, "aria-checked", n(Ue).value === o()), ue(ht, "data-current", n(Ue).value === o()), B(Nt, n(Ue).label);
            }), te("click", ht, () => {
              w()(n(Ue).value), We();
            }), k(qe, ht);
          });
          var Ce = p(nt, 2);
          {
            var Fe = (qe) => {
              var Ue = Xg(), it = p(f(Ue), 2);
              mt(it, 21, () => Cl, (ht) => ht.value, (ht, vt) => {
                var ft = Vg();
                let Nt;
                var Ft = f(ft);
                q(() => {
                  Nt = Be(ft, 1, "segment", null, Nt, { on: n(vt).value === l() }), ue(ft, "aria-checked", n(vt).value === l()), B(Ft, n(vt).label);
                }), te("click", ft, () => P()(n(vt).value)), k(ht, ft);
              }), k(qe, Ue);
            };
            ne(Ce, (qe) => {
              l() !== null && qe(Fe);
            });
          }
          k(ge, Ze);
        },
        $$slots: { default: !0 }
      });
    }, W = ($) => {
      ls($, {
        label: "Style",
        get left() {
          return n(le);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          pu(ge, {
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
    }, be = ($) => {
      ls($, {
        label: "Filters",
        get left() {
          return n(le);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          hu(ge, {
            get dimensions() {
              return n(re);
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
    }, ze = ($) => {
      ls($, {
        label: "Stacks",
        get left() {
          return n(le);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          {
            let Ze = /* @__PURE__ */ U(() => a()?.stacking), nt = /* @__PURE__ */ U(() => !v() && c() !== null && c() === u());
            mu(ge, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ze);
              },
              get selected() {
                return S();
              },
              get none() {
                return n(nt);
              },
              get onstack() {
                return z();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, oe = ($) => {
      ls($, {
        label: "More",
        get left() {
          return n(le);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          var Ze = $g(), nt = f(Ze);
          {
            var Ce = (qe) => {
              var Ue = Jg();
              te("click", Ue, () => Q()()), k(qe, Ue);
            }, Fe = (qe) => {
              var Ue = Qg(), it = Ge(Ue), ht = p(it, 2), vt = p(ht, 2);
              te("click", it, () => location.assign("/add")), te("click", ht, () => location.assign("/people")), te("click", vt, () => fe()()), k(qe, Ue);
            };
            ne(nt, (qe) => {
              Q() ? qe(Ce) : qe(Fe, -1);
            });
          }
          k(ge, Ze);
        },
        $$slots: { default: !0 }
      });
    };
    ne(lt, ($) => {
      n(X) === "sort" ? $(et) : n(X) === "mix" && M() ? $(W, 1) : n(X) === "filters" ? $(be, 2) : n(X) === "stacks" ? $(ze, 3) : n(X) === "more" && $(oe, 4);
    });
  }
  yn($e, ($) => x(K, $), () => n(K));
  var pe = p($e, 2);
  {
    var xe = ($) => {
      var ge = ap(), Ye = f(ge);
      {
        var Ze = (Ce) => {
          var Fe = np(), qe = Ge(Fe), Ue = f(qe), it = f(Ue), ht = p(Ue, 2), vt = f(ht), ft = p(ht, 2);
          {
            var Nt = (je) => {
              var Xe = ep(), _t = p(Ge(Xe), 2), Gt = f(_t), Kt = p(_t, 2), jt = f(Kt);
              q(
                (Bt) => {
                  B(Gt, Bt), B(jt, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(S().stacks)]
              ), k(je, Xe);
            };
            ne(ft, (je) => {
              S().stacks && je(Nt);
            });
          }
          var Ft = p(qe, 2);
          {
            var xt = (je) => {
              var Xe = tp();
              q(() => Xe.disabled = j()), te("click", Xe, () => V()()), k(je, Xe);
            };
            ne(Ft, (je) => {
              V() && je(xt);
            });
          }
          var Wt = p(Ft, 2), me = p(Wt, 2);
          q(
            (je) => {
              B(it, je), B(vt, S().photos === 1 ? "photo" : "photos");
            },
            [() => pt(S().photos)]
          ), te("click", Wt, () => N()()), te("click", me, () => D()()), k(Ce, Fe);
        }, nt = (Ce) => {
          var Fe = rp(), qe = p(Ge(Fe), 2);
          te("click", qe, () => A()(!1)), k(Ce, Fe);
        };
        ne(Ye, (Ce) => {
          S().photos ? Ce(Ze) : Ce(nt, -1);
        });
      }
      nn(ge, (Ce) => rn?.(Ce)), tr(1, ge, () => uo, () => ({ duration: 180 })), tr(2, ge, () => uo, () => ({ duration: 120 })), k($, ge);
    };
    ne(pe, ($) => {
      g() && !h() && $(xe);
    });
  }
  q(
    ($) => {
      Ie = Be(yt, 1, "glass lifts tally svelte-zne36e", null, Ie, { paired: i().on, loading: v() }), ue(yt, "aria-busy", v()), B(tt, $), B(De, n(he) === 1 ? "photo" : "photos"), ie = Be(ee, 1, "glass lifts bar svelte-zne36e", null, ie, { chipped: n(ve) });
    },
    [() => n(he) === null ? "…" : pt(n(he))]
  ), Yr(Ht, "clientWidth", ($) => x(we, $)), k(e, st), Et();
}
Ct(["click"]);
function lp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function ip(e, { delay: t = 0, duration: r = 400, easing: a = lp, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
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
    delay: t,
    duration: r,
    easing: a,
    css: (M) => `overflow: hidden;opacity: ${Math.min(M * 20, 1) * l};${i}: ${M * c}px;padding-${u[0]}: ${M * v}px;padding-${u[1]}: ${M * h}px;margin-${u[0]}: ${M * g}px;margin-${u[1]}: ${M * S}px;border-${u[0]}-width: ${M * b}px;border-${u[1]}-width: ${M * w}px;min-${i}: 0`
  };
}
var cp = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function xs(e, t) {
  const r = {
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
  var a = cp(), s = f(a);
  q(() => ue(s, "d", r[t.name])), k(e, a);
}
var up = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><!></div>');
function is(e, t) {
  Mt(t, !0);
  let r = se(t, "slim", 3, !1), a = /* @__PURE__ */ ae(null);
  vn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const h = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = up();
  let l;
  var i = f(o);
  As(i, () => t.children), yn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), q(() => {
    l = Be(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ue(o, "aria-label", t.label);
  }), te("keydown", o, function(...c) {
    Nl?.apply(this, c);
  }), tr(1, o, () => s, () => ({ duration: 240 })), tr(2, o, () => s, () => ({ duration: 120 })), k(e, o), Et();
}
Ct(["keydown"]);
var dp = /* @__PURE__ */ R('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function fp(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ae(!1);
  const a = /* @__PURE__ */ U(() => xu(t.size) / 100);
  function s(b) {
    const w = ms(t.size, b);
    w !== null && t.onzoom(w);
  }
  function o(b) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    w && (b.preventDefault(), b.stopPropagation(), s(w));
  }
  var l = dp();
  let i, c;
  var u = f(l), d = f(u);
  xs(d, { name: "smaller" });
  var v = p(u, 2), h = p(f(v), 4), g = p(v, 2), S = f(g);
  xs(S, { name: "larger" }), q(
    (b, w) => {
      i = Be(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Lt(l, "", c, { "--at": n(a) }), u.disabled = b, ue(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), wr(h, n(a) * 100), g.disabled = w;
    },
    [
      () => ms(t.size, -1) === null,
      () => ms(t.size, 1) === null
    ]
  ), te("click", u, () => s(-1)), te("input", h, (b) => t.onzoom(ku(b.currentTarget.valueAsNumber))), te("keydown", h, o), te("pointerdown", h, () => x(r, !0)), te("pointerup", h, () => x(r, !1)), At("pointercancel", h, () => x(r, !1)), te("change", h, () => x(r, !1)), te("click", g, () => s(1)), k(e, l), Et();
}
Ct([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wa = (e, t = zt, r = zt, a = zt, s) => {
  let o = /* @__PURE__ */ Ss(() => wl(s?.(), !1));
  var l = gp(), i = f(l);
  xs(i, {
    get name() {
      return t();
    }
  }), q(() => {
    ue(l, "aria-label", r()), l.disabled = n(o);
  }), te("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, Si = (e, t = zt, r = zt, a = zt, s = zt) => {
  var o = bp();
  mt(o, 21, r, (l) => l.value, (l, i) => {
    var c = mp();
    let u;
    var d = f(c);
    q(() => {
      u = Be(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ue(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), te("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => ue(o, "aria-label", t())), k(e, o);
};
var hp = /* @__PURE__ */ R('<span class="badge svelte-cmxzsd"> </span>'), vp = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <!></button>'), gp = /* @__PURE__ */ R('<button class="tool svelte-cmxzsd"><!></button>'), pp = /* @__PURE__ */ R("<!> <!> <!>", 1), mp = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), bp = /* @__PURE__ */ R('<div class="segments" role="radiogroup" data-row=""></div>'), _p = /* @__PURE__ */ R('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), wp = /* @__PURE__ */ R('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), yp = /* @__PURE__ */ R('<div class="chips svelte-cmxzsd"></div>'), xp = /* @__PURE__ */ R('<small class="svelte-cmxzsd"> </small>'), kp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Sp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd">Tap photos</strong>'), Mp = /* @__PURE__ */ R('<button class="word go svelte-cmxzsd">Stack</button>'), Ep = /* @__PURE__ */ R('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Tp = /* @__PURE__ */ R('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Ap = /* @__PURE__ */ R("<!> <!> <!> <!>", 1), Rp = /* @__PURE__ */ R("<!> <!> <!> <!> <!>", 1), Pp = /* @__PURE__ */ R('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), zp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Cp = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Op = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><!></section>'), Lp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Np = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Ip = /* @__PURE__ */ R('<div class="styles svelte-cmxzsd"><!></div>'), Dp = /* @__PURE__ */ R('<div class="stacks svelte-cmxzsd"><!></div>'), Fp = /* @__PURE__ */ R('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function jp(e, t) {
  Mt(t, !0);
  const r = (oe, pe = zt, xe = zt, $ = zt, ge) => {
    let Ye = /* @__PURE__ */ Ss(() => wl(ge?.(), 0));
    var Ze = vp();
    let nt;
    var Ce = f(Ze);
    xs(Ce, {
      get name() {
        return xe();
      }
    });
    var Fe = p(Ce, 2);
    {
      var qe = (Ue) => {
        var it = hp(), ht = f(it);
        q(() => B(ht, n(Ye))), k(Ue, it);
      };
      ne(Fe, (Ue) => {
        n(Ye) && Ue(qe);
      });
    }
    q(() => {
      nt = Be(Ze, 1, "tool svelte-cmxzsd", null, nt, { on: n(Q) === pe() }), ue(Ze, "aria-label", $()), ue(Ze, "aria-expanded", n(Q) === pe());
    }), te("click", Ze, (Ue) => Le(pe(), Ue)), k(oe, Ze);
  }, a = (oe) => {
    var pe = pp(), xe = Ge(pe);
    r(xe, () => "stacks", () => "stacks", () => "Stacks");
    var $ = p(xe, 2);
    r($, () => "zoom", () => "zoom", () => "Zoom");
    var ge = p($, 2);
    wa(ge, () => n(de) === "dark" ? "sun" : "moon", () => n(de) === "dark" ? "White background" : "Black background", () => () => x(de, Dl(n(de) === "dark" ? "light" : "dark"), !0)), k(oe, pe);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), c = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), d = se(t, "tiles", 3, null), v = se(t, "stacked", 3, null), h = se(t, "loading", 3, !1), g = se(t, "day", 3, null), S = se(t, "selecting", 3, !1), b = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = se(t, "onfilter", 3, () => {
  }), M = se(t, "onsort", 3, () => {
  }), y = se(t, "mixes", 3, null), E = se(t, "mix", 19, () => ({})), P = se(t, "onmix", 3, () => {
  }), z = se(t, "ondates", 3, () => {
  }), L = se(t, "onstack", 3, () => {
  }), F = se(t, "onzoom", 3, () => {
  }), H = se(t, "onclear", 3, () => {
  }), Y = se(t, "onday", 3, () => {
  }), A = se(t, "onleaveday", 3, () => {
  }), N = se(t, "onselecting", 3, () => {
  }), D = se(t, "oncopy", 3, () => {
  }), V = se(t, "onstackthese", 3, null), j = se(t, "fixing", 3, !1), fe = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), Q = /* @__PURE__ */ ae(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), X = /* @__PURE__ */ ae(0), K = null, we = /* @__PURE__ */ ae(null), de = /* @__PURE__ */ ae(Tt(Il())), he = /* @__PURE__ */ ae(
    !1
    // the corner's icon has opened into its words
  );
  const ce = /* @__PURE__ */ U(() => d() ?? u()), re = /* @__PURE__ */ U(() => c().on ? v() ?? 0 : 0), ye = /* @__PURE__ */ U(() => du(s(), o())), Te = /* @__PURE__ */ U(() => fu(n(ye), o())), ke = /* @__PURE__ */ U(() => S() && !g()), Me = (oe, pe) => `${pt(oe)} ${oe === 1 ? pe : pe + "s"}`, Oe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, He = /* @__PURE__ */ U(() => s()?.sorts ?? []), ve = /* @__PURE__ */ U(() => n(He).flatMap((oe, pe) => pe % 2 ? [] : [
    {
      name: Oe[oe.value] ?? oe.label,
      ways: n(He).slice(pe, pe + 2)
    }
  ])), Se = /* @__PURE__ */ U(() => n(ve).find(({ ways: oe }) => oe.some((pe) => pe.value === l()))), Z = /* @__PURE__ */ U(() => n(He).find((oe) => oe.value === l())?.label ?? "");
  function le(oe) {
    w()(oe.dimension, o()[oe.dimension].filter((pe) => pe !== oe.value));
  }
  function Le(oe, pe) {
    K = pe.currentTarget;
    const { left: xe, width: $ } = K.getBoundingClientRect();
    x(X, xe + $ / 2), x(Q, n(Q) === oe ? "" : oe, !0);
  }
  function We(oe) {
    oe.key !== "Escape" || !n(Q) || (x(Q, ""), K?.focus({ preventScroll: !0 }));
  }
  function Ke() {
    n(he) && fe()(), x(he, !n(he));
  }
  Pt(() => {
    if (!n(he)) return;
    const oe = setTimeout(() => x(he, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function Ne(oe) {
    oe.target.closest(".out") || x(he, !1), !(!n(Q) || oe.target.closest(".popover, .pill")) && (oe.preventDefault(), oe.stopPropagation(), x(Q, ""));
  }
  Pt(() => {
    g()?.day, n(ke), x(Q, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", n(Q) ? "hidden" : "visible"));
  const Qe = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  vn(() => {
    const oe = document.documentElement.style, pe = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${n(we).offsetHeight}px - var(--header-top))`));
    pe.observe(n(we));
    for (const [xe, $] of Object.entries(Qe)) oe.setProperty(xe, $);
    return () => {
      pe.disconnect();
      for (const xe in Qe) oe.removeProperty(xe);
    };
  });
  var st = Fp();
  At("keydown", Qt, We), At("click", Qt, Ne, !0);
  var $e = Ge(st), dt = f($e);
  let yt;
  var Ie = f(dt), Je = p(dt, 2), at = f(Je), tt = p(Je, 2);
  {
    var Ve = (oe) => {
      var pe = _p();
      let xe;
      var $ = f(pe);
      xs($, { name: "out" }), q(() => {
        xe = Be(pe, 1, "out svelte-cmxzsd", null, xe, { open: n(he) }), ue(pe, "aria-expanded", n(he));
      }), te("click", pe, Ke), k(oe, pe);
    };
    ne(tt, (oe) => {
      fe() && !g() && oe(Ve);
    });
  }
  var De = p(tt, 2);
  {
    var gt = (oe) => {
      var pe = yp();
      mt(pe, 21, () => n(Te), (xe) => xe.dimension + " " + xe.value, (xe, $) => {
        var ge = wp(), Ye = f(ge), Ze = f(Ye);
        q(() => {
          ue(ge, "aria-label", `Remove ${n($).title ?? ""}: ${n($).label ?? ""}`), B(Ze, n($).label);
        }), te("click", ge, () => le(n($))), k(xe, ge);
      }), k(oe, pe);
    };
    ne(De, (oe) => {
      n(Te).length && !g() && oe(gt);
    });
  }
  yn($e, (oe) => x(we, oe), () => n(we));
  var Ot = p($e, 2);
  let Ht;
  var ee = f(Ot);
  {
    var ie = (oe) => {
      var pe = Tp(), xe = Ge(pe);
      wa(xe, () => "close", () => "Stop selecting", () => () => N()(!1));
      var $ = p(xe, 2), ge = f($);
      {
        var Ye = (Fe) => {
          var qe = kp(), Ue = Ge(qe), it = f(Ue), ht = p(Ue, 2);
          {
            var vt = (ft) => {
              var Nt = xp(), Ft = f(Nt);
              q((xt) => B(Ft, xt), [() => Me(b().stacks, "stack")]), k(ft, Nt);
            };
            ne(ht, (ft) => {
              b().stacks && ft(vt);
            });
          }
          q((ft) => B(it, ft), [() => Me(b().photos, "photo")]), k(Fe, qe);
        }, Ze = (Fe) => {
          var qe = Sp();
          k(Fe, qe);
        };
        ne(ge, (Fe) => {
          b().photos ? Fe(Ye) : Fe(Ze, -1);
        });
      }
      var nt = p($, 2);
      {
        var Ce = (Fe) => {
          var qe = Ep(), Ue = Ge(qe), it = p(Ue, 2);
          {
            var ht = (vt) => {
              var ft = Mp();
              q(() => ft.disabled = j()), te("click", ft, () => V()()), k(vt, ft);
            };
            ne(it, (vt) => {
              V() && vt(ht);
            });
          }
          te("click", Ue, () => D()()), k(Fe, qe);
        };
        ne(nt, (Fe) => {
          b().photos && Fe(Ce);
        });
      }
      k(oe, pe);
    }, Pe = (oe) => {
      var pe = Ap(), xe = Ge(pe);
      wa(xe, () => "close", () => "Back to all photos", () => () => A()());
      var $ = p(xe, 2);
      wa($, () => "back", () => "Previous day", () => () => Y()(g().previous), () => !g().previous);
      var ge = p($, 2);
      wa(ge, () => "next", () => "Next day", () => () => Y()(g().next), () => !g().next);
      var Ye = p(ge, 2);
      a(Ye), k(oe, pe);
    }, Ae = (oe) => {
      var pe = Rp(), xe = Ge(pe);
      r(xe, () => "filters", () => "filter", () => "Filters", () => n(Te).length);
      var $ = p(xe, 2);
      r($, () => "sort", () => "sort", () => "Sort");
      var ge = p($, 2);
      {
        var Ye = (Ce) => {
          r(Ce, () => "mix", () => "mix", () => "Style");
        };
        ne(ge, (Ce) => {
          y() && Ce(Ye);
        });
      }
      var Ze = p(ge, 2);
      a(Ze);
      var nt = p(Ze, 2);
      wa(nt, () => "select", () => "Select", () => () => N()(!0)), k(oe, pe);
    };
    ne(ee, (oe) => {
      n(ke) ? oe(ie) : g() ? oe(Pe, 1) : oe(Ae, -1);
    });
  }
  nn(Ot, (oe) => rn?.(oe));
  var rt = p(Ot, 2);
  {
    var lt = (oe) => {
      is(oe, {
        label: "Filters",
        get from() {
          return n(X);
        },
        children: (pe, xe) => {
          var $ = zp(), ge = Ge($), Ye = p(f(ge), 2);
          {
            var Ze = (Fe) => {
              var qe = Pp(), Ue = Ge(qe), it = f(Ue), ht = p(Ue, 2);
              q((vt) => B(it, vt), [
                () => n(ce) === null ? "" : Me(n(ce), "photo")
              ]), te("click", ht, () => H()()), k(Fe, qe);
            };
            ne(Ye, (Fe) => {
              n(Te).length && Fe(Ze);
            });
          }
          var nt = p(ge, 2), Ce = f(nt);
          hu(Ce, {
            get dimensions() {
              return n(ye);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), k(pe, $);
        },
        $$slots: { default: !0 }
      });
    }, et = (oe) => {
      is(oe, {
        label: "Sort",
        get from() {
          return n(X);
        },
        children: (pe, xe) => {
          var $ = Np(), ge = p(Ge($), 2), Ye = f(ge);
          mt(Ye, 21, () => n(ve), (qe) => qe.name, (qe, Ue) => {
            var it = Cp();
            let ht;
            var vt = f(it), ft = f(vt);
            q(() => {
              ht = Be(it, 1, "item svelte-cmxzsd", null, ht, { on: n(Ue) === n(Se) }), ue(it, "aria-checked", n(Ue) === n(Se)), B(ft, n(Ue).name);
            }), te("click", it, () => n(Ue) !== n(Se) && M()(n(Ue).ways[0].value)), k(qe, it);
          });
          var Ze = p(Ye, 2);
          {
            var nt = (qe) => {
              var Ue = Op(), it = f(Ue);
              Si(it, () => "Order", () => n(Se).ways, l, M), k(qe, Ue);
            };
            ne(Ze, (qe) => {
              n(Se) && qe(nt);
            });
          }
          var Ce = p(Ze, 2);
          {
            var Fe = (qe) => {
              var Ue = Lp(), it = p(f(Ue), 2);
              Si(it, () => "Dates", () => Cl, i, z), tr(3, Ue, () => ip, () => ({ duration: 200 })), k(qe, Ue);
            };
            ne(Ce, (qe) => {
              i() !== null && qe(Fe);
            });
          }
          k(pe, $);
        },
        $$slots: { default: !0 }
      });
    }, W = (oe) => {
      is(oe, {
        label: "Style",
        get from() {
          return n(X);
        },
        children: (pe, xe) => {
          var $ = Ip(), ge = f($);
          pu(ge, {
            get groups() {
              return y();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return P();
            }
          }), k(pe, $);
        },
        $$slots: { default: !0 }
      });
    }, be = (oe) => {
      is(oe, {
        label: "Stacks",
        get from() {
          return n(X);
        },
        children: (pe, xe) => {
          var $ = Dp(), ge = f($);
          {
            let Ye = /* @__PURE__ */ U(() => s()?.stacking), Ze = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            mu(ge, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ye);
              },
              get selected() {
                return b();
              },
              get none() {
                return n(Ze);
              },
              get onstack() {
                return L();
              }
            });
          }
          k(pe, $);
        },
        $$slots: { default: !0 }
      });
    }, ze = (oe) => {
      is(oe, {
        label: "Zoom",
        get from() {
          return n(X);
        },
        slim: !0,
        children: (pe, xe) => {
          fp(pe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return F();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    ne(rt, (oe) => {
      n(Q) === "filters" ? oe(lt) : n(Q) === "sort" ? oe(et, 1) : n(Q) === "mix" && y() ? oe(W, 2) : n(Q) === "stacks" ? oe(be, 3) : n(Q) === "zoom" && oe(ze, 4);
    });
  }
  q(
    (oe, pe) => {
      ue(dt, "aria-busy", h()), yt = Be(dt, 1, "svelte-cmxzsd", null, yt, { loading: h() }), B(Ie, oe), B(at, pe), Ht = Be(Ot, 1, "glass pill svelte-cmxzsd", null, Ht, { picking: n(ke) });
    },
    [
      () => g() ? Sr(g().day, "short") : n(ce) === null ? "Photos" : Me(n(ce), "photo"),
      () => [
        g() ? n(ce) !== null && Me(n(ce), "photo") : n(Z),
        n(re) > 0 && Me(n(re), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, st), Et();
}
Ct(["click"]);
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
function Hp(e, t = !1) {
  const r = String(e), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = Bp.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: qp[`${a} ${s}`] ?? o, again: !1 };
    const l = t && r.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Yp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Up(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (L) => Math.sqrt(L) * 120, easing: l = Yp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Wp(e), h = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, S = t.left + t.width * u, b = t.top + t.height * d, w = r.left + r.width * u, M = r.top + r.height * d, y = (S - w) * h, E = (b - M) * g, P = t.width / r.width, z = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(y * y + E * E)) : o,
    easing: l,
    css: (L, F) => {
      var H = F * y, Y = F * E, A = L + F * P, N = L + F * z;
      return `transform: ${c} translate(${H}px, ${Y}px) scale(${A}, ${N});`;
    }
  };
}
function Wp(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, r = 1; t !== null; )
    r *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return r;
}
function Kp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Gp(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Vp(e) {
  return { action: "remove", photos: [e.s] };
}
function Xp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Zp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Jp = 25;
function Ti(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = To(o) * r;
    s + tn + l > t && (a.push([]), s = -tn), a.at(-1).push(l), s += tn + l;
  }
  return a;
}
function Ai(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(To)));
  const o = (d) => {
    const v = Ti(e, t, d).length;
    return v * d + tn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Jp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = Ti(e, t, a), i = (d) => d.reduce((v, h) => v + h, 0) + tn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - tn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let h = c;
    return d.map((g) => {
      const S = {
        x: Math.round(h),
        y: Math.round(u + v * (a + tn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return h += g + tn, S;
    });
  });
}
function Ri(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Qp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Uo = (e) => {
  var t = $p();
  k(e, t);
};
var $p = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), e1 = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), t1 = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), n1 = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), r1 = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), a1 = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), s1 = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), o1 = /* @__PURE__ */ R("<div><!> <!></div>"), l1 = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), i1 = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), c1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), u1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), d1 = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), f1 = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function h1(e, t) {
  Mt(t, !0);
  const r = (me, je = zt, Xe = zt, _t = zt) => {
    var Gt = e1(), Kt = Ge(Gt), jt = p(Kt, 2);
    let Bt;
    q(
      (mn, fr, nr) => {
        ue(Kt, "src", mn), ue(Kt, "decoding", dn && !_t() ? "async" : "sync"), ue(jt, "src", fr), ue(jt, "decoding", n(K) >= 0 ? "sync" : "async"), Bt = Be(jt, 1, "svelte-5g1i2z", null, Bt, nr);
      },
      [
        () => Ma(je().s),
        () => ho(je().s, Math.max(Xe().w, Xe().h) * devicePixelRatio),
        () => ({ loaded: n(V).has(je().id) })
      ]
    ), At("load", jt, () => x(V, new Set(n(V)).add(je().id), !0)), k(me, Gt);
  };
  let a = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), v = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), g = se(t, "back", 3, !1), S = se(t, "forward", 3, !1), b = se(t, "onstep", 3, () => {
  }), w = se(t, "onreveal", 3, null), M = se(t, "onclose", 3, () => {
  }), y = /* @__PURE__ */ ae(Tt(document.documentElement.clientWidth)), E = /* @__PURE__ */ ae(Tt(document.documentElement.clientHeight));
  const P = 84, z = 44, L = /* @__PURE__ */ U(() => n(y) < 640), F = /* @__PURE__ */ U(() => n(L) ? 64 : 28), H = /* @__PURE__ */ U(() => n(L) ? 12 : 72), Y = /* @__PURE__ */ U(() => a().length > 1), A = /* @__PURE__ */ U(() => n(Y) ? `${a().length} photos in this stack` : "One photo"), N = /* @__PURE__ */ U(() => a().findIndex((me) => me.id === s()));
  let D = /* @__PURE__ */ ae(null), V = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set()));
  const j = /* @__PURE__ */ U(() => Math.max(0, n(y) - n(H) * 2)), fe = /* @__PURE__ */ U(() => Math.max(0, n(E) - n(F) - P)), Q = /* @__PURE__ */ U(() => Ai(a(), n(j), n(fe)));
  let X = /* @__PURE__ */ ae(null);
  const K = /* @__PURE__ */ U(() => Qp(a(), n(X))), we = /* @__PURE__ */ U(() => n(Q).map((me, je) => je === n(K) ? Ai([a()[je]], n(j), n(fe))[0] : me)), de = /* @__PURE__ */ U(() => n(K) >= 0 ? `${n(K) + 1} of ${a().length}` : `${a().length} photos`), he = /* @__PURE__ */ U(() => a()[n(K) >= 0 ? n(K) : Math.max(0, n(N))]);
  function ce(me, je, Xe) {
    const _t = me.id === s() || Xe === n(K) ? o() : l().get(me.id);
    return _t ? Ri(
      {
        x: _t.left - n(H),
        y: _t.top - n(ye) - n(F),
        w: _t.width,
        h: _t.height
      },
      je
    ) : null;
  }
  let re = window.scrollY, ye = /* @__PURE__ */ ae(0);
  Pt(() => {
    o(), re = window.scrollY;
  });
  let Te = /* @__PURE__ */ ae(null);
  const ke = /* @__PURE__ */ U(() => n(he)?.id);
  Pt(() => {
    const me = n(ke);
    let je = !0;
    const Xe = setTimeout(
      async () => {
        const _t = await i()(me);
        je && x(Te, _t, !0);
      },
      90
    );
    return () => {
      je = !1, clearTimeout(Xe);
    };
  });
  const Me = 220, Oe = 110, He = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ve = /* @__PURE__ */ ae(null), Se = null, Z = 0;
  const le = (me) => n(D)?.querySelectorAll(".frame")[me];
  function Le() {
    Se?.cancel(), Se = null, x(ve, null);
  }
  async function We(me, je) {
    const Xe = n(D).querySelector(".frames").getBoundingClientRect(), _t = le(me).getBoundingClientRect();
    if (Le(), x(X, je, !0), He() || (x(ve, a()[me].id, !0), await Hr(), !n(
      D
      // closed meanwhile
    ))) return;
    const Gt = {
      x: _t.left - Xe.left,
      y: _t.top - Xe.top,
      w: _t.width,
      h: _t.height
    }, Kt = le(me)?.animate({ transform: [Ri(Gt, n(we)[me]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Le();
    Se = Kt, Kt.onfinish = () => Se === Kt && Le();
  }
  let Ke = !1;
  function Ne(me, je) {
    n(at) || (Ke = je, We(me, { id: a()[me].id, at: me }), n(D).focus({ preventScroll: !0 }));
  }
  async function Qe() {
    const me = n(K);
    await We(me, null), Ke && n(D) && le(me)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function st(me) {
    const je = n(K) + me;
    je < 0 || je >= a().length || (Le(), x(X, { id: a()[je].id, at: je }, !0));
  }
  Pt(() => {
    n(K), a().length < 2 && x(X, null), Hr().then(() => {
      document.activeElement === document.body && n(D)?.focus({ preventScroll: !0 });
    });
  });
  const $e = 1600;
  let dt = /* @__PURE__ */ ae(!1), yt = 0;
  function Ie() {
    x(dt, !1), clearTimeout(yt), yt = setTimeout(() => x(dt, !0), $e);
  }
  const Je = 220;
  let at = /* @__PURE__ */ ae(!1), tt = 0;
  function Ve() {
    n(at) || (Le(), x(ye, window.scrollY - re), x(at, !0), tt = setTimeout(M(), Je));
  }
  function De(me, je = !1) {
    if (n(at)) return;
    if (n(K) < 0) {
      b()(me, je);
      return;
    }
    const Xe = performance.now();
    je && Xe - Z < Oe || (Z = Xe, st(me));
  }
  function gt(me) {
    const je = [...n(D).querySelectorAll("button:not(:disabled)")].filter((Gt) => Gt.checkVisibility({ visibilityProperty: !0 })), Xe = je.indexOf(document.activeElement), _t = Xe >= 0 || document.activeElement === n(D);
    (me.shiftKey ? Xe > 0 : _t && Xe < je.length - 1) || (me.preventDefault(), je.at(me.shiftKey ? -1 : 0)?.focus());
  }
  function Ot(me) {
    if (!(me.altKey || me.ctrlKey || me.metaKey)) {
      if (me.key === "Tab") {
        gt(me);
        return;
      }
      if (me.key === "Escape") {
        n(K) >= 0 && !n(at) ? Qe() : Ve();
        return;
      }
      if ((me.key === "Enter" || me.key === " ") && me.target === n(D)) {
        if (me.preventDefault(), me.repeat || !n(Y)) return;
        n(K) >= 0 ? Qe() : Ne(Math.max(0, n(N)), !1);
        return;
      }
      me.key !== "ArrowLeft" && me.key !== "ArrowRight" || (me.preventDefault(), De(me.key === "ArrowLeft" ? -1 : 1, me.repeat));
    }
  }
  function Ht(me) {
    me.button !== 0 || !n(D).contains(me.target) || me.target.closest(".frame, .lane, .actions") || Ve();
  }
  vn(() => (n(D)?.focus(), Ie(), () => {
    Se?.cancel(), clearTimeout(yt), clearTimeout(tt);
  }));
  var ee = f1();
  At("keydown", Qt, Ot), At("pointerdown", Qt, Ht), At("pointermove", Qt, Ie);
  let ie;
  Lt(ee, "", {}, { "--leave": "220ms" });
  var Pe = f(ee);
  let Ae, rt;
  mt(Pe, 31, a, (me) => me.id, (me, je, Xe) => {
    var _t = o1();
    let Gt, Kt;
    var jt = f(_t);
    {
      var Bt = (bn) => {
        var an = t1(), Kn = f(an);
        r(Kn, () => n(je), () => n(we)[n(Xe)], () => n(Xe) === n(N)), q(() => ue(an, "aria-label", n(Xe) === n(K) ? "Back to the whole stack" : `Enlarge photo ${n(Xe) + 1} of ${a().length}${n(Xe) === n(N) ? ", the cover" : ""}`)), te("click", an, (_n) => n(Xe) === n(K) ? Qe() : Ne(n(Xe), _n.detail === 0)), k(bn, an);
      }, mn = (bn) => {
        var an = n1(), Kn = f(an);
        r(Kn, () => n(je), () => n(we)[n(Xe)], () => !0), k(bn, an);
      };
      ne(jt, (bn) => {
        n(Y) ? bn(Bt) : bn(mn, -1);
      });
    }
    var fr = p(jt, 2);
    {
      var nr = (bn) => {
        var an = s1();
        let Kn;
        var _n = f(an);
        {
          var hr = (Re) => {
            var xn = r1(), Gn = f(xn);
            Uo(Gn), k(Re, xn);
          }, Ur = (Re) => {
            var xn = a1(), Gn = f(xn);
            Uo(Gn), te("click", xn, () => d()("cover", n(je))), k(Re, xn);
          };
          ne(_n, (Re) => {
            n(Xe) === n(N) ? Re(hr) : Re(Ur, -1);
          });
        }
        var Pr = p(_n, 2);
        q(() => Kn = Be(an, 1, "tools svelte-5g1i2z", null, Kn, {
          small: n(we)[n(Xe)].w < 264,
          tiny: n(we)[n(Xe)].w < 130
        })), te("click", Pr, () => d()("remove", n(je))), k(bn, an);
      };
      ne(fr, (bn) => {
        n(Y) && u() && bn(nr);
      });
    }
    q(
      (bn, an) => {
        Gt = Be(_t, 1, "frame svelte-5g1i2z", null, Gt, bn), Kt = Lt(_t, "", Kt, an);
      },
      [
        () => ({
          cover: n(Xe) === n(N),
          large: n(Xe) === n(K),
          top: n(je).id === n(ve),
          flies: n(Xe) === n(N) || l().has(n(je).id) || n(at) && n(Xe) === n(K)
        }),
        () => ({
          left: `${n(we)[n(Xe)].x ?? ""}px`,
          top: `${n(we)[n(Xe)].y ?? ""}px`,
          width: `${n(we)[n(Xe)].w ?? ""}px`,
          height: `${n(we)[n(Xe)].h ?? ""}px`,
          "--flight": ce(n(je), n(we)[n(Xe)], n(Xe))
        })
      ]
    ), hf(_t, () => Up, () => ({ duration: n(K) >= 0 || He() ? 0 : 220 })), k(me, _t);
  });
  var lt = p(Pe, 2);
  let et;
  var W = f(lt);
  {
    var be = (me) => {
      var je = l1(), Xe = f(je);
      q(() => B(Xe, n(de))), k(me, je);
    };
    ne(W, (me) => {
      n(Y) && me(be);
    });
  }
  var ze = p(W, 2), oe = f(ze), pe = p(ze, 2);
  {
    var xe = (me) => {
      var je = i1(), Xe = Ge(je);
      let _t;
      var Gt = f(Xe);
      Uo(Gt);
      var Kt = p(Gt, 1, !0), jt = p(Xe, 2), Bt = f(jt);
      q(() => {
        _t = Be(Xe, 1, "crown svelte-5g1i2z", null, _t, { on: n(K) === n(N) }), ue(Xe, "aria-disabled", n(K) === n(N)), B(Kt, n(K) === n(N) ? "Cover" : "Make cover"), B(Bt, n(L) ? "Take out" : "Take out of stack");
      }), te("click", Xe, () => n(K) !== n(N) && d()("cover", n(he))), te("click", jt, () => d()("remove", n(he))), k(me, je);
    }, $ = (me) => {
      var je = c1(), Xe = p(f(je)), _t = f(Xe);
      q(
        (Gt) => {
          je.disabled = !n(Te)?.day, B(_t, Gt);
        },
        [() => n(Te)?.day ? pt(n(Te).count) : ""]
      ), te("click", je, () => c()(s())), k(me, je);
    };
    ne(pe, (me) => {
      n(K) >= 0 && u() ? me(xe) : c() && me($, 1);
    });
  }
  var ge = p(pe, 2);
  {
    var Ye = (me) => {
      var je = u1();
      q(() => ue(je, "title", n(Y) && n(K) < 0 ? "Show the cover in its folder" : null)), te("click", je, () => w()(n(he))), k(me, je);
    };
    ne(ge, (me) => {
      w() && !(n(L) && n(K) >= 0) && me(Ye);
    });
  }
  var Ze = p(ge, 2);
  {
    var nt = (me) => {
      var je = d1(), Xe = f(je);
      q(() => B(Xe, n(Y) ? "Reset stack" : "Put back in stack")), te("click", je, () => d()("reset")), k(me, je);
    }, Ce = /* @__PURE__ */ U(() => n(K) < 0 && u() && (n(Y) || Zp(u())));
    ne(Ze, (me) => {
      n(Ce) && me(nt);
    });
  }
  nn(lt, (me) => rn?.(me));
  var Fe = p(lt, 2);
  let qe, Ue;
  var it = f(Fe);
  nn(it, (me) => rn?.(me));
  var ht = p(Fe, 2);
  let vt, ft;
  var Nt = f(ht);
  nn(Nt, (me) => rn?.(me));
  var Ft = p(ht, 2);
  let xt;
  var Wt = f(Ft);
  nn(Wt, (me) => rn?.(me)), yn(ee, (me) => x(D, me), () => n(D)), q(
    (me) => {
      ie = Be(ee, 1, "glass pane svelte-5g1i2z", null, ie, {
        resting: n(dt),
        leaving: n(at),
        still: h(),
        fixing: v()
      }), ue(ee, "aria-label", n(A)), Ae = Be(Pe, 1, "frames svelte-5g1i2z", null, Ae, { one: n(K) >= 0, moving: n(ve) !== null }), rt = Lt(Pe, "", rt, { inset: `${n(F) ?? ""}px ${n(H) ?? ""}px 84px` }), et = Be(lt, 1, "glass actions svelte-5g1i2z", null, et, { narrow: n(L) }), B(oe, me), qe = Be(Fe, 1, "lane svelte-5g1i2z", null, qe, { narrow: n(L) }), Ue = Lt(Fe, "", Ue, {
        width: "44px",
        left: `${(n(L) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), ue(it, "title", `${n(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(it, "aria-label", n(K) >= 0 ? "Previous in this stack" : "Previous"), it.disabled = n(K) >= 0 ? n(K) === 0 : !g(), vt = Be(ht, 1, "lane svelte-5g1i2z", null, vt, { narrow: n(L) }), ft = Lt(ht, "", ft, {
        width: "44px",
        right: `${(n(L) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), ue(Nt, "title", `${n(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Nt, "aria-label", n(K) >= 0 ? "Next in this stack" : "Next"), Nt.disabled = n(K) >= 0 ? n(K) === a().length - 1 : !S(), xt = Lt(Ft, "", xt, {
        width: "44px",
        right: `${(n(L) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), ue(Wt, "title", n(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Te)?.day ? Sr(n(Te).day, n(L) ? "short" : "long") : ""
    ]
  ), te("click", it, () => De(-1)), te("click", Nt, () => De(1)), te("click", Wt, Ve), Yr(ee, "clientWidth", (me) => x(y, me)), Yr(ee, "clientHeight", (me) => x(E, me)), k(e, ee), Et();
}
Ct(["click"]);
var v1 = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), g1 = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), p1 = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), m1 = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function b1(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ae(null), a = /* @__PURE__ */ ae(!1), s = /* @__PURE__ */ ae(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await It.probe(), !0);
    } catch (h) {
      x(s, String(h), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = m1(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (h) => {
      var g = v1(), S = f(g);
      q(() => B(S, n(s))), k(h, g);
    }, v = (h) => {
      var g = On(), S = Ge(g);
      {
        var b = (M) => {
          var y = g1(), E = f(y);
          q(
            (P) => B(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(M, y);
        }, w = (M) => {
          var y = p1(), E = f(y), P = f(E), z = p(E, 2), L = f(z);
          q(
            (F) => {
              B(P, F), B(L, n(r).command);
            },
            [() => pt(n(r).worklist)]
          ), k(M, y);
        };
        ne(S, (M) => {
          n(r).worklist === 0 ? M(b) : M(w, -1);
        });
      }
      k(h, g);
    };
    ne(u, (h) => {
      n(s) ? h(d) : n(r) && h(v, 1);
    });
  }
  q(() => {
    i.disabled = n(a), B(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), te("click", i, o), k(e, l), Et();
}
Ct(["click"]);
var _1 = /* @__PURE__ */ R("<button> </button>"), w1 = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), y1 = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), x1 = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), k1 = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), S1 = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), M1 = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), E1 = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), T1 = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), A1 = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function R1(e, t) {
  Mt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ae(null), s = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(null), l = /* @__PURE__ */ ae(null), i = /* @__PURE__ */ ae(null);
  const c = /* @__PURE__ */ U(() => n(a)?.state === "running"), u = /* @__PURE__ */ U(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => n(a)?.steps.find((re) => re.state === "failed"));
  Pt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const re = await It.rebuildStatus();
      x(a, re, !0), x(o, null), re.state === "done" && re.started_at !== n(i) && (x(i, re.started_at, !0), t.oncomplete?.());
    } catch (re) {
      x(o, String(re), !0);
    }
  }
  vn(() => {
    v();
  }), Pt(() => {
    if (!n(c)) return;
    const re = setInterval(v, 700);
    return () => clearInterval(re);
  });
  async function h() {
    x(s, !0), x(o, null);
    try {
      x(a, await It.rebuild(), !0);
    } catch (re) {
      x(o, String(re), !0);
    }
  }
  var g = A1(), S = Ge(g), b = f(S), w = f(b), M = p(b, 2);
  {
    var y = (re) => {
      var ye = _1();
      let Te;
      var ke = f(ye);
      q(() => {
        Te = Be(ye, 1, "link svelte-1xjbga", null, Te, { bad: n(a).state === "failed" }), B(ke, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), te("click", ye, () => x(s, !0)), k(re, ye);
    };
    ne(M, (re) => {
      n(a) && n(a).state !== "idle" && re(y);
    });
  }
  var E = p(S, 2), P = f(E), z = f(P), L = f(z), F = p(z, 2);
  {
    var H = (re) => {
      var ye = w1(), Te = f(ye);
      q(() => B(Te, n(o))), k(re, ye);
    };
    ne(F, (re) => {
      n(o) && re(H);
    });
  }
  var Y = p(F, 2), A = f(Y);
  {
    var N = (re) => {
      var ye = Jt();
      q(() => B(ye, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(re, ye);
    }, D = (re) => {
      var ye = Jt("The grid now matches your rules.");
      k(re, ye);
    }, V = (re) => {
      var ye = Jt("This can take a few minutes. You can close this and it carries on.");
      k(re, ye);
    };
    ne(A, (re) => {
      n(a)?.state === "failed" ? re(N) : n(a)?.state === "done" ? re(D, 1) : n(c) && re(V, 2);
    });
  }
  var j = p(Y, 2);
  {
    var fe = (re) => {
      var ye = y1(), Te = f(ye);
      q(() => B(Te, n(a).error)), k(re, ye);
    };
    ne(j, (re) => {
      n(a)?.state === "failed" && re(fe);
    });
  }
  var Q = p(j, 2);
  mt(Q, 21, () => n(a)?.steps ?? [], Zn, (re, ye) => {
    var Te = E1(), ke = f(Te), Me = f(ke), Oe = f(Me);
    {
      var He = ($e) => {
        var dt = x1();
        k($e, dt);
      }, ve = ($e) => {
        var dt = k1();
        k($e, dt);
      }, Se = ($e) => {
        var dt = S1();
        q(() => ue(dt, "r", n(ye).state === "running" ? 4 : 2)), k($e, dt);
      };
      ne(Oe, ($e) => {
        n(ye).state === "done" ? $e(He) : n(ye).state === "failed" ? $e(ve, 1) : $e(Se, -1);
      });
    }
    var Z = p(ke, 2), le = f(Z), Le = p(le), We = f(Le), Ke = p(Z, 2), Ne = f(Ke), Qe = p(Ke, 2);
    {
      var st = ($e) => {
        var dt = M1(), yt = p(f(dt), 2), Ie = f(yt);
        q(
          (Je) => {
            dt.open = n(ye).state === "failed", B(Ie, Je);
          },
          [() => n(ye).log.join(`
`)]
        ), k($e, dt);
      };
      ne(Qe, ($e) => {
        n(ye).log.length && $e(st);
      });
    }
    q(() => {
      Be(Te, 1, So(n(ye).state), "svelte-1xjbga"), B(le, r[n(ye).name] ?? n(ye).name), B(We, `, ${n(ye).state ?? ""}`), B(Ne, n(ye).seconds === null ? "" : n(ye).seconds + " s");
    }), k(re, Te);
  });
  var X = p(Q, 2);
  {
    var K = (re) => {
      var ye = T1(), Te = p(f(ye), 6), ke = f(Te);
      q(() => B(ke, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(re, ye);
    };
    ne(X, (re) => {
      n(u) && re(K);
    });
  }
  var we = p(X, 2), de = f(we), he = f(de), ce = p(de, 2);
  xl(ce), yn(E, (re) => x(l, re), () => n(l)), q(() => {
    b.disabled = n(c), B(w, n(c) ? "Applying…" : "Apply to grid"), B(L, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(he, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), te("click", b, h), At("close", E, () => x(s, !1)), te("click", E, (re) => re.target === n(l) && x(s, !1)), te("click", ce, () => x(s, !1)), k(e, g), Et();
}
Ct(["click"]);
var P1 = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Pi = /* @__PURE__ */ R("<option> </option>"), z1 = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), C1 = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function O1(e, t) {
  Mt(t, !0);
  let r = se(t, "candidate", 3, null), a = se(t, "saving", 3, !1), s = se(t, "counts", 3, null), o = se(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ U(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ U(() => (r()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, z = Nn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const L = `${pt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${z})`;
    return P > 0 ? `Excludes ${L} more.` : `Brings back ${L}.`;
  });
  function b(P, z) {
    const L = { ...r(), [P]: z };
    if (P === "column") {
      const F = i[z] ?? ["="];
      F.includes(L.op) || (L.op = F[0]), L.value = d.has(z) ? 0 : "";
    }
    P === "op" && z === "is null" && (L.value = null), P === "value" && d.has(L.column) && (L.value = Number(z) || 0), t.onedit(L);
  }
  var w = On(), M = Ge(w);
  {
    var y = (P) => {
      var z = P1(), L = f(z), F = f(L), H = p(L, 2);
      q((Y) => B(F, `Showing ${Y ?? ""}.`), [() => fo(r()).toLowerCase()]), te("click", H, function(...Y) {
        t.onclear?.apply(this, Y);
      }), k(P, z);
    }, E = (P) => {
      var z = C1(), L = f(z), F = f(L), H = f(F);
      H.value = H.__value = "exclude";
      var Y = p(H);
      Y.value = Y.__value = "include";
      var A;
      Hs(F);
      var N = p(F, 2);
      mt(N, 21, () => l, Zn, (ve, Se) => {
        var Z = Pi(), le = f(Z), Le = {};
        q(() => {
          B(le, c[n(Se)]), Le !== (Le = n(Se)) && (Z.value = (Z.__value = n(Se)) ?? "");
        }), k(ve, Z);
      });
      var D;
      Hs(N);
      var V = p(N, 2);
      mt(V, 21, () => n(v), Zn, (ve, Se) => {
        var Z = Pi(), le = f(Z), Le = {};
        q(() => {
          B(le, u[n(Se)]), Le !== (Le = n(Se)) && (Z.value = (Z.__value = n(Se)) ?? "");
        }), k(ve, Z);
      });
      var j;
      Hs(V);
      var fe = p(V, 2);
      {
        var Q = (ve) => {
          var Se = z1();
          q(() => wr(Se, r().value ?? "")), te("input", Se, (Z) => b("value", Z.currentTarget.value)), k(ve, Se);
        };
        ne(fe, (ve) => {
          n(h) && ve(Q);
        });
      }
      var X = p(fe, 2), K = f(X);
      K.value = K.__value = "end";
      var we = p(K);
      we.value = we.__value = "0";
      var de;
      Hs(X);
      var he = p(L, 2), ce = f(he), re = f(ce), ye = f(re), Te = p(re, 2), ke = f(Te), Me = p(ce, 2), Oe = f(Me), He = p(Me, 2);
      q(
        (ve, Se, Z) => {
          A !== (A = r().decision ?? "exclude") && (F.value = (F.__value = r().decision ?? "exclude") ?? "", fs(F, r().decision ?? "exclude")), D !== (D = r().column) && (N.value = (N.__value = r().column) ?? "", fs(N, r().column)), j !== (j = r().op) && (V.value = (V.__value = r().op) ?? "", fs(V, r().op)), de !== (de = ve) && (X.value = (X.__value = ve) ?? "", fs(X, ve)), B(ye, n(S)), ue(Te, "title", Se), B(ke, Z), Me.disabled = a(), B(Oe, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Cv(r()),
          () => fo(r())
        ]
      ), te("change", F, (ve) => b("decision", ve.currentTarget.value)), te("change", N, (ve) => b("column", ve.currentTarget.value)), te("change", V, (ve) => b("op", ve.currentTarget.value)), te("change", X, (ve) => b("at", ve.currentTarget.value)), te("click", Me, function(...ve) {
        t.onconfirm?.apply(this, ve);
      }), te("click", He, function(...ve) {
        t.onclear?.apply(this, ve);
      }), k(P, z);
    };
    ne(M, (P) => {
      r() && t.screen.rule === !1 ? P(y) : r() && P(E, 1);
    });
  }
  k(e, w), Et();
}
Ct(["click", "change", "input"]);
var L1 = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), N1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), I1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), D1 = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function F1(e, t) {
  Mt(t, !0);
  let r = se(t, "rules", 19, () => []), a = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = D1(), l = f(o), i = p(f(l));
  {
    var c = (b) => {
      var w = L1(), M = f(w);
      q(() => B(M, r().length)), k(b, w);
    };
    ne(i, (b) => {
      r().length && b(c);
    });
  }
  var u = p(l, 2), d = f(u), v = p(u, 2), h = f(v);
  mt(h, 19, r, (b) => b.id, (b, w, M) => {
    var y = N1(), E = f(y), P = f(E), z = p(E, 2), L = f(z), F = p(z, 2);
    let H;
    var Y = f(F), A = p(F, 2), N = f(A), D = p(A, 2), V = f(D), j = p(V, 2), fe = p(j, 2);
    q(
      (Q, X, K) => {
        B(P, n(M) + 1), ue(z, "title", n(w).predicate), B(L, Q), H = Be(F, 1, "dec svelte-aof9c2", null, H, { exclude: n(w).decision === "exclude" }), B(Y, n(w).decision === "exclude" ? "Exclude" : "Keep"), B(N, `${X ?? ""} files · ${K ?? ""}`), V.disabled = s() || n(M) === 0, ue(V, "aria-label", `Move rule ${n(M) + 1} up`), j.disabled = s() || n(M) === r().length - 1, ue(j, "aria-label", `Move rule ${n(M) + 1} down`), fe.disabled = s(), ue(fe, "aria-label", `Delete rule ${n(M) + 1}`);
      },
      [
        () => fo(n(w).term),
        () => pt(n(w).paths),
        () => Nn(n(w).bytes)
      ]
    ), te("click", V, () => t.onmove(n(w), n(M) - 1)), te("click", j, () => t.onmove(n(w), n(M) + 1)), te("click", fe, () => t.ondelete(n(w))), k(b, y);
  });
  var g = p(h, 2);
  {
    var S = (b) => {
      var w = I1(), M = p(f(w), 6), y = f(M);
      q((E, P) => B(y, `${E ?? ""} files · ${P ?? ""}`), [
        () => pt(a().paths),
        () => Nn(a().bytes)
      ]), k(b, w);
    };
    ne(g, (b) => {
      a() && b(S);
    });
  }
  q(() => B(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), Et();
}
Ct(["click"]);
function po(e) {
  return e.k ?? e.s;
}
function ya(e) {
  const t = e.m ?? [e];
  return {
    key: po(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function j1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || B1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function B1(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function zi(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Wo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function q1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function H1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${Su(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Su(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function Y1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return H1(e) + `
` + r;
}
function U1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, h = null, g = !1, S = qa) {
      (!(u === a && d === s && h === o && g === l && S === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = h, l = g, i = S), e = c, !(a <= 0) && (r = $s(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = wn(t, c, c);
      return u ? xr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Mu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = wn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => W1({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function Mu(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function W1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Mu(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, w(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, w(e[d].top + l));
  else return null;
  const h = Mr(e[d], t, r, a)[s - e[d].from], g = i ?? h.x + h.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const S = (M) => Math.max(M.x - g, g - M.x - M.w, 0);
  return { at: Mr(e[v], t, r, a).reduce(
    (M, y) => S(y) < S(M) ? y : M
  ).index, goal: g };
  function w(M) {
    return wn(e, M, M)[0];
  }
}
function K1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: b, top: w }, M) => {
    if (!b) return;
    const y = b.slice(0, 4);
    s.at(-1)?.year !== y && s.push({ year: y, held: [] }), s.at(-1).held.push({ day: b, top: w, end: Math.max(w, Math.min(t, e[M + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((b) => b.year === a) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((b) => {
    const w = { year: b.year, y: g, tall: u + (b === v ? 12 * c : 0), slots: Array(12).fill(null) }, M = b === v ? c : Math.max(0, u - c) / 12;
    for (const y of b.held) {
      const E = Number(y.day.slice(5, 7)) - 1, P = l ? 11 - E : E;
      w.slots[P] = { ...y, y: g + c + P * M, tall: M };
    }
    return g += w.tall, w;
  }), pitch: c, named: d, newest: l };
}
function Ko({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var G1 = /* @__PURE__ */ R("<b> </b>"), V1 = /* @__PURE__ */ R("<div><span> </span> <!></div>"), X1 = /* @__PURE__ */ R('<div role="presentation" aria-hidden="true"></div>');
function Z1(e, t) {
  Mt(t, !0);
  let r = se(t, "months", 19, () => []), a = se(t, "hidden", 3, !1);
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
  ), c = /* @__PURE__ */ ae(!1), u = /* @__PURE__ */ ae(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ae(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ U(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => K1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ U(() => n(h).rungs), S = /* @__PURE__ */ U(() => n(i) === null || !n(g).length ? null : Ko(n(h), n(i))), b = /* @__PURE__ */ U(() => {
    const N = Array.from({ length: 12 }, (D, V) => Cf(`2001-${String(V + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? N.reverse() : N;
  });
  Pt(() => {
    const N = n(o)?.slice(0, 4);
    if (n(c) || !N) return;
    const D = setTimeout(() => x(d, N, !0), s);
    return () => clearTimeout(D);
  });
  let w = null;
  Pt(() => {
    a() || !r().length || (w = null, en(y));
  });
  function M({ day: N, top: D }) {
    window.scrollTo(0, D), w = { day: N, y: window.scrollY }, y();
  }
  function y() {
    w?.y !== window.scrollY && (w = null);
    const N = w ? w.day : t.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, N, !0), n(o) && x(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), vn(() => (window.addEventListener("scroll", y, { passive: !0 }), () => window.removeEventListener("scroll", y)));
  const E = (N) => Math.max(0, Math.min(n(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function P(N) {
    N.button !== 0 || !n(g).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), x(c, !0), x(i, E(N), !0), M(Ko(n(h), n(i))));
  }
  function z(N) {
    const D = n(i);
    x(i, E(N), !0), n(c) && n(i) !== D && M(Ko(n(h), n(i)));
  }
  function L(N) {
    x(c, !1), x(i, null), N.pointerType !== "mouse" && x(u, !1);
  }
  function F() {
    n(c) || (x(u, !1), x(i, null));
  }
  var H = X1();
  let Y, A;
  mt(H, 21, () => r().length > 1 ? n(g) : [], (N) => N.year, (N, D) => {
    const V = /* @__PURE__ */ U(() => n(o)?.startsWith(n(D).year));
    var j = V1();
    let fe, Q;
    var X = f(j);
    let K;
    var we = f(X), de = p(X, 2);
    mt(de, 17, () => n(D).slots, Zn, (he, ce, re) => {
      var ye = G1();
      let Te;
      Lt(ye, "", {}, { "--slot": re + 1 });
      var ke = f(ye);
      q(
        (Me) => {
          Te = Be(ye, 1, "svelte-13u5rpl", null, Te, Me), B(ke, n(ce) ? n(b)[re] : "");
        },
        [
          () => ({
            none: !n(ce),
            here: n(V) && n(ce)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ce) && n(ce).day === n(S)?.day
          })
        ]
      ), k(he, ye);
    }), q(
      (he, ce) => {
        fe = Be(j, 1, "rung svelte-13u5rpl", null, fe, { open: n(h).named && n(D).year === n(d) }), Q = Lt(j, "", Q, { "--y": `${n(D).y ?? ""}px` }), K = Be(X, 1, "svelte-13u5rpl", null, K, he), B(we, ce);
      },
      [
        () => ({
          here: n(V),
          aim: n(S)?.day.startsWith(n(D).year)
        }),
        () => n(D).year.slice(2)
      ]
    ), k(N, j);
  }), q(() => {
    Y = Be(H, 1, "edge svelte-13u5rpl", null, Y, { using: n(u) }), ue(H, "hidden", a()), A = Lt(H, "", A, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), At("pointerenter", H, () => x(u, !0)), te("pointerdown", H, P), te("pointermove", H, z), te("pointerup", H, L), At("pointercancel", H, L), At("pointerleave", H, F), Yr(H, "clientHeight", (N) => x(l, N)), k(e, H), Et();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const ea = 640, J1 = ea * ea / 2, pr = 32, Ci = 24, Oi = 8, Q1 = 3, $1 = 15e3, em = 2, tm = 4, nm = 80;
function rm(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), b = 0, w = 0, M = 0, y = 0, E = !1, P = !1;
  function z(D) {
    if (!P) {
      v = D.slice(0, pr * (E ? s.length : Ci)), h = new Set(v);
      for (let V = v.length - 1; V >= 0; V--) {
        const j = o.get(v[V]);
        j !== void 0 && (o.delete(v[V]), o.set(v[V], j));
      }
      L();
    }
  }
  function L() {
    const D = performance.now();
    for (; !P && M < Q1 && u.length < Oi * 2; ) {
      const V = [];
      for (const j of v)
        if (!(o.has(j) || i.has(j) || D - (c.get(j) ?? -1 / 0) < $1) && V.push(j) === Oi)
          break;
      if (!V.length) return;
      for (const j of V) i.add(j);
      F(V);
    }
  }
  async function F(D) {
    M++;
    try {
      const V = await fetch("/g?l=" + D.join("."));
      if (!V.ok) throw new Error(String(V.status));
      const j = new Uint8Array(await V.arrayBuffer());
      let fe = D.length;
      D.forEach((Q, X) => {
        if (j[X] !== 1) {
          c.set(Q, performance.now()), i.delete(Q);
          return;
        }
        u.push({ hash: Q, data: j.subarray(fe, fe += J1) });
      });
    } catch {
      for (const V of D)
        c.set(V, performance.now()), i.delete(V);
    }
    M--, !P && (u.length && !y && (y = requestAnimationFrame(A)), L());
  }
  function H() {
    for (; !E; ) Y();
    if (l.length) return l.pop();
    for (const [D, V] of o)
      if (!(h.has(D) || g.has(D)))
        return o.delete(D), V;
    return null;
  }
  function Y() {
    const D = e.createTexture();
    if (e.bindTexture(a, D), e.texStorage3D(a, 1, t, ea, ea, pr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(D), E = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const V = s.push(D) * pr - pr;
    for (let j = pr - 1; j >= 0; j--) l.push(V + j);
    E = s.length === Ci;
  }
  function A() {
    if (y = 0, P) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < tm && performance.now() < D; ) {
      for (let V = 0; V < em && u.length; ) {
        const { hash: j, data: fe } = u.shift();
        if (i.delete(j), !h.has(j)) continue;
        const Q = H();
        if (Q === null) {
          c.set(j, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(Q / pr)]), e.compressedTexSubImage3D(a, 0, 0, 0, Q % pr, ea, ea, 1, t, fe), o.set(j, Q), S.add(j), V++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (y = requestAnimationFrame(A)), S.size && !w && (w = setTimeout(N, Math.max(0, b + nm - performance.now()))), L();
  }
  function N() {
    w = 0, b = performance.now();
    const D = S;
    S = /* @__PURE__ */ new Set(), r(D);
  }
  return {
    SIDE: ea,
    want: z,
    /** Where a photograph's is, or null. */
    find(D) {
      const V = o.get(D);
      return V === void 0 ? null : { texture: s[Math.floor(V / pr)], layer: V % pr };
    },
    /** These stay where they are until something else is pinned. */
    pin(D) {
      g = D;
    },
    stop() {
      P = !0, cancelAnimationFrame(y), clearTimeout(w), u.length = 0, o.clear();
    }
  };
}
const Dr = 256, Li = Dr * Dr / 2, am = 0.9, xa = 256, sm = 128, om = 64, Ni = 2, lm = 2, im = 5e3, cm = 8, um = 16, dm = 4, fm = 5, Ii = 1, Di = [4, 4, 4, 4, 3, 2], Go = 21, Wl = {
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
function ml(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Fi(e, t, { x: r, y: a, w: s, h: o }) {
  return Hl(e, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const bl = (e) => e > Dr * am;
function pm(e, t, r, a, s) {
  const o = s ? r - t * (1 + Ii) : t * Ii;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function mm(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, vm], [e.FRAGMENT_SHADER, gm]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function bm(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? mm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), h = [];
  let g = 0, S = !1, b = !1;
  a.useProgram(o);
  const w = (Ie) => a.getUniformLocation(o, Ie), M = w("size"), y = w("from"), E = w("to"), P = w("turn"), z = w("spread"), L = w("side"), F = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, F);
  for (const Ie of Di.keys())
    a.enableVertexAttribArray(Ie), a.vertexAttribDivisor(Ie, 1);
  a.enable(a.BLEND);
  const H = rm(a, l, (Ie) => {
    for (const Je of Ie) Oe.has(Je) && (ve = !0);
    ve && t.arrived();
  }), Y = [];
  let A = 0, N = !1, D = 0, V = 0;
  function j() {
    for (; !b && !S && !N && A < Ni && A + Y.length < Ni + lm; ) {
      const Ie = t.next(om);
      if (!Ie.length) break;
      for (const Je of Ie) d.add(Je);
      Q(Ie);
    }
    b || A || Y.length || (v.size && !S && !V && D < cm && (V = setTimeout(fe, im * 2 ** Math.min(D++, 4))), t.idle());
  }
  function fe() {
    clearTimeout(V), V = 0, N = !1;
    for (const Ie of v) d.delete(Ie);
    v.clear(), j();
  }
  async function Q(Ie) {
    A++;
    try {
      const Je = await fetch("/g?s=" + Ie.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const at = new Uint8Array(await Je.arrayBuffer()), tt = Ie.filter((Ve, De) => at[De] === 1);
      tt.length && (Y.push({ hashes: tt, data: at.subarray(Ie.length) }), D = 0), Ie.forEach((Ve, De) => at[De] === 1 || v.add(Ve));
    } catch {
      for (const Je of Ie) v.add(Je);
      N = !0;
    }
    A--, !b && (Y.length && we(), j());
  }
  const X = [];
  let K = 0;
  function we() {
    !K && !b && (K = requestAnimationFrame(de));
  }
  function de() {
    if (K = 0, b) return;
    for (; X.length && a.getSyncParameter(X[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(X.shift());
    const Ie = performance.now() + 2;
    let Je = !1;
    for (; Y.length && !S && X.length < dm && performance.now() < Ie; ) {
      const at = Y[0], tt = g % xa;
      if (tt === 0 && !he()) break;
      const Ve = Math.min(um, at.hashes.length, xa - tt);
      a.bindTexture(i, h[Math.floor(g / xa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        tt,
        Dr,
        Dr,
        Ve,
        l,
        at.data.subarray(0, Ve * Li)
      );
      for (const De of at.hashes.splice(0, Ve))
        u.set(De, g++), Me.has(De) && (ve = !0);
      at.data = at.data.subarray(Ve * Li), at.hashes.length || Y.shift(), X.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Je = !0;
    }
    S && (Y.length = 0), Je && t.arrived(), Y.length && we(), j();
  }
  function he() {
    if (h.length >= sm)
      return S = !0, !1;
    const Ie = a.createTexture();
    return a.bindTexture(i, Ie), a.texStorage3D(i, 1, l, Dr, Dr, xa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Ie), S = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ce = 0, re = 0, ye = 0, Te = 0, ke = !0;
  const Me = /* @__PURE__ */ new Set(), Oe = /* @__PURE__ */ new Set();
  let He = /* @__PURE__ */ new Set(), ve = !1, Se = "";
  function Z() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === Se && !ke) return !1;
    Se = Ie;
    const { rim: Je, ink: at, drops: tt, shine: Ve, dim: De } = Wl[Se];
    return a.uniform1f(w("px"), Te), a.uniform4fv(w("rim"), Je), a.uniform3fv(w("shadow"), at), a.uniform3fv(w("drops"), tt), a.uniform1f(w("shine"), Ve), a.uniform1f(w("dim"), De), !0;
  }
  function le(Ie, Je, at) {
    Je === re && Ie === ye && at === Te || (re = Je, ye = Ie, Te = at, r.width = Math.round(Ie * at), r.height = Math.round(Je * at), r.style.width = Ie + "px", r.style.height = Je + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(M, r.width, r.height), ke = !0);
  }
  function Le({ rows: Ie, items: Je, width: at, look: tt, top: Ve, upward: De, vh: gt, whole: Ot, between: Ht }) {
    if (b || at <= 0) return;
    const ee = window.devicePixelRatio || 1, ie = Math.min(gt * fm, Math.ceil(Ot), Math.floor(c / ee));
    if (r.hidden = ie <= 0, r.hidden) return;
    le(at, ie, ee), Z() && (ke = !0);
    const Pe = pm(Ve, gt, re, Ot, De), Ae = Ve - ce < gt * (De ? 2 : 0.25) && ce > 0 || ce + re - Ve - gt < gt * (De ? 0.25 : 2) && ce + re < Ot;
    if (!ke && (!Ae || Pe === ce)) return;
    ke = !1, ce = Pe, r.style.transform = "translateY(" + ce + "px)";
    const rt = [], lt = Ht(ce, ce + re);
    for (let W = lt ? lt[0] : 0; lt && W <= lt[1]; W++) {
      const { top: be, height: ze } = Ie[W];
      for (const { index: oe, x: pe, w: xe, dy: $ } of Mr(Ie[W], Je, at, tt)) {
        const ge = { x: pe, y: be + $, w: xe, h: ze - $ };
        rt.push({ index: oe, a: ge, b: ge, fade: 0 });
      }
    }
    const et = We(rt, Je, tt, ce, ce);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, F), a.bufferData(a.ARRAY_BUFFER, et.data, a.STREAM_DRAW), Ke(et);
  }
  function We(Ie, Je, at, tt, Ve) {
    const De = Te;
    Me.clear(), Oe.clear(), He = /* @__PURE__ */ new Set(), ve = !1;
    const gt = [[], []];
    let Ot = 0;
    const Ht = (Ae, rt, lt, et, W, be, ze) => {
      let oe = u.get(Ae.s);
      oe === void 0 && (Me.add(Ae.s), oe = u.get(rt.s), Ae = rt);
      let pe = oe === void 0 ? null : h[Math.floor(oe / xa)], xe = oe === void 0 ? -1 : oe % xa;
      const $ = bl(Math.max(et.w, et.h, W.w, W.h) * De);
      if (be <= 0 && ($ || oe === void 0)) {
        const qe = H.find(Ae.s);
        qe && ({ texture: pe, layer: xe } = qe), $ && (qe ? He : Oe).add(Ae.s);
      }
      const [ge, Ye] = ml(Ae, et.w, et.h), [Ze, nt] = et === W ? [ge, Ye] : ml(Ae, W.w, W.h), Ce = gt[ze ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let Fe = Ce.get(pe);
      Fe || Ce.set(pe, Fe = []), Fe.push(
        et.x * De,
        (et.y - tt) * De,
        et.w * De,
        et.h * De,
        W.x * De,
        (W.y - Ve) * De,
        W.w * De,
        W.h * De,
        ge,
        Ye,
        Ze,
        nt,
        xe,
        (be < 0 ? 3 : 5) * De,
        be,
        ze,
        lt[0],
        lt[1],
        lt[2],
        Math.min(et.shown ?? et.h, et.h) * De,
        Math.min(W.shown ?? W.h, W.h) * De
      ), Ot++;
    };
    for (const { index: Ae, a: rt, b: lt, fade: et } of Ie) {
      const W = Je[Ae], be = u.has(W.s) ? [0, 0, 0] : t.colour(W);
      if (!be) {
        Me.add(W.s);
        continue;
      }
      const ze = vs(at, W);
      if (Ht(W, W, be, rt, lt, ze.length ? 0 : -1, et), !ze.length) continue;
      const oe = Fi(at, ze.length, rt), pe = rt === lt ? oe : Fi(at, ze.length, lt);
      ze.forEach((xe, $) => Ht(xe, W, be, oe[$], pe[$], $ + 1, et));
    }
    for (const Ae of gt) Ae.reverse();
    const ee = new Float32Array(Ot * Go);
    let ie = 0;
    for (const Ae of gt.flat())
      for (const rt of Ae?.values() ?? [])
        ee.set(rt, ie), ie += rt.length;
    const Pe = gt.map(
      (Ae) => Ae.filter(Boolean).map(
        (rt) => [...rt].map(([lt, et]) => ({ texture: lt, floats: et.length }))
      )
    );
    return { data: ee, passes: Pe };
  }
  function Ke({ passes: Ie }) {
    let Je = 0;
    for (const at of Ie)
      for (const tt of at) {
        at.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, hm * Te), Ne(Je, tt.reduce((Ve, { floats: De }) => Ve + De, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, 0);
        for (const { texture: Ve, floats: De } of tt)
          a.bindTexture(i, Ve), a.uniform1f(L, h.includes(Ve) ? Dr : H.SIDE), Ne(Je, De), Je += De;
      }
  }
  function Ne(Ie, Je) {
    let at = Ie * 4;
    Di.forEach((tt, Ve) => {
      a.vertexAttribPointer(Ve, tt, a.FLOAT, !1, Go * 4, at), at += tt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Je / Go);
  }
  const Qe = a.createBuffer();
  let st = null;
  function $e(Ie, Je, at, { width: tt, top: Ve, vh: De }) {
    if (b) return;
    const gt = window.devicePixelRatio || 1;
    r.hidden = !1, le(tt, Math.max(re, De), gt), (Ve < ce || Ve + De > ce + re) && (ce = Ve < ce ? Ve : Ve + De - re, r.style.transform = "translateY(" + ce + "px)"), Z(), ke = !0, a.bindBuffer(a.ARRAY_BUFFER, Qe), (st?.near !== Ie.near || ve) && (st = { near: Ie.near, set: We(Ie.near, Ie.items, Ie.look, ...Ie.down) }, a.bufferData(a.ARRAY_BUFFER, st.set.data, a.STATIC_DRAW), H.pin(He)), a.uniform1f(y, (Je[0] + Ve - ce) * gt), a.uniform1f(E, (Je[1] + Ve - ce) * gt), a.uniform1f(P, at), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ce + re - Ve - De) * gt), r.width, Math.ceil(De * gt) + 1), Ke(st.set), a.disable(a.SCISSOR_TEST);
  }
  function dt() {
    st = null, H.pin(/* @__PURE__ */ new Set()), a.uniform1f(y, 0), a.uniform1f(P, 0), ke = !0;
  }
  function yt() {
    b = !0, clearTimeout(V), cancelAnimationFrame(K), Y.length = 0, u.clear(), H.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    b || (yt(), t.lost());
  }), e.prepend(r), {
    paint: Le,
    glide: $e,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: dt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: H.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => He.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, N ? fe() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ke = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ve && (ke = !0), ve;
    },
    destroy() {
      yt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Jr = 18, Ir = 5, mo = 24, _m = 3, wm = 40, ym = 380, ji = 50, xm = 16, Eu = (e, t, r) => e + (t - e) * r;
function Vo(e, t, r, a, s = () => 0) {
  return Hl(e, t, r, a).map(({ rest: o, open: l }, i) => {
    const c = Eu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const Pa = ([e, t, r], a = 1) => `rgb(${e * 255} ${t * 255} ${r * 255} / ${a})`, Bi = /* @__PURE__ */ new Map();
function km(e, t) {
  const r = `${e} ${t}`;
  let a = Bi.get(r);
  if (a) return a;
  const { rim: s, ink: o, drops: l } = Wl[e];
  a = document.createElement("canvas"), a.width = Math.round((mo * 2 + 1) * t), a.height = Math.round(($t * 2 + Jr + 24) * t);
  const i = a.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect($t - u, $t - u, mo * 2 + 1 - ($t - u) * 2, 200, Ir + u);
  };
  c(0), i.fillStyle = Pa(o);
  for (const [u, d, v] of [l.slice(3), l.slice(0, 3)])
    v && (i.shadowColor = Pa(o, v), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pa(s, s[3]), i.fill(), Bi.set(r, a), a;
}
function Sm(e, t, r) {
  const a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let l = [];
  const i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set();
  let d = 0;
  function v(y) {
    y && i.add(y), d ||= requestAnimationFrame((E) => {
      d = 0;
      for (const L of c) L.draw(E);
      const P = performance.now() + _m, z = [...i].map((L) => ({ one: L, near: t(L.el) }));
      z.sort((L, F) => Number(F.near) - Number(L.near));
      for (const { one: L, near: F } of z) {
        if (!F && performance.now() > P) break;
        i.delete(L), L.draw(E);
      }
      (i.size || c.size) && v();
    });
  }
  async function h(y, E, P = !1) {
    const z = new AbortController();
    let L = null, F = null;
    if (P) {
      if (F = new Image(), F.fetchPriority = "low", F.src = e(y), F.complete && F.naturalWidth) {
        g(y, F);
        return;
      }
      z.signal.addEventListener("abort", () => F.removeAttribute("src"));
    }
    s.set(y, { halt: z, decks: E });
    try {
      if (F)
        await F.decode(), L = F;
      else {
        const H = await fetch(e(y), { priority: "low", signal: z.signal });
        H.ok && (L = await createImageBitmap(await H.blob()));
      }
    } catch {
    }
    if (!z.signal.aborted) {
      s.delete(y), L ? g(y, L) : o.add(y), S();
      for (const H of E) H.came(y);
    }
  }
  function g(y, E) {
    o.delete(y), a.set(y, E), a.size > r && a.delete(a.keys().next().value);
  }
  function S() {
    for (; l.length && s.size < wm; ) {
      const y = l.shift();
      !b(y) && !s.has(y) && !o.has(y) && h(y, /* @__PURE__ */ new Set());
    }
  }
  function b(y) {
    const E = a.get(y);
    return E ? (a.delete(y), a.set(y, E), !0) : !1;
  }
  function w(y, E, P) {
    return b(y) ? !0 : (s.has(y) ? s.get(y).decks.add(E) : h(y, /* @__PURE__ */ new Set([E]), P), a.has(y));
  }
  function M() {
    const y = document.createElement("canvas");
    y.className = "deck", y.setAttribute("aria-hidden", "true"), y.hidden = !0;
    const E = y.getContext("2d", { willReadFrequently: !0 }), P = /* @__PURE__ */ new Set();
    let z = null, L = !1, F = 0, H = 0, Y = [], A = [];
    const N = { el: y, came: D, draw: V };
    function D(Q) {
      P.delete(Q), P.size || v(N);
    }
    function V(Q, X = !1) {
      if (!z) return;
      const { frames: K, w: we, h: de, look: he, tint: ce } = z;
      let re = !1;
      A = K.map((le, Le) => {
        const We = Math.min(1, Math.max(0, (Q - H - ji - (Le + 1) * xm) / ym));
        return re ||= We < 1 && Y[Le] !== F, Eu(Y[Le] ?? 0, F, 1 - (1 - We) ** 3);
      }), re ? c.add(N) : c.delete(N);
      const ye = window.devicePixelRatio || 1, Te = Vo(he, K.length, we, de, () => 1), ke = Math.ceil($t - Te[Te.length - 1].y), Me = Math.round((we + $t * 2) * ye), Oe = Math.round((ke + Jr) * ye);
      (y.width !== Me || y.height !== Oe) && (y.width = Me, y.height = Oe, y.style.width = we + $t * 2 + "px", y.style.height = ke + Jr + "px", y.style.top = -ke + "px", y.style.left = -$t + "px");
      const He = document.documentElement.dataset.theme === "light" ? "light" : "dark", ve = L ? getComputedStyle(y).getPropertyValue("--accent") : "";
      E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, Me, Oe), E.setTransform(ye, 0, 0, ye, $t * ye, ke * ye);
      const Se = Vo(he, K.length, we, de, (le) => A[le]);
      for (let le = Se.length - 1; le >= 0; le--)
        j(Se[le], K[le], ce, le + 1, He, ye, ve, X);
      if (X) return;
      const Z = E.createLinearGradient(0, Ir - 1, 0, Jr);
      Z.addColorStop(0, "rgb(0 0 0 / 0)"), Z.addColorStop(1, "rgb(0 0 0 / 1)"), E.globalCompositeOperation = "destination-out", E.fillStyle = Z, E.fillRect(-$t, Ir - 1, we + $t * 2, Jr), E.globalCompositeOperation = "source-over";
    }
    function j({ x: Q, y: X, w: K, h: we }, de, he, ce, re, ye, Te, ke) {
      const { shine: Me, dim: Oe, rim: He } = Wl[re];
      if (ke) {
        const Ke = (Ne, Qe) => {
          E.beginPath(), E.roundRect(Q - Ne, X - Ne, K + Ne * 2, Jr - X + Ir * 2, Ir + Ne), E.fillStyle = Qe, E.fill();
        };
        Ke(1, Pa(He, He[3])), Ke(0, Pa(he.map((Ne) => Ne * (1 - Oe * ce))));
        return;
      }
      const ve = km(re, ye), Se = Math.min(mo, K / 2 + $t) * ye, Z = Math.min(we, Jr - X), le = (Ke, Ne, Qe, st, $e) => E.drawImage(ve, Ke, 0, Ne, $e * ye, Qe, X - $t, st, $e);
      le(0, Se, Q - $t, Se / ye, $t + Z), le(mo * ye, ye, Q - $t + Se / ye, K + $t * 2 - Se * 2 / ye, $t + 1), le(ve.width - Se, Se, Q + K + $t - Se / ye, Se / ye, $t + Z);
      const Le = (Ke = 0) => E.roundRect(Q, X + Ke, K, Z + Ir, [Ir, Ir, 0, 0]);
      E.save(), E.beginPath(), Le(), E.fillStyle = Pa(he), E.fill(), E.clip();
      const We = a.get(de.s);
      if (We) {
        const [Ke, Ne] = ml({ w: We.width, h: We.height }, K, we), [Qe, st] = [We.width * Ke, We.height * Ne], [$e, dt] = [(We.width - Qe) / 2, (We.height - st) / 2];
        E.drawImage(We, $e, dt, Qe, st * Z / we, Q, X, K, Z);
      }
      E.globalAlpha = Te ? 0.5 : Oe * ce, E.fillStyle = Te || "#000", E.fillRect(Q, X, K, Z), Me && (E.beginPath(), Le(), Le(1), E.globalAlpha = Me, E.fillStyle = "#fff", E.fill("evenodd")), E.restore();
    }
    function fe() {
      for (const Q of P) {
        const X = s.get(Q);
        X && (X.decks.delete(N), !X.decks.size && (X.halt.abort(), s.delete(Q)));
      }
      P.clear();
    }
    return {
      el: y,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `urgent` is
       * for one in the window. */
      show(Q, X, K, we, de, he = !1) {
        fe(), z = { frames: Q, w: X, h: K, look: we, tint: de ?? [0.12, 0.12, 0.14] }, y.hidden = !1, u.add(N), [F, H, Y] = [0, 0, Q.map(() => 0)];
        for (const { s: ce } of Q)
          w(ce, N, he) || P.add(ce);
        V(performance.now(), P.size > 0);
      },
      /** The cover is another size. */
      resize(Q, X) {
        z && (Object.assign(z, { w: Q, h: X }), V(performance.now()));
      },
      hide() {
        z && (fe(), z = null, L = !1, y.hidden = !0, u.delete(N), i.delete(N), c.delete(N));
      },
      /** Pointed at, or not any more. */
      open(Q) {
        !z || F === Number(Q) || ([Y, F, H] = [A, Number(Q), performance.now()], Q || (H -= ji), c.add(N), v(N));
      },
      /** Selected, or not any more. */
      wash(Q) {
        L !== Q && (L = Q, z && v(N));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!z) return /* @__PURE__ */ new Map();
        const Q = Vo(z.look, z.frames.length, z.w, z.h, (X) => A[X]);
        return new Map(z.frames.map(({ id: X }, K) => [X, Q[K]]));
      }
    };
  }
  return {
    create: M,
    /** Fetch the pictures of decks that are coming, the nearest first, and no longer those that
     * were coming the last time and are not now. */
    ahead(y) {
      const E = new Set(y.slice(0, r / 3));
      for (const [P, { halt: z, decks: L }] of s)
        L.size || E.has(P) || (z.abort(), s.delete(P));
      l = [...E], S();
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(y) {
      return new Promise((E) => {
        const P = new Set(y), z = {
          came(L) {
            P.delete(L), P.size || E();
          }
        };
        for (const L of y) w(L, z, !0) && P.delete(L);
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
      s.clear(), a.clear();
    }
  };
}
const Mm = 1.35, Em = 1.55, Tm = 1.1, Am = 25, Rm = 15;
function Pm({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Am : Rm, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function qi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = Yl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? Em : Mm));
  return r ? l.find((i) => s(r(i), r(e)) >= Tm) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function zm(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Cm({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Om(e, t, r, a) {
  const s = (b, w) => {
    const M = b.rows[w];
    return Mr(M, b.items, b.width, b.look).map(({ index: y, x: E, w: P, dy: z }) => ({
      index: y,
      x: E,
      y: M.top + z,
      w: P,
      h: M.height - z,
      top: M.top
    }));
  }, o = wn(e.rows, ...r), l = wn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Nm(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], h = ({ x: b, w }) => b + w <= 0 || b >= e.width, g = (b, [w, M]) => b.top + b.height >= w && b.top <= M;
  for (const [b, w] of u) {
    if (!g(e.rows[b], r) && !g(t.rows[w], a)) continue;
    const M = s(e, b), y = s(t, w), E = Math.max(M[0].index, y[0].index), P = Math.min(M[M.length - 1].index, y[y.length - 1].index), z = (L, F) => L[F - L[0].index];
    for (const L of M) {
      const { index: F } = L, H = F >= E && F <= P, Y = F < E ? E : P, A = H ? z(y, F) : Yi(L, z(M, Y), z(y, Y));
      v.push({ index: F, a: L, b: A, only: H ? 0 : -1, fade: H || h(A) ? 0 : -1 });
    }
    for (const L of y) {
      const { index: F } = L;
      if (F >= E && F <= P) continue;
      const H = F < E ? E : P, Y = Yi(L, z(y, H), z(M, H));
      v.push({ index: F, a: Y, b: L, only: 1, fade: h(Y) ? 0 : 1 });
    }
  }
  const S = (b, w, M, y, E) => {
    const [P, z] = bo(b.rows, i, c);
    for (let L = P; L <= z; L++) {
      if (y.has(L) || !g(b.rows[L], M)) continue;
      const F = Im(b, w, y, L);
      for (const H of s(b, L)) {
        const Y = F(H);
        v.push({ index: H.index, a: E < 0 ? H : Y, b: E < 0 ? Y : H, only: E, fade: E });
      }
    }
  };
  return S(e, t, r, u, -1), S(t, e, a, d, 1), v;
}
function bo(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      e[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function Lm(e, t, r) {
  let [a] = bo(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Nm(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = bo(e, r, a), [c, u] = bo(t, r, a), d = [];
  for (let g = l, S = c; g <= i && S <= u; ) {
    const b = Math.min(e[g].to, t[S].to) - Math.max(e[g].from, t[S].from), w = Math.abs(e[g].top + e[g].height / 2 - s);
    b > 0 && d.push({ i: g, j: S, worth: b / (1 + 2 * w / o) }), e[g].to < t[S].to ? g++ : S++;
  }
  d.sort((g, S) => S.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: S } of d)
    v.has(g) || h.has(S) || (v.set(g, S), h.set(S, g));
  return { ofA: v, ofB: h };
}
function Yi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Im(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = a + h; e.rows[g] && Math.abs(g - a) < 12; g += h)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + v - i, top: h.top + v - i });
}
const Ui = 2500, Dm = 6e4, Fm = 1500, Wi = 2, jm = 200, Ki = 0.5, Bm = 2, qm = 2, Hm = 3e3, Ym = 4, Gi = 1, Xo = 2, Vi = 4, Um = 3e7, Us = 1.2, Ws = 110, Wm = 40, Km = 2200, Xi = 120, Gm = 450, Vm = 4, Xm = 80, Zi = 150, Zm = 900, Jm = 4, Qm = 400, Ji = 4, Qi = 1, $m = 200, Vt = /* @__PURE__ */ new WeakMap();
function e0(e) {
  return Vt.get(e).photo.getBoundingClientRect();
}
function t0(e) {
  const { cards: t, photo: r, deck: a } = Vt.get(e), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function n0(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const v = Sm(
    bi,
    (_) => $.has(Number(_.parentElement?.dataset.index)),
    dn ? 1200 : 400
  );
  let h = 0, g = r.look ?? "plain", S = g, b = r.order ?? null, w = r.beside ?? !1, M = r.tall ?? qa, y = Ra(M), E = 0, P = null, z = null, L = null, F = null, H = !1, Y = !1, A = 0, N = 0, D = 0, V = r.onState || (() => {
  }), j = !0, fe = 0, Q = !1, X = !1, K = null, we = !1;
  function de(_) {
    if (A <= 0) return;
    const T = s.length, O = Re ? Re.began : y;
    if (h = $s(s, a, h, A, _, g, b, w, O), s.length > T) {
      const I = s[s.length - 1];
      E = I.top + I.height + tn;
      for (const J of s.slice(T)) o.push(...Ho(J, a, A, g));
    }
    ce();
  }
  function he() {
    if (z === null || H || A <= 0 || h >= z) return 0;
    const _ = s.length ? h / s.length : Math.max(1, A / y), T = s.length ? E / s.length : y + tn, O = Math.round((z - h) / _ * T);
    return Math.max(0, Math.min(O, Um - E));
  }
  function ce() {
    e.style.height = E + he() + "px", t.style.top = Math.max(0, E - 1) + "px";
  }
  function re() {
    return window.scrollY - e.offsetTop;
  }
  function ye(_) {
    for (const J of [c, i])
      for (let m = J.length - 1; m >= 0; m--)
        if (J[m].classList.contains("stacked") === _) return J.splice(m, 1)[0];
    const T = document.createElement("div");
    T.className = _ ? "tile stacked" : "tile", T.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const I = document.createElement("img");
    return I.decoding = "async", I.draggable = !1, I.addEventListener("load", () => {
      Vt.get(T).thumbed = !0, st(T);
    }), I.addEventListener("error", () => T.classList.add("missing")), O.appendChild(I), T.appendChild(O), Vt.set(T, { img: I, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(T), T;
  }
  function Te(_, T, O = !1) {
    const I = Vt.get(T);
    for (const J of [I.img, ...I.cards.map((m) => m.firstChild)])
      J.complete || J.removeAttribute("src");
    if (Qe(I), I.deck?.hide(), I.asked = I.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), I.photo.style.backgroundImage = "", l.delete(_), xe.delete(_), I.kept = O && !T.contains(document.activeElement), I.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function ke(_) {
    const T = Vt.get(_);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((I) => I.firstChild.complete) && _.classList.add("dealt");
  }
  function Me(_, T) {
    const O = Vt.get(_);
    for (!d && !O.deck && (O.deck = v.create(), _.insertBefore(O.deck.el, O.photo)); d && O.cards.length < T; ) {
      const I = document.createElement("div");
      I.className = "print", I.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        I.classList.add("in"), ke(_);
      }), J.addEventListener("error", () => ke(_)), I.appendChild(J), _.insertBefore(I, _.firstChild), I.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(I);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Oe(_, T, O, I, J, m) {
    const C = Vt.get(_);
    O.length && Me(_, O.length), _.classList.remove("dealt"), C.frames = d ? O : [], C.w = I, C.h = J, !d && O.length && C.deck.show(O, I, J, g, ie(T), m);
    for (const G of C.cards)
      G.hidden || (G.hidden = !0, G.className = "print");
    C.tally && (C.tally.firstChild.data = String(T.n));
  }
  function He(_, T) {
    const O = Hl(g, _.frames.length, _.w, _.h);
    _.frames.forEach((I, J) => {
      const m = _.cards[J];
      m.dataset.id = String(I.id), m.className = T ? "print" : "print prompt", m.style.setProperty("--rest", Ie(O[J].rest)), m.style.setProperty("--open", Ie(O[J].open)), m.hidden = !1, m.firstChild.src = bi(I.s);
    });
  }
  const ve = /* @__PURE__ */ new Set(), Se = /* @__PURE__ */ new Map();
  let Z = 0;
  const le = (_, T) => r.sharp && !ve.has(_.s) && gg(_, T.w, T.h, devicePixelRatio);
  function Le(_ = re(), T = window.innerHeight) {
    if (!r.sharp || !j || Re || d && De >= Us) return;
    const O = d ? 0 : Math.min(T, De * Zi) * (Q ? -1 : 1), I = [];
    for (const [J, m] of l) {
      const C = Vt.get(m), G = a[J];
      if (!C.edge && !le(G, C)) continue;
      const _e = C.y + C.h / 2 - _ - T / 2, Ee = Math.abs(_e - O) - C.h / 2, ot = Math.max(C.w, C.h) * devicePixelRatio;
      C.edge && Ee > T * 2 ? (Qe(C), st(m)) : $r(ot) > C.edge && Ee < T && I.push({ el: m, item: G, away: Ee, long: ot });
    }
    I.sort((J, m) => J.away - m.away);
    for (const { el: J, item: m, long: C } of I.slice(0, Vm - Z)) We(J, m.s, C);
  }
  async function We(_, T, O) {
    const I = Vt.get(_), J = new Image();
    Ne(I), I.coming = J;
    const m = new Promise((C, G) => I.halt = G);
    I.edge = $r(O), J.alt = "", J.draggable = !1, J.src = ho(T, O), Z++;
    try {
      const C = J.decode().catch((G) => {
        if (I.coming !== J || dn || I.edge === $r(1 / 0)) throw G;
        return I.edge = $r(1 / 0), J.src = ho(T), J.decode();
      });
      await Promise.race([C, m]), I.coming === J && Ke(I, T, J);
    } catch {
      I.coming === J && (I.coming = null, I.sharp || (I.edge = 0, ve.add(T)));
    }
    st(_), Z--, Le(gt.top, gt.vh);
  }
  function Ke(_, T, O) {
    _.sharp?.remove(), _.sharp = O, _.coming = null, _.img.after(O), Se.delete(T), Se.set(T, { img: O, edge: _.edge }), Se.size > Xm && Se.delete(Se.keys().next().value);
  }
  function Ne(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Qe(_) {
    _.sharp?.remove(), Ne(_), _.sharp = null, _.edge = 0;
  }
  function st(_) {
    const T = Vt.get(_), O = a[Number(_.dataset.index)];
    if (!O || !T.thumbed) return;
    const I = !T.sharp && _.classList.contains("backed") && d?.clear(O.s) && le(O, T);
    _.classList.toggle("loaded", !I);
  }
  let $e = null, dt = 0;
  function yt(_, T) {
    if (!d) return;
    const O = De === 0;
    if (clearTimeout(dt), O || (dt = setTimeout(() => {
      !j || Re || (De = 0, yt(re(), window.innerHeight));
    }, Ws)), $e && $e.tall === y && $e.still === O && $e.count === s.length && Math.abs($e.top - _) < T / 4) return;
    $e = { top: _, tall: y, still: O, count: s.length };
    const J = Q ? -1 : 1, m = _ + T / 2 + De * Zi * J, [C, G] = Q ? [Ji, Qi] : [Qi, Ji], _e = wn(s, m - T * (0.5 + C), m + T * (0.5 + G));
    if (!_e) return d.want([]);
    const Ee = [];
    for (let ct = _e[0]; ct <= _e[1]; ct++) {
      const wt = s[ct], ut = (wt.top + wt.height / 2 - m) * J;
      Ee.push({ row: wt, away: ut < 0 ? -ut * 2 : ut });
    }
    Ee.sort((ct, wt) => ct.away - wt.away);
    const ot = [];
    for (const { row: ct } of Ee)
      for (const { index: wt, w: ut } of Mr(ct, a, A, g))
        (bl(Math.max(ut, ct.height) * devicePixelRatio) || O && ot.length < $m) && ot.push(a[wt].s);
    d.want(ot);
  }
  const Ie = ({ y: _, s: T }) => `translateY(${_.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Je = 0;
  function at(_ = re()) {
    if (clearTimeout(Je), Je = 0, g === "plain" || !j || !d) return;
    const T = window.innerHeight, O = _ - T / 2, I = wn(s, O, O + T * 2);
    if (I)
      for (let J = s[I[0]].from; J < s[I[1]].to; J++) {
        const m = Vt.get(l.get(J));
        if (!m || m.asked || (m.asked = !0, !m.frames.length)) continue;
        const C = l.get(J).classList.contains("backed");
        He(m, De === 0 && !m.kept && !C && $.has(J));
      }
  }
  let tt = 0, Ve = 0, De = 0, gt = { top: 0, vh: window.innerHeight };
  function Ot({ top: _, vh: T }) {
    De < Us ? (at(_), Le(_, T)) : (d || Le(_, T), clearTimeout(Je), Je = setTimeout(() => {
      De = 0, at(), Le();
    }, Ws));
  }
  function Ht(_, T, O, I, J, m) {
    let C = l.get(_);
    const G = a[_];
    if (xe.delete(_)) {
      const _e = Vt.get(C);
      _e.w = I, _e.h = J, _e.deck?.resize(I, J), C.classList.contains("loaded") || u.push(_);
    }
    if (!C) {
      const _e = vs(g, G);
      C = ye(_e.length > 0), C.dataset.index = String(_);
      const Ee = Vt.get(C).img;
      Oe(C, G, _e, I, J, m), Ee.fetchPriority = m ? "high" : "low", C.classList.remove("loaded", "missing"), Ee.src = Ma(G.s), Ee.complete && Ee.naturalWidth && (Vt.get(C).thumbed = !0, C.classList.add("loaded"));
      const ot = d?.has(G.s) ?? !1;
      C.classList.toggle("backed", ot);
      const ct = le(G, Vt.get(C)) ? Se.get(G.s) : null;
      ct && !ct.img.isConnected && ct.edge >= $r(Math.max(I, J) * devicePixelRatio) && (Vt.get(C).edge = ct.edge, Ke(Vt.get(C), G.s, ct.img)), ot || u.push(_), r.fill && r.fill(C, G), ee(C), C.isConnected || e.appendChild(C), l.set(_, C);
    }
    Vt.get(C).y = O, C.style.width = I + "px", C.style.height = J + "px", C.style.transform = "translate(" + T + "px," + O + "px)";
  }
  function ee(_) {
    Vt.get(_).deck?.wash(_.dataset.selected === "on" && e.classList.contains("selecting"));
  }
  function ie(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function Pe(_, T) {
    T.th && (T.url === void 0 && (T.url = r.thumbHash(T.th)), T.url && (Vt.get(_).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Ae() {
    D = 0;
    const _ = performance.now() + Ym, T = [];
    for (const I of u) {
      const J = l.get(I);
      J && !J.classList.contains("loaded") && T.push(I);
    }
    T.sort((I, J) => Number($.has(J)) - Number($.has(I)));
    let O = 0;
    for (; O < T.length && performance.now() < _; ) {
      const I = T[O++];
      Pe(l.get(I), a[I]);
    }
    u.length = 0;
    for (const I of T.slice(O)) u.push(I);
    u.length && (D = requestAnimationFrame(Ae));
  }
  const rt = /* @__PURE__ */ new Map(), lt = [];
  let et = "";
  function W(_, T) {
    const O = o.length ? wn(o, _ - T, _ + T * 2) : null, I = O ? O.join() : "";
    if (I !== et) {
      et = I;
      for (const [J, m] of rt)
        O && J >= O[0] && J <= O[1] || (rt.delete(J), m.remove(), lt.push(m));
      for (let J = O?.[0] ?? 0; O && J <= O[1]; J++) {
        if (rt.has(J)) continue;
        const m = o[J], C = lt.pop() ?? r.makeHead();
        C.dataset.head = String(J), be(C, m), e.appendChild(C), rt.set(J, C);
      }
    }
  }
  function be(_, T) {
    _.style.width = T.w + "px", _.style.height = T.height + "px", _.style.transform = "translate(" + T.x + "px," + T.top + "px)", r.fillHead(_, T, oe(T.at));
  }
  function ze() {
    for (const _ of rt.values())
      _.remove(), lt.push(_);
    rt.clear(), o.length = 0, et = "";
  }
  function oe(_) {
    const T = xr(a, _, b);
    let O = _ + 1;
    for (; O < a.length && xr(a, O, b) === T; ) O++;
    return a.slice(_, O);
  }
  let pe = 0;
  const xe = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Set();
  let ge = 0, Ye = 0;
  function Ze(_, T, O) {
    cancelAnimationFrame(ge), ge = 0;
    const I = O ? 1 / 0 : performance.now() + qm, J = s[_[0]].from, m = s[_[1]].to, C = [];
    for (const bt of l.keys()) (bt < J || bt >= m) && C.push(bt);
    const G = [];
    for (let bt = _[0]; bt <= _[1]; bt++) G.push(bt);
    const _e = window.innerHeight, Ee = (bt) => bt.top < T + _e && bt.top + bt.height > T, ot = (bt) => Ee(bt) ? 0 : bt.top < T === Q ? 1 : 2;
    G.sort((bt, Dt) => ot(s[bt]) - ot(s[Dt]) || (Q ? Dt - bt : bt - Dt)), $.clear();
    for (const bt of G) {
      if (!Ee(s[bt])) break;
      for (let Dt = s[bt].from; Dt < s[bt].to; Dt++) $.add(Dt);
    }
    let ct = !1, wt = 0;
    const ut = !it(T, _e);
    for (const bt of G) {
      const Dt = s[bt];
      if (!(!xe.size && l.has(Dt.from) && l.has(Dt.to - 1))) {
        if (!(ut && Ee(Dt)) && I < 1 / 0 && (ct = wt++ >= Bm || performance.now() > I))
          break;
        for (let gn = Dt.from; gn < Dt.to && C.length; gn++) {
          const Yt = C.pop();
          Te(Yt, l.get(Yt), !0);
        }
        nt(Dt, Ee(Dt));
      }
    }
    for (const bt of c) bt.remove();
    for (i.push(...c.splice(0)); C.length && !(ct ||= performance.now() > I); ) {
      const bt = C.pop();
      Te(bt, l.get(bt));
    }
    ct && (ge = requestAnimationFrame(() => Ce())), u.length && !D && (D = requestAnimationFrame(Ae));
  }
  function nt(_, T) {
    for (const O of Mr(_, a, A, g))
      Ht(O.index, O.x, _.top + O.dy, O.w, _.height - O.dy, T);
  }
  function Ce(_ = !1) {
    if (!j || Re) return;
    const T = window.innerHeight, O = window.scrollY, I = O - e.offsetTop, J = performance.now();
    if (gt = { top: I, vh: T }, O !== tt) {
      Q = O > 0 && O < tt;
      const Ee = Math.max(1, J - Ve);
      De += (Math.abs(O - tt) / Ee - De) * (1 - Math.exp(-Ee / Wm)), tt = fe = O, Ve = J;
    } else J - Ve >= Ws && (De = 0);
    d?.paint({
      rows: s,
      items: a,
      width: A,
      look: g,
      top: I,
      upward: Q,
      vh: T,
      whole: E,
      between: (Ee, ot) => wn(s, Ee, ot)
    }), yt(I, T), W(I, T);
    const m = it(I, T), C = m ? Ki : Q ? Xo : Gi, G = m ? Ki : Q ? Gi : Xo, _e = wn(s, I - T * C, I + T * (1 + G));
    if (_e) {
      if (O !== pe && (pe = O, Bt = Q ? Math.max(0, s[_e[0]].from - jm) : s[_e[0]].from), clearTimeout(Ye), !_ && De >= Us && m) {
        clearTimeout(Je), Ye = setTimeout(Ce, Ws);
        return;
      }
      Ze(_e, I, _), Ue(_e, T), Ot(gt);
    }
  }
  const Fe = /* @__PURE__ */ new Map();
  let qe = -1;
  function Ue(_, T) {
    if (d || !r.readAhead || De < Us) return;
    const O = Q ? -1 : 1, I = Math.min(De * Zm, T * Jm), J = s[Q ? _[0] : _[1]];
    for (let G = (Q ? _[0] : _[1]) + O; s[G] && !(Math.abs(s[G].top - J.top) > I); G += O)
      for (let _e = s[G].from; _e < s[G].to; _e++) {
        const { s: Ee } = a[_e];
        if (Fe.has(Ee)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = Ma(Ee), Fe.set(Ee, ot);
      }
    for (const [G, _e] of Fe) {
      if (Fe.size <= Qm) break;
      _e.complete || _e.removeAttribute("src"), Fe.delete(G);
    }
    const m = Q ? _[0] : _[1];
    if (g === "plain" || m === qe) return;
    qe = m;
    const C = [];
    for (let G = Q ? _[1] : _[0]; s[G] && !((s[G].top - J.top) * O > I); G += O)
      for (let _e = s[G].from; _e < s[G].to; _e++)
        l.has(_e) || C.push(...vs(g, a[_e]).map(({ s: Ee }) => Ee));
    v.ahead(C);
  }
  function it(_, T) {
    const O = d && wn(s, _, _ + T);
    if (!O) return !1;
    const I = s[O[0]].from, J = s[O[1]].to;
    let m = 0;
    for (let C = I; C < J; C++) d.has(a[C].s) || m++;
    return m <= (J - I) * 0.1;
  }
  function ht(_ = re()) {
    return A <= 0 || !j ? !1 : E - (_ + window.innerHeight) < Ui;
  }
  function vt() {
    return r.readAhead && j && A > 0 && !H && a.length < Dm;
  }
  function ft() {
    vt() ? xt(!0) : d ? d.load() : Nt();
  }
  function Nt() {
    for (let _ = 0; _ < Wi; _++) bn();
  }
  let Ft = Promise.resolve();
  function xt(_ = !1) {
    return Y || H || we || (Y = !0, Ft = Gt(_)), Ft;
  }
  function Wt(_) {
    typeof _.stacks == "number" ? (z = _.stacks, L = typeof _.total == "number" ? _.total : null, F = _.stacked ?? null) : typeof _.total == "number" && (z = _.total);
  }
  function me(_, T) {
    for (const O of _.photos) a.push(O);
    P = _.next, H = P === null, Wt(_), de(H), d?.spoil(), Ce(), d?.load(), V({ loading: !T, count: a.length, exhausted: H, total: z, tiles: L, stacked: F });
  }
  async function je() {
    const _ = N, T = K;
    let O = !1;
    V({ loading: !0, exhausted: !1 });
    try {
      const I = await r.fetchPage(null);
      if (_ !== N) return;
      const J = [];
      $s(J, I.photos, 0, A, I.next === null, g, T.order, T.beside, y);
      const m = J.findIndex((G) => G.top > window.innerHeight - e.offsetTop), C = I.photos.slice(0, J[m < 0 ? J.length - 1 : m]?.to ?? 0);
      if (await Xe(C, T.pictures), _ !== N) return;
      _t(T.order, T.beside), me(I, !1);
    } catch (I) {
      if (O = !0, _ !== N) return;
      _t(T.order, T.beside), V({ error: String(I) });
    } finally {
      _ === N && (Y = !1, V({ loading: !1, count: a.length, exhausted: H, total: z, tiles: L, stacked: F }), !O && !H && ht() ? xt() : O || ft());
    }
  }
  function Xe(_, T) {
    const O = _.filter(({ s: I }) => !d?.has(I)).map(({ s: I }) => {
      const J = new Image();
      return T.push(J), J.fetchPriority = "high", J.src = Ma(I), J.decode().catch(() => {
      });
    });
    return d || O.push(v.ready(_.flatMap((I) => vs(g, I).map(({ s: J }) => J)))), Promise.race([Promise.all(O), new Promise((I) => setTimeout(I, Fm))]);
  }
  function _t(_, T) {
    K = null, zr(), b = _, w = T;
    for (const [O, I] of Array.from(l)) Te(O, I);
    v.ahead([]), qe = -1, a.length = 0, s.length = 0, ze(), u.length = 0, h = 0, E = 0, _n = xn = null, P = null, z = null, L = null, F = null, H = !1, e.style.height = "0px", d?.spoil(), fe = 0, j && window.scrollTo(0, 0);
  }
  async function Gt(_) {
    const T = N;
    let O = !1;
    V({ loading: !_, count: a.length, exhausted: H, total: z, tiles: L, stacked: F });
    try {
      do {
        const I = await r.fetchPage(P);
        if (T !== N) return;
        me(I, _);
      } while (!H && ht());
    } catch (I) {
      O = !0, T === N && V({ error: String(I) });
    } finally {
      T === N && (Y = !1, V({ loading: !1, count: a.length, exhausted: H, total: z, tiles: L, stacked: F }), O || ft());
    }
  }
  const Kt = /* @__PURE__ */ new Set();
  let jt = 0, Bt = 0;
  function mn(_) {
    for (let T = 0; T < a.length; T++) {
      Bt >= a.length && (Bt = 0);
      const O = _(a[Bt]);
      if (O) return O;
      Bt++;
    }
    return null;
  }
  const fr = () => mn(({ s: _ }) => Kt.has(_) || d?.has(_) ? null : _);
  function nr(_) {
    const T = /* @__PURE__ */ new Set(), O = ({ s: m }) => !T.has(m) && !d.asked(m), I = (m) => O(m) ? m.s : null, J = (m) => vs(g, m).find(O)?.s;
    for (const m of [I, J])
      for (let C; T.size < _ && (C = mn(m)); ) T.add(C);
    return [...T];
  }
  async function bn() {
    if (!r.readAhead || r.sparing || jt >= Wi) return;
    jt++;
    let _ = 0;
    for (let T; j && !Y && _ < 3 && (T = fr()) !== null; ) {
      Kt.add(T);
      try {
        await (await fetch(Ma(T), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Kt.delete(T), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    jt--;
  }
  let an = 0;
  function Kn() {
    j && (fe = window.scrollY, !an && (an = requestAnimationFrame(() => {
      an = 0;
      const _ = re();
      Ce(), qt && pa(), ht(_) && xt();
    })));
  }
  let _n = null;
  function hr() {
    const _ = wn(s, re(), re() + window.innerHeight), T = [];
    if (_)
      for (const O of s.slice(_[0], _[1] + 1))
        for (let I = O.from; I < O.to; I++)
          T.push({ id: a[I].id, at: I, offset: O.top - re() });
    return T;
  }
  function Ur() {
    if (_n?.y === window.scrollY) return [_n.anchor];
    const _ = hr(), T = _.filter((O) => O.offset >= e.offsetTop);
    return T.length ? T : _;
  }
  function Pr(_, T = null) {
    zr(), xn = $e = null;
    const O = T ?? hr(), I = !d && !_ && g === S;
    S = g;
    for (const [G, _e] of Array.from(l))
      I && !_e.classList.contains("backed") ? xe.add(G) : Te(G, _e);
    s.length = 0, ze(), u.length = 0, h = 0, E = 0, d?.spoil();
    const J = O.find((G) => G.offset >= e.offsetTop) ?? O[0];
    let m = _n && _n.y === window.scrollY ? _n.anchor : J;
    if (_) {
      _();
      const G = new Map(a.flatMap((Ee, ot) => (Ee.m ?? [Ee]).map((ct) => [ct.id, ot]))), _e = O.filter((Ee) => G.has(Ee.id)).map((Ee) => ({ ...Ee, at: G.get(Ee.id), by: Math.abs(G.get(Ee.id) - Ee.at) }));
      m = _e.reduce((Ee, ot) => ot.by < Ee.by ? ot : Ee, _e[0]);
    }
    de(H);
    const C = m && s.find((G) => G.to > m.at);
    C && window.scrollY > 0 ? (window.scrollTo(0, C.top + e.offsetTop - m.offset), _n = { anchor: m, y: window.scrollY }) : _n = null, Ce(!0);
    for (const G of xe) Te(G, l.get(G));
    r.laid?.(), ht() && xt();
  }
  let Re = null, xn = null;
  const Gn = () => j && d !== null && it(re(), window.innerHeight);
  function Ha(_, T) {
    const O = _.rows.find((I) => I.to > T.at) ?? _.rows[_.rows.length - 1];
    return _.middle = T.at < 0 ? 0 : O.top + O.height / 2, _;
  }
  function Ya(_) {
    const T = -da(_), O = wn(_.rows, T, T + window.innerHeight) ?? [0, 0], { from: I } = _.rows[O[0]], { to: J } = _.rows[O[1]];
    return (m) => Lm(Wr(m).rows, I, J);
  }
  function Wr(_) {
    let T = Re.views.get(_);
    if (T) return T;
    T = _ === Re.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= $s(T.rows, a, 0, A, H, g, b, w, _);
    const O = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: _, items: a, width: A, look: g, whole: O.top + O.height + tn }), Re.views.set(_, Ha(T, Re.anchor)), T;
  }
  function Rs() {
    const _ = window.scrollY;
    if (!Re && xn?.y === _) return xn.anchor;
    if (_ <= 0) return { at: -1, y: e.offsetTop };
    const T = (e.offsetTop + window.innerHeight) / 2, [O] = wn(s, re() + T, re() + T), I = (m) => Math.abs(m.x + m.w / 2 - A / 2), { index: J } = Mr(s[O], a, A, g).reduce((m, C) => I(C) < I(m) ? C : m);
    return { at: J, y: s[O].top + s[O].height / 2 - re() };
  }
  function Ps(_) {
    const T = performance.now();
    if (!Re) {
      const O = Rs(), I = e.offsetTop;
      Re = {
        began: y,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: y,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: I,
        foot: document.documentElement.scrollHeight - I - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(zs)
      }, Re.a = Wr(y), clearTimeout(Ye), clearTimeout(Je), cancelAnimationFrame(ge);
    }
    Re.dragged = T - Re.since < Xi, Re.since = T, M = _, y = Ra(_);
  }
  const da = (_) => Cm({
    middle: _.middle,
    y: Re.anchor.y,
    whole: _.whole,
    head: Re.head,
    foot: H ? Re.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Ao(_) {
    const T = Re.dragged && _ - Re.since < Xi;
    let O = T ? M : y;
    if (Re.b && !T) {
      const { a: { size: I }, b: { size: J } } = Re;
      if (O > Math.min(I, J) && O < Math.max(I, J)) {
        const m = Ya(Re.a);
        O = Hi(m(y), m(I), m(J)) < 0.5 ? I : J;
      }
    }
    for (Object.assign(Re, Pm(Re, O, Math.min(40, _ - Re.then), T), { then: _ }); ; ) {
      if (!Re.b) {
        const { size: J, a: m } = Re;
        if (J === m.size) return 0;
        const C = J > m.size ? Math.max(J, O) : Math.min(J, O), G = qi(m.size, C, T ? Ya(m) : null);
        if (G === null) return 0;
        Re.b = Wr(G);
      }
      const I = Hi(Re.size, Re.a.size, Re.b.size);
      if (I > 0 && I < 1) return I;
      I >= 1 && (Re.a = Re.b), Re.b = null;
    }
  }
  function zs() {
    const _ = performance.now(), T = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - Re.y) > T) {
      Re.anchor = Rs();
      for (const ot of Re.views.values()) Ha(ot, Re.anchor);
      Re.near = Re.ahead = null;
    } else O !== Re.y && (Re.anchor = { ...Re.anchor, y: Re.anchor.y - (O - Re.y) });
    Re.y = O;
    const I = Ao(_), { a: J } = Re, m = Re.b ?? J, C = [J, m].map(da), G = (ot) => ot?.a === J && ot.b === m && ot.spans.every(([ct, wt], ut) => -C[ut] >= ct && T - C[ut] <= wt);
    G(Re.near) ? Re.b && ha(T) : (Re.near = G(Re.ahead) ? Re.ahead : fa(J, m, T), Re.ahead = null, Ua(Re.near, T), va());
    const { near: _e } = Re, Ee = O - Re.head;
    e.classList.add("zooming"), d.glide(_e, C.map((ot, ct) => ot + _e.down[ct]), I, { width: A, top: Ee, vh: T }), Ka(C, I, Ee), !Re.b && Re.size === y && _ - Re.since > Gm ? ga() : Re.frame = requestAnimationFrame(zs);
  }
  function fa(_, T, O) {
    const I = O * 0.4, J = [_, T].map(da).map((G) => [-G - I, O - G + I]), m = Om(_, T, J[0], J[1]), C = Wa(T, 1, m);
    return _ !== T && C.push(...Wa(_, 0, m)), { a: _, b: T, near: m, items: a, look: g, down: J.map(([G]) => G), spans: J, signs: C };
  }
  function Ua(_, T) {
    const [{ down: O }, I] = [_, T / 2 + T * 0.4], J = [];
    for (const { index: m, a: C, b: G } of _.near)
      bl(Math.max(C.w, C.h, G.w, G.h) * devicePixelRatio) && J.push({ s: a[m].s, away: Math.abs(G.y + G.h / 2 - O[1] - I) });
    $e = null, d.want(J.sort((m, C) => m.away - C.away).map(({ s: m }) => m));
  }
  function ha(_) {
    if (Re.ahead) return;
    const { a: T, b: O } = Re, I = O.size > T.size ? 1 / 0 : 0;
    let J = !1;
    const m = Ya(O), C = qi(O.size, I, (G) => Re.views.has(G) ? m(G) : J ? I : (J = !0, m(G)));
    C !== null && !J && (Re.ahead = fa(O, Wr(C), _));
  }
  function va() {
    for (const { el: _ } of Re.signs) _.remove();
    Re.signs = Re.near.signs, e.append(...Re.signs.map(({ el: _ }) => _));
  }
  function Wa(_, T, O) {
    const I = /* @__PURE__ */ new Map();
    for (const _e of O)
      (T ? _e.only >= 0 : _e.only < 0) && I.set(_e.index, _e);
    const J = [];
    if (!I.size) return J;
    const m = Math.max(...I.keys()), C = Math.min(...I.keys()), G = _.rows.filter((_e) => _e.to > C && _e.from <= m);
    for (const _e of G.flatMap((Ee) => Ho(Ee, a, A, g))) {
      const Ee = I.get(_e.at);
      if (!Ee) continue;
      const ot = r.makeHead();
      ot.classList.add("adrift"), be(ot, _e);
      const ct = T ? Ee.b : Ee.a;
      J.push({ el: ot, box: Ee, right: _e.x - ct.x, down: _e.top - ct.top });
    }
    return J;
  }
  function Ka(_, T, O) {
    for (const { el: I, box: J, right: m, down: C } of Re.signs) {
      const G = J.a.top + _[0], _e = J.a.x + (J.b.x - J.a.x) * T + m, Ee = G + (J.b.top + _[1] - G) * T + C + O;
      I.style.transform = "translate(" + _e.toFixed(2) + "px," + Ee.toFixed(2) + "px)", J.only && (I.style.opacity = zm(J.only, T).toFixed(3));
    }
  }
  function zr() {
    if (Re) {
      cancelAnimationFrame(Re.frame);
      for (const { el: _ } of Re.signs) _.remove();
      Re = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function ga() {
    const { a: _, anchor: T } = Re, O = Math.round(Re.head - da(_));
    if (zr(), _.rows !== s) {
      for (const [I, J] of Array.from(l)) Te(I, J);
      ze(), u.length = 0, s.length = 0;
      for (const I of _.rows) {
        s.push(I);
        for (const J of Ho(I, a, A, g)) o.push(J);
      }
      h = _.packed, E = _.whole, de(H);
    }
    if (_n = null, !j) {
      fe = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), tt = fe = window.scrollY, Ve = performance.now(), De = 0, xn = { anchor: T, y: window.scrollY }, Ce(), r.laid?.(), ht() && xt();
  }
  function Kr() {
    Re && (Re.a = Wr(y), ga());
  }
  async function Ro() {
    const _ = ++N;
    Y = !0, V({ loading: !0 });
    const T = () => {
      if (!r.readAhead) return a.length;
      const G = wn(s, re(), re() + window.innerHeight * (1 + Xo));
      return G ? s[G[1]].to : 0;
    }, O = [], I = /* @__PURE__ */ new Map(), J = () => {
      if (!we || window.scrollY <= 0) return O.length >= T();
      const G = Ur(), _e = G.filter((Ee) => I.has(Ee.id)).map((Ee) => I.get(Ee.id));
      return _e.length * 2 > G.length && O.length >= Math.max(..._e) + 2 * hr().length;
    };
    let m = null, C = !1;
    try {
      do {
        const _e = await r.fetchPage(m);
        if (_ !== N) return;
        for (const Ee of _e.photos) {
          if (we) for (const ot of Ee.m ?? [Ee]) I.set(ot.id, O.length);
          O.push(Ee);
        }
        m = _e.next, Wt(_e);
      } while (m !== null && !J());
      const G = we ? Ur() : null;
      we = !1, Y = !1, P = m, H = m === null, Pr(() => {
        a.length = 0;
        for (const _e of O) a.push(_e);
      }, G);
    } catch (G) {
      C = !0, _ === N && V({ error: String(G) });
    } finally {
      _ === N && (C && (Y = !1), V({ loading: !1, count: a.length, exhausted: H, total: z, tiles: L, stacked: F }), C || ft());
    }
  }
  function Cs() {
    if (!j) return;
    const _ = e.clientWidth;
    _ === A || _ <= 0 || (A = _, Pr());
  }
  let Ga = !1, qt = null, Cr = 0, zn = null, Gr = !1;
  function Va(_, T) {
    const O = e.getBoundingClientRect();
    return { x: _ - O.left, y: T - O.top };
  }
  function Xa(_) {
    zn || (zn = document.createElement("div"), zn.className = "marquee", e.appendChild(zn)), zn.hidden = !1, zn.style.width = _.right - _.left + "px", zn.style.height = _.bottom - _.top + "px", zn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function pa() {
    if (!qt) return;
    const { x: _, y: T } = Va(qt.cx, qt.cy);
    if (!qt.live) {
      if (Math.abs(_ - qt.ax) < Vi && Math.abs(T - qt.ay) < Vi) return;
      qt.live = !0, r.sweepStart(qt.index === null ? null : a[qt.index], qt.index);
    }
    const O = {
      left: Math.min(qt.ax, _),
      right: Math.max(qt.ax, _),
      top: Math.min(qt.ay, T),
      bottom: Math.max(qt.ay, T)
    };
    Xa(O), r.sweepMove(Yo(s, a, A, O, g).map((I) => a[I]));
  }
  function Za(_) {
    if (Kr(), Gr = !1, !Ga || _.button !== 0 || _.shiftKey) return;
    const { x: T, y: O } = Va(_.clientX, _.clientY), J = Yo(s, a, A, { left: T, top: O, right: T, bottom: O }, g);
    qt = {
      ax: T,
      ay: O,
      cx: _.clientX,
      cy: _.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ja), window.addEventListener("pointerup", Or), window.addEventListener("pointercancel", Or);
  }
  function Ja(_) {
    qt && (qt.cx = _.clientX, qt.cy = _.clientY, !Cr && (Cr = requestAnimationFrame(() => {
      Cr = 0, pa();
    })));
  }
  function Or(_) {
    if (!qt) return;
    window.removeEventListener("pointermove", Ja), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), cancelAnimationFrame(Cr), Cr = 0, qt.cx = _.clientX, qt.cy = _.clientY, pa();
    const T = qt.live;
    qt = null, zn && (zn.hidden = !0), T && (Gr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Za);
  function Qa(_) {
    const T = _.target.closest(".tile");
    if (T || !d) return T;
    const { x: O, y: I } = Va(_.clientX, _.clientY), [J] = Yo(s, a, A, { left: O, top: I, right: O, bottom: I }, g);
    return J === void 0 ? null : (Ce(!0), l.get(J) ?? null);
  }
  function Os(_) {
    if (Gr) {
      Gr = !1;
      return;
    }
    const T = _.target.closest(".day");
    if (T) {
      r.head(o[Number(T.dataset.head)], _);
      return;
    }
    const O = Qa(_);
    if (!O || !e.contains(O)) return;
    const I = Number(O.dataset.index), J = a[I];
    J && r.activate && r.activate(J, _, O, I);
  }
  e.addEventListener("click", Os);
  let ma = null;
  const Po = matchMedia("(prefers-reduced-motion: reduce)");
  function Vr(_) {
    const T = Vt.get(_.target.closest(".tile"));
    for (const I of T?.cards ?? []) I.classList.remove("prompt");
    const O = _.type === "pointerover" && _.pointerType === "mouse" && !Po.matches ? T?.deck : null;
    O !== ma && (ma?.open(!1), O?.open(!0), ma = O);
  }
  e.addEventListener("pointerover", Vr), e.addEventListener("pointerleave", Vr);
  const Ls = new MutationObserver(v.redraw);
  Ls.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Ns(_) {
    const T = r.menu && Qa(_);
    if (!T) return;
    const O = Number(T.dataset.index);
    a[O] && r.menu(a[O], _, T, O);
  }
  e.addEventListener("contextmenu", Ns), window.addEventListener("scroll", Kn, { passive: !0 });
  let $a = 0;
  const es = new ResizeObserver(() => {
    clearTimeout($a), $a = setTimeout(Cs, 100);
  });
  es.observe(e);
  const Is = new IntersectionObserver(
    (_) => {
      j && _.some((T) => T.isIntersecting) && xt();
    },
    { rootMargin: "0px 0px " + Ui + "px 0px" }
  );
  Is.observe(t);
  let Ds = 3, Fs = 0;
  function ts() {
    !r.readAhead || r.sparing || Ds-- <= 0 || ($e = null, d = bm(e, {
      next: (_) => j ? nr(_) : [],
      colour: ie,
      arrived: () => {
        d.freshen() && Ce();
      },
      idle: Nt,
      lost: () => {
        d = null, zr(), Pr(), ft(), Fs = setTimeout(() => {
          ts(), ft();
        }, Hm);
      }
    }));
  }
  return A = e.clientWidth, xt(), ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, T = !1) {
      N++, we = !1;
      for (const O of K?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (r.readAhead && a.length) {
        K = { order: _, beside: T, pictures: [] }, Y = !0, Ft = je();
        return;
      }
      Y = !1, _t(_, T), Ce(), xt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const T = typeof _ == "number" ? _ : null;
      T !== z && (z = T, ce(), V({ total: z }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, T] of rt) r.fillHead(T, o[_], oe(o[_].at));
      if (r.fill)
        for (const [_, T] of l)
          r.fill(T, a[_]), ee(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, T = M, O = b, I = w) {
      K && (Object.assign(K, { order: O, beside: I }), [O, I] = [b, w]);
      const J = _ === g && O === b && I === w;
      if (!(J && T === M)) {
        if (J && (Re || Gn())) {
          Ps(T);
          return;
        }
        g = _, M = T, y = Ra(T), b = O, w = I, A = e.clientWidth, Pr(), ft();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== j && (j = _, Kr(), clearTimeout(Je), _ && (window.scrollTo(0, fe), Cs(), Ce(!0), X ? this.refresh() : ht() ? xt() : ft()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return X = !j, X ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Ft = Ro(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return we = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const T = (I) => I.id === _ || I.m?.some((J) => J.id === _);
      let O = 0;
      for (; ; ) {
        for (; O < a.length; O++) if (T(a[O])) return O;
        if (H) return -1;
        const I = a.length;
        if (await xt(), a.length === I) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      Re && (Kr(), Ce(!0));
      const T = l.get(_);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Km));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (Kr(); _ >= h && !H; ) {
        const J = h;
        if (await xt(), h === J) break;
      }
      const T = s.find((J) => J.to > _);
      if (!T) return null;
      const O = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + T.top - O)), Ce(!0);
      const I = l.get(_);
      return I ? { item: a[_], tile: I } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Kr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Ga = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const T = N, O = xr(a, _, b);
      let I = _;
      for (; I > 0 && xr(a, I - 1, b) === O; ) I--;
      for (; ; ) {
        const J = oe(I), m = a.length;
        if (H || I + J.length < m - ql) return { from: I, day: O, items: J };
        if (await xt(), T !== N || a.length === m) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, T) {
      return a.slice(Math.min(_, T), Math.max(_, T) + 1);
    },
    destroy() {
      N++, j = !1, e.removeEventListener("click", Os), e.removeEventListener("pointerover", Vr), e.removeEventListener("pointerleave", Vr), Ls.disconnect(), v.destroy(), e.removeEventListener("contextmenu", Ns), clearTimeout(Je), e.removeEventListener("pointerdown", Za), window.removeEventListener("pointermove", Ja), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), window.removeEventListener("scroll", Kn), es.disconnect(), Is.disconnect(), clearTimeout($a), clearTimeout(Ye), clearTimeout(Fs), cancelAnimationFrame(ge), cancelAnimationFrame(D), zr(), d?.destroy(), cancelAnimationFrame(Cr), zn?.remove();
    }
  };
}
var r0 = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $i(e, t) {
  Mt(t, !0);
  let r = se(t, "key", 3, ""), a = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, qa), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), v = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), g = se(t, "selectedKeys", 19, () => []), S = se(t, "onActivate", 3, () => {
  }), b = se(t, "onMenu", 3, null), w = se(t, "onDay", 3, () => {
  }), M = se(t, "onOverride", 3, async () => null), y = se(t, "onExcludeFolder", 3, () => {
  }), E = se(t, "onState", 3, () => {
  }), P = se(t, "onSweepStart", 3, () => {
  }), z = se(t, "onSweepMove", 3, () => {
  }), L = se(t, "onSweepEnd", 3, () => {
  }), F = /* @__PURE__ */ ae(null), H = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(null), A = null, N = "", D = "";
  const V = /* @__PURE__ */ U(() => new Set(g())), j = { null: "exclude", exclude: "include", include: "clear" };
  function fe(W) {
    const be = W.toLowerCase().startsWith(Ia.toLowerCase()) ? W.slice(Ia.length + 1) : W;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function Q(W) {
    const be = document.createElement("div");
    be.className = "tile-path", W.appendChild(be);
    const ze = document.createElement("button");
    ze.className = "chip", ze.type = "button", W.appendChild(ze);
    const oe = document.createElement("button");
    oe.className = "dirchip", oe.type = "button", oe.textContent = "Exclude folder", W.appendChild(oe);
  }
  function X(W, be) {
    const ze = W.querySelector(".tile-path");
    ze && (ze.textContent = be.p ? fe(be.p) : "");
    const oe = W.querySelector(".dirchip");
    if (oe) {
      const xe = cu(be.p ?? ""), $ = xe !== "" && jl(v(), xe);
      oe.hidden = xe === "", oe.disabled = $, oe.dataset.state = $ ? "exclude" : "none", oe.title = $ ? `Already excluded: ${xe}` : `Exclude everything in ${xe}, subfolders too`;
    }
    const pe = W.querySelector(".chip");
    pe && (pe.dataset.state = be.o || "none", pe.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", pe.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const K = /* @__PURE__ */ U(() => d() === "off" ? null : u()), we = /* @__PURE__ */ U(() => d() === "beside"), de = U1();
  let he = !0, ce = !1;
  function re() {
    if (he && n(F).clientWidth > 0) {
      const W = Ra(i());
      de.update(A.itemsBetween(0, 1 / 0), n(F).clientWidth, l(), ce, n(K), n(we), W), he = !1;
    }
    return de;
  }
  const ye = (W) => c() ? re().dayAt(W) : void 0;
  let Te = /* @__PURE__ */ ae(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ke() {
    he = !0, n(K) && requestIdleCallback(() => {
      n(F) && n(K) && x(Te, re() && ce ? de.months() : []);
    });
  }
  let Me = null;
  function Oe(W) {
    const be = W.target.closest(".tile");
    if (!be || W.ctrlKey || W.altKey || W.metaKey) return;
    const ze = Number(be.dataset.index);
    if (W.key === "Tab" && W.shiftKey) {
      n(Y).tabIndex = -1, setTimeout(() => n(Y).tabIndex = 0);
      return;
    }
    if (W.key === "Enter" || W.key === " " && h()) {
      W.preventDefault(), W.repeat || S()(A.at(ze).item, be, ze, W.shiftKey);
      return;
    }
    const oe = re().step(ze, W.key, window.innerHeight - n(F).offsetTop, Me);
    oe && (W.preventDefault(), Me = oe.goal, oe.at !== ze && He(oe.at));
  }
  async function He(W) {
    ve(W), A.at(W).tile || await A.walkTo(W), A.focus(W);
  }
  function ve(W) {
    const { top: be, height: ze, lead: oe } = de.rowOf(W), pe = be - oe, xe = ze + oe, $ = h() ? 78 : 14, ge = pe + xe + n(F).offsetTop + $ - window.innerHeight;
    window.scrollY > pe ? window.scrollTo(0, pe) : window.scrollY < ge && window.scrollTo(0, ge);
  }
  function Se() {
    A.finishZoom();
    const W = re().firstBelow(window.scrollY);
    W >= 0 && He(W);
  }
  function Z(W) {
    const be = W.target.closest(".tile"), ze = be && A.at(Number(be.dataset.index)).item;
    if (!ze) return;
    const oe = ze.d ? Sr(ze.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", ze.n > 1 ? `${oe}, stack of ${ze.n}` : oe);
  }
  function le() {
    n(Y).tabIndex = 0, n(Y).addEventListener("focus", Se), n(F).addEventListener("keydown", Oe), n(F).addEventListener("pointerdown", () => Me = null), n(F).addEventListener("focusin", Z);
  }
  function Le(W) {
    const be = document.createElement("span");
    be.className = "tick", W.appendChild(be);
  }
  function We(W, be) {
    W.dataset.selected = n(V).has(po(be)) ? "on" : "off";
  }
  function Ke() {
    const W = document.createElement("div");
    W.className = "day", W.setAttribute("role", "heading"), W.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const ze = document.createElement("button");
    return ze.type = "button", ze.className = "day-all", ze.tabIndex = -1, W.append(be, ze), W;
  }
  function Ne(W, be, ze, oe) {
    const pe = Of(be, ze);
    W.replaceChildren(...["date", "weekday", "month", "year"].map((xe) => {
      const $ = document.createElement("span");
      return $.className = xe, $.textContent = pe[xe], $;
    })), W.classList.toggle("first", ze), W.classList.toggle("leads", oe);
  }
  function Qe(W, { day: be, month: ze, w: oe, beside: pe, leads: xe }, $) {
    W.classList.toggle("beside", pe === !0);
    const [ge, Ye] = W.children;
    pe ? Ne(ge, be, ze, xe) : ge.replaceChildren(...Lf(be, ze, oe).flatMap(([Fe, qe], Ue) => {
      const it = document.createElement("strong");
      return it.textContent = Fe, [Ue ? " · " : "", it, qe && " " + qe];
    }));
    const Ze = be ? Sr(be) : "No date";
    ge.title = h() || !be ? "" : `See only ${Ze}`;
    const nt = h() ? $.filter((Fe) => n(V).has(po(Fe))).length : 0, Ce = nt ? nt === $.length ? "all" : "some" : "none";
    Ye.dataset.state = Ce, Ye.title = Ce === "all" ? "Deselect the whole day" : "Select the whole day", Ye.setAttribute("aria-label", `Select the whole day, ${Ze}`), Ye.setAttribute("aria-pressed", Ce === "some" ? "mixed" : String(Ce === "all"));
  }
  vn(() => (A = n0(n(F), n(H), {
    fetchPage: (W) => t.fetchPage(W),
    thumbHash: ou,
    average: Sh,
    readAhead: !o(),
    sparing: dn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? Q : Le,
    fill: o() ? X : We,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => n(K)),
    beside: en(() => n(we)),
    makeHead: Ke,
    fillHead: Qe,
    head: ({ day: W, at: be }, ze) => {
      ze.target.closest(".day-all, .day-name") && w()(W, be);
    },
    laid: ke,
    menu: b() ? (W, be, ze, oe) => {
      be.preventDefault(), b()(W, ze, oe, be.clientX, be.clientY);
    } : null,
    onState: (W) => {
      ce = W.exhausted ?? ce, ke(), E()(W);
    },
    sweepStart: (W, be) => P()(W, be),
    sweepMove: (W) => z()(W),
    sweepEnd: () => L()(),
    activate: async (W, be, ze, oe) => {
      if (be.target.closest(".dirchip")) {
        y()(W);
        return;
      }
      if (!be.target.closest(".chip")) {
        S()(W, ze, oe, be.shiftKey);
        return;
      }
      const pe = j[W.o ?? "null"];
      W.o = await M()(W, pe), X(ze, W);
    }
  }), N = r(), D = a(), A.setSweeping(h()), A.setActive(c()), o() || le(), () => A?.destroy())), Pt(() => {
    A?.setSweeping(h());
  }), Pt(() => {
    const W = r(), be = a(), ze = s(), oe = c(), pe = l(), xe = i(), $ = n(K), ge = n(we);
    A && (A.setActive(oe), oe && (he = !0, W !== N ? (N = W, x(Te, []), A.setLook(pe, xe), A.reset($, ge)) : (A.setLook(pe, xe, $, ge), be !== D && A.regroup()), D = be, ze !== null && A.setTotal(ze)));
  });
  function st() {
    A?.finishZoom();
  }
  function $e(W) {
    return A?.walkTo(W);
  }
  function dt() {
    return A?.refresh();
  }
  function yt(W) {
    return A?.at(W);
  }
  function Ie(W) {
    A?.focus(W);
  }
  async function Je(W) {
    return await A?.indexOf(W) ?? -1;
  }
  function at(W) {
    A?.flash(W);
  }
  function tt(W, be) {
    return A?.itemsBetween(W, be) ?? [];
  }
  async function Ve(W) {
    return await A?.dayAround(W) ?? { from: W, day: null, items: [] };
  }
  let De = "";
  Pt(() => {
    const W = v().join(`
`);
    !A || W === De || (De = W, A.refill());
  });
  let gt = null, Ot = !1;
  Pt(() => {
    const W = g(), be = h();
    !A || W === gt && be === Ot || (gt = W, Ot = be, A.refill());
  });
  var Ht = {
    finishZoom: st,
    walkTo: $e,
    refresh: dt,
    tileAt: yt,
    focusTile: Ie,
    indexOf: Je,
    flash: at,
    itemsBetween: tt,
    dayAround: Ve
  }, ee = r0();
  At("resize", Qt, () => he = !0);
  var ie = Ge(ee);
  {
    var Pe = (W) => {
      {
        let be = /* @__PURE__ */ U(() => !c());
        Z1(W, {
          dayAt: ye,
          get months() {
            return n(Te);
          },
          get hidden() {
            return n(be);
          }
        });
      }
    };
    ne(ie, (W) => {
      n(K) && W(Pe);
    });
  }
  var Ae = p(ie, 2);
  yn(Ae, (W) => x(Y, W), () => n(Y));
  var rt = p(Ae, 2);
  let lt;
  var et = f(rt);
  return yn(et, (W) => x(H, W), () => n(H)), yn(rt, (W) => x(F, W), () => n(F)), q(() => {
    ue(Ae, "hidden", !c()), lt = Be(rt, 1, "canvas", null, lt, { selecting: h() }), ue(rt, "hidden", !c());
  }), k(e, ee), Et(Ht);
}
const Tu = "photos.stack", ec = { on: !0, level: null };
function a0(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...ec };
  }
  return t === null || typeof t != "object" ? { ...ec } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function s0() {
  return a0(localStorage.getItem(Tu));
}
function tc({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(Tu, JSON.stringify(r)), r;
}
function o0(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function nc(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var l0 = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), i0 = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), c0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), u0 = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), d0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), f0 = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), h0 = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), v0 = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), g0 = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function p0(e, t) {
  Mt(t, !0);
  let r = se(t, "rows", 19, () => []), a = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(S) {
    const b = t.screen.id === 0 && a().find((w) => w.predicate === S.key)?.term;
    return b ? fo(b) : t.screen.label ? t.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(r().map((S) => [
    S.key,
    t.screen.rule === !1 ? null : uu(a(), t.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = On(), h = Ge(v);
  {
    var g = (S) => {
      var b = g0(), w = f(b), M = f(w), y = f(M);
      {
        var E = (Y) => {
          var A = l0();
          k(Y, A);
        };
        ne(y, (Y) => {
          n(i) && Y(E);
        });
      }
      var P = p(y), z = f(P), L = p(P, 3);
      {
        var F = (Y) => {
          var A = i0(), N = f(A);
          q(() => B(N, t.screen.heading[1])), k(Y, A);
        };
        ne(L, (Y) => {
          t.screen.heading[1] && Y(F);
        });
      }
      var H = p(w);
      mt(H, 21, r, Zn, (Y, A, N) => {
        const D = /* @__PURE__ */ U(() => n(u).get(n(A).key));
        var V = v0();
        let j;
        var fe = f(V);
        {
          var Q = (ve) => {
            const Se = /* @__PURE__ */ U(() => l().has(n(A).key));
            var Z = u0(), le = f(Z);
            let Le;
            var We = f(le);
            {
              var Ke = (Ne) => {
                var Qe = c0();
                k(Ne, Qe);
              };
              ne(We, (Ne) => {
                n(Se) && Ne(Ke);
              });
            }
            q(
              (Ne) => {
                Le = Be(le, 1, "check svelte-1v3p82v", null, Le, { on: n(Se) }), ue(le, "aria-checked", n(Se)), ue(le, "aria-label", `Tick ${Ne ?? ""}`);
              },
              [() => c(n(A))]
            ), te("click", le, (Ne) => {
              Ne.stopPropagation(), t.oncheck(n(A), N, Ne.shiftKey);
            }), k(ve, Z);
          };
          ne(fe, (ve) => {
            n(i) && ve(Q);
          });
        }
        var X = p(fe), K = f(X), we = f(K);
        {
          var de = (ve) => {
            var Se = d0(), Z = f(Se);
            q(() => {
              ue(Se, "aria-label", d[n(D)]), ue(Z, "d", n(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(ve, Se);
          };
          ne(we, (ve) => {
            n(D) && ve(de);
          });
        }
        var he = p(K, 2);
        {
          var ce = (ve) => {
            var Se = f0(), Z = f(Se);
            q(
              (le) => {
                ue(Se, "aria-pressed", o() === n(A).key), B(Z, le);
              },
              [() => c(n(A))]
            ), k(ve, Se);
          }, re = (ve) => {
            var Se = Jt();
            q((Z) => B(Se, Z), [() => c(n(A))]), k(ve, Se);
          };
          ne(he, (ve) => {
            t.screen.sheet !== !1 ? ve(ce) : ve(re, -1);
          });
        }
        var ye = p(X), Te = f(ye), ke = p(ye), Me = f(ke), Oe = p(ke);
        {
          var He = (ve) => {
            var Se = h0(), Z = f(Se);
            q(() => B(Z, n(A).detail ?? "")), k(ve, Se);
          };
          ne(Oe, (ve) => {
            t.screen.heading[1] && ve(He);
          });
        }
        q(
          (ve, Se) => {
            j = Be(V, 1, "svelte-1v3p82v", null, j, {
              picked: o() === n(A).key,
              clickable: t.screen.sheet !== !1
            }), Be(K, 1, `mark ${n(D) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(K, "title", d[n(D)] ?? ""), B(Te, ve), B(Me, Se);
          },
          [() => pt(n(A).paths), () => Nn(n(A).bytes)]
        ), te("click", V, () => t.onpick(n(A))), k(Y, V);
      }), q(() => B(z, t.screen.heading[0] ?? "")), k(S, b);
    };
    ne(h, (S) => {
      r().length && S(g);
    });
  }
  k(e, v), Et();
}
Ct(["click"]);
var m0 = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), b0 = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), _0 = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), w0 = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function rc(e, t) {
  Mt(t, !0);
  let r = se(t, "error", 3, !1), a = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  vn(() => (c(), i));
  var u = w0();
  let d;
  var v = f(u);
  {
    var h = (E) => {
      var P = m0();
      k(E, P);
    };
    ne(v, (E) => {
      r() && E(h);
    });
  }
  var g = p(v, 2), S = f(g), b = p(g, 2);
  {
    var w = (E) => {
      var P = b0(), z = f(P);
      q(() => B(z, a().label)), te("click", P, () => {
        a().run(), s()();
      }), k(E, P);
    };
    ne(b, (E) => {
      a() && E(w);
    });
  }
  var M = p(b, 2);
  {
    var y = (E) => {
      var P = _0();
      te("click", P, () => s()()), k(E, P);
    };
    ne(M, (E) => {
      r() && E(y);
    });
  }
  nn(u, (E) => rn?.(E)), q(() => {
    d = Be(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(S, t.text);
  }), At("pointerenter", u, i), At("pointerleave", u, c), te("focusin", u, i), te("focusout", u, c), tr(1, u, () => uo, () => ({ duration: 180 })), tr(2, u, () => uo, () => ({ duration: 120 })), k(e, u), Et();
}
Ct(["focusin", "focusout", "click"]);
var y0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), x0 = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), k0 = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), S0 = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), M0 = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), E0 = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), T0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), A0 = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), R0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), P0 = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), z0 = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function C0(e, t) {
  Mt(t, !0);
  let r = se(t, "version", 3, 0), a = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set()));
  async function d(M) {
    x(c, new Set(n(c)).add(M), !0);
    const y = await t.onload(M), E = new Map(n(l)), P = new Set(n(u));
    y ? (E.set(M, y), P.delete(M)) : P.add(M), x(l, E, !0), x(u, P, !0), x(c, new Set([...n(c)].filter((z) => z !== M)), !0);
  }
  function v(M) {
    if (n(i).has(M)) {
      x(i, new Set([...n(i)].filter((y) => y !== M)), !0);
      return;
    }
    x(i, new Set(n(i)).add(M), !0), n(l).has(M) || d(M);
  }
  let h = -1;
  Pt(() => {
    const M = r();
    if (M !== h) {
      h = M, n(i).has(t.root) || x(i, new Set(n(i)).add(t.root), !0);
      for (const y of n(i)) d(y);
    }
  });
  const g = /* @__PURE__ */ U(() => {
    const M = [], y = (L, F, H, Y, A, N) => {
      const D = n(l).get(L), V = n(i).has(L);
      if (M.push({
        key: L,
        name: F,
        depth: H,
        paths: Y,
        bytes: A,
        deeper: N,
        expanded: V,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(c).has(L),
        failed: n(u).has(L),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: jl(a(), L)
      }), !(!V || !D))
        for (const j of D.children)
          y(j.path, j.name, H + 1, j.paths, j.bytes, j.deeper);
    }, E = n(l).get(t.root), P = E ? E.children.reduce((L, F) => L + F.paths, 0) + E.here.paths : 0, z = E ? E.children.reduce((L, F) => L + F.bytes, 0) + E.here.bytes : 0;
    return y(t.root, t.root, 0, P, z, !0), M;
  }), S = 8;
  var b = z0(), w = p(f(b), 2);
  mt(w, 17, () => n(g), (M) => M.key, (M, y) => {
    var E = P0(), P = Ge(E);
    let z;
    var L = f(P);
    let F;
    var H = p(L, 2);
    {
      var Y = (ke) => {
        var Me = x0(), Oe = f(Me);
        {
          var He = (Se) => {
            var Z = Jt("…");
            k(Se, Z);
          }, ve = (Se) => {
            var Z = y0(), le = f(Z);
            q(() => ue(le, "d", n(y).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Se, Z);
          };
          ne(Oe, (Se) => {
            n(y).loading ? Se(He) : Se(ve, -1);
          });
        }
        q(() => {
          ue(Me, "aria-expanded", n(y).expanded), ue(Me, "aria-label", `${n(y).expanded ? "Close" : "Open"} ${n(y).name ?? ""}`), ue(Me, "title", n(y).expanded ? "Close" : "Open");
        }), te("click", Me, () => v(n(y).key)), k(ke, Me);
      }, A = (ke) => {
        var Me = k0();
        k(ke, Me);
      };
      ne(H, (ke) => {
        n(y).deeper ? ke(Y) : ke(A, -1);
      });
    }
    var N = p(H, 2);
    {
      var D = (ke) => {
        var Me = S0(), Oe = f(Me);
        q(() => B(Oe, n(y).key)), k(ke, Me);
      }, V = (ke) => {
        var Me = M0(), Oe = f(Me);
        q(() => {
          ue(Me, "title", `Show the kept files in ${n(y).key ?? ""}`), B(Oe, n(y).name);
        }), te("click", Me, () => t.onpick(n(y))), k(ke, Me);
      };
      ne(N, (ke) => {
        n(y).depth === 0 ? ke(D) : ke(V, -1);
      });
    }
    var j = p(N, 2), fe = f(j), Q = p(j, 2), X = f(Q), K = p(Q, 2), we = f(K);
    {
      var de = (ke) => {
        var Me = E0();
        q(() => {
          Me.disabled = o() || n(y).excluded, ue(Me, "aria-label", `Exclude ${n(y).name ?? ""}`), ue(Me, "title", n(y).excluded ? "Already excluded" : `Exclude everything in ${n(y).key}, subfolders included. Saved at once.`);
        }), te("click", Me, () => t.onexclude(n(y))), k(ke, Me);
      };
      ne(we, (ke) => {
        n(y).depth > 0 && ke(de);
      });
    }
    var he = p(P, 2);
    {
      var ce = (ke) => {
        var Me = T0();
        let Oe;
        q((He) => Oe = Lt(Me, "", Oe, He), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, S) * 11 + 24}px`
          })
        ]), k(ke, Me);
      }, re = (ke) => {
        var Me = A0();
        let Oe;
        var He = f(Me);
        q(
          (ve, Se, Z) => {
            Oe = Lt(Me, "", Oe, ve), B(He, `${Se ?? ""} files directly inside · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(y).depth, S) * 11 + 24}px`
            }),
            () => pt(n(y).here.paths),
            () => Nn(n(y).here.bytes)
          ]
        ), k(ke, Me);
      };
      ne(he, (ke) => {
        n(y).expanded && n(y).failed ? ke(ce) : n(y).expanded && n(y).here && n(y).here.paths > 0 && ke(re, 1);
      });
    }
    var ye = p(he, 2);
    {
      var Te = (ke) => {
        var Me = R0();
        let Oe;
        q((He) => Oe = Lt(Me, "", Oe, He), [
          () => ({
            "padding-left": `${Math.min(n(y).depth, S) * 11 + 24}px`
          })
        ]), k(ke, Me);
      };
      ne(ye, (ke) => {
        n(y).truncated && ke(Te);
      });
    }
    q(
      (ke, Me, Oe) => {
        z = Be(P, 1, "row svelte-pucy57", null, z, {
          picked: s() === n(y).key,
          gone: n(y).excluded
        }), F = Lt(L, "", F, ke), B(fe, Me), B(X, Oe);
      },
      [
        () => ({ width: `${Math.min(n(y).depth, S) * 11}px` }),
        () => pt(n(y).paths),
        () => Nn(n(y).bytes)
      ]
    ), k(M, E);
  }), k(e, b), Et();
}
Ct(["click"]);
var O0 = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), L0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), N0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), I0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), D0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), F0 = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), j0 = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), B0 = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function q0(e, t) {
  Mt(t, !0);
  const r = "photos.glass", a = [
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
  let i = /* @__PURE__ */ ae(Tt(qf())), c = /* @__PURE__ */ ae(!0), u = /* @__PURE__ */ ae(!1), d = /* @__PURE__ */ ae(Tt(Il())), v = /* @__PURE__ */ ae(Tt(window.innerWidth));
  const h = (D) => n(d) === "light" ? D.light : D.dark, g = (D) => D in Qr ? Qr : yr, S = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(n(i), null, 2));
  vn(() => {
    const D = localStorage.getItem(r);
    if (D)
      try {
        x(i, Do(JSON.parse(D)), !0);
        return;
      } catch {
      }
    Ol();
  });
  function w(D) {
    x(i, Do({ ...n(i), ...D }), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(u, !1);
  }
  function M(D) {
    x(i, Do(D), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(u, !1);
  }
  function y(D) {
    w({ [D]: g(D)[D] });
  }
  function E() {
    x(d, Dl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(b)), x(u, !0);
  }
  var z = B0();
  let L;
  var F = f(z), H = p(f(F), 4), Y = f(H), A = p(F, 2);
  {
    var N = (D) => {
      var V = j0();
      {
        const Le = (Ke, Ne = zt, Qe = zt, st = zt) => {
          var $e = O0();
          let dt;
          q(() => {
            dt = Be($e, 1, "undo svelte-1hh0fwb", null, dt, { idle: !Qe() }), ue($e, "aria-label", `Reset ${Ne() ?? ""}`);
          }), te("click", $e, function(...yt) {
            st()?.apply(this, yt);
          }), k(Ke, $e);
        };
        var j = p(f(V), 2);
        mt(j, 17, () => a, Zn, (Ke, Ne) => {
          var Qe = N0(), st = f(Qe), $e = f(st), dt = p(st, 2), yt = f(dt), Ie = p(dt, 2);
          mt(Ie, 17, () => n(Ne).rows, Zn, (Je, at) => {
            var tt = /* @__PURE__ */ U(() => ra(n(at), 5));
            let Ve = () => n(tt)[0], De = () => n(tt)[1], gt = () => n(tt)[2], Ot = () => n(tt)[3], Ht = () => n(tt)[4];
            const ee = /* @__PURE__ */ U(() => n(i)[Ve()] !== g(Ve())[Ve()]), ie = /* @__PURE__ */ U(() => typeof Ot() == "function" ? Ot()(n(v)) : Ot());
            var Pe = L0();
            let Ae;
            var rt = f(Pe), lt = f(rt), et = p(rt, 2), W = p(et, 2), be = p(W, 2);
            Le(be, De, () => n(ee), () => () => y(Ve())), q(() => {
              Ae = Be(Pe, 1, "row svelte-1hh0fwb", null, Ae, { moved: n(ee) }), B(lt, De()), ue(et, "min", gt()), ue(et, "max", n(ie)), ue(et, "step", Ht()), ue(et, "aria-label", De()), wr(et, n(i)[Ve()]), ue(W, "min", gt()), ue(W, "max", n(ie)), ue(W, "step", Ht()), ue(W, "aria-label", `${De() ?? ""} value`), wr(W, n(i)[Ve()]);
            }), te("input", et, (ze) => w({ [Ve()]: Number(ze.currentTarget.value) })), te("input", W, (ze) => w({ [Ve()]: Number(ze.currentTarget.value) })), k(Je, Pe);
          }), q(() => {
            B($e, n(Ne).title), B(yt, n(Ne).note);
          }), k(Ke, Qe);
        });
        var fe = p(j, 2), Q = f(fe), X = p(fe, 2), K = f(X), we = p(X, 2);
        mt(we, 17, () => Bf, Zn, (Ke, Ne) => {
          const Qe = /* @__PURE__ */ U(() => h(n(Ne))), st = /* @__PURE__ */ U(() => n(i)[n(Qe)]), $e = /* @__PURE__ */ U(() => n(Ne).base[n(Qe)]);
          var dt = D0(), yt = f(dt), Ie = f(yt), Je = p(Ie), at = f(Je), tt = p(yt, 2), Ve = f(tt), De = p(tt, 2);
          mt(De, 17, () => o, Zn, (ee, ie) => {
            var Pe = /* @__PURE__ */ U(() => ra(n(ie), 3));
            let Ae = () => n(Pe)[0], rt = () => n(Pe)[1], lt = () => n(Pe)[2];
            const et = /* @__PURE__ */ U(() => n(st)[Ae()] !== n($e)[Ae()]);
            var W = I0();
            let be;
            var ze = f(W), oe = f(ze), pe = p(ze, 2), xe = p(pe, 2), $ = p(xe, 2);
            Le($, rt, () => n(et), () => () => w({
              [n(Qe)]: { ...n(st), [Ae()]: n($e)[Ae()] }
            })), q(() => {
              be = Be(W, 1, "row svelte-1hh0fwb", null, be, { moved: n(et) }), B(oe, rt()), ue(pe, "max", lt()), ue(pe, "step", lt() === 1 ? 0.01 : 1), ue(pe, "aria-label", `${n(d) ?? ""} ${s[n(Ne).dark].title ?? ""} ${rt() ?? ""}`), wr(pe, n(st)[Ae()]), ue(xe, "max", lt()), ue(xe, "step", lt() === 1 ? 0.01 : 1), ue(xe, "aria-label", `${n(d) ?? ""} ${s[n(Ne).dark].title ?? ""} ${rt() ?? ""} value`), wr(xe, n(st)[Ae()]);
            }), te("input", pe, (ge) => w({
              [n(Qe)]: {
                ...n(st),
                [Ae()]: Number(ge.currentTarget.value)
              }
            })), te("input", xe, (ge) => w({
              [n(Qe)]: {
                ...n(st),
                [Ae()]: Number(ge.currentTarget.value)
              }
            })), k(ee, W);
          });
          var gt = p(De, 2);
          let Ot;
          var Ht = f(gt);
          q(
            (ee, ie) => {
              B(Ie, `${s[n(Ne).dark].title ?? ""} `), B(at, n(d)), B(Ve, s[n(Ne).dark].note), Ot = Lt(gt, "", Ot, ee), B(Ht, ie);
            },
            [
              () => ({ background: S(n(st)) }),
              () => S(n(st))
            ]
          ), k(Ke, dt);
        });
        var de = p(we, 2), he = p(f(de), 4);
        let We;
        var ce = f(he), re = f(ce), ye = p(ce, 2);
        Le(ye, () => "Blur at the edge", () => n(i).blurEdge !== Qr.blurEdge, () => () => y("blurEdge"));
        var Te = p(de, 2), ke = p(f(Te), 4);
        mt(ke, 21, () => l, Zn, (Ke, Ne) => {
          var Qe = /* @__PURE__ */ U(() => ra(n(Ne), 2));
          let st = () => n(Qe)[0], $e = () => n(Qe)[1];
          var dt = F0(), yt = f(dt), Ie = f(yt), Je = p(yt);
          q(() => {
            B(Ie, st()), B(Je, ` — ${$e() ?? ""}`);
          }), k(Ke, dt);
        });
        var Me = p(Te, 2), Oe = p(f(Me), 4), He = f(Oe), ve = p(He, 2), Se = p(ve, 2), Z = f(Se), le = p(Oe, 2);
        q(() => {
          B(Q, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(K, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), We = Be(he, 1, "row toggle svelte-1hh0fwb", null, We, { moved: n(i).blurEdge !== Qr.blurEdge }), wf(re, n(i).blurEdge), B(Z, n(u) ? "Copied" : "Copy"), wr(le, n(b));
        }), te("click", X, E), te("change", re, (Ke) => w({ blurEdge: Ke.currentTarget.checked })), te("click", He, () => M(yr)), te("click", ve, () => M(Qr)), te("click", Se, P);
      }
      k(D, V);
    };
    ne(A, (D) => {
      n(c) && D(N);
    });
  }
  q(() => {
    L = Be(z, 1, "tuner svelte-1hh0fwb", null, L, { folded: !n(c) }), ue(H, "title", n(c) ? "Fold away" : "Open"), B(Y, n(c) ? "–" : "+");
  }), Zc("innerWidth", (D) => x(v, D, !0)), te("click", H, () => x(c, !n(c))), k(e, z), Et();
}
Ct(["click", "input", "change"]);
function Zo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var H0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Y0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), U0 = /* @__PURE__ */ R('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), W0 = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), K0 = /* @__PURE__ */ R("<h2> </h2>"), G0 = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), V0 = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), X0 = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Z0 = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), J0 = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Q0 = /* @__PURE__ */ R("<!> <!> <!>", 1), $0 = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), eb = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), tb = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), nb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), rb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), ab = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), sb = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), ob = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), lb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), ib = /* @__PURE__ */ R('<button class="svelte-1n46o8q">Add photos</button>'), cb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), ub = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), db = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function fb(e, t) {
  Mt(t, !0);
  const r = location.pathname === "/tune", a = new zv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => a.current ? jp : op);
  let o = /* @__PURE__ */ ae("grid"), l = /* @__PURE__ */ ae(0), i = /* @__PURE__ */ ae(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ae(Tt([])), u = /* @__PURE__ */ ae(null), d = /* @__PURE__ */ ae(null), v = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ ae(null), g = /* @__PURE__ */ ae(null), S = /* @__PURE__ */ ae(null), b = /* @__PURE__ */ ae(null), w = /* @__PURE__ */ ae(null), M = /* @__PURE__ */ ae(!1), y = /* @__PURE__ */ ae(!1), E = /* @__PURE__ */ ae(!1), P = /* @__PURE__ */ ae(!1), z = /* @__PURE__ */ ae(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), L = /* @__PURE__ */ ae(null), F = /* @__PURE__ */ ae(null), H = /* @__PURE__ */ ae(null), Y = /* @__PURE__ */ ae(0);
  function A() {
    const m = new URLSearchParams(location.search).get("person");
    return !m || !/^[1-9][0-9]*$/.test(m) ? {} : (history.replaceState(null, "", location.pathname), { person: [m] });
  }
  let N = /* @__PURE__ */ ae(null), D = /* @__PURE__ */ ae(Tt(A())), V = /* @__PURE__ */ ae("newest");
  const j = /* @__PURE__ */ U(() => n(V) === "newest" || n(V) === "oldest");
  let fe = /* @__PURE__ */ ae(Tt(
    tg()
    // how much each style counts in Best photos, remembered too
  ));
  const Q = /* @__PURE__ */ U(() => n(N)?.mix?.sorts.includes(n(V)) ? n(N).mix.groups : null);
  let X = /* @__PURE__ */ ae(Tt(
    Nf()
    // "above" their days, "beside" them, or "off"
  )), K = /* @__PURE__ */ ae(Tt(s0())), we = /* @__PURE__ */ ae(Tt(
    Lg()
    // how large the photographs are drawn, remembered too
  )), de = /* @__PURE__ */ ae(null), he = /* @__PURE__ */ ae(null), ce = /* @__PURE__ */ ae(null), re = /* @__PURE__ */ ae(null), ye = /* @__PURE__ */ ae(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Te = /* @__PURE__ */ U(() => n(ce) ? n(re) : n(he)), ke = /* @__PURE__ */ U(() => n(ce) ? n(ye) : n(z)), Me = /* @__PURE__ */ U(() => n(o) === "grid" && !n(ce) && n(z).total === null ? n(F) : null);
  let Oe = /* @__PURE__ */ ae(null), He = /* @__PURE__ */ ae(!1), ve = /* @__PURE__ */ ae(Tt([])), Se = /* @__PURE__ */ ae(null), Z = null;
  const le = /* @__PURE__ */ U(() => pi[n(l)]), Le = /* @__PURE__ */ U(() => n(le).table !== !1), We = /* @__PURE__ */ U(() => n(Le) || n(le).tree === !0), Ke = /* @__PURE__ */ U(() => n(le).sheet !== !1 && (n(d) !== null || !n(We))), Ne = /* @__PURE__ */ U(() => ({
    sort: n(V),
    ...n(Q) && { mix: $v(Qv(n(fe), n(Q))) },
    ...Object.fromEntries(Object.entries(n(D)).filter(([, m]) => m.length > 0))
  })), Qe = /* @__PURE__ */ U(() => ({ ...n(Ne), ...nc(n(K)) })), st = /* @__PURE__ */ U(() => n(D).kind?.length ? { kind: n(D).kind } : {}), $e = /* @__PURE__ */ U(() => ({ sort: "oldest", day: n(ce)?.day, ...n(st) })), dt = /* @__PURE__ */ U(() => ({ ...n($e), ...nc(n(K)) })), yt = /* @__PURE__ */ U(() => n(K).on ? "deck" : "plain"), Ie = /* @__PURE__ */ U(() => n(ve).map((m) => m.key)), Je = /* @__PURE__ */ U(() => q1(n(ve))), at = /* @__PURE__ */ U(() => Su(n(K)));
  Pt(() => {
    n(at), en(() => {
      x(ve, [], !0), n(
        H
        // it would bring back stacks that are gone
      )?.undo && x(H, null);
    });
  }), Pt(() => {
    n(Qe), en(() => {
      x(Se, null);
    });
  });
  const tt = (m) => n(o) === "grid" ? `grid:${JSON.stringify(m)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, Ve = /* @__PURE__ */ U(() => tt(n(Ne))), De = /* @__PURE__ */ U(() => tt(n(Qe))), gt = /* @__PURE__ */ U(() => n(le).rule === !1 || n(v).size === 0 ? [] : n(c).filter((m) => n(v).has(m.key)).map((m) => n(le).toRule(m, n(i))).filter((m) => m && uu(n(g)?.rules ?? [], m) !== "exclude")), Ot = /* @__PURE__ */ U(() => (n(g)?.rules ?? []).filter((m) => m.decision === "exclude" && m.term?.column === "dir_under").map((m) => String(m.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ht = Tf();
  function ee(m, C = null) {
    const { text: G, again: _e, soon: Ee } = Hp(m, dn);
    if (dn && C && _e && n(o) === "grid" && !n(ce) && n(z).total === null) {
      const ct = String(m).includes("/api/") ? "Your photos did not load" : G;
      x(
        F,
        {
          text: ct,
          soon: Ee,
          retries: new Set(n(F)?.retries).add(C)
        },
        !0
      );
      return;
    }
    const ot = new Set(n(L)?.retries);
    C && _e && ot.add(C), x(L, { text: G, retries: ot }, !0);
  }
  function ie() {
    const { retries: m } = n(L);
    x(L, null);
    for (const C of m) C();
  }
  function Pe() {
    for (const m of n(F).retries) m();
  }
  Pt(() => {
    if (!n(Me)?.soon) return;
    const m = setInterval(() => document.hidden || Pe(), 2e4);
    return () => clearInterval(m);
  });
  async function Ae(m, C = null) {
    try {
      return n(L)?.retries.size || x(L, null), await m();
    } catch (G) {
      return ee(G, C), null;
    }
  }
  function rt(m, { undo: C = null } = {}) {
    x(H, { text: m, undo: C }, !0);
  }
  const lt = () => n(Te)?.refresh();
  async function et(m) {
    const C = await m;
    return n(L)?.retries.has(lt) && x(L, null), C;
  }
  function W({ error: m, ...C }) {
    return m && ee(m, lt), C;
  }
  const be = Jc(
    () => {
      x(y, !0), Ae(async () => {
        const m = n(d), C = m?.at === "end" || m?.at === void 0 ? void 0 : 0, { stale: G, value: _e } = await Ht(() => It.counts(m, C));
        G || (x(g, _e, !0), x(S, m, !0));
      }).finally(() => {
        x(y, !1);
      });
    },
    220
  );
  async function ze() {
    x(b, "loading");
    const m = await Ae(() => It.files());
    x(b, m, !0), x(M, !1), x(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function oe(m = !1) {
    if (n(o) !== "triage" || !n(Le)) {
      x(c, [], !0);
      return;
    }
    x(P, !0);
    const C = n(le).name === "source_folder" && n(i) ? { root: n(i) } : {};
    m && (C.live = "1");
    const G = await Ae(() => It.screen(n(le).name, C));
    x(c, G?.rows ?? [], !0), x(P, !1);
  }
  let pe = !1;
  Pt(() => {
    n(l), n(o), en(() => {
      x(u, null), x(d, null), x(i, null), Ze(), n(o) === "triage" && (oe(), be.now(), pe || (pe = !0, ze()));
    });
  }), Pt(() => {
    n(i), en(() => {
      n(o) === "triage" && (Ze(), oe());
    });
  });
  async function xe() {
    await Ae(
      async () => {
        x(N, await It.facets(), !0);
      },
      xe
    );
  }
  vn(xe), Pt(() => {
    if (!n(N)) return;
    const m = n(N).stacking?.levels ?? [];
    en(() => {
      const C = o0(n(K), m);
      C !== n(K) && x(K, tc(C), !0);
    });
  });
  function $(m, C) {
    x(D, { ...n(D), [m]: C }, !0);
  }
  function ge(m) {
    if (n(le).sheet !== !1) {
      if (n(le).drill && !n(i)) {
        x(u, m.key, !0), x(
          d,
          {
            ...n(le).toRule(m, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, m.key, !0), be();
        return;
      }
      x(u, m.key, !0), x(
        d,
        {
          ...n(le).toRule(m, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Ye(m, C, G) {
    const _e = new Set(n(v)), Ee = !_e.has(m.key), ot = G && n(h) !== null ? n(c).findIndex((ut) => ut.key === n(h)) : -1, [ct, wt] = ot < 0 ? [C, C] : ot < C ? [ot, C] : [C, ot];
    for (let ut = ct; ut <= wt; ut++)
      Ee ? _e.add(n(c)[ut].key) : _e.delete(n(c)[ut].key);
    x(v, _e, !0), x(h, m.key, !0);
  }
  function Ze() {
    x(v, /* @__PURE__ */ new Set(), !0), x(h, null);
  }
  function nt(m) {
    x(d, m, !0), x(
      u,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ce(m = !1) {
    x(d, null), x(u, null), m && x(i, null), be.now();
  }
  async function Fe() {
    x(
      M,
      !0
      // the distinct-content number now says so on its face
    ), Tc(Y), await oe(), be.now();
  }
  async function qe() {
    if (!n(d)) return;
    x(E, !0);
    const m = n(d).at === "end" ? void 0 : 0, C = await Ae(() => It.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(le).id} ${n(le).title}`
      },
      m
    ));
    x(E, !1), C && (x(d, null), x(u, null), await Fe());
  }
  async function Ue() {
    const m = n(gt);
    if (!m.length) {
      Ze();
      return;
    }
    x(E, !0);
    for (const C of m)
      if (!await Ae(() => It.addRule({
        column: C.column,
        op: C.op,
        value: C.value,
        decision: "exclude",
        note: `screen ${n(le).id} ${n(le).title}`
      }))) break;
    x(E, !1), Ze(), x(d, null), x(u, null), await Fe();
  }
  async function it(m) {
    if (!m || jl(n(Ot), m)) return;
    x(E, !0);
    const C = await Ae(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: m,
      decision: "exclude",
      note: `screen ${n(le).id} ${n(le).title}`
    }));
    x(E, !1), C && await Fe();
  }
  const ht = (m) => it(cu(m.p ?? "")), vt = (m) => it(m.key);
  async function ft(m) {
    x(E, !0), await Ae(() => It.deleteRule(m.id)), x(E, !1), await Fe();
  }
  async function Nt(m, C) {
    x(E, !0), await Ae(() => It.moveRule(m.id, C)), x(E, !1), await Fe();
  }
  async function Ft() {
    await Ae(async () => {
      x(N, await It.facets(), !0);
    });
  }
  async function xt(m, C) {
    const G = await Ae(() => It.override(m.s, C));
    return G ? (x(M, !0), be(), G.decision) : m.o ?? null;
  }
  async function Wt(m) {
    if (n(o) !== "grid") return It.page(n(d), m);
    const C = n(De), G = m ? 1e3 : 200, _e = await et(It.photos({ limit: G, ...n(Qe), ...m || {} }));
    return n(ve).length && C === n(De) && x(ve, j1(n(ve), _e.photos.map(ya)), !0), _e;
  }
  const me = (m) => m.m ?? [{ id: m.id, s: m.s, w: m.w, h: m.h }];
  function je(m, C, G, _e = !1) {
    if (n(o) === "grid") {
      if (n(He) && !n(ce)) {
        if (_e && n(Se) !== null) {
          const Ee = n(he)?.itemsBetween(n(Se), G) ?? [];
          x(ve, Wo(n(ve), Ee.map(ya), !_t(m)), !0);
        } else
          x(ve, zi(n(ve), ya(m)), !0);
        x(Se, G, !0);
        return;
      }
      Xe(m, C, G);
      return;
    }
    Ae(() => It.revealOrigin(m.id));
  }
  function Xe(m, C, G) {
    x(
      de,
      {
        name: m.k ?? null,
        frames: me(m),
        cover: m.id,
        origin: C && e0(C),
        prints: C ? t0(C) : /* @__PURE__ */ new Map(),
        at: G,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const _t = (m) => n(ve).some((C) => C.key === po(m));
  function Gt(m, C) {
    Z = {
      from: n(ve),
      adding: m === null || !_t(m)
    }, C !== null && x(Se, C, !0);
  }
  function Kt(m) {
    x(ve, Wo(Z.from, m.map(ya), Z.adding), !0);
  }
  function jt() {
    Z = null;
  }
  function Bt() {
    x(ve, [], !0), x(Se, null);
  }
  function mn() {
    const m = n(ve);
    Bt(), !(m.length < 2) && rt("Selection cleared", {
      undo: () => {
        x(He, !0), x(ve, m, !0);
      }
    });
  }
  function fr(m, C) {
    x(He, !0), x(ve, zi(n(ve), ya(m)), !0), x(Se, C, !0);
  }
  async function nr(m, C = !1) {
    const G = n(De), { from: _e, items: Ee } = await n(he)?.dayAround(m) ?? { from: m, items: [] };
    !Ee.length || G !== n(De) || (x(He, !0), x(ve, Wo(n(ve), Ee.map(ya), C || !Ee.every(_t)), !0), x(Se, _e, !0));
  }
  function bn(m, C) {
    n(He) ? nr(C) : m && va({ day: m }, C);
  }
  const an = /* @__PURE__ */ U(() => n(de) !== null && Zo(n(de).at, -1, n(ke).count, n(ke).exhausted) !== null), Kn = /* @__PURE__ */ U(() => n(de) !== null && Zo(n(de).at, 1, n(ke).count, n(ke).exhausted) !== null), _n = 120;
  let hr = !1, Ur = 0;
  async function Pr(m, C = !1) {
    const G = performance.now();
    if (!n(de) || hr || C && G - Ur < _n) return;
    const _e = Zo(n(de).at, m, n(ke).count, n(ke).exhausted);
    if (_e !== null) {
      Ur = G, hr = !0;
      try {
        const Ee = await n(Te)?.walkTo(_e);
        if (!Ee || !n(de)) return;
        Xe(Ee.item, Ee.tile, _e), n(de).still = !0;
      } finally {
        hr = !1;
      }
    }
  }
  Pt(() => {
    const m = n(de)?.at;
    if (m === void 0 || dn && !n(de).still) return;
    const C = setTimeout(
      () => {
        for (const G of [m + 1, m - 1]) {
          const _e = G >= 0 && G < n(ke).count ? n(Te)?.tileAt(G)?.item : null;
          _e && !(dn && _e.m) && (new Image().src = ho(_e.s));
        }
      },
      200
    );
    return () => clearTimeout(C);
  });
  async function Re() {
    const m = n(de)?.at ?? null;
    x(de, null), await Hr(), m !== null && n(Te)?.focusTile(m);
  }
  function xn(m) {
    Ae(() => It.revealPhoto(m.id));
  }
  let Gn = /* @__PURE__ */ ae(!1);
  async function Ha(m) {
    if (n(Gn)) return !1;
    x(Gn, !0);
    try {
      return await Ae(async () => (await It.fixStack(m), !0)) ? (n(
        ce
        // hidden, so it waits until it is shown
      ) && n(he)?.refresh(), await n(Te)?.refresh(), !0) : !1;
    } finally {
      x(Gn, !1);
    }
  }
  async function Ya(m, C) {
    const { frames: G, cover: _e, taken: Ee } = n(de), ot = m === "cover" ? Gp(G, C) : m === "remove" ? Vp(C) : Xp(G, Ee);
    if (!await Ha(ot) || (rt(m === "reset" && G.length === 1 ? "Put back in its stack" : Wr[m]), !n(de))) return;
    const ct = m === "remove" ? G.filter((gn) => gn.id !== C.id) : G, wt = m === "cover" ? C : ct.find((gn) => gn.id === _e) ?? ct[0], ut = await n(Te)?.indexOf(wt.id) ?? -1;
    if (!n(de)) return;
    if (ut < 0) {
      x(de, null);
      return;
    }
    const { item: bt, tile: Dt } = n(Te).tileAt(ut);
    Xe(bt, Dt, ut), n(de).still = !0, n(de).taken = m === "remove" ? [...Ee, C.s] : m === "reset" ? [] : Ee;
  }
  const Wr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Rs() {
    const [m] = n(ve)[0].ids, { photos: C } = n(Je);
    if (!await Ha(Kp(n(ve)))) return;
    Bt(), rt(`Stacked ${pt(C)} photos`);
    const G = await n(he)?.indexOf(m) ?? -1;
    G >= 0 && n(he).flash(G);
  }
  function Ps(m, C, G, _e, Ee) {
    x(Oe, { item: m, tile: C, at: G, x: _e, y: Ee }, !0);
  }
  function da() {
    const m = n(Oe)?.at ?? null;
    x(Oe, null), m !== null && n(Te)?.focusTile(m);
  }
  function Ao({ item: m, tile: C, at: G }) {
    return [
      {
        label: m.m?.length > 1 ? "Open stack" : "Open",
        run: () => Xe(m, C, G)
      },
      ...n(ce) ? [] : [
        {
          label: "Same day",
          run: () => va({ photo: m.id }, G)
        }
      ],
      ...dn ? [] : [{ label: "Show in folder", run: () => xn(m) }],
      ...n(ce) ? [] : [
        {
          label: _t(m) ? "Deselect" : "Select",
          run: () => fr(m, G)
        }
      ],
      ...n(He) && !n(ce) && n(j) && n(X) !== "off" ? [{ label: "Select whole day", run: () => nr(G, !0) }] : []
    ];
  }
  const zs = (m) => It.day({ photo: m, ...n(st) }).catch(() => null), fa = (m) => location.pathname + (m ? `?day=${m}` : "");
  async function Ua(m, C) {
    const G = await Ae(() => It.day({ ...m, ...n(st) }), C);
    return G && !G.day && rt("That photo has no date, so it is not in any day"), G?.day ? G : null;
  }
  let ha = null;
  async function va(m, C) {
    const G = await Ua(m, () => va(m, C));
    if (!G || n(ce)) return;
    const _e = m.photo ?? null;
    x(de, null), ha = C, n(
      he
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _e, entered: !0 }, "", fa(G.day)), x(ce, { ...G, photo: _e }, !0);
  }
  async function Wa(m) {
    const C = await Ua({ day: m }, () => Wa(m));
    !C || !n(ce) || (history.replaceState({ ...history.state, photo: null }, "", fa(C.day)), x(ce, { ...C, photo: null }, !0));
  }
  function Ka() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fa(null)), zr();
  }
  async function zr() {
    x(de, null), x(Oe, null), n(ce) && (x(ce, null), await Hr(), ha !== null && n(he)?.flash(ha), ha = null);
  }
  async function ga() {
    const m = new URLSearchParams(location.search).get("day"), C = m ? await Ua({ day: m }, ga) : null;
    if (!C) {
      zr();
      return;
    }
    x(de, null), x(Oe, null), x(ce, { ...C, photo: history.state?.photo ?? null }, !0);
  }
  vn(ga), Pt(() => {
    const m = n(ce)?.photo, C = n(re);
    !m || !C || en(async () => {
      const G = await C.indexOf(m);
      G < 0 || n(ce)?.photo !== m || (await C.walkTo(G), C.flash(G));
    });
  });
  const Kr = (m) => et(It.photos({ limit: 500, ...n(dt), ...m || {} }));
  async function Ro() {
    const { photos: m } = n(Je);
    try {
      await navigator.clipboard.writeText(Y1(
        {
          stacking: n(K),
          sort: n(V),
          filters: n(D)
        },
        n(ve)
      )), rt(`Copied the ${m === 1 ? "id" : "ids"} of ${pt(m)} ${m === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        L,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Cs(m) {
    m.key !== "Escape" || n(o) !== "grid" || n(de) || n(Oe) || document.querySelector(".popover") || (n(ce) ? Ka() : n(ve).length ? mn() : x(He, !1));
  }
  Pt(() => {
    document.title = n(ce) ? `${Sr(n(ce).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ga = db();
  At("popstate", Qt, ga), At("keydown", Qt, Cs, !0);
  var qt = Ge(Ga);
  {
    var Cr = (m) => {
      var C = U0(), G = f(C);
      {
        var _e = (ct) => {
          var wt = H0();
          k(ct, wt);
        }, Ee = (ct) => {
          var wt = Y0(), ut = Ge(wt), bt = f(ut), Dt = p(ut, 2);
          q(() => B(bt, n(Me).text)), te("click", Dt, Pe), k(ct, wt);
        };
        ne(G, (ct) => {
          n(Me).soon ? ct(_e) : ct(Ee, -1);
        });
      }
      var ot = p(G, 2);
      te("click", ot, () => Ae(It.signOut)), k(m, C);
    }, zn = (m) => {
      var C = On(), G = Ge(C);
      {
        let _e = /* @__PURE__ */ U(() => n(j) ? n(X) : null), Ee = /* @__PURE__ */ U(() => !dn && n(K).on && n(ve).length > 1 ? Rs : null), ot = /* @__PURE__ */ U(() => dn ? () => Ae(It.signOut) : null);
        lf(G, () => n(s), (ct, wt) => {
          wt(ct, {
            get facets() {
              return n(N);
            },
            get filters() {
              return n(D);
            },
            get sort() {
              return n(V);
            },
            get dates() {
              return n(_e);
            },
            get stacking() {
              return n(K);
            },
            get total() {
              return n(ke).total;
            },
            get tiles() {
              return n(ke).tiles;
            },
            get stacked() {
              return n(ke).stacked;
            },
            get loading() {
              return n(ke).loading;
            },
            get day() {
              return n(ce);
            },
            onday: Wa,
            onleaveday: Ka,
            get selecting() {
              return n(He);
            },
            get selectedTally() {
              return n(Je);
            },
            onfilter: $,
            onsort: (ut) => x(V, ut, !0),
            get mixes() {
              return n(Q);
            },
            get mix() {
              return n(fe);
            },
            onmix: (ut) => x(fe, ng(ut), !0),
            ondates: (ut) => x(X, If(ut), !0),
            onstack: (ut) => x(K, tc(ut), !0),
            get size() {
              return n(we);
            },
            onzoom: (ut) => x(we, Ng(ut), !0),
            onclear: () => x(D, {}, !0),
            onselecting: (ut) => {
              x(He, ut, !0), ut || mn();
            },
            oncopy: Ro,
            get onstackthese() {
              return n(Ee);
            },
            get fixing() {
              return n(Gn);
            },
            ondeselect: mn,
            ontriage: () => x(o, "triage"),
            get onsignout() {
              return n(ot);
            }
          });
        });
      }
      k(m, C);
    };
    ne(qt, (m) => {
      n(Me) ? m(Cr) : n(o) === "grid" && m(zn, 1);
    });
  }
  var Gr = p(qt, 2);
  {
    var Va = (m) => {
      q0(m, {});
    };
    ne(Gr, (m) => {
      r && m(Va);
    });
  }
  var Xa = p(Gr, 2);
  let pa;
  var Za = f(Xa);
  {
    var Ja = (m) => {
      var C = $0(), G = f(C), _e = p(G, 4);
      mt(_e, 21, () => pi, Zn, (Yt, cn, rr) => {
        var Ut = W0();
        let Tn;
        var Vn = f(Ut), vr = f(Vn), un = p(Vn, 1, !0);
        q(() => {
          Tn = Be(Ut, 1, "nav svelte-1n46o8q", null, Tn, { on: rr === n(l) }), ue(Ut, "aria-current", rr === n(l) ? "page" : void 0), B(vr, n(cn).id), B(un, n(cn).title);
        }), te("click", Ut, () => x(l, rr, !0)), k(Yt, Ut);
      });
      var Ee = p(_e, 2);
      {
        var ot = (Yt) => {
          var cn = K0(), rr = f(cn);
          q(() => B(rr, n(le).picker)), k(Yt, cn);
        };
        ne(Ee, (Yt) => {
          n(le).picker && Yt(ot);
        });
      }
      var ct = p(Ee, 2);
      {
        var wt = (Yt) => {
          var cn = Q0(), rr = Ge(cn);
          {
            var Ut = (un) => {
              var kn = Z0(), Sn = f(kn);
              {
                var Xn = (sr) => {
                  var or = G0(), Mn = Ge(or), lr = /* @__PURE__ */ U(() => Ce.bind(null, !0)), ns = p(Mn, 2), rs = f(ns);
                  q(() => B(rs, `in ${n(i) ?? ""}`)), te("click", Mn, function(...as) {
                    n(lr)?.apply(this, as);
                  }), k(sr, or);
                }, ar = (sr) => {
                  var or = X0(), Mn = Ge(or), lr = f(Mn), ns = p(Mn, 2);
                  {
                    var rs = (as) => {
                      var Pu = V0();
                      k(as, Pu);
                    };
                    ne(ns, (as) => {
                      n(c)[0]?.scope === "whole inventory" && as(rs);
                    });
                  }
                  q(() => B(lr, n(le).relive)), te("click", Mn, () => oe(!0)), k(sr, or);
                };
                ne(Sn, (sr) => {
                  n(le).drill && n(i) ? sr(Xn) : sr(ar, -1);
                });
              }
              k(un, kn);
            };
            ne(rr, (un) => {
              (n(le).drill && n(i) || n(le).relive) && un(Ut);
            });
          }
          var Tn = p(rr, 2);
          {
            var Vn = (un) => {
              var kn = J0();
              k(un, kn);
            };
            ne(Tn, (un) => {
              n(P) && un(Vn);
            });
          }
          var vr = p(Tn, 2);
          {
            let un = /* @__PURE__ */ U(() => n(g)?.rules ?? []);
            p0(vr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(le);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(v);
              },
              get rules() {
                return n(un);
              },
              get picked() {
                return n(u);
              },
              onpick: ge,
              oncheck: Ye
            });
          }
          k(Yt, cn);
        };
        ne(ct, (Yt) => {
          n(Le) && Yt(wt);
        });
      }
      var ut = p(ct, 2);
      {
        var bt = (Yt) => {
          C0(Yt, {
            get root() {
              return Ia;
            },
            get version() {
              return n(Y);
            },
            get excludedDirs() {
              return n(Ot);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(E);
            },
            onload: (cn) => Ae(() => It.tree(cn)),
            onpick: ge,
            onexclude: vt
          });
        };
        ne(ut, (Yt) => {
          n(le).tree && Yt(bt);
        });
      }
      var Dt = p(ut, 2);
      {
        let Yt = /* @__PURE__ */ U(() => n(g)?.rules ?? []), cn = /* @__PURE__ */ U(() => n(g)?.unmatched ?? null);
        F1(Dt, {
          get rules() {
            return n(Yt);
          },
          get unmatched() {
            return n(cn);
          },
          get busy() {
            return n(E);
          },
          ondelete: ft,
          onmove: Nt
        });
      }
      var gn = p(Dt, 2);
      R1(gn, { oncomplete: Ft }), te("click", G, () => x(o, "grid")), k(m, C);
    };
    ne(Za, (m) => {
      n(o) === "triage" && m(Ja);
    });
  }
  var Or = p(Za, 2), Qa = f(Or);
  {
    var Os = (m) => {
      var C = sb(), G = Ge(C), _e = f(G), Ee = p(G, 2), ot = f(Ee), ct = p(Ee, 2);
      Iv(ct, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(b);
        },
        get filesAt() {
          return n(w);
        },
        get stale() {
          return n(M);
        },
        get busy() {
          return n(y);
        },
        onfiles: ze
      });
      var wt = p(ct, 2);
      {
        var ut = (Ut) => {
          b1(Ut, {});
        };
        ne(wt, (Ut) => {
          n(le).name === "dimensions" && Ut(ut);
        });
      }
      var bt = p(wt, 2);
      {
        var Dt = (Ut) => {
          var Tn = eb(), Vn = f(Tn), vr = f(Vn), un = p(Vn, 2), kn = f(un);
          {
            var Sn = (Mn) => {
              var lr = Jt("Already excluded.");
              k(Mn, lr);
            }, Xn = (Mn) => {
              var lr = Jt();
              q(
                (ns, rs) => B(lr, `Saves ${ns ?? ""} exclude ${n(gt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${rs ?? ""}`),
                [
                  () => pt(n(gt).length),
                  () => n(gt).length < n(v).size ? ` ${pt(n(v).size - n(gt).length)} already excluded.` : ""
                ]
              ), k(Mn, lr);
            };
            ne(kn, (Mn) => {
              n(gt).length ? Mn(Xn, -1) : Mn(Sn);
            });
          }
          var ar = p(un, 2), sr = f(ar), or = p(ar, 2);
          q(
            (Mn, lr) => {
              B(vr, `${Mn ?? ""} ticked`), ar.disabled = n(E) || !n(gt).length, B(sr, lr), or.disabled = n(E);
            },
            [
              () => pt(n(v).size),
              () => n(E) ? "Saving…" : `Exclude ${pt(n(gt).length)}`
            ]
          ), te("click", ar, Ue), te("click", or, Ze), k(Ut, Tn);
        };
        ne(bt, (Ut) => {
          n(v).size && Ut(Dt);
        });
      }
      var gn = p(bt, 2);
      {
        let Ut = /* @__PURE__ */ U(() => n(S) === n(d) ? n(g) : null);
        O1(gn, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(le);
          },
          get saving() {
            return n(E);
          },
          get counts() {
            return n(Ut);
          },
          get busy() {
            return n(y);
          },
          onedit: nt,
          onconfirm: qe,
          onclear: Ce
        });
      }
      var Yt = p(gn, 2);
      {
        var cn = (Ut) => {
          var Tn = tb(), Vn = f(Tn), vr = f(Vn);
          {
            var un = (Sn) => {
              var Xn = Jt("No kept files match.");
              k(Sn, Xn);
            }, kn = (Sn) => {
              var Xn = Jt();
              q((ar) => B(Xn, `${ar ?? ""} files${n(z).loading ? " · loading…" : ""}`), [() => pt(n(z).total ?? n(z).count)]), k(Sn, Xn);
            };
            ne(vr, (Sn) => {
              n(z).exhausted && !n(z).count ? Sn(un) : Sn(kn, -1);
            });
          }
          k(Ut, Tn);
        }, rr = (Ut) => {
          var Tn = ab(), Vn = f(Tn);
          {
            var vr = (kn) => {
              var Sn = nb();
              k(kn, Sn);
            }, un = (kn) => {
              var Sn = rb(), Xn = Ge(Sn), ar = f(Xn), sr = p(Xn, 2), or = f(sr);
              q(() => {
                B(ar, `${n(le).prompt ?? ""} on the left`), B(or, `Its files appear here${n(le).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            ne(Vn, (kn) => {
              n(le).sheet === !1 ? kn(vr) : kn(un, -1);
            });
          }
          k(Ut, Tn);
        };
        ne(Yt, (Ut) => {
          n(Ke) ? Ut(cn) : Ut(rr, -1);
        });
      }
      q(() => {
        B(_e, n(le).title), B(ot, n(le).blurb);
      }), k(m, C);
    };
    ne(Qa, (m) => {
      n(o) === "triage" && m(Os);
    });
  }
  var ma = p(Qa, 2);
  {
    var Po = (m) => {
      var C = On(), G = Ge(C);
      oo(G, () => n(o), (_e) => {
        {
          let Ee = /* @__PURE__ */ U(() => n(o) === "grid" ? n(at) : ""), ot = /* @__PURE__ */ U(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), ct = /* @__PURE__ */ U(() => n(o) === "triage"), wt = /* @__PURE__ */ U(() => n(o) === "grid" && n(He)), ut = /* @__PURE__ */ U(() => n(o) === "grid" ? n(yt) : "plain"), bt = /* @__PURE__ */ U(() => n(o) === "grid" ? n(we) : void 0), Dt = /* @__PURE__ */ U(() => !n(ce)), gn = /* @__PURE__ */ U(() => n(o) === "grid" && n(j) ? n(V) : null), Yt = /* @__PURE__ */ U(() => n(o) === "grid" ? Ps : null);
          yn(
            $i(_e, {
              get key() {
                return n(Ve);
              },
              get grouped() {
                return n(Ee);
              },
              fetchPage: Wt,
              get total() {
                return n(ot);
              },
              get triage() {
                return n(ct);
              },
              get excludedDirs() {
                return n(Ot);
              },
              get selecting() {
                return n(wt);
              },
              get selectedKeys() {
                return n(Ie);
              },
              get look() {
                return n(ut);
              },
              get tall() {
                return n(bt);
              },
              get active() {
                return n(Dt);
              },
              get dated() {
                return n(gn);
              },
              get dates() {
                return n(X);
              },
              onDay: bn,
              get onMenu() {
                return n(Yt);
              },
              onActivate: je,
              onOverride: xt,
              onExcludeFolder: ht,
              onSweepStart: Gt,
              onSweepMove: Kt,
              onSweepEnd: jt,
              onState: (cn) => x(z, { ...n(z), ...W(cn) }, !0)
            }),
            (cn) => x(he, cn, !0),
            () => n(he)
          );
        }
      }), k(m, C);
    };
    ne(ma, (m) => {
      (n(Ke) || n(o) === "grid") && m(Po);
    });
  }
  var Vr = p(ma, 2);
  {
    var Ls = (m) => {
      var C = ub(), G = f(C);
      {
        var _e = (wt) => {
          var ut = ob(), bt = p(Ge(ut), 2);
          te("click", bt, Ka), k(wt, ut);
        }, Ee = (wt) => {
          var ut = lb(), bt = p(Ge(ut), 2);
          te("click", bt, () => x(D, {}, !0)), k(wt, ut);
        }, ot = /* @__PURE__ */ U(() => Object.values(n(D)).some((wt) => wt.length)), ct = (wt) => {
          var ut = cb(), bt = p(Ge(ut), 2);
          {
            var Dt = (gn) => {
              var Yt = ib();
              te("click", Yt, () => location.assign("/add")), k(gn, Yt);
            };
            ne(bt, (gn) => {
              dn || gn(Dt);
            });
          }
          k(wt, ut);
        };
        ne(G, (wt) => {
          n(ce) ? wt(_e) : n(ot) ? wt(Ee, 1) : wt(ct, -1);
        });
      }
      k(m, C);
    };
    ne(Vr, (m) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && m(Ls);
    });
  }
  var Ns = p(Vr, 2);
  {
    var $a = (m) => {
      {
        let C = /* @__PURE__ */ U(() => JSON.stringify(n($e)));
        yn(
          $i(m, {
            get key() {
              return n(C);
            },
            get grouped() {
              return n(at);
            },
            fetchPage: Kr,
            get look() {
              return n(yt);
            },
            get tall() {
              return n(we);
            },
            onMenu: Ps,
            onActivate: je,
            onState: (G) => x(ye, { ...n(ye), ...W(G) }, !0)
          }),
          (G) => x(re, G, !0),
          () => n(re)
        );
      }
    };
    ne(Ns, (m) => {
      n(ce) && m($a);
    });
  }
  var es = p(Xa, 2);
  {
    var Is = (m) => {
      {
        let C = /* @__PURE__ */ U(() => dn ? null : n(de).name), G = /* @__PURE__ */ U(() => n(ce) ? null : (Ee) => va({ photo: Ee }, n(de).at)), _e = /* @__PURE__ */ U(() => dn ? null : xn);
        h1(m, {
          get frames() {
            return n(de).frames;
          },
          get cover() {
            return n(de).cover;
          },
          get origin() {
            return n(de).origin;
          },
          get prints() {
            return n(de).prints;
          },
          get name() {
            return n(C);
          },
          get still() {
            return n(de).still;
          },
          get fixing() {
            return n(Gn);
          },
          onfix: Ya,
          caption: zs,
          get onsameday() {
            return n(G);
          },
          get back() {
            return n(an);
          },
          get forward() {
            return n(Kn);
          },
          onstep: Pr,
          get onreveal() {
            return n(_e);
          },
          onclose: Re
        });
      }
    };
    ne(es, (m) => {
      n(de) && m(Is);
    });
  }
  var Ds = p(es, 2);
  {
    var Fs = (m) => {
      {
        let C = /* @__PURE__ */ U(() => Ao(n(Oe)));
        tu(m, {
          get x() {
            return n(Oe).x;
          },
          get y() {
            return n(Oe).y;
          },
          get items() {
            return n(C);
          },
          onclose: da
        });
      }
    };
    ne(Ds, (m) => {
      n(Oe) && m(Fs);
    });
  }
  var ts = p(Ds, 2);
  let _;
  var T = f(ts);
  {
    var O = (m) => {
      {
        let C = /* @__PURE__ */ U(() => n(L)?.text), G = /* @__PURE__ */ U(() => n(L)?.retries.size ? { label: "Try again", run: ie } : null);
        rc(m, {
          error: !0,
          get text() {
            return n(C);
          },
          get action() {
            return n(G);
          },
          onclose: () => x(L, null)
        });
      }
    };
    ne(T, (m) => {
      n(L) && m(O);
    });
  }
  var I = p(T, 2);
  {
    var J = (m) => {
      var C = On(), G = Ge(C);
      oo(G, () => n(H), (_e) => {
        {
          let Ee = /* @__PURE__ */ U(() => n(H)?.text), ot = /* @__PURE__ */ U(() => n(H)?.undo ? { label: "Undo", run: n(H).undo } : null);
          rc(_e, {
            get text() {
              return n(Ee);
            },
            get action() {
              return n(ot);
            },
            onclose: () => x(H, null)
          });
        }
      }), k(m, C);
    };
    ne(I, (m) => {
      n(H) && m(J);
    });
  }
  q(() => {
    pa = Be(Xa, 1, "shell", null, pa, { bare: n(o) === "grid" }), _ = Be(ts, 1, "status", null, _, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(de) || n(He) && !n(ce))
    });
  }), k(e, Ga), Et();
}
Ct(["click"]);
var hb = /* @__PURE__ */ R('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), vb = /* @__PURE__ */ R('<img class="whole svelte-1v0n1ex" alt=""/>'), gb = /* @__PURE__ */ R('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Au(e, t) {
  Mt(t, !0);
  let r = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), a = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ae(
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
  Pt(() => () => clearTimeout(i));
  var d = gb();
  At("scroll", Qt, u);
  var v = Ge(d);
  mt(v, 23, () => t.faces, (S) => S.id, (S, b, w) => {
    var M = hb();
    let y;
    var E = f(M);
    q(
      (P, z, L) => {
        ue(M, "aria-pressed", P), ue(M, "aria-label", `Face ${n(w) + 1}${z ?? ""}`), y = Be(M, 1, "svelte-1v0n1ex", null, y, L), ue(E, "src", `/f/${n(b).id ?? ""}`);
      },
      [
        () => r().has(n(b).id),
        () => r().has(n(b).id) ? `, ${s()}` : "",
        () => ({ marked: r().has(n(b).id) })
      ]
    ), te("click", M, () => a()(n(b))), At("pointerenter", M, (P) => c(P, n(b))), At("pointerleave", M, u), k(S, M);
  });
  var h = p(v, 2);
  {
    var g = (S) => {
      var b = vb();
      let w;
      q(
        (M) => {
          ue(b, "src", M), w = Lt(b, "", w, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => Ma(n(l).s)]
      ), k(S, b);
    };
    ne(h, (S) => {
      n(l) && S(g);
    });
  }
  k(e, d), Et();
}
Ct(["click"]);
const ac = 40;
function pb(e) {
  return {
    likely: e.filter((t) => t.friend),
    others: e.filter((t) => !t.friend)
  };
}
const jr = (e) => e.trim().split(/\s+/).join(" ");
function mb(e, t, r, a) {
  return a.size ? { action: "name", name: jr(e), faces: r.filter((s) => !a.has(s.id)).map((s) => s.id) } : { action: "name", name: jr(e), grp: t.grp };
}
const bb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function _b(e) {
  return bb.map((t) => ({ ...t, faces: e.filter((r) => r.level === t.level) })).filter((t) => t.faces.length);
}
function Ru(e, t) {
  const r = new Set(e);
  return r.delete(t) || r.add(t), r;
}
var wb = /* @__PURE__ */ R('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), yb = /* @__PURE__ */ R('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), xb = /* @__PURE__ */ R('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function kb(e, t) {
  Mt(t, !0);
  let r = se(t, "busy", 3, !1), a = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ae(Tt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (n(s)) {
      x(s, null), x(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      x(s, (await It.faces({ grp: t.group.grp })).faces, !0);
    } catch (z) {
      t.onfail(z);
    }
  }
  function i(z) {
    z.preventDefault(), jr(n(a)) && n(o).size < (n(s)?.length ?? 1 / 0) && t.onanswer(mb(n(a), t.group, n(s) ?? [], n(o)));
  }
  var c = xb(), u = f(c);
  mt(u, 20, () => t.group.faces.slice(0, 8), (z) => z, (z, L) => {
    var F = wb();
    q(() => ue(F, "src", `/f/${L ?? ""}`)), k(z, F);
  });
  var d = p(u, 2), v = f(d), h = p(v, 2), g = p(d, 2), S = f(g), b = f(S), w = p(S, 2), M = f(w), y = p(w, 2), E = p(g, 2);
  {
    var P = (z) => {
      var L = yb(), F = f(L), H = f(F), Y = p(F, 2);
      Au(Y, {
        get faces() {
          return n(s);
        },
        get marked() {
          return n(o);
        },
        word: "left out",
        onpress: (A) => x(o, Ru(n(o), A.id), !0)
      }), q((A) => B(H, A), [
        () => n(o).size ? `${pt(n(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), k(z, L);
    };
    ne(E, (z) => {
      n(s) && z(P);
    });
  }
  q(
    (z, L) => {
      ue(v, "aria-label", `Name of this person, in ${t.group.photos ?? ""} photos`), h.disabled = z, B(b, `${L ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ue(w, "aria-expanded", n(s) !== null), B(M, n(s) ? "Hide faces" : "See all faces"), y.disabled = r();
    },
    [
      () => r() || !jr(n(a)),
      () => pt(t.group.photos)
    ]
  ), At("submit", d, i), ws(v, () => n(a), (z) => x(a, z)), te("click", w, l), te("click", y, () => t.onanswer({ action: "nobody", grp: t.group.grp })), k(e, c), Et();
}
Ct(["click"]);
var Sb = /* @__PURE__ */ R('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Mb = /* @__PURE__ */ R('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Eb = /* @__PURE__ */ R('<p class="svelte-16n09hc">Loading…</p>'), Tb = /* @__PURE__ */ R('<p class="svelte-16n09hc"> </p>'), Ab = /* @__PURE__ */ R('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Rb = /* @__PURE__ */ R('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Pb = /* @__PURE__ */ R("<button> </button>"), zb = /* @__PURE__ */ R('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Cb = /* @__PURE__ */ R('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Ob = /* @__PURE__ */ R('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Lb(e, t) {
  Mt(t, !0);
  let r = se(t, "busy", 3, !1), a = /* @__PURE__ */ ae(null), s = /* @__PURE__ */ ae(Tt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ae(""), l = /* @__PURE__ */ ae(""), i = /* @__PURE__ */ ae(!1);
  Pt(() => {
    t.version;
    const A = t.person.id;
    let N = !0;
    return It.faces({ person: A }).then(
      (D) => {
        if (!N) return;
        x(a, D.faces);
        const V = new Set(n(a).map((j) => j.id));
        x(s, new Set([...n(s)].filter((j) => V.has(j))), !0);
      },
      (D) => N && t.onfail(D)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ U(() => _b(n(a) ?? [])), u = (A) => x(s, Ru(n(s), A.id), !0);
  async function d(A) {
    await t.onanswer(A) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function v(A) {
    A.preventDefault();
    const N = jr(n(l));
    if (!N || N === t.person.name) return x(i, !1);
    const D = t.people.find((V) => V.id !== t.person.id && V.name.toLowerCase() === N.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${t.person.name} and ${D.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: N }) && x(i, !1);
  }
  function h() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const g = (A) => t.onanswer({ action: "yes", person: t.person.id, faces: A });
  var S = Ob(), b = Ge(S), w = f(b);
  {
    var M = (A) => {
      var N = Sb(), D = f(N);
      xl(D);
      var V = p(D, 2), j = p(V, 2);
      q(() => V.disabled = r()), At("submit", N, v), ws(D, () => n(l), (fe) => x(l, fe)), te("click", j, () => x(i, !1)), k(A, N);
    }, y = (A) => {
      var N = Mb(), D = Ge(N), V = f(D), j = p(D, 2), fe = f(j), Q = p(j, 2), X = p(Q, 2);
      q(
        (K) => {
          B(V, t.person.name), B(fe, `See ${K ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), X.disabled = r();
        },
        [() => pt(t.person.photos)]
      ), te("click", j, () => location.assign(`/?person=${t.person.id}`)), te("click", Q, () => (x(l, t.person.name, !0), x(i, !0))), te("click", X, h), k(A, N);
    };
    ne(w, (A) => {
      n(i) ? A(M) : A(y, -1);
    });
  }
  var E = p(b, 2);
  {
    var P = (A) => {
      var N = Eb();
      k(A, N);
    }, z = (A) => {
      var N = Tb(), D = f(N);
      q(() => B(D, `No faces are ${t.person.name ?? ""}’s any more.`)), k(A, N);
    }, L = (A) => {
      var N = Rb(), D = Ge(N);
      mt(D, 21, () => n(c), (fe) => fe.level, (fe, Q) => {
        var X = Ab(), K = f(X), we = p(K), de = f(we);
        q(
          (he) => {
            B(K, `${n(Q).title ?? ""} `), B(de, he);
          },
          [() => pt(n(Q).faces.length)]
        ), te("click", X, () => document.getElementById(n(Q).level)?.scrollIntoView({ behavior: "smooth" })), k(fe, X);
      });
      var V = p(D, 2), j = f(V);
      q(() => B(j, `Press the ones that are not ${t.person.name ?? ""}.`)), k(A, N);
    };
    ne(E, (A) => {
      n(a) === null ? A(P) : n(c).length ? A(L, -1) : A(z, 1);
    });
  }
  var F = p(E, 2);
  mt(F, 17, () => n(c), (A) => A.level, (A, N) => {
    const D = /* @__PURE__ */ U(() => n(N).faces.filter((ce) => !n(s).has(ce.id)).map((ce) => ce.id));
    var V = zb(), j = f(V), fe = f(j), Q = f(fe), X = p(fe, 2);
    {
      var K = (ce) => {
        var re = Pb(), ye = f(re);
        q(() => {
          re.disabled = r() || !n(D).length, B(ye, n(D).length < n(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), te("click", re, () => g(n(D))), k(ce, re);
      };
      ne(X, (ce) => {
        n(N).level !== "said" && ce(K);
      });
    }
    var we = p(j, 2), de = f(we), he = p(we, 2);
    Au(he, {
      get faces() {
        return n(N).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: u
    }), q(() => {
      ue(V, "id", n(N).level), B(Q, n(N).title), B(de, n(N).about);
    }), k(A, V);
  });
  var H = p(F, 2);
  {
    var Y = (A) => {
      var N = Cb(), D = f(N), V = f(D), j = p(D, 2), fe = f(j), Q = p(j, 2), X = p(Q, 2), K = p(X, 2);
      q(
        (we, de) => {
          B(V, we), j.disabled = r(), B(fe, `Not ${t.person.name ?? ""}`), X.disabled = de;
        },
        [
          () => pt(n(s).size),
          () => r() || !jr(n(o))
        ]
      ), At("submit", N, (we) => {
        we.preventDefault(), jr(n(o)) && d({
          action: "name",
          name: jr(n(o)),
          faces: [...n(s)]
        });
      }), te("click", j, () => d({
        action: "not",
        person: t.person.id,
        faces: [...n(s)]
      })), ws(Q, () => n(o), (we) => x(o, we)), te("click", K, () => x(s, /* @__PURE__ */ new Set(), !0)), k(A, N);
    };
    ne(H, (A) => {
      n(s).size && A(Y);
    });
  }
  k(e, S), Et();
}
Ct(["click"]);
var Nb = /* @__PURE__ */ R("<option></option>"), Ib = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert"> </p>'), Db = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Fb = /* @__PURE__ */ R('<p class="svelte-1rro77u">Loading…</p>'), jb = /* @__PURE__ */ R('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Bb = /* @__PURE__ */ R('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), qb = /* @__PURE__ */ R('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Hb = /* @__PURE__ */ R('<span class="blank svelte-1rro77u"></span>'), Yb = /* @__PURE__ */ R('<span class="unsure svelte-1rro77u"> </span>'), Ub = /* @__PURE__ */ R('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Wb = /* @__PURE__ */ R('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Kb = /* @__PURE__ */ R("<button>Show more</button>"), Gb = /* @__PURE__ */ R("<button> </button>"), Vb = /* @__PURE__ */ R('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Xb = /* @__PURE__ */ R('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Zb(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ ae(null), a = /* @__PURE__ */ ae(""), s = /* @__PURE__ */ ae(!1), o = /* @__PURE__ */ ae(0), l = /* @__PURE__ */ ae(Tt(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ ae(Tt(ac)), c = /* @__PURE__ */ ae(!1);
  const u = /* @__PURE__ */ U(() => n(r)?.people.find((j) => j.id === n(l)) ?? null), d = /* @__PURE__ */ U(() => pb(n(r)?.groups ?? [])), v = /* @__PURE__ */ U(() => n(c) ? [...n(d).likely, ...n(d).others] : n(d).likely), h = (j) => x(a, j.message, !0);
  let g = 0;
  async function S() {
    clearTimeout(g);
    try {
      x(r, await It.people()), Tc(o);
    } catch (j) {
      h(j);
    }
    n(r)?.matching && (g = setTimeout(S, 1200));
  }
  async function b(j) {
    if (n(s)) return !1;
    x(s, !0), x(a, "");
    try {
      const { person: fe } = await It.name(j);
      return await S(), j.action === "rename" && w(fe, !0), !0;
    } catch (fe) {
      return h(fe), !1;
    } finally {
      x(s, !1);
    }
  }
  function w(j, fe = !1) {
    const Q = j ? `/people?who=${j}` : "/people";
    fe ? history.replaceState(null, "", Q) : history.pushState(null, "", Q), x(l, j, !0), scrollTo(0, 0);
  }
  vn(() => (S(), () => clearTimeout(g))), Pt(() => {
    document.title = n(u) ? `${n(u).name} · People` : "People";
  });
  var M = Xb();
  At("popstate", Qt, () => x(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var y = Ge(M);
  Fl(y, { title: "People" });
  var E = p(y, 2);
  mt(E, 21, () => n(r)?.people ?? [], (j) => j.id, (j, fe) => {
    var Q = Nb(), X = {};
    q(() => {
      X !== (X = n(fe).name) && (Q.value = (Q.__value = n(fe).name) ?? "");
    }), k(j, Q);
  });
  var P = p(E, 2), z = f(P);
  {
    var L = (j) => {
      var fe = Ib(), Q = f(fe);
      q(() => B(Q, `That did not work: ${n(a) ?? ""}`)), k(j, fe);
    };
    ne(z, (j) => {
      n(a) && j(L);
    });
  }
  var F = p(z, 2);
  {
    var H = (j) => {
      var fe = Db();
      k(j, fe);
    };
    ne(F, (j) => {
      n(r)?.failed && j(H);
    });
  }
  var Y = p(F, 2);
  {
    var A = (j) => {
      var fe = On(), Q = Ge(fe);
      {
        var X = (K) => {
          var we = Fb();
          k(K, we);
        };
        ne(Q, (K) => {
          n(a) || K(X);
        });
      }
      k(j, fe);
    }, N = (j) => {
      var fe = jb();
      k(j, fe);
    }, D = (j) => {
      var fe = Bb(), Q = Ge(fe), X = p(Q, 2);
      oo(X, () => n(u).id, (K) => {
        Lb(K, {
          get person() {
            return n(u);
          },
          get people() {
            return n(r).people;
          },
          get version() {
            return n(o);
          },
          get busy() {
            return n(s);
          },
          onanswer: b,
          onfail: h
        });
      }), te("click", Q, () => w(null)), k(j, fe);
    }, V = (j) => {
      var fe = Vb(), Q = Ge(fe);
      {
        var X = (Z) => {
          var le = Wb();
          mt(le, 21, () => n(r).people, (Le) => Le.id, (Le, We) => {
            var Ke = Ub(), Ne = f(Ke);
            {
              var Qe = (tt) => {
                var Ve = qb();
                q(() => ue(Ve, "src", `/f/${n(We).face ?? ""}`)), k(tt, Ve);
              }, st = (tt) => {
                var Ve = Hb();
                k(tt, Ve);
              };
              ne(Ne, (tt) => {
                n(We).face ? tt(Qe) : tt(st, -1);
              });
            }
            var $e = p(Ne, 2), dt = f($e), yt = p($e, 2), Ie = f(yt), Je = p(yt, 2);
            {
              var at = (tt) => {
                var Ve = Yb(), De = f(Ve);
                q((gt) => B(De, `${gt ?? ""} to check`), [() => pt(n(We).unsure)]), k(tt, Ve);
              };
              ne(Je, (tt) => {
                n(We).unsure && tt(at);
              });
            }
            q(
              (tt) => {
                B(dt, n(We).name), B(Ie, `${tt ?? ""} ${n(We).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(n(We).photos)]
            ), te("click", Ke, () => w(n(We).id)), k(Le, Ke);
          }), k(Z, le);
        };
        ne(Q, (Z) => {
          n(r).people.length && Z(X);
        });
      }
      var K = p(Q, 2), we = f(K), de = f(we), he = p(we, 2), ce = f(he);
      {
        var re = (Z) => {
          var le = Jt("Finding more photos of the people you named…");
          k(Z, le);
        }, ye = (Z) => {
          var le = Jt();
          q((Le) => B(le, `${Le ?? ""} ${n(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(n(d).likely.length)]), k(Z, le);
        }, Te = (Z) => {
          var le = Jt("Everybody you seem to know has a name.");
          k(Z, le);
        };
        ne(ce, (Z) => {
          n(r).matching ? Z(re) : n(d).likely.length ? Z(ye, 1) : Z(Te, -1);
        });
      }
      var ke = p(he, 2);
      mt(ke, 17, () => n(v).slice(0, n(i)), (Z) => Z.grp, (Z, le) => {
        kb(Z, {
          get group() {
            return n(le);
          },
          get busy() {
            return n(s);
          },
          onanswer: b,
          onfail: h
        });
      });
      var Me = p(ke, 2), Oe = f(Me);
      {
        var He = (Z) => {
          var le = Kb();
          te("click", le, () => x(i, n(i) + ac)), k(Z, le);
        };
        ne(Oe, (Z) => {
          n(v).length > n(i) && Z(He);
        });
      }
      var ve = p(Oe, 2);
      {
        var Se = (Z) => {
          var le = Gb(), Le = f(le);
          q((We) => B(Le, `Include ${We ?? ""} who look like strangers`), [() => pt(n(d).others.length)]), te("click", le, () => x(c, !0)), k(Z, le);
        };
        ne(ve, (Z) => {
          n(d).others.length && !n(c) && Z(Se);
        });
      }
      q(() => B(de, n(r).people.length ? "Who else is here" : "Who is here")), k(j, fe);
    };
    ne(Y, (j) => {
      n(r) === null ? j(A) : n(r).ready ? n(u) ? j(D, 2) : j(V, -1) : j(N, 1);
    });
  }
  k(e, M), Et();
}
Ct(["click"]);
Rh();
Ol();
const Jb = { "/add": Tv, "/people": Zb };
ef(Jb[location.pathname] ?? fb, { target: document.getElementById("app") });
