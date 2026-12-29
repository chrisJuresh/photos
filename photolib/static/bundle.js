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
const fn = 2, za = 4, yo = 8, lc = 1 << 24, Hn = 16, Un = 32, Er = 64, Jo = 128, Yn = 512, on = 1024, ln = 2048, er = 4096, En = 8192, Ln = 16384, ua = 32768, Qo = 1 << 25, Tr = 65536, to = 1 << 17, Du = 1 << 18, Fa = 1 << 19, Fu = 1 << 20, ir = 1 << 25, ia = 65536, no = 1 << 21, Ta = 1 << 22, Br = 1 << 23, aa = Symbol("$state"), ju = Symbol("legacy props"), Bu = Symbol(""), ic = Symbol("attributes"), $o = Symbol("class"), el = Symbol("style"), tl = Symbol("text"), Ks = Symbol("form reset"), ks = new class extends Error {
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
      (t.f & fn) === 0 || (t.f & ia) === 0 || (t.f ^= ia, mc(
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
  var p = wc();
  if (r.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function v() {
    Promise.all(r.map((g) => /* @__PURE__ */ Ad(g))).then(d).catch((g) => Fr(g, i)).finally(p);
  }
  u ? u.then(() => {
    c(), v(), ro();
  }) : v();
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
  var t = fn | ln;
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
        var p = wc();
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
    const v = (g, S = void 0) => {
      p?.(), i.delete(u), S !== cs && (d.activate(), S ? (o.f |= Br, Oa(o, S)) : ((o.f & Br) !== 0 && (o.f ^= Br), Oa(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Es(() => {
    for (const c of i)
      c.reject(cs);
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
function Y(e) {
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
      if (s !== null && !((a.f & fn) !== 0 && (a.f & (ln | er)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & fn) !== 0)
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
    for (let p = zo; p !== null; p = p.#t) {
      var t = p.id < this.id, r = [];
      for (const [v, [g, S]] of this.current) {
        if (p.current.has(v)) {
          var a = (
            /** @type {[any, boolean]} */
            p.current.get(v)[0]
          );
          if (t && g !== a)
            p.current.set(v, [g, S]);
          else
            continue;
        }
        r.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const S = p.async_deriveds.get(v);
          S && g.promise.then(S.resolve).catch(S.reject);
        }
      var s = [...p.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        p.current.get(v)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && p.discard();
        else if (r.length > 0) {
          if (t)
            for (const v of this.#p)
              p.unskip_effect(v, (g) => {
                (g.f & (Hn | Ta)) !== 0 ? p.schedule(g) : p.#h([g]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            kc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([v, g]) => {
            const S = this.current.get(v);
            return S ? S[0] !== g[0] || S[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (Ln | En | to)) === 0 && Sl(v, u, i) && ((v.f & (Ta | Hn)) !== 0 ? (Zt(v, ln), p.schedule(v)) : p.#c.add(v));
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
      if (ka !== null && r === St && (Rt === null || (Rt.f & fn) === 0))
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
      (o & fn) !== 0 ? kc(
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
      if ((s.f & fn) !== 0 && Sl(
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
function se(e, t) {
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
  (!$n || (Rt.f & to) !== 0) && vc() && (Rt.f & (fn | Hn | Ta | to)) !== 0 && (cr === null || !cr.has(e)) && Ju();
  let a = r ? Tt(t) : t;
  return Oa(e, a, Vs);
}
function Oa(e, t, r = null) {
  if (!e.equals(t)) {
    sa.set(e, Ar ? t : e.v);
    var a = qr.ensure();
    if (a.capture(e, t), (e.f & fn) !== 0) {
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
      else if ((i & fn) !== 0) {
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
  var r = /* @__PURE__ */ new Map(), a = _o(e), s = /* @__PURE__ */ se(0), o = la, l = (i) => {
    if (la === o)
      return i();
    var c = Rt, u = la;
    Wn(null), $l(o);
    var d = i();
    return Wn(c), $l(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ se(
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
          var p = /* @__PURE__ */ se(u.value);
          return r.set(c, p), p;
        }) : x(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ se(sn));
            r.set(c, d), ps(s);
          }
        } else
          x(u, sn), ps(s);
        return !0;
      },
      get(i, c, u) {
        if (c === aa)
          return e;
        var d = r.get(c), p = c in i;
        if (d === void 0 && (!p || Ea(i, c)?.writable) && (d = l(() => {
          var g = Tt(p ? i[c] : sn), S = /* @__PURE__ */ se(g);
          return S;
        }), r.set(c, d)), d !== void 0) {
          var v = n(d);
          return v === sn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var p = r.get(c), v = p?.v;
          if (p !== void 0 && v !== sn)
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
        if (c === aa)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== sn || Reflect.has(i, c);
        if (u !== void 0 || St !== null && (!d || Ea(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Tt(i[c]) : sn, g = /* @__PURE__ */ se(v);
            return g;
          }), r.set(c, u));
          var p = n(u);
          if (p === sn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = r.get(c), v = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          p.v; g += 1) {
            var S = r.get(g + "");
            S !== void 0 ? x(S, sn) : g in i && (S = l(() => /* @__PURE__ */ se(sn)), r.set(g + "", S));
          }
        if (p === void 0)
          (!v || Ea(i, c)?.writable) && (p = l(() => /* @__PURE__ */ se(void 0)), x(p, Tt(u)), r.set(c, p));
        else {
          v = p.v !== sn;
          var w = l(() => Tt(u));
          x(p, w);
        }
        var h = Reflect.getOwnPropertyDescriptor(i, c);
        if (h?.set && h.set.call(d, u), !v) {
          if (a && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              r.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= y.v && x(y, M + 1);
          }
          ps(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var v = r.get(p);
          return v === void 0 || v.v !== sn;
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
function We(e, t = !1) {
  {
    var r = /* @__PURE__ */ br(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ Ms(r) : r;
  }
}
function m(e, t = 1, r = !1) {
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
  if (s !== null && (s.parent = r, r !== null && qd(s, r), Rt !== null && (Rt.f & fn) !== 0 && (e & Er) === 0)) {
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
  if (t & fn && (e.f &= ~ia), (t & er) !== 0) {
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
      (o.f & fn) !== 0 ? qc(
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
    ), p = d();
    e.f |= ua;
    var v = e.deps, g = kt?.is_fork;
    if (An !== null) {
      var S;
      if (g || _s(e, Cn), v !== null && Cn > 0)
        for (v.length = Cn + An.length, S = 0; S < An.length; S++)
          v[Cn + S] = An[S];
      else
        e.deps = v = An;
      if (El() && (e.f & Yn) !== 0)
        for (S = Cn; S < v.length; S++)
          (v[S].reactions ??= []).push(e);
    } else !g && v !== null && Cn < v.length && (_s(e, Cn), v.length = Cn);
    if (vc() && Fn !== null && !$n && v !== null && (e.f & (fn | er | ln)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Fn.length; S++)
        qc(
          Fn[S],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (na++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = na;
      if (t !== null)
        for (const w of t)
          w.rv = na;
      Fn !== null && (a === null ? a = Fn : a.push(.../** @type {Source[]} */
      Fn));
    }
    return (e.f & Br) !== 0 && (e.f ^= Br), p;
  } catch (w) {
    return pc(w);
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
  if (r === null && (t.f & fn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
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
  var t = e.f, r = (t & fn) !== 0;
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
      (t.reactions ??= []).push(e), (t.f & fn) !== 0 && (t.f & Yn) === 0 && (xc(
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
    if (sa.has(t) || (t.f & fn) !== 0 && Uc(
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
function $(e, t, r) {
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
    var d = Rt, p = St;
    Wn(null), ur(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var S = o[us]?.[a];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && S.call(o, e);
        } catch (w) {
          v ? g.push(w) : v = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let w of g)
          queueMicrotask(() => {
            throw w;
          });
        throw v;
      }
    } finally {
      e[us] = t, delete e.currentTarget, Wn(d), ur(p);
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
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Na(d, p);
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
    var p = /* @__PURE__ */ new Set(), v = (g) => {
      for (var S = 0; S < g.length; S++) {
        var w = g[S];
        if (!p.has(w)) {
          p.add(w);
          var h = Xd(w);
          for (const T of [t, document]) {
            var y = Bs.get(T);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Bs.set(T, y));
            var M = y.get(w);
            M === void 0 ? (T.addEventListener(w, sl, { passive: h }), y.set(w, 1)) : y.set(w, M + 1);
          }
        }
      }
    };
    return v(wo(Wc)), al.add(v), () => {
      for (var g of p)
        for (const h of [t, document]) {
          var S = (
            /** @type {Map<string, number>} */
            Bs.get(h)
          ), w = (
            /** @type {number} */
            S.get(g)
          );
          --w == 0 ? (h.removeEventListener(g, sl), S.delete(g), S.size === 0 && Bs.delete(h)) : S.set(g, w);
        }
      al.delete(v), d !== r && d.parentNode?.removeChild(d);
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
    let p = t[i];
    oa(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            ll(e, wo(o.done)), v.delete(o), v.size === 0 && (e.outrogroups = null);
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
  var d = null, p = /* @__PURE__ */ Ss(() => {
    var T = r();
    return (
      /** @type {V[]} */
      _o(T) ? T : T == null ? [] : wo(T)
    );
  }), v, g = /* @__PURE__ */ new Map(), S = !0;
  function w(T) {
    (M.effect.f & Ln) === 0 && (M.pending.delete(T), M.fallback = d, sf(M, v, l, t, a), d !== null && (v.length === 0 ? (d.f & ir) === 0 ? so(d) : (d.f ^= ir, ds(d, null, l)) : oa(d, () => {
      d = null;
    })));
  }
  function h(T) {
    M.pending.delete(T);
  }
  var y = Ba(() => {
    v = /** @type {V[]} */
    n(p);
    for (var T = v.length, P = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      kt
    ), N = Cc(), U = 0; U < T; U += 1) {
      var H = v[U], j = a(H, U), A = S ? null : i.get(j);
      A ? (A.v && Oa(A.v, H), A.i && Oa(A.i, U), N && z.unskip_effect(A.e)) : (A = of(
        i,
        S ? l : ti ??= kr(),
        H,
        j,
        U,
        s,
        t,
        r
      ), S || (A.e.f |= ir), i.set(j, A)), P.add(j);
    }
    if (T === 0 && o && !d && (S ? d = Bn(() => o(l)) : (d = Bn(() => o(ti ??= kr())), d.f |= ir)), T > P.size && Yu(), !S)
      if (g.set(z, P), N) {
        for (const [F, D] of i)
          P.has(F) || z.skip_effect(D.e);
        z.oncommit(w), z.ondiscard(h);
      } else
        w(z);
    n(p);
  }), M = { effect: y, items: i, pending: g, outrogroups: null, fallback: d };
  S = !1;
}
function ss(e) {
  for (; e !== null && (e.f & Un) === 0; )
    e = e.next;
  return e;
}
function sf(e, t, r, a, s) {
  var o = (a & td) !== 0, l = t.length, i = e.items, c = ss(e.effect.first), u, d = null, p, v = [], g = [], S, w, h, y;
  if (o)
    for (y = 0; y < l; y += 1)
      S = t[y], w = s(S, y), h = /** @type {EachItem} */
      i.get(w).e, (h.f & ir) === 0 && (h.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(h));
  for (y = 0; y < l; y += 1) {
    if (S = t[y], w = s(S, y), h = /** @type {EachItem} */
    i.get(w).e, e.outrogroups !== null)
      for (const A of e.outrogroups)
        A.pending.delete(h), A.done.delete(h);
    if ((h.f & En) !== 0 && (so(h), o && (h.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(h))), (h.f & ir) !== 0)
      if (h.f ^= ir, h === c)
        ds(h, null, r);
      else {
        var M = d ? d.next : c;
        h === e.effect.last && (e.effect.last = h.prev), h.prev && (h.prev.next = h.next), h.next && (h.next.prev = h.prev), Lr(e, d, h), Lr(e, h, M), ds(h, M, r), d = h, v = [], g = [], c = ss(d.next);
        continue;
      }
    if (h !== c) {
      if (u !== void 0 && u.has(h)) {
        if (v.length < g.length) {
          var T = g[0], P;
          d = T.prev;
          var z = v[0], N = v[v.length - 1];
          for (P = 0; P < v.length; P += 1)
            ds(v[P], T, r);
          for (P = 0; P < g.length; P += 1)
            u.delete(g[P]);
          Lr(e, z.prev, N.next), Lr(e, d, z), Lr(e, N, T), c = T, d = N, y -= 1, v = [], g = [];
        } else
          u.delete(h), ds(h, c, r), Lr(e, h.prev, h.next), Lr(e, h, d === null ? e.effect.first : d.next), Lr(e, d, h), d = h;
        continue;
      }
      for (v = [], g = []; c !== null && c !== h; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ss(c.next);
      if (c === null)
        continue;
    }
    (h.f & ir) === 0 && v.push(h), d = h, c = ss(h.next);
  }
  if (e.outrogroups !== null) {
    for (const A of e.outrogroups)
      A.pending.size === 0 && (ll(e, wo(A.done)), e.outrogroups?.delete(A));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var U = [];
    if (u !== void 0)
      for (h of u)
        (h.f & En) === 0 && U.push(h);
    for (; c !== null; )
      (c.f & En) === 0 && c !== e.fallback && U.push(c), c = ss(c.next);
    var H = U.length;
    if (H > 0) {
      var j = (a & uc) !== 0 && l === 0 ? r : null;
      if (o) {
        for (y = 0; y < H; y += 1)
          U[y].nodes?.a?.measure();
        for (y = 0; y < H; y += 1)
          U[y].nodes?.a?.fix();
      }
      af(e, U, j);
    }
  }
  o && Jn(() => {
    if (p !== void 0)
      for (h of p)
        h.nodes?.a?.apply();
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
        var { position: u, width: d, height: p } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = p;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var S = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${S}` : S;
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
  var s = (e & ld) !== 0, o = (e & id) !== 0, l = s && o, i = (e & cd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, v, g;
  function S() {
    return dr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = lo(
        t,
        S(),
        g,
        1,
        () => {
          qs(t, "introstart");
        },
        () => {
          qs(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      t.inert = !0, g = lo(
        t,
        S(),
        v,
        0,
        () => {
          qs(t, "outrostart");
        },
        () => {
          qs(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, h = (
    /** @type {Effect & { nodes: EffectNodes }} */
    St
  );
  if ((h.nodes.t ??= []).push(w), s && ol) {
    var y = i;
    if (!y) {
      for (var M = (
        /** @type {Effect | null} */
        h.parent
      ); M && (M.f & Tr) !== 0; )
        for (; (M = M.parent) && (M.f & Hn) === 0; )
          ;
      y = !M || (M.f & ua) !== 0;
    }
    y && ja(() => {
      en(() => w.in());
    });
  }
}
function lo(e, t, r, a, s, o) {
  var l = a === 1;
  if (Nu(t)) {
    var i, c = !1;
    return Jn(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = lo(e, y, r, a, s, o);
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
  const { delay: u = 0, css: d, tick: p, easing: v = ff } = t;
  var g = [];
  if (l && r === void 0 && (p && p(0, 1), d)) {
    var S = ni(d(0, 1));
    g.push(S, S);
  }
  var w = () => 1 - a, h = e.animate(g, { duration: u, fill: "forwards" });
  return h.onfinish = () => {
    h.cancel(), s();
    var y = r?.t() ?? 1 - a;
    r?.abort();
    var M = a - y, T = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), P = [];
    if (T > 0) {
      var z = !1;
      if (d)
        for (var N = Math.ceil(T / 16.666666666666668), U = 0; U <= N; U += 1) {
          var H = y + M * v(U / N), j = ni(d(H, 1 - H));
          P.push(j), z ||= j.overflow === "hidden";
        }
      z && (e.style.overflow = "hidden"), w = () => {
        var A = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          h.currentTime
        );
        return y + M * v(A / T);
      }, p && uf(() => {
        if (h.playState !== "running") return !1;
        var A = w();
        return p(A, 1 - A), !0;
      });
    }
    h = e.animate(P, { duration: T, fill: "forwards" }), h.onfinish = () => {
      w = () => a, p?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      h && (h.cancel(), h.effect = null, h.onfinish = zt);
    },
    deactivate: () => {
      o = zt;
    },
    reset: () => {
      a === 0 && p?.(1, 0);
    },
    t: () => w()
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
function qe(e, t, r, a, s, o) {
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
function de(e, t, r, a) {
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
function le(e, t, r, a) {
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
  let p;
  if (o) {
    var v = aa in e || ju in e;
    p = Ea(e, t)?.set ?? (v && t in e ? (P) => e[t] = P : void 0);
  }
  var g, S = !1;
  o ? [g, S] = _d(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), p && (Vu(), p(g)));
  var w;
  if (w = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? d() : (c = !0, P);
  }, (r & ad) === 0)
    return w;
  if (p) {
    var h = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, z) {
        return arguments.length > 0 ? ((!z || h || S) && p(z ? w() : P), P) : w();
      })
    );
  }
  var y = !1, M = ((r & rd) !== 0 ? bs : Ss)(() => (y = !1, w()));
  o && n(M);
  var T = (
    /** @type {Effect} */
    St
  );
  return (
    /** @type {() => V} */
    (function(P, z) {
      if (arguments.length > 0) {
        const N = z ? n(M) : o ? Tt(P) : P;
        return x(M, N), y = !0, i !== void 0 && (i = N), P;
      }
      return Ar && y || (T.f & Ln) !== 0 ? M.v : n(M);
    })
  );
}
function hn(e) {
  pn === null && cc(), Pt(() => {
    const t = en(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Sf(e) {
  pn === null && cc(), hn(() => () => en(e));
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
    r: dn(hs(e.r, t.r), 0, 255),
    g: dn(hs(e.g, t.g), 0, 255),
    b: dn(hs(e.b, t.b), 0, 255),
    a: dn(hs(e.a, t.a), 0, 1)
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
  const r = 0.4 + dn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - dn(t, 0, 100) / 100) };
}
function di(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? dn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return dn(o ** (0.1 + dn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Wf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Kf(e, t, r) {
  const a = dn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const S = g / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / a), l * Math.sin(S) ** (2 / a)]);
  }
  const p = [], v = (g, S, w, h) => {
    let y = Math.atan2(g, -S);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(h, w);
    M < 0 && (M += Math.PI * 2);
    const T = Xt(di(M, r), 3);
    p.push(`rgba(255, 255, 255, ${T}) ${Xt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, S, w] of Wf)
    for (let h = 0; h <= u; h++) {
      const [y, M] = d[w ? u - h : h];
      v(g * (i + y), S * (c + M), g * y ** (a - 1), -S * M ** (a - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Xt(di(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Ol() {
  const e = qn, t = document.documentElement.style, r = ui(e.refFresnelRange, e.refFresnelHardness), a = ui(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Xt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Xt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(e.tint)), t.setProperty("--glass-tint-light", Dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(e.control)), t.setProperty("--glass-ctl-light", Dn(e.controlLight)), t.setProperty("--glass-text-dark", Dn(e.ink)), t.setProperty("--glass-text-light", Dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(e.tally)), t.setProperty("--glass-tint-tally-light", Dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Xt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Xt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Xt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Xt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Xt(e.shadowX)}px ${Xt(-e.shadowY)}px ${Xt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Xt(dn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Xt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Xt(Math.log2(dn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Xt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Xt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Xt(dn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Xt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Xt(a.blur)}px`);
}
function dn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Gf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Vf = 0.75;
function Xf(e, t, r) {
  const a = e / 2, s = t / 2, o = dn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (v, g) => Gf(v - a, g - s, a, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, S = Math.asin(dn(g * g, 0, 1)), w = Math.asin(dn(Math.sin(S) / c, 0, 1));
    p[v] = Math.tan(S - w) * i;
  }
  return (v, g) => {
    const S = Math.max(-u(v, g), Vf);
    if (S >= i) return null;
    const w = p[Math.round(S / i * d)];
    if (w === 0) return null;
    const h = 0.75, y = u(v + h, g) - u(v - h, g), M = u(v, g + h) - u(v, g - h), T = Math.hypot(y, M);
    if (T === 0) return null;
    const P = -w / T;
    return { dx: y * P, dy: M * P };
  };
}
function Zf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let w = 0; w < o; w++)
    for (let h = 0; h < s; h++) {
      const y = a((h + 0.5) / r, (w + 0.5) / r);
      if (!y) continue;
      const M = w * s + h;
      p[M] = y.dx, v[M] = y.dy;
      const T = Math.hypot(y.dx, y.dy);
      T > g && (g = T);
    }
  const S = g > 0 ? 127 / g : 0;
  for (let w = 0; w < d; w++) {
    const h = w * 4;
    u[h] = 128 + dn(Math.round(p[w] * S), -127, 127), u[h + 1] = 128 + dn(Math.round(v[w] * S), -127, 127), u[h + 2] = 128, u[h + 3] = 255;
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
  const p = matchMedia("(pointer: coarse)").matches;
  function v() {
    e.style.setProperty("--glass-pre", qn.blurEdge ? "" : d), e.style.setProperty("--glass-post", qn.blurEdge ? d : "");
  }
  function g() {
    const z = getComputedStyle(e), N = z.borderTopLeftRadius, U = Number.parseFloat(z.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: N.endsWith("px") ? Number.parseFloat(N) : qn.shapeRadius,
      shapeRoundness: U ? 2 ** U : qn.shapeRoundness
    };
  }
  function S() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Kf(a, s, g()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const z = g(), N = Zf(a, s, o, Xf(a, s, z)), U = z.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${N.url}" result="map"/>` + jo(N.scale * (1 + U), Fo[0], "r") + jo(N.scale, Fo[1], "g") + jo(N.scale * (1 - U), Fo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const H = getComputedStyle(e).backdropFilter.includes("url(");
    H || (d = "", v()), e.classList.toggle("bends", H), u = c.map((j) => qn[j]).join(" ");
  }
  function h() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const y = new ResizeObserver(([z]) => {
    const N = z.borderBoxSize?.[0], U = N ? { w: Math.round(N.inlineSize), h: Math.round(N.blockSize) } : { w: Math.round(z.contentRect.width), h: Math.round(z.contentRect.height) };
    U.w === a && U.h === s || (a = U.w, s = U.h, S(), h());
  });
  y.observe(e);
  let M = null;
  function T() {
    M?.removeEventListener("change", T), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", T), h();
  }
  T();
  const P = Hf(() => {
    S(), c.map((z) => qn[z]).join(" ") !== u ? h() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), y.disconnect(), M.removeEventListener("change", T), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var eh = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), th = /* @__PURE__ */ R("<section><!> <!></section>");
function Ll(e, t) {
  let r = le(t, "title", 3, ""), a = le(t, "middle", 3, !1);
  var s = th();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = eh(), p = f(d);
      q(() => B(p, r())), k(u, d);
    };
    ne(l, (u) => {
      r() && u(i);
    });
  }
  var c = m(l, 2);
  As(c, () => t.children), nn(s, (u) => rn?.(u)), q(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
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
        de(c, "title", t.batch.source), B(u, d);
      },
      [() => Eo(t.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ Y(() => t.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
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
      var u = dh(), d = We(u);
      let p;
      var v = m(f(d));
      {
        var g = (H) => {
          var j = rh();
          k(H, j);
        }, S = (H) => {
          var j = ah();
          k(H, j);
        };
        ne(v, (H) => {
          n(a).complete ? H(g) : H(S, -1);
        });
      }
      var w = m(d, 2);
      {
        var h = (H) => {
          var j = sh(), A = m(We(j), 2), F = m(f(A));
          r(F), k(H, j);
        }, y = (H) => {
          var j = oh(), A = m(We(j), 2), F = f(A);
          r(F), k(H, j);
        }, M = (H) => {
          var j = ch(), A = m(We(j), 2), F = f(A), D = m(F);
          r(D);
          var G = m(D), L = m(A, 2), oe = f(L);
          mt(oe, 17, () => n(a).problems, (X) => X.name + X.why, (X, xe) => {
            var fe = lh(), ve = f(fe), re = f(ve), ae = m(ve, 2), Se = f(ae);
            q(() => {
              B(re, n(xe).name), B(Se, n(xe).why);
            }), k(X, fe);
          });
          var te = m(oe, 2);
          {
            var ee = (X) => {
              var xe = ih(), fe = f(xe);
              q((ve) => B(fe, `and ${ve ?? ""} more`), [
                () => pt(n(a).problem_count - n(a).problems.length)
              ]), k(X, xe);
            };
            ne(te, (X) => {
              n(a).problem_count > n(a).problems.length && X(ee);
            });
          }
          q(
            (X) => {
              B(F, `${X ?? ""} in `), B(G, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ul(n(a).problem_count, "file")]
          ), k(H, j);
        };
        ne(w, (H) => {
          n(a).complete ? H(h) : n(a).checked ? H(M, -1) : H(y, 1);
        });
      }
      var T = m(w, 2);
      mt(T, 21, () => n(l), ([H, j]) => H, (H, j) => {
        var A = /* @__PURE__ */ Y(() => ra(n(j), 2));
        let F = () => n(A)[0], D = () => n(A)[1];
        var G = uh(), L = f(G), oe = f(L), te = m(L), ee = f(te);
        q(() => {
          B(oe, F()), B(ee, D());
        }), k(H, G);
      });
      var P = m(T, 2), z = f(P), N = m(z, 2), U = f(N);
      q(() => {
        p = qe(d, 0, "mark svelte-7wjaef", null, p, { bad: !n(a).complete }), B(U, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), $("click", z, function(...H) {
        t.onread?.apply(this, H);
      }), $("click", N, () => {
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
      const p = os(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...r.querySelectorAll("[data-col]")], v = p[p.indexOf(s) + u], g = v ? os(v) : [];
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
  let r = le(t, "items", 19, () => []), a = le(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ se(null), o = /* @__PURE__ */ se(0), l = /* @__PURE__ */ se(0);
  Pt(() => {
    x(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), hn(() => {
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
  mt(c, 21, r, (d) => d.label, (d, p) => {
    var v = vh(), g = f(v), S = f(g);
    q(() => B(S, n(p).label)), $("click", v, () => i(n(p))), k(d, v);
  }), yn(c, (d) => x(s, d), () => n(s)), nn(c, (d) => rn?.(d)), q(() => u = Lt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), $("keydown", c, function(...d) {
    Nl?.apply(this, d);
  }), $("contextmenu", c, (d) => d.preventDefault()), tr(1, c, () => co, () => ({ duration: 140 })), tr(2, c, () => co, () => ({ duration: 90 })), k(e, c), Et();
}
Ct(["keydown", "contextmenu", "click"]);
var ph = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), mh = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Bo(e, t) {
  Mt(t, !0);
  let r = le(t, "no", 3, "Keep reviewing"), a = le(t, "lasting", 3, !1), s = /* @__PURE__ */ se(void 0);
  Pt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = mh(), l = f(o), i = f(l), c = f(i), u = m(i, 2);
  As(u, () => t.children);
  var d = m(u, 2), p = f(d);
  {
    var v = (h) => {
      var y = ph(), M = f(y);
      q(() => B(M, r())), $("click", y, function(...T) {
        t.onno?.apply(this, T);
      }), k(h, y);
    };
    ne(p, (h) => {
      r() && h(v);
    });
  }
  var g = m(p, 2);
  let S;
  var w = f(g);
  nn(o, (h) => rn?.(h)), yn(o, (h) => x(s, h), () => n(s)), q(() => {
    de(o, "aria-label", t.title), B(c, t.title), S = qe(g, 1, "menu svelte-boz1c", null, S, { go: !a(), lasting: a() }), B(w, t.yes);
  }), At("cancel", o, (h) => {
    h.preventDefault(), t.onno();
  }), $("click", o, (h) => h.target === n(s) && t.onno()), $("keydown", o, (h) => h.stopPropagation()), $("click", g, function(...h) {
    t.onyes?.apply(this, h);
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
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    r.push({ day: i, top: a, height: fi, indices: u }), a += fi;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([p], t) < Xr * 0.8) {
        o();
        const S = [[]];
        for (const h of d.items)
          Zr([{ unit: d, items: S.at(-1) }], t) <= Xr && S.push([]), S.at(-1).push(h);
        const w = Zr([{ unit: d, items: S[0] }], t);
        S.forEach((h, y) => {
          const M = y === S.length - 1;
          a = hi(r, [{ unit: d, items: h, first: !y, last: M }], a, t, w);
        });
        continue;
      }
      const v = Zr(s, t), g = Zr([...s, p], t);
      s.length && g < Xr && Xr / g > v / Xr && o(), s.push(p), Zr(s, t) <= Xr && o();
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
  const o = Zr(t, a), l = s ? Math.min(o, s) : o <= bh ? o : Xr, i = Math.round(l), c = t.some(Aa), { first: u, last: d } = t[0], p = c && u ? _h : 0, v = d ? Zs : Sa;
  c && e.at(-1)?.panels?.length === 0 && (r += vl - Sa);
  const g = [], S = [];
  let w = 0;
  t.forEach((y, M) => {
    M && (w += au(t[M - 1], y));
    const T = Math.round(w);
    if (Aa(y) && (w += Zs), y.items.forEach((P, z) => {
      z && (w += Sa);
      const N = Math.round(w);
      w += nu(P) * l, g.push({ index: P.index, twin: P.twin, x: N, y: p, w: Math.round(w) - N, h: i });
    }), Aa(y)) {
      w += Zs;
      const { g: P, size: z } = y.unit, N = s ? a : Math.round(w) - T;
      S.push({ g: P, size: z, x: T, w: N, h: p + i + v, label: u, last: d });
    }
  });
  const h = p + i + (c ? v : 0);
  return e.push({ top: r, height: h, tiles: g, panels: S }), r + h + (c ? d ? vl : 0 : Sa);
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
    const t = Uint8Array.from(atob(e), (D) => D.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, p = a >> 15, v = Math.max(3, p ? c ? 5 : 7 : a & 7), g = Math.max(3, p ? a & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, w = 0;
    const h = (D, G, L) => {
      const oe = [];
      for (let te = 0; te < G; te++)
        for (let ee = te ? 0 : 1; ee * G < D * (G - te); ee++) {
          const X = t[S + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          oe.push((X / 7.5 - 1) * L);
        }
      return oe;
    }, y = h(v, g, i), M = h(3, 3, u * 1.25), T = h(3, 3, d * 1.25), P = v / g, z = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), N = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), U = document.createElement("canvas");
    U.width = z, U.height = N;
    const H = U.getContext("2d", { willReadFrequently: !0 }), j = H.createImageData(z, N), A = [], F = [];
    for (let D = 0, G = 0; D < N; D++)
      for (let L = 0; L < z; L++, G += 4) {
        let oe = s, te = o, ee = l;
        for (let ve = 0; ve < v; ve++) A[ve] = Math.cos(Math.PI / z * (L + 0.5) * ve);
        for (let ve = 0; ve < g; ve++) F[ve] = Math.cos(Math.PI / N * (D + 0.5) * ve);
        for (let ve = 0, re = 0; ve < g; ve++)
          for (let ae = ve ? 0 : 1; ae * g < v * (g - ve); ae++, re++)
            oe += y[re] * A[ae] * F[ve] * 2;
        for (let ve = 0, re = 0; ve < 3; ve++)
          for (let ae = ve ? 0 : 1; ae < 3 - ve; ae++, re++) {
            const Se = A[ae] * F[ve] * 2;
            te += M[re] * Se, ee += T[re] * Se;
          }
        const X = oe - 2 / 3 * te, xe = (3 * oe - X + ee) / 2, fe = xe - ee;
        j.data[G] = Math.max(0, Math.min(255, Math.round(255 * xe))), j.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), j.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), j.data[G + 3] = 255;
      }
    return H.putImageData(j, 0, 0), U.toDataURL();
  } catch {
    return null;
  }
}
var Mh = /* @__PURE__ */ R("<span> </span>"), Eh = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Th = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Ah(e, t) {
  Mt(t, !0);
  const r = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    io(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = Th();
  let s, o;
  var l = f(a), i = f(l), c = m(l, 2);
  mt(c, 20, () => n(r), (g) => g, (g, S) => {
    var w = Mh();
    let h;
    var y = f(w);
    q(
      (M) => {
        h = qe(w, 1, "svelte-1q5l86f", null, h, M), B(y, S);
      },
      [
        () => ({ best: S === "Best", hint: S === io(t.shot) })
      ]
    ), k(g, w);
  });
  var u = m(c, 2), d = f(u);
  {
    var p = (g) => {
      var S = Jt("Discard");
      k(g, S);
    }, v = (g) => {
      var S = Eh(), w = We(S), h = f(w);
      q(() => B(h, t.shot.old ? "Turned down before" : "Discarded")), k(g, S);
    };
    ne(d, (g) => {
      t.kept ? g(p) : g(v, -1);
    });
  }
  q(
    (g, S) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), de(a, "data-shot", t.shot.s), de(a, "data-at", t.box.index), o = Lt(a, "", o, g), de(l, "aria-label", t.shot.files[0]), de(i, "src", S), de(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  ), $("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), $("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), $("click", u, function(...g) {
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
  let r = /* @__PURE__ */ se(Tt(Il()));
  const a = /* @__PURE__ */ Y(() => n(r) === "dark" ? "White background" : "Black background");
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
    de(s, "title", n(a)), de(s, "aria-label", n(a));
  }), $("click", s, () => x(r, Dl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), Et();
}
Ct(["click"]);
var Oh = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67"> </h1>'), Lh = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Fl(e, t) {
  Mt(t, !0);
  let r = le(t, "title", 3, "Add photos"), a = le(t, "children", 3, void 0), s = le(t, "wide", 3, !1), o = le(t, "height", 15, 0);
  var l = Lh();
  let i;
  var c = f(l), u = f(c), d = f(u), p = m(u, 2), v = f(p);
  {
    var g = (y) => {
      var M = On(), T = We(M);
      As(T, a), k(y, M);
    }, S = (y) => {
      var M = Oh(), T = f(M);
      q(() => B(T, r())), k(y, M);
    };
    ne(v, (y) => {
      a() ? y(g) : y(S, -1);
    });
  }
  var w = m(p, 2), h = f(w);
  gl(h, {}), nn(c, (y) => rn?.(y)), ja(() => Yr(c, "clientHeight", o)), q(() => i = qe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), $("click", d, () => location.assign("/")), k(e, l), Et();
}
Ct(["click"]);
var Nh = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), Ih = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Dh = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Fh = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), jh = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Bh = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), qh = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Hh = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Yh = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Uh(e, t) {
  Mt(t, !0);
  const r = 15, a = /* @__PURE__ */ Y(() => t.members[t.index]), s = /* @__PURE__ */ Y(() => n(a).twin ?? t.group.find((Z) => Z.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const Z = t.members.findIndex((Xe) => Xe.g === n(a).g), ue = t.members.filter((Xe) => Xe.g === n(a).g).length, Oe = ue > r ? t.index : Z + Math.floor((ue - 1) / 2), Ke = Math.max(0, Math.min(Oe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(Ke, Ke + r).map((Xe, Be) => ({ item: Xe, at: Ke + Be }));
  }), l = /* @__PURE__ */ Y(() => t.members.map((Z, ue) => ({ item: Z, at: ue })).filter(({ item: Z, at: ue }) => Math.abs(ue - t.index) < 2 || Z.g === n(a).g && Math.abs(ue - t.index) < 12));
  let i = /* @__PURE__ */ se(0), c = /* @__PURE__ */ se(0);
  function u(Z) {
    if (!Z.w || !Z.h) return { w: n(i), h: n(c) };
    const ue = Math.min(n(i) / Z.w, n(c) / Z.h);
    return { w: Math.round(Z.w * ue), h: Math.round(Z.h * ue) };
  }
  let d = /* @__PURE__ */ se(null);
  Pt(() => {
    n(d).showModal(), n(d).focus();
  });
  let p = /* @__PURE__ */ se(null);
  Pt(() => {
    t.index, n(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Yh(), g = f(v), S = f(g), w = f(S), h = m(S, 2), y = f(h), M = m(h, 2);
  {
    var T = (Z) => {
      var ue = Nh(), Oe = f(ue);
      q((Ke) => B(Oe, Ke), [() => io(n(a))]), k(Z, ue);
    }, P = /* @__PURE__ */ Y(() => io(n(a)));
    ne(M, (Z) => {
      n(P) && Z(T);
    });
  }
  var z = m(M, 4), N = f(z), U = m(z, 2);
  nn(U, (Z) => rn?.(Z));
  var H = m(g, 2), j = f(H);
  nn(j, (Z) => rn?.(Z));
  var A = m(j, 2);
  let F;
  var D = f(A);
  mt(D, 21, () => n(l), ({ item: Z, at: ue }) => Z.s, (Z, ue) => {
    let Oe = () => n(ue).item, Ke = () => n(ue).at;
    const Xe = /* @__PURE__ */ Y(() => u(Oe()));
    var Be = Ih();
    let $e, ot;
    q(
      (at, vt) => {
        de(Be, "src", at), $e = qe(Be, 1, "svelte-nogjv9", null, $e, { now: Ke() === t.index }), ot = Lt(Be, "", ot, vt);
      },
      [
        () => Df(Oe()),
        () => ({
          width: `${n(Xe).w ?? ""}px`,
          height: `${n(Xe).h ?? ""}px`,
          "background-image": `url(${il(Oe()) ?? ""})`
        })
      ]
    ), k(Z, Be);
  });
  var G = m(D, 2);
  {
    var L = (Z) => {
      var ue = Dh();
      k(Z, ue);
    };
    ne(G, (Z) => {
      n(s) && Z(L);
    });
  }
  var oe = m(A, 2);
  {
    var te = (Z) => {
      const ue = /* @__PURE__ */ Y(() => u(n(s)));
      var Oe = Fh(), Ke = f(Oe), Xe = f(Ke);
      let Be;
      var $e = m(Ke, 2), ot = f($e);
      q(
        (at) => {
          de(Xe, "src", `/d/${n(s).s ?? ""}.webp`), Be = Lt(Xe, "", Be, {
            width: `${n(ue).w ?? ""}px`,
            height: `${n(ue).h ?? ""}px`
          }), B(ot, `Already in your library${at ?? ""}`);
        },
        [
          () => n(s).t ? `, ${cl(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(Z, Oe);
    };
    ne(oe, (Z) => {
      n(s) && Z(te);
    });
  }
  var ee = m(oe, 2);
  nn(ee, (Z) => rn?.(Z));
  var X = m(H, 2), xe = f(X);
  mt(xe, 21, () => n(o), ({ item: Z, at: ue }) => Z.s, (Z, ue) => {
    let Oe = () => n(ue).item, Ke = () => n(ue).at;
    var Xe = jh();
    let Be;
    var $e = f(Xe);
    q(
      (ot) => {
        Be = qe(Xe, 1, "small svelte-nogjv9", null, Be, {
          now: Ke() === t.index,
          out: !t.kept[Oe().s],
          linked: Ke() > 0 && t.members[Ke() - 1].g === Oe().g
        }), de(Xe, "aria-label", Oe().files[0]), de($e, "src", ot);
      },
      [() => il(Oe())]
    ), $("click", Xe, () => t.ongo(Ke() - t.index)), k(Z, Xe);
  }), yn(xe, (Z) => x(p, Z), () => n(p));
  var fe = m(xe, 2), ve = f(fe);
  {
    var re = (Z) => {
      var ue = qh(), Oe = f(ue);
      {
        var Ke = (Be) => {
          var $e = Bh(), ot = m(We($e));
          q(() => B(ot, ` of ${t.group.length ?? ""}`)), k(Be, $e);
        }, Xe = (Be) => {
          var $e = Jt();
          q((ot) => B($e, `${ot ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Be, $e);
        };
        ne(Oe, (Be) => {
          t.best ? Be(Ke) : Be(Xe, -1);
        });
      }
      k(Z, ue);
    };
    ne(ve, (Z) => {
      t.group.length > 1 && Z(re);
    });
  }
  var ae = m(ve, 2);
  let Se;
  var Te = f(ae), ye = m(ae, 2), Me = f(ye), Ne = m(Me), Ie = f(Ne), he = m(ye, 2);
  {
    var ke = (Z) => {
      var ue = Hh();
      $("click", ue, function(...Oe) {
        t.onbest?.apply(this, Oe);
      }), k(Z, ue);
    };
    ne(he, (Z) => {
      t.group.length > 1 && Z(ke);
    });
  }
  nn(fe, (Z) => rn?.(Z)), yn(v, (Z) => x(d, Z), () => n(d)), q(
    (Z, ue, Oe, Ke) => {
      de(v, "aria-label", n(a).files[0]), B(w, Z), B(y, `${ue ?? ""}${Oe ?? ""} · ${Ke ?? ""}`), B(N, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, F = qe(A, 1, "svelte-nogjv9", null, F, { out: !t.kept[n(a).s] }), ee.disabled = t.index === t.members.length - 1, Se = qe(ae, 1, "state svelte-nogjv9", null, Se, { gone: !t.kept[n(a).s] }), B(Te, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(Me, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B(Ie, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => cl(eu(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Nn(n(a).bytes)
    ]
  ), At("cancel", v, (Z) => {
    Z.preventDefault(), t.onclose();
  }), At("wheel", v, (Z) => Z.preventDefault()), $("click", U, function(...Z) {
    t.onclose?.apply(this, Z);
  }), $("click", j, () => t.ongo(-1)), Yr(D, "clientWidth", (Z) => x(i, Z)), Yr(D, "clientHeight", (Z) => x(c, Z)), $("click", ee, () => t.ongo(1)), $("click", ye, function(...Z) {
    t.onflip?.apply(this, Z);
  }), k(e, v), Et();
}
Ct(["click"]);
var Wh = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Kh = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Gh = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Vh = /* @__PURE__ */ R("<div><!></div>"), Xh = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Zh = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Jh = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Qh = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), $h = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ev = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), gi = /* @__PURE__ */ R("<li> </li>"), tv = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), nv = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), rv = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), av = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), sv = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ov = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function lv(e, t) {
  Mt(t, !0);
  let r = le(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ se([]), o = /* @__PURE__ */ se(Tt({})), l = /* @__PURE__ */ se(!1), i = /* @__PURE__ */ se(""), c = /* @__PURE__ */ se("all"), u = /* @__PURE__ */ se([]), d = /* @__PURE__ */ se(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ se(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ se(!1), S = /* @__PURE__ */ se(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ se([]), h = /* @__PURE__ */ se(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ se(0), M = /* @__PURE__ */ se(0), T = /* @__PURE__ */ se(800), P = /* @__PURE__ */ se(56);
  const z = /* @__PURE__ */ Y(() => su(n(s))), N = /* @__PURE__ */ Y(() => new Set([...n(z).values()].filter((Q) => Q.length > 1).map((Q) => qo(Q).s))), U = /* @__PURE__ */ Y(() => wh(n(u), n(y))), H = /* @__PURE__ */ Y(() => n(U).rows.filter((Q) => Q.top + Q.height > n(M) - a && Q.top < n(M) + n(T) + a)), j = /* @__PURE__ */ Y(() => {
    const Q = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ce of n(s))
      n(o)[ce.s] ? (Q.keeping += 1, Q.bytes += ce.bytes, ce.k === "video" && (Q.videos += 1)) : ce.old || (Q.discarding += 1);
    return Q;
  }), A = /* @__PURE__ */ Y(() => dl(n(j).keeping - n(j).videos, n(j).videos)), F = /* @__PURE__ */ Y(() => Object.keys(Js).map((Q) => [
    Q,
    n(s).reduce((ce, Pe) => ce + (Js[Q].has(Pe, n(z), n(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      x(s, kh((await jn.shots()).shots)), x(o, Object.fromEntries(n(s).map((Q) => [Q.s, Q.keep])), !0), n(l) ? x(u, vi(n(c), n(s), n(o))) : await te(L.view ?? n(c)), x(l, !0);
    } catch (Q) {
      x(i, Q.message, !0);
    }
  }
  const G = "photos.import.places";
  let L = {};
  const oe = () => {
    n(l) && (L = {
      ...L,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(L)));
  };
  hn(() => {
    const Q = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    Q.of === t.batch.created_at && (L = Q), D();
  });
  async function te(Q) {
    oe();
    const ce = Q === n(c) && n(l) ? 0 : L[Q] ?? 0;
    x(c, Q, !0), x(u, vi(Q, n(s), n(o), n(z))), x(d, 0), x(p, v = !1, !0), await Hr(), scrollTo(0, ce);
  }
  let ee = Promise.resolve();
  function X(Q) {
    for (const [ce, Pe] of Q) n(o)[ce] = Pe;
    ee = ee.then(async () => {
      try {
        for (const ce of [!0, !1]) {
          const Pe = Q.filter((Ae) => Ae[1] === ce).map((Ae) => Ae[0]);
          Pe.length && await jn.choose(ce ? "keep" : "discard", Pe);
        }
        x(i, "");
      } catch (ce) {
        await D(), x(i, `That was not saved. ${ce.message}`);
      }
    });
  }
  function xe(Q) {
    const ce = Q.filter(([Pe, Ae]) => n(o)[Pe.s] !== Ae).map(([Pe, Ae]) => [Pe.s, Ae]);
    return ce.length ? (x(w, [
      ...n(w),
      ce.map(([Pe, Ae]) => [Pe, !Ae])
    ]), X(ce), !0) : !1;
  }
  function fe() {
    const Q = n(w).at(-1);
    if (!Q) return;
    x(w, n(w).slice(0, -1)), X(Q);
    const ce = n(u).findIndex((Pe) => Pe.s === Q[0][0]);
    ce >= 0 && Te(ce);
  }
  const ve = (Q, ce) => xe(n(z).get(Q).map((Pe) => [Pe, ce]));
  function re(Q) {
    const ce = qo(n(z).get(Q));
    xe(n(z).get(Q).map((Pe) => [Pe, Pe === ce])), n(g) && n(u).includes(ce) && Te(n(u).indexOf(ce));
  }
  function ae(Q) {
    x(d, Q, !0), v = x(g, !0);
  }
  function Se(Q) {
    const ce = [
      { label: "Open", run: () => ae(n(u).indexOf(Q)) },
      {
        label: n(o)[Q.s] ? "Discard" : "Keep",
        run: () => xe([[Q, !n(o)[Q.s]]])
      }
    ];
    return n(z).get(Q.g).length < 2 ? ce : [
      ...ce,
      {
        label: "Keep only the best alike",
        run: () => re(Q.g)
      },
      { label: "Keep all alike", run: () => ve(Q.g, !0) },
      { label: "Discard all alike", run: () => ve(Q.g, !1) }
    ];
  }
  async function Te(Q) {
    x(d, Math.min(Math.max(Q, 0), n(u).length - 1), !0), x(p, v = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Hr();
    const ce = ye(n(d));
    if (!ce) return;
    const Pe = n(P) + 30;
    ce.top < scrollY ? scrollTo({ top: ce.top - 12 }) : ce.top + ce.height + Pe > scrollY + innerHeight - 90 && scrollTo({ top: ce.top + ce.height + Pe - innerHeight + 90 });
  }
  const ye = (Q) => n(U).rows.find((ce) => ce.tiles?.some((Pe) => Pe.index === Q));
  function Me() {
    const Q = ye(n(d)), ce = Q && Q.top + n(P) + 30 - scrollY;
    return v && Q && ce + Q.height > n(P) && ce < innerHeight;
  }
  function Ne(Q) {
    if (!Q.movementX && !Q.movementY) return;
    const ce = Q.target.closest("[data-shot]");
    ce && (x(d, Number(ce.dataset.at), !0), v = !0, x(p, !1));
  }
  function Ie(Q) {
    if (n(S) || n(h) || !n(u).length || Q.altKey || Q.metaKey) return;
    const ce = Q.key.length === 1 ? Q.key.toLowerCase() : Q.key, Pe = n(u)[n(d)];
    if (Q.ctrlKey) {
      if (ce !== "z") return;
      fe();
    } else if (ce === "Escape") x(g, !1);
    else if (ce === "?") x(S, "keys");
    else if (ce === "u") fe();
    else {
      if ((ce === "Enter" || ce === " ") && Q.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (he.has(ce)) {
        if (!n(g) && !Me()) Te(Z());
        else if (n(g) && (ce === "ArrowUp" || ce === "ArrowDown"))
          Te(xh(n(u), n(d), ce === "ArrowDown" ? 1 : -1));
        else if (ce.startsWith("Arrow")) Te(yh(n(U).rows, n(d), ce));
        else if (ce === "Enter" || ce === " ")
          x(g, !n(g)), x(p, !0);
        else if (ce === "a") ve(Pe.g, !0);
        else if (ce === "b") re(Pe.g);
        else if (ce === "k") xe([[Pe, !0]]);
        else if ((ce === "x" || ce === "Delete") && Q.shiftKey) ve(Pe.g, !1);
        else if (ce === "x" || ce === "Delete") {
          const Ae = n(o)[Pe.s];
          xe([[Pe, !Ae]]), Ae && n(g) && Te(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !Q.ctrlKey && ce.length === 1 && x(p, v, !0), Q.preventDefault();
  }
  const he = /* @__PURE__ */ new Set([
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
  function ke(Q) {
    const ce = Q.filter((Pe) => n(u)[Pe].k === "video").length;
    return dl(Q.length - ce, ce);
  }
  function Z() {
    return n(U).rows.find((ce) => ce.tiles?.some((Pe) => Pe.index !== void 0) && ce.top >= scrollY)?.tiles.find((ce) => ce.index !== void 0).index ?? 0;
  }
  function ue(Q) {
    const ce = n(z).get(Q.g), Pe = ce.filter((nt) => n(o)[nt.s]), Ae = Q.size < ce.length ? `${Q.size} of ${ce.length} alike` : `${ce.length} alike`;
    return {
      several: ce.length > 1,
      says: ce.length > 1 ? Ae : "Like one you have",
      twin: ce.length > 1 && ce.some((nt) => nt.twin) ? "and like one you have" : "",
      keeping: Pe.length < ce.length ? `keeping ${Pe.length ? pt(Pe.length) : "none"}` : "",
      best: Pe.length === 1 && Pe[0] === qo(ce),
      all: Pe.length === ce.length,
      none: !Pe.length
    };
  }
  var Oe = ov();
  At("keydown", Qt, Ie), At("pagehide", Qt, oe);
  var Ke = We(Oe);
  Fl(Ke, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(Q) {
      x(P, Q, !0);
    },
    children: (Q, ce) => {
      var Pe = On(), Ae = We(Pe);
      mt(Ae, 17, () => n(F), ([nt, lt]) => nt, (nt, lt) => {
        var Qe = /* @__PURE__ */ Y(() => ra(n(lt), 2));
        let W = () => n(Qe)[0], be = () => n(Qe)[1];
        var ze = On(), ie = We(ze);
        {
          var pe = (we) => {
            var J = Wh();
            let ge;
            var Ye = f(J), Ze = m(Ye), tt = f(Ze);
            q(
              (Ce) => {
                ge = qe(J, 1, "menu", null, ge, { on: n(c) === W() }), de(J, "aria-pressed", n(c) === W()), B(Ye, `${Js[W()].label ?? ""} `), B(tt, Ce);
              },
              [() => pt(be())]
            ), $("click", J, () => te(W())), k(we, J);
          };
          ne(ie, (we) => {
            (be() || W() === "all" || W() === n(c)) && we(pe);
          });
        }
        k(nt, ze);
      }), k(Q, Pe);
    },
    $$slots: { default: !0 }
  });
  var Xe = m(Ke, 2);
  let Be;
  var $e = f(Xe);
  let ot;
  mt($e, 21, () => n(H), (Q) => Q.top, (Q, ce) => {
    var Pe = On(), Ae = We(Pe);
    {
      var nt = (Qe) => {
        var W = Zh();
        let be;
        var ze = f(W);
        mt(ze, 17, () => n(ce).panels, (pe) => pe.x, (pe, we) => {
          var J = Vh();
          let ge, Ye;
          var Ze = f(J);
          {
            var tt = (Ce) => {
              const Fe = /* @__PURE__ */ Y(() => ue(n(we)));
              var He = Gh(), Ue = We(He), it = f(Ue), ft = f(it), ht = m(it, 2);
              {
                var dt = (xt) => {
                  var Wt = Jt();
                  q((me) => B(Wt, me), [
                    () => [n(Fe).twin, n(Fe).keeping].filter(Boolean).join(", ")
                  ]), k(xt, Wt);
                };
                ne(ht, (xt) => {
                  n(we).w > 480 && xt(dt);
                });
              }
              var Nt = m(Ue, 2);
              {
                var Ft = (xt) => {
                  var Wt = Kh(), me = We(Wt), je = m(me, 2), Ve = m(je, 2);
                  q(() => {
                    me.disabled = n(Fe).best, je.disabled = n(Fe).all, Ve.disabled = n(Fe).none;
                  }), $("click", me, () => re(n(we).g)), $("click", je, () => ve(n(we).g, !0)), $("click", Ve, () => ve(n(we).g, !1)), k(xt, Wt);
                };
                ne(Nt, (xt) => {
                  n(Fe).several && xt(Ft);
                });
              }
              q(() => B(ft, n(Fe).says)), k(Ce, He);
            };
            ne(Ze, (Ce) => {
              n(we).label && Ce(tt);
            });
          }
          q(() => {
            ge = qe(J, 1, "panel svelte-1bn1j5r", null, ge, { first: n(we).label, last: n(we).last }), Ye = Lt(J, "", Ye, {
              left: `${n(we).x ?? ""}px`,
              width: `${n(we).w ?? ""}px`,
              height: `${n(we).h ?? ""}px`
            });
          }), k(pe, J);
        });
        var ie = m(ze, 2);
        mt(ie, 17, () => n(ce).tiles, (pe) => pe.twin ? `twin ${pe.x}` : n(u)[pe.index].s, (pe, we) => {
          var J = On(), ge = We(J);
          {
            var Ye = (tt) => {
              var Ce = Xh();
              let Fe;
              var He = f(Ce);
              q(() => {
                Fe = Lt(Ce, "", Fe, {
                  left: `${n(we).x ?? ""}px`,
                  top: `${n(we).y ?? ""}px`,
                  width: `${n(we).w ?? ""}px`,
                  height: `${n(we).h ?? ""}px`
                }), de(He, "src", `/t/${n(we).twin.s ?? ""}.webp`);
              }), k(tt, Ce);
            }, Ze = (tt) => {
              const Ce = /* @__PURE__ */ Y(() => n(u)[n(we).index]);
              {
                let Fe = /* @__PURE__ */ Y(() => n(N).has(n(Ce).s)), He = /* @__PURE__ */ Y(() => n(p) && n(d) === n(we).index);
                Ah(tt, {
                  get shot() {
                    return n(Ce);
                  },
                  get box() {
                    return n(we);
                  },
                  get kept() {
                    return n(o)[n(Ce).s];
                  },
                  get best() {
                    return n(Fe);
                  },
                  get focused() {
                    return n(He);
                  },
                  onopen: () => ae(n(we).index),
                  onflip: () => xe([[n(Ce), !n(o)[n(Ce).s]]]),
                  onmenu: (Ue) => {
                    Ue.preventDefault(), x(d, n(we).index, !0), x(h, { x: Ue.clientX, y: Ue.clientY, shot: n(Ce) });
                  }
                });
              }
            };
            ne(ge, (tt) => {
              n(we).twin ? tt(Ye) : tt(Ze, -1);
            });
          }
          k(pe, J);
        }), q(() => be = Lt(W, "", be, {
          top: `${n(ce).top ?? ""}px`,
          height: `${n(ce).height ?? ""}px`
        })), k(Qe, W);
      }, lt = (Qe) => {
        var W = Jh();
        let be;
        var ze = f(W), ie = m(ze), pe = f(ie);
        q(
          (we, J) => {
            be = Lt(W, "", be, { top: `${n(ce).top ?? ""}px` }), B(ze, `${we ?? ""} `), B(pe, J);
          },
          [
            () => cl(n(ce).day),
            () => ke(n(ce).indices)
          ]
        ), k(Qe, W);
      };
      ne(Ae, (Qe) => {
        n(ce).tiles ? Qe(nt) : Qe(lt, -1);
      });
    }
    k(Q, Pe);
  });
  var at = m($e, 2);
  {
    var vt = (Q) => {
      var ce = Qh(), Pe = f(ce);
      q(() => B(Pe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(Q, ce);
    };
    ne(at, (Q) => {
      n(l) && !n(u).length && Q(vt);
    });
  }
  var yt = m(Xe, 2);
  {
    var Le = (Q) => {
      var ce = ev(), Pe = f(ce);
      {
        var Ae = (tt) => {
          var Ce = $h(), Fe = f(Ce);
          q(() => B(Fe, n(i) || r())), k(tt, Ce);
        };
        ne(Pe, (tt) => {
          (n(i) || r()) && tt(Ae);
        });
      }
      var nt = m(Pe, 2), lt = f(nt);
      let Qe;
      var W = m(f(lt)), be = f(W), ze = m(W, 4);
      let ie;
      var pe = f(ze), we = m(lt, 2), J = m(we, 2), ge = m(J, 2), Ye = m(ge, 2), Ze = f(Ye);
      nn(nt, (tt) => rn?.(tt)), q(
        (tt, Ce, Fe) => {
          Qe = Lt(lt, "", Qe, tt), B(be, Ce), ie = qe(ze, 1, "svelte-1bn1j5r", null, ie, { some: n(j).discarding }), B(pe, Fe), ge.disabled = !n(w).length, Ye.disabled = !n(l), B(Ze, n(A) ? `Add ${n(A)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(n(s).length).length ?? ""}ch` }),
          () => pt(n(j).keeping),
          () => pt(n(j).discarding)
        ]
      ), $("click", we, () => x(S, "cancel")), $("click", J, () => x(S, "keys")), $("click", ge, fe), $("click", Ye, () => x(S, "add")), k(Q, ce);
    };
    ne(yt, (Q) => {
      (n(l) || n(i)) && Q(Le);
    });
  }
  var Je = m(yt, 2);
  {
    var rt = (Q) => {
      {
        let ce = /* @__PURE__ */ Y(() => Se(n(h).shot));
        tu(Q, {
          get x() {
            return n(h).x;
          },
          get y() {
            return n(h).y;
          },
          get items() {
            return n(ce);
          },
          onclose: () => x(h, null)
        });
      }
    };
    ne(Je, (Q) => {
      n(h) && Q(rt);
    });
  }
  var et = m(Je, 2);
  {
    var Ge = (Q) => {
      const ce = /* @__PURE__ */ Y(() => n(z).get(n(u)[n(d)].g));
      {
        let Pe = /* @__PURE__ */ Y(() => n(N).has(n(u)[n(d)].s));
        Uh(Q, {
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
            return n(ce);
          },
          ongo: (Ae) => Te(n(d) + Ae),
          onflip: () => xe([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => re(n(u)[n(d)].g),
          onclose: () => x(g, !1)
        });
      }
    };
    ne(et, (Q) => {
      n(g) && n(u)[n(d)] && Q(Ge);
    });
  }
  var De = m(et, 2);
  {
    var gt = (Q) => {
      {
        let ce = /* @__PURE__ */ Y(() => n(A) ? `Add ${n(A)}?` : "Finish without adding any?"), Pe = /* @__PURE__ */ Y(() => n(A) ? `Add ${n(A)}` : "Finish");
        Bo(Q, {
          get title() {
            return n(ce);
          },
          get yes() {
            return n(Pe);
          },
          onno: () => x(S, ""),
          onyes: async () => {
            x(S, ""), await ee, t.onadd();
          },
          children: (Ae, nt) => {
            var lt = tv(), Qe = f(lt);
            {
              var W = (J) => {
                var ge = gi(), Ye = f(ge);
                q((Ze) => B(Ye, `${Ze ?? ""} will be copied into the library.`), [() => Nn(n(j).bytes)]), k(J, ge);
              };
              ne(Qe, (J) => {
                n(A) && J(W);
              });
            }
            var be = m(Qe, 2);
            {
              var ze = (J) => {
                var ge = gi(), Ye = f(ge);
                q((Ze) => B(Ye, `The ${Ze ?? ""} discarded will be remembered as turned down.`), [() => pt(n(j).discarding)]), k(J, ge);
              };
              ne(be, (J) => {
                n(j).discarding && J(ze);
              });
            }
            var ie = m(be, 2), pe = m(f(ie)), we = f(pe);
            q(
              (J) => {
                de(pe, "title", t.batch.source), B(we, J);
              },
              [() => Eo(t.batch.source)]
            ), k(Ae, lt);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ot = (Q) => {
      Bo(Q, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(S, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ce, Pe) => {
          var Ae = nv();
          k(ce, Ae);
        },
        $$slots: { default: !0 }
      });
    }, Ht = (Q) => {
      Bo(Q, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(S, ""),
        onyes: () => x(S, ""),
        children: (ce, Pe) => {
          var Ae = sv(), nt = We(Ae);
          mt(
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
            ([lt, Qe]) => lt,
            (lt, Qe) => {
              var W = /* @__PURE__ */ Y(() => ra(Qe, 2));
              let be = () => n(W)[0], ze = () => n(W)[1];
              var ie = av(), pe = We(ie);
              mt(pe, 20, () => be().split(" "), (ge) => ge, (ge, Ye) => {
                var Ze = rv(), tt = f(Ze);
                q(() => B(tt, Ye)), k(ge, Ze);
              });
              var we = m(pe, 2), J = f(we);
              q(() => B(J, ze())), k(lt, ie);
            }
          ), k(ce, Ae);
        },
        $$slots: { default: !0 }
      });
    };
    ne(De, (Q) => {
      n(S) === "add" ? Q(gt) : n(S) === "cancel" ? Q(Ot, 1) : n(S) === "keys" && Q(Ht, 2);
    });
  }
  q(() => {
    Be = Lt(Xe, "", Be, { "padding-top": `${n(P) + 30}px` }), ot = Lt($e, "", ot, { height: `${n(U).height ?? ""}px` });
  }), kf("y", () => n(M), (Q) => x(M, Q, !0)), Zc("innerHeight", (Q) => x(T, Q, !0)), $("pointermove", $e, Ne), Yr($e, "clientWidth", (Q) => x(y, Q)), k(e, Oe), Et();
}
Ct(["click", "pointermove"]);
var iv = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), cv = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), uv = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), dv = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function fv(e, t) {
  Mt(t, !0);
  let r = le(t, "error", 3, ""), a = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(
    null
    // until the first answer
  ), o = /* @__PURE__ */ se(!1), l = /* @__PURE__ */ se(""), i = /* @__PURE__ */ se(""), c = /* @__PURE__ */ se(void 0);
  async function u() {
    x(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  hn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    x(o, !0), x(i, "");
    try {
      const v = (await jn.pick()).path;
      v && (x(a, v, !0), await Hr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      x(i, v.message, !0);
    } finally {
      x(o, !1);
    }
  }
  async function p(v) {
    x(l, v, !0), x(i, ""), await t.onscan(v), x(l, "");
  }
  Ll(e, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var S = dv(), w = m(We(S), 2);
      mt(
        w,
        17,
        () => n(s) ?? [],
        (A) => A.path,
        (A, F) => {
          var D = iv(), G = m(f(D), 2), L = f(G), oe = f(L), te = m(L, 2), ee = f(te), X = m(G, 2), xe = f(X);
          q(
            (fe, ve) => {
              D.disabled = !!n(l), de(D, "title", n(F).path), B(oe, n(F).label || "Card"), B(ee, `${fe ?? ""} · ${ve ?? ""} on it`), B(xe, n(l) === n(F).path ? "Starting…" : "Find new photos");
            },
            [
              () => Eo(n(F).path, 40),
              () => Nn(n(F).used)
            ]
          ), $("click", D, () => p(n(F).path)), k(A, D);
        },
        (A) => {
          var F = cv(), D = f(F);
          q(() => B(D, n(s) ? "Put a card in and it will show up here." : "")), k(A, F);
        }
      );
      var h = m(w, 2), y = m(f(h), 2), M = f(y);
      xl(M);
      var T = m(M, 2), P = f(T), z = m(T, 2);
      let N;
      var U = f(z);
      yn(z, (A) => x(c, A), () => n(c));
      var H = m(h, 2);
      {
        var j = (A) => {
          var F = uv(), D = f(F);
          q(() => B(D, n(i) || r())), k(A, F);
        };
        ne(H, (A) => {
          (n(i) || r()) && A(j);
        });
      }
      q(
        (A, F) => {
          de(M, "title", n(a)), T.disabled = n(o), B(P, n(o) ? "Choosing…" : "Choose…"), N = qe(z, 1, "menu", null, N, A), z.disabled = F, B(U, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), At("submit", h, (A) => {
        A.preventDefault(), p(n(a));
      }), ws(M, () => n(a), (A) => x(a, A)), $("click", T, d), k(v, S);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ Y(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ Y(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (S) => n(c) ? Nn(S) : pt(S), d = /* @__PURE__ */ Y(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), p = /* @__PURE__ */ Y(() => n(d) > 0.05 ? jf(n(l).left) : ""), v = /* @__PURE__ */ Y(() => a.filter(([S]) => S === "new" || t.batch?.counts[S])), g = /* @__PURE__ */ Y(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ Y(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Ll(e, {
      get title() {
        return n(S);
      },
      children: (w, h) => {
        var y = xv(), M = We(y), T = f(M), P = m(M, 2);
        {
          var z = (N) => {
            var U = yv(), H = We(U);
            oo(H, () => n(i), (fe) => {
              var ve = hv();
              let re;
              var ae = f(ve);
              let Se;
              q(
                (Te) => {
                  re = qe(ve, 1, "track svelte-1p70u5a", null, re, { unknown: t.running && !n(d) }), de(ve, "aria-label", r[n(o)[n(i)]]), de(ve, "aria-valuenow", Te), Se = Lt(ae, "", Se, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(fe, ve);
            });
            var j = m(H, 2), A = f(j), F = f(A), D = m(A, 2), G = f(D), L = m(j, 2);
            mt(L, 22, () => n(o), (fe) => fe, (fe, ve, re) => {
              var ae = gv();
              let Se;
              var Te = f(ae), ye = f(Te);
              {
                var Me = (Ie) => {
                  var he = vv();
                  k(Ie, he);
                };
                ne(ye, (Ie) => {
                  n(re) < n(i) && Ie(Me);
                });
              }
              var Ne = m(Te);
              q(() => {
                de(ae, "aria-current", n(re) === n(i) ? "step" : void 0), Se = qe(ae, 1, "svelte-1p70u5a", null, Se, {
                  done: n(re) < n(i),
                  now: n(re) === n(i),
                  still: !t.running
                }), B(Ne, ` ${r[ve] ?? ""}`);
              }), k(fe, ae);
            });
            var oe = m(L, 2);
            {
              var te = (fe) => {
                var ve = mv(), re = f(ve), ae = f(re), Se = f(ae), Te = m(ae), ye = f(Te), Me = m(re, 2);
                mt(Me, 17, () => n(v), ([Ne, Ie]) => Ne, (Ne, Ie) => {
                  var he = /* @__PURE__ */ Y(() => ra(n(Ie), 2));
                  let ke = () => n(he)[0], Z = () => n(he)[1];
                  var ue = pv(), Oe = f(ue), Ke = f(Oe), Xe = m(Oe), Be = f(Xe);
                  q(
                    ($e) => {
                      qe(ue, 1, So(ke()), "svelte-1p70u5a"), B(Ke, $e), B(Be, Z());
                    },
                    [
                      () => t.batch?.files ? pt(t.batch.counts[ke()] ?? 0) : "–"
                    ]
                  ), k(Ne, ue);
                }), q(
                  (Ne, Ie) => {
                    B(Se, Ne), B(ye, `found${Ie ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? pt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Nn(t.batch.bytes)}` : ""
                  ]
                ), k(fe, ve);
              };
              ne(oe, (fe) => {
                n(s) || fe(te);
              });
            }
            var ee = m(oe, 2);
            {
              var X = (fe) => {
                var ve = bv(), re = m(f(ve), 2);
                $("click", re, function(...ae) {
                  t.onstop?.apply(this, ae);
                }), k(fe, ve);
              }, xe = (fe) => {
                var ve = wv(), re = f(ve);
                let ae;
                var Se = f(re), Te = m(re, 2);
                {
                  var ye = (Ne) => {
                    var Ie = _v();
                    $("click", Ie, function(...he) {
                      t.oncancel?.apply(this, he);
                    }), k(Ne, Ie);
                  };
                  ne(Te, (Ne) => {
                    n(s) || Ne(ye);
                  });
                }
                var Me = m(Te, 2);
                q(
                  (Ne) => {
                    ae = qe(re, 1, "svelte-1p70u5a", null, ae, Ne), B(Se, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), $("click", Me, function(...Ne) {
                  t.oncontinue?.apply(this, Ne);
                }), k(fe, ve);
              };
              ne(ee, (fe) => {
                t.running ? fe(X) : fe(xe, -1);
              });
            }
            q(
              (fe) => {
                B(F, `${fe ?? ""} `), B(G, t.running ? n(p) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(N, U);
          };
          ne(P, (N) => {
            t.running !== "drop" && N(z);
          });
        }
        q(
          (N) => {
            de(M, "title", t.batch?.source), B(T, `${N ?? ""} `);
          },
          [
            () => t.batch ? Eo(t.batch.source, 72) : ""
          ]
        ), k(w, y);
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
  let r = /* @__PURE__ */ se(null), a = /* @__PURE__ */ se("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ se(Tt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => n(r)?.batch ?? null), i = /* @__PURE__ */ Y(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      x(r, await jn.status(), !0), x(a, "");
    } catch (w) {
      x(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await c();
    } catch (h) {
      await c(), x(a, h.message, !0);
    }
  }
  Pt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], h = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = w ? `${w}…` : h ?? "Add photos";
  }), hn(() => {
    let w = 0;
    const h = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), w = setTimeout(h, n(r)?.running ? 600 : 5e3);
    };
    return h(), () => clearTimeout(w);
  });
  function d() {
    x(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var p = On(), v = We(p);
  {
    var g = (w) => {
      {
        let h = /* @__PURE__ */ Y(() => n(r).error || n(a));
        lv(w, {
          get batch() {
            return n(l);
          },
          onadd: () => u(jn.add),
          oncancel: () => u(jn.drop),
          get error() {
            return n(h);
          }
        });
      }
    }, S = (w) => {
      var h = Ev(), y = We(h);
      Fl(y, {});
      var M = m(y, 2), T = f(M);
      {
        var P = (j) => {
          var A = Sv(), F = f(A);
          q(() => B(F, n(a) || "Loading…")), k(j, A);
        }, z = (j) => {
          var A = Mv();
          k(j, A);
        }, N = (j) => {
          {
            let A = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            fv(j, {
              onscan: (F) => u(() => jn.scan(F)),
              get error() {
                return n(A);
              }
            });
          }
        }, U = (j) => {
          fh(j, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, H = (j) => {
          {
            let A = /* @__PURE__ */ Y(() => n(i) === "start" ? null : n(l)), F = /* @__PURE__ */ Y(() => n(a) || n(r).error);
            kv(j, {
              get batch() {
                return n(A);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(F);
              },
              onstop: () => u(jn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => u(jn.drop)
            });
          }
        };
        ne(T, (j) => {
          n(r) === null ? j(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? j(N, 2) : n(i) === "done" && !n(r).running ? j(U, 3) : j(H, -1) : j(z, 1);
        });
      }
      k(w, h);
    };
    ne(v, (w) => {
      n(i) === "review" && !n(r).running ? w(g) : w(S, -1);
    });
  }
  k(e, p), Et();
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
  var o = Lv(), l = f(o), i = f(l), c = m(l, 2), u = f(c), d = f(u), p = m(u, 2), v = f(p);
  q(
    (g, S) => {
      qe(l, 1, So(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(v, S);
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
  let r = le(t, "counts", 3, null), a = le(t, "files", 3, null), s = le(t, "filesAt", 3, null), o = le(t, "stale", 3, !1), l = le(t, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => a() === "loading");
  var c = Nv(), u = f(c);
  let d;
  var p = m(f(u), 2), v = f(p);
  Ys(v, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(v, 2);
  Ys(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var S = m(u, 2), w = m(f(S), 2), h = f(w);
  let y;
  var M = f(h);
  Ys(M, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var T = m(M, 2);
  Ys(T, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = m(h, 2), z = f(P), N = m(w, 2);
  let U;
  var H = f(N);
  {
    var j = (G) => {
      var L = Jt("This can take half a minute.");
      k(G, L);
    }, A = (G) => {
      var L = Jt("Rules changed since this count. Recounting can take half a minute.");
      k(G, L);
    }, F = (G) => {
      var L = Jt();
      q(() => B(L, `Saved rules only, counted at ${s() ?? ""}.`)), k(G, L);
    }, D = (G) => {
      var L = Jt("Not counted yet.");
      k(G, L);
    };
    ne(H, (G) => {
      n(i) ? G(j) : o() ? G(A, 1) : a() ? G(F, 2) : G(D, -1);
    });
  }
  q(() => {
    d = qe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = qe(h, 1, "svelte-1vgp6n7", null, y, { outdated: o() || n(i) }), P.disabled = n(i), B(z, n(i) ? "Counting…" : "Recount"), U = qe(N, 1, "svelte-1vgp6n7", null, U, { stale: o() });
  }), $("click", P, function(...G) {
    t.onfiles?.apply(this, G);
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
const Qs = [768, 1536], jv = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, Ma = (e, t = gn) => t ? `/p/384/${e}` : `/t/${e}.webp`, bi = (e, t = gn) => t ? `/p/160/${e}` : `/t/${e}.webp`, $r = (e) => Qs.find((t) => e * jv <= t) ?? Qs[Qs.length - 1], ho = (e, t = 1 / 0, r = gn) => r ? `/p/${$r(t)}/${e}` : `/${$r(t) === Qs[0] ? "m" : "d"}/${e}.webp`;
let _i = "";
var Bv = /* @__PURE__ */ R('<span class="badge"> </span>'), qv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Hv = /* @__PURE__ */ R('<button class="link">Name people</button>'), Yv = /* @__PURE__ */ R('<button class="link">Clear</button>'), Uv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Wv = /* @__PURE__ */ R('<span class="n"> </span>'), Kv = /* @__PURE__ */ R('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Gv = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), Vv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Xv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function hu(e, t) {
  Mt(t, !0);
  let r = le(t, "dimensions", 19, () => []), a = le(t, "filters", 19, () => ({})), s = le(t, "onfilter", 3, () => {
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
    const [z, N] = [
      l[r()[P - 1]?.name],
      l[r()[P].name]
    ];
    return z !== void 0 && N !== void 0 && z !== N;
  };
  let c = /* @__PURE__ */ se(Tt(_i)), u = /* @__PURE__ */ se("");
  const d = (P) => a()[P] ?? [], p = /* @__PURE__ */ Y(() => r().find((P) => P.name === n(c)) ?? r().find((P) => d(P.name).length > 0) ?? r().find(({ one: P, options: z }) => !P && z.length > 3) ?? // a list worth a look
  r()[0]), v = /* @__PURE__ */ Y(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ Y(() => (n(p)?.options ?? []).filter((P) => n(v).every((z) => P.label.toLowerCase().includes(z))));
  function S(P) {
    x(c, _i = P, !0), x(u, "");
  }
  function w(P) {
    P.key !== "Escape" || !n(u) || (P.preventDefault(), P.stopPropagation(), x(u, ""));
  }
  var h = Xv(), y = f(h);
  mt(y, 23, r, (P) => P.name, (P, z, N, U) => {
    const H = /* @__PURE__ */ Y(() => d(n(z).name).length);
    var j = qv();
    let A;
    var F = f(j), D = f(F), G = m(F, 2);
    {
      var L = (oe) => {
        var te = Bv(), ee = f(te);
        q(() => B(ee, n(H))), k(oe, te);
      };
      ne(G, (oe) => {
        n(H) && oe(L);
      });
    }
    q(
      (oe) => {
        A = qe(j, 1, "item kind svelte-19tg5h7", null, A, oe), de(j, "aria-selected", n(z) === n(p)), de(j, "data-current", n(z) === n(p)), B(D, n(z).title);
      },
      [
        () => ({
          here: n(z) === n(p),
          starts: i(n(N))
        })
      ]
    ), $("click", j, () => S(n(z).name)), k(P, j);
  });
  var M = m(y, 2);
  {
    var T = (P) => {
      var z = Vv(), N = f(z), U = f(N), H = f(U), j = m(U, 2);
      {
        var A = (ee) => {
          var X = Hv();
          $("click", X, () => location.assign("/people")), k(ee, X);
        };
        ne(j, (ee) => {
          n(p).name === "person" && !gn && ee(A);
        });
      }
      var F = m(j, 2);
      {
        var D = (ee) => {
          var X = Yv();
          $("click", X, () => s()(n(p).name, [])), k(ee, X);
        }, G = /* @__PURE__ */ Y(() => d(n(p).name).length);
        ne(F, (ee) => {
          n(G) && ee(D);
        });
      }
      var L = m(N, 2);
      {
        var oe = (ee) => {
          var X = Uv();
          q(() => de(X, "aria-label", `Search ${n(p).title ?? ""}`)), $("keydown", X, w), ws(X, () => n(u), (xe) => x(u, xe)), k(ee, X);
        };
        ne(L, (ee) => {
          n(p).options.length > o && ee(oe);
        });
      }
      var te = m(L, 2);
      mt(
        te,
        21,
        () => n(g),
        (ee) => ee.value,
        (ee, X) => {
          const xe = /* @__PURE__ */ Y(() => Dv(n(p), a(), n(X).value));
          var fe = Kv();
          let ve;
          var re = f(fe), ae = m(re, 2), Se = f(ae), Te = m(ae, 2);
          {
            var ye = (Me) => {
              var Ne = Wv(), Ie = f(Ne);
              q((he) => B(Ie, he), [() => pt(n(X).count)]), k(Me, Ne);
            };
            ne(Te, (Me) => {
              n(X).count !== null && Me(ye);
            });
          }
          q(() => {
            ve = qe(fe, 1, "item", null, ve, { on: n(xe) }), de(fe, "role", n(p).one ? "radio" : "checkbox"), de(fe, "aria-checked", n(xe)), de(fe, "title", n(X).label), qe(re, 1, So(n(p).one ? "tickmark" : "box")), B(Se, n(X).label);
          }), $("click", fe, () => s()(n(p).name, Fv(n(p), a(), n(X).value))), k(ee, fe);
        },
        (ee) => {
          var X = Gv(), xe = f(X);
          q((fe) => B(xe, fe), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(ee, X);
        }
      ), q(() => {
        de(z, "aria-label", n(p).title), B(H, n(p).title), de(te, "role", n(p).one ? "radiogroup" : null), de(te, "aria-label", n(p).one ? n(p).title : null);
      }), k(P, z);
    };
    ne(M, (P) => {
      n(p) && P(T);
    });
  }
  k(e, h), Et();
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
  let r = le(t, "groups", 19, () => []), a = le(t, "mix", 19, () => ({})), s = le(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ se(Tt({ ...a() }));
  const l = Jc((y) => s()(y), 220);
  Sf(() => l.now(Gl(n(o))));
  const i = /* @__PURE__ */ Y(() => r().flatMap((y) => y.sliders));
  function c(y, M) {
    x(o, Jv(n(o), y, M), !0), l(Gl(n(o)));
  }
  function u(y) {
    x(o, y, !0), l.now(y);
  }
  var d = og(), p = f(d), v = m(f(p), 2), g = m(v, 2);
  {
    var S = (y) => {
      var M = rg();
      $("click", M, () => u({})), k(y, M);
    }, w = /* @__PURE__ */ Y(() => gu(n(o)));
    ne(g, (y) => {
      n(w) && y(S);
    });
  }
  var h = m(p, 2);
  mt(h, 21, r, (y) => y.title, (y, M) => {
    var T = sg(), P = f(T), z = f(P), N = m(P, 2);
    mt(N, 17, () => n(M).sliders, (U) => U.name, (U, H) => {
      const j = /* @__PURE__ */ Y(() => Zv(n(o), n(H)));
      var A = ag();
      let F;
      var D = f(A), G = f(D), L = m(D, 2);
      let oe;
      var te = f(L);
      q(
        (ee) => {
          de(A, "title", n(H).about), F = qe(A, 1, "svelte-1t49skv", null, F, { moved: n(H).name in n(o) }), B(G, n(H).label), oe = Lt(L, "", oe, { "--at": (n(j) + 100) / 200 }), wr(te, n(j)), de(te, "aria-label", n(H).label), de(te, "aria-valuetext", ee);
        },
        [
          () => n(j) === 0 ? "Not counted" : `${Math.abs(n(j))}% ${n(j) < 0 ? "less" : "more"}`
        ]
      ), $("input", te, (ee) => c(n(H), ee.currentTarget.valueAsNumber)), $("dblclick", te, () => c(n(H), n(H).start)), k(U, A);
    }), q(() => B(z, n(M).title)), k(y, T);
  }), $("click", v, () => u(eg(n(i)))), k(e, d), Et();
}
Ct(["click", "input", "dblclick"]);
var lg = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ls(e, t) {
  Mt(t, !0);
  let r = le(t, "left", 3, 0), a = /* @__PURE__ */ se(null);
  hn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = lg();
  let o;
  var l = f(s);
  As(l, () => t.children), yn(s, (i) => x(a, i), () => n(a)), nn(s, (i) => rn?.(i)), q(() => {
    de(s, "aria-label", t.label), o = Lt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), $("keydown", s, function(...i) {
    Nl?.apply(this, i);
  }), tr(1, s, () => co, () => ({ duration: 180 })), tr(2, s, () => co, () => ({ duration: 110 })), k(e, s), Et();
}
Ct(["keydown"]);
var ig = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), cg = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), ug = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), dg = /* @__PURE__ */ R("<!> <!>", 1), fg = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), hg = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function mu(e, t) {
  Mt(t, !0);
  let r = le(t, "offered", 3, null), a = le(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = le(t, "none", 3, !1), o = le(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => r()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ se(null);
  function u(T) {
    const P = { ...t.stacking, ...T };
    a().photos > 0 ? x(c, P, !0) : o()(P);
  }
  function d(T) {
    T !== n(i) && u({ level: T === r().default ? null : T });
  }
  var p = hg(), v = f(p), g = m(f(v), 2);
  let S;
  var w = m(v, 2);
  {
    var h = (T) => {
      var P = dg(), z = We(P);
      {
        var N = (j) => {
          var A = cg(), F = m(f(A), 2);
          mt(F, 21, () => n(l), (L) => L.value, (L, oe) => {
            var te = ig();
            let ee;
            var X = f(te);
            q(() => {
              ee = qe(te, 1, "segment", null, ee, { on: n(oe).value === n(i) }), de(te, "aria-checked", n(oe).value === n(i)), B(X, n(oe).label);
            }), $("click", te, () => d(n(oe).value)), k(L, te);
          });
          var D = m(F, 2), G = f(D);
          q((L) => B(G, L), [
            () => n(l).find((L) => L.value === n(i))?.hint ?? ""
          ]), k(j, A);
        };
        ne(z, (j) => {
          n(l).length && j(N);
        });
      }
      var U = m(z, 2);
      {
        var H = (j) => {
          var A = ug();
          k(j, A);
        };
        ne(U, (j) => {
          s() && j(H);
        });
      }
      k(T, P);
    };
    ne(w, (T) => {
      t.stacking.on && T(h);
    });
  }
  var y = m(w, 2);
  {
    var M = (T) => {
      var P = fg(), z = f(P), N = f(z), U = m(z, 2), H = f(U), j = m(H, 2);
      q(
        (A) => B(N, `This clears your selection of ${A ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(a().photos)]
      ), $("click", H, () => x(c, null)), $("click", j, () => {
        const A = n(c);
        x(c, null), o()(A);
      }), k(T, P);
    };
    ne(y, (T) => {
      n(c) && T(M);
    });
  }
  q(() => {
    de(v, "aria-checked", t.stacking.on), S = qe(g, 1, "switch", null, S, { on: t.stacking.on });
  }), $("click", v, () => u({ on: !t.stacking.on })), k(e, p), Et();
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
  for (let p = t; p < e.length; p++) {
    const v = Math.round(To(e[p]) * xi) / xi, g = s ? xr(e, p, s) : u;
    l[p - t + 1] = l[p - t] + v, i[p - t + 1] = i[p - t] + v * _u(a, e[p]), c[p - t + 1] = c[p - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (p, v) => c[v - t] - c[p - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (p, v) => l[v - t] - l[p - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (p) => d(p, p + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(p, v) {
      const g = d(p + 1, v), S = o ? (go + tn) * d(p, v) + wu * g : (Bl - tn) * g;
      return (r - tn * (v - p - 1) - S + i[v - t] - i[p - t]) / (l[v - t] - l[p - t]);
    }
  };
}
function zg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let w = e, h; w < t; w = h) {
    for (h = w + 1; h < t && !l(h); ) h++;
    (s || !l(w) || o(w, h) < r * wg) && u.fill(1, w - e, h - e);
  }
  const d = (w) => w === e || w === t || l(w) || u[w - e] === 1, p = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  p[0] = 0;
  for (let w = e + 1; w <= t; w++) {
    if (!d(w)) continue;
    const h = w === t ? a : l(w), y = u[w - 1 - e];
    for (let M = w - 1; M >= e && !(u[M - e] !== y || y && !s && i(M + 1, w)); M--) {
      if (!d(M)) continue;
      const T = o(M, w);
      let P = Math.log(T / r) ** 2;
      if (T < r && P >= p[w - e]) break;
      let z = 0;
      if (T > r) {
        const U = yg + (h ? xg : kg) * (1 - r / T);
        w === t && !a ? P = 0 : !s && U < P && ([P, z] = [U, 1]);
      }
      s && !l(M) && i(M + 1, w) && (P += Mg);
      const N = p[M - e] + P;
      N < p[w - e] && (p[w - e] = N, v[w - e] = M, g[w - e] = z);
    }
  }
  const S = [];
  for (let w = t; w > e; w = S[0].from) {
    const h = v[w - e];
    S.unshift({ from: h, to: w, height: o(h, w), short: g[w - e] === 1 });
  }
  return S;
}
function Cg(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - ql, d = Pg(e, t, r, o, l, i), p = r <= Tg && c >= bu, v = p ? r * Ag : c / (1 + _g * c / r), g = p ? r * Rg : Eg, S = r <= Sg;
  let w = t, h = t;
  for (; w < u; ) {
    for (; h < u && d.wide(w, h) * v < r * yi; ) h++;
    const y = d.wide(w, h) * v < r * yi;
    if (y && !a) break;
    const M = zg(w, h, v, y, S, d);
    y || (M.length = Math.max(1, M.length - bg));
    for (const T of M) {
      const P = T.short || T.height > g;
      s(T.from, T.to, Math.round(P ? v : T.height), P), w = T.to;
    }
  }
  return w;
}
function $s(e, t, r, a, s, o, l = null, i = !1, c = qa) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return Cg(t, r, a, s, (v, g, S, w = !1) => {
    const h = [];
    for (let M = v; l && M < g; M++) {
      const T = xr(t, M, l), P = M > 0 ? xr(t, M - 1, l) : void 0;
      T !== P && h.push({ at: M, day: T, month: P === void 0 || T?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const y = h.length && !i ? pl + (v > 0 ? mg : 0) : 0;
    e.push({ top: d + y, height: S, from: v, to: g, lead: y, loose: w, days: h, beside: i }), d += y + S + tn;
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
    const d = 1 - 2 * i * l / r, p = (v) => ({ y: -v - a * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + pg * (u + 1) / t) };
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
  const r = (p, v = zt, g = zt, S = zt, w = zt, h = zt, y = zt, M = zt, T = zt) => {
    const P = /* @__PURE__ */ Y(() => ms(t.size, v()));
    var z = Ig(), N = f(z), U = f(N);
    q(() => {
      de(z, "title", S()), de(z, "aria-label", g()), de(z, "aria-disabled", n(P) === null), de(U, "x", w()), de(U, "y", h()), de(U, "width", y()), de(U, "height", M()), de(U, "rx", T());
    }), $("click", z, () => n(P) !== null && t.onzoom(n(P))), k(p, z);
  }, a = /* @__PURE__ */ Y(() => xu(t.size));
  function s(p) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!v) return;
    p.preventDefault();
    const g = ms(t.size, v, Yl);
    g !== null && t.onzoom(g);
  }
  var o = Dg(), l = f(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(f(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (p) => {
      c = Lt(i, "", c, { "--at": n(a) / 100 }), de(u, "aria-valuetext", `${p ?? ""} pixels tall`), wr(u, n(a));
    },
    [() => Ra(t.size)]
  ), $("keydown", u, s), $("input", u, (p) => t.onzoom(ku(p.currentTarget.valueAsNumber))), k(e, o), Et();
}
Ct(["click", "keydown", "input"]);
var Fg = /* @__PURE__ */ R('<span class="badge"> </span>'), jg = /* @__PURE__ */ R("Filters<!>", 1), Bg = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), qg = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Hg = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Yg = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ug = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Wg = /* @__PURE__ */ R("<div><!> <!></div>"), Kg = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Gg = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Vg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Xg = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Zg = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Jg = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Qg = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), $g = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><!></div>'), ep = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), tp = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), np = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), rp = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ap = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), sp = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function op(e, t) {
  Mt(t, !0);
  const r = (J, ge = zt, Ye) => {
    let Ze = /* @__PURE__ */ Ss(() => wl(Ye?.(), !1));
    var tt = Bg();
    let Ce;
    var Fe = f(tt);
    {
      var He = (ht) => {
        var dt = Jt();
        q(() => B(dt, n(Te))), k(ht, dt);
      }, Ue = (ht) => {
        var dt = Jt("Style");
        k(ht, dt);
      }, it = (ht) => {
        var dt = jg(), Nt = m(We(dt));
        {
          var Ft = (xt) => {
            var Wt = Fg(), me = f(Wt);
            q(() => B(me, n(ye))), k(xt, Wt);
          };
          ne(Nt, (xt) => {
            n(ye) && xt(Ft);
          });
        }
        k(ht, dt);
      }, ft = (ht) => {
        var dt = Jt();
        q(() => B(dt, i().on ? "Stacks" : "Stacks off")), k(ht, dt);
      };
      ne(Fe, (ht) => {
        ge() === "sort" ? ht(He) : ge() === "mix" ? ht(Ue, 1) : ge() === "filters" ? ht(it, 2) : ht(ft, -1);
      });
    }
    q(() => {
      Ce = qe(tt, 1, "menu svelte-zne36e", null, Ce, { open: n(ee) === ge(), on: n(Ze) }), de(tt, "aria-expanded", n(ee) === ge());
    }), $("click", tt, (ht) => Oe(ge(), ht)), k(J, tt);
  };
  let a = le(t, "facets", 3, null), s = le(t, "filters", 19, () => ({})), o = le(t, "sort", 3, "newest"), l = le(t, "dates", 3, null), i = le(t, "stacking", 19, () => ({ on: !1, level: null })), c = le(t, "total", 3, null), u = le(t, "tiles", 3, null), d = le(t, "stacked", 3, null), p = le(t, "loading", 3, !1), v = le(t, "day", 3, null), g = le(t, "selecting", 3, !1), S = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = le(t, "onfilter", 3, () => {
  }), h = le(t, "onsort", 3, () => {
  }), y = le(t, "mixes", 3, null), M = le(t, "mix", 19, () => ({})), T = le(t, "onmix", 3, () => {
  }), P = le(t, "ondates", 3, () => {
  }), z = le(t, "onstack", 3, () => {
  }), N = le(t, "onzoom", 3, () => {
  }), U = le(t, "onclear", 3, () => {
  }), H = le(t, "onday", 3, () => {
  }), j = le(t, "onleaveday", 3, () => {
  }), A = le(t, "onselecting", 3, () => {
  }), F = le(t, "oncopy", 3, () => {
  }), D = le(t, "ondeselect", 3, () => {
  }), G = le(t, "onstackthese", 3, null), L = le(t, "fixing", 3, !1), oe = le(t, "ontriage", 3, () => {
  }), te = le(t, "onsignout", 3, null), ee = /* @__PURE__ */ se(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), X = /* @__PURE__ */ se(null), xe = /* @__PURE__ */ se(0), fe = /* @__PURE__ */ se(null);
  const ve = /* @__PURE__ */ Y(() => u() ?? c()), re = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), ae = /* @__PURE__ */ Y(() => du(a(), s())), Se = /* @__PURE__ */ Y(() => a()?.sorts ?? []), Te = /* @__PURE__ */ Y(() => n(Se).find((J) => J.value === o())?.label ?? o()), ye = /* @__PURE__ */ Y(() => Object.values(s()).reduce((J, ge) => J + ge.length, 0)), Me = /* @__PURE__ */ Y(() => fu(n(ae), s()));
  function Ne(J) {
    w()(J.dimension, s()[J.dimension].filter((ge) => ge !== J.value));
  }
  let Ie = /* @__PURE__ */ se(!1);
  const he = /* @__PURE__ */ Y(() => n(ee) === "filters" ? n(Ie) : n(Me).length > 0), ke = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Z = /* @__PURE__ */ Y(() => Math.min(ke[n(ee)] ?? 0, n(xe))), ue = /* @__PURE__ */ Y(() => Math.max(0, Math.min((n(fe)?.offsetLeft ?? 0) - 13, n(xe) - n(Z))));
  function Oe(J, ge) {
    x(fe, ge.currentTarget, !0), x(Ie, n(Me).length > 0), x(ee, n(ee) === J ? "" : J, !0);
  }
  function Ke() {
    x(ee, ""), n(fe)?.focus({ preventScroll: !0 });
  }
  function Xe(J) {
    J.key === "Escape" && n(ee) && Ke();
  }
  function Be(J) {
    n(ee) && !J.target.closest(".popover, [aria-haspopup]") && x(ee, "");
  }
  function $e(J) {
    n(ee) && !J.target.closest(".popover, [aria-haspopup]") && x(ee, "");
  }
  Pt(() => {
    v()?.day, x(ee, "");
  }), hn(() => {
    const J = new ResizeObserver(([ge]) => {
      const Ye = Math.round(ge.borderBoxSize?.[0]?.blockSize ?? ge.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ye + "px");
    });
    return J.observe(n(X)), () => {
      J.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = sp();
  At("keydown", Qt, Xe), At("pointerdown", Qt, Be), At("focusin", Qt, $e);
  var at = We(ot), vt = f(at), yt = f(vt);
  let Le;
  var Je = f(yt), rt = f(Je), et = f(rt), Ge = m(rt, 2), De = f(Ge), gt = m(Ge, 2);
  {
    var Ot = (J) => {
      var ge = qg(), Ye = m(We(ge), 2), Ze = f(Ye), tt = m(Ye, 2), Ce = f(tt);
      q(
        (Fe) => {
          B(Ze, Fe), B(Ce, n(re) === 1 ? "stack" : "stacks");
        },
        [() => pt(n(re))]
      ), k(J, ge);
    };
    ne(gt, (J) => {
      n(re) && J(Ot);
    });
  }
  nn(yt, (J) => rn?.(J));
  var Ht = m(vt, 2), Q = f(Ht);
  let ce;
  var Pe = f(Q);
  {
    var Ae = (J) => {
      var ge = Hg(), Ye = We(ge), Ze = f(Ye), tt = m(Ye, 2), Ce = f(tt), Fe = m(Ce, 2), He = f(Fe), Ue = m(Fe, 2), it = m(tt, 2), ft = f(it);
      r(ft, () => "stacks", () => !i().on);
      var ht = m(ft, 2);
      ki(ht, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return N();
        }
      });
      var dt = m(ht, 2);
      gl(dt, {}), q(
        (Nt, Ft, xt) => {
          de(Ce, "title", Nt), Ce.disabled = !v().previous, B(He, Ft), de(Ue, "title", xt), Ue.disabled = !v().next;
        },
        [
          () => v().previous ? Sr(v().previous) : "No earlier photos",
          () => Sr(v().day),
          () => v().next ? Sr(v().next) : "No later photos"
        ]
      ), $("click", Ze, () => j()()), $("click", Ce, () => H()(v().previous)), $("click", Ue, () => H()(v().next)), k(J, ge);
    }, nt = (J) => {
      var ge = Kg(), Ye = We(ge), Ze = f(Ye);
      r(Ze, () => "sort");
      var tt = m(Ze, 2);
      {
        var Ce = (me) => {
          {
            let je = /* @__PURE__ */ Y(() => gu(M()));
            r(me, () => "mix", () => n(je));
          }
        };
        ne(tt, (me) => {
          y() && me(Ce);
        });
      }
      var Fe = m(tt, 2);
      r(Fe, () => "filters", () => n(ye) > 0);
      var He = m(Fe, 2);
      r(He, () => "stacks", () => !i().on);
      var Ue = m(He, 2);
      let it;
      var ft = m(Ue, 2);
      {
        var ht = (me) => {
          var je = Wg();
          let Ve;
          var _t = f(je);
          mt(_t, 17, () => n(Me), (jt) => jt.dimension + " " + jt.value, (jt, Bt) => {
            var mn = Yg(), fr = f(mn), nr = f(fr);
            q(() => {
              de(mn, "title", `${n(Bt).title ?? ""}: ${n(Bt).label ?? ""}`), de(mn, "aria-label", `Remove ${n(Bt).title ?? ""}: ${n(Bt).label ?? ""}`), B(nr, n(Bt).label);
            }), $("click", mn, () => Ne(n(Bt))), k(jt, mn);
          });
          var Gt = m(_t, 2);
          {
            var Kt = (jt) => {
              var Bt = Ug();
              $("click", Bt, () => U()()), k(jt, Bt);
            };
            ne(Gt, (jt) => {
              n(Me).length > 1 && jt(Kt);
            });
          }
          q(() => Ve = qe(je, 1, "chips svelte-zne36e", null, Ve, { waiting: !n(he) })), k(me, je);
        };
        ne(ft, (me) => {
          (n(Me).length || n(he)) && me(ht);
        });
      }
      var dt = m(Ye, 2), Nt = f(dt);
      ki(Nt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return N();
        }
      });
      var Ft = m(Nt, 2);
      gl(Ft, {});
      var xt = m(Ft, 2);
      let Wt;
      q(() => {
        it = qe(Ue, 1, "menu svelte-zne36e", null, it, { on: g() }), de(Ue, "aria-checked", g()), Wt = qe(xt, 1, "menu round svelte-zne36e", null, Wt, { open: n(ee) === "more" }), de(xt, "aria-expanded", n(ee) === "more");
      }), $("click", Ue, () => A()(!g())), $("click", xt, (me) => Oe("more", me)), k(J, ge);
    };
    ne(Pe, (J) => {
      v() ? J(Ae) : J(nt, -1);
    });
  }
  nn(Q, (J) => rn?.(J));
  var lt = m(Q, 2);
  {
    var Qe = (J) => {
      ls(J, {
        label: "Sort",
        get left() {
          return n(ue);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          var Ze = Zg(), tt = We(Ze);
          mt(tt, 23, () => n(Se), (He) => He.value, (He, Ue, it) => {
            var ft = Gg();
            let ht;
            var dt = f(ft), Nt = f(dt);
            q(() => {
              ht = qe(ft, 1, "item svelte-zne36e", null, ht, {
                pair: n(it) > 0 && n(it) % 2 === 0,
                on: n(Ue).value === o()
              }), de(ft, "aria-checked", n(Ue).value === o()), de(ft, "data-current", n(Ue).value === o()), B(Nt, n(Ue).label);
            }), $("click", ft, () => {
              h()(n(Ue).value), Ke();
            }), k(He, ft);
          });
          var Ce = m(tt, 2);
          {
            var Fe = (He) => {
              var Ue = Xg(), it = m(f(Ue), 2);
              mt(it, 21, () => Cl, (ft) => ft.value, (ft, ht) => {
                var dt = Vg();
                let Nt;
                var Ft = f(dt);
                q(() => {
                  Nt = qe(dt, 1, "segment", null, Nt, { on: n(ht).value === l() }), de(dt, "aria-checked", n(ht).value === l()), B(Ft, n(ht).label);
                }), $("click", dt, () => P()(n(ht).value)), k(ft, dt);
              }), k(He, Ue);
            };
            ne(Ce, (He) => {
              l() !== null && He(Fe);
            });
          }
          k(ge, Ze);
        },
        $$slots: { default: !0 }
      });
    }, W = (J) => {
      ls(J, {
        label: "Style",
        get left() {
          return n(ue);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          pu(ge, {
            get groups() {
              return y();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, be = (J) => {
      ls(J, {
        label: "Filters",
        get left() {
          return n(ue);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          hu(ge, {
            get dimensions() {
              return n(ae);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, ze = (J) => {
      ls(J, {
        label: "Stacks",
        get left() {
          return n(ue);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          {
            let Ze = /* @__PURE__ */ Y(() => a()?.stacking), tt = /* @__PURE__ */ Y(() => !p() && c() !== null && c() === u());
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
                return n(tt);
              },
              get onstack() {
                return z();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ie = (J) => {
      ls(J, {
        label: "More",
        get left() {
          return n(ue);
        },
        get width() {
          return n(Z);
        },
        children: (ge, Ye) => {
          var Ze = $g(), tt = f(Ze);
          {
            var Ce = (He) => {
              var Ue = Jg();
              $("click", Ue, () => te()()), k(He, Ue);
            }, Fe = (He) => {
              var Ue = Qg(), it = We(Ue), ft = m(it, 2), ht = m(ft, 2);
              $("click", it, () => location.assign("/add")), $("click", ft, () => location.assign("/people")), $("click", ht, () => oe()()), k(He, Ue);
            };
            ne(tt, (He) => {
              te() ? He(Ce) : He(Fe, -1);
            });
          }
          k(ge, Ze);
        },
        $$slots: { default: !0 }
      });
    };
    ne(lt, (J) => {
      n(ee) === "sort" ? J(Qe) : n(ee) === "mix" && y() ? J(W, 1) : n(ee) === "filters" ? J(be, 2) : n(ee) === "stacks" ? J(ze, 3) : n(ee) === "more" && J(ie, 4);
    });
  }
  yn(at, (J) => x(X, J), () => n(X));
  var pe = m(at, 2);
  {
    var we = (J) => {
      var ge = ap(), Ye = f(ge);
      {
        var Ze = (Ce) => {
          var Fe = np(), He = We(Fe), Ue = f(He), it = f(Ue), ft = m(Ue, 2), ht = f(ft), dt = m(ft, 2);
          {
            var Nt = (je) => {
              var Ve = ep(), _t = m(We(Ve), 2), Gt = f(_t), Kt = m(_t, 2), jt = f(Kt);
              q(
                (Bt) => {
                  B(Gt, Bt), B(jt, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(S().stacks)]
              ), k(je, Ve);
            };
            ne(dt, (je) => {
              S().stacks && je(Nt);
            });
          }
          var Ft = m(He, 2);
          {
            var xt = (je) => {
              var Ve = tp();
              q(() => Ve.disabled = L()), $("click", Ve, () => G()()), k(je, Ve);
            };
            ne(Ft, (je) => {
              G() && je(xt);
            });
          }
          var Wt = m(Ft, 2), me = m(Wt, 2);
          q(
            (je) => {
              B(it, je), B(ht, S().photos === 1 ? "photo" : "photos");
            },
            [() => pt(S().photos)]
          ), $("click", Wt, () => F()()), $("click", me, () => D()()), k(Ce, Fe);
        }, tt = (Ce) => {
          var Fe = rp(), He = m(We(Fe), 2);
          $("click", He, () => A()(!1)), k(Ce, Fe);
        };
        ne(Ye, (Ce) => {
          S().photos ? Ce(Ze) : Ce(tt, -1);
        });
      }
      nn(ge, (Ce) => rn?.(Ce)), tr(1, ge, () => uo, () => ({ duration: 180 })), tr(2, ge, () => uo, () => ({ duration: 120 })), k(J, ge);
    };
    ne(pe, (J) => {
      g() && !v() && J(we);
    });
  }
  q(
    (J) => {
      Le = qe(yt, 1, "glass lifts tally svelte-zne36e", null, Le, { paired: i().on, loading: p() }), de(yt, "aria-busy", p()), B(et, J), B(De, n(ve) === 1 ? "photo" : "photos"), ce = qe(Q, 1, "glass lifts bar svelte-zne36e", null, ce, { chipped: n(he) });
    },
    [() => n(ve) === null ? "…" : pt(n(ve))]
  ), Yr(Ht, "clientWidth", (J) => x(xe, J)), k(e, ot), Et();
}
Ct(["click"]);
function lp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function ip(e, { delay: t = 0, duration: r = 400, easing: a = lp, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), S = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), h = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * p}px;padding-${u[1]}: ${y * v}px;margin-${u[0]}: ${y * g}px;margin-${u[1]}: ${y * S}px;border-${u[0]}-width: ${y * w}px;border-${u[1]}-width: ${y * h}px;min-${i}: 0`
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
  q(() => de(s, "d", r[t.name])), k(e, a);
}
var up = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><!></div>');
function is(e, t) {
  Mt(t, !0);
  let r = le(t, "slim", 3, !1), a = /* @__PURE__ */ se(null);
  hn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const v = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = up();
  let l;
  var i = f(o);
  As(i, () => t.children), yn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), q(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), de(o, "aria-label", t.label);
  }), $("keydown", o, function(...c) {
    Nl?.apply(this, c);
  }), tr(1, o, () => s, () => ({ duration: 240 })), tr(2, o, () => s, () => ({ duration: 120 })), k(e, o), Et();
}
Ct(["keydown"]);
var dp = /* @__PURE__ */ R('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function fp(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ se(!1);
  const a = /* @__PURE__ */ Y(() => xu(t.size) / 100);
  function s(w) {
    const h = ms(t.size, w);
    h !== null && t.onzoom(h);
  }
  function o(w) {
    const h = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    h && (w.preventDefault(), w.stopPropagation(), s(h));
  }
  var l = dp();
  let i, c;
  var u = f(l), d = f(u);
  xs(d, { name: "smaller" });
  var p = m(u, 2), v = m(f(p), 4), g = m(p, 2), S = f(g);
  xs(S, { name: "larger" }), q(
    (w, h) => {
      i = qe(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Lt(l, "", c, { "--at": n(a) }), u.disabled = w, de(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), wr(v, n(a) * 100), g.disabled = h;
    },
    [
      () => ms(t.size, -1) === null,
      () => ms(t.size, 1) === null
    ]
  ), $("click", u, () => s(-1)), $("input", v, (w) => t.onzoom(ku(w.currentTarget.valueAsNumber))), $("keydown", v, o), $("pointerdown", v, () => x(r, !0)), $("pointerup", v, () => x(r, !1)), At("pointercancel", v, () => x(r, !1)), $("change", v, () => x(r, !1)), $("click", g, () => s(1)), k(e, l), Et();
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
    de(l, "aria-label", r()), l.disabled = n(o);
  }), $("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, Si = (e, t = zt, r = zt, a = zt, s = zt) => {
  var o = bp();
  mt(o, 21, r, (l) => l.value, (l, i) => {
    var c = mp();
    let u;
    var d = f(c);
    q(() => {
      u = qe(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), de(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), $("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => de(o, "aria-label", t())), k(e, o);
};
var hp = /* @__PURE__ */ R('<span class="badge svelte-cmxzsd"> </span>'), vp = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <!></button>'), gp = /* @__PURE__ */ R('<button class="tool svelte-cmxzsd"><!></button>'), pp = /* @__PURE__ */ R("<!> <!> <!>", 1), mp = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), bp = /* @__PURE__ */ R('<div class="segments" role="radiogroup" data-row=""></div>'), _p = /* @__PURE__ */ R('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), wp = /* @__PURE__ */ R('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), yp = /* @__PURE__ */ R('<div class="chips svelte-cmxzsd"></div>'), xp = /* @__PURE__ */ R('<small class="svelte-cmxzsd"> </small>'), kp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Sp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd">Tap photos</strong>'), Mp = /* @__PURE__ */ R('<button class="word go svelte-cmxzsd">Stack</button>'), Ep = /* @__PURE__ */ R('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Tp = /* @__PURE__ */ R('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Ap = /* @__PURE__ */ R("<!> <!> <!> <!>", 1), Rp = /* @__PURE__ */ R("<!> <!> <!> <!> <!>", 1), Pp = /* @__PURE__ */ R('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), zp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Cp = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Op = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><!></section>'), Lp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Np = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Ip = /* @__PURE__ */ R('<div class="styles svelte-cmxzsd"><!></div>'), Dp = /* @__PURE__ */ R('<div class="stacks svelte-cmxzsd"><!></div>'), Fp = /* @__PURE__ */ R('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function jp(e, t) {
  Mt(t, !0);
  const r = (ie, pe = zt, we = zt, J = zt, ge) => {
    let Ye = /* @__PURE__ */ Ss(() => wl(ge?.(), 0));
    var Ze = vp();
    let tt;
    var Ce = f(Ze);
    xs(Ce, {
      get name() {
        return we();
      }
    });
    var Fe = m(Ce, 2);
    {
      var He = (Ue) => {
        var it = hp(), ft = f(it);
        q(() => B(ft, n(Ye))), k(Ue, it);
      };
      ne(Fe, (Ue) => {
        n(Ye) && Ue(He);
      });
    }
    q(() => {
      tt = qe(Ze, 1, "tool svelte-cmxzsd", null, tt, { on: n(te) === pe() }), de(Ze, "aria-label", J()), de(Ze, "aria-expanded", n(te) === pe());
    }), $("click", Ze, (Ue) => Oe(pe(), Ue)), k(ie, Ze);
  }, a = (ie) => {
    var pe = pp(), we = We(pe);
    r(we, () => "stacks", () => "stacks", () => "Stacks");
    var J = m(we, 2);
    r(J, () => "zoom", () => "zoom", () => "Zoom");
    var ge = m(J, 2);
    wa(ge, () => n(fe) === "dark" ? "sun" : "moon", () => n(fe) === "dark" ? "White background" : "Black background", () => () => x(fe, Dl(n(fe) === "dark" ? "light" : "dark"), !0)), k(ie, pe);
  };
  let s = le(t, "facets", 3, null), o = le(t, "filters", 19, () => ({})), l = le(t, "sort", 3, "newest"), i = le(t, "dates", 3, null), c = le(t, "stacking", 19, () => ({ on: !1, level: null })), u = le(t, "total", 3, null), d = le(t, "tiles", 3, null), p = le(t, "stacked", 3, null), v = le(t, "loading", 3, !1), g = le(t, "day", 3, null), S = le(t, "selecting", 3, !1), w = le(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), h = le(t, "onfilter", 3, () => {
  }), y = le(t, "onsort", 3, () => {
  }), M = le(t, "mixes", 3, null), T = le(t, "mix", 19, () => ({})), P = le(t, "onmix", 3, () => {
  }), z = le(t, "ondates", 3, () => {
  }), N = le(t, "onstack", 3, () => {
  }), U = le(t, "onzoom", 3, () => {
  }), H = le(t, "onclear", 3, () => {
  }), j = le(t, "onday", 3, () => {
  }), A = le(t, "onleaveday", 3, () => {
  }), F = le(t, "onselecting", 3, () => {
  }), D = le(t, "oncopy", 3, () => {
  }), G = le(t, "onstackthese", 3, null), L = le(t, "fixing", 3, !1), oe = le(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), te = /* @__PURE__ */ se(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ee = /* @__PURE__ */ se(0), X = null, xe = /* @__PURE__ */ se(null), fe = /* @__PURE__ */ se(Tt(Il())), ve = /* @__PURE__ */ se(
    !1
    // the corner's icon has opened into its words
  );
  const re = /* @__PURE__ */ Y(() => d() ?? u()), ae = /* @__PURE__ */ Y(() => c().on ? p() ?? 0 : 0), Se = /* @__PURE__ */ Y(() => du(s(), o())), Te = /* @__PURE__ */ Y(() => fu(n(Se), o())), ye = /* @__PURE__ */ Y(() => S() && !g()), Me = (ie, pe) => `${pt(ie)} ${ie === 1 ? pe : pe + "s"}`, Ne = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ie = /* @__PURE__ */ Y(() => s()?.sorts ?? []), he = /* @__PURE__ */ Y(() => n(Ie).flatMap((ie, pe) => pe % 2 ? [] : [
    {
      name: Ne[ie.value] ?? ie.label,
      ways: n(Ie).slice(pe, pe + 2)
    }
  ])), ke = /* @__PURE__ */ Y(() => n(he).find(({ ways: ie }) => ie.some((pe) => pe.value === l()))), Z = /* @__PURE__ */ Y(() => n(Ie).find((ie) => ie.value === l())?.label ?? "");
  function ue(ie) {
    h()(ie.dimension, o()[ie.dimension].filter((pe) => pe !== ie.value));
  }
  function Oe(ie, pe) {
    X = pe.currentTarget;
    const { left: we, width: J } = X.getBoundingClientRect();
    x(ee, we + J / 2), x(te, n(te) === ie ? "" : ie, !0);
  }
  function Ke(ie) {
    ie.key !== "Escape" || !n(te) || (x(te, ""), X?.focus({ preventScroll: !0 }));
  }
  function Xe() {
    n(ve) && oe()(), x(ve, !n(ve));
  }
  Pt(() => {
    if (!n(ve)) return;
    const ie = setTimeout(() => x(ve, !1), 5e3);
    return () => clearTimeout(ie);
  });
  function Be(ie) {
    ie.target.closest(".out") || x(ve, !1), !(!n(te) || ie.target.closest(".popover, .pill")) && (ie.preventDefault(), ie.stopPropagation(), x(te, ""));
  }
  Pt(() => {
    g()?.day, n(ye), x(te, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", n(te) ? "hidden" : "visible"));
  const $e = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  hn(() => {
    const ie = document.documentElement.style, pe = new ResizeObserver(() => ie.setProperty("--header-h", `calc(${n(xe).offsetHeight}px - var(--header-top))`));
    pe.observe(n(xe));
    for (const [we, J] of Object.entries($e)) ie.setProperty(we, J);
    return () => {
      pe.disconnect();
      for (const we in $e) ie.removeProperty(we);
    };
  });
  var ot = Fp();
  At("keydown", Qt, Ke), At("click", Qt, Be, !0);
  var at = We(ot), vt = f(at);
  let yt;
  var Le = f(vt), Je = m(vt, 2), rt = f(Je), et = m(Je, 2);
  {
    var Ge = (ie) => {
      var pe = _p();
      let we;
      var J = f(pe);
      xs(J, { name: "out" }), q(() => {
        we = qe(pe, 1, "out svelte-cmxzsd", null, we, { open: n(ve) }), de(pe, "aria-expanded", n(ve));
      }), $("click", pe, Xe), k(ie, pe);
    };
    ne(et, (ie) => {
      oe() && !g() && ie(Ge);
    });
  }
  var De = m(et, 2);
  {
    var gt = (ie) => {
      var pe = yp();
      mt(pe, 21, () => n(Te), (we) => we.dimension + " " + we.value, (we, J) => {
        var ge = wp(), Ye = f(ge), Ze = f(Ye);
        q(() => {
          de(ge, "aria-label", `Remove ${n(J).title ?? ""}: ${n(J).label ?? ""}`), B(Ze, n(J).label);
        }), $("click", ge, () => ue(n(J))), k(we, ge);
      }), k(ie, pe);
    };
    ne(De, (ie) => {
      n(Te).length && !g() && ie(gt);
    });
  }
  yn(at, (ie) => x(xe, ie), () => n(xe));
  var Ot = m(at, 2);
  let Ht;
  var Q = f(Ot);
  {
    var ce = (ie) => {
      var pe = Tp(), we = We(pe);
      wa(we, () => "close", () => "Stop selecting", () => () => F()(!1));
      var J = m(we, 2), ge = f(J);
      {
        var Ye = (Fe) => {
          var He = kp(), Ue = We(He), it = f(Ue), ft = m(Ue, 2);
          {
            var ht = (dt) => {
              var Nt = xp(), Ft = f(Nt);
              q((xt) => B(Ft, xt), [() => Me(w().stacks, "stack")]), k(dt, Nt);
            };
            ne(ft, (dt) => {
              w().stacks && dt(ht);
            });
          }
          q((dt) => B(it, dt), [() => Me(w().photos, "photo")]), k(Fe, He);
        }, Ze = (Fe) => {
          var He = Sp();
          k(Fe, He);
        };
        ne(ge, (Fe) => {
          w().photos ? Fe(Ye) : Fe(Ze, -1);
        });
      }
      var tt = m(J, 2);
      {
        var Ce = (Fe) => {
          var He = Ep(), Ue = We(He), it = m(Ue, 2);
          {
            var ft = (ht) => {
              var dt = Mp();
              q(() => dt.disabled = L()), $("click", dt, () => G()()), k(ht, dt);
            };
            ne(it, (ht) => {
              G() && ht(ft);
            });
          }
          $("click", Ue, () => D()()), k(Fe, He);
        };
        ne(tt, (Fe) => {
          w().photos && Fe(Ce);
        });
      }
      k(ie, pe);
    }, Pe = (ie) => {
      var pe = Ap(), we = We(pe);
      wa(we, () => "close", () => "Back to all photos", () => () => A()());
      var J = m(we, 2);
      wa(J, () => "back", () => "Previous day", () => () => j()(g().previous), () => !g().previous);
      var ge = m(J, 2);
      wa(ge, () => "next", () => "Next day", () => () => j()(g().next), () => !g().next);
      var Ye = m(ge, 2);
      a(Ye), k(ie, pe);
    }, Ae = (ie) => {
      var pe = Rp(), we = We(pe);
      r(we, () => "filters", () => "filter", () => "Filters", () => n(Te).length);
      var J = m(we, 2);
      r(J, () => "sort", () => "sort", () => "Sort");
      var ge = m(J, 2);
      {
        var Ye = (Ce) => {
          r(Ce, () => "mix", () => "mix", () => "Style");
        };
        ne(ge, (Ce) => {
          M() && Ce(Ye);
        });
      }
      var Ze = m(ge, 2);
      a(Ze);
      var tt = m(Ze, 2);
      wa(tt, () => "select", () => "Select", () => () => F()(!0)), k(ie, pe);
    };
    ne(Q, (ie) => {
      n(ye) ? ie(ce) : g() ? ie(Pe, 1) : ie(Ae, -1);
    });
  }
  nn(Ot, (ie) => rn?.(ie));
  var nt = m(Ot, 2);
  {
    var lt = (ie) => {
      is(ie, {
        label: "Filters",
        get from() {
          return n(ee);
        },
        children: (pe, we) => {
          var J = zp(), ge = We(J), Ye = m(f(ge), 2);
          {
            var Ze = (Fe) => {
              var He = Pp(), Ue = We(He), it = f(Ue), ft = m(Ue, 2);
              q((ht) => B(it, ht), [
                () => n(re) === null ? "" : Me(n(re), "photo")
              ]), $("click", ft, () => H()()), k(Fe, He);
            };
            ne(Ye, (Fe) => {
              n(Te).length && Fe(Ze);
            });
          }
          var tt = m(ge, 2), Ce = f(tt);
          hu(Ce, {
            get dimensions() {
              return n(Se);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return h();
            }
          }), k(pe, J);
        },
        $$slots: { default: !0 }
      });
    }, Qe = (ie) => {
      is(ie, {
        label: "Sort",
        get from() {
          return n(ee);
        },
        children: (pe, we) => {
          var J = Np(), ge = m(We(J), 2), Ye = f(ge);
          mt(Ye, 21, () => n(he), (He) => He.name, (He, Ue) => {
            var it = Cp();
            let ft;
            var ht = f(it), dt = f(ht);
            q(() => {
              ft = qe(it, 1, "item svelte-cmxzsd", null, ft, { on: n(Ue) === n(ke) }), de(it, "aria-checked", n(Ue) === n(ke)), B(dt, n(Ue).name);
            }), $("click", it, () => n(Ue) !== n(ke) && y()(n(Ue).ways[0].value)), k(He, it);
          });
          var Ze = m(Ye, 2);
          {
            var tt = (He) => {
              var Ue = Op(), it = f(Ue);
              Si(it, () => "Order", () => n(ke).ways, l, y), k(He, Ue);
            };
            ne(Ze, (He) => {
              n(ke) && He(tt);
            });
          }
          var Ce = m(Ze, 2);
          {
            var Fe = (He) => {
              var Ue = Lp(), it = m(f(Ue), 2);
              Si(it, () => "Dates", () => Cl, i, z), tr(3, Ue, () => ip, () => ({ duration: 200 })), k(He, Ue);
            };
            ne(Ce, (He) => {
              i() !== null && He(Fe);
            });
          }
          k(pe, J);
        },
        $$slots: { default: !0 }
      });
    }, W = (ie) => {
      is(ie, {
        label: "Style",
        get from() {
          return n(ee);
        },
        children: (pe, we) => {
          var J = Ip(), ge = f(J);
          pu(ge, {
            get groups() {
              return M();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return P();
            }
          }), k(pe, J);
        },
        $$slots: { default: !0 }
      });
    }, be = (ie) => {
      is(ie, {
        label: "Stacks",
        get from() {
          return n(ee);
        },
        children: (pe, we) => {
          var J = Dp(), ge = f(J);
          {
            let Ye = /* @__PURE__ */ Y(() => s()?.stacking), Ze = /* @__PURE__ */ Y(() => !v() && u() !== null && u() === d());
            mu(ge, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ye);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(Ze);
              },
              get onstack() {
                return N();
              }
            });
          }
          k(pe, J);
        },
        $$slots: { default: !0 }
      });
    }, ze = (ie) => {
      is(ie, {
        label: "Zoom",
        get from() {
          return n(ee);
        },
        slim: !0,
        children: (pe, we) => {
          fp(pe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return U();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    ne(nt, (ie) => {
      n(te) === "filters" ? ie(lt) : n(te) === "sort" ? ie(Qe, 1) : n(te) === "mix" && M() ? ie(W, 2) : n(te) === "stacks" ? ie(be, 3) : n(te) === "zoom" && ie(ze, 4);
    });
  }
  q(
    (ie, pe) => {
      de(vt, "aria-busy", v()), yt = qe(vt, 1, "svelte-cmxzsd", null, yt, { loading: v() }), B(Le, ie), B(rt, pe), Ht = qe(Ot, 1, "glass pill svelte-cmxzsd", null, Ht, { picking: n(ye) });
    },
    [
      () => g() ? Sr(g().day, "short") : n(re) === null ? "Photos" : Me(n(re), "photo"),
      () => [
        g() ? n(re) !== null && Me(n(re), "photo") : n(Z),
        n(ae) > 0 && Me(n(ae), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, ot), Et();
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
  var { delay: s = 0, duration: o = (N) => Math.sqrt(N) * 120, easing: l = Yp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var p = Wp(e), v = e.clientWidth / r.width / p, g = e.clientHeight / r.height / p, S = t.left + t.width * u, w = t.top + t.height * d, h = r.left + r.width * u, y = r.top + r.height * d, M = (S - h) * v, T = (w - y) * g, P = t.width / r.width, z = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + T * T)) : o,
    easing: l,
    css: (N, U) => {
      var H = U * M, j = U * T, A = N + U * P, F = N + U * z;
      return `transform: ${c} translate(${H}px, ${j}px) scale(${A}, ${F});`;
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
    const p = Ti(e, t, d).length;
    return p * d + tn * (p - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Jp && a < s; d++) {
    const p = (a + s) / 2;
    o(p) ? a = p : s = p;
  }
  const l = Ti(e, t, a), i = (d) => d.reduce((p, v) => p + v, 0) + tn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - tn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let v = c;
    return d.map((g) => {
      const S = {
        x: Math.round(v),
        y: Math.round(u + p * (a + tn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return v += g + tn, S;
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
  const r = (me, je = zt, Ve = zt, _t = zt) => {
    var Gt = e1(), Kt = We(Gt), jt = m(Kt, 2);
    let Bt;
    q(
      (mn, fr, nr) => {
        de(Kt, "src", mn), de(Kt, "decoding", gn && !_t() ? "async" : "sync"), de(jt, "src", fr), de(jt, "decoding", n(X) >= 0 ? "sync" : "async"), Bt = qe(jt, 1, "svelte-5g1i2z", null, Bt, nr);
      },
      [
        () => Ma(je().s),
        () => ho(je().s, Math.max(Ve().w, Ve().h) * devicePixelRatio),
        () => ({ loaded: n(G).has(je().id) })
      ]
    ), At("load", jt, () => x(G, new Set(n(G)).add(je().id), !0)), k(me, Gt);
  };
  let a = le(t, "frames", 19, () => []), s = le(t, "cover", 3, null), o = le(t, "origin", 3, null), l = le(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = le(t, "caption", 3, async () => null), c = le(t, "onsameday", 3, null), u = le(t, "name", 3, null), d = le(t, "onfix", 3, () => {
  }), p = le(t, "fixing", 3, !1), v = le(t, "still", 3, !1), g = le(t, "back", 3, !1), S = le(t, "forward", 3, !1), w = le(t, "onstep", 3, () => {
  }), h = le(t, "onreveal", 3, null), y = le(t, "onclose", 3, () => {
  }), M = /* @__PURE__ */ se(Tt(document.documentElement.clientWidth)), T = /* @__PURE__ */ se(Tt(document.documentElement.clientHeight));
  const P = 84, z = 44, N = /* @__PURE__ */ Y(() => n(M) < 640), U = /* @__PURE__ */ Y(() => n(N) ? 64 : 28), H = /* @__PURE__ */ Y(() => n(N) ? 12 : 72), j = /* @__PURE__ */ Y(() => a().length > 1), A = /* @__PURE__ */ Y(() => n(j) ? `${a().length} photos in this stack` : "One photo"), F = /* @__PURE__ */ Y(() => a().findIndex((me) => me.id === s()));
  let D = /* @__PURE__ */ se(null), G = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Set()));
  const L = /* @__PURE__ */ Y(() => Math.max(0, n(M) - n(H) * 2)), oe = /* @__PURE__ */ Y(() => Math.max(0, n(T) - n(U) - P)), te = /* @__PURE__ */ Y(() => Ai(a(), n(L), n(oe)));
  let ee = /* @__PURE__ */ se(null);
  const X = /* @__PURE__ */ Y(() => Qp(a(), n(ee))), xe = /* @__PURE__ */ Y(() => n(te).map((me, je) => je === n(X) ? Ai([a()[je]], n(L), n(oe))[0] : me)), fe = /* @__PURE__ */ Y(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), ve = /* @__PURE__ */ Y(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(F))]);
  function re(me, je, Ve) {
    const _t = me.id === s() || Ve === n(X) ? o() : l().get(me.id);
    return _t ? Ri(
      {
        x: _t.left - n(H),
        y: _t.top - n(Se) - n(U),
        w: _t.width,
        h: _t.height
      },
      je
    ) : null;
  }
  let ae = window.scrollY, Se = /* @__PURE__ */ se(0);
  Pt(() => {
    o(), ae = window.scrollY;
  });
  let Te = /* @__PURE__ */ se(null);
  const ye = /* @__PURE__ */ Y(() => n(ve)?.id);
  Pt(() => {
    const me = n(ye);
    let je = !0;
    const Ve = setTimeout(
      async () => {
        const _t = await i()(me);
        je && x(Te, _t, !0);
      },
      90
    );
    return () => {
      je = !1, clearTimeout(Ve);
    };
  });
  const Me = 220, Ne = 110, Ie = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let he = /* @__PURE__ */ se(null), ke = null, Z = 0;
  const ue = (me) => n(D)?.querySelectorAll(".frame")[me];
  function Oe() {
    ke?.cancel(), ke = null, x(he, null);
  }
  async function Ke(me, je) {
    const Ve = n(D).querySelector(".frames").getBoundingClientRect(), _t = ue(me).getBoundingClientRect();
    if (Oe(), x(ee, je, !0), Ie() || (x(he, a()[me].id, !0), await Hr(), !n(
      D
      // closed meanwhile
    ))) return;
    const Gt = {
      x: _t.left - Ve.left,
      y: _t.top - Ve.top,
      w: _t.width,
      h: _t.height
    }, Kt = ue(me)?.animate({ transform: [Ri(Gt, n(xe)[me]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Oe();
    ke = Kt, Kt.onfinish = () => ke === Kt && Oe();
  }
  let Xe = !1;
  function Be(me, je) {
    n(rt) || (Xe = je, Ke(me, { id: a()[me].id, at: me }), n(D).focus({ preventScroll: !0 }));
  }
  async function $e() {
    const me = n(X);
    await Ke(me, null), Xe && n(D) && ue(me)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(me) {
    const je = n(X) + me;
    je < 0 || je >= a().length || (Oe(), x(ee, { id: a()[je].id, at: je }, !0));
  }
  Pt(() => {
    n(X), a().length < 2 && x(ee, null), Hr().then(() => {
      document.activeElement === document.body && n(D)?.focus({ preventScroll: !0 });
    });
  });
  const at = 1600;
  let vt = /* @__PURE__ */ se(!1), yt = 0;
  function Le() {
    x(vt, !1), clearTimeout(yt), yt = setTimeout(() => x(vt, !0), at);
  }
  const Je = 220;
  let rt = /* @__PURE__ */ se(!1), et = 0;
  function Ge() {
    n(rt) || (Oe(), x(Se, window.scrollY - ae), x(rt, !0), et = setTimeout(y(), Je));
  }
  function De(me, je = !1) {
    if (n(rt)) return;
    if (n(X) < 0) {
      w()(me, je);
      return;
    }
    const Ve = performance.now();
    je && Ve - Z < Ne || (Z = Ve, ot(me));
  }
  function gt(me) {
    const je = [...n(D).querySelectorAll("button:not(:disabled)")].filter((Gt) => Gt.checkVisibility({ visibilityProperty: !0 })), Ve = je.indexOf(document.activeElement), _t = Ve >= 0 || document.activeElement === n(D);
    (me.shiftKey ? Ve > 0 : _t && Ve < je.length - 1) || (me.preventDefault(), je.at(me.shiftKey ? -1 : 0)?.focus());
  }
  function Ot(me) {
    if (!(me.altKey || me.ctrlKey || me.metaKey)) {
      if (me.key === "Tab") {
        gt(me);
        return;
      }
      if (me.key === "Escape") {
        n(X) >= 0 && !n(rt) ? $e() : Ge();
        return;
      }
      if ((me.key === "Enter" || me.key === " ") && me.target === n(D)) {
        if (me.preventDefault(), me.repeat || !n(j)) return;
        n(X) >= 0 ? $e() : Be(Math.max(0, n(F)), !1);
        return;
      }
      me.key !== "ArrowLeft" && me.key !== "ArrowRight" || (me.preventDefault(), De(me.key === "ArrowLeft" ? -1 : 1, me.repeat));
    }
  }
  function Ht(me) {
    me.button !== 0 || !n(D).contains(me.target) || me.target.closest(".frame, .lane, .actions") || Ge();
  }
  hn(() => (n(D)?.focus(), Le(), () => {
    ke?.cancel(), clearTimeout(yt), clearTimeout(et);
  }));
  var Q = f1();
  At("keydown", Qt, Ot), At("pointerdown", Qt, Ht), At("pointermove", Qt, Le);
  let ce;
  Lt(Q, "", {}, { "--leave": "220ms" });
  var Pe = f(Q);
  let Ae, nt;
  mt(Pe, 31, a, (me) => me.id, (me, je, Ve) => {
    var _t = o1();
    let Gt, Kt;
    var jt = f(_t);
    {
      var Bt = (bn) => {
        var an = t1(), Kn = f(an);
        r(Kn, () => n(je), () => n(xe)[n(Ve)], () => n(Ve) === n(F)), q(() => de(an, "aria-label", n(Ve) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Ve) + 1} of ${a().length}${n(Ve) === n(F) ? ", the cover" : ""}`)), $("click", an, (_n) => n(Ve) === n(X) ? $e() : Be(n(Ve), _n.detail === 0)), k(bn, an);
      }, mn = (bn) => {
        var an = n1(), Kn = f(an);
        r(Kn, () => n(je), () => n(xe)[n(Ve)], () => !0), k(bn, an);
      };
      ne(jt, (bn) => {
        n(j) ? bn(Bt) : bn(mn, -1);
      });
    }
    var fr = m(jt, 2);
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
            Uo(Gn), $("click", xn, () => d()("cover", n(je))), k(Re, xn);
          };
          ne(_n, (Re) => {
            n(Ve) === n(F) ? Re(hr) : Re(Ur, -1);
          });
        }
        var Pr = m(_n, 2);
        q(() => Kn = qe(an, 1, "tools svelte-5g1i2z", null, Kn, {
          small: n(xe)[n(Ve)].w < 264,
          tiny: n(xe)[n(Ve)].w < 130
        })), $("click", Pr, () => d()("remove", n(je))), k(bn, an);
      };
      ne(fr, (bn) => {
        n(j) && u() && bn(nr);
      });
    }
    q(
      (bn, an) => {
        Gt = qe(_t, 1, "frame svelte-5g1i2z", null, Gt, bn), Kt = Lt(_t, "", Kt, an);
      },
      [
        () => ({
          cover: n(Ve) === n(F),
          large: n(Ve) === n(X),
          top: n(je).id === n(he),
          flies: n(Ve) === n(F) || l().has(n(je).id) || n(rt) && n(Ve) === n(X)
        }),
        () => ({
          left: `${n(xe)[n(Ve)].x ?? ""}px`,
          top: `${n(xe)[n(Ve)].y ?? ""}px`,
          width: `${n(xe)[n(Ve)].w ?? ""}px`,
          height: `${n(xe)[n(Ve)].h ?? ""}px`,
          "--flight": re(n(je), n(xe)[n(Ve)], n(Ve))
        })
      ]
    ), hf(_t, () => Up, () => ({ duration: n(X) >= 0 || Ie() ? 0 : 220 })), k(me, _t);
  });
  var lt = m(Pe, 2);
  let Qe;
  var W = f(lt);
  {
    var be = (me) => {
      var je = l1(), Ve = f(je);
      q(() => B(Ve, n(fe))), k(me, je);
    };
    ne(W, (me) => {
      n(j) && me(be);
    });
  }
  var ze = m(W, 2), ie = f(ze), pe = m(ze, 2);
  {
    var we = (me) => {
      var je = i1(), Ve = We(je);
      let _t;
      var Gt = f(Ve);
      Uo(Gt);
      var Kt = m(Gt, 1, !0), jt = m(Ve, 2), Bt = f(jt);
      q(() => {
        _t = qe(Ve, 1, "crown svelte-5g1i2z", null, _t, { on: n(X) === n(F) }), de(Ve, "aria-disabled", n(X) === n(F)), B(Kt, n(X) === n(F) ? "Cover" : "Make cover"), B(Bt, n(N) ? "Take out" : "Take out of stack");
      }), $("click", Ve, () => n(X) !== n(F) && d()("cover", n(ve))), $("click", jt, () => d()("remove", n(ve))), k(me, je);
    }, J = (me) => {
      var je = c1(), Ve = m(f(je)), _t = f(Ve);
      q(
        (Gt) => {
          je.disabled = !n(Te)?.day, B(_t, Gt);
        },
        [() => n(Te)?.day ? pt(n(Te).count) : ""]
      ), $("click", je, () => c()(s())), k(me, je);
    };
    ne(pe, (me) => {
      n(X) >= 0 && u() ? me(we) : c() && me(J, 1);
    });
  }
  var ge = m(pe, 2);
  {
    var Ye = (me) => {
      var je = u1();
      q(() => de(je, "title", n(j) && n(X) < 0 ? "Show the cover in its folder" : null)), $("click", je, () => h()(n(ve))), k(me, je);
    };
    ne(ge, (me) => {
      h() && !(n(N) && n(X) >= 0) && me(Ye);
    });
  }
  var Ze = m(ge, 2);
  {
    var tt = (me) => {
      var je = d1(), Ve = f(je);
      q(() => B(Ve, n(j) ? "Reset stack" : "Put back in stack")), $("click", je, () => d()("reset")), k(me, je);
    }, Ce = /* @__PURE__ */ Y(() => n(X) < 0 && u() && (n(j) || Zp(u())));
    ne(Ze, (me) => {
      n(Ce) && me(tt);
    });
  }
  nn(lt, (me) => rn?.(me));
  var Fe = m(lt, 2);
  let He, Ue;
  var it = f(Fe);
  nn(it, (me) => rn?.(me));
  var ft = m(Fe, 2);
  let ht, dt;
  var Nt = f(ft);
  nn(Nt, (me) => rn?.(me));
  var Ft = m(ft, 2);
  let xt;
  var Wt = f(Ft);
  nn(Wt, (me) => rn?.(me)), yn(Q, (me) => x(D, me), () => n(D)), q(
    (me) => {
      ce = qe(Q, 1, "glass pane svelte-5g1i2z", null, ce, {
        resting: n(vt),
        leaving: n(rt),
        still: v(),
        fixing: p()
      }), de(Q, "aria-label", n(A)), Ae = qe(Pe, 1, "frames svelte-5g1i2z", null, Ae, { one: n(X) >= 0, moving: n(he) !== null }), nt = Lt(Pe, "", nt, { inset: `${n(U) ?? ""}px ${n(H) ?? ""}px 84px` }), Qe = qe(lt, 1, "glass actions svelte-5g1i2z", null, Qe, { narrow: n(N) }), B(ie, me), He = qe(Fe, 1, "lane svelte-5g1i2z", null, He, { narrow: n(N) }), Ue = Lt(Fe, "", Ue, {
        width: "44px",
        left: `${(n(N) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), de(it, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), de(it, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), it.disabled = n(X) >= 0 ? n(X) === 0 : !g(), ht = qe(ft, 1, "lane svelte-5g1i2z", null, ht, { narrow: n(N) }), dt = Lt(ft, "", dt, {
        width: "44px",
        right: `${(n(N) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), de(Nt, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), de(Nt, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), Nt.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !S(), xt = Lt(Ft, "", xt, {
        width: "44px",
        right: `${(n(N) ? n(H) : (n(H) - z) / 2) ?? ""}px`
      }), de(Wt, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Te)?.day ? Sr(n(Te).day, n(N) ? "short" : "long") : ""
    ]
  ), $("click", it, () => De(-1)), $("click", Nt, () => De(1)), $("click", Wt, Ge), Yr(Q, "clientWidth", (me) => x(M, me)), Yr(Q, "clientHeight", (me) => x(T, me)), k(e, Q), Et();
}
Ct(["click"]);
var v1 = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), g1 = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), p1 = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), m1 = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function b1(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ se(null), a = /* @__PURE__ */ se(!1), s = /* @__PURE__ */ se(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await It.probe(), !0);
    } catch (v) {
      x(s, String(v), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = m1(), i = f(l), c = f(i), u = m(i, 2);
  {
    var d = (v) => {
      var g = v1(), S = f(g);
      q(() => B(S, n(s))), k(v, g);
    }, p = (v) => {
      var g = On(), S = We(g);
      {
        var w = (y) => {
          var M = g1(), T = f(M);
          q(
            (P) => B(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(y, M);
        }, h = (y) => {
          var M = p1(), T = f(M), P = f(T), z = m(T, 2), N = f(z);
          q(
            (U) => {
              B(P, U), B(N, n(r).command);
            },
            [() => pt(n(r).worklist)]
          ), k(y, M);
        };
        ne(S, (y) => {
          n(r).worklist === 0 ? y(w) : y(h, -1);
        });
      }
      k(v, g);
    };
    ne(u, (v) => {
      n(s) ? v(d) : n(r) && v(p, 1);
    });
  }
  q(() => {
    i.disabled = n(a), B(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), $("click", i, o), k(e, l), Et();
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
  let a = /* @__PURE__ */ se(null), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se(null), l = /* @__PURE__ */ se(null), i = /* @__PURE__ */ se(null);
  const c = /* @__PURE__ */ Y(() => n(a)?.state === "running"), u = /* @__PURE__ */ Y(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => n(a)?.steps.find((ae) => ae.state === "failed"));
  Pt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function p() {
    try {
      const ae = await It.rebuildStatus();
      x(a, ae, !0), x(o, null), ae.state === "done" && ae.started_at !== n(i) && (x(i, ae.started_at, !0), t.oncomplete?.());
    } catch (ae) {
      x(o, String(ae), !0);
    }
  }
  hn(() => {
    p();
  }), Pt(() => {
    if (!n(c)) return;
    const ae = setInterval(p, 700);
    return () => clearInterval(ae);
  });
  async function v() {
    x(s, !0), x(o, null);
    try {
      x(a, await It.rebuild(), !0);
    } catch (ae) {
      x(o, String(ae), !0);
    }
  }
  var g = A1(), S = We(g), w = f(S), h = f(w), y = m(w, 2);
  {
    var M = (ae) => {
      var Se = _1();
      let Te;
      var ye = f(Se);
      q(() => {
        Te = qe(Se, 1, "link svelte-1xjbga", null, Te, { bad: n(a).state === "failed" }), B(ye, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), $("click", Se, () => x(s, !0)), k(ae, Se);
    };
    ne(y, (ae) => {
      n(a) && n(a).state !== "idle" && ae(M);
    });
  }
  var T = m(S, 2), P = f(T), z = f(P), N = f(z), U = m(z, 2);
  {
    var H = (ae) => {
      var Se = w1(), Te = f(Se);
      q(() => B(Te, n(o))), k(ae, Se);
    };
    ne(U, (ae) => {
      n(o) && ae(H);
    });
  }
  var j = m(U, 2), A = f(j);
  {
    var F = (ae) => {
      var Se = Jt();
      q(() => B(Se, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(ae, Se);
    }, D = (ae) => {
      var Se = Jt("The grid now matches your rules.");
      k(ae, Se);
    }, G = (ae) => {
      var Se = Jt("This can take a few minutes. You can close this and it carries on.");
      k(ae, Se);
    };
    ne(A, (ae) => {
      n(a)?.state === "failed" ? ae(F) : n(a)?.state === "done" ? ae(D, 1) : n(c) && ae(G, 2);
    });
  }
  var L = m(j, 2);
  {
    var oe = (ae) => {
      var Se = y1(), Te = f(Se);
      q(() => B(Te, n(a).error)), k(ae, Se);
    };
    ne(L, (ae) => {
      n(a)?.state === "failed" && ae(oe);
    });
  }
  var te = m(L, 2);
  mt(te, 21, () => n(a)?.steps ?? [], Zn, (ae, Se) => {
    var Te = E1(), ye = f(Te), Me = f(ye), Ne = f(Me);
    {
      var Ie = (at) => {
        var vt = x1();
        k(at, vt);
      }, he = (at) => {
        var vt = k1();
        k(at, vt);
      }, ke = (at) => {
        var vt = S1();
        q(() => de(vt, "r", n(Se).state === "running" ? 4 : 2)), k(at, vt);
      };
      ne(Ne, (at) => {
        n(Se).state === "done" ? at(Ie) : n(Se).state === "failed" ? at(he, 1) : at(ke, -1);
      });
    }
    var Z = m(ye, 2), ue = f(Z), Oe = m(ue), Ke = f(Oe), Xe = m(Z, 2), Be = f(Xe), $e = m(Xe, 2);
    {
      var ot = (at) => {
        var vt = M1(), yt = m(f(vt), 2), Le = f(yt);
        q(
          (Je) => {
            vt.open = n(Se).state === "failed", B(Le, Je);
          },
          [() => n(Se).log.join(`
`)]
        ), k(at, vt);
      };
      ne($e, (at) => {
        n(Se).log.length && at(ot);
      });
    }
    q(() => {
      qe(Te, 1, So(n(Se).state), "svelte-1xjbga"), B(ue, r[n(Se).name] ?? n(Se).name), B(Ke, `, ${n(Se).state ?? ""}`), B(Be, n(Se).seconds === null ? "" : n(Se).seconds + " s");
    }), k(ae, Te);
  });
  var ee = m(te, 2);
  {
    var X = (ae) => {
      var Se = T1(), Te = m(f(Se), 6), ye = f(Te);
      q(() => B(ye, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(ae, Se);
    };
    ne(ee, (ae) => {
      n(u) && ae(X);
    });
  }
  var xe = m(ee, 2), fe = f(xe), ve = f(fe), re = m(fe, 2);
  xl(re), yn(T, (ae) => x(l, ae), () => n(l)), q(() => {
    w.disabled = n(c), B(h, n(c) ? "Applying…" : "Apply to grid"), B(N, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(ve, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), $("click", w, v), At("close", T, () => x(s, !1)), $("click", T, (ae) => ae.target === n(l) && x(s, !1)), $("click", re, () => x(s, !1)), k(e, g), Et();
}
Ct(["click"]);
var P1 = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Pi = /* @__PURE__ */ R("<option> </option>"), z1 = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), C1 = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function O1(e, t) {
  Mt(t, !0);
  let r = le(t, "candidate", 3, null), a = le(t, "saving", 3, !1), s = le(t, "counts", 3, null), o = le(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ Y(() => r() ? i[r().column] ?? ["="] : ["="]), v = /* @__PURE__ */ Y(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ Y(() => (r()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, z = Nn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const N = `${pt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${z})`;
    return P > 0 ? `Excludes ${N} more.` : `Brings back ${N}.`;
  });
  function w(P, z) {
    const N = { ...r(), [P]: z };
    if (P === "column") {
      const U = i[z] ?? ["="];
      U.includes(N.op) || (N.op = U[0]), N.value = d.has(z) ? 0 : "";
    }
    P === "op" && z === "is null" && (N.value = null), P === "value" && d.has(N.column) && (N.value = Number(z) || 0), t.onedit(N);
  }
  var h = On(), y = We(h);
  {
    var M = (P) => {
      var z = P1(), N = f(z), U = f(N), H = m(N, 2);
      q((j) => B(U, `Showing ${j ?? ""}.`), [() => fo(r()).toLowerCase()]), $("click", H, function(...j) {
        t.onclear?.apply(this, j);
      }), k(P, z);
    }, T = (P) => {
      var z = C1(), N = f(z), U = f(N), H = f(U);
      H.value = H.__value = "exclude";
      var j = m(H);
      j.value = j.__value = "include";
      var A;
      Hs(U);
      var F = m(U, 2);
      mt(F, 21, () => l, Zn, (he, ke) => {
        var Z = Pi(), ue = f(Z), Oe = {};
        q(() => {
          B(ue, c[n(ke)]), Oe !== (Oe = n(ke)) && (Z.value = (Z.__value = n(ke)) ?? "");
        }), k(he, Z);
      });
      var D;
      Hs(F);
      var G = m(F, 2);
      mt(G, 21, () => n(p), Zn, (he, ke) => {
        var Z = Pi(), ue = f(Z), Oe = {};
        q(() => {
          B(ue, u[n(ke)]), Oe !== (Oe = n(ke)) && (Z.value = (Z.__value = n(ke)) ?? "");
        }), k(he, Z);
      });
      var L;
      Hs(G);
      var oe = m(G, 2);
      {
        var te = (he) => {
          var ke = z1();
          q(() => wr(ke, r().value ?? "")), $("input", ke, (Z) => w("value", Z.currentTarget.value)), k(he, ke);
        };
        ne(oe, (he) => {
          n(v) && he(te);
        });
      }
      var ee = m(oe, 2), X = f(ee);
      X.value = X.__value = "end";
      var xe = m(X);
      xe.value = xe.__value = "0";
      var fe;
      Hs(ee);
      var ve = m(N, 2), re = f(ve), ae = f(re), Se = f(ae), Te = m(ae, 2), ye = f(Te), Me = m(re, 2), Ne = f(Me), Ie = m(Me, 2);
      q(
        (he, ke, Z) => {
          A !== (A = r().decision ?? "exclude") && (U.value = (U.__value = r().decision ?? "exclude") ?? "", fs(U, r().decision ?? "exclude")), D !== (D = r().column) && (F.value = (F.__value = r().column) ?? "", fs(F, r().column)), L !== (L = r().op) && (G.value = (G.__value = r().op) ?? "", fs(G, r().op)), fe !== (fe = he) && (ee.value = (ee.__value = he) ?? "", fs(ee, he)), B(Se, n(S)), de(Te, "title", ke), B(ye, Z), Me.disabled = a(), B(Ne, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Cv(r()),
          () => fo(r())
        ]
      ), $("change", U, (he) => w("decision", he.currentTarget.value)), $("change", F, (he) => w("column", he.currentTarget.value)), $("change", G, (he) => w("op", he.currentTarget.value)), $("change", ee, (he) => w("at", he.currentTarget.value)), $("click", Me, function(...he) {
        t.onconfirm?.apply(this, he);
      }), $("click", Ie, function(...he) {
        t.onclear?.apply(this, he);
      }), k(P, z);
    };
    ne(y, (P) => {
      r() && t.screen.rule === !1 ? P(M) : r() && P(T, 1);
    });
  }
  k(e, h), Et();
}
Ct(["click", "change", "input"]);
var L1 = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), N1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), I1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), D1 = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function F1(e, t) {
  Mt(t, !0);
  let r = le(t, "rules", 19, () => []), a = le(t, "unmatched", 3, null), s = le(t, "busy", 3, !1);
  var o = D1(), l = f(o), i = m(f(l));
  {
    var c = (w) => {
      var h = L1(), y = f(h);
      q(() => B(y, r().length)), k(w, h);
    };
    ne(i, (w) => {
      r().length && w(c);
    });
  }
  var u = m(l, 2), d = f(u), p = m(u, 2), v = f(p);
  mt(v, 19, r, (w) => w.id, (w, h, y) => {
    var M = N1(), T = f(M), P = f(T), z = m(T, 2), N = f(z), U = m(z, 2);
    let H;
    var j = f(U), A = m(U, 2), F = f(A), D = m(A, 2), G = f(D), L = m(G, 2), oe = m(L, 2);
    q(
      (te, ee, X) => {
        B(P, n(y) + 1), de(z, "title", n(h).predicate), B(N, te), H = qe(U, 1, "dec svelte-aof9c2", null, H, { exclude: n(h).decision === "exclude" }), B(j, n(h).decision === "exclude" ? "Exclude" : "Keep"), B(F, `${ee ?? ""} files · ${X ?? ""}`), G.disabled = s() || n(y) === 0, de(G, "aria-label", `Move rule ${n(y) + 1} up`), L.disabled = s() || n(y) === r().length - 1, de(L, "aria-label", `Move rule ${n(y) + 1} down`), oe.disabled = s(), de(oe, "aria-label", `Delete rule ${n(y) + 1}`);
      },
      [
        () => fo(n(h).term),
        () => pt(n(h).paths),
        () => Nn(n(h).bytes)
      ]
    ), $("click", G, () => t.onmove(n(h), n(y) - 1)), $("click", L, () => t.onmove(n(h), n(y) + 1)), $("click", oe, () => t.ondelete(n(h))), k(w, M);
  });
  var g = m(v, 2);
  {
    var S = (w) => {
      var h = I1(), y = m(f(h), 6), M = f(y);
      q((T, P) => B(M, `${T ?? ""} files · ${P ?? ""}`), [
        () => pt(a().paths),
        () => Nn(a().bytes)
      ]), k(w, h);
    };
    ne(g, (w) => {
      a() && w(S);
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
    update(c, u, d, p, v = null, g = !1, S = qa) {
      (!(u === a && d === s && v === o && g === l && S === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = v, l = g, i = S), e = c, !(a <= 0) && (r = $s(t, e, r, a, p, s, o, l, i));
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
    step: (c, u, d, p) => W1({ rows: t, items: e, width: a, look: s }, c, u, d, p)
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
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, h(e[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, h(e[d].top + l));
  else return null;
  const v = Mr(e[d], t, r, a)[s - e[d].from], g = i ?? v.x + v.w / 2;
  if (p < 0 || p >= e.length) return { at: s, goal: g };
  const S = (y) => Math.max(y.x - g, g - y.x - y.w, 0);
  return { at: Mr(e[p], t, r, a).reduce(
    (y, M) => S(M) < S(y) ? M : y
  ).index, goal: g };
  function h(y) {
    return wn(e, y, y)[0];
  }
}
function K1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: h }, y) => {
    if (!w) return;
    const M = w.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: w, top: h, end: Math.max(h, Math.min(t, e[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const p = d ? s.find((w) => w.year === a) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - v) / 2));
  return { rungs: s.map((w) => {
    const h = { year: w.year, y: g, tall: u + (w === p ? 12 * c : 0), slots: Array(12).fill(null) }, y = w === p ? c : Math.max(0, u - c) / 12;
    for (const M of w.held) {
      const T = Number(M.day.slice(5, 7)) - 1, P = l ? 11 - T : T;
      h.slots[P] = { ...M, y: g + c + P * y, tall: y };
    }
    return g += h.tall, h;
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
  let r = le(t, "months", 19, () => []), a = le(t, "hidden", 3, !1);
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
  const p = /* @__PURE__ */ Y(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ Y(() => K1(r(), n(p), n(l), n(d))), g = /* @__PURE__ */ Y(() => n(v).rungs), S = /* @__PURE__ */ Y(() => n(i) === null || !n(g).length ? null : Ko(n(v), n(i))), w = /* @__PURE__ */ Y(() => {
    const F = Array.from({ length: 12 }, (D, G) => Cf(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return n(v).newest ? F.reverse() : F;
  });
  Pt(() => {
    const F = n(o)?.slice(0, 4);
    if (n(c) || !F) return;
    const D = setTimeout(() => x(d, F, !0), s);
    return () => clearTimeout(D);
  });
  let h = null;
  Pt(() => {
    a() || !r().length || (h = null, en(M));
  });
  function y({ day: F, top: D }) {
    window.scrollTo(0, D), h = { day: F, y: window.scrollY }, M();
  }
  function M() {
    h?.y !== window.scrollY && (h = null);
    const F = h ? h.day : t.dayAt(window.scrollY);
    F !== void 0 && F?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, F, !0), n(o) && x(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), hn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const T = (F) => Math.max(0, Math.min(n(l), F.clientY - F.currentTarget.getBoundingClientRect().top));
  function P(F) {
    F.button !== 0 || !n(g).length || (F.preventDefault(), F.currentTarget.setPointerCapture(F.pointerId), x(c, !0), x(i, T(F), !0), y(Ko(n(v), n(i))));
  }
  function z(F) {
    const D = n(i);
    x(i, T(F), !0), n(c) && n(i) !== D && y(Ko(n(v), n(i)));
  }
  function N(F) {
    x(c, !1), x(i, null), F.pointerType !== "mouse" && x(u, !1);
  }
  function U() {
    n(c) || (x(u, !1), x(i, null));
  }
  var H = X1();
  let j, A;
  mt(H, 21, () => r().length > 1 ? n(g) : [], (F) => F.year, (F, D) => {
    const G = /* @__PURE__ */ Y(() => n(o)?.startsWith(n(D).year));
    var L = V1();
    let oe, te;
    var ee = f(L);
    let X;
    var xe = f(ee), fe = m(ee, 2);
    mt(fe, 17, () => n(D).slots, Zn, (ve, re, ae) => {
      var Se = G1();
      let Te;
      Lt(Se, "", {}, { "--slot": ae + 1 });
      var ye = f(Se);
      q(
        (Me) => {
          Te = qe(Se, 1, "svelte-13u5rpl", null, Te, Me), B(ye, n(re) ? n(w)[ae] : "");
        },
        [
          () => ({
            none: !n(re),
            here: n(G) && n(re)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(re) && n(re).day === n(S)?.day
          })
        ]
      ), k(ve, Se);
    }), q(
      (ve, re) => {
        oe = qe(L, 1, "rung svelte-13u5rpl", null, oe, { open: n(v).named && n(D).year === n(d) }), te = Lt(L, "", te, { "--y": `${n(D).y ?? ""}px` }), X = qe(ee, 1, "svelte-13u5rpl", null, X, ve), B(xe, re);
      },
      [
        () => ({
          here: n(G),
          aim: n(S)?.day.startsWith(n(D).year)
        }),
        () => n(D).year.slice(2)
      ]
    ), k(F, L);
  }), q(() => {
    j = qe(H, 1, "edge svelte-13u5rpl", null, j, { using: n(u) }), de(H, "hidden", a()), A = Lt(H, "", A, { "--pitch": `${n(v).pitch ?? ""}px` });
  }), At("pointerenter", H, () => x(u, !0)), $("pointerdown", H, P), $("pointermove", H, z), $("pointerup", H, N), At("pointercancel", H, N), At("pointerleave", H, U), Yr(H, "clientHeight", (F) => x(l, F)), k(e, H), Et();
}
Ct(["pointerdown", "pointermove", "pointerup"]);
const ea = 640, J1 = ea * ea / 2, pr = 32, Ci = 24, Oi = 8, Q1 = 3, $1 = 15e3, em = 2, tm = 4, nm = 80;
function rm(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), w = 0, h = 0, y = 0, M = 0, T = !1, P = !1;
  function z(D) {
    if (!P) {
      p = D.slice(0, pr * (T ? s.length : Ci)), v = new Set(p);
      for (let G = p.length - 1; G >= 0; G--) {
        const L = o.get(p[G]);
        L !== void 0 && (o.delete(p[G]), o.set(p[G], L));
      }
      N();
    }
  }
  function N() {
    const D = performance.now();
    for (; !P && y < Q1 && u.length < Oi * 2; ) {
      const G = [];
      for (const L of p)
        if (!(o.has(L) || i.has(L) || D - (c.get(L) ?? -1 / 0) < $1) && G.push(L) === Oi)
          break;
      if (!G.length) return;
      for (const L of G) i.add(L);
      U(G);
    }
  }
  async function U(D) {
    y++;
    try {
      const G = await fetch("/g?l=" + D.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const L = new Uint8Array(await G.arrayBuffer());
      let oe = D.length;
      D.forEach((te, ee) => {
        if (L[ee] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        u.push({ hash: te, data: L.subarray(oe, oe += J1) });
      });
    } catch {
      for (const G of D)
        c.set(G, performance.now()), i.delete(G);
    }
    y--, !P && (u.length && !M && (M = requestAnimationFrame(A)), N());
  }
  function H() {
    for (; !T; ) j();
    if (l.length) return l.pop();
    for (const [D, G] of o)
      if (!(v.has(D) || g.has(D)))
        return o.delete(D), G;
    return null;
  }
  function j() {
    const D = e.createTexture();
    if (e.bindTexture(a, D), e.texStorage3D(a, 1, t, ea, ea, pr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(D), T = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const G = s.push(D) * pr - pr;
    for (let L = pr - 1; L >= 0; L--) l.push(G + L);
    T = s.length === Ci;
  }
  function A() {
    if (M = 0, P) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < tm && performance.now() < D; ) {
      for (let G = 0; G < em && u.length; ) {
        const { hash: L, data: oe } = u.shift();
        if (i.delete(L), !v.has(L)) continue;
        const te = H();
        if (te === null) {
          c.set(L, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(te / pr)]), e.compressedTexSubImage3D(a, 0, 0, 0, te % pr, ea, ea, 1, t, oe), o.set(L, te), S.add(L), G++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (M = requestAnimationFrame(A)), S.size && !h && (h = setTimeout(F, Math.max(0, w + nm - performance.now()))), N();
  }
  function F() {
    h = 0, w = performance.now();
    const D = S;
    S = /* @__PURE__ */ new Set(), r(D);
  }
  return {
    SIDE: ea,
    want: z,
    /** Where a photograph's is, or null. */
    find(D) {
      const G = o.get(D);
      return G === void 0 ? null : { texture: s[Math.floor(G / pr)], layer: G % pr };
    },
    /** These stay where they are until something else is pinned. */
    pin(D) {
      g = D;
    },
    stop() {
      P = !0, cancelAnimationFrame(M), clearTimeout(h), u.length = 0, o.clear();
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
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), v = [];
  let g = 0, S = !1, w = !1;
  a.useProgram(o);
  const h = (Le) => a.getUniformLocation(o, Le), y = h("size"), M = h("from"), T = h("to"), P = h("turn"), z = h("spread"), N = h("side"), U = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, U);
  for (const Le of Di.keys())
    a.enableVertexAttribArray(Le), a.vertexAttribDivisor(Le, 1);
  a.enable(a.BLEND);
  const H = rm(a, l, (Le) => {
    for (const Je of Le) Ne.has(Je) && (he = !0);
    he && t.arrived();
  }), j = [];
  let A = 0, F = !1, D = 0, G = 0;
  function L() {
    for (; !w && !S && !F && A < Ni && A + j.length < Ni + lm; ) {
      const Le = t.next(om);
      if (!Le.length) break;
      for (const Je of Le) d.add(Je);
      te(Le);
    }
    w || A || j.length || (p.size && !S && !G && D < cm && (G = setTimeout(oe, im * 2 ** Math.min(D++, 4))), t.idle());
  }
  function oe() {
    clearTimeout(G), G = 0, F = !1;
    for (const Le of p) d.delete(Le);
    p.clear(), L();
  }
  async function te(Le) {
    A++;
    try {
      const Je = await fetch("/g?s=" + Le.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const rt = new Uint8Array(await Je.arrayBuffer()), et = Le.filter((Ge, De) => rt[De] === 1);
      et.length && (j.push({ hashes: et, data: rt.subarray(Le.length) }), D = 0), Le.forEach((Ge, De) => rt[De] === 1 || p.add(Ge));
    } catch {
      for (const Je of Le) p.add(Je);
      F = !0;
    }
    A--, !w && (j.length && xe(), L());
  }
  const ee = [];
  let X = 0;
  function xe() {
    !X && !w && (X = requestAnimationFrame(fe));
  }
  function fe() {
    if (X = 0, w) return;
    for (; ee.length && a.getSyncParameter(ee[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(ee.shift());
    const Le = performance.now() + 2;
    let Je = !1;
    for (; j.length && !S && ee.length < dm && performance.now() < Le; ) {
      const rt = j[0], et = g % xa;
      if (et === 0 && !ve()) break;
      const Ge = Math.min(um, rt.hashes.length, xa - et);
      a.bindTexture(i, v[Math.floor(g / xa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        et,
        Dr,
        Dr,
        Ge,
        l,
        rt.data.subarray(0, Ge * Li)
      );
      for (const De of rt.hashes.splice(0, Ge))
        u.set(De, g++), Me.has(De) && (he = !0);
      rt.data = rt.data.subarray(Ge * Li), rt.hashes.length || j.shift(), ee.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Je = !0;
    }
    S && (j.length = 0), Je && t.arrived(), j.length && xe(), L();
  }
  function ve() {
    if (v.length >= sm)
      return S = !0, !1;
    const Le = a.createTexture();
    return a.bindTexture(i, Le), a.texStorage3D(i, 1, l, Dr, Dr, xa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Le), S = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), v.push(Le), !0);
  }
  let re = 0, ae = 0, Se = 0, Te = 0, ye = !0;
  const Me = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Set();
  let Ie = /* @__PURE__ */ new Set(), he = !1, ke = "";
  function Z() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === ke && !ye) return !1;
    ke = Le;
    const { rim: Je, ink: rt, drops: et, shine: Ge, dim: De } = Wl[ke];
    return a.uniform1f(h("px"), Te), a.uniform4fv(h("rim"), Je), a.uniform3fv(h("shadow"), rt), a.uniform3fv(h("drops"), et), a.uniform1f(h("shine"), Ge), a.uniform1f(h("dim"), De), !0;
  }
  function ue(Le, Je, rt) {
    Je === ae && Le === Se && rt === Te || (ae = Je, Se = Le, Te = rt, r.width = Math.round(Le * rt), r.height = Math.round(Je * rt), r.style.width = Le + "px", r.style.height = Je + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(y, r.width, r.height), ye = !0);
  }
  function Oe({ rows: Le, items: Je, width: rt, look: et, top: Ge, upward: De, vh: gt, whole: Ot, between: Ht }) {
    if (w || rt <= 0) return;
    const Q = window.devicePixelRatio || 1, ce = Math.min(gt * fm, Math.ceil(Ot), Math.floor(c / Q));
    if (r.hidden = ce <= 0, r.hidden) return;
    ue(rt, ce, Q), Z() && (ye = !0);
    const Pe = pm(Ge, gt, ae, Ot, De), Ae = Ge - re < gt * (De ? 2 : 0.25) && re > 0 || re + ae - Ge - gt < gt * (De ? 0.25 : 2) && re + ae < Ot;
    if (!ye && (!Ae || Pe === re)) return;
    ye = !1, re = Pe, r.style.transform = "translateY(" + re + "px)";
    const nt = [], lt = Ht(re, re + ae);
    for (let W = lt ? lt[0] : 0; lt && W <= lt[1]; W++) {
      const { top: be, height: ze } = Le[W];
      for (const { index: ie, x: pe, w: we, dy: J } of Mr(Le[W], Je, rt, et)) {
        const ge = { x: pe, y: be + J, w: we, h: ze - J };
        nt.push({ index: ie, a: ge, b: ge, fade: 0 });
      }
    }
    const Qe = Ke(nt, Je, et, re, re);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, U), a.bufferData(a.ARRAY_BUFFER, Qe.data, a.STREAM_DRAW), Xe(Qe);
  }
  function Ke(Le, Je, rt, et, Ge) {
    const De = Te;
    Me.clear(), Ne.clear(), Ie = /* @__PURE__ */ new Set(), he = !1;
    const gt = [[], []];
    let Ot = 0;
    const Ht = (Ae, nt, lt, Qe, W, be, ze) => {
      let ie = u.get(Ae.s);
      ie === void 0 && (Me.add(Ae.s), ie = u.get(nt.s), Ae = nt);
      let pe = ie === void 0 ? null : v[Math.floor(ie / xa)], we = ie === void 0 ? -1 : ie % xa;
      const J = bl(Math.max(Qe.w, Qe.h, W.w, W.h) * De);
      if (be <= 0 && (J || ie === void 0)) {
        const He = H.find(Ae.s);
        He && ({ texture: pe, layer: we } = He), J && (He ? Ie : Ne).add(Ae.s);
      }
      const [ge, Ye] = ml(Ae, Qe.w, Qe.h), [Ze, tt] = Qe === W ? [ge, Ye] : ml(Ae, W.w, W.h), Ce = gt[ze ? 0 : 1][Math.max(0, be)] ??= /* @__PURE__ */ new Map();
      let Fe = Ce.get(pe);
      Fe || Ce.set(pe, Fe = []), Fe.push(
        Qe.x * De,
        (Qe.y - et) * De,
        Qe.w * De,
        Qe.h * De,
        W.x * De,
        (W.y - Ge) * De,
        W.w * De,
        W.h * De,
        ge,
        Ye,
        Ze,
        tt,
        we,
        (be < 0 ? 3 : 5) * De,
        be,
        ze,
        lt[0],
        lt[1],
        lt[2],
        Math.min(Qe.shown ?? Qe.h, Qe.h) * De,
        Math.min(W.shown ?? W.h, W.h) * De
      ), Ot++;
    };
    for (const { index: Ae, a: nt, b: lt, fade: Qe } of Le) {
      const W = Je[Ae], be = u.has(W.s) ? [0, 0, 0] : t.colour(W);
      if (!be) {
        Me.add(W.s);
        continue;
      }
      const ze = vs(rt, W);
      if (Ht(W, W, be, nt, lt, ze.length ? 0 : -1, Qe), !ze.length) continue;
      const ie = Fi(rt, ze.length, nt), pe = nt === lt ? ie : Fi(rt, ze.length, lt);
      ze.forEach((we, J) => Ht(we, W, be, ie[J], pe[J], J + 1, Qe));
    }
    for (const Ae of gt) Ae.reverse();
    const Q = new Float32Array(Ot * Go);
    let ce = 0;
    for (const Ae of gt.flat())
      for (const nt of Ae?.values() ?? [])
        Q.set(nt, ce), ce += nt.length;
    const Pe = gt.map(
      (Ae) => Ae.filter(Boolean).map(
        (nt) => [...nt].map(([lt, Qe]) => ({ texture: lt, floats: Qe.length }))
      )
    );
    return { data: Q, passes: Pe };
  }
  function Xe({ passes: Le }) {
    let Je = 0;
    for (const rt of Le)
      for (const et of rt) {
        rt.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, hm * Te), Be(Je, et.reduce((Ge, { floats: De }) => Ge + De, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(z, 0);
        for (const { texture: Ge, floats: De } of et)
          a.bindTexture(i, Ge), a.uniform1f(N, v.includes(Ge) ? Dr : H.SIDE), Be(Je, De), Je += De;
      }
  }
  function Be(Le, Je) {
    let rt = Le * 4;
    Di.forEach((et, Ge) => {
      a.vertexAttribPointer(Ge, et, a.FLOAT, !1, Go * 4, rt), rt += et * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Je / Go);
  }
  const $e = a.createBuffer();
  let ot = null;
  function at(Le, Je, rt, { width: et, top: Ge, vh: De }) {
    if (w) return;
    const gt = window.devicePixelRatio || 1;
    r.hidden = !1, ue(et, Math.max(ae, De), gt), (Ge < re || Ge + De > re + ae) && (re = Ge < re ? Ge : Ge + De - ae, r.style.transform = "translateY(" + re + "px)"), Z(), ye = !0, a.bindBuffer(a.ARRAY_BUFFER, $e), (ot?.near !== Le.near || he) && (ot = { near: Le.near, set: Ke(Le.near, Le.items, Le.look, ...Le.down) }, a.bufferData(a.ARRAY_BUFFER, ot.set.data, a.STATIC_DRAW), H.pin(Ie)), a.uniform1f(M, (Je[0] + Ge - re) * gt), a.uniform1f(T, (Je[1] + Ge - re) * gt), a.uniform1f(P, rt), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((re + ae - Ge - De) * gt), r.width, Math.ceil(De * gt) + 1), Xe(ot.set), a.disable(a.SCISSOR_TEST);
  }
  function vt() {
    ot = null, H.pin(/* @__PURE__ */ new Set()), a.uniform1f(M, 0), a.uniform1f(P, 0), ye = !0;
  }
  function yt() {
    w = !0, clearTimeout(G), cancelAnimationFrame(X), j.length = 0, u.clear(), H.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (yt(), t.lost());
  }), e.prepend(r), {
    paint: Oe,
    glide: at,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: vt,
    /** Whether a photograph's picture is here to draw. */
    has: (Le) => u.has(Le),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: H.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Le) => Ie.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => d.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, F ? oe() : L();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ye = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return he && (ye = !0), he;
    },
    destroy() {
      yt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const $t = 8, Jr = 18, Ir = 5, mo = 24, _m = 3, wm = 1200, ym = 400, xm = 40, km = 380, ji = 50, Sm = 16, Eu = (e, t, r) => e + (t - e) * r;
function Vo(e, t, r, a, s = () => 0) {
  return Hl(e, t, r, a).map(({ rest: o, open: l }, i) => {
    const c = Eu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const Pa = ([e, t, r], a = 1) => `rgb(${e * 255} ${t * 255} ${r * 255} / ${a})`, Bi = /* @__PURE__ */ new Map();
function Mm(e, t) {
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
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = Pa(o, p), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Pa(s, s[3]), i.fill(), Bi.set(r, a), a;
}
function Em(e, t) {
  const r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let s = [];
  const o = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  let c = 0;
  function u(h) {
    h && o.add(h), c ||= requestAnimationFrame((y) => {
      c = 0;
      for (const P of l) P.draw(y);
      const M = performance.now() + _m, T = [...o].map((P) => ({ one: P, near: t(P.el) }));
      T.sort((P, z) => Number(z.near) - Number(P.near));
      for (const { one: P, near: z } of T) {
        if (!z && performance.now() > M) break;
        o.delete(P), P.draw(y);
      }
      (o.size || l.size) && u();
    });
  }
  async function d(h, y, M = !1) {
    const T = new AbortController();
    let P = null, z = null;
    if (M) {
      if (z = new Image(), z.fetchPriority = "low", z.src = e(h), z.complete && z.naturalWidth) {
        p(h, z);
        return;
      }
      T.signal.addEventListener("abort", () => z.removeAttribute("src"));
    }
    a.set(h, { halt: T, decks: y });
    try {
      if (z)
        await z.decode(), P = z;
      else {
        const N = await fetch(e(h), { priority: "low", signal: T.signal });
        N.ok && (P = await createImageBitmap(await N.blob()));
      }
    } catch {
    }
    if (!T.signal.aborted) {
      a.delete(h), v(), P && p(h, P);
      for (const N of y) N.came(h);
    }
  }
  function p(h, y) {
    r.set(h, y), r.size > wm && r.delete(r.keys().next().value);
  }
  function v() {
    for (; s.length && a.size < xm; ) {
      const h = s.shift();
      !g(h) && !a.has(h) && d(h, /* @__PURE__ */ new Set());
    }
  }
  function g(h) {
    const y = r.get(h);
    return y ? (r.delete(h), r.set(h, y), !0) : !1;
  }
  function S(h, y, M) {
    return g(h) ? !0 : (a.has(h) ? a.get(h).decks.add(y) : d(h, /* @__PURE__ */ new Set([y]), M), r.has(h));
  }
  function w() {
    const h = document.createElement("canvas");
    h.className = "deck", h.setAttribute("aria-hidden", "true"), h.hidden = !0;
    const y = h.getContext("2d", { willReadFrequently: !0 }), M = /* @__PURE__ */ new Set();
    let T = null, P = !1, z = 0, N = 0, U = [], H = [];
    const j = { el: h, came: A, draw: F };
    function A(L) {
      M.delete(L), M.size || u(j);
    }
    function F(L, oe = !1) {
      if (!T) return;
      const { frames: te, w: ee, h: X, look: xe, tint: fe } = T;
      let ve = !1;
      H = te.map((ke, Z) => {
        const ue = Math.min(1, Math.max(0, (L - N - ji - (Z + 1) * Sm) / km));
        return ve ||= ue < 1 && U[Z] !== z, Eu(U[Z] ?? 0, z, 1 - (1 - ue) ** 3);
      }), ve ? l.add(j) : l.delete(j);
      const re = window.devicePixelRatio || 1, ae = Vo(xe, te.length, ee, X, () => 1), Se = Math.ceil($t - ae[ae.length - 1].y), Te = Math.round((ee + $t * 2) * re), ye = Math.round((Se + Jr) * re);
      (h.width !== Te || h.height !== ye) && (h.width = Te, h.height = ye, h.style.width = ee + $t * 2 + "px", h.style.height = Se + Jr + "px", h.style.top = -Se + "px", h.style.left = -$t + "px");
      const Me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ne = P ? getComputedStyle(h).getPropertyValue("--accent") : "";
      y.setTransform(1, 0, 0, 1, 0, 0), y.clearRect(0, 0, Te, ye), y.setTransform(re, 0, 0, re, $t * re, Se * re);
      const Ie = Vo(xe, te.length, ee, X, (ke) => H[ke]);
      for (let ke = Ie.length - 1; ke >= 0; ke--)
        D(Ie[ke], te[ke], fe, ke + 1, Me, re, Ne, oe);
      if (oe) return;
      const he = y.createLinearGradient(0, Ir - 1, 0, Jr);
      he.addColorStop(0, "rgb(0 0 0 / 0)"), he.addColorStop(1, "rgb(0 0 0 / 1)"), y.globalCompositeOperation = "destination-out", y.fillStyle = he, y.fillRect(-$t, Ir - 1, ee + $t * 2, Jr), y.globalCompositeOperation = "source-over";
    }
    function D({ x: L, y: oe, w: te, h: ee }, X, xe, fe, ve, re, ae, Se) {
      const { shine: Te, dim: ye, rim: Me } = Wl[ve];
      if (Se) {
        const Oe = (Ke, Xe) => {
          y.beginPath(), y.roundRect(L - Ke, oe - Ke, te + Ke * 2, Jr - oe + Ir * 2, Ir + Ke), y.fillStyle = Xe, y.fill();
        };
        Oe(1, Pa(Me, Me[3])), Oe(0, Pa(xe.map((Ke) => Ke * (1 - ye * fe))));
        return;
      }
      const Ne = Mm(ve, re), Ie = Math.min(mo, te / 2 + $t) * re, he = Math.min(ee, Jr - oe), ke = (Oe, Ke, Xe, Be, $e) => y.drawImage(Ne, Oe, 0, Ke, $e * re, Xe, oe - $t, Be, $e);
      ke(0, Ie, L - $t, Ie / re, $t + he), ke(mo * re, re, L - $t + Ie / re, te + $t * 2 - Ie * 2 / re, $t + 1), ke(Ne.width - Ie, Ie, L + te + $t - Ie / re, Ie / re, $t + he);
      const Z = (Oe = 0) => y.roundRect(L, oe + Oe, te, he + Ir, [Ir, Ir, 0, 0]);
      y.save(), y.beginPath(), Z(), y.fillStyle = Pa(xe), y.fill(), y.clip();
      const ue = r.get(X.s);
      if (ue) {
        const [Oe, Ke] = ml({ w: ue.width, h: ue.height }, te, ee), [Xe, Be] = [ue.width * Oe, ue.height * Ke], [$e, ot] = [(ue.width - Xe) / 2, (ue.height - Be) / 2];
        y.drawImage(ue, $e, ot, Xe, Be * he / ee, L, oe, te, he);
      }
      y.globalAlpha = ae ? 0.5 : ye * fe, y.fillStyle = ae || "#000", y.fillRect(L, oe, te, he), Te && (y.beginPath(), Z(), Z(1), y.globalAlpha = Te, y.fillStyle = "#fff", y.fill("evenodd")), y.restore();
    }
    function G() {
      for (const L of M) {
        const oe = a.get(L);
        oe && (oe.decks.delete(j), !oe.decks.size && (oe.halt.abort(), a.delete(L)));
      }
      M.clear();
    }
    return {
      el: h,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `urgent` is
       * for one in the window. */
      show(L, oe, te, ee, X, xe = !1) {
        G(), T = { frames: L, w: oe, h: te, look: ee, tint: X ?? [0.12, 0.12, 0.14] }, h.hidden = !1, i.add(j), [z, N, U] = [0, 0, L.map(() => 0)];
        for (const { s: fe } of L)
          S(fe, j, xe) || M.add(fe);
        F(performance.now(), M.size > 0);
      },
      /** The cover is another size. */
      resize(L, oe) {
        T && (Object.assign(T, { w: L, h: oe }), F(performance.now()));
      },
      hide() {
        T && (G(), T = null, P = !1, h.hidden = !0, i.delete(j), o.delete(j), l.delete(j));
      },
      /** Pointed at, or not any more. */
      open(L) {
        !T || z === Number(L) || ([U, z, N] = [H, Number(L), performance.now()], L || (N -= ji), l.add(j), u(j));
      },
      /** Selected, or not any more. */
      wash(L) {
        P !== L && (P = L, T && u(j));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!T) return /* @__PURE__ */ new Map();
        const L = Vo(T.look, T.frames.length, T.w, T.h, (oe) => H[oe]);
        return new Map(T.frames.map(({ id: oe }, te) => [oe, L[te]]));
      }
    };
  }
  return {
    create: w,
    /** Fetch the pictures of decks that are coming, the nearest first, and no longer those that
     * were coming the last time and are not now. */
    ahead(h) {
      const y = new Set(h.slice(0, ym));
      for (const [M, { halt: T, decks: P }] of a)
        P.size || y.has(M) || (T.abort(), a.delete(M));
      s = [...y], v();
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(h) {
      return new Promise((y) => {
        const M = new Set(h), T = {
          came(P) {
            M.delete(P), M.size || y();
          }
        };
        for (const P of h) S(P, T, !0) && M.delete(P);
        M.size || y();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const h of i) u(h);
    },
    destroy() {
      cancelAnimationFrame(c), s = [];
      for (const { halt: h } of a.values()) h.abort();
      a.clear(), r.clear();
    }
  };
}
const Tm = 1.35, Am = 1.55, Rm = 1.1, Pm = 25, zm = 15;
function Cm({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? Pm : zm, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: p };
}
function qi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = Yl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? Am : Tm));
  return r ? l.find((i) => s(r(i), r(e)) >= Rm) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Hi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Om(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Lm({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Nm(e, t, r, a) {
  const s = (w, h) => {
    const y = w.rows[h];
    return Mr(y, w.items, w.width, w.look).map(({ index: M, x: T, w: P, dy: z }) => ({
      index: M,
      x: T,
      y: y.top + z,
      w: P,
      h: y.height - z,
      top: y.top
    }));
  }, o = wn(e.rows, ...r), l = wn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Dm(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), p = [], v = ({ x: w, w: h }) => w + h <= 0 || w >= e.width, g = (w, [h, y]) => w.top + w.height >= h && w.top <= y;
  for (const [w, h] of u) {
    if (!g(e.rows[w], r) && !g(t.rows[h], a)) continue;
    const y = s(e, w), M = s(t, h), T = Math.max(y[0].index, M[0].index), P = Math.min(y[y.length - 1].index, M[M.length - 1].index), z = (N, U) => N[U - N[0].index];
    for (const N of y) {
      const { index: U } = N, H = U >= T && U <= P, j = U < T ? T : P, A = H ? z(M, U) : Yi(N, z(y, j), z(M, j));
      p.push({ index: U, a: N, b: A, only: H ? 0 : -1, fade: H || v(A) ? 0 : -1 });
    }
    for (const N of M) {
      const { index: U } = N;
      if (U >= T && U <= P) continue;
      const H = U < T ? T : P, j = Yi(N, z(M, H), z(y, H));
      p.push({ index: U, a: j, b: N, only: 1, fade: v(j) ? 0 : 1 });
    }
  }
  const S = (w, h, y, M, T) => {
    const [P, z] = bo(w.rows, i, c);
    for (let N = P; N <= z; N++) {
      if (M.has(N) || !g(w.rows[N], y)) continue;
      const U = Fm(w, h, M, N);
      for (const H of s(w, N)) {
        const j = U(H);
        p.push({ index: H.index, a: T < 0 ? H : j, b: T < 0 ? j : H, only: T, fade: T });
      }
    }
  };
  return S(e, t, r, u, -1), S(t, e, a, d, 1), p;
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
function Im(e, t, r) {
  let [a] = bo(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Dm(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = bo(e, r, a), [c, u] = bo(t, r, a), d = [];
  for (let g = l, S = c; g <= i && S <= u; ) {
    const w = Math.min(e[g].to, t[S].to) - Math.max(e[g].from, t[S].from), h = Math.abs(e[g].top + e[g].height / 2 - s);
    w > 0 && d.push({ i: g, j: S, worth: w / (1 + 2 * h / o) }), e[g].to < t[S].to ? g++ : S++;
  }
  d.sort((g, S) => S.worth - g.worth);
  const p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: g, j: S } of d)
    p.has(g) || v.has(S) || (p.set(g, S), v.set(S, g));
  return { ofA: p, ofB: v };
}
function Yi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Fm(e, t, r, a) {
  const s = t.size / e.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = a + v; e.rows[g] && Math.abs(g - a) < 12; g += v)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + p - i, top: v.top + p - i });
}
const Ui = 2500, jm = 6e4, Bm = 1500, Wi = 2, qm = 200, Ki = 0.5, Hm = 2, Ym = 2, Um = 3e3, Wm = 4, Gi = 1, Xo = 2, Vi = 4, Km = 3e7, Us = 1.2, Ws = 110, Gm = 40, Vm = 2200, Xi = 120, Xm = 450, Zm = 4, Jm = 80, Zi = 150, Qm = 900, $m = 4, e0 = 400, Ji = 4, Qi = 1, t0 = 200, Vt = /* @__PURE__ */ new WeakMap();
function n0(e) {
  return Vt.get(e).photo.getBoundingClientRect();
}
function r0(e) {
  const { cards: t, photo: r, deck: a } = Vt.get(e), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function a0(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = Em(bi, (_) => J.has(Number(_.parentElement?.dataset.index)));
  let v = 0, g = r.look ?? "plain", S = g, w = r.order ?? null, h = r.beside ?? !1, y = r.tall ?? qa, M = Ra(y), T = 0, P = null, z = null, N = null, U = null, H = !1, j = !1, A = 0, F = 0, D = 0, G = r.onState || (() => {
  }), L = !0, oe = 0, te = !1, ee = !1, X = null, xe = !1;
  function fe(_) {
    if (A <= 0) return;
    const E = s.length, O = Re ? Re.began : M;
    if (v = $s(s, a, v, A, _, g, w, h, O), s.length > E) {
      const I = s[s.length - 1];
      T = I.top + I.height + tn;
      for (const V of s.slice(E)) o.push(...Ho(V, a, A, g));
    }
    re();
  }
  function ve() {
    if (z === null || H || A <= 0 || v >= z) return 0;
    const _ = s.length ? v / s.length : Math.max(1, A / M), E = s.length ? T / s.length : M + tn, O = Math.round((z - v) / _ * E);
    return Math.max(0, Math.min(O, Km - T));
  }
  function re() {
    e.style.height = T + ve() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function ae() {
    return window.scrollY - e.offsetTop;
  }
  function Se(_) {
    for (const V of [c, i])
      for (let b = V.length - 1; b >= 0; b--)
        if (V[b].classList.contains("stacked") === _) return V.splice(b, 1)[0];
    const E = document.createElement("div");
    E.className = _ ? "tile stacked" : "tile", E.tabIndex = -1;
    const O = document.createElement("div");
    O.className = "tile-photo";
    const I = document.createElement("img");
    return I.decoding = "async", I.draggable = !1, I.addEventListener("load", () => {
      Vt.get(E).thumbed = !0, ot(E);
    }), I.addEventListener("error", () => E.classList.add("missing")), O.appendChild(I), E.appendChild(O), Vt.set(E, { img: I, photo: O, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(E), E;
  }
  function Te(_, E, O = !1) {
    const I = Vt.get(E);
    for (const V of [I.img, ...I.cards.map((b) => b.firstChild)])
      V.complete || V.removeAttribute("src");
    if ($e(I), I.deck?.hide(), I.asked = I.thumbed = !1, E.classList.remove("loaded", "missing", "error", "found"), I.photo.style.backgroundImage = "", l.delete(_), we.delete(_), I.kept = O && !E.contains(document.activeElement), I.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function ye(_) {
    const E = Vt.get(_);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((I) => I.firstChild.complete) && _.classList.add("dealt");
  }
  function Me(_, E) {
    const O = Vt.get(_);
    for (!d && !O.deck && (O.deck = p.create(), _.insertBefore(O.deck.el, O.photo)); d && O.cards.length < E; ) {
      const I = document.createElement("div");
      I.className = "print", I.hidden = !0;
      const V = document.createElement("img");
      V.decoding = "async", V.draggable = !1, V.fetchPriority = "low", V.addEventListener("load", () => {
        I.classList.add("in"), ye(_);
      }), V.addEventListener("error", () => ye(_)), I.appendChild(V), _.insertBefore(I, _.firstChild), I.style.setProperty("--deep", String(O.cards.length + 1)), O.cards.push(I);
    }
    O.tally || (O.tally = document.createElement("span"), O.tally.className = "tally-chip", O.tally.textContent = "0", O.photo.appendChild(O.tally));
  }
  function Ne(_, E, O, I, V, b) {
    const C = Vt.get(_);
    O.length && Me(_, O.length), _.classList.remove("dealt"), C.frames = d ? O : [], C.w = I, C.h = V, !d && O.length && C.deck.show(O, I, V, g, ce(E), b);
    for (const K of C.cards)
      K.hidden || (K.hidden = !0, K.className = "print");
    C.tally && (C.tally.firstChild.data = String(E.n));
  }
  function Ie(_, E) {
    const O = Hl(g, _.frames.length, _.w, _.h);
    _.frames.forEach((I, V) => {
      const b = _.cards[V];
      b.dataset.id = String(I.id), b.className = E ? "print" : "print prompt", b.style.setProperty("--rest", Le(O[V].rest)), b.style.setProperty("--open", Le(O[V].open)), b.hidden = !1, b.firstChild.src = bi(I.s);
    });
  }
  const he = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new Map();
  let Z = 0;
  const ue = (_, E) => r.sharp && !he.has(_.s) && gg(_, E.w, E.h, devicePixelRatio);
  function Oe(_ = ae(), E = window.innerHeight) {
    if (!r.sharp || !L || Re || d && De >= Us) return;
    const O = d ? 0 : Math.min(E, De * Zi) * (te ? -1 : 1), I = [];
    for (const [V, b] of l) {
      const C = Vt.get(b), K = a[V];
      if (!C.edge && !ue(K, C)) continue;
      const _e = C.y + C.h / 2 - _ - E / 2, Ee = Math.abs(_e - O) - C.h / 2, st = Math.max(C.w, C.h) * devicePixelRatio;
      C.edge && Ee > E * 2 ? ($e(C), ot(b)) : $r(st) > C.edge && Ee < E && I.push({ el: b, item: K, away: Ee, long: st });
    }
    I.sort((V, b) => V.away - b.away);
    for (const { el: V, item: b, long: C } of I.slice(0, Zm - Z)) Ke(V, b.s, C);
  }
  async function Ke(_, E, O) {
    const I = Vt.get(_), V = new Image();
    Be(I), I.coming = V;
    const b = new Promise((C, K) => I.halt = K);
    I.edge = $r(O), V.alt = "", V.draggable = !1, V.src = ho(E, O), Z++;
    try {
      const C = V.decode().catch((K) => {
        if (I.coming !== V || gn || I.edge === $r(1 / 0)) throw K;
        return I.edge = $r(1 / 0), V.src = ho(E), V.decode();
      });
      await Promise.race([C, b]), I.coming === V && Xe(I, E, V);
    } catch {
      I.coming === V && (I.coming = null, I.sharp || (I.edge = 0, he.add(E)));
    }
    ot(_), Z--, Oe(gt.top, gt.vh);
  }
  function Xe(_, E, O) {
    _.sharp?.remove(), _.sharp = O, _.coming = null, _.img.after(O), ke.delete(E), ke.set(E, { img: O, edge: _.edge }), ke.size > Jm && ke.delete(ke.keys().next().value);
  }
  function Be(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function $e(_) {
    _.sharp?.remove(), Be(_), _.sharp = null, _.edge = 0;
  }
  function ot(_) {
    const E = Vt.get(_), O = a[Number(_.dataset.index)];
    if (!O || !E.thumbed) return;
    const I = !E.sharp && _.classList.contains("backed") && d?.clear(O.s) && ue(O, E);
    _.classList.toggle("loaded", !I);
  }
  let at = null, vt = 0;
  function yt(_, E) {
    if (!d) return;
    const O = De === 0;
    if (clearTimeout(vt), O || (vt = setTimeout(() => {
      !L || Re || (De = 0, yt(ae(), window.innerHeight));
    }, Ws)), at && at.tall === M && at.still === O && at.count === s.length && Math.abs(at.top - _) < E / 4) return;
    at = { top: _, tall: M, still: O, count: s.length };
    const V = te ? -1 : 1, b = _ + E / 2 + De * Zi * V, [C, K] = te ? [Ji, Qi] : [Qi, Ji], _e = wn(s, b - E * (0.5 + C), b + E * (0.5 + K));
    if (!_e) return d.want([]);
    const Ee = [];
    for (let ct = _e[0]; ct <= _e[1]; ct++) {
      const wt = s[ct], ut = (wt.top + wt.height / 2 - b) * V;
      Ee.push({ row: wt, away: ut < 0 ? -ut * 2 : ut });
    }
    Ee.sort((ct, wt) => ct.away - wt.away);
    const st = [];
    for (const { row: ct } of Ee)
      for (const { index: wt, w: ut } of Mr(ct, a, A, g))
        (bl(Math.max(ut, ct.height) * devicePixelRatio) || O && st.length < t0) && st.push(a[wt].s);
    d.want(st);
  }
  const Le = ({ y: _, s: E }) => `translateY(${_.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Je = 0;
  function rt(_ = ae()) {
    if (clearTimeout(Je), Je = 0, g === "plain" || !L || !d) return;
    const E = window.innerHeight, O = _ - E / 2, I = wn(s, O, O + E * 2);
    if (I)
      for (let V = s[I[0]].from; V < s[I[1]].to; V++) {
        const b = Vt.get(l.get(V));
        if (!b || b.asked || (b.asked = !0, !b.frames.length)) continue;
        const C = l.get(V).classList.contains("backed");
        Ie(b, De === 0 && !b.kept && !C && J.has(V));
      }
  }
  let et = 0, Ge = 0, De = 0, gt = { top: 0, vh: window.innerHeight };
  function Ot({ top: _, vh: E }) {
    De < Us ? (rt(_), Oe(_, E)) : (d || Oe(_, E), clearTimeout(Je), Je = setTimeout(() => {
      De = 0, rt(), Oe();
    }, Ws));
  }
  function Ht(_, E, O, I, V, b) {
    let C = l.get(_);
    const K = a[_];
    if (we.delete(_)) {
      const _e = Vt.get(C);
      _e.w = I, _e.h = V, _e.deck?.resize(I, V), C.classList.contains("loaded") || u.push(_);
    }
    if (!C) {
      const _e = vs(g, K);
      C = Se(_e.length > 0), C.dataset.index = String(_);
      const Ee = Vt.get(C).img;
      Ne(C, K, _e, I, V, b), Ee.fetchPriority = b ? "high" : "low", C.classList.remove("loaded", "missing"), Ee.src = Ma(K.s), Ee.complete && Ee.naturalWidth && (Vt.get(C).thumbed = !0, C.classList.add("loaded"));
      const st = d?.has(K.s) ?? !1;
      C.classList.toggle("backed", st);
      const ct = ue(K, Vt.get(C)) ? ke.get(K.s) : null;
      ct && !ct.img.isConnected && ct.edge >= $r(Math.max(I, V) * devicePixelRatio) && (Vt.get(C).edge = ct.edge, Xe(Vt.get(C), K.s, ct.img)), st || u.push(_), r.fill && r.fill(C, K), Q(C), C.isConnected || e.appendChild(C), l.set(_, C);
    }
    Vt.get(C).y = O, C.style.width = I + "px", C.style.height = V + "px", C.style.transform = "translate(" + E + "px," + O + "px)";
  }
  function Q(_) {
    Vt.get(_).deck?.wash(_.dataset.selected === "on" && e.classList.contains("selecting"));
  }
  function ce(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function Pe(_, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (Vt.get(_).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function Ae() {
    D = 0;
    const _ = performance.now() + Wm, E = [];
    for (const I of u) {
      const V = l.get(I);
      V && !V.classList.contains("loaded") && E.push(I);
    }
    E.sort((I, V) => Number(J.has(V)) - Number(J.has(I)));
    let O = 0;
    for (; O < E.length && performance.now() < _; ) {
      const I = E[O++];
      Pe(l.get(I), a[I]);
    }
    u.length = 0;
    for (const I of E.slice(O)) u.push(I);
    u.length && (D = requestAnimationFrame(Ae));
  }
  const nt = /* @__PURE__ */ new Map(), lt = [];
  let Qe = "";
  function W(_, E) {
    const O = o.length ? wn(o, _ - E, _ + E * 2) : null, I = O ? O.join() : "";
    if (I !== Qe) {
      Qe = I;
      for (const [V, b] of nt)
        O && V >= O[0] && V <= O[1] || (nt.delete(V), b.remove(), lt.push(b));
      for (let V = O?.[0] ?? 0; O && V <= O[1]; V++) {
        if (nt.has(V)) continue;
        const b = o[V], C = lt.pop() ?? r.makeHead();
        C.dataset.head = String(V), be(C, b), e.appendChild(C), nt.set(V, C);
      }
    }
  }
  function be(_, E) {
    _.style.width = E.w + "px", _.style.height = E.height + "px", _.style.transform = "translate(" + E.x + "px," + E.top + "px)", r.fillHead(_, E, ie(E.at));
  }
  function ze() {
    for (const _ of nt.values())
      _.remove(), lt.push(_);
    nt.clear(), o.length = 0, Qe = "";
  }
  function ie(_) {
    const E = xr(a, _, w);
    let O = _ + 1;
    for (; O < a.length && xr(a, O, w) === E; ) O++;
    return a.slice(_, O);
  }
  let pe = 0;
  const we = /* @__PURE__ */ new Set(), J = /* @__PURE__ */ new Set();
  let ge = 0, Ye = 0;
  function Ze(_, E, O) {
    cancelAnimationFrame(ge), ge = 0;
    const I = O ? 1 / 0 : performance.now() + Ym, V = s[_[0]].from, b = s[_[1]].to, C = [];
    for (const bt of l.keys()) (bt < V || bt >= b) && C.push(bt);
    const K = [];
    for (let bt = _[0]; bt <= _[1]; bt++) K.push(bt);
    const _e = window.innerHeight, Ee = (bt) => bt.top < E + _e && bt.top + bt.height > E, st = (bt) => Ee(bt) ? 0 : bt.top < E === te ? 1 : 2;
    K.sort((bt, Dt) => st(s[bt]) - st(s[Dt]) || (te ? Dt - bt : bt - Dt)), J.clear();
    for (const bt of K) {
      if (!Ee(s[bt])) break;
      for (let Dt = s[bt].from; Dt < s[bt].to; Dt++) J.add(Dt);
    }
    let ct = !1, wt = 0;
    const ut = !it(E, _e);
    for (const bt of K) {
      const Dt = s[bt];
      if (!(!we.size && l.has(Dt.from) && l.has(Dt.to - 1))) {
        if (!(ut && Ee(Dt)) && I < 1 / 0 && (ct = wt++ >= Hm || performance.now() > I))
          break;
        for (let vn = Dt.from; vn < Dt.to && C.length; vn++) {
          const Yt = C.pop();
          Te(Yt, l.get(Yt), !0);
        }
        tt(Dt, Ee(Dt));
      }
    }
    for (const bt of c) bt.remove();
    for (i.push(...c.splice(0)); C.length && !(ct ||= performance.now() > I); ) {
      const bt = C.pop();
      Te(bt, l.get(bt));
    }
    ct && (ge = requestAnimationFrame(() => Ce())), u.length && !D && (D = requestAnimationFrame(Ae));
  }
  function tt(_, E) {
    for (const O of Mr(_, a, A, g))
      Ht(O.index, O.x, _.top + O.dy, O.w, _.height - O.dy, E);
  }
  function Ce(_ = !1) {
    if (!L || Re) return;
    const E = window.innerHeight, O = window.scrollY, I = O - e.offsetTop, V = performance.now();
    if (gt = { top: I, vh: E }, O !== et) {
      te = O > 0 && O < et;
      const Ee = Math.max(1, V - Ge);
      De += (Math.abs(O - et) / Ee - De) * (1 - Math.exp(-Ee / Gm)), et = oe = O, Ge = V;
    } else V - Ge >= Ws && (De = 0);
    d?.paint({
      rows: s,
      items: a,
      width: A,
      look: g,
      top: I,
      upward: te,
      vh: E,
      whole: T,
      between: (Ee, st) => wn(s, Ee, st)
    }), yt(I, E), W(I, E);
    const b = it(I, E), C = b ? Ki : te ? Xo : Gi, K = b ? Ki : te ? Gi : Xo, _e = wn(s, I - E * C, I + E * (1 + K));
    if (_e) {
      if (O !== pe && (pe = O, Bt = te ? Math.max(0, s[_e[0]].from - qm) : s[_e[0]].from), clearTimeout(Ye), !_ && De >= Us && b) {
        clearTimeout(Je), Ye = setTimeout(Ce, Ws);
        return;
      }
      Ze(_e, I, _), Ue(_e, E), Ot(gt);
    }
  }
  const Fe = /* @__PURE__ */ new Map();
  let He = -1;
  function Ue(_, E) {
    if (d || !r.readAhead || De < Us) return;
    const O = te ? -1 : 1, I = Math.min(De * Qm, E * $m), V = s[te ? _[0] : _[1]];
    for (let K = (te ? _[0] : _[1]) + O; s[K] && !(Math.abs(s[K].top - V.top) > I); K += O)
      for (let _e = s[K].from; _e < s[K].to; _e++) {
        const { s: Ee } = a[_e];
        if (Fe.has(Ee)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Ma(Ee), Fe.set(Ee, st);
      }
    for (const [K, _e] of Fe) {
      if (Fe.size <= e0) break;
      _e.complete || _e.removeAttribute("src"), Fe.delete(K);
    }
    const b = te ? _[0] : _[1];
    if (g === "plain" || b === He) return;
    He = b;
    const C = [];
    for (let K = te ? _[1] : _[0]; s[K] && !((s[K].top - V.top) * O > I); K += O)
      for (let _e = s[K].from; _e < s[K].to; _e++)
        l.has(_e) || C.push(...vs(g, a[_e]).map(({ s: Ee }) => Ee));
    p.ahead(C);
  }
  function it(_, E) {
    const O = d && wn(s, _, _ + E);
    if (!O) return !1;
    const I = s[O[0]].from, V = s[O[1]].to;
    let b = 0;
    for (let C = I; C < V; C++) d.has(a[C].s) || b++;
    return b <= (V - I) * 0.1;
  }
  function ft(_ = ae()) {
    return A <= 0 || !L ? !1 : T - (_ + window.innerHeight) < Ui;
  }
  function ht() {
    return r.readAhead && L && A > 0 && !H && a.length < jm;
  }
  function dt() {
    ht() ? xt(!0) : d ? d.load() : Nt();
  }
  function Nt() {
    for (let _ = 0; _ < Wi; _++) bn();
  }
  let Ft = Promise.resolve();
  function xt(_ = !1) {
    return j || H || xe || (j = !0, Ft = Gt(_)), Ft;
  }
  function Wt(_) {
    typeof _.stacks == "number" ? (z = _.stacks, N = typeof _.total == "number" ? _.total : null, U = _.stacked ?? null) : typeof _.total == "number" && (z = _.total);
  }
  function me(_, E) {
    for (const O of _.photos) a.push(O);
    P = _.next, H = P === null, Wt(_), fe(H), d?.spoil(), Ce(), d?.load(), G({ loading: !E, count: a.length, exhausted: H, total: z, tiles: N, stacked: U });
  }
  async function je() {
    const _ = F, E = X;
    let O = !1;
    G({ loading: !0, exhausted: !1 });
    try {
      const I = await r.fetchPage(null);
      if (_ !== F) return;
      const V = [];
      $s(V, I.photos, 0, A, I.next === null, g, E.order, E.beside, M);
      const b = V.findIndex((K) => K.top > window.innerHeight - e.offsetTop), C = I.photos.slice(0, V[b < 0 ? V.length - 1 : b]?.to ?? 0);
      if (await Ve(C, E.pictures), _ !== F) return;
      _t(E.order, E.beside), me(I, !1);
    } catch (I) {
      if (O = !0, _ !== F) return;
      _t(E.order, E.beside), G({ error: String(I) });
    } finally {
      _ === F && (j = !1, G({ loading: !1, count: a.length, exhausted: H, total: z, tiles: N, stacked: U }), !O && !H && ft() ? xt() : O || dt());
    }
  }
  function Ve(_, E) {
    const O = _.filter(({ s: I }) => !d?.has(I)).map(({ s: I }) => {
      const V = new Image();
      return E.push(V), V.fetchPriority = "high", V.src = Ma(I), V.decode().catch(() => {
      });
    });
    return d || O.push(p.ready(_.flatMap((I) => vs(g, I).map(({ s: V }) => V)))), Promise.race([Promise.all(O), new Promise((I) => setTimeout(I, Bm))]);
  }
  function _t(_, E) {
    X = null, zr(), w = _, h = E;
    for (const [O, I] of Array.from(l)) Te(O, I);
    a.length = 0, s.length = 0, ze(), u.length = 0, v = 0, T = 0, _n = xn = null, P = null, z = null, N = null, U = null, H = !1, e.style.height = "0px", d?.spoil(), oe = 0, L && window.scrollTo(0, 0);
  }
  async function Gt(_) {
    const E = F;
    let O = !1;
    G({ loading: !_, count: a.length, exhausted: H, total: z, tiles: N, stacked: U });
    try {
      do {
        const I = await r.fetchPage(P);
        if (E !== F) return;
        me(I, _);
      } while (!H && ft());
    } catch (I) {
      O = !0, E === F && G({ error: String(I) });
    } finally {
      E === F && (j = !1, G({ loading: !1, count: a.length, exhausted: H, total: z, tiles: N, stacked: U }), O || dt());
    }
  }
  const Kt = /* @__PURE__ */ new Set();
  let jt = 0, Bt = 0;
  function mn(_) {
    for (let E = 0; E < a.length; E++) {
      Bt >= a.length && (Bt = 0);
      const O = _(a[Bt]);
      if (O) return O;
      Bt++;
    }
    return null;
  }
  const fr = () => mn(({ s: _ }) => Kt.has(_) || d?.has(_) ? null : _);
  function nr(_) {
    const E = /* @__PURE__ */ new Set(), O = ({ s: b }) => !E.has(b) && !d.asked(b), I = (b) => O(b) ? b.s : null, V = (b) => vs(g, b).find(O)?.s;
    for (const b of [I, V])
      for (let C; E.size < _ && (C = mn(b)); ) E.add(C);
    return [...E];
  }
  async function bn() {
    if (!r.readAhead || r.sparing || jt >= Wi) return;
    jt++;
    let _ = 0;
    for (let E; L && !j && _ < 3 && (E = fr()) !== null; ) {
      Kt.add(E);
      try {
        await (await fetch(Ma(E), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Kt.delete(E), await new Promise((O) => setTimeout(O, 1e3));
      }
    }
    jt--;
  }
  let an = 0;
  function Kn() {
    L && (oe = window.scrollY, !an && (an = requestAnimationFrame(() => {
      an = 0;
      const _ = ae();
      Ce(), qt && pa(), ft(_) && xt();
    })));
  }
  let _n = null;
  function hr() {
    const _ = wn(s, ae(), ae() + window.innerHeight), E = [];
    if (_)
      for (const O of s.slice(_[0], _[1] + 1))
        for (let I = O.from; I < O.to; I++)
          E.push({ id: a[I].id, at: I, offset: O.top - ae() });
    return E;
  }
  function Ur() {
    if (_n?.y === window.scrollY) return [_n.anchor];
    const _ = hr(), E = _.filter((O) => O.offset >= e.offsetTop);
    return E.length ? E : _;
  }
  function Pr(_, E = null) {
    zr(), xn = at = null;
    const O = E ?? hr(), I = !d && !_ && g === S;
    S = g;
    for (const [K, _e] of Array.from(l))
      I && !_e.classList.contains("backed") ? we.add(K) : Te(K, _e);
    s.length = 0, ze(), u.length = 0, v = 0, T = 0, d?.spoil();
    const V = O.find((K) => K.offset >= e.offsetTop) ?? O[0];
    let b = _n && _n.y === window.scrollY ? _n.anchor : V;
    if (_) {
      _();
      const K = new Map(a.flatMap((Ee, st) => (Ee.m ?? [Ee]).map((ct) => [ct.id, st]))), _e = O.filter((Ee) => K.has(Ee.id)).map((Ee) => ({ ...Ee, at: K.get(Ee.id), by: Math.abs(K.get(Ee.id) - Ee.at) }));
      b = _e.reduce((Ee, st) => st.by < Ee.by ? st : Ee, _e[0]);
    }
    fe(H);
    const C = b && s.find((K) => K.to > b.at);
    C && window.scrollY > 0 ? (window.scrollTo(0, C.top + e.offsetTop - b.offset), _n = { anchor: b, y: window.scrollY }) : _n = null, Ce(!0);
    for (const K of we) Te(K, l.get(K));
    r.laid?.(), ft() && xt();
  }
  let Re = null, xn = null;
  const Gn = () => L && d !== null && it(ae(), window.innerHeight);
  function Ha(_, E) {
    const O = _.rows.find((I) => I.to > E.at) ?? _.rows[_.rows.length - 1];
    return _.middle = E.at < 0 ? 0 : O.top + O.height / 2, _;
  }
  function Ya(_) {
    const E = -da(_), O = wn(_.rows, E, E + window.innerHeight) ?? [0, 0], { from: I } = _.rows[O[0]], { to: V } = _.rows[O[1]];
    return (b) => Im(Wr(b).rows, I, V);
  }
  function Wr(_) {
    let E = Re.views.get(_);
    if (E) return E;
    E = _ === Re.began ? { rows: s, packed: v } : { rows: [] }, E.packed ??= $s(E.rows, a, 0, A, H, g, w, h, _);
    const O = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: _, items: a, width: A, look: g, whole: O.top + O.height + tn }), Re.views.set(_, Ha(E, Re.anchor)), E;
  }
  function Rs() {
    const _ = window.scrollY;
    if (!Re && xn?.y === _) return xn.anchor;
    if (_ <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [O] = wn(s, ae() + E, ae() + E), I = (b) => Math.abs(b.x + b.w / 2 - A / 2), { index: V } = Mr(s[O], a, A, g).reduce((b, C) => I(C) < I(b) ? C : b);
    return { at: V, y: s[O].top + s[O].height / 2 - ae() };
  }
  function Ps(_) {
    const E = performance.now();
    if (!Re) {
      const O = Rs(), I = e.offsetTop;
      Re = {
        began: M,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: O,
        size: M,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: I,
        foot: document.documentElement.scrollHeight - I - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(zs)
      }, Re.a = Wr(M), clearTimeout(Ye), clearTimeout(Je), cancelAnimationFrame(ge);
    }
    Re.dragged = E - Re.since < Xi, Re.since = E, y = _, M = Ra(_);
  }
  const da = (_) => Lm({
    middle: _.middle,
    y: Re.anchor.y,
    whole: _.whole,
    head: Re.head,
    foot: H ? Re.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Ao(_) {
    const E = Re.dragged && _ - Re.since < Xi;
    let O = E ? y : M;
    if (Re.b && !E) {
      const { a: { size: I }, b: { size: V } } = Re;
      if (O > Math.min(I, V) && O < Math.max(I, V)) {
        const b = Ya(Re.a);
        O = Hi(b(M), b(I), b(V)) < 0.5 ? I : V;
      }
    }
    for (Object.assign(Re, Cm(Re, O, Math.min(40, _ - Re.then), E), { then: _ }); ; ) {
      if (!Re.b) {
        const { size: V, a: b } = Re;
        if (V === b.size) return 0;
        const C = V > b.size ? Math.max(V, O) : Math.min(V, O), K = qi(b.size, C, E ? Ya(b) : null);
        if (K === null) return 0;
        Re.b = Wr(K);
      }
      const I = Hi(Re.size, Re.a.size, Re.b.size);
      if (I > 0 && I < 1) return I;
      I >= 1 && (Re.a = Re.b), Re.b = null;
    }
  }
  function zs() {
    const _ = performance.now(), E = window.innerHeight, O = window.scrollY;
    if (Math.abs(O - Re.y) > E) {
      Re.anchor = Rs();
      for (const st of Re.views.values()) Ha(st, Re.anchor);
      Re.near = Re.ahead = null;
    } else O !== Re.y && (Re.anchor = { ...Re.anchor, y: Re.anchor.y - (O - Re.y) });
    Re.y = O;
    const I = Ao(_), { a: V } = Re, b = Re.b ?? V, C = [V, b].map(da), K = (st) => st?.a === V && st.b === b && st.spans.every(([ct, wt], ut) => -C[ut] >= ct && E - C[ut] <= wt);
    K(Re.near) ? Re.b && ha(E) : (Re.near = K(Re.ahead) ? Re.ahead : fa(V, b, E), Re.ahead = null, Ua(Re.near, E), va());
    const { near: _e } = Re, Ee = O - Re.head;
    e.classList.add("zooming"), d.glide(_e, C.map((st, ct) => st + _e.down[ct]), I, { width: A, top: Ee, vh: E }), Ka(C, I, Ee), !Re.b && Re.size === M && _ - Re.since > Xm ? ga() : Re.frame = requestAnimationFrame(zs);
  }
  function fa(_, E, O) {
    const I = O * 0.4, V = [_, E].map(da).map((K) => [-K - I, O - K + I]), b = Nm(_, E, V[0], V[1]), C = Wa(E, 1, b);
    return _ !== E && C.push(...Wa(_, 0, b)), { a: _, b: E, near: b, items: a, look: g, down: V.map(([K]) => K), spans: V, signs: C };
  }
  function Ua(_, E) {
    const [{ down: O }, I] = [_, E / 2 + E * 0.4], V = [];
    for (const { index: b, a: C, b: K } of _.near)
      bl(Math.max(C.w, C.h, K.w, K.h) * devicePixelRatio) && V.push({ s: a[b].s, away: Math.abs(K.y + K.h / 2 - O[1] - I) });
    at = null, d.want(V.sort((b, C) => b.away - C.away).map(({ s: b }) => b));
  }
  function ha(_) {
    if (Re.ahead) return;
    const { a: E, b: O } = Re, I = O.size > E.size ? 1 / 0 : 0;
    let V = !1;
    const b = Ya(O), C = qi(O.size, I, (K) => Re.views.has(K) ? b(K) : V ? I : (V = !0, b(K)));
    C !== null && !V && (Re.ahead = fa(O, Wr(C), _));
  }
  function va() {
    for (const { el: _ } of Re.signs) _.remove();
    Re.signs = Re.near.signs, e.append(...Re.signs.map(({ el: _ }) => _));
  }
  function Wa(_, E, O) {
    const I = /* @__PURE__ */ new Map();
    for (const _e of O)
      (E ? _e.only >= 0 : _e.only < 0) && I.set(_e.index, _e);
    const V = [];
    if (!I.size) return V;
    const b = Math.max(...I.keys()), C = Math.min(...I.keys()), K = _.rows.filter((_e) => _e.to > C && _e.from <= b);
    for (const _e of K.flatMap((Ee) => Ho(Ee, a, A, g))) {
      const Ee = I.get(_e.at);
      if (!Ee) continue;
      const st = r.makeHead();
      st.classList.add("adrift"), be(st, _e);
      const ct = E ? Ee.b : Ee.a;
      V.push({ el: st, box: Ee, right: _e.x - ct.x, down: _e.top - ct.top });
    }
    return V;
  }
  function Ka(_, E, O) {
    for (const { el: I, box: V, right: b, down: C } of Re.signs) {
      const K = V.a.top + _[0], _e = V.a.x + (V.b.x - V.a.x) * E + b, Ee = K + (V.b.top + _[1] - K) * E + C + O;
      I.style.transform = "translate(" + _e.toFixed(2) + "px," + Ee.toFixed(2) + "px)", V.only && (I.style.opacity = Om(V.only, E).toFixed(3));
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
    const { a: _, anchor: E } = Re, O = Math.round(Re.head - da(_));
    if (zr(), _.rows !== s) {
      for (const [I, V] of Array.from(l)) Te(I, V);
      ze(), u.length = 0, s.length = 0;
      for (const I of _.rows) {
        s.push(I);
        for (const V of Ho(I, a, A, g)) o.push(V);
      }
      v = _.packed, T = _.whole, fe(H);
    }
    if (_n = null, !L) {
      oe = O;
      return;
    }
    window.scrollY !== O && window.scrollTo(0, O), et = oe = window.scrollY, Ge = performance.now(), De = 0, xn = { anchor: E, y: window.scrollY }, Ce(), r.laid?.(), ft() && xt();
  }
  function Kr() {
    Re && (Re.a = Wr(M), ga());
  }
  async function Ro() {
    const _ = ++F;
    j = !0, G({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const K = wn(s, ae(), ae() + window.innerHeight * (1 + Xo));
      return K ? s[K[1]].to : 0;
    }, O = [], I = /* @__PURE__ */ new Map(), V = () => {
      if (!xe || window.scrollY <= 0) return O.length >= E();
      const K = Ur(), _e = K.filter((Ee) => I.has(Ee.id)).map((Ee) => I.get(Ee.id));
      return _e.length * 2 > K.length && O.length >= Math.max(..._e) + 2 * hr().length;
    };
    let b = null, C = !1;
    try {
      do {
        const _e = await r.fetchPage(b);
        if (_ !== F) return;
        for (const Ee of _e.photos) {
          if (xe) for (const st of Ee.m ?? [Ee]) I.set(st.id, O.length);
          O.push(Ee);
        }
        b = _e.next, Wt(_e);
      } while (b !== null && !V());
      const K = xe ? Ur() : null;
      xe = !1, j = !1, P = b, H = b === null, Pr(() => {
        a.length = 0;
        for (const _e of O) a.push(_e);
      }, K);
    } catch (K) {
      C = !0, _ === F && G({ error: String(K) });
    } finally {
      _ === F && (C && (j = !1), G({ loading: !1, count: a.length, exhausted: H, total: z, tiles: N, stacked: U }), C || dt());
    }
  }
  function Cs() {
    if (!L) return;
    const _ = e.clientWidth;
    _ === A || _ <= 0 || (A = _, Pr());
  }
  let Ga = !1, qt = null, Cr = 0, zn = null, Gr = !1;
  function Va(_, E) {
    const O = e.getBoundingClientRect();
    return { x: _ - O.left, y: E - O.top };
  }
  function Xa(_) {
    zn || (zn = document.createElement("div"), zn.className = "marquee", e.appendChild(zn)), zn.hidden = !1, zn.style.width = _.right - _.left + "px", zn.style.height = _.bottom - _.top + "px", zn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function pa() {
    if (!qt) return;
    const { x: _, y: E } = Va(qt.cx, qt.cy);
    if (!qt.live) {
      if (Math.abs(_ - qt.ax) < Vi && Math.abs(E - qt.ay) < Vi) return;
      qt.live = !0, r.sweepStart(qt.index === null ? null : a[qt.index], qt.index);
    }
    const O = {
      left: Math.min(qt.ax, _),
      right: Math.max(qt.ax, _),
      top: Math.min(qt.ay, E),
      bottom: Math.max(qt.ay, E)
    };
    Xa(O), r.sweepMove(Yo(s, a, A, O, g).map((I) => a[I]));
  }
  function Za(_) {
    if (Kr(), Gr = !1, !Ga || _.button !== 0 || _.shiftKey) return;
    const { x: E, y: O } = Va(_.clientX, _.clientY), V = Yo(s, a, A, { left: E, top: O, right: E, bottom: O }, g);
    qt = {
      ax: E,
      ay: O,
      cx: _.clientX,
      cy: _.clientY,
      index: V.length ? V[0] : null,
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
    const E = qt.live;
    qt = null, zn && (zn.hidden = !0), E && (Gr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Za);
  function Qa(_) {
    const E = _.target.closest(".tile");
    if (E || !d) return E;
    const { x: O, y: I } = Va(_.clientX, _.clientY), [V] = Yo(s, a, A, { left: O, top: I, right: O, bottom: I }, g);
    return V === void 0 ? null : (Ce(!0), l.get(V) ?? null);
  }
  function Os(_) {
    if (Gr) {
      Gr = !1;
      return;
    }
    const E = _.target.closest(".day");
    if (E) {
      r.head(o[Number(E.dataset.head)], _);
      return;
    }
    const O = Qa(_);
    if (!O || !e.contains(O)) return;
    const I = Number(O.dataset.index), V = a[I];
    V && r.activate && r.activate(V, _, O, I);
  }
  e.addEventListener("click", Os);
  let ma = null;
  const Po = matchMedia("(prefers-reduced-motion: reduce)");
  function Vr(_) {
    const E = Vt.get(_.target.closest(".tile"));
    for (const I of E?.cards ?? []) I.classList.remove("prompt");
    const O = _.type === "pointerover" && _.pointerType === "mouse" && !Po.matches ? E?.deck : null;
    O !== ma && (ma?.open(!1), O?.open(!0), ma = O);
  }
  e.addEventListener("pointerover", Vr), e.addEventListener("pointerleave", Vr);
  const Ls = new MutationObserver(p.redraw);
  Ls.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Ns(_) {
    const E = r.menu && Qa(_);
    if (!E) return;
    const O = Number(E.dataset.index);
    a[O] && r.menu(a[O], _, E, O);
  }
  e.addEventListener("contextmenu", Ns), window.addEventListener("scroll", Kn, { passive: !0 });
  let $a = 0;
  const es = new ResizeObserver(() => {
    clearTimeout($a), $a = setTimeout(Cs, 100);
  });
  es.observe(e);
  const Is = new IntersectionObserver(
    (_) => {
      L && _.some((E) => E.isIntersecting) && xt();
    },
    { rootMargin: "0px 0px " + Ui + "px 0px" }
  );
  Is.observe(t);
  let Ds = 3, Fs = 0;
  function ts() {
    !r.readAhead || r.sparing || Ds-- <= 0 || (at = null, d = bm(e, {
      next: (_) => L ? nr(_) : [],
      colour: ce,
      arrived: () => {
        d.freshen() && Ce();
      },
      idle: Nt,
      lost: () => {
        d = null, zr(), Pr(), dt(), Fs = setTimeout(() => {
          ts(), dt();
        }, Um);
      }
    }));
  }
  return A = e.clientWidth, xt(), ts(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, E = !1) {
      F++, xe = !1;
      for (const O of X?.pictures ?? []) O.complete || O.removeAttribute("src");
      if (r.readAhead && a.length) {
        X = { order: _, beside: E, pictures: [] }, j = !0, Ft = je();
        return;
      }
      j = !1, _t(_, E), Ce(), xt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const E = typeof _ == "number" ? _ : null;
      E !== z && (z = E, re(), G({ total: z }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, E] of nt) r.fillHead(E, o[_], ie(o[_].at));
      if (r.fill)
        for (const [_, E] of l)
          r.fill(E, a[_]), Q(E);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, E = y, O = w, I = h) {
      X && (Object.assign(X, { order: O, beside: I }), [O, I] = [w, h]);
      const V = _ === g && O === w && I === h;
      if (!(V && E === y)) {
        if (V && (Re || Gn())) {
          Ps(E);
          return;
        }
        g = _, y = E, M = Ra(E), w = O, h = I, A = e.clientWidth, Pr(), dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== L && (L = _, Kr(), clearTimeout(Je), _ && (window.scrollTo(0, oe), Cs(), Ce(!0), ee ? this.refresh() : ft() ? xt() : dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ee = !L, ee ? Promise.resolve() : (X ? this.reset(X.order, X.beside) : Ft = Ro(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return xe = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const E = (I) => I.id === _ || I.m?.some((V) => V.id === _);
      let O = 0;
      for (; ; ) {
        for (; O < a.length; O++) if (E(a[O])) return O;
        if (H) return -1;
        const I = a.length;
        if (await xt(), a.length === I) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      Re && (Kr(), Ce(!0));
      const E = l.get(_);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), Vm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (Kr(); _ >= v && !H; ) {
        const V = v;
        if (await xt(), v === V) break;
      }
      const E = s.find((V) => V.to > _);
      if (!E) return null;
      const O = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - O)), Ce(!0);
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
      const E = F, O = xr(a, _, w);
      let I = _;
      for (; I > 0 && xr(a, I - 1, w) === O; ) I--;
      for (; ; ) {
        const V = ie(I), b = a.length;
        if (H || I + V.length < b - ql) return { from: I, day: O, items: V };
        if (await xt(), E !== F || a.length === b) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, E) {
      return a.slice(Math.min(_, E), Math.max(_, E) + 1);
    },
    destroy() {
      F++, L = !1, e.removeEventListener("click", Os), e.removeEventListener("pointerover", Vr), e.removeEventListener("pointerleave", Vr), Ls.disconnect(), p.destroy(), e.removeEventListener("contextmenu", Ns), clearTimeout(Je), e.removeEventListener("pointerdown", Za), window.removeEventListener("pointermove", Ja), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), window.removeEventListener("scroll", Kn), es.disconnect(), Is.disconnect(), clearTimeout($a), clearTimeout(Ye), clearTimeout(Fs), cancelAnimationFrame(ge), cancelAnimationFrame(D), zr(), d?.destroy(), cancelAnimationFrame(Cr), zn?.remove();
    }
  };
}
var s0 = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function $i(e, t) {
  Mt(t, !0);
  let r = le(t, "key", 3, ""), a = le(t, "grouped", 3, ""), s = le(t, "total", 3, null), o = le(t, "triage", 3, !1), l = le(t, "look", 3, "plain"), i = le(t, "tall", 3, qa), c = le(t, "active", 3, !0), u = le(t, "dated", 3, null), d = le(t, "dates", 3, "above"), p = le(t, "excludedDirs", 19, () => []), v = le(t, "selecting", 3, !1), g = le(t, "selectedKeys", 19, () => []), S = le(t, "onActivate", 3, () => {
  }), w = le(t, "onMenu", 3, null), h = le(t, "onDay", 3, () => {
  }), y = le(t, "onOverride", 3, async () => null), M = le(t, "onExcludeFolder", 3, () => {
  }), T = le(t, "onState", 3, () => {
  }), P = le(t, "onSweepStart", 3, () => {
  }), z = le(t, "onSweepMove", 3, () => {
  }), N = le(t, "onSweepEnd", 3, () => {
  }), U = /* @__PURE__ */ se(null), H = /* @__PURE__ */ se(null), j = /* @__PURE__ */ se(null), A = null, F = "", D = "";
  const G = /* @__PURE__ */ Y(() => new Set(g())), L = { null: "exclude", exclude: "include", include: "clear" };
  function oe(W) {
    const be = W.toLowerCase().startsWith(Ia.toLowerCase()) ? W.slice(Ia.length + 1) : W;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function te(W) {
    const be = document.createElement("div");
    be.className = "tile-path", W.appendChild(be);
    const ze = document.createElement("button");
    ze.className = "chip", ze.type = "button", W.appendChild(ze);
    const ie = document.createElement("button");
    ie.className = "dirchip", ie.type = "button", ie.textContent = "Exclude folder", W.appendChild(ie);
  }
  function ee(W, be) {
    const ze = W.querySelector(".tile-path");
    ze && (ze.textContent = be.p ? oe(be.p) : "");
    const ie = W.querySelector(".dirchip");
    if (ie) {
      const we = cu(be.p ?? ""), J = we !== "" && jl(p(), we);
      ie.hidden = we === "", ie.disabled = J, ie.dataset.state = J ? "exclude" : "none", ie.title = J ? `Already excluded: ${we}` : `Exclude everything in ${we}, subfolders too`;
    }
    const pe = W.querySelector(".chip");
    pe && (pe.dataset.state = be.o || "none", pe.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", pe.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const X = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), xe = /* @__PURE__ */ Y(() => d() === "beside"), fe = U1();
  let ve = !0, re = !1;
  function ae() {
    if (ve && n(U).clientWidth > 0) {
      const W = Ra(i());
      fe.update(A.itemsBetween(0, 1 / 0), n(U).clientWidth, l(), re, n(X), n(xe), W), ve = !1;
    }
    return fe;
  }
  const Se = (W) => c() ? ae().dayAt(W) : void 0;
  let Te = /* @__PURE__ */ se(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ye() {
    ve = !0, n(X) && requestIdleCallback(() => {
      n(U) && n(X) && x(Te, ae() && re ? fe.months() : []);
    });
  }
  let Me = null;
  function Ne(W) {
    const be = W.target.closest(".tile");
    if (!be || W.ctrlKey || W.altKey || W.metaKey) return;
    const ze = Number(be.dataset.index);
    if (W.key === "Tab" && W.shiftKey) {
      n(j).tabIndex = -1, setTimeout(() => n(j).tabIndex = 0);
      return;
    }
    if (W.key === "Enter" || W.key === " " && v()) {
      W.preventDefault(), W.repeat || S()(A.at(ze).item, be, ze, W.shiftKey);
      return;
    }
    const ie = ae().step(ze, W.key, window.innerHeight - n(U).offsetTop, Me);
    ie && (W.preventDefault(), Me = ie.goal, ie.at !== ze && Ie(ie.at));
  }
  async function Ie(W) {
    he(W), A.at(W).tile || await A.walkTo(W), A.focus(W);
  }
  function he(W) {
    const { top: be, height: ze, lead: ie } = fe.rowOf(W), pe = be - ie, we = ze + ie, J = v() ? 78 : 14, ge = pe + we + n(U).offsetTop + J - window.innerHeight;
    window.scrollY > pe ? window.scrollTo(0, pe) : window.scrollY < ge && window.scrollTo(0, ge);
  }
  function ke() {
    A.finishZoom();
    const W = ae().firstBelow(window.scrollY);
    W >= 0 && Ie(W);
  }
  function Z(W) {
    const be = W.target.closest(".tile"), ze = be && A.at(Number(be.dataset.index)).item;
    if (!ze) return;
    const ie = ze.d ? Sr(ze.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", ze.n > 1 ? `${ie}, stack of ${ze.n}` : ie);
  }
  function ue() {
    n(j).tabIndex = 0, n(j).addEventListener("focus", ke), n(U).addEventListener("keydown", Ne), n(U).addEventListener("pointerdown", () => Me = null), n(U).addEventListener("focusin", Z);
  }
  function Oe(W) {
    const be = document.createElement("span");
    be.className = "tick", W.appendChild(be);
  }
  function Ke(W, be) {
    W.dataset.selected = n(G).has(po(be)) ? "on" : "off";
  }
  function Xe() {
    const W = document.createElement("div");
    W.className = "day", W.setAttribute("role", "heading"), W.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const ze = document.createElement("button");
    return ze.type = "button", ze.className = "day-all", ze.tabIndex = -1, W.append(be, ze), W;
  }
  function Be(W, be, ze, ie) {
    const pe = Of(be, ze);
    W.replaceChildren(...["date", "weekday", "month", "year"].map((we) => {
      const J = document.createElement("span");
      return J.className = we, J.textContent = pe[we], J;
    })), W.classList.toggle("first", ze), W.classList.toggle("leads", ie);
  }
  function $e(W, { day: be, month: ze, w: ie, beside: pe, leads: we }, J) {
    W.classList.toggle("beside", pe === !0);
    const [ge, Ye] = W.children;
    pe ? Be(ge, be, ze, we) : ge.replaceChildren(...Lf(be, ze, ie).flatMap(([Fe, He], Ue) => {
      const it = document.createElement("strong");
      return it.textContent = Fe, [Ue ? " · " : "", it, He && " " + He];
    }));
    const Ze = be ? Sr(be) : "No date";
    ge.title = v() || !be ? "" : `See only ${Ze}`;
    const tt = v() ? J.filter((Fe) => n(G).has(po(Fe))).length : 0, Ce = tt ? tt === J.length ? "all" : "some" : "none";
    Ye.dataset.state = Ce, Ye.title = Ce === "all" ? "Deselect the whole day" : "Select the whole day", Ye.setAttribute("aria-label", `Select the whole day, ${Ze}`), Ye.setAttribute("aria-pressed", Ce === "some" ? "mixed" : String(Ce === "all"));
  }
  hn(() => (A = a0(n(U), n(H), {
    fetchPage: (W) => t.fetchPage(W),
    thumbHash: ou,
    average: Sh,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : Oe,
    fill: o() ? ee : Ke,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => n(X)),
    beside: en(() => n(xe)),
    makeHead: Xe,
    fillHead: $e,
    head: ({ day: W, at: be }, ze) => {
      ze.target.closest(".day-all, .day-name") && h()(W, be);
    },
    laid: ye,
    menu: w() ? (W, be, ze, ie) => {
      be.preventDefault(), w()(W, ze, ie, be.clientX, be.clientY);
    } : null,
    onState: (W) => {
      re = W.exhausted ?? re, ye(), T()(W);
    },
    sweepStart: (W, be) => P()(W, be),
    sweepMove: (W) => z()(W),
    sweepEnd: () => N()(),
    activate: async (W, be, ze, ie) => {
      if (be.target.closest(".dirchip")) {
        M()(W);
        return;
      }
      if (!be.target.closest(".chip")) {
        S()(W, ze, ie, be.shiftKey);
        return;
      }
      const pe = L[W.o ?? "null"];
      W.o = await y()(W, pe), ee(ze, W);
    }
  }), F = r(), D = a(), A.setSweeping(v()), A.setActive(c()), o() || ue(), () => A?.destroy())), Pt(() => {
    A?.setSweeping(v());
  }), Pt(() => {
    const W = r(), be = a(), ze = s(), ie = c(), pe = l(), we = i(), J = n(X), ge = n(xe);
    A && (A.setActive(ie), ie && (ve = !0, W !== F ? (F = W, x(Te, []), A.setLook(pe, we), A.reset(J, ge)) : (A.setLook(pe, we, J, ge), be !== D && A.regroup()), D = be, ze !== null && A.setTotal(ze)));
  });
  function ot() {
    A?.finishZoom();
  }
  function at(W) {
    return A?.walkTo(W);
  }
  function vt() {
    return A?.refresh();
  }
  function yt(W) {
    return A?.at(W);
  }
  function Le(W) {
    A?.focus(W);
  }
  async function Je(W) {
    return await A?.indexOf(W) ?? -1;
  }
  function rt(W) {
    A?.flash(W);
  }
  function et(W, be) {
    return A?.itemsBetween(W, be) ?? [];
  }
  async function Ge(W) {
    return await A?.dayAround(W) ?? { from: W, day: null, items: [] };
  }
  let De = "";
  Pt(() => {
    const W = p().join(`
`);
    !A || W === De || (De = W, A.refill());
  });
  let gt = null, Ot = !1;
  Pt(() => {
    const W = g(), be = v();
    !A || W === gt && be === Ot || (gt = W, Ot = be, A.refill());
  });
  var Ht = {
    finishZoom: ot,
    walkTo: at,
    refresh: vt,
    tileAt: yt,
    focusTile: Le,
    indexOf: Je,
    flash: rt,
    itemsBetween: et,
    dayAround: Ge
  }, Q = s0();
  At("resize", Qt, () => ve = !0);
  var ce = We(Q);
  {
    var Pe = (W) => {
      {
        let be = /* @__PURE__ */ Y(() => !c());
        Z1(W, {
          dayAt: Se,
          get months() {
            return n(Te);
          },
          get hidden() {
            return n(be);
          }
        });
      }
    };
    ne(ce, (W) => {
      n(X) && W(Pe);
    });
  }
  var Ae = m(ce, 2);
  yn(Ae, (W) => x(j, W), () => n(j));
  var nt = m(Ae, 2);
  let lt;
  var Qe = f(nt);
  return yn(Qe, (W) => x(H, W), () => n(H)), yn(nt, (W) => x(U, W), () => n(U)), q(() => {
    de(Ae, "hidden", !c()), lt = qe(nt, 1, "canvas", null, lt, { selecting: v() }), de(nt, "hidden", !c());
  }), k(e, Q), Et(Ht);
}
const Tu = "photos.stack", ec = { on: !0, level: null };
function o0(e) {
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
function l0() {
  return o0(localStorage.getItem(Tu));
}
function tc({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(Tu, JSON.stringify(r)), r;
}
function i0(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function nc(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var c0 = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), u0 = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), d0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), f0 = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), h0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), v0 = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), g0 = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), p0 = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), m0 = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function b0(e, t) {
  Mt(t, !0);
  let r = le(t, "rows", 19, () => []), a = le(t, "rules", 19, () => []), s = le(t, "root", 3, null), o = le(t, "picked", 3, null), l = le(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function c(S) {
    const w = t.screen.id === 0 && a().find((h) => h.predicate === S.key)?.term;
    return w ? fo(w) : t.screen.label ? t.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(r().map((S) => [
    S.key,
    t.screen.rule === !1 ? null : uu(a(), t.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = On(), v = We(p);
  {
    var g = (S) => {
      var w = m0(), h = f(w), y = f(h), M = f(y);
      {
        var T = (j) => {
          var A = c0();
          k(j, A);
        };
        ne(M, (j) => {
          n(i) && j(T);
        });
      }
      var P = m(M), z = f(P), N = m(P, 3);
      {
        var U = (j) => {
          var A = u0(), F = f(A);
          q(() => B(F, t.screen.heading[1])), k(j, A);
        };
        ne(N, (j) => {
          t.screen.heading[1] && j(U);
        });
      }
      var H = m(h);
      mt(H, 21, r, Zn, (j, A, F) => {
        const D = /* @__PURE__ */ Y(() => n(u).get(n(A).key));
        var G = p0();
        let L;
        var oe = f(G);
        {
          var te = (he) => {
            const ke = /* @__PURE__ */ Y(() => l().has(n(A).key));
            var Z = f0(), ue = f(Z);
            let Oe;
            var Ke = f(ue);
            {
              var Xe = (Be) => {
                var $e = d0();
                k(Be, $e);
              };
              ne(Ke, (Be) => {
                n(ke) && Be(Xe);
              });
            }
            q(
              (Be) => {
                Oe = qe(ue, 1, "check svelte-1v3p82v", null, Oe, { on: n(ke) }), de(ue, "aria-checked", n(ke)), de(ue, "aria-label", `Tick ${Be ?? ""}`);
              },
              [() => c(n(A))]
            ), $("click", ue, (Be) => {
              Be.stopPropagation(), t.oncheck(n(A), F, Be.shiftKey);
            }), k(he, Z);
          };
          ne(oe, (he) => {
            n(i) && he(te);
          });
        }
        var ee = m(oe), X = f(ee), xe = f(X);
        {
          var fe = (he) => {
            var ke = h0(), Z = f(ke);
            q(() => {
              de(ke, "aria-label", d[n(D)]), de(Z, "d", n(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(he, ke);
          };
          ne(xe, (he) => {
            n(D) && he(fe);
          });
        }
        var ve = m(X, 2);
        {
          var re = (he) => {
            var ke = v0(), Z = f(ke);
            q(
              (ue) => {
                de(ke, "aria-pressed", o() === n(A).key), B(Z, ue);
              },
              [() => c(n(A))]
            ), k(he, ke);
          }, ae = (he) => {
            var ke = Jt();
            q((Z) => B(ke, Z), [() => c(n(A))]), k(he, ke);
          };
          ne(ve, (he) => {
            t.screen.sheet !== !1 ? he(re) : he(ae, -1);
          });
        }
        var Se = m(ee), Te = f(Se), ye = m(Se), Me = f(ye), Ne = m(ye);
        {
          var Ie = (he) => {
            var ke = g0(), Z = f(ke);
            q(() => B(Z, n(A).detail ?? "")), k(he, ke);
          };
          ne(Ne, (he) => {
            t.screen.heading[1] && he(Ie);
          });
        }
        q(
          (he, ke) => {
            L = qe(G, 1, "svelte-1v3p82v", null, L, {
              picked: o() === n(A).key,
              clickable: t.screen.sheet !== !1
            }), qe(X, 1, `mark ${n(D) ?? "" ?? ""}`, "svelte-1v3p82v"), de(X, "title", d[n(D)] ?? ""), B(Te, he), B(Me, ke);
          },
          [() => pt(n(A).paths), () => Nn(n(A).bytes)]
        ), $("click", G, () => t.onpick(n(A))), k(j, G);
      }), q(() => B(z, t.screen.heading[0] ?? "")), k(S, w);
    };
    ne(v, (S) => {
      r().length && S(g);
    });
  }
  k(e, p), Et();
}
Ct(["click"]);
var _0 = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), w0 = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), y0 = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), x0 = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function rc(e, t) {
  Mt(t, !0);
  let r = le(t, "error", 3, !1), a = le(t, "action", 3, null), s = le(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  hn(() => (c(), i));
  var u = x0();
  let d;
  var p = f(u);
  {
    var v = (T) => {
      var P = _0();
      k(T, P);
    };
    ne(p, (T) => {
      r() && T(v);
    });
  }
  var g = m(p, 2), S = f(g), w = m(g, 2);
  {
    var h = (T) => {
      var P = w0(), z = f(P);
      q(() => B(z, a().label)), $("click", P, () => {
        a().run(), s()();
      }), k(T, P);
    };
    ne(w, (T) => {
      a() && T(h);
    });
  }
  var y = m(w, 2);
  {
    var M = (T) => {
      var P = y0();
      $("click", P, () => s()()), k(T, P);
    };
    ne(y, (T) => {
      r() && T(M);
    });
  }
  nn(u, (T) => rn?.(T)), q(() => {
    d = qe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(S, t.text);
  }), At("pointerenter", u, i), At("pointerleave", u, c), $("focusin", u, i), $("focusout", u, c), tr(1, u, () => uo, () => ({ duration: 180 })), tr(2, u, () => uo, () => ({ duration: 120 })), k(e, u), Et();
}
Ct(["focusin", "focusout", "click"]);
var k0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), S0 = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), M0 = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), E0 = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), T0 = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), A0 = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), R0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), P0 = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), z0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), C0 = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), O0 = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function L0(e, t) {
  Mt(t, !0);
  let r = le(t, "version", 3, 0), a = le(t, "excludedDirs", 19, () => []), s = le(t, "picked", 3, null), o = le(t, "busy", 3, !1), l = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Set()));
  async function d(y) {
    x(c, new Set(n(c)).add(y), !0);
    const M = await t.onload(y), T = new Map(n(l)), P = new Set(n(u));
    M ? (T.set(y, M), P.delete(y)) : P.add(y), x(l, T, !0), x(u, P, !0), x(c, new Set([...n(c)].filter((z) => z !== y)), !0);
  }
  function p(y) {
    if (n(i).has(y)) {
      x(i, new Set([...n(i)].filter((M) => M !== y)), !0);
      return;
    }
    x(i, new Set(n(i)).add(y), !0), n(l).has(y) || d(y);
  }
  let v = -1;
  Pt(() => {
    const y = r();
    if (y !== v) {
      v = y, n(i).has(t.root) || x(i, new Set(n(i)).add(t.root), !0);
      for (const M of n(i)) d(M);
    }
  });
  const g = /* @__PURE__ */ Y(() => {
    const y = [], M = (N, U, H, j, A, F) => {
      const D = n(l).get(N), G = n(i).has(N);
      if (y.push({
        key: N,
        name: U,
        depth: H,
        paths: j,
        bytes: A,
        deeper: F,
        expanded: G,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: n(c).has(N),
        failed: n(u).has(N),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: jl(a(), N)
      }), !(!G || !D))
        for (const L of D.children)
          M(L.path, L.name, H + 1, L.paths, L.bytes, L.deeper);
    }, T = n(l).get(t.root), P = T ? T.children.reduce((N, U) => N + U.paths, 0) + T.here.paths : 0, z = T ? T.children.reduce((N, U) => N + U.bytes, 0) + T.here.bytes : 0;
    return M(t.root, t.root, 0, P, z, !0), y;
  }), S = 8;
  var w = O0(), h = m(f(w), 2);
  mt(h, 17, () => n(g), (y) => y.key, (y, M) => {
    var T = C0(), P = We(T);
    let z;
    var N = f(P);
    let U;
    var H = m(N, 2);
    {
      var j = (ye) => {
        var Me = S0(), Ne = f(Me);
        {
          var Ie = (ke) => {
            var Z = Jt("…");
            k(ke, Z);
          }, he = (ke) => {
            var Z = k0(), ue = f(Z);
            q(() => de(ue, "d", n(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(ke, Z);
          };
          ne(Ne, (ke) => {
            n(M).loading ? ke(Ie) : ke(he, -1);
          });
        }
        q(() => {
          de(Me, "aria-expanded", n(M).expanded), de(Me, "aria-label", `${n(M).expanded ? "Close" : "Open"} ${n(M).name ?? ""}`), de(Me, "title", n(M).expanded ? "Close" : "Open");
        }), $("click", Me, () => p(n(M).key)), k(ye, Me);
      }, A = (ye) => {
        var Me = M0();
        k(ye, Me);
      };
      ne(H, (ye) => {
        n(M).deeper ? ye(j) : ye(A, -1);
      });
    }
    var F = m(H, 2);
    {
      var D = (ye) => {
        var Me = E0(), Ne = f(Me);
        q(() => B(Ne, n(M).key)), k(ye, Me);
      }, G = (ye) => {
        var Me = T0(), Ne = f(Me);
        q(() => {
          de(Me, "title", `Show the kept files in ${n(M).key ?? ""}`), B(Ne, n(M).name);
        }), $("click", Me, () => t.onpick(n(M))), k(ye, Me);
      };
      ne(F, (ye) => {
        n(M).depth === 0 ? ye(D) : ye(G, -1);
      });
    }
    var L = m(F, 2), oe = f(L), te = m(L, 2), ee = f(te), X = m(te, 2), xe = f(X);
    {
      var fe = (ye) => {
        var Me = A0();
        q(() => {
          Me.disabled = o() || n(M).excluded, de(Me, "aria-label", `Exclude ${n(M).name ?? ""}`), de(Me, "title", n(M).excluded ? "Already excluded" : `Exclude everything in ${n(M).key}, subfolders included. Saved at once.`);
        }), $("click", Me, () => t.onexclude(n(M))), k(ye, Me);
      };
      ne(xe, (ye) => {
        n(M).depth > 0 && ye(fe);
      });
    }
    var ve = m(P, 2);
    {
      var re = (ye) => {
        var Me = R0();
        let Ne;
        q((Ie) => Ne = Lt(Me, "", Ne, Ie), [
          () => ({
            "padding-left": `${Math.min(n(M).depth, S) * 11 + 24}px`
          })
        ]), k(ye, Me);
      }, ae = (ye) => {
        var Me = P0();
        let Ne;
        var Ie = f(Me);
        q(
          (he, ke, Z) => {
            Ne = Lt(Me, "", Ne, he), B(Ie, `${ke ?? ""} files directly inside · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(M).depth, S) * 11 + 24}px`
            }),
            () => pt(n(M).here.paths),
            () => Nn(n(M).here.bytes)
          ]
        ), k(ye, Me);
      };
      ne(ve, (ye) => {
        n(M).expanded && n(M).failed ? ye(re) : n(M).expanded && n(M).here && n(M).here.paths > 0 && ye(ae, 1);
      });
    }
    var Se = m(ve, 2);
    {
      var Te = (ye) => {
        var Me = z0();
        let Ne;
        q((Ie) => Ne = Lt(Me, "", Ne, Ie), [
          () => ({
            "padding-left": `${Math.min(n(M).depth, S) * 11 + 24}px`
          })
        ]), k(ye, Me);
      };
      ne(Se, (ye) => {
        n(M).truncated && ye(Te);
      });
    }
    q(
      (ye, Me, Ne) => {
        z = qe(P, 1, "row svelte-pucy57", null, z, {
          picked: s() === n(M).key,
          gone: n(M).excluded
        }), U = Lt(N, "", U, ye), B(oe, Me), B(ee, Ne);
      },
      [
        () => ({ width: `${Math.min(n(M).depth, S) * 11}px` }),
        () => pt(n(M).paths),
        () => Nn(n(M).bytes)
      ]
    ), k(y, T);
  }), k(e, w), Et();
}
Ct(["click"]);
var N0 = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), I0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), D0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), F0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), j0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), B0 = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), q0 = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), H0 = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Y0(e, t) {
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
  let i = /* @__PURE__ */ se(Tt(qf())), c = /* @__PURE__ */ se(!0), u = /* @__PURE__ */ se(!1), d = /* @__PURE__ */ se(Tt(Il())), p = /* @__PURE__ */ se(Tt(window.innerWidth));
  const v = (D) => n(d) === "light" ? D.light : D.dark, g = (D) => D in Qr ? Qr : yr, S = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, w = /* @__PURE__ */ Y(() => JSON.stringify(n(i), null, 2));
  hn(() => {
    const D = localStorage.getItem(r);
    if (D)
      try {
        x(i, Do(JSON.parse(D)), !0);
        return;
      } catch {
      }
    Ol();
  });
  function h(D) {
    x(i, Do({ ...n(i), ...D }), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(u, !1);
  }
  function y(D) {
    x(i, Do(D), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(u, !1);
  }
  function M(D) {
    h({ [D]: g(D)[D] });
  }
  function T() {
    x(d, Dl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(w)), x(u, !0);
  }
  var z = H0();
  let N;
  var U = f(z), H = m(f(U), 4), j = f(H), A = m(U, 2);
  {
    var F = (D) => {
      var G = q0();
      {
        const Oe = (Xe, Be = zt, $e = zt, ot = zt) => {
          var at = N0();
          let vt;
          q(() => {
            vt = qe(at, 1, "undo svelte-1hh0fwb", null, vt, { idle: !$e() }), de(at, "aria-label", `Reset ${Be() ?? ""}`);
          }), $("click", at, function(...yt) {
            ot()?.apply(this, yt);
          }), k(Xe, at);
        };
        var L = m(f(G), 2);
        mt(L, 17, () => a, Zn, (Xe, Be) => {
          var $e = D0(), ot = f($e), at = f(ot), vt = m(ot, 2), yt = f(vt), Le = m(vt, 2);
          mt(Le, 17, () => n(Be).rows, Zn, (Je, rt) => {
            var et = /* @__PURE__ */ Y(() => ra(n(rt), 5));
            let Ge = () => n(et)[0], De = () => n(et)[1], gt = () => n(et)[2], Ot = () => n(et)[3], Ht = () => n(et)[4];
            const Q = /* @__PURE__ */ Y(() => n(i)[Ge()] !== g(Ge())[Ge()]), ce = /* @__PURE__ */ Y(() => typeof Ot() == "function" ? Ot()(n(p)) : Ot());
            var Pe = I0();
            let Ae;
            var nt = f(Pe), lt = f(nt), Qe = m(nt, 2), W = m(Qe, 2), be = m(W, 2);
            Oe(be, De, () => n(Q), () => () => M(Ge())), q(() => {
              Ae = qe(Pe, 1, "row svelte-1hh0fwb", null, Ae, { moved: n(Q) }), B(lt, De()), de(Qe, "min", gt()), de(Qe, "max", n(ce)), de(Qe, "step", Ht()), de(Qe, "aria-label", De()), wr(Qe, n(i)[Ge()]), de(W, "min", gt()), de(W, "max", n(ce)), de(W, "step", Ht()), de(W, "aria-label", `${De() ?? ""} value`), wr(W, n(i)[Ge()]);
            }), $("input", Qe, (ze) => h({ [Ge()]: Number(ze.currentTarget.value) })), $("input", W, (ze) => h({ [Ge()]: Number(ze.currentTarget.value) })), k(Je, Pe);
          }), q(() => {
            B(at, n(Be).title), B(yt, n(Be).note);
          }), k(Xe, $e);
        });
        var oe = m(L, 2), te = f(oe), ee = m(oe, 2), X = f(ee), xe = m(ee, 2);
        mt(xe, 17, () => Bf, Zn, (Xe, Be) => {
          const $e = /* @__PURE__ */ Y(() => v(n(Be))), ot = /* @__PURE__ */ Y(() => n(i)[n($e)]), at = /* @__PURE__ */ Y(() => n(Be).base[n($e)]);
          var vt = j0(), yt = f(vt), Le = f(yt), Je = m(Le), rt = f(Je), et = m(yt, 2), Ge = f(et), De = m(et, 2);
          mt(De, 17, () => o, Zn, (Q, ce) => {
            var Pe = /* @__PURE__ */ Y(() => ra(n(ce), 3));
            let Ae = () => n(Pe)[0], nt = () => n(Pe)[1], lt = () => n(Pe)[2];
            const Qe = /* @__PURE__ */ Y(() => n(ot)[Ae()] !== n(at)[Ae()]);
            var W = F0();
            let be;
            var ze = f(W), ie = f(ze), pe = m(ze, 2), we = m(pe, 2), J = m(we, 2);
            Oe(J, nt, () => n(Qe), () => () => h({
              [n($e)]: { ...n(ot), [Ae()]: n(at)[Ae()] }
            })), q(() => {
              be = qe(W, 1, "row svelte-1hh0fwb", null, be, { moved: n(Qe) }), B(ie, nt()), de(pe, "max", lt()), de(pe, "step", lt() === 1 ? 0.01 : 1), de(pe, "aria-label", `${n(d) ?? ""} ${s[n(Be).dark].title ?? ""} ${nt() ?? ""}`), wr(pe, n(ot)[Ae()]), de(we, "max", lt()), de(we, "step", lt() === 1 ? 0.01 : 1), de(we, "aria-label", `${n(d) ?? ""} ${s[n(Be).dark].title ?? ""} ${nt() ?? ""} value`), wr(we, n(ot)[Ae()]);
            }), $("input", pe, (ge) => h({
              [n($e)]: {
                ...n(ot),
                [Ae()]: Number(ge.currentTarget.value)
              }
            })), $("input", we, (ge) => h({
              [n($e)]: {
                ...n(ot),
                [Ae()]: Number(ge.currentTarget.value)
              }
            })), k(Q, W);
          });
          var gt = m(De, 2);
          let Ot;
          var Ht = f(gt);
          q(
            (Q, ce) => {
              B(Le, `${s[n(Be).dark].title ?? ""} `), B(rt, n(d)), B(Ge, s[n(Be).dark].note), Ot = Lt(gt, "", Ot, Q), B(Ht, ce);
            },
            [
              () => ({ background: S(n(ot)) }),
              () => S(n(ot))
            ]
          ), k(Xe, vt);
        });
        var fe = m(xe, 2), ve = m(f(fe), 4);
        let Ke;
        var re = f(ve), ae = f(re), Se = m(re, 2);
        Oe(Se, () => "Blur at the edge", () => n(i).blurEdge !== Qr.blurEdge, () => () => M("blurEdge"));
        var Te = m(fe, 2), ye = m(f(Te), 4);
        mt(ye, 21, () => l, Zn, (Xe, Be) => {
          var $e = /* @__PURE__ */ Y(() => ra(n(Be), 2));
          let ot = () => n($e)[0], at = () => n($e)[1];
          var vt = B0(), yt = f(vt), Le = f(yt), Je = m(yt);
          q(() => {
            B(Le, ot()), B(Je, ` — ${at() ?? ""}`);
          }), k(Xe, vt);
        });
        var Me = m(Te, 2), Ne = m(f(Me), 4), Ie = f(Ne), he = m(Ie, 2), ke = m(he, 2), Z = f(ke), ue = m(Ne, 2);
        q(() => {
          B(te, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), Ke = qe(ve, 1, "row toggle svelte-1hh0fwb", null, Ke, { moved: n(i).blurEdge !== Qr.blurEdge }), wf(ae, n(i).blurEdge), B(Z, n(u) ? "Copied" : "Copy"), wr(ue, n(w));
        }), $("click", ee, T), $("change", ae, (Xe) => h({ blurEdge: Xe.currentTarget.checked })), $("click", Ie, () => y(yr)), $("click", he, () => y(Qr)), $("click", ke, P);
      }
      k(D, G);
    };
    ne(A, (D) => {
      n(c) && D(F);
    });
  }
  q(() => {
    N = qe(z, 1, "tuner svelte-1hh0fwb", null, N, { folded: !n(c) }), de(H, "title", n(c) ? "Fold away" : "Open"), B(j, n(c) ? "–" : "+");
  }), Zc("innerWidth", (D) => x(p, D, !0)), $("click", H, () => x(c, !n(c))), k(e, z), Et();
}
Ct(["click", "input", "change"]);
function Zo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var U0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), W0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), K0 = /* @__PURE__ */ R('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), G0 = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), V0 = /* @__PURE__ */ R("<h2> </h2>"), X0 = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Z0 = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), J0 = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Q0 = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), $0 = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), eb = /* @__PURE__ */ R("<!> <!> <!>", 1), tb = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), nb = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), rb = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ab = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), sb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), ob = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), lb = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), ib = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), cb = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), ub = /* @__PURE__ */ R('<button class="svelte-1n46o8q">Add photos</button>'), db = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), fb = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), hb = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function vb(e, t) {
  Mt(t, !0);
  const r = location.pathname === "/tune", a = new zv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => a.current ? jp : op);
  let o = /* @__PURE__ */ se("grid"), l = /* @__PURE__ */ se(0), i = /* @__PURE__ */ se(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ se(Tt([])), u = /* @__PURE__ */ se(null), d = /* @__PURE__ */ se(null), p = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ se(null), g = /* @__PURE__ */ se(null), S = /* @__PURE__ */ se(null), w = /* @__PURE__ */ se(null), h = /* @__PURE__ */ se(null), y = /* @__PURE__ */ se(!1), M = /* @__PURE__ */ se(!1), T = /* @__PURE__ */ se(!1), P = /* @__PURE__ */ se(!1), z = /* @__PURE__ */ se(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), N = /* @__PURE__ */ se(null), U = /* @__PURE__ */ se(null), H = /* @__PURE__ */ se(null), j = /* @__PURE__ */ se(0);
  function A() {
    const b = new URLSearchParams(location.search).get("person");
    return !b || !/^[1-9][0-9]*$/.test(b) ? {} : (history.replaceState(null, "", location.pathname), { person: [b] });
  }
  let F = /* @__PURE__ */ se(null), D = /* @__PURE__ */ se(Tt(A())), G = /* @__PURE__ */ se("newest");
  const L = /* @__PURE__ */ Y(() => n(G) === "newest" || n(G) === "oldest");
  let oe = /* @__PURE__ */ se(Tt(
    tg()
    // how much each style counts in Best photos, remembered too
  ));
  const te = /* @__PURE__ */ Y(() => n(F)?.mix?.sorts.includes(n(G)) ? n(F).mix.groups : null);
  let ee = /* @__PURE__ */ se(Tt(
    Nf()
    // "above" their days, "beside" them, or "off"
  )), X = /* @__PURE__ */ se(Tt(l0())), xe = /* @__PURE__ */ se(Tt(
    Lg()
    // how large the photographs are drawn, remembered too
  )), fe = /* @__PURE__ */ se(null), ve = /* @__PURE__ */ se(null), re = /* @__PURE__ */ se(null), ae = /* @__PURE__ */ se(null), Se = /* @__PURE__ */ se(Tt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Te = /* @__PURE__ */ Y(() => n(re) ? n(ae) : n(ve)), ye = /* @__PURE__ */ Y(() => n(re) ? n(Se) : n(z)), Me = /* @__PURE__ */ Y(() => n(o) === "grid" && !n(re) && n(z).total === null ? n(U) : null);
  let Ne = /* @__PURE__ */ se(null), Ie = /* @__PURE__ */ se(!1), he = /* @__PURE__ */ se(Tt([])), ke = /* @__PURE__ */ se(null), Z = null;
  const ue = /* @__PURE__ */ Y(() => pi[n(l)]), Oe = /* @__PURE__ */ Y(() => n(ue).table !== !1), Ke = /* @__PURE__ */ Y(() => n(Oe) || n(ue).tree === !0), Xe = /* @__PURE__ */ Y(() => n(ue).sheet !== !1 && (n(d) !== null || !n(Ke))), Be = /* @__PURE__ */ Y(() => ({
    sort: n(G),
    ...n(te) && { mix: $v(Qv(n(oe), n(te))) },
    ...Object.fromEntries(Object.entries(n(D)).filter(([, b]) => b.length > 0))
  })), $e = /* @__PURE__ */ Y(() => ({ ...n(Be), ...nc(n(X)) })), ot = /* @__PURE__ */ Y(() => n(D).kind?.length ? { kind: n(D).kind } : {}), at = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: n(re)?.day, ...n(ot) })), vt = /* @__PURE__ */ Y(() => ({ ...n(at), ...nc(n(X)) })), yt = /* @__PURE__ */ Y(() => n(X).on ? "deck" : "plain"), Le = /* @__PURE__ */ Y(() => n(he).map((b) => b.key)), Je = /* @__PURE__ */ Y(() => q1(n(he))), rt = /* @__PURE__ */ Y(() => Su(n(X)));
  Pt(() => {
    n(rt), en(() => {
      x(he, [], !0), n(
        H
        // it would bring back stacks that are gone
      )?.undo && x(H, null);
    });
  }), Pt(() => {
    n($e), en(() => {
      x(ke, null);
    });
  });
  const et = (b) => n(o) === "grid" ? `grid:${JSON.stringify(b)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, Ge = /* @__PURE__ */ Y(() => et(n(Be))), De = /* @__PURE__ */ Y(() => et(n($e))), gt = /* @__PURE__ */ Y(() => n(ue).rule === !1 || n(p).size === 0 ? [] : n(c).filter((b) => n(p).has(b.key)).map((b) => n(ue).toRule(b, n(i))).filter((b) => b && uu(n(g)?.rules ?? [], b) !== "exclude")), Ot = /* @__PURE__ */ Y(() => (n(g)?.rules ?? []).filter((b) => b.decision === "exclude" && b.term?.column === "dir_under").map((b) => String(b.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ht = Tf();
  function Q(b, C = null) {
    const { text: K, again: _e, soon: Ee } = Hp(b, gn);
    if (gn && C && _e && n(o) === "grid" && !n(re) && n(z).total === null) {
      const ct = String(b).includes("/api/") ? "Your photos did not load" : K;
      x(
        U,
        {
          text: ct,
          soon: Ee,
          retries: new Set(n(U)?.retries).add(C)
        },
        !0
      );
      return;
    }
    const st = new Set(n(N)?.retries);
    C && _e && st.add(C), x(N, { text: K, retries: st }, !0);
  }
  function ce() {
    const { retries: b } = n(N);
    x(N, null);
    for (const C of b) C();
  }
  function Pe() {
    for (const b of n(U).retries) b();
  }
  Pt(() => {
    if (!n(Me)?.soon) return;
    const b = setInterval(() => document.hidden || Pe(), 2e4);
    return () => clearInterval(b);
  });
  async function Ae(b, C = null) {
    try {
      return n(N)?.retries.size || x(N, null), await b();
    } catch (K) {
      return Q(K, C), null;
    }
  }
  function nt(b, { undo: C = null } = {}) {
    x(H, { text: b, undo: C }, !0);
  }
  const lt = () => n(Te)?.refresh();
  async function Qe(b) {
    const C = await b;
    return n(N)?.retries.has(lt) && x(N, null), C;
  }
  function W({ error: b, ...C }) {
    return b && Q(b, lt), C;
  }
  const be = Jc(
    () => {
      x(M, !0), Ae(async () => {
        const b = n(d), C = b?.at === "end" || b?.at === void 0 ? void 0 : 0, { stale: K, value: _e } = await Ht(() => It.counts(b, C));
        K || (x(g, _e, !0), x(S, b, !0));
      }).finally(() => {
        x(M, !1);
      });
    },
    220
  );
  async function ze() {
    x(w, "loading");
    const b = await Ae(() => It.files());
    x(w, b, !0), x(y, !1), x(h, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function ie(b = !1) {
    if (n(o) !== "triage" || !n(Oe)) {
      x(c, [], !0);
      return;
    }
    x(P, !0);
    const C = n(ue).name === "source_folder" && n(i) ? { root: n(i) } : {};
    b && (C.live = "1");
    const K = await Ae(() => It.screen(n(ue).name, C));
    x(c, K?.rows ?? [], !0), x(P, !1);
  }
  let pe = !1;
  Pt(() => {
    n(l), n(o), en(() => {
      x(u, null), x(d, null), x(i, null), Ze(), n(o) === "triage" && (ie(), be.now(), pe || (pe = !0, ze()));
    });
  }), Pt(() => {
    n(i), en(() => {
      n(o) === "triage" && (Ze(), ie());
    });
  });
  async function we() {
    await Ae(
      async () => {
        x(F, await It.facets(), !0);
      },
      we
    );
  }
  hn(we), Pt(() => {
    if (!n(F)) return;
    const b = n(F).stacking?.levels ?? [];
    en(() => {
      const C = i0(n(X), b);
      C !== n(X) && x(X, tc(C), !0);
    });
  });
  function J(b, C) {
    x(D, { ...n(D), [b]: C }, !0);
  }
  function ge(b) {
    if (n(ue).sheet !== !1) {
      if (n(ue).drill && !n(i)) {
        x(u, b.key, !0), x(
          d,
          {
            ...n(ue).toRule(b, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, b.key, !0), be();
        return;
      }
      x(u, b.key, !0), x(
        d,
        {
          ...n(ue).toRule(b, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), be();
    }
  }
  function Ye(b, C, K) {
    const _e = new Set(n(p)), Ee = !_e.has(b.key), st = K && n(v) !== null ? n(c).findIndex((ut) => ut.key === n(v)) : -1, [ct, wt] = st < 0 ? [C, C] : st < C ? [st, C] : [C, st];
    for (let ut = ct; ut <= wt; ut++)
      Ee ? _e.add(n(c)[ut].key) : _e.delete(n(c)[ut].key);
    x(p, _e, !0), x(v, b.key, !0);
  }
  function Ze() {
    x(p, /* @__PURE__ */ new Set(), !0), x(v, null);
  }
  function tt(b) {
    x(d, b, !0), x(
      u,
      null
      // it no longer corresponds to a row
    ), be();
  }
  function Ce(b = !1) {
    x(d, null), x(u, null), b && x(i, null), be.now();
  }
  async function Fe() {
    x(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Tc(j), await ie(), be.now();
  }
  async function He() {
    if (!n(d)) return;
    x(T, !0);
    const b = n(d).at === "end" ? void 0 : 0, C = await Ae(() => It.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(ue).id} ${n(ue).title}`
      },
      b
    ));
    x(T, !1), C && (x(d, null), x(u, null), await Fe());
  }
  async function Ue() {
    const b = n(gt);
    if (!b.length) {
      Ze();
      return;
    }
    x(T, !0);
    for (const C of b)
      if (!await Ae(() => It.addRule({
        column: C.column,
        op: C.op,
        value: C.value,
        decision: "exclude",
        note: `screen ${n(ue).id} ${n(ue).title}`
      }))) break;
    x(T, !1), Ze(), x(d, null), x(u, null), await Fe();
  }
  async function it(b) {
    if (!b || jl(n(Ot), b)) return;
    x(T, !0);
    const C = await Ae(() => It.addRule({
      column: "dir_under",
      op: "=",
      value: b,
      decision: "exclude",
      note: `screen ${n(ue).id} ${n(ue).title}`
    }));
    x(T, !1), C && await Fe();
  }
  const ft = (b) => it(cu(b.p ?? "")), ht = (b) => it(b.key);
  async function dt(b) {
    x(T, !0), await Ae(() => It.deleteRule(b.id)), x(T, !1), await Fe();
  }
  async function Nt(b, C) {
    x(T, !0), await Ae(() => It.moveRule(b.id, C)), x(T, !1), await Fe();
  }
  async function Ft() {
    await Ae(async () => {
      x(F, await It.facets(), !0);
    });
  }
  async function xt(b, C) {
    const K = await Ae(() => It.override(b.s, C));
    return K ? (x(y, !0), be(), K.decision) : b.o ?? null;
  }
  async function Wt(b) {
    if (n(o) !== "grid") return It.page(n(d), b);
    const C = n(De), K = b ? 1e3 : 200, _e = await Qe(It.photos({ limit: K, ...n($e), ...b || {} }));
    return n(he).length && C === n(De) && x(he, j1(n(he), _e.photos.map(ya)), !0), _e;
  }
  const me = (b) => b.m ?? [{ id: b.id, s: b.s, w: b.w, h: b.h }];
  function je(b, C, K, _e = !1) {
    if (n(o) === "grid") {
      if (n(Ie) && !n(re)) {
        if (_e && n(ke) !== null) {
          const Ee = n(ve)?.itemsBetween(n(ke), K) ?? [];
          x(he, Wo(n(he), Ee.map(ya), !_t(b)), !0);
        } else
          x(he, zi(n(he), ya(b)), !0);
        x(ke, K, !0);
        return;
      }
      Ve(b, C, K);
      return;
    }
    Ae(() => It.revealOrigin(b.id));
  }
  function Ve(b, C, K) {
    x(
      fe,
      {
        name: b.k ?? null,
        frames: me(b),
        cover: b.id,
        origin: C && n0(C),
        prints: C ? r0(C) : /* @__PURE__ */ new Map(),
        at: K,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const _t = (b) => n(he).some((C) => C.key === po(b));
  function Gt(b, C) {
    Z = {
      from: n(he),
      adding: b === null || !_t(b)
    }, C !== null && x(ke, C, !0);
  }
  function Kt(b) {
    x(he, Wo(Z.from, b.map(ya), Z.adding), !0);
  }
  function jt() {
    Z = null;
  }
  function Bt() {
    x(he, [], !0), x(ke, null);
  }
  function mn() {
    const b = n(he);
    Bt(), !(b.length < 2) && nt("Selection cleared", {
      undo: () => {
        x(Ie, !0), x(he, b, !0);
      }
    });
  }
  function fr(b, C) {
    x(Ie, !0), x(he, zi(n(he), ya(b)), !0), x(ke, C, !0);
  }
  async function nr(b, C = !1) {
    const K = n(De), { from: _e, items: Ee } = await n(ve)?.dayAround(b) ?? { from: b, items: [] };
    !Ee.length || K !== n(De) || (x(Ie, !0), x(he, Wo(n(he), Ee.map(ya), C || !Ee.every(_t)), !0), x(ke, _e, !0));
  }
  function bn(b, C) {
    n(Ie) ? nr(C) : b && va({ day: b }, C);
  }
  const an = /* @__PURE__ */ Y(() => n(fe) !== null && Zo(n(fe).at, -1, n(ye).count, n(ye).exhausted) !== null), Kn = /* @__PURE__ */ Y(() => n(fe) !== null && Zo(n(fe).at, 1, n(ye).count, n(ye).exhausted) !== null), _n = 120;
  let hr = !1, Ur = 0;
  async function Pr(b, C = !1) {
    const K = performance.now();
    if (!n(fe) || hr || C && K - Ur < _n) return;
    const _e = Zo(n(fe).at, b, n(ye).count, n(ye).exhausted);
    if (_e !== null) {
      Ur = K, hr = !0;
      try {
        const Ee = await n(Te)?.walkTo(_e);
        if (!Ee || !n(fe)) return;
        Ve(Ee.item, Ee.tile, _e), n(fe).still = !0;
      } finally {
        hr = !1;
      }
    }
  }
  Pt(() => {
    const b = n(fe)?.at;
    if (b === void 0 || gn && !n(fe).still) return;
    const C = setTimeout(
      () => {
        for (const K of [b + 1, b - 1]) {
          const _e = K >= 0 && K < n(ye).count ? n(Te)?.tileAt(K)?.item : null;
          _e && !(gn && _e.m) && (new Image().src = ho(_e.s));
        }
      },
      200
    );
    return () => clearTimeout(C);
  });
  async function Re() {
    const b = n(fe)?.at ?? null;
    x(fe, null), await Hr(), b !== null && n(Te)?.focusTile(b);
  }
  function xn(b) {
    Ae(() => It.revealPhoto(b.id));
  }
  let Gn = /* @__PURE__ */ se(!1);
  async function Ha(b) {
    if (n(Gn)) return !1;
    x(Gn, !0);
    try {
      return await Ae(async () => (await It.fixStack(b), !0)) ? (n(
        re
        // hidden, so it waits until it is shown
      ) && n(ve)?.refresh(), await n(Te)?.refresh(), !0) : !1;
    } finally {
      x(Gn, !1);
    }
  }
  async function Ya(b, C) {
    const { frames: K, cover: _e, taken: Ee } = n(fe), st = b === "cover" ? Gp(K, C) : b === "remove" ? Vp(C) : Xp(K, Ee);
    if (!await Ha(st) || (nt(b === "reset" && K.length === 1 ? "Put back in its stack" : Wr[b]), !n(fe))) return;
    const ct = b === "remove" ? K.filter((vn) => vn.id !== C.id) : K, wt = b === "cover" ? C : ct.find((vn) => vn.id === _e) ?? ct[0], ut = await n(Te)?.indexOf(wt.id) ?? -1;
    if (!n(fe)) return;
    if (ut < 0) {
      x(fe, null);
      return;
    }
    const { item: bt, tile: Dt } = n(Te).tileAt(ut);
    Ve(bt, Dt, ut), n(fe).still = !0, n(fe).taken = b === "remove" ? [...Ee, C.s] : b === "reset" ? [] : Ee;
  }
  const Wr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Rs() {
    const [b] = n(he)[0].ids, { photos: C } = n(Je);
    if (!await Ha(Kp(n(he)))) return;
    Bt(), nt(`Stacked ${pt(C)} photos`);
    const K = await n(ve)?.indexOf(b) ?? -1;
    K >= 0 && n(ve).flash(K);
  }
  function Ps(b, C, K, _e, Ee) {
    x(Ne, { item: b, tile: C, at: K, x: _e, y: Ee }, !0);
  }
  function da() {
    const b = n(Ne)?.at ?? null;
    x(Ne, null), b !== null && n(Te)?.focusTile(b);
  }
  function Ao({ item: b, tile: C, at: K }) {
    return [
      {
        label: b.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ve(b, C, K)
      },
      ...n(re) ? [] : [
        {
          label: "Same day",
          run: () => va({ photo: b.id }, K)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => xn(b) }],
      ...n(re) ? [] : [
        {
          label: _t(b) ? "Deselect" : "Select",
          run: () => fr(b, K)
        }
      ],
      ...n(Ie) && !n(re) && n(L) && n(ee) !== "off" ? [{ label: "Select whole day", run: () => nr(K, !0) }] : []
    ];
  }
  const zs = (b) => It.day({ photo: b, ...n(ot) }).catch(() => null), fa = (b) => location.pathname + (b ? `?day=${b}` : "");
  async function Ua(b, C) {
    const K = await Ae(() => It.day({ ...b, ...n(ot) }), C);
    return K && !K.day && nt("That photo has no date, so it is not in any day"), K?.day ? K : null;
  }
  let ha = null;
  async function va(b, C) {
    const K = await Ua(b, () => va(b, C));
    if (!K || n(re)) return;
    const _e = b.photo ?? null;
    x(fe, null), ha = C, n(
      ve
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _e, entered: !0 }, "", fa(K.day)), x(re, { ...K, photo: _e }, !0);
  }
  async function Wa(b) {
    const C = await Ua({ day: b }, () => Wa(b));
    !C || !n(re) || (history.replaceState({ ...history.state, photo: null }, "", fa(C.day)), x(re, { ...C, photo: null }, !0));
  }
  function Ka() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fa(null)), zr();
  }
  async function zr() {
    x(fe, null), x(Ne, null), n(re) && (x(re, null), await Hr(), ha !== null && n(ve)?.flash(ha), ha = null);
  }
  async function ga() {
    const b = new URLSearchParams(location.search).get("day"), C = b ? await Ua({ day: b }, ga) : null;
    if (!C) {
      zr();
      return;
    }
    x(fe, null), x(Ne, null), x(re, { ...C, photo: history.state?.photo ?? null }, !0);
  }
  hn(ga), Pt(() => {
    const b = n(re)?.photo, C = n(ae);
    !b || !C || en(async () => {
      const K = await C.indexOf(b);
      K < 0 || n(re)?.photo !== b || (await C.walkTo(K), C.flash(K));
    });
  });
  const Kr = (b) => Qe(It.photos({ limit: 500, ...n(vt), ...b || {} }));
  async function Ro() {
    const { photos: b } = n(Je);
    try {
      await navigator.clipboard.writeText(Y1(
        {
          stacking: n(X),
          sort: n(G),
          filters: n(D)
        },
        n(he)
      )), nt(`Copied the ${b === 1 ? "id" : "ids"} of ${pt(b)} ${b === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        N,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Cs(b) {
    b.key !== "Escape" || n(o) !== "grid" || n(fe) || n(Ne) || document.querySelector(".popover") || (n(re) ? Ka() : n(he).length ? mn() : x(Ie, !1));
  }
  Pt(() => {
    document.title = n(re) ? `${Sr(n(re).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ga = hb();
  At("popstate", Qt, ga), At("keydown", Qt, Cs, !0);
  var qt = We(Ga);
  {
    var Cr = (b) => {
      var C = K0(), K = f(C);
      {
        var _e = (ct) => {
          var wt = U0();
          k(ct, wt);
        }, Ee = (ct) => {
          var wt = W0(), ut = We(wt), bt = f(ut), Dt = m(ut, 2);
          q(() => B(bt, n(Me).text)), $("click", Dt, Pe), k(ct, wt);
        };
        ne(K, (ct) => {
          n(Me).soon ? ct(_e) : ct(Ee, -1);
        });
      }
      var st = m(K, 2);
      $("click", st, () => Ae(It.signOut)), k(b, C);
    }, zn = (b) => {
      var C = On(), K = We(C);
      {
        let _e = /* @__PURE__ */ Y(() => n(L) ? n(ee) : null), Ee = /* @__PURE__ */ Y(() => !gn && n(X).on && n(he).length > 1 ? Rs : null), st = /* @__PURE__ */ Y(() => gn ? () => Ae(It.signOut) : null);
        lf(K, () => n(s), (ct, wt) => {
          wt(ct, {
            get facets() {
              return n(F);
            },
            get filters() {
              return n(D);
            },
            get sort() {
              return n(G);
            },
            get dates() {
              return n(_e);
            },
            get stacking() {
              return n(X);
            },
            get total() {
              return n(ye).total;
            },
            get tiles() {
              return n(ye).tiles;
            },
            get stacked() {
              return n(ye).stacked;
            },
            get loading() {
              return n(ye).loading;
            },
            get day() {
              return n(re);
            },
            onday: Wa,
            onleaveday: Ka,
            get selecting() {
              return n(Ie);
            },
            get selectedTally() {
              return n(Je);
            },
            onfilter: J,
            onsort: (ut) => x(G, ut, !0),
            get mixes() {
              return n(te);
            },
            get mix() {
              return n(oe);
            },
            onmix: (ut) => x(oe, ng(ut), !0),
            ondates: (ut) => x(ee, If(ut), !0),
            onstack: (ut) => x(X, tc(ut), !0),
            get size() {
              return n(xe);
            },
            onzoom: (ut) => x(xe, Ng(ut), !0),
            onclear: () => x(D, {}, !0),
            onselecting: (ut) => {
              x(Ie, ut, !0), ut || mn();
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
              return n(st);
            }
          });
        });
      }
      k(b, C);
    };
    ne(qt, (b) => {
      n(Me) ? b(Cr) : n(o) === "grid" && b(zn, 1);
    });
  }
  var Gr = m(qt, 2);
  {
    var Va = (b) => {
      Y0(b, {});
    };
    ne(Gr, (b) => {
      r && b(Va);
    });
  }
  var Xa = m(Gr, 2);
  let pa;
  var Za = f(Xa);
  {
    var Ja = (b) => {
      var C = tb(), K = f(C), _e = m(K, 4);
      mt(_e, 21, () => pi, Zn, (Yt, cn, rr) => {
        var Ut = G0();
        let Tn;
        var Vn = f(Ut), vr = f(Vn), un = m(Vn, 1, !0);
        q(() => {
          Tn = qe(Ut, 1, "nav svelte-1n46o8q", null, Tn, { on: rr === n(l) }), de(Ut, "aria-current", rr === n(l) ? "page" : void 0), B(vr, n(cn).id), B(un, n(cn).title);
        }), $("click", Ut, () => x(l, rr, !0)), k(Yt, Ut);
      });
      var Ee = m(_e, 2);
      {
        var st = (Yt) => {
          var cn = V0(), rr = f(cn);
          q(() => B(rr, n(ue).picker)), k(Yt, cn);
        };
        ne(Ee, (Yt) => {
          n(ue).picker && Yt(st);
        });
      }
      var ct = m(Ee, 2);
      {
        var wt = (Yt) => {
          var cn = eb(), rr = We(cn);
          {
            var Ut = (un) => {
              var kn = Q0(), Sn = f(kn);
              {
                var Xn = (sr) => {
                  var or = X0(), Mn = We(or), lr = /* @__PURE__ */ Y(() => Ce.bind(null, !0)), ns = m(Mn, 2), rs = f(ns);
                  q(() => B(rs, `in ${n(i) ?? ""}`)), $("click", Mn, function(...as) {
                    n(lr)?.apply(this, as);
                  }), k(sr, or);
                }, ar = (sr) => {
                  var or = J0(), Mn = We(or), lr = f(Mn), ns = m(Mn, 2);
                  {
                    var rs = (as) => {
                      var Pu = Z0();
                      k(as, Pu);
                    };
                    ne(ns, (as) => {
                      n(c)[0]?.scope === "whole inventory" && as(rs);
                    });
                  }
                  q(() => B(lr, n(ue).relive)), $("click", Mn, () => ie(!0)), k(sr, or);
                };
                ne(Sn, (sr) => {
                  n(ue).drill && n(i) ? sr(Xn) : sr(ar, -1);
                });
              }
              k(un, kn);
            };
            ne(rr, (un) => {
              (n(ue).drill && n(i) || n(ue).relive) && un(Ut);
            });
          }
          var Tn = m(rr, 2);
          {
            var Vn = (un) => {
              var kn = $0();
              k(un, kn);
            };
            ne(Tn, (un) => {
              n(P) && un(Vn);
            });
          }
          var vr = m(Tn, 2);
          {
            let un = /* @__PURE__ */ Y(() => n(g)?.rules ?? []);
            b0(vr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(ue);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(p);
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
          n(Oe) && Yt(wt);
        });
      }
      var ut = m(ct, 2);
      {
        var bt = (Yt) => {
          L0(Yt, {
            get root() {
              return Ia;
            },
            get version() {
              return n(j);
            },
            get excludedDirs() {
              return n(Ot);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(T);
            },
            onload: (cn) => Ae(() => It.tree(cn)),
            onpick: ge,
            onexclude: ht
          });
        };
        ne(ut, (Yt) => {
          n(ue).tree && Yt(bt);
        });
      }
      var Dt = m(ut, 2);
      {
        let Yt = /* @__PURE__ */ Y(() => n(g)?.rules ?? []), cn = /* @__PURE__ */ Y(() => n(g)?.unmatched ?? null);
        F1(Dt, {
          get rules() {
            return n(Yt);
          },
          get unmatched() {
            return n(cn);
          },
          get busy() {
            return n(T);
          },
          ondelete: dt,
          onmove: Nt
        });
      }
      var vn = m(Dt, 2);
      R1(vn, { oncomplete: Ft }), $("click", K, () => x(o, "grid")), k(b, C);
    };
    ne(Za, (b) => {
      n(o) === "triage" && b(Ja);
    });
  }
  var Or = m(Za, 2), Qa = f(Or);
  {
    var Os = (b) => {
      var C = lb(), K = We(C), _e = f(K), Ee = m(K, 2), st = f(Ee), ct = m(Ee, 2);
      Iv(ct, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(w);
        },
        get filesAt() {
          return n(h);
        },
        get stale() {
          return n(y);
        },
        get busy() {
          return n(M);
        },
        onfiles: ze
      });
      var wt = m(ct, 2);
      {
        var ut = (Ut) => {
          b1(Ut, {});
        };
        ne(wt, (Ut) => {
          n(ue).name === "dimensions" && Ut(ut);
        });
      }
      var bt = m(wt, 2);
      {
        var Dt = (Ut) => {
          var Tn = nb(), Vn = f(Tn), vr = f(Vn), un = m(Vn, 2), kn = f(un);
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
                  () => n(gt).length < n(p).size ? ` ${pt(n(p).size - n(gt).length)} already excluded.` : ""
                ]
              ), k(Mn, lr);
            };
            ne(kn, (Mn) => {
              n(gt).length ? Mn(Xn, -1) : Mn(Sn);
            });
          }
          var ar = m(un, 2), sr = f(ar), or = m(ar, 2);
          q(
            (Mn, lr) => {
              B(vr, `${Mn ?? ""} ticked`), ar.disabled = n(T) || !n(gt).length, B(sr, lr), or.disabled = n(T);
            },
            [
              () => pt(n(p).size),
              () => n(T) ? "Saving…" : `Exclude ${pt(n(gt).length)}`
            ]
          ), $("click", ar, Ue), $("click", or, Ze), k(Ut, Tn);
        };
        ne(bt, (Ut) => {
          n(p).size && Ut(Dt);
        });
      }
      var vn = m(bt, 2);
      {
        let Ut = /* @__PURE__ */ Y(() => n(S) === n(d) ? n(g) : null);
        O1(vn, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(ue);
          },
          get saving() {
            return n(T);
          },
          get counts() {
            return n(Ut);
          },
          get busy() {
            return n(M);
          },
          onedit: tt,
          onconfirm: He,
          onclear: Ce
        });
      }
      var Yt = m(vn, 2);
      {
        var cn = (Ut) => {
          var Tn = rb(), Vn = f(Tn), vr = f(Vn);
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
          var Tn = ob(), Vn = f(Tn);
          {
            var vr = (kn) => {
              var Sn = ab();
              k(kn, Sn);
            }, un = (kn) => {
              var Sn = sb(), Xn = We(Sn), ar = f(Xn), sr = m(Xn, 2), or = f(sr);
              q(() => {
                B(ar, `${n(ue).prompt ?? ""} on the left`), B(or, `Its files appear here${n(ue).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(kn, Sn);
            };
            ne(Vn, (kn) => {
              n(ue).sheet === !1 ? kn(vr) : kn(un, -1);
            });
          }
          k(Ut, Tn);
        };
        ne(Yt, (Ut) => {
          n(Xe) ? Ut(cn) : Ut(rr, -1);
        });
      }
      q(() => {
        B(_e, n(ue).title), B(st, n(ue).blurb);
      }), k(b, C);
    };
    ne(Qa, (b) => {
      n(o) === "triage" && b(Os);
    });
  }
  var ma = m(Qa, 2);
  {
    var Po = (b) => {
      var C = On(), K = We(C);
      oo(K, () => n(o), (_e) => {
        {
          let Ee = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(rt) : ""), st = /* @__PURE__ */ Y(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), ct = /* @__PURE__ */ Y(() => n(o) === "triage"), wt = /* @__PURE__ */ Y(() => n(o) === "grid" && n(Ie)), ut = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(yt) : "plain"), bt = /* @__PURE__ */ Y(() => n(o) === "grid" ? n(xe) : void 0), Dt = /* @__PURE__ */ Y(() => !n(re)), vn = /* @__PURE__ */ Y(() => n(o) === "grid" && n(L) ? n(G) : null), Yt = /* @__PURE__ */ Y(() => n(o) === "grid" ? Ps : null);
          yn(
            $i(_e, {
              get key() {
                return n(Ge);
              },
              get grouped() {
                return n(Ee);
              },
              fetchPage: Wt,
              get total() {
                return n(st);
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
                return n(Le);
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
                return n(vn);
              },
              get dates() {
                return n(ee);
              },
              onDay: bn,
              get onMenu() {
                return n(Yt);
              },
              onActivate: je,
              onOverride: xt,
              onExcludeFolder: ft,
              onSweepStart: Gt,
              onSweepMove: Kt,
              onSweepEnd: jt,
              onState: (cn) => x(z, { ...n(z), ...W(cn) }, !0)
            }),
            (cn) => x(ve, cn, !0),
            () => n(ve)
          );
        }
      }), k(b, C);
    };
    ne(ma, (b) => {
      (n(Xe) || n(o) === "grid") && b(Po);
    });
  }
  var Vr = m(ma, 2);
  {
    var Ls = (b) => {
      var C = fb(), K = f(C);
      {
        var _e = (wt) => {
          var ut = ib(), bt = m(We(ut), 2);
          $("click", bt, Ka), k(wt, ut);
        }, Ee = (wt) => {
          var ut = cb(), bt = m(We(ut), 2);
          $("click", bt, () => x(D, {}, !0)), k(wt, ut);
        }, st = /* @__PURE__ */ Y(() => Object.values(n(D)).some((wt) => wt.length)), ct = (wt) => {
          var ut = db(), bt = m(We(ut), 2);
          {
            var Dt = (vn) => {
              var Yt = ub();
              $("click", Yt, () => location.assign("/add")), k(vn, Yt);
            };
            ne(bt, (vn) => {
              gn || vn(Dt);
            });
          }
          k(wt, ut);
        };
        ne(K, (wt) => {
          n(re) ? wt(_e) : n(st) ? wt(Ee, 1) : wt(ct, -1);
        });
      }
      k(b, C);
    };
    ne(Vr, (b) => {
      n(o) === "grid" && n(ye).total === 0 && !n(ye).loading && b(Ls);
    });
  }
  var Ns = m(Vr, 2);
  {
    var $a = (b) => {
      {
        let C = /* @__PURE__ */ Y(() => JSON.stringify(n(at)));
        yn(
          $i(b, {
            get key() {
              return n(C);
            },
            get grouped() {
              return n(rt);
            },
            fetchPage: Kr,
            get look() {
              return n(yt);
            },
            get tall() {
              return n(xe);
            },
            onMenu: Ps,
            onActivate: je,
            onState: (K) => x(Se, { ...n(Se), ...W(K) }, !0)
          }),
          (K) => x(ae, K, !0),
          () => n(ae)
        );
      }
    };
    ne(Ns, (b) => {
      n(re) && b($a);
    });
  }
  var es = m(Xa, 2);
  {
    var Is = (b) => {
      {
        let C = /* @__PURE__ */ Y(() => gn ? null : n(fe).name), K = /* @__PURE__ */ Y(() => n(re) ? null : (Ee) => va({ photo: Ee }, n(fe).at)), _e = /* @__PURE__ */ Y(() => gn ? null : xn);
        h1(b, {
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
            return n(C);
          },
          get still() {
            return n(fe).still;
          },
          get fixing() {
            return n(Gn);
          },
          onfix: Ya,
          caption: zs,
          get onsameday() {
            return n(K);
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
    ne(es, (b) => {
      n(fe) && b(Is);
    });
  }
  var Ds = m(es, 2);
  {
    var Fs = (b) => {
      {
        let C = /* @__PURE__ */ Y(() => Ao(n(Ne)));
        tu(b, {
          get x() {
            return n(Ne).x;
          },
          get y() {
            return n(Ne).y;
          },
          get items() {
            return n(C);
          },
          onclose: da
        });
      }
    };
    ne(Ds, (b) => {
      n(Ne) && b(Fs);
    });
  }
  var ts = m(Ds, 2);
  let _;
  var E = f(ts);
  {
    var O = (b) => {
      {
        let C = /* @__PURE__ */ Y(() => n(N)?.text), K = /* @__PURE__ */ Y(() => n(N)?.retries.size ? { label: "Try again", run: ce } : null);
        rc(b, {
          error: !0,
          get text() {
            return n(C);
          },
          get action() {
            return n(K);
          },
          onclose: () => x(N, null)
        });
      }
    };
    ne(E, (b) => {
      n(N) && b(O);
    });
  }
  var I = m(E, 2);
  {
    var V = (b) => {
      var C = On(), K = We(C);
      oo(K, () => n(H), (_e) => {
        {
          let Ee = /* @__PURE__ */ Y(() => n(H)?.text), st = /* @__PURE__ */ Y(() => n(H)?.undo ? { label: "Undo", run: n(H).undo } : null);
          rc(_e, {
            get text() {
              return n(Ee);
            },
            get action() {
              return n(st);
            },
            onclose: () => x(H, null)
          });
        }
      }), k(b, C);
    };
    ne(I, (b) => {
      n(H) && b(V);
    });
  }
  q(() => {
    pa = qe(Xa, 1, "shell", null, pa, { bare: n(o) === "grid" }), _ = qe(ts, 1, "status", null, _, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(fe) || n(Ie) && !n(re))
    });
  }), k(e, Ga), Et();
}
Ct(["click"]);
var gb = /* @__PURE__ */ R('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), pb = /* @__PURE__ */ R('<img class="whole svelte-1v0n1ex" alt=""/>'), mb = /* @__PURE__ */ R('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Au(e, t) {
  Mt(t, !0);
  let r = le(t, "marked", 19, () => /* @__PURE__ */ new Set()), a = le(t, "onpress", 3, () => {
  }), s = le(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ se(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(S, w) {
    if (S.pointerType !== "mouse") return;
    const h = S.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const y = h.right + 340 < document.documentElement.clientWidth;
        x(
          l,
          {
            s: w.s,
            x: y ? h.right + 10 : h.left - 330,
            y: Math.max(10, Math.min(h.top - 60, window.innerHeight - 340))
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
  var d = mb();
  At("scroll", Qt, u);
  var p = We(d);
  mt(p, 23, () => t.faces, (S) => S.id, (S, w, h) => {
    var y = gb();
    let M;
    var T = f(y);
    q(
      (P, z, N) => {
        de(y, "aria-pressed", P), de(y, "aria-label", `Face ${n(h) + 1}${z ?? ""}`), M = qe(y, 1, "svelte-1v0n1ex", null, M, N), de(T, "src", `/f/${n(w).id ?? ""}`);
      },
      [
        () => r().has(n(w).id),
        () => r().has(n(w).id) ? `, ${s()}` : "",
        () => ({ marked: r().has(n(w).id) })
      ]
    ), $("click", y, () => a()(n(w))), At("pointerenter", y, (P) => c(P, n(w))), At("pointerleave", y, u), k(S, y);
  });
  var v = m(p, 2);
  {
    var g = (S) => {
      var w = pb();
      let h;
      q(
        (y) => {
          de(w, "src", y), h = Lt(w, "", h, {
            left: `${n(l).x ?? ""}px`,
            top: `${n(l).y ?? ""}px`
          });
        },
        [() => Ma(n(l).s)]
      ), k(S, w);
    };
    ne(v, (S) => {
      n(l) && S(g);
    });
  }
  k(e, d), Et();
}
Ct(["click"]);
const ac = 40;
function bb(e) {
  return {
    likely: e.filter((t) => t.friend),
    others: e.filter((t) => !t.friend)
  };
}
const jr = (e) => e.trim().split(/\s+/).join(" ");
function _b(e, t, r, a) {
  return a.size ? { action: "name", name: jr(e), faces: r.filter((s) => !a.has(s.id)).map((s) => s.id) } : { action: "name", name: jr(e), grp: t.grp };
}
const wb = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function yb(e) {
  return wb.map((t) => ({ ...t, faces: e.filter((r) => r.level === t.level) })).filter((t) => t.faces.length);
}
function Ru(e, t) {
  const r = new Set(e);
  return r.delete(t) || r.add(t), r;
}
var xb = /* @__PURE__ */ R('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), kb = /* @__PURE__ */ R('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Sb = /* @__PURE__ */ R('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function Mb(e, t) {
  Mt(t, !0);
  let r = le(t, "busy", 3, !1), a = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ se(Tt(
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
    z.preventDefault(), jr(n(a)) && n(o).size < (n(s)?.length ?? 1 / 0) && t.onanswer(_b(n(a), t.group, n(s) ?? [], n(o)));
  }
  var c = Sb(), u = f(c);
  mt(u, 20, () => t.group.faces.slice(0, 8), (z) => z, (z, N) => {
    var U = xb();
    q(() => de(U, "src", `/f/${N ?? ""}`)), k(z, U);
  });
  var d = m(u, 2), p = f(d), v = m(p, 2), g = m(d, 2), S = f(g), w = f(S), h = m(S, 2), y = f(h), M = m(h, 2), T = m(g, 2);
  {
    var P = (z) => {
      var N = kb(), U = f(N), H = f(U), j = m(U, 2);
      Au(j, {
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
      ]), k(z, N);
    };
    ne(T, (z) => {
      n(s) && z(P);
    });
  }
  q(
    (z, N) => {
      de(p, "aria-label", `Name of this person, in ${t.group.photos ?? ""} photos`), v.disabled = z, B(w, `${N ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), de(h, "aria-expanded", n(s) !== null), B(y, n(s) ? "Hide faces" : "See all faces"), M.disabled = r();
    },
    [
      () => r() || !jr(n(a)),
      () => pt(t.group.photos)
    ]
  ), At("submit", d, i), ws(p, () => n(a), (z) => x(a, z)), $("click", h, l), $("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), k(e, c), Et();
}
Ct(["click"]);
var Eb = /* @__PURE__ */ R('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Tb = /* @__PURE__ */ R('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Ab = /* @__PURE__ */ R('<p class="svelte-16n09hc">Loading…</p>'), Rb = /* @__PURE__ */ R('<p class="svelte-16n09hc"> </p>'), Pb = /* @__PURE__ */ R('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), zb = /* @__PURE__ */ R('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), Cb = /* @__PURE__ */ R("<button> </button>"), Ob = /* @__PURE__ */ R('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Lb = /* @__PURE__ */ R('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Nb = /* @__PURE__ */ R('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Ib(e, t) {
  Mt(t, !0);
  let r = le(t, "busy", 3, !1), a = /* @__PURE__ */ se(null), s = /* @__PURE__ */ se(Tt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ se(""), l = /* @__PURE__ */ se(""), i = /* @__PURE__ */ se(!1);
  Pt(() => {
    t.version;
    const A = t.person.id;
    let F = !0;
    return It.faces({ person: A }).then(
      (D) => {
        if (!F) return;
        x(a, D.faces);
        const G = new Set(n(a).map((L) => L.id));
        x(s, new Set([...n(s)].filter((L) => G.has(L))), !0);
      },
      (D) => F && t.onfail(D)
    ), () => F = !1;
  });
  const c = /* @__PURE__ */ Y(() => yb(n(a) ?? [])), u = (A) => x(s, Ru(n(s), A.id), !0);
  async function d(A) {
    await t.onanswer(A) && (x(s, /* @__PURE__ */ new Set(), !0), x(o, ""));
  }
  async function p(A) {
    A.preventDefault();
    const F = jr(n(l));
    if (!F || F === t.person.name) return x(i, !1);
    const D = t.people.find((G) => G.id !== t.person.id && G.name.toLowerCase() === F.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${t.person.name} and ${D.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: F }) && x(i, !1);
  }
  function v() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const g = (A) => t.onanswer({ action: "yes", person: t.person.id, faces: A });
  var S = Nb(), w = We(S), h = f(w);
  {
    var y = (A) => {
      var F = Eb(), D = f(F);
      xl(D);
      var G = m(D, 2), L = m(G, 2);
      q(() => G.disabled = r()), At("submit", F, p), ws(D, () => n(l), (oe) => x(l, oe)), $("click", L, () => x(i, !1)), k(A, F);
    }, M = (A) => {
      var F = Tb(), D = We(F), G = f(D), L = m(D, 2), oe = f(L), te = m(L, 2), ee = m(te, 2);
      q(
        (X) => {
          B(G, t.person.name), B(oe, `See ${X ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), ee.disabled = r();
        },
        [() => pt(t.person.photos)]
      ), $("click", L, () => location.assign(`/?person=${t.person.id}`)), $("click", te, () => (x(l, t.person.name, !0), x(i, !0))), $("click", ee, v), k(A, F);
    };
    ne(h, (A) => {
      n(i) ? A(y) : A(M, -1);
    });
  }
  var T = m(w, 2);
  {
    var P = (A) => {
      var F = Ab();
      k(A, F);
    }, z = (A) => {
      var F = Rb(), D = f(F);
      q(() => B(D, `No faces are ${t.person.name ?? ""}’s any more.`)), k(A, F);
    }, N = (A) => {
      var F = zb(), D = We(F);
      mt(D, 21, () => n(c), (oe) => oe.level, (oe, te) => {
        var ee = Pb(), X = f(ee), xe = m(X), fe = f(xe);
        q(
          (ve) => {
            B(X, `${n(te).title ?? ""} `), B(fe, ve);
          },
          [() => pt(n(te).faces.length)]
        ), $("click", ee, () => document.getElementById(n(te).level)?.scrollIntoView({ behavior: "smooth" })), k(oe, ee);
      });
      var G = m(D, 2), L = f(G);
      q(() => B(L, `Press the ones that are not ${t.person.name ?? ""}.`)), k(A, F);
    };
    ne(T, (A) => {
      n(a) === null ? A(P) : n(c).length ? A(N, -1) : A(z, 1);
    });
  }
  var U = m(T, 2);
  mt(U, 17, () => n(c), (A) => A.level, (A, F) => {
    const D = /* @__PURE__ */ Y(() => n(F).faces.filter((re) => !n(s).has(re.id)).map((re) => re.id));
    var G = Ob(), L = f(G), oe = f(L), te = f(oe), ee = m(oe, 2);
    {
      var X = (re) => {
        var ae = Cb(), Se = f(ae);
        q(() => {
          ae.disabled = r() || !n(D).length, B(Se, n(D).length < n(F).faces.length ? "The unmarked ones are right" : "These are all right");
        }), $("click", ae, () => g(n(D))), k(re, ae);
      };
      ne(ee, (re) => {
        n(F).level !== "said" && re(X);
      });
    }
    var xe = m(L, 2), fe = f(xe), ve = m(xe, 2);
    Au(ve, {
      get faces() {
        return n(F).faces;
      },
      get marked() {
        return n(s);
      },
      word: "not them",
      onpress: u
    }), q(() => {
      de(G, "id", n(F).level), B(te, n(F).title), B(fe, n(F).about);
    }), k(A, G);
  });
  var H = m(U, 2);
  {
    var j = (A) => {
      var F = Lb(), D = f(F), G = f(D), L = m(D, 2), oe = f(L), te = m(L, 2), ee = m(te, 2), X = m(ee, 2);
      q(
        (xe, fe) => {
          B(G, xe), L.disabled = r(), B(oe, `Not ${t.person.name ?? ""}`), ee.disabled = fe;
        },
        [
          () => pt(n(s).size),
          () => r() || !jr(n(o))
        ]
      ), At("submit", F, (xe) => {
        xe.preventDefault(), jr(n(o)) && d({
          action: "name",
          name: jr(n(o)),
          faces: [...n(s)]
        });
      }), $("click", L, () => d({
        action: "not",
        person: t.person.id,
        faces: [...n(s)]
      })), ws(te, () => n(o), (xe) => x(o, xe)), $("click", X, () => x(s, /* @__PURE__ */ new Set(), !0)), k(A, F);
    };
    ne(H, (A) => {
      n(s).size && A(j);
    });
  }
  k(e, S), Et();
}
Ct(["click"]);
var Db = /* @__PURE__ */ R("<option></option>"), Fb = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert"> </p>'), jb = /* @__PURE__ */ R('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Bb = /* @__PURE__ */ R('<p class="svelte-1rro77u">Loading…</p>'), qb = /* @__PURE__ */ R('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Hb = /* @__PURE__ */ R('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Yb = /* @__PURE__ */ R('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Ub = /* @__PURE__ */ R('<span class="blank svelte-1rro77u"></span>'), Wb = /* @__PURE__ */ R('<span class="unsure svelte-1rro77u"> </span>'), Kb = /* @__PURE__ */ R('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Gb = /* @__PURE__ */ R('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Vb = /* @__PURE__ */ R("<button>Show more</button>"), Xb = /* @__PURE__ */ R("<button> </button>"), Zb = /* @__PURE__ */ R('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Jb = /* @__PURE__ */ R('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Qb(e, t) {
  Mt(t, !0);
  let r = /* @__PURE__ */ se(null), a = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se(0), l = /* @__PURE__ */ se(Tt(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ se(Tt(ac)), c = /* @__PURE__ */ se(!1);
  const u = /* @__PURE__ */ Y(() => n(r)?.people.find((L) => L.id === n(l)) ?? null), d = /* @__PURE__ */ Y(() => bb(n(r)?.groups ?? [])), p = /* @__PURE__ */ Y(() => n(c) ? [...n(d).likely, ...n(d).others] : n(d).likely), v = (L) => x(a, L.message, !0);
  let g = 0;
  async function S() {
    clearTimeout(g);
    try {
      x(r, await It.people()), Tc(o);
    } catch (L) {
      v(L);
    }
    n(r)?.matching && (g = setTimeout(S, 1200));
  }
  async function w(L) {
    if (n(s)) return !1;
    x(s, !0), x(a, "");
    try {
      const { person: oe } = await It.name(L);
      return await S(), L.action === "rename" && h(oe, !0), !0;
    } catch (oe) {
      return v(oe), !1;
    } finally {
      x(s, !1);
    }
  }
  function h(L, oe = !1) {
    const te = L ? `/people?who=${L}` : "/people";
    oe ? history.replaceState(null, "", te) : history.pushState(null, "", te), x(l, L, !0), scrollTo(0, 0);
  }
  hn(() => (S(), () => clearTimeout(g))), Pt(() => {
    document.title = n(u) ? `${n(u).name} · People` : "People";
  });
  var y = Jb();
  At("popstate", Qt, () => x(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var M = We(y);
  Fl(M, { title: "People" });
  var T = m(M, 2);
  mt(T, 21, () => n(r)?.people ?? [], (L) => L.id, (L, oe) => {
    var te = Db(), ee = {};
    q(() => {
      ee !== (ee = n(oe).name) && (te.value = (te.__value = n(oe).name) ?? "");
    }), k(L, te);
  });
  var P = m(T, 2), z = f(P);
  {
    var N = (L) => {
      var oe = Fb(), te = f(oe);
      q(() => B(te, `That did not work: ${n(a) ?? ""}`)), k(L, oe);
    };
    ne(z, (L) => {
      n(a) && L(N);
    });
  }
  var U = m(z, 2);
  {
    var H = (L) => {
      var oe = jb();
      k(L, oe);
    };
    ne(U, (L) => {
      n(r)?.failed && L(H);
    });
  }
  var j = m(U, 2);
  {
    var A = (L) => {
      var oe = On(), te = We(oe);
      {
        var ee = (X) => {
          var xe = Bb();
          k(X, xe);
        };
        ne(te, (X) => {
          n(a) || X(ee);
        });
      }
      k(L, oe);
    }, F = (L) => {
      var oe = qb();
      k(L, oe);
    }, D = (L) => {
      var oe = Hb(), te = We(oe), ee = m(te, 2);
      oo(ee, () => n(u).id, (X) => {
        Ib(X, {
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
          onanswer: w,
          onfail: v
        });
      }), $("click", te, () => h(null)), k(L, oe);
    }, G = (L) => {
      var oe = Zb(), te = We(oe);
      {
        var ee = (Z) => {
          var ue = Gb();
          mt(ue, 21, () => n(r).people, (Oe) => Oe.id, (Oe, Ke) => {
            var Xe = Kb(), Be = f(Xe);
            {
              var $e = (et) => {
                var Ge = Yb();
                q(() => de(Ge, "src", `/f/${n(Ke).face ?? ""}`)), k(et, Ge);
              }, ot = (et) => {
                var Ge = Ub();
                k(et, Ge);
              };
              ne(Be, (et) => {
                n(Ke).face ? et($e) : et(ot, -1);
              });
            }
            var at = m(Be, 2), vt = f(at), yt = m(at, 2), Le = f(yt), Je = m(yt, 2);
            {
              var rt = (et) => {
                var Ge = Wb(), De = f(Ge);
                q((gt) => B(De, `${gt ?? ""} to check`), [() => pt(n(Ke).unsure)]), k(et, Ge);
              };
              ne(Je, (et) => {
                n(Ke).unsure && et(rt);
              });
            }
            q(
              (et) => {
                B(vt, n(Ke).name), B(Le, `${et ?? ""} ${n(Ke).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(n(Ke).photos)]
            ), $("click", Xe, () => h(n(Ke).id)), k(Oe, Xe);
          }), k(Z, ue);
        };
        ne(te, (Z) => {
          n(r).people.length && Z(ee);
        });
      }
      var X = m(te, 2), xe = f(X), fe = f(xe), ve = m(xe, 2), re = f(ve);
      {
        var ae = (Z) => {
          var ue = Jt("Finding more photos of the people you named…");
          k(Z, ue);
        }, Se = (Z) => {
          var ue = Jt();
          q((Oe) => B(ue, `${Oe ?? ""} ${n(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(n(d).likely.length)]), k(Z, ue);
        }, Te = (Z) => {
          var ue = Jt("Everybody you seem to know has a name.");
          k(Z, ue);
        };
        ne(re, (Z) => {
          n(r).matching ? Z(ae) : n(d).likely.length ? Z(Se, 1) : Z(Te, -1);
        });
      }
      var ye = m(ve, 2);
      mt(ye, 17, () => n(p).slice(0, n(i)), (Z) => Z.grp, (Z, ue) => {
        Mb(Z, {
          get group() {
            return n(ue);
          },
          get busy() {
            return n(s);
          },
          onanswer: w,
          onfail: v
        });
      });
      var Me = m(ye, 2), Ne = f(Me);
      {
        var Ie = (Z) => {
          var ue = Vb();
          $("click", ue, () => x(i, n(i) + ac)), k(Z, ue);
        };
        ne(Ne, (Z) => {
          n(p).length > n(i) && Z(Ie);
        });
      }
      var he = m(Ne, 2);
      {
        var ke = (Z) => {
          var ue = Xb(), Oe = f(ue);
          q((Ke) => B(Oe, `Include ${Ke ?? ""} who look like strangers`), [() => pt(n(d).others.length)]), $("click", ue, () => x(c, !0)), k(Z, ue);
        };
        ne(he, (Z) => {
          n(d).others.length && !n(c) && Z(ke);
        });
      }
      q(() => B(fe, n(r).people.length ? "Who else is here" : "Who is here")), k(L, oe);
    };
    ne(j, (L) => {
      n(r) === null ? L(A) : n(r).ready ? n(u) ? L(D, 2) : L(G, -1) : L(F, 1);
    });
  }
  k(e, y), Et();
}
Ct(["click"]);
Rh();
Ol();
const $b = { "/add": Tv, "/people": Qb };
ef($b[location.pathname] ?? vb, { target: document.getElementById("app") });
